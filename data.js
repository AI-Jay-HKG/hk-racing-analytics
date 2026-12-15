window.SITE_DATA = {
 "site_title": "香港賽馬量化分析系統",
 "site_subtitle": "HK Racing Analytics",
 "updated_at": "2026-12-15 13:43 HKT",
 "framework_version": "hkjc-racing-v1.2",
 "honesty": "紙上分析工具，唔登入投注戶口、唔落注、唔保證盈利。回測顯示跟市場揀馬長遠紙上仍蝕約18%（派彩扣減所致）；工具價值係紀律、量度同覆盤，唔係預測優勢。所有金額如有顯示均為紙上假設，除非用戶報告實際投注。",
 "next_meeting": {
  "date": "2026-12-16",
  "weekday": "星期三",
  "venue": "HV",
  "venue_zh": "跑馬地",
  "course": "C 賽道（向後移欄）",
  "status": "awaiting_preliminary",
  "races": [
   {
    "race_no": 1,
    "start_time_hkt": "18:40"
   },
   {
    "race_no": 2,
    "start_time_hkt": "19:10"
   },
   {
    "race_no": 3,
    "start_time_hkt": "19:40"
   },
   {
    "race_no": 4,
    "start_time_hkt": "20:10"
   },
   {
    "race_no": 5,
    "start_time_hkt": "20:40"
   },
   {
    "race_no": 6,
    "start_time_hkt": "21:10"
   },
   {
    "race_no": 7,
    "start_time_hkt": "21:45"
   },
   {
    "race_no": 8,
    "start_time_hkt": "22:15"
   },
   {
    "race_no": 9,
    "start_time_hkt": "22:50"
   }
  ],
  "prelim_at": "2026-12-16 16:30 HKT",
  "monitor_from": "2026-12-16 18:00 HKT 每 5 分鐘"
 },
 "meetings": [],
 "cumulative": {
  "races_reviewed": 0,
  "top1_hits_live": 0,
  "winner_in_top3_live": 0,
  "winner_in_top5_live": 0,
  "winner_groups": {
   "confidence3": 0,
   "longshot2": 0,
   "watch": 0,
   "outside": 0
  },
  "baselines": {
   "confidence3": 0.609,
   "top5": 0.7866
  },
  "logloss_live_avg": null,
  "logloss_market_avg": null,
  "paper_roi_note": "Paper only; ROI requires T-3 decision odds and official dividends. No edge claim before 200 reviewed races."
 },
 "structural_conclusion": {
  "conclusion": "無需改方向，維持 v1.2",
  "detail": "v1.2 市場主導框架經近幾年官方數據重跑驗證（1,987 場，市場 log loss 2.0235 對舊 v1 2.2111）；覆盤時持續監察冠軍組別分佈、基本面差距同強落飛增量，未達證據門檻唔改方向。"
 },
 "pending_direction_proposal": {
  "proposed_at": "2026-12-14T10:24:40+08:00",
  "status": "applied_user_approved",
  "proposal": "Upgrade to market-dominant v1.1: fundamental probability weight 0 (fundamental retained as explanatory/review signal, temperature T=3 if displayed); steam probability weight 0 (steam retained as label/review grouping until pool-investment snapshots prove increment); suspend value-candidate labelling until a calibrated challenger beats T-3 market out-of-sample; always display T-3 market ranking beside trial picks.",
  "evidence": [
   "Primary 2014-2018 (3603 races): blend w0.35 logloss 2.1714 vs market 2.0160, paired diff +0.1555 z≈17.5.",
   "Held-out 2018H1 (452 races): blend w0.35 logloss 2.1287 vs market 1.9990, diff +0.1297 z≈5.1.",
   "Live T-3 subset (1505 races): live proxy logloss 2.2628 vs T-3 market 2.0719, diff +0.1909 z≈11.3.",
   "Odds-only strong steam increment vs T-3 expectation = -0.32pp (897 runners); all tested WIN/QIN paper ROIs negative.",
   "Temperature/ablation variants: T=3 improves fundamental logloss to 2.3242 on 2017-2018 test but still worse than market 2.0018; T3 blend w0.05 still +0.0035 (z≈3.7). Removing suit/rating improves fundamental, removing form/jt worsens it.",
   "Recent external held-out: Kassden/iMa 2022-2025 (3322 races) best fundamental logloss 2.2367 vs market 2.0135; validation assigns zero fundamental weight. jerrydaphantom 2020-2026: market-free logistic Top1 24.91% vs market-aware 31.25%; top-pick ROI negative."
  ],
  "expected_impact": "Probability ranking should move closer to calibrated market baseline; fundamental/steam remain as explanatory and review signals until calibrated variants beat market out-of-sample.",
  "risks": "Market-dominant output may look less distinctive; fundamental signal could be underused if later ML/calibration improves it. Mitigation: keep fundamental/steam columns and review increments every meeting.",
  "honesty_boundary": "No version demonstrates a betting edge; paper ROI remains negative in tested strategies.",
  "question": "換唔換新方向？回覆『換』我先升版套用；回覆『維持』就繼續現行版本。",
  "user_decision_2026_12_14": "等近幾年官方重跑結果先決定",
  "decision_effect": "Do not apply v1.1 yet. Approved version remains hkjc-racing-v1. Dec 16 trial proceeds under v1 with market probability/ranking displayed and backtest caution. Re-ask switch/keep after recent official rerun results are delivered.",
  "recent_official_rerun": {
   "completed_at": "2026-12-14T20:10:00+08:00",
   "report": "~/workspace/goals/goal-5/files/BACKTEST-HKJC-RECENT-OFFICIAL-2026-12-14.md",
   "data": "HKJC official local results 2023-09-01 to 2026-12-13; 2834 race rows, 35084 runner rows; evaluated 2817 races / 34463 starters after void/cancelled exclusion",
   "adaptations": "Historical racecard unavailable: form rebuilt leakage-free from prior results by horse code; rating/weight proxy = band midpoint + actual weight relative; gear neutral; market = normalized final WIN odds (odds<=1.01 replaced by win_div/10); DISQ counted as starter non-winner; protest-relegated revised places used",
   "primary_2024_09_onwards": {
    "n_races": 1987,
    "market_ll": 2.0235,
    "market_top1": 0.302,
    "v1_t1_w0.35_ll": 2.2111,
    "v1_diff": 0.1877,
    "v1_z": 14.16,
    "best_tb_w0.05_ll": 2.0263,
    "best_diff": 0.0029,
    "best_z": 3.83,
    "fund_tbest_ll": 2.3487
   },
   "test_2025_09_onwards": {
    "n_races": 1140,
    "market_ll": 2.0461,
    "v1_t1_w0.35_ll": 2.2483,
    "v1_diff": 0.2022,
    "v1_z": 11.63,
    "best_tb_w0.05_ll": 2.049,
    "best_diff": 0.0029,
    "best_z": 2.88
   },
   "roi_primary": {
    "market_top1": -0.1777,
    "v1_top1": -0.1835,
    "best_top1": -0.173,
    "value_v1_edge5pp": -0.2628
   },
   "temperature_chosen": 4.0,
   "conclusion": "Recent official rerun confirms old backtest and external benchmarks: v1 blend significantly worse than market in every window; even T=4 w=0.05 remains significantly worse in primary and test windows. Evidence bar for market-dominant v1.1 met again. Awaiting user switch/keep decision; approved version remains hkjc-racing-v1 until user approves."
  },
  "applied_at": "2026-12-14T20:15:55+08:00",
  "user_approval": "用戶 2026-12-14 20:15 HKT：「咁暫時換v1.1，睇一排，你可能一路覆盤一路會察覺有變化，到時再改變」"
 },
 "backtest_table": {
  "primary": [
   {
    "metric": "準確度分數（log loss，越低越好）",
    "market": "2.0235",
    "v1": "2.2111"
   },
   {
    "metric": "首選命中率",
    "market": "30.2%",
    "v1": "25.8%"
   },
   {
    "metric": "冠軍入信心三寶（頭三名）",
    "market": "60.9%",
    "v1": "約 55%"
   },
   {
    "metric": "冠軍入 3+2（頭五名）",
    "market": "78.7%",
    "v1": "—"
   },
   {
    "metric": "紙上回報（跟首選買獨贏，假設）",
    "market": "-17.8%",
    "v1": "-18.4%"
   }
  ],
  "note": "差距 +0.1877（z = 14.2）；最佳變體（基本面權重 0.05）2.0263，仍差過市場（差 +0.0029）。",
  "data_source": "數據來源：HKJC 官方 2023-09-01 至 2026-12-13 共 2,834 場、35,084 行出賽紀錄，剔除後評估 2,817 場。"
 },
 "steam_thresholds": [
  {
   "label": "強落飛",
   "rule": "勝率升 ≥3pp ＋ 賠率縮 ≥15% ＋ 彩池份額升 ≥2pp"
  },
  {
   "label": "中落飛",
   "rule": "勝率升 ≥1.5pp ＋（賠率縮 ≥8% 或彩池份額升 ≥1pp）"
  },
  {
   "label": "輕微受注",
   "rule": "勝率升 ≥0.75pp"
  },
  {
   "label": "退熱",
   "rule": "勝率跌 ≥2pp"
  },
  {
   "label": "疑似集中資金",
   "rule": "強落飛 ＋ 投注速度 ≥ 同場中位數 2 倍（只係彩池形態，唔證明大戶身份）"
  }
 ],
 "race_day_flow": [
  {
   "step": "1 初步分析",
   "detail": "賽日下午按賽事資料同基本面參考出初步名單（市場概率未開售時以基本面參考排序，標明未有市場）。"
  },
  {
   "step": "2 臨場監察",
   "detail": "開跑前持續快照賠率同彩池（T-60/30/15/10/5/3/1），T-3 市場排名出臨場版 3+2，突發消息已核實先入調整（上限 ±0.35）。"
  },
  {
   "step": "3 重大變化更正",
   "detail": "臨場版發出後只有已核實退賽（含後備補上）或騎師更換先出更正版，原版保留；純賠率/落飛變動唔推翻名單。"
  },
  {
   "step": "4 逐場覆盤",
   "detail": "賽後逐場記錄冠軍組別、命中同準確度，累計監察指標，達證據門檻先提出方向建議。"
  }
 ],
 "backtest_recent": {
  "data": "HKJC 官方本地賽果 2023-09-01 至 2026-12-13，2,834 場、35,084 行出賽紀錄；評估 2,817 場",
  "primary_window_2024_09_onwards": {
   "races": 1987,
   "market_logloss": 2.0235,
   "market_top1": 0.302,
   "market_top3": 0.609,
   "market_top5": 0.7866,
   "v1_logloss": 2.2111,
   "v1_top1": 0.2582,
   "diff": 0.1877,
   "z": 14.2,
   "best_variant_T4_w005_logloss": 2.0263,
   "best_variant_diff": 0.0029,
   "paper_roi_market_top1": -0.1777,
   "paper_roi_v1_top1": -0.1835
  },
  "test_window_2025_09_onwards": {
   "races": 1140,
   "market_logloss": 2.0461,
   "v1_logloss": 2.2483,
   "diff": 0.2022,
   "z": 11.6
  },
  "plain_language": "跟市場揀第一名 100 場中約 30 場；跟舊 v1 混合約 26 場；冠軍喺頭三名入面市場約 61%、v1 約 55%"
 },
 "backtest_old": {
  "data": "2008–2018 歷史數據，主窗 2014–2018 共 3,603 場",
  "market_logloss": 2.016,
  "v1_logloss": 2.1714,
  "strong_steam_increment_pp": -0.32
 },
 "definitions": {
  "final_probability": "市場概率（賠率正規化）；臨場版 = T-3 市場概率 × 已核實突發消息調整（上限 ±0.35）",
  "fundamental": "權重 0，只作解釋同覆盤參考；顯示用溫度 T=4 校準",
  "steam": "權重 0，只作落飛標籤同覆盤分組；強落飛門檻：概率升 ≥3pp、賠率縮 ≥15%、彩池份額升 ≥2pp；疑似集中資金 = 強落飛 + 投注速度 ≥ 中位數 2 倍（只係彩池形態，唔證明大戶身份）",
  "value_candidates": "已暫停，直至有挑戰者樣本外顯著贏 T-3 市場",
  "snapshots": "T-60/T-30/T-15/T-10/T-5/T-3/T-1 賠率同彩池快照；臨場分析喺開跑前 3–5 分鐘",
  "selection": "信心三寶 = 最終排名 1–3；爆冷兩隻 = 排名 4–5（附賠率、落飛標籤、模型參考排名、爆冷訊號）；落飛留意 = 排名 6–10 且強落飛，只作留意、獨立覆盤",
  "selection_evidence": "2024-09 起 1,987 場官方重跑：信心三寶覆蓋冠軍 60.9%，3+2 覆蓋 78.6%；模型分歧揀冷門只有 70.7%，已否決",
  "late_correction": "決策點係開跑前 3 分鐘（T-3）市場排名；臨場版發出後，純賠率/落飛變動唔推翻名單，只記錄覆盤；已核實退賽（含後備補上）或騎師更換先觸發即時更正版，原版保留、兩版一齊覆盤"
 },
 "governance": "方向/權重變更要證據達門檻（挑戰者樣本外配對 log loss 顯著贏 T-3 市場，z≥2 且差異具實質意義）加用戶批准；未批准唔套用；沉默唔等於批准",
 "watch_metrics": [
  "冠軍出自邊組（信心三寶／爆冷兩隻／落飛留意／名單外）累計分佈，對照 60.9%／78.6% 基線",
  "基本面（T=4）與市場配對 log loss 差同 z（累計）",
  "強落飛組別實際勝率 vs T-3 市場預期（增量 pp）",
  "突發消息調整命中紀錄",
  "深覆盤：每 200 場或 20 個賽日"
 ]
};
