#!/usr/bin/env python3
"""Generate data.js for the public HK Racing Analytics site from the ledger.

Source of truth: ~/workspace/goals/goal-5/hidden_files/ledger_hkjc.json
Output: data.js beside this script (window.SITE_DATA = {...}).
Run after every prelim / live / review update, then push the snapshot.
"""
import json
from datetime import datetime, timezone, timedelta
from pathlib import Path

HKT = timezone(timedelta(hours=8))
HERE = Path(__file__).resolve().parent
LEDGER = Path.home() / "workspace/goals/goal-5/hidden_files/ledger_hkjc.json"
DATAPACK = Path.home() / "workspace/goals/goal-5/hidden_files/tool_datapack.json"


def main():
    ledger = json.loads(LEDGER.read_text(encoding="utf-8"))
    pack = json.loads(DATAPACK.read_text(encoding="utf-8"))
    now = datetime.now(HKT).strftime("%Y-%m-%d %H:%M HKT")

    cum = ledger.get("cumulative", {})
    reviewed = cum.get("races_reviewed", 0)
    meetings = ledger.get("meetings", [])

    # Winner-group distribution from reviewed meetings (if present)
    groups = {"confidence3": 0, "longshot2": 0, "watch": 0, "outside": 0}
    for m in meetings:
        for r in m.get("races", []):
            g = (r.get("review") or {}).get("winner_group")
            if g in groups:
                groups[g] += 1

    data = {
        "site_title": "香港賽馬量化分析系統",
        "site_subtitle": "HK Racing Analytics",
        "updated_at": now,
        "framework_version": ledger.get("approved_version", "hkjc-racing-v1.2"),
        "honesty": pack["honesty"],
        "next_meeting": ledger.get("next_meeting"),
        "meetings": meetings,
        "cumulative": {
            "races_reviewed": reviewed,
            "top1_hits_live": cum.get("top1_hits_live", 0),
            "winner_in_top3_live": cum.get("winner_in_top3_live", 0),
            "winner_in_top5_live": cum.get("winner_in_top5_live", 0),
            "winner_groups": groups,
            "baselines": {"confidence3": 0.609, "top5": 0.7866},
        },
        "backtest_recent": pack["backtest_recent_official"],
        "backtest_old": pack["backtest_old"],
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
