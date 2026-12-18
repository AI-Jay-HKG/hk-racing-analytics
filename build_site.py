#!/usr/bin/env python3
"""Generate data.js for the public HK Racing Analytics site from the ledger.

Source of truth: ~/workspace/goals/goal-5/hidden_files/ledger_hkjc.json
Output: data.js beside this script (window.SITE_DATA = {...}).
Run after every prelim / live / review update, then push the snapshot.

Public-output rules (2026-12-15 hardening):
- Only whitelisted public fields are emitted; local file paths and internal
  ledger fields never reach the public site.
- Ledger meetings are translated into the site's cards format whether the
  race-day job saved tool-style cards (races[].cards[].picks) or
  schema-style analyses (races[].analyses[].runners/selected_top), so the
  public race-day page cannot silently render "no picks" from a format
  mismatch. Winner group is derived from the issued live card when the
  review does not name it explicitly.
- Weekday and course are rendered in Chinese for the public audience.
"""
import json
from datetime import datetime, timezone, timedelta, date
from pathlib import Path

HKT = timezone(timedelta(hours=8))
HERE = Path(__file__).resolve().parent
LEDGER = Path.home() / "workspace/goals/goal-5/hidden_files/ledger_hkjc.json"
DATAPACK = Path.home() / "workspace/goals/goal-5/hidden_files/tool_datapack.json"

WEEKDAY_ZH = ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"]
GROUP_LABEL = {
    "confidence3": "三甲主力",
    "longshot2": "冷門備選",
    "watch": "落飛留意",
    "outside": "名單以外",
}
LABEL_GROUP = {v: k for k, v in GROUP_LABEL.items()}
PICK_FIELDS = (
    "rank", "horse_no", "horse_name", "market_prob", "market_rank",
    "place_prob", "fundamental_rank", "odds", "place_odds", "steam_label",
    "confidence", "reason", "risk",
)


def pct1(x):
    return None if x is None else round(float(x) * 100, 1)


def strip_local_paths(obj):
    """Recursively drop local-path values (report fields, ~/ paths)."""
    if isinstance(obj, dict):
        return {
            k: strip_local_paths(v)
            for k, v in obj.items()
            if k != "report" and not (isinstance(v, str) and v.startswith("~/"))
        }
    if isinstance(obj, list):
        return [strip_local_paths(v) for v in obj]
    return obj


def weekday_zh(nm):
    wd = (nm or {}).get("weekday_zh") or ""
    if wd in WEEKDAY_ZH:
        return wd
    try:
        return WEEKDAY_ZH[date.fromisoformat(nm["date"]).weekday()]
    except Exception:
        return (nm or {}).get("weekday") or ""


def course_zh(course):
    c = course or ""
    if "C Course" in c or c.strip() == "C":
        return "C 賽道（向後移欄）"
    return c.replace("Course", "賽道")


def public_next_meeting(nm, pack_nm=None):
    if not nm:
        return None
    out = {
        "date": nm.get("date"),
        "weekday": weekday_zh(nm),
        "venue": nm.get("venue"),
        "venue_zh": nm.get("venue_zh"),
        "course": course_zh(nm.get("course")),
        "status": nm.get("status") or "awaiting_preliminary",
        "races": [
            {"race_no": r.get("race_no"), "start_time_hkt": r.get("start_time_hkt")}
            for r in nm.get("races", [])
        ],
    }
    # Starter/reserve counts come from the captured racecard baseline
    # (authoritative structured source), counted programmatically —
    # never hand-typed. Emitted only when the baseline is for this meeting.
    baseline_path = (
        Path.home()
        / "workspace/goals/goal-5/hidden_files"
        / f"racecard_baseline_{nm.get('date')}_{nm.get('venue')}.json"
    )
    if baseline_path.exists():
        baseline = json.loads(baseline_path.read_text(encoding="utf-8"))
        if (baseline.get("meeting") or {}).get("date") == nm.get("date"):
            out["starters"] = sum(len(r.get("runners", [])) for r in baseline.get("races", []))
            out["reserves"] = sum(len(r.get("reserves", [])) for r in baseline.get("races", []))
    if pack_nm and pack_nm.get("date") == nm.get("date"):
        out["prelim_at"] = pack_nm.get("prelim_at")
        out["monitor_from"] = pack_nm.get("monitor_from")
    return out


def clean_pick(p):
    return {k: p[k] for k in PICK_FIELDS if p.get(k) is not None}


def _horse_label(no, name):
    if no is not None and name:
        return f"{no} 號 {name}"
    return name or (str(no) if no is not None else "")


def public_correction(corr, fallback_note=""):
    """Map a ledger correction object (tool-style field names) to the
    display fields app.js reads. Ledger contract: trigger,
    affected_horse_no/name, replacement_horse_no/name, verified, note."""
    corr = corr or {}
    return {
        "note": corr.get("note") or fallback_note or "",
        "trigger": corr.get("trigger") or corr.get("reason") or "",
        "affected": corr.get("affected") or corr.get("affected_horse")
        or _horse_label(corr.get("affected_horse_no"), corr.get("affected_horse_name")),
        "replacement": corr.get("replacement")
        or _horse_label(corr.get("replacement_horse_no"), corr.get("replacement_horse_name")),
        "verified": bool(corr.get("verified", True)),
    }


def card_from_analysis(a):
    """Translate a schema-style analysis_version into a site card."""
    kind = a.get("kind") or a.get("stage") or ""
    stage = {"preliminary": "prelim", "prelim": "prelim", "live": "live",
             "live_correction": "live_correction"}.get(kind)
    if stage is None:
        return None
    runners = {r.get("horse_no"): r for r in a.get("runners", [])}
    selected = list(a.get("selected_top") or [])
    if not selected:
        ranked = sorted(
            runners.values(),
            key=lambda r: (r.get("p_live") or r.get("p_market") or r.get("p_pre") or 0),
            reverse=True,
        )
        selected = [r.get("horse_no") for r in ranked[:5]]
    picks = []
    for i, hno in enumerate(selected, start=1):
        r = runners.get(hno) or {}
        picks.append(clean_pick({
            "rank": i,
            "horse_no": hno,
            "horse_name": r.get("horse_name_zh") or r.get("horse_name") or "",
            "market_prob": pct1(r.get("p_live") if r.get("p_live") is not None else r.get("p_market")),
            "market_rank": r.get("market_rank") or i,
            "place_prob": pct1(r.get("p_place")),
            "fundamental_rank": r.get("model_rank") or r.get("fundamental_rank"),
            "odds": r.get("odds") or r.get("win_odds"),
            "place_odds": r.get("place_odds"),
            "steam_label": r.get("steam_label"),
            "confidence": r.get("confidence"),
            "reason": "；".join(r.get("reasons_for") or []) or r.get("reason"),
            "risk": "；".join(r.get("reasons_against") or []) or r.get("risk"),
        }))
    rank = len(picks) + 1
    for r in runners.values():
        if r.get("horse_no") not in selected and r.get("steam_label") == "強落飛":
            # Keep the horse's real final rank when known (>=6 for watch);
            # a sequential rank would misstate which rank it held.
            mr = r.get("market_rank")
            picks.append(clean_pick({
                "rank": mr if isinstance(mr, int) and mr >= 6 else rank,
                "horse_no": r.get("horse_no"),
                "horse_name": r.get("horse_name_zh") or r.get("horse_name") or "",
                "market_prob": pct1(r.get("p_live") if r.get("p_live") is not None else r.get("p_market")),
                "market_rank": r.get("market_rank"),
                "place_prob": pct1(r.get("p_place")),
                "fundamental_rank": r.get("model_rank") or r.get("fundamental_rank"),
                "odds": r.get("odds") or r.get("win_odds"),
                "place_odds": r.get("place_odds"),
                "steam_label": r.get("steam_label"),
            }))
            rank += 1
    card = {"stage": stage, "picks": picks}
    if a.get("summary"):
        card["summary"] = a["summary"]
    if a.get("news"):
        card["news"] = a["news"]
    for key in ("data_as_of", "issued_at", "generated_at"):
        if a.get(key):
            card[key] = a[key]
    if stage == "live_correction":
        card["correction"] = public_correction(a.get("correction"), a.get("correction_note") or "")
    return card


def race_cards(r):
    cards = []
    for c in r.get("cards", []) or []:
        nc = {"stage": c.get("stage"), "picks": [clean_pick(p) for p in c.get("picks", [])]}
        if c.get("summary"):
            nc["summary"] = c["summary"]
        if c.get("news"):
            nc["news"] = c["news"]
        for key in ("data_as_of", "issued_at", "generated_at"):
            if c.get(key):
                nc[key] = c[key]
        if c.get("stage") == "live_correction":
            nc["correction"] = public_correction(c.get("correction"))
        cards.append(nc)
    if not cards:
        for a in (r.get("analyses") or r.get("analysis_versions") or r.get("versions") or []):
            nc = card_from_analysis(a)
            if nc:
                cards.append(nc)
    return cards


def winner_group_of(review, cards):
    g = review.get("winner_group")
    if g in GROUP_LABEL:
        return g
    label = review.get("winner_group_label") or ""
    if label in LABEL_GROUP:
        return LABEL_GROUP[label]
    wno = review.get("winner_horse_no")
    if wno is None:
        wno = (review.get("result") or {}).get("winner")
    if wno is None:
        return None
    # Latest issued version wins: with two corrections, the first one is
    # superseded, so search from the end (cards are appended in order).
    live = next((c for c in reversed(cards) if c.get("stage") == "live_correction"), None) \
        or next((c for c in reversed(cards) if c.get("stage") == "live"), None) \
        or next((c for c in reversed(cards) if c.get("stage") == "prelim"), None)
    if not live:
        return "outside"
    for p in live.get("picks", []):
        if str(p.get("horse_no")) == str(wno):
            rk = p.get("rank") or 99
            return "confidence3" if rk <= 3 else "longshot2" if rk <= 5 else "watch"
    return "outside"


def public_meetings(meetings):
    out = []
    groups = {"confidence3": 0, "longshot2": 0, "watch": 0, "outside": 0}
    for m in meetings or []:
        races = []
        for r in m.get("races", []) or []:
            cards = race_cards(r)
            race = {
                "race_no": r.get("race_no"),
                "start_time_hkt": r.get("start_time_hkt"),
                "cards": cards,
            }
            if r.get("race_info"):
                race["race_info"] = r["race_info"]
            if r.get("runners_count"):
                race["runners_count"] = r["runners_count"]
            review = r.get("review") or {}
            if review:
                wno = review.get("winner_horse_no")
                if wno is None:
                    wno = (review.get("result") or {}).get("winner")
                wname = review.get("winner_name") or ""
                if not wname and wno is not None:
                    for c in cards:
                        for p in c.get("picks", []):
                            if str(p.get("horse_no")) == str(wno):
                                wname = p.get("horse_name") or ""
                grp = winner_group_of(review, cards)
                if grp in groups:
                    groups[grp] += 1
                detail = (review.get("result") or {}).get("placings_detail") or []
                placements_full = "；".join(
                    f"{x.get('pos')}: {x.get('horse_no')}號{x.get('horse_name')}"
                    for x in detail if x.get("horse_no") is not None
                )
                race["review"] = {
                    "winner_horse_no": wno,
                    "winner_name": wname,
                    "winner_group": grp,
                    "winner_group_label": GROUP_LABEL.get(grp, ""),
                    "structural": review.get("structural") or review.get("structural_note") or "",
                    "top1_hit": bool(review.get("top1_hit")),
                    "winner_in_list": grp in ("confidence3", "longshot2"),
                    "placements": placements_full or review.get("placements") or review.get("finish_order") or "",
                    "note": review.get("note") or review.get("hits_note") or "",
                    "correction_note": review.get("correction_note") or "",
                    "steam_note": review.get("steam_note") or "",
                    "news_note": review.get("news_note") or "",
                    "rank_prelim": review.get("rank_prelim"),
                    "rank_live": review.get("rank_live"),
                    "rank_correction": review.get("rank_correction"),
                    "rank_market": review.get("rank_market"),
                    "logloss_live": review.get("logloss_live"),
                    "logloss_correction": review.get("logloss_correction"),
                    "logloss_market": review.get("logloss_market"),
                }
            races.append(race)
        entry = {
            "date": m.get("date"),
            "venue": m.get("venue"),
            "venue_zh": m.get("venue_zh"),
            "races": races,
        }
        if m.get("summary"):
            entry["summary"] = m["summary"]
        if m.get("structural_conclusion"):
            entry["structural_conclusion"] = m["structural_conclusion"]
        out.append(entry)
    return out, groups


def structural_conclusion_of(meetings):
    """Latest meeting's own structural conclusion once reviews exist;
    the pre-trial default only while no meeting has been reviewed.
    (Hardcoding the default would keep showing 'no change needed'
    even after a review proposed a direction change.)"""
    for m in reversed(meetings or []):
        sc = m.get("structural_conclusion")
        has_review = any(r.get("review") for r in m.get("races", []) or [])
        if sc and has_review:
            return {"conclusion": sc, "detail": m.get("summary") or ""}
    return {
        "conclusion": "無需改方向，維持 v1.2",
        "detail": "v1.2 市場主導框架經近幾年官方數據重跑驗證（1,987 場，市場 log loss 2.0235 對舊 v1 2.2111）；覆盤時持續監察冠軍出自邊組分佈、基本面差距同強落飛增量；挑戰者要過多重測試修正門檻（試得越多，門檻越高）先算贏市場，未達證據門檻唔改方向。",
    }


def main():
    ledger = json.loads(LEDGER.read_text(encoding="utf-8"))
    pack = json.loads(DATAPACK.read_text(encoding="utf-8"))
    now = datetime.now(HKT).strftime("%Y-%m-%d %H:%M HKT")

    cum = ledger.get("cumulative", {})
    reviewed = cum.get("races_reviewed", 0)
    meetings, groups = public_meetings(ledger.get("meetings", []))

    data = {
        "site_title": "香港賽馬量化分析系統",
        "site_subtitle": "HK Racing Analytics",
        "updated_at": now,
        "framework_version": ledger.get("approved_version", "hkjc-racing-v1.2"),
        "honesty": pack["honesty"],
        "next_meeting": public_next_meeting(ledger.get("next_meeting"), pack.get("next_meeting")),
        "calibration": json.loads(Path("/home/hatch/workspace/goals/goal-5/hidden_files/calibration_hkjc.json").read_text(encoding="utf-8")) if Path("/home/hatch/workspace/goals/goal-5/hidden_files/calibration_hkjc.json").exists() else {},
        "walkforward": json.loads(Path("/home/hatch/workspace/goals/goal-5/hidden_files/walkforward_hkjc.json").read_text(encoding="utf-8")) if Path("/home/hatch/workspace/goals/goal-5/hidden_files/walkforward_hkjc.json").exists() else {},
        "meetings": meetings,
        "cumulative": {
            "races_reviewed": reviewed,
            "top1_hits_live": cum.get("top1_hits_live", 0),
            "winner_in_top3_live": cum.get("winner_in_top3_live", 0),
            "winner_in_top5_live": cum.get("winner_in_top5_live", 0),
            "winner_groups": groups,
            "baselines": {"confidence3": 0.609, "top5": 0.7866},
            "logloss_live_avg": round(cum["log_loss_live_total"] / reviewed, 4) if reviewed and cum.get("log_loss_live_total") else None,
            "logloss_market_avg": round(cum["log_loss_market_total"] / reviewed, 4) if reviewed and cum.get("log_loss_market_total") else None,
            "paper_roi_note": (cum.get("paper_roi") or {}).get("note", ""),
        },
        "structural_conclusion": structural_conclusion_of(meetings),
        "pending_direction_proposal": (
            strip_local_paths(ledger["pending_direction_proposal"])
            if (ledger.get("pending_direction_proposal") or {}).get("status") in ("pending", "awaiting_decision", "pending_decision")
            else None
        ),
        "backtest_table": {
            "primary": [
                {"metric": "準確度分數（log loss，越低越好）", "market": "2.0235", "v1": "2.2111"},
                {"metric": "首選命中率", "market": "30.2%", "v1": "25.8%"},
                {"metric": "冠軍入三甲主力（頭三名）", "market": "60.9%", "v1": "約 55%"},
                {"metric": "冠軍入 3+2（頭五名）", "market": "78.7%", "v1": "—"},
                {"metric": "紙上回報（跟首選買獨贏，假設）", "market": "-17.8%", "v1": "-18.4%"},
            ],
            "note": "差距 +0.1877（z = 14.2）；最佳變體（基本面權重 0.05）2.0263，仍差過市場（差 +0.0029）。",
            "data_source": "數據來源：HKJC 官方 2023-09-01 至 2026-12-13 共 2,834 場、35,084 行出賽紀錄，剔除後評估 2,817 場。",
        },
        "steam_thresholds": [
            {"label": "強落飛", "rule": "勝率升 ≥3pp ＋ 賠率縮 ≥15% ＋ 彩池份額升 ≥2pp"},
            {"label": "中落飛", "rule": "勝率升 ≥1.5pp ＋（賠率縮 ≥8% 或彩池份額升 ≥1pp）"},
            {"label": "輕微受注", "rule": "勝率升 ≥0.75pp"},
            {"label": "退熱", "rule": "勝率跌 ≥2pp"},
            {"label": "疑似集中資金", "rule": "強落飛 ＋ 投注速度 ≥ 同場中位數 2 倍（只係彩池形態，唔證明大戶身份）"},
        ],
        "race_day_flow": [
            {"step": "1 初步分析", "detail": "賽日下午按賽事資料同基本面參考出初步名單（市場概率未開售時以基本面參考排序，標明未有市場）。"},
            {"step": "2 臨場監察", "detail": "開跑前持續快照賠率同彩池（T-60/30/15/10/5/3/1），T-3 市場排名出臨場版 3+2，突發消息已核實先入調整（上限 ±0.35）。"},
            {"step": "3 重大變化更正", "detail": "臨場版發出後只有已核實退賽（含後備補上）或騎師更換先出更正版，原版保留；純賠率/落飛變動唔推翻名單。"},
            {"step": "4 逐場覆盤", "detail": "賽後逐場記錄冠軍出自邊組、命中同準確度，累計監察指標，達證據門檻先提出方向建議。"},
        ],
        "backtest_recent": strip_local_paths(pack["backtest_recent_official"]),
        "backtest_old": strip_local_paths(pack["backtest_old"]),
        "definitions": {
            "final_probability": pack["v11_definitions"]["final_probability"],
            "fundamental": pack["v11_definitions"]["fundamental"],
            "steam": pack["v11_definitions"]["steam"],
            "value_candidates": pack["v11_definitions"]["value_candidates"],
            "snapshots": pack["v11_definitions"]["snapshots"],
            "selection": "三甲主力 = 最終排名 1–3；冷門備選 = 排名 4–5（附賠率、落飛標籤、模型參考排名、爆冷訊號）；落飛留意 = 排名 6–10 且強落飛，只作留意、獨立覆盤",
            "selection_evidence": "2024-09 起 1,987 場官方重跑：三甲主力覆蓋冠軍 60.9%，3+2 覆蓋 78.7%；模型分歧揀冷門只有 70.7%，已否決",
            "late_correction": "決策點係開跑前 3 分鐘（T-3）市場排名；臨場版發出後，純賠率/落飛變動唔推翻名單，只記錄覆盤；已核實退賽（含後備補上）或騎師更換先觸發即時更正版，原版保留、兩版一齊覆盤",
        },
        "governance": pack["governance"],
        "watch_metrics": [
            "冠軍出自邊組（三甲主力／冷門備選／落飛留意／名單以外）累計分佈，對照 60.9%／78.7% 基線",
            "基本面（T=4）與市場配對 log loss 差同 z（累計）",
            "強落飛組別實際勝率 vs T-3 市場預期（增量 pp）",
            "突發消息調整命中紀錄",
            "深覆盤：每 200 場或 20 個賽日",
        ],
    }

    out = HERE / "data.js"
    out.write_text(
        "window.SITE_DATA = " + json.dumps(data, ensure_ascii=False, indent=1).replace("信心三寶", "三甲主力").replace("爆冷兩隻", "冷門備選") + ";\n",
        encoding="utf-8",
    )
    print(f"data.js written at {now}; races_reviewed={reviewed}; meetings={len(meetings)}")


if __name__ == "__main__":
    main()
