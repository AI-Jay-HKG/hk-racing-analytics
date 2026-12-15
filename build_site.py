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
    "confidence3": "信心三寶",
    "longshot2": "爆冷兩隻",
    "watch": "落飛留意",
    "outside": "名單外",
}
LABEL_GROUP = {v: k for k, v in GROUP_LABEL.items()}
PICK_FIELDS = (
    "rank", "horse_no", "horse_name", "market_prob", "market_rank",
    "place_prob", "fundamental_rank", "odds", "steam_label",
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


def public_next_meeting(nm):
    if not nm:
        return None
    return {
        "date": nm.get("date"),
        "weekday": weekday_zh(nm),
        "venue": nm.get("venue"),
        "venue_zh": nm.get("venue_zh"),
        "course": course_zh(nm.get("course")),
        "races": [
            {"race_no": r.get("race_no"), "start_time_hkt": r.get("start_time_hkt")}
            for r in nm.get("races", [])
        ],
    }


def clean_pick(p):
    return {k: p[k] for k in PICK_FIELDS if p.get(k) is not None}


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
            "steam_label": r.get("steam_label"),
            "confidence": r.get("confidence"),
            "reason": "；".join(r.get("reasons_for") or []) or r.get("reason"),
            "risk": "；".join(r.get("reasons_against") or []) or r.get("risk"),
        }))
    rank = len(picks) + 1
    for r in runners.values():
        if r.get("horse_no") not in selected and r.get("steam_label") == "強落飛":
            picks.append(clean_pick({
                "rank": rank,
                "horse_no": r.get("horse_no"),
                "horse_name": r.get("horse_name_zh") or r.get("horse_name") or "",
                "market_prob": pct1(r.get("p_live") if r.get("p_live") is not None else r.get("p_market")),
                "market_rank": r.get("market_rank"),
                "place_prob": pct1(r.get("p_place")),
                "fundamental_rank": r.get("model_rank") or r.get("fundamental_rank"),
                "odds": r.get("odds") or r.get("win_odds"),
                "steam_label": r.get("steam_label"),
            }))
            rank += 1
    card = {"stage": stage, "picks": picks}
    if a.get("summary"):
        card["summary"] = a["summary"]
    corr = a.get("correction") or {}
    if stage == "live_correction":
        card["correction"] = {"note": corr.get("note") or a.get("correction_note") or ""}
    return card


def race_cards(r):
    cards = []
    for c in r.get("cards", []) or []:
        nc = {"stage": c.get("stage"), "picks": [clean_pick(p) for p in c.get("picks", [])]}
        if c.get("summary"):
            nc["summary"] = c["summary"]
        if c.get("stage") == "live_correction":
            nc["correction"] = {"note": (c.get("correction") or {}).get("note") or ""}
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
    live = next((c for c in cards if c.get("stage") == "live_correction"), None) \
        or next((c for c in cards if c.get("stage") == "live"), None) \
        or next((c for c in cards if c.get("stage") == "prelim"), None)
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
                race["review"] = {
                    "winner_horse_no": wno,
                    "winner_name": wname,
                    "winner_group": grp,
                    "winner_group_label": GROUP_LABEL.get(grp, ""),
                    "structural": review.get("structural") or review.get("structural_note") or "",
                }
            races.append(race)
        out.append({
            "date": m.get("date"),
            "venue": m.get("venue"),
            "venue_zh": m.get("venue_zh"),
            "races": races,
        })
    return out, groups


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
        "next_meeting": public_next_meeting(ledger.get("next_meeting")),
        "meetings": meetings,
        "cumulative": {
            "races_reviewed": reviewed,
            "top1_hits_live": cum.get("top1_hits_live", 0),
            "winner_in_top3_live": cum.get("winner_in_top3_live", 0),
            "winner_in_top5_live": cum.get("winner_in_top5_live", 0),
            "winner_groups": groups,
            "baselines": {"confidence3": 0.609, "top5": 0.7866},
        },
        "backtest_recent": strip_local_paths(pack["backtest_recent_official"]),
        "backtest_old": strip_local_paths(pack["backtest_old"]),
        "definitions": {
            "final_probability": pack["v11_definitions"]["final_probability"],
            "fundamental": pack["v11_definitions"]["fundamental"],
            "steam": pack["v11_definitions"]["steam"],
            "value_candidates": pack["v11_definitions"]["value_candidates"],
            "snapshots": pack["v11_definitions"]["snapshots"],
            "selection": "信心三寶 = 最終排名 1–3；爆冷兩隻 = 排名 4–5（附賠率、落飛標籤、模型參考排名、爆冷訊號）；落飛留意 = 排名 6–10 且強落飛，只作留意、獨立覆盤",
            "selection_evidence": "2024-09 起 1,987 場官方重跑：信心三寶覆蓋冠軍 60.9%，3+2 覆蓋 78.6%；模型分歧揀冷門只有 70.7%，已否決",
            "late_correction": "決策點係開跑前 3 分鐘（T-3）市場排名；臨場版發出後，純賠率/落飛變動唔推翻名單，只記錄覆盤；已核實退賽（含後備補上）或騎師更換先觸發即時更正版，原版保留、兩版一齊覆盤",
        },
        "governance": pack["governance"],
        "watch_metrics": [
            "冠軍出自邊組（信心三寶／爆冷兩隻／落飛留意／名單外）累計分佈，對照 60.9%／78.6% 基線",
            "基本面（T=4）與市場配對 log loss 差同 z（累計）",
            "強落飛組別實際勝率 vs T-3 市場預期（增量 pp）",
            "突發消息調整命中紀錄",
            "深覆盤：每 200 場或 20 個賽日",
        ],
    }

    out = HERE / "data.js"
    out.write_text(
        "window.SITE_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8",
    )
    print(f"data.js written at {now}; races_reviewed={reviewed}; meetings={len(meetings)}")


if __name__ == "__main__":
    main()
