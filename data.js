window.SITE_DATA = {
 "site_title": "香港賽馬量化分析系統",
 "site_subtitle": "HK Racing Analytics",
 "updated_at": "2026-12-18 11:56 HKT",
 "framework_version": "hkjc-racing-v1.2",
 "honesty": "紙上分析工具，唔登入投注戶口、唔落注、唔保證盈利。回測顯示跟市場揀馬長遠紙上仍蝕約18%（派彩扣減所致）；工具價值係紀律、量度同覆盤，唔係預測優勢。所有金額如有顯示均為紙上假設，除非用戶報告實際投注。",
 "next_meeting": {
  "date": "2026-12-20",
  "weekday": "星期日",
  "venue": "ST",
  "venue_zh": "沙田",
  "course": "草地 C+3 賽道；第4、5場全天候跑道",
  "status": "jobs_created_awaiting_race_day",
  "races": [
   {
    "race_no": 1,
    "start_time_hkt": "12:30"
   },
   {
    "race_no": 2,
    "start_time_hkt": "13:00"
   },
   {
    "race_no": 3,
    "start_time_hkt": "13:30"
   },
   {
    "race_no": 4,
    "start_time_hkt": "14:05"
   },
   {
    "race_no": 5,
    "start_time_hkt": "14:35"
   },
   {
    "race_no": 6,
    "start_time_hkt": "15:05"
   },
   {
    "race_no": 7,
    "start_time_hkt": "15:40"
   },
   {
    "race_no": 8,
    "start_time_hkt": "16:10"
   },
   {
    "race_no": 9,
    "start_time_hkt": "16:40"
   },
   {
    "race_no": 10,
    "start_time_hkt": "17:15"
   },
   {
    "race_no": 11,
    "start_time_hkt": "17:50"
   }
  ],
  "starters": 148,
  "reserves": 22
 },
 "calibration": {
  "backtest": {
   "window": "2024-09-01 起官方數據",
   "races": 1987,
   "runners": 24559,
   "favourite_pred_pct": 29.5,
   "favourite_actual_pct": 30.9,
   "bins": [
    {
     "lo": 0.0,
     "hi": 0.02,
     "n": 5739,
     "pred_pct": 1.1,
     "actual_pct": 1.0,
     "ci95_pp": 0.3,
     "wins": 58
    },
    {
     "lo": 0.02,
     "hi": 0.05,
     "n": 5913,
     "pred_pct": 3.3,
     "actual_pct": 3.1,
     "ci95_pp": 0.4,
     "wins": 182
    },
    {
     "lo": 0.05,
     "hi": 0.08,
     "n": 3796,
     "pred_pct": 6.2,
     "actual_pct": 6.1,
     "ci95_pp": 0.8,
     "wins": 231
    },
    {
     "lo": 0.08,
     "hi": 0.12,
     "n": 3815,
     "pred_pct": 9.5,
     "actual_pct": 9.3,
     "ci95_pp": 0.9,
     "wins": 356
    },
    {
     "lo": 0.12,
     "hi": 0.17,
     "n": 2291,
     "pred_pct": 14.3,
     "actual_pct": 15.1,
     "ci95_pp": 1.5,
     "wins": 345
    },
    {
     "lo": 0.17,
     "hi": 0.23,
     "n": 1404,
     "pred_pct": 19.7,
     "actual_pct": 20.4,
     "ci95_pp": 2.1,
     "wins": 286
    },
    {
     "lo": 0.23,
     "hi": 0.3,
     "n": 858,
     "pred_pct": 26.0,
     "actual_pct": 26.1,
     "ci95_pp": 2.9,
     "wins": 224
    },
    {
     "lo": 0.3,
     "hi": 0.4,
     "n": 455,
     "pred_pct": 33.8,
     "actual_pct": 34.7,
     "ci95_pp": 4.4,
     "wins": 158
    },
    {
     "lo": 0.4,
     "hi": 1.01,
     "n": 288,
     "pred_pct": 50.4,
     "actual_pct": 52.1,
     "ci95_pp": 5.7,
     "wins": 150
    }
   ]
  },
  "live": {
   "races_reviewed": 9,
   "picks": 45,
   "bins": [
    {
     "lo": 0.0,
     "hi": 0.02,
     "n": 0,
     "pred_pct": null,
     "actual_pct": null,
     "ci95_pp": null,
     "wins": 0
    },
    {
     "lo": 0.02,
     "hi": 0.05,
     "n": 0,
     "pred_pct": null,
     "actual_pct": null,
     "ci95_pp": null,
     "wins": 0
    },
    {
     "lo": 0.05,
     "hi": 0.08,
     "n": 3,
     "pred_pct": 7.2,
     "actual_pct": 0.0,
     "ci95_pp": 28.1,
     "wins": 0
    },
    {
     "lo": 0.08,
     "hi": 0.12,
     "n": 17,
     "pred_pct": 9.7,
     "actual_pct": 0.0,
     "ci95_pp": 9.2,
     "wins": 0
    },
    {
     "lo": 0.12,
     "hi": 0.17,
     "n": 15,
     "pred_pct": 13.7,
     "actual_pct": 26.7,
     "ci95_pp": 20.5,
     "wins": 4
    },
    {
     "lo": 0.17,
     "hi": 0.23,
     "n": 7,
     "pred_pct": 20.3,
     "actual_pct": 0.0,
     "ci95_pp": 17.7,
     "wins": 0
    },
    {
     "lo": 0.23,
     "hi": 0.3,
     "n": 3,
     "pred_pct": 25.0,
     "actual_pct": 0.0,
     "ci95_pp": 28.1,
     "wins": 0
    },
    {
     "lo": 0.3,
     "hi": 0.4,
     "n": 0,
     "pred_pct": null,
     "actual_pct": null,
     "ci95_pp": null,
     "wins": 0
    },
    {
     "lo": 0.4,
     "hi": 1.01,
     "n": 0,
     "pred_pct": null,
     "actual_pct": null,
     "ci95_pp": null,
     "wins": 0
    }
   ],
   "note": "即時累計只計名單馬（臨場版 picks），樣本細，僅供參考"
  },
  "method": "市場機率 = 獨贏賠率倒數全場歸一化；分組比較預測機率 vs 實際勝出頻率，附 95% 區間（Wilson score）"
 },
 "walkforward": {
  "protocol": "meeting-blocked expanding window; features strictly prior-date (purge by construction); embargo: parameter selection must end >=1 meeting before test meeting; meeting-clustered SE; multiple-testing corrected bar; log-loss means over winner rows (dead-heat races contribute one row per winner)",
  "primary_from": "2024-09-01",
  "test_from": "2025-03-01",
  "test_races": 1522,
  "test_winner_rows": 1525,
  "test_dead_heat_races": 3,
  "test_meetings": 155,
  "market_ll": 2.0387,
  "challengers": {
   "p_fund_t4": {
    "mean_ll": 2.3687,
    "diff_vs_market": 0.33,
    "se_clustered": 0.0189,
    "z_clustered": 17.43,
    "se_naive": 0.0178,
    "z_naive": 18.49,
    "verdict_corrected": {
     "z": -17.432,
     "n_variants": 4,
     "required_z": 2.498,
     "p_value": 0.0,
     "adjusted_p": 0.0,
     "passes_corrected_bar": false,
     "passes_naive_bar": false
    },
    "challenger_beats_market_corrected": false,
    "market_advantage_significant_corrected": true
   },
   "p_fund_t1": {
    "mean_ll": 3.3025,
    "diff_vs_market": 1.2638,
    "se_clustered": 0.0437,
    "z_clustered": 28.91,
    "se_naive": 0.0456,
    "z_naive": 27.71,
    "verdict_corrected": {
     "z": -28.909,
     "n_variants": 4,
     "required_z": 2.498,
     "p_value": 0.0,
     "adjusted_p": 0.0,
     "passes_corrected_bar": false,
     "passes_naive_bar": false
    },
    "challenger_beats_market_corrected": false,
    "market_advantage_significant_corrected": true
   },
   "p_blend05": {
    "mean_ll": 2.0416,
    "diff_vs_market": 0.0029,
    "se_clustered": 0.0009,
    "z_clustered": 3.23,
    "se_naive": 0.0009,
    "z_naive": 3.33,
    "verdict_corrected": {
     "z": -3.228,
     "n_variants": 4,
     "required_z": 2.498,
     "p_value": 0.001248397401621304,
     "adjusted_p": 0.004984246410111859,
     "passes_corrected_bar": false,
     "passes_naive_bar": false
    },
    "challenger_beats_market_corrected": false,
    "market_advantage_significant_corrected": true
   },
   "p_blend35": {
    "mean_ll": 2.2368,
    "diff_vs_market": 0.1981,
    "se_clustered": 0.0145,
    "z_clustered": 13.62,
    "se_naive": 0.0151,
    "z_naive": 13.12,
    "verdict_corrected": {
     "z": -13.617,
     "n_variants": 4,
     "required_z": 2.498,
     "p_value": 0.0,
     "adjusted_p": 0.0,
     "passes_corrected_bar": false,
     "passes_naive_bar": false
    },
    "challenger_beats_market_corrected": false,
    "market_advantage_significant_corrected": true
   }
  },
  "n_challengers": 4
 },
 "meetings": [
  {
   "date": "2026-12-16",
   "venue": "HV",
   "venue_zh": "跑馬地",
   "races": [
    {
     "race_no": 1,
     "start_time_hkt": "18:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "北極之錶",
         "market_prob": 17.4,
         "market_rank": 1,
         "place_prob": 47.8,
         "fundamental_rank": 3,
         "odds": 4.7,
         "place_odds": 1.8,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（17.4%，獨贏4.7）；基本面參考排名第3；2次入三甲（4/3/3/6/9/4）；4檔、負135磅、評分40，艾兆禮／廖康銘",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "幸運同行",
         "market_prob": 14.9,
         "market_rank": 2,
         "place_prob": 42.4,
         "fundamental_rank": 10,
         "odds": 5.5,
         "place_odds": 2.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.9%，獨贏5.5）；基本面參考排名第10；1次入三甲（6/4/3/4/7/13）；10檔、負115磅、評分19，楊明綸／蔡約翰",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "競駿勇士",
         "market_prob": 13.7,
         "market_rank": 3,
         "place_prob": 39.6,
         "fundamental_rank": 1,
         "odds": 6.0,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.7%，獨贏6.0）；基本面參考排名第1；近6仗1勝、2次入三甲（1/2/6/7/12/7）；12檔、負130磅、評分35，田泰安／方嘉柏",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "連連好運",
         "market_prob": 12.0,
         "market_rank": 4,
         "place_prob": 35.7,
         "fundamental_rank": 2,
         "odds": 6.8,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（12.0%，獨贏6.8）；基本面參考排名第2；近6仗1勝、1次入三甲（5/4/12/7/1/6）；8檔、負131磅、評分36，黎應揚／文家良；爆冷訊號：基本面參考第2高過市場第4；位置概率36%唔低",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "架勢奇爸",
         "market_prob": 8.6,
         "market_rank": 5,
         "place_prob": 26.8,
         "fundamental_rank": 9,
         "odds": 9.5,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.6%，獨贏9.5）；基本面參考排名第9；2次入三甲（7/3/2/11/5/6）；11檔、負118磅、評分23，紀仁安／告東尼；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第9，同市場睇法有分歧；11檔偏外，跑馬地C賽道要蝕位"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係2號北極之錶（開盤至今+4.7pp）；下午至今最大郁動係2號北極之錶（+0.83pp）。獨贏池HK$3,914,286，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "北極之錶",
         "market_prob": 22.5,
         "market_rank": 1,
         "place_prob": 57.7,
         "fundamental_rank": 3,
         "odds": 3.6,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.5%，獨贏3.6）；基本面參考排名第3；2次入三甲（4/3/3/6/9/4）；4檔、負135磅、評分40，艾兆禮／廖康銘；落飛標籤無明顯變化（T-30至今-0.17pp；初步版至今+5.1pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "幸運同行",
         "market_prob": 13.3,
         "market_rank": 2,
         "place_prob": 39.3,
         "fundamental_rank": 10,
         "odds": 6.1,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.3%，獨贏6.1）；基本面參考排名第10；1次入三甲（6/4/3/4/7/13）；10檔、負115磅、評分19，楊明綸／蔡約翰；落飛標籤無明顯變化（T-30至今-0.32pp；初步版至今-1.6pp）",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "競駿勇士",
         "market_prob": 12.9,
         "market_rank": 3,
         "place_prob": 38.2,
         "fundamental_rank": 1,
         "odds": 6.3,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.9%，獨贏6.3）；基本面參考排名第1；近6仗1勝、2次入三甲（1/2/6/7/12/7）；12檔、負130磅、評分35，田泰安／方嘉柏；落飛標籤無明顯變化（T-30至今+0.11pp；初步版至今-0.8pp）",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "連連好運",
         "market_prob": 11.0,
         "market_rank": 4,
         "place_prob": 33.4,
         "fundamental_rank": 2,
         "odds": 7.4,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.0%，獨贏7.4）；基本面參考排名第2；近6仗1勝、1次入三甲（5/4/12/7/1/6）；8檔、負131磅、評分36，黎應揚／文家良；落飛標籤無明顯變化（T-30至今+0.06pp；初步版至今-1.1pp）；爆冷訊號：基本面參考第2高過市場第4",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "架勢奇爸",
         "market_prob": 8.5,
         "market_rank": 5,
         "place_prob": 26.9,
         "fundamental_rank": 9,
         "odds": 9.5,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.5%，獨贏9.5）；基本面參考排名第9；2次入三甲（7/3/2/11/5/6）；11檔、負118磅、評分23，紀仁安／告東尼；落飛標籤無明顯變化（T-30至今+0.03pp；初步版至今-0.1pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第9，同市場睇法有分歧；11檔偏外，跑馬地C賽道要蝕位"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 18:33，18:34發出）：市場頭5同初步版一致（三甲主力2號12號5號、冷門備選4號11號）。初步版至今最大升幅係2號北極之錶（+5.1pp，標籤中落飛）；T-30至今最大郁動係8號多利神駒（+0.56pp）。獨贏池HK$8,532,046；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項「--」，無退出/後備/換騎師/裝備變更；6號光明傳承超磅2磅至131磅（初步版前已知，news_adj=0）。",
       "data_as_of": "2026-12-16T18:33+08:00",
       "issued_at": "2026-12-16T18:34:52+08:00"
      }
     ],
     "race_info": "蒼鷺讓賽 2200米 第五班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 12,
      "winner_name": "幸運同行",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍12號幸運同行屬三甲主力（臨場排名第2），3+2覆蓋命中；頭3名有2匹入正式名單（12號、5號），亞軍1號機緣燦爛（臨場第11、52倍）喺名單外。臨場版同初步版頭5名單一致，冠軍排名同為第2，臨場更新冇改善排名；基本面參考將冠軍排第10，呢場差過市場。樣本只有1場，未達任何方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 12號幸運同行；2: 1號機緣燦爛；3: 5號競駿勇士；4: 7號型到爆；5: 4號連連好運；6: 8號多利神駒；7: 6號光明傳承",
      "note": "冠軍12號幸運同行（三甲主力、臨場第2、T-3獨贏6.1、最終4.9）勝出；首選2號北極之錶未入頭4名，top1未中。臨場版log loss 2.0186、Brier 0.8548；初步版log loss 1.9042（冠軍初步概率較高，呢場初步版分數較好）；基本面參考log loss 2.9570、冠軍排第10，差過市場。教訓：1場樣本只作記錄，尾段12號由6.1落飛至4.9勝出係尾段資金量度嘅第一個數據點，未達改決策點門檻。",
      "correction_note": "",
      "steam_note": "臨場落飛（T-30參考）全場「無明顯變化」、強落飛0匹、落飛留意無馬（賠率頁無逐匹投注額，強落飛未可核實）。初步版至今中落飛只有2號北極之錶，未入頭4名。尾段（臨場版至18:41最終賠率）中落飛4號、8號、12號：12號勝出，4號、8號未入頭4名；尾段組別實際1勝對T-3預期0.316勝（n=3，樣本極細，只記錄）。最終市場將冠軍仍排第2，log loss 1.7871 對臨場版 2.0186，尾段資金呢場輕微跑贏T-3預期，但1場唔構成證據。尾段頭5換位（8號入、11號出）兩匹都未入頭4名，對賽果無影響。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項「--」，6號光明傳承超磅2磅屬初步版前已知、調整0，6號未入頭4名。無臨場更正觸發（名單內馬匹無退出/換騎師），更正規則呢場未受考驗。",
      "rank_prelim": 2,
      "rank_live": 2,
      "rank_correction": null,
      "rank_market": 2,
      "logloss_live": 2.018617,
      "logloss_correction": null,
      "logloss_market": 2.018617
     }
    },
    {
     "race_no": 2,
     "start_time_hkt": "19:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 9,
         "horse_name": "飈誌",
         "market_prob": 15.7,
         "market_rank": 1,
         "place_prob": 43.4,
         "fundamental_rank": 2,
         "odds": 5.2,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（15.7%，獨贏5.2）；基本面參考排名第2；2次入三甲（9/3/11/3/13/6）；3檔、負128磅、評分33，麥文堅／黎昭昇",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 4,
         "horse_name": "辣得金",
         "market_prob": 12.7,
         "market_rank": 2,
         "place_prob": 36.7,
         "fundamental_rank": 1,
         "odds": 6.4,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.7%，獨贏6.4）；基本面參考排名第1；近6仗1勝、2次入三甲（8/9/5/1/6/2）；2檔、負132磅、評分37，袁幸堯／巫偉傑",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "佳佳友",
         "market_prob": 11.5,
         "market_rank": 3,
         "place_prob": 33.7,
         "fundamental_rank": 3,
         "odds": 7.1,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.5%，獨贏7.1）；基本面參考排名第3；1次入三甲（2/9/11/6/8/7）；8檔、負135磅、評分40，黃寶妮／韋達",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "洛河",
         "market_prob": 10.9,
         "market_rank": 4,
         "place_prob": 32.1,
         "fundamental_rank": 5,
         "odds": 7.5,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.9%，獨贏7.5）；基本面參考排名第5；2次入三甲（11/6/6/2/11/3）；5檔、負122磅、評分27，杜苑欣／丁冠豪；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "最近一仗跑第11，狀態要臨場再確認"
        },
        {
         "rank": 5,
         "horse_no": 10,
         "horse_name": "陸小鳳",
         "market_prob": 8.2,
         "market_rank": 5,
         "place_prob": 25.2,
         "fundamental_rank": 7,
         "odds": 9.9,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.2%，獨贏9.9）；基本面參考排名第7；1次入三甲（3/13/5/9/14/10）；7檔、負125磅、評分30，金誠剛／葉楚航；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係5號首駿（開盤至今+2.0pp）；下午至今最大郁動係5號首駿（+0.92pp）。獨贏池HK$2,700,466，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 9,
         "horse_name": "飈誌",
         "market_prob": 17.0,
         "market_rank": 1,
         "place_prob": 46.5,
         "fundamental_rank": 2,
         "odds": 4.8,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（17.0%，獨贏4.8）；基本面參考排名第2；2次入三甲（9/3/11/3/13/6）；3檔、負128磅、評分33，麥文堅／黎昭昇；落飛標籤無明顯變化（T-30至今-0.29pp；初步版至今+1.3pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "佳佳友",
         "market_prob": 14.0,
         "market_rank": 2,
         "place_prob": 40.1,
         "fundamental_rank": 3,
         "odds": 5.8,
         "place_odds": 1.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.0%，獨贏5.8）；基本面參考排名第3；1次入三甲（2/9/11/6/8/7）；8檔、負135磅、評分40，黃寶妮／韋達；落飛標籤中落飛（T-30至今+2.45pp；初步版至今+2.6pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 4,
         "horse_name": "辣得金",
         "market_prob": 13.3,
         "market_rank": 3,
         "place_prob": 38.5,
         "fundamental_rank": 1,
         "odds": 6.1,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.3%，獨贏6.1）；基本面參考排名第1；近6仗1勝、2次入三甲（8/9/5/1/6/2）；2檔、負132磅、評分37，袁幸堯／巫偉傑；落飛標籤無明顯變化（T-30至今+0.05pp；初步版至今+0.6pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "洛河",
         "market_prob": 10.6,
         "market_rank": 4,
         "place_prob": 31.7,
         "fundamental_rank": 5,
         "odds": 7.7,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.6%，獨贏7.7）；基本面參考排名第5；2次入三甲（11/6/6/2/11/3）；5檔、負122磅、評分27，杜苑欣／丁冠豪；落飛標籤無明顯變化（T-30至今-0.10pp；初步版至今-0.3pp）；爆冷訊號：位置概率32%唔低",
         "risk": "最近一仗跑第11，狀態要臨場再確認"
        },
        {
         "rank": 5,
         "horse_no": 10,
         "horse_name": "陸小鳳",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.2,
         "fundamental_rank": 7,
         "odds": 10.0,
         "place_odds": 3.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第7；1次入三甲（3/13/5/9/14/10）；7檔、負125磅、評分30，金誠剛／葉楚航；落飛標籤無明顯變化（T-30至今+0.03pp；初步版至今-0.1pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 19:02，19:05發出）：市場頭5名單同初步版相同、次序有變（三甲主力9號1號4號、冷門備選11號10號）。初步版至今最大升幅係1號佳佳友（+2.6pp，標籤中落飛）；T-30至今最大郁動係1號佳佳友（+2.45pp）。獨贏池HK$8,009,889；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項「--」，無退出/後備/換騎師/裝備變更；7號增旺超磅1磅至130磅、10號陸小鳳超磅2磅至127磅（初步版前已知，news_adj=0）。",
       "data_as_of": "2026-12-16T19:02+08:00",
       "issued_at": "2026-12-16T19:05:56+08:00"
      }
     ],
     "race_info": "雲雀讓賽 1000米 第五班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 2,
      "winner_name": "經典多寶",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍2號經典多寶屬名單外（臨場排名第8、基本面參考第9、最終15倍），3+2覆蓋未中；頭3名只有1號佳佳友（三甲主力）入正式名單，首選9號飈誌跑第9名。市場同基本面都冇捉到冠軍，屬3+2覆蓋率設計預期內約21.3%落空嘅樣本。累計2場：三甲主力命中1場、3+2覆蓋1場（50%，基線60.9%/78.7%，樣本極細），未達任何方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 2號經典多寶；2: 1號佳佳友；3: 7號增旺；4: 4號辣得金；5: 10號陸小鳳；6: 11號洛河；7: 12號千杯；8: 8號精算奕然；9: 9號飈誌；10: 6號喆喆友福；11: 3號廚神；12: 5號首駿",
      "note": "冠軍2號經典多寶（名單外、臨場第8、T-3獨贏14.0、最終15.5，獨贏派155.00）勝出；亞軍1號佳佳友（三甲主力）、季軍7號增旺（名單外）、殿軍4號辣得金（三甲主力）；首選9號飈誌跑第9名，top1未中。臨場版log loss 2.8444、Brier 0.9878；初步版log loss 2.6901（冠軍初步排第6）；基本面參考log loss 3.0346、冠軍排第9，呢場同市場一樣冇訊號。教訓：15倍冷門兼尾段輕微退熱（14→15.5）勝出，市場同基本面都冇捉到；2場樣本只作記錄，未達改方向門檻。更正：原覆盤誤報4號冠軍，已按官方賽果更正（見correction_reason）。",
      "correction_note": "賽果更正（19:35）：原覆盤誤讀冠軍為4號辣得金，已按官方賽果更正為2號經典多寶並重算全部指標；臨場版名單本身無更正（無退出/換騎師觸發）。",
      "steam_note": "臨場落飛（T-30參考）中落飛只有1號佳佳友（+2.45pp），跑第2名（位置命中）；強落飛0匹、落飛留意無馬（賠率頁無逐匹投注額，強落飛未可核實）。尾段（臨場版19:02至19:18最終賠率）：5號首駿16→7.6、7號增旺13→6.7、4號辣得金6.1→5.5落飛，9號飈誌4.8→7.5退熱；尾段中落飛以上組別[5, 7]實際0勝對T-3預期0.114勝（n=2；7號跑第3、5號跑第12包尾）。冠軍2號尾段輕微退熱（14→15.5，概率5.82%→5.44%）。最終市場log loss 2.9110 差過臨場版 2.8444，尾段資金呢場冇跑贏T-3預期；累計2場尾段組別1勝對預期0.430勝（n=5），只記錄，未達改決策點門檻。臨場版按更正規則不變係正確處理（無已核實退出/換騎師，唔觸發更正）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項「--」；7號增旺超磅1磅、10號陸小鳳超磅2磅屬初步版前已知、調整0，7號跑第3名、10號跑第5名。無臨場更正觸發（名單內馬匹無退出/換騎師；19:05尾段檢查騎師逐匹一致），更正規則呢場未受考驗。",
      "rank_prelim": 6,
      "rank_live": 8,
      "rank_correction": null,
      "rank_market": 8,
      "logloss_live": 2.844437,
      "logloss_correction": null,
      "logloss_market": 2.844437
     }
    },
    {
     "race_no": 3,
     "start_time_hkt": "19:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "靖哥哥",
         "market_prob": 28.8,
         "market_rank": 1,
         "place_prob": 67.9,
         "fundamental_rank": 1,
         "odds": 2.8,
         "place_odds": 1.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（28.8%，獨贏2.8）；基本面參考排名第1；近6仗2勝、4次入三甲（1/1/2/2/9/12）；9檔、負129磅、評分53，袁幸堯／甘敏斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "歷勝",
         "market_prob": 11.5,
         "market_rank": 2,
         "place_prob": 35.9,
         "fundamental_rank": 6,
         "odds": 7.0,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（11.5%，獨贏7.0）；基本面參考排名第6；1次入三甲（4/13/8/5/2/10）；5檔、負118磅、評分42，何澤堯／呂健威",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "可靠大師",
         "market_prob": 10.1,
         "market_rank": 3,
         "place_prob": 32.0,
         "fundamental_rank": 2,
         "odds": 8.0,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.1%，獨贏8.0）；基本面參考排名第2；1次入三甲（11/3/4/7/11/12）；6檔、負135磅、評分59，黎應揚／大衛希斯",
         "risk": "最近一仗跑第11，狀態要臨場再確認"
        },
        {
         "rank": 4,
         "horse_no": 8,
         "horse_name": "老鼠斑",
         "market_prob": 9.4,
         "market_rank": 4,
         "place_prob": 30.1,
         "fundamental_rank": 3,
         "odds": 8.6,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.4%，獨贏8.6）；基本面參考排名第3；2次入三甲（8/12/6/6/3/2）；3檔、負121磅、評分45，黃智弘／沈集成；爆冷訊號：基本面參考第3高過市場第4",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 2,
         "horse_name": "星火燎原",
         "market_prob": 8.8,
         "market_rank": 5,
         "place_prob": 28.4,
         "fundamental_rank": 5,
         "odds": 9.2,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.8%，獨贏9.2）；基本面參考排名第5；近6仗未入三甲（9/8/9/13/11/11）；2檔、負132磅、評分56，巫顯東／徐雨石；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係4號靖哥哥（開盤至今+2.6pp）；下午至今最大郁動係12號歷勝（+0.73pp）。獨贏池HK$2,415,682，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "靖哥哥",
         "market_prob": 24.8,
         "market_rank": 1,
         "place_prob": 61.7,
         "fundamental_rank": 1,
         "odds": 3.3,
         "place_odds": 1.6,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（24.8%，獨贏3.3）；基本面參考排名第1；近6仗2勝、4次入三甲（1/1/2/2/9/12）；9檔、負129磅、評分53，袁幸堯／甘敏斯；落飛標籤退熱（T-30至今-5.31pp；初步版至今-4.0pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "歷勝",
         "market_prob": 12.8,
         "market_rank": 2,
         "place_prob": 38.4,
         "fundamental_rank": 6,
         "odds": 6.4,
         "place_odds": 2.7,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.8%，獨贏6.4）；基本面參考排名第6；1次入三甲（4/13/8/5/2/10）；5檔、負118磅、評分42，何澤堯／呂健威；落飛標籤輕微受注（T-30至今+1.33pp；初步版至今+1.3pp）",
         "risk": "超磅2磅至120磅（19:19公佈，賠率表仍列118磅）"
        },
        {
         "rank": 3,
         "horse_no": 11,
         "horse_name": "紅悅舍",
         "market_prob": 10.6,
         "market_rank": 3,
         "place_prob": 32.9,
         "fundamental_rank": 8,
         "odds": 7.7,
         "place_odds": 2.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.6%，獨贏7.7）；基本面參考排名第8；1次入三甲（3/8/11/4/9/6）；12檔、負119磅、評分43，楊明綸／韋達；落飛標籤中落飛（T-30至今+4.37pp；初步版至今+3.9pp）",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "可靠大師",
         "market_prob": 10.3,
         "market_rank": 4,
         "place_prob": 32.2,
         "fundamental_rank": 2,
         "odds": 7.9,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.3%，獨贏7.9）；基本面參考排名第2；1次入三甲（11/3/4/7/11/12）；6檔、負135磅、評分59，黎應揚／大衛希斯；落飛標籤無明顯變化（T-30至今-0.20pp；初步版至今+0.3pp）；爆冷訊號：基本面參考第2高過市場第4；位置概率32%唔低",
         "risk": "最近一仗跑第11，狀態要臨場再確認"
        },
        {
         "rank": 5,
         "horse_no": 2,
         "horse_name": "星火燎原",
         "market_prob": 9.2,
         "market_rank": 5,
         "place_prob": 29.0,
         "fundamental_rank": 5,
         "odds": 8.9,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.2%，獨贏8.9）；基本面參考排名第5；近6仗未入三甲（9/8/9/13/11/11）；2檔、負132磅、評分56，巫顯東／徐雨石；落飛標籤無明顯變化（T-30至今+0.06pp；初步版至今+0.4pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 19:35，19:39發出）：市場頭5名單同初步版有變（三甲主力4號12號11號、冷門備選1號2號）。初步版至今最大升幅係11號紅悅舍（+3.9pp，標籤中落飛）；T-30至今最大郁動係4號靖哥哥（-5.31pp）。獨贏池HK$9,891,525；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R3：12號歷勝將負120磅（超磅2磅，19:19公佈，賠率表仍列118磅，news_adj=0）；無退出/後備/換騎師/裝備變更。",
       "data_as_of": "2026-12-16T19:35+08:00",
       "issued_at": "2026-12-16T19:39:44+08:00"
      }
     ],
     "race_info": "信天翁讓賽 1200米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 8,
      "winner_name": "老鼠斑",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍8號老鼠斑屬名單外（臨場排名第6、基本面參考第3、最終4.3倍），3+2覆蓋未中，但只差一名入名單（排名第6，落飛留意需強落飛先入組，佢臨場標籤無明顯變化）；亞軍4號靖哥哥（三甲主力首選）、季軍2號星火燎原（冷門備選）、殿軍1號可靠大師（冷門備選），頭4名有3匹入正式名單，冷門備選發揮位置覆蓋。基本面參考將冠軍排第3（臨場市場第6），排名訊號好過市場但概率略低，權重0只作參考。累計3場：三甲主力命中1場、3+2覆蓋1場（33%，基線60.9%/78.7%，樣本極細），未達任何方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 8號老鼠斑；2: 4號靖哥哥；3: 2號星火燎原；4: 1號可靠大師；5: 11號紅悅舍；6: 12號歷勝；7: 10號好力；8: 3號亞機拉；9: 7號幸福特約；10: 9號勇騎飛；11: 6號各絲各法；12: 5號奮鬥車王",
      "note": "冠軍8號老鼠斑（名單外、臨場第6、T-3獨贏9.2、最終4.3，獨贏派43.00）勝出；亞軍4號靖哥哥（三甲主力）、季軍2號星火燎原（冷門備選）、殿軍1號可靠大師（冷門備選）；top1未中（首選跑第2）。臨場版log loss 2.4209、Brier 0.9506；初步版log loss 2.3671（冠軍初步排第4）；基本面參考log loss 2.5053、冠軍排第3，基本面排名好過市場（第3對第6）但概率8.2%略低過市場8.9%，log loss略差。教訓：冠軍尾段大幅落飛（9.2→4.3）兼基本面排第3，T-3排名第6僅僅喺3+2之外；3場樣本只作記錄，未達改方向門檻（改權重要challenger樣本外贏T-3市場z≥2，基本面累計仍輸市場）。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；19:54更易事項R4-R6「--」，R3只有超磅通告）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（T-30參考）：11號紅悅舍（中落飛，T-30 +4.37pp）跑第5名；12號歷勝（輕微受注，T-30 +1.33pp）跑第6名；4號靖哥哥（退熱，T-30 -5.31pp）跑第2名；強落飛0匹、落飛留意無馬（賠率頁無逐匹投注額，強落飛未可核實）。尾段（臨場版19:35至最終賠率）：8號老鼠斑9.2→4.3（+9.97pp、中落飛）、1號可靠大師7.9→5.0（+5.86pp）；尾段中落飛以上組別[1, 4, 8]實際1勝對T-3預期0.440勝（n=3）。最終市場log loss 1.6687 好過臨場版 2.4209，尾段資金呢場跑贏T-3預期（單場，累計見cumulative）。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項R3有12號歷勝超磅至120磅（19:19公佈，臨場版已註明、調整0；賽果實際負120磅，跑第6名）及1號可靠大師將負135磅（超磅1磅，跑第4名）；無退出/後備/換騎師/裝備變更。無臨場更正觸發，更正規則呢場未受考驗。",
      "rank_prelim": 4,
      "rank_live": 6,
      "rank_correction": null,
      "rank_market": 6,
      "logloss_live": 2.420941,
      "logloss_correction": null,
      "logloss_market": 2.420941
     }
    },
    {
     "race_no": 4,
     "start_time_hkt": "20:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "家樂寶駒",
         "market_prob": 23.1,
         "market_rank": 1,
         "place_prob": 58.3,
         "fundamental_rank": 2,
         "odds": 3.5,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（23.1%，獨贏3.5）；基本面參考排名第2；近6仗2勝、3次入三甲（2/6/1/1/8/4）；10檔、負130磅、評分52，麥文堅／游達榮",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 11,
         "horse_name": "先到先得",
         "market_prob": 11.6,
         "market_rank": 2,
         "place_prob": 34.7,
         "fundamental_rank": 5,
         "odds": 7.0,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（11.6%，獨贏7.0）；基本面參考排名第5；1次入三甲（3/6/10/9/7/12）；4檔、負122磅、評分44，艾兆禮／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "瑞祺威楓",
         "market_prob": 9.1,
         "market_rank": 3,
         "place_prob": 28.2,
         "fundamental_rank": 11,
         "odds": 8.9,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.1%，獨贏8.9）；基本面參考排名第11；2次入三甲（7/2/5/3/7/6）；8檔、負120磅、評分42，田泰安／姚本輝",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "竣誠駒",
         "market_prob": 8.6,
         "market_rank": 4,
         "place_prob": 26.9,
         "fundamental_rank": 1,
         "odds": 9.4,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.6%，獨贏9.4）；基本面參考排名第1；近6仗2勝、4次入三甲（1/1/4/2/9/2）；12檔、負130磅、評分52，袁幸堯／告東尼；爆冷訊號：基本面參考第1高過市場第4；開盤至今市場概率升+1.3pp",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 10,
         "horse_name": "晉步贏",
         "market_prob": 8.5,
         "market_rank": 5,
         "place_prob": 26.6,
         "fundamental_rank": 7,
         "odds": 9.5,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.5%，獨贏9.5）；基本面參考排名第7；近6仗未入三甲（4/6/7/8/6/11）；1檔、負123磅、評分45，何澤堯／伍鵬志；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係9號領航天子（開盤至今+2.3pp）；下午至今最大郁動係7號八仟財陞（+0.98pp）。獨贏池HK$2,175,762，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "家樂寶駒",
         "market_prob": 19.7,
         "market_rank": 1,
         "place_prob": 52.3,
         "fundamental_rank": 2,
         "odds": 4.1,
         "place_odds": 2.0,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（19.7%，獨贏4.1）；基本面參考排名第2；近6仗2勝、3次入三甲（2/6/1/1/8/4）；10檔、負130磅、評分52，麥文堅／游達榮；落飛標籤退熱（T-30參考至今-3.59pp；初步版至今-3.4pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 11,
         "horse_name": "先到先得",
         "market_prob": 15.6,
         "market_rank": 2,
         "place_prob": 43.9,
         "fundamental_rank": 5,
         "odds": 5.2,
         "place_odds": 2.4,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.6%，獨贏5.2）；基本面參考排名第5；1次入三甲（3/6/10/9/7/12）；4檔、負122磅、評分44，艾兆禮／蔡約翰；落飛標籤中落飛（T-30參考至今+3.90pp；初步版至今+4.0pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "瑞祺威楓",
         "market_prob": 9.7,
         "market_rank": 3,
         "place_prob": 29.8,
         "fundamental_rank": 11,
         "odds": 8.3,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.7%，獨贏8.3）；基本面參考排名第11；2次入三甲（7/2/5/3/7/6）；8檔、負120磅、評分42，田泰安／姚本輝；落飛標籤無明顯變化（T-30參考至今+0.68pp；初步版至今+0.6pp）",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 7,
         "horse_name": "八仟財陞",
         "market_prob": 9.1,
         "market_rank": 4,
         "place_prob": 28.0,
         "fundamental_rank": 8,
         "odds": 8.9,
         "place_odds": 4.1,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.1%，獨贏8.9）；基本面參考排名第8；近6仗未入三甲（9/9/11/14/12/12）；5檔、負128磅、評分50，奧爾民／賀賢；落飛標籤退熱（T-30參考至今-2.91pp；初步版至今+0.7pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 3,
         "horse_name": "竣誠駒",
         "market_prob": 8.3,
         "market_rank": 5,
         "place_prob": 26.0,
         "fundamental_rank": 1,
         "odds": 9.7,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.3%，獨贏9.7）；基本面參考排名第1；近6仗2勝、4次入三甲（1/1/4/2/9/2）；12檔、負130磅、評分52，袁幸堯／告東尼；落飛標籤無明顯變化（T-30參考至今-0.07pp；初步版至今-0.3pp）；爆冷訊號：基本面參考第1高過市場第5",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 20:02，20:05發出）：市場頭5名單同初步版有變（三甲主力4號11號12號、冷門備選7號3號）。初步版至今最大升幅係11號先到先得（+4.0pp，標籤中落飛）；T-30參考至今最大郁動係11號先到先得（+3.90pp）。獨贏池HK$9,604,238；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R4「--」，無退出/後備/換騎師/裝備變更。",
       "data_as_of": "2026-12-16T20:02+08:00",
       "issued_at": "2026-12-16T20:05:32+08:00"
      }
     ],
     "race_info": "知更鳥讓賽 1800米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 5,
      "winner_name": "捷駿",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍5號捷駿屬名單外（臨場排名第10、基本面參考第10、最終12倍），3+2覆蓋未中；亞軍4號家樂寶駒（三甲主力首選）、季軍10號晉步贏（臨場第6、名單外）、殿軍1號越駿聯歡（臨場第7、名單外），頭3名只有1匹入正式名單，冷門備選（7號第11、3號第7）呢場冇發揮覆蓋。市場同基本面都將冠軍排第10，屬3+2覆蓋率設計預期內約21.3%落空嘅樣本。累計4場：三甲主力命中1場、3+2覆蓋1場（25%，基線60.9%/78.7%，樣本極細），未達任何方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 5號捷駿；2: 4號家樂寶駒；3: 10號晉步贏；4: 1號越駿聯歡；5: 8號風起雲湧；6: 12號瑞祺威楓；7: 3號竣誠駒；8: 11號先到先得；9: 2號本領多好；10: 9號領航天子；11: 7號八仟財陞；12: 6號火流星",
      "note": "冠軍5號捷駿（名單外、臨場第10、T-3獨贏19、最終12.6，獨贏派126.50）勝出；亞軍4號家樂寶駒（三甲主力首選）、季軍10號晉步贏（名單外、臨場第6）、殿軍1號越駿聯歡（名單外）；top1未中（首選跑第2）。臨場版log loss 3.1567、Brier 1.0257；初步版log loss 3.2064（冠軍初步排第10）；基本面參考log loss 3.2458、冠軍排第10，呢場基本面同市場同樣冇捉到冠軍。教訓：冠軍尾段落飛（19→12）但T-3只排第10，連續兩場冠軍喺3+2之外（R3第6、R4第10）；4場樣本只作記錄，未達改方向門檻。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（racing.hkjc.com + bet.hkjc.com 程式核對全過；獨贏派彩÷10=12.65，馬會賠率顯示截尾為12，兩源同20:11最終賠率快照一致）先入帳。",
      "steam_note": "臨場落飛（T-30參考）：11號先到先得（中落飛，T-30 +3.90pp）跑第8名；8號風起雲湧（輕微受注，T-30 +0.98pp）跑第5名；4號家樂寶駒（退熱，T-30 -3.59pp）跑第2名；7號八仟財陞（退熱，T-30 -2.91pp）跑第11名；強落飛0匹、落飛留意無馬（賠率頁無逐匹投注額，強落飛未可核實）。尾段（臨場版20:02至最終賠率）：5號捷駿19→12（+2.55pp、中落飛）勝出、9號領航天子12→7.5（+4.15pp、中落飛）跑第10名；尾段中落飛以上組別[5, 9, 10]實際1勝對T-3預期0.191勝（n=3）。最終市場log loss 2.6870 好過臨場版 3.1567，尾段資金呢場整體跑贏T-3預期（單場，累計見cumulative）。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項R4無退出/後備/換騎師/裝備變更紀錄（20:21更易事項頁R5-R9「--」，R4開跑前檢查一致）；無臨場更正觸發，更正規則呢場未受考驗。",
      "rank_prelim": 10,
      "rank_live": 10,
      "rank_correction": null,
      "rank_market": 10,
      "logloss_live": 3.156699,
      "logloss_correction": null,
      "logloss_market": 3.156699
     }
    },
    {
     "race_no": 5,
     "start_time_hkt": "20:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "天天更好",
         "market_prob": 25.4,
         "market_rank": 1,
         "place_prob": 62.2,
         "fundamental_rank": 2,
         "odds": 3.2,
         "place_odds": 1.6,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.4%，獨贏3.2）；基本面參考排名第2；近6仗1勝、2次入三甲（1/10/4/5/10/3）；6檔、負127磅、評分51，麥文堅／羅富全",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "黃金大亨",
         "market_prob": 12.3,
         "market_rank": 2,
         "place_prob": 37.0,
         "fundamental_rank": 4,
         "odds": 6.6,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.3%，獨贏6.6）；基本面參考排名第4；近6仗未入三甲（6/7/5/6/9/11）；4檔、負132磅、評分56，杜苑欣／甘敏斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "銳不可當",
         "market_prob": 9.0,
         "market_rank": 3,
         "place_prob": 28.4,
         "fundamental_rank": 5,
         "odds": 9.0,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.0%，獨贏9.0）；基本面參考排名第5；1次入三甲（8/2/6/6）；5檔、負130磅、評分54，黃智弘／沈集成",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "擅搏",
         "market_prob": 8.7,
         "market_rank": 4,
         "place_prob": 27.5,
         "fundamental_rank": 8,
         "odds": 9.3,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.7%，獨贏9.3）；基本面參考排名第8；1次入三甲（4/2/9/10/11/5）；10檔、負123磅、評分47，奧爾民／賀賢；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "日馳千里",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.8,
         "fundamental_rank": 1,
         "odds": 10.0,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "中",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10.0）；基本面參考排名第1；近6仗1勝、3次入三甲（10/1/2/4/9/2）；9檔、負135磅、評分59，袁幸堯／姚本輝；爆冷訊號：基本面參考第1高過市場第5；開盤至今市場概率升+1.4pp",
         "risk": "最近一仗跑第10，狀態要臨場再確認；12月15日獸醫檢查正式結果字句仍未公佈（仍列正選，唔估結果），臨場再核實"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係5號雙星報喜（開盤至今+1.9pp）；下午至今最大郁動係7號天天更好（+0.92pp）。獨贏池HK$1,719,133，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。並列提示：1號日馳千里同5號雙星報喜獨贏賠率同為10.0、市場概率並列，跨越冷門備選/落飛留意邊界，按較細馬號排前（1號入冷門備選，5號列第6）。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "天天更好",
         "market_prob": 25.4,
         "market_rank": 1,
         "place_prob": 62.5,
         "fundamental_rank": 2,
         "odds": 3.2,
         "place_odds": 1.0,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.4%，獨贏3.2）；基本面參考排名第2；近6仗1勝、2次入三甲（1/10/4/5/10/3）；6檔、負127磅、評分51，麥文堅／羅富全；落飛標籤退熱（T-30參考至今-2.53pp；初步版至今+0.1pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "銳不可當",
         "market_prob": 12.3,
         "market_rank": 2,
         "place_prob": 37.2,
         "fundamental_rank": 5,
         "odds": 6.6,
         "place_odds": 2.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.3%，獨贏6.6）；基本面參考排名第5；1次入三甲（8/2/6/6）；5檔、負130磅、評分54，黃智弘／沈集成；落飛標籤中落飛（T-30參考至今+2.32pp；初步版至今+3.3pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "黃金大亨",
         "market_prob": 12.2,
         "market_rank": 3,
         "place_prob": 36.8,
         "fundamental_rank": 4,
         "odds": 6.7,
         "place_odds": 2.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.2%，獨贏6.7）；基本面參考排名第4；近6仗未入三甲（6/7/5/6/9/11）；4檔、負132磅、評分56，杜苑欣／甘敏斯；落飛標籤無明顯變化（T-30參考至今-0.72pp；初步版至今-0.1pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "擅搏",
         "market_prob": 8.9,
         "market_rank": 4,
         "place_prob": 28.3,
         "fundamental_rank": 8,
         "odds": 9.1,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.9%，獨贏9.1）；基本面參考排名第8；1次入三甲（4/2/9/10/11/5）；10檔、負123磅、評分47，奧爾民／賀賢；落飛標籤無明顯變化（T-30參考至今+0.22pp；初步版至今+0.2pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "日馳千里",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 23.8,
         "fundamental_rank": 1,
         "odds": 11.0,
         "place_odds": 3.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第1；近6仗1勝、3次入三甲（10/1/2/4/9/2）；9檔、負135磅、評分59，袁幸堯／姚本輝；落飛標籤無明顯變化（T-30參考至今-0.71pp；初步版至今-0.7pp）；爆冷訊號：基本面參考第1高過市場第5",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 20:30，20:33發出）：市場頭5名單同初步版相同、次序有變（三甲主力7號3號2號、冷門備選11號1號）。初步版至今最大升幅係3號銳不可當（+3.3pp，標籤中落飛）；T-30參考至今最大郁動係7號天天更好（-2.53pp）。獨贏池HK$7,822,074；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R5「--」，無退出/後備/換騎師/裝備變更；1號日馳千里仍列正選（9檔、135磅、袁幸堯），12月15日獸醫檢查正式結果字句仍未見公佈，唔估結果，news_adj=0。並列註明：[(1, 4)]概率並列跨3+2邊界，引擎按較細馬號排前。",
       "data_as_of": "2026-12-16T20:30+08:00",
       "issued_at": "2026-12-16T20:33:25+08:00"
      }
     ],
     "race_info": "香港高爾夫球會百週年紀念盃（讓賽） 1200米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 2,
      "winner_name": "黃金大亨",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍2號黃金大亨屬三甲主力（臨場第3、基本面參考第4、最終6.1倍），3+2覆蓋命中；季軍平頭1號日馳千里屬冷門備選（臨場第5，同4號並列邊界按較細馬號入選，呢場發揮覆蓋）；亞軍5號雙星報喜（臨場第7、名單外）同另一平頭季軍8號心雄雄（臨場第9、名單外）入三甲。頭3名4匹入正式名單2匹（2號、1號）。首選7號天天更好（臨場第1）未入三甲，top1未中。累計5場：三甲主力命中2場、3+2覆蓋2場（40%，基線60.9%/78.7%，樣本極細），未達方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 2號黃金大亨；2: 5號雙星報喜；3: 1號日馳千里；3: 8號心雄雄",
      "note": "冠軍2號黃金大亨（三甲主力、臨場第3、T-3獨贏6.7、最終6.1，獨贏派61.00）勝出；亞軍5號雙星報喜（名單外、臨場第7）、季軍平頭1號日馳千里（冷門備選、臨場第5）同8號心雄雄（名單外、臨場第9）；首選7號天天更好未入三甲，top1未中。臨場版log loss 2.1076、Brier 0.8829；初步版log loss 2.0956（冠軍初步排第2）；基本面參考log loss 2.6560、冠軍排第4，呢場基本面（第4）同市場（第3）都將冠軍放喺前列。教訓：冷門備選邊界並列（1號同4號同概率，按較細馬號取1號）呢場啱啱覆蓋到平頭季軍，屬覆蓋率設計發揮，唔係揀馬眼光證明；框架維持v1.2。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過；獨贏派彩61.00÷10=6.1同冠軍封盤賠率相符）先入帳。第5至12名兩源截至20:53未列出，覆盤只用已公佈名次，唔估名次。",
      "steam_note": "臨場落飛（T-30參考）：3號銳不可當（中落飛，+2.32pp）未入三甲、8號心雄雄（中落飛，+1.79pp）平頭季軍、4號最佳選擇（輕微受注，+1.16pp）未入三甲、7號天天更好（退熱，-2.53pp）未入三甲（第5至12名未公佈，只知未入三甲）；強落飛0匹、落飛留意無馬。尾段（臨場版20:30至封盤20:49）：12號疾風財子20→7.9（+6.28pp、中落飛）未入三甲、6號勝於藍17→9.2（+4.10pp、中落飛）未入三甲、5號雙星報喜14→9.1（+3.17pp、中落飛）跑第2名、冠軍2號6.7→6.1（+1.25pp、輕微受注）；尾段中落飛以上組別[5, 6, 7, 12]實際0勝對T-3預期0.401勝（n=4）。最終市場log loss 2.0094 對臨場版 2.1076。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項R5「--」，無退出/後備/換騎師/裝備變更；1號日馳千里12月15日獸醫檢查正式結果字句賽前仍未見公佈，佢照常出賽並平頭跑第3名，賽前唔估結果嘅處理正確；無臨場更正觸發。",
      "rank_prelim": 2,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 2.107644,
      "logloss_correction": null,
      "logloss_market": 2.107644
     }
    },
    {
     "race_no": 6,
     "start_time_hkt": "21:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 10,
         "horse_name": "康昌之星",
         "market_prob": 23.9,
         "market_rank": 1,
         "place_prob": 60.5,
         "fundamental_rank": 3,
         "odds": 3.4,
         "place_odds": 1.4,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（23.9%，獨贏3.4）；基本面參考排名第3；2次入三甲（2/3/5/7/12/5）；1檔、負121磅、評分44，艾兆禮／廖康銘",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "大文豪",
         "market_prob": 14.8,
         "market_rank": 2,
         "place_prob": 43.2,
         "fundamental_rank": 7,
         "odds": 5.5,
         "place_odds": 2.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.8%，獨贏5.5）；基本面參考排名第7；1次入三甲（4/5/3/8/9/9）；10檔、負128磅、評分51，黎應揚／姚本輝",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "龍文瑞安",
         "market_prob": 13.1,
         "market_rank": 3,
         "place_prob": 39.3,
         "fundamental_rank": 5,
         "odds": 6.2,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.1%，獨贏6.2）；基本面參考排名第5；1次入三甲（7/4/3/5/13/13）；3檔、負130磅、評分53，麥文堅／黎昭昇",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 8,
         "horse_name": "紅海勁",
         "market_prob": 10.7,
         "market_rank": 4,
         "place_prob": 33.1,
         "fundamental_rank": 4,
         "odds": 7.6,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.7%，獨贏7.6）；基本面參考排名第4；1次入三甲（4/10/6/8/5/2）；2檔、負126磅、評分49，何澤堯／文家良；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "星願無限",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 26.0,
         "fundamental_rank": 1,
         "odds": 10.0,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10.0）；基本面參考排名第1；2次入三甲（6/3/3/6/4/5）；9檔、負135磅、評分58，杜苑欣／沈集成；爆冷訊號：基本面參考第1高過市場第5",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係10號康昌之星（開盤至今+3.6pp）；下午至今最大郁動係10號康昌之星（+1.37pp）。獨贏池HK$1,556,012，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 10,
         "horse_name": "康昌之星",
         "market_prob": 22.1,
         "market_rank": 1,
         "place_prob": 57.6,
         "fundamental_rank": 3,
         "odds": 3.7,
         "place_odds": 1.8,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.1%，獨贏3.7）；基本面參考排名第3；2次入三甲（2/3/5/7/12/5）；1檔、負121磅、評分44，艾兆禮／廖康銘；落飛標籤退熱（T-30參考至今-4.26pp；初步版至今-1.8pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 5,
         "horse_name": "龍文瑞安",
         "market_prob": 18.1,
         "market_rank": 2,
         "place_prob": 50.5,
         "fundamental_rank": 5,
         "odds": 4.5,
         "place_odds": 2.2,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（18.1%，獨贏4.5）；基本面參考排名第5；1次入三甲（7/4/3/5/13/13）；3檔、負130磅、評分53，麥文堅／黎昭昇；落飛標籤中落飛（T-30參考至今+4.76pp；初步版至今+5.0pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 6,
         "horse_name": "大文豪",
         "market_prob": 13.0,
         "market_rank": 3,
         "place_prob": 39.0,
         "fundamental_rank": 7,
         "odds": 6.3,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.0%，獨贏6.3）；基本面參考排名第7；1次入三甲（4/5/3/8/9/9）；10檔、負128磅、評分51，黎應揚／姚本輝；落飛標籤無明顯變化（T-30參考至今-1.11pp；初步版至今-1.8pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "星願無限",
         "market_prob": 10.9,
         "market_rank": 4,
         "place_prob": 33.7,
         "fundamental_rank": 1,
         "odds": 7.5,
         "place_odds": 2.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.9%，獨贏7.5）；基本面參考排名第1；2次入三甲（6/3/3/6/4/5）；9檔、負135磅、評分58，杜苑欣／沈集成；落飛標籤中落飛（T-30參考至今+2.64pp；初步版至今+2.8pp）；爆冷訊號：基本面參考第1高過市場第4；位置概率34%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "紅海勁",
         "market_prob": 8.3,
         "market_rank": 5,
         "place_prob": 26.6,
         "fundamental_rank": 4,
         "odds": 9.8,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.3%，獨贏9.8）；基本面參考排名第4；1次入三甲（4/10/6/8/5/2）；2檔、負126磅、評分49，何澤堯／文家良；落飛標籤無明顯變化（T-30參考至今-1.62pp；初步版至今-2.4pp）；爆冷訊號：基本面參考第4高過市場第5",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 21:02，21:04發出）：市場頭5名單同初步版相同、次序有變（三甲主力10號5號6號、冷門備選1號8號）。初步版至今最大升幅係5號龍文瑞安（+5.0pp，標籤中落飛）；T-30參考至今最大郁動係5號龍文瑞安（+4.76pp）。獨贏池HK$9,707,862；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R6「--」，無退出/後備/換騎師/裝備變更，news_adj=0。",
       "data_as_of": "2026-12-16T21:02+08:00",
       "issued_at": "2026-12-16T21:04:33+08:00"
      }
     ],
     "race_info": "金絲燕讓賽 1650米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 9,
      "winner_name": "勁步速",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍9號勁步速屬名單外（臨場第6、基本面參考第8、最終7.3倍），3+2未覆蓋；亞軍1號星願無限屬冷門備選（臨場第4、基本面參考第1）入三甲，爆冷組別呢場發揮覆蓋；季軍3號爆笑（臨場第8）同殿軍4號佳登（臨場第10）屬名單外。頭3名入正式名單1匹（1號）。首選10號康昌之星（臨場第1）未入頭4，top1未中。累計6場：三甲主力命中2場、3+2覆蓋2場（33.3%，基線60.9%/78.7%，6場樣本極細），未達方向檢視門檻，無需改方向。9號臨場排第6但落飛標籤只係無明顯變化（強落飛要逐匹投注額核實、頁面無提供），按定義屬名單外，唔事後改入落飛留意。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 9號勁步速；2: 1號星願無限；3: 3號爆笑；4: 4號佳登",
      "note": "冠軍9號勁步速（名單外、臨場第6、T-3獨贏13.0、最終7.3，獨贏派73.50）勝出；亞軍1號星願無限（冷門備選、臨場第4）、季軍3號爆笑（名單外、臨場第8）、殿軍4號佳登（名單外、臨場第10）；首選10號康昌之星未入頭4，top1未中。臨場版log loss 2.7681、Brier 1.0040；初步版log loss 2.6057（冠軍初步排第6）；基本面參考log loss 2.5473、冠軍排第8，呢場基本面（第8）略好過市場（第6）但兩者都將冠軍放喺名單外。教訓：冠軍臨場第6、只差一位入3+2，尾段先大幅落飛（13.0→7.3）；決策點維持T-3，尾段資金只量度唔追改名單，框架維持v1.2。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；21:09-21:10更正檢查更易事項「--」、騎師逐匹一致）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過；獨贏派彩73.50÷10=7.35顯示7.3同冠軍封盤賠率相符；racing.hkjc.com頁面21:20仍標「預計派彩」，但派彩金額兩源兩次讀取全等、bet.hkjc.com頁面無預計字樣，門檻以程式核對為準並已披露）。第5至12名兩源截至21:20未列出，覆盤只用已公佈名次，唔估名次。工具同步披露：工具R6 live版6號大文豪reason文字誤寫「基本面參考排名第3」（正確第7，fundamental_rank欄位=7正確，ledger為準）；工具已發版本不覆寫，名單同概率不受影響。",
      "steam_note": "臨場落飛（T-30參考）：5號龍文瑞安（中落飛，+4.76pp）未入頭4、1號星願無限（中落飛，+2.64pp）跑第2名、10號康昌之星（退熱，-4.26pp）未入頭4、4號佳登同11號君至酷（輕微受注）中4號跑第4名；強落飛0匹、落飛留意無馬。尾段（臨場版21:02至封盤21:11）：冠軍9號13.0→7.3（+4.86pp、中落飛）、10號3.7→3.1（+4.18pp、中落飛）未入頭4、6號6.3→4.9（+3.65pp、中落飛）未入頭4、7號41→23（+1.55pp、中落飛）未入頭4；5號尾段大幅退熱4.5→8.2（-8.22pp）未入頭4。尾段中落飛以上組別[6, 7, 9, 10]實際1勝對T-3預期0.433勝（n=4）。最終市場log loss 2.1944 對臨場版 2.7681，尾段資金呢場有資訊但單場唔構成改決策點證據。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項R6「--」，無退出/後備/換騎師/裝備變更；無臨場更正觸發。同日跑道偏差：R6頭3名檔位5/9/8，連同R1-R5頭3名檔位（R1 10/2/12、R2 9/8/4、R3 3/9/2、R4 11/10/1、R5 4/11/9/7）6場樣本仍不足以判斷偏差，唔作調整。",
      "rank_prelim": 6,
      "rank_live": 6,
      "rank_correction": null,
      "rank_market": 6,
      "logloss_live": 2.768103,
      "logloss_correction": null,
      "logloss_market": 2.768103
     }
    },
    {
     "race_no": 7,
     "start_time_hkt": "21:45",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 11,
         "horse_name": "飛躍成就",
         "market_prob": 19.9,
         "market_rank": 1,
         "place_prob": 53.0,
         "fundamental_rank": 2,
         "odds": 4.1,
         "place_odds": 1.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（19.9%，獨贏4.1）；基本面參考排名第2；近6仗1勝、5次入三甲（1/11/2/2/3/2）；2檔、負125磅、評分49，麥文堅／賀賢",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "閃電奇駿",
         "market_prob": 16.0,
         "market_rank": 2,
         "place_prob": 45.2,
         "fundamental_rank": 1,
         "odds": 5.1,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.0%，獨贏5.1）；基本面參考排名第1；近6仗2勝、3次入三甲（1/4/1/3/7/6）；4檔、負135磅、評分59，袁幸堯／甘敏斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "天福",
         "market_prob": 14.5,
         "market_rank": 3,
         "place_prob": 42.0,
         "fundamental_rank": 9,
         "odds": 5.6,
         "place_odds": 2.4,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（14.5%，獨贏5.6）；基本面參考排名第9；1次入三甲（6/2/12/5/4/11）；9檔、負128磅、評分52，紀仁安／姚本輝",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "合夥飛馳",
         "market_prob": 8.2,
         "market_rank": 4,
         "place_prob": 25.9,
         "fundamental_rank": 5,
         "odds": 9.9,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.2%，獨贏9.9）；基本面參考排名第5；近6仗1勝、1次入三甲（1/6/4/4/10/5）；7檔、負134磅、評分58，何澤堯／呂健威；爆冷訊號：開盤至今市場概率升+1.5pp",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "沐風凜凜",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.7,
         "fundamental_rank": 11,
         "odds": 10.0,
         "place_odds": 3.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10.0）；基本面參考排名第11；近1仗未入三甲（6）；8檔、負128磅、評分52，梁家俊／丁冠豪；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係1號閃電奇駿（開盤至今+3.1pp）；下午至今最大郁動係7號天福（+0.89pp）。獨贏池HK$1,258,978，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。並列提示：5號沐風凜凜同6號盈智多寶獨贏賠率同為10.0、市場概率並列，跨越冷門備選/落飛留意邊界，按較細馬號排前（5號入冷門備選，6號列第6）。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 11,
         "horse_name": "飛躍成就",
         "market_prob": 19.8,
         "market_rank": 1,
         "place_prob": 53.3,
         "fundamental_rank": 2,
         "odds": 4.1,
         "place_odds": 1.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（19.8%，獨贏4.1）；基本面參考排名第2；近6仗1勝、5次入三甲（1/11/2/2/3/2）；2檔、負125磅、評分49，麥文堅／賀賢；落飛標籤無明顯變化（T-30參考至今-1.67pp；初步版至今-0.1pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "閃電奇駿",
         "market_prob": 18.5,
         "market_rank": 2,
         "place_prob": 50.8,
         "fundamental_rank": 1,
         "odds": 4.4,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（18.5%，獨贏4.4）；基本面參考排名第1；近6仗2勝、3次入三甲（1/4/1/3/7/6）；4檔、負135磅、評分59，袁幸堯／甘敏斯；落飛標籤無明顯變化（T-30參考至今-0.52pp；初步版至今+2.5pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "天福",
         "market_prob": 15.3,
         "market_rank": 3,
         "place_prob": 44.2,
         "fundamental_rank": 9,
         "odds": 5.3,
         "place_odds": 3.0,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（15.3%，獨贏5.3）；基本面參考排名第9；1次入三甲（6/2/12/5/4/11）；9檔、負128磅、評分52，紀仁安／姚本輝；落飛標籤輕微受注（T-30參考至今+1.49pp；初步版至今+0.8pp）",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "合夥飛馳",
         "market_prob": 8.1,
         "market_rank": 4,
         "place_prob": 25.9,
         "fundamental_rank": 5,
         "odds": 10.0,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.1%，獨贏10）；基本面參考排名第5；近6仗1勝、1次入三甲（1/6/4/4/10/5）；7檔、負134磅、評分58，何澤堯／呂健威；落飛標籤無明顯變化（T-30參考至今-0.04pp；初步版至今-0.1pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "沐風凜凜",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 23.7,
         "fundamental_rank": 11,
         "odds": 11.0,
         "place_odds": 3.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第11；近1仗未入三甲（6）；8檔、負128磅、評分52，梁家俊／丁冠豪；落飛標籤無明顯變化（T-30參考至今-0.78pp；初步版至今-0.8pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 21:36，21:38發出）：市場頭5同初步版一致（三甲主力11號1號7號、冷門備選2號5號）。初步版至今最大升幅係1號閃電奇駿（+2.5pp，標籤中落飛）；T-30參考至今最大郁動係11號飛躍成就（-1.67pp）。獨贏池HK$10,262,005；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R7「--」，無退出/後備/換騎師/裝備變更，news_adj=0。並列註明：[(5, 6)]概率並列跨3+2邊界，引擎按較細馬號排前。",
       "data_as_of": "2026-12-16T21:36+08:00",
       "issued_at": "2026-12-16T21:38:31+08:00"
      }
     ],
     "race_info": "信天翁讓賽 1200米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 7,
      "winner_name": "天福",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍7號天福屬三甲主力（臨場第3、基本面參考第9、最終7.3倍），3+2覆蓋；亞軍1號閃電奇駿屬三甲主力（臨場第2、基本面參考第1）、季軍2號合夥飛馳屬冷門備選（臨場第4），頭3名全部入正式名單（3匹）；殿軍10號銳目（臨場第7）屬名單外。首選11號飛躍成就（臨場第1）未入頭4，top1未中。累計7場：三甲主力命中3場、3+2覆蓋3場（42.9%，基線60.9%/78.7%，7場樣本極細），未達方向檢視門檻，無需改方向。5號沐風凜凜同6號盈智多寶臨場同為11.0倍並列第5/6跨3+2邊界（引擎按較細馬號5號入冷門備選），兩匹均未入頭4，邊界並列呢場無影響命中判定。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 7號天福；2: 1號閃電奇駿；3: 2號合夥飛馳；4: 10號銳目",
      "note": "冠軍7號天福（三甲主力、臨場第3、T-3獨贏5.3、最終7.3，獨贏派73.00）勝出；亞軍1號閃電奇駿（三甲主力、臨場第2）、季軍2號合夥飛馳（冷門備選、臨場第4）、殿軍10號銳目（名單外、臨場第7）；首選11號飛躍成就未入頭4，top1未中。臨場版log loss 1.8762、Brier 0.8182，好過初步版 1.9284（冠軍初步排第3）同最終市場 2.1949；基本面參考log loss 2.7948、冠軍排第9，呢場基本面明顯輸市場。教訓：冠軍係臨場唯一輕微受注馬（T-30至今+1.49pp），尾段反而退熱（5.3→7.3）仍勝出；尾段資金集中去1號（4.4→2.5）只跑亞軍，T-3決策點呢場好過追尾段，框架維持v1.2。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；21:44-21:45更正檢查更易事項「--」、騎師逐匹一致）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過；獨贏派彩73.00÷10=7.3同冠軍封盤賠率相符；racing.hkjc.com頁面21:53-54仍標「預計派彩」，但派彩金額兩源多次讀取全等、bet.hkjc.com頁面無預計字樣，門檻以程式核對為準並已披露）。bet.hkjc.com賽果頁21:53先出派彩、21:55名次表先顯示，覆盤等齊兩源先入帳。第5至12名兩源截至21:55未列出，覆盤只用已公佈名次，唔估名次。",
      "steam_note": "臨場落飛（T-30參考）：7號天福（輕微受注，+1.49pp）勝出，係全場唯一輕微受注以上馬匹；11號飛躍成就（退熱，-1.67pp）未入頭4；強落飛0匹、落飛留意無馬。尾段（臨場版21:36至封盤21:53）：1號閃電奇駿4.4→2.5（+14.07pp、中落飛）跑亞軍、10號銳目14.0→8.8（+3.44pp、中落飛）跑第4名、9號寶成智好16→13（+1.18pp、輕微受注）未入頭4；冠軍7號尾段退熱5.3→7.3（-4.18pp）、2號合夥飛馳10→16（-3.04pp）跑季軍、11號4.1→4.7（-2.50pp）未入頭4。尾段中落飛以上組別[1, 10]實際0勝對T-3預期0.242勝（n=2），亞軍同殿軍入圍但無勝出。最終市場log loss 2.1949 對臨場版 1.8762，尾段資金呢場無資訊增益。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項R7「--」，無退出/後備/換騎師/裝備變更；無臨場更正觸發。同日跑道偏差：R7頭3名檔位9/4/7，連同R1-R6頭3名檔位（R1 10/2/12、R2 9/8/4、R3 3/9/2、R4 11/10/1、R5 4/11/9·7、R6 5/9/8）7場樣本檔位分佈分散，仍不足以判斷偏差，唔作調整。",
      "rank_prelim": 3,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 1.876187,
      "logloss_correction": null,
      "logloss_market": 1.876187
     }
    },
    {
     "race_no": 8,
     "start_time_hkt": "22:15",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "開心老闆",
         "market_prob": 18.5,
         "market_rank": 1,
         "place_prob": 49.8,
         "fundamental_rank": 1,
         "odds": 4.4,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.5%，獨贏4.4）；基本面參考排名第1；近6仗2勝、3次入三甲（1/4/6/9/1/2）；9檔、負129磅、評分73，霍宏聲／游達榮",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 11,
         "horse_name": "競駿飛翔",
         "market_prob": 12.9,
         "market_rank": 2,
         "place_prob": 37.8,
         "fundamental_rank": 11,
         "odds": 6.3,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.9%，獨贏6.3）；基本面參考排名第11；1次入三甲（4/14/3/4/12/11）；1檔、負118磅、評分62，奧璇璧／黎昭昇",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "天時威威",
         "market_prob": 12.2,
         "market_rank": 3,
         "place_prob": 35.9,
         "fundamental_rank": 5,
         "odds": 6.7,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.2%，獨贏6.7）；基本面參考排名第5；1次入三甲（3/13/7）；2檔、負124磅、評分68，奧爾民／徐雨石",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "志滿同行",
         "market_prob": 11.5,
         "market_rank": 4,
         "place_prob": 34.2,
         "fundamental_rank": 3,
         "odds": 7.1,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.5%，獨贏7.1）；基本面參考排名第3；2次入三甲（7/8/3/3/7/5）；8檔、負128磅、評分72，麥文堅／文家良；爆冷訊號：基本面參考第3高過市場第4",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 6,
         "horse_name": "相映紅",
         "market_prob": 9.8,
         "market_rank": 5,
         "place_prob": 29.9,
         "fundamental_rank": 6,
         "odds": 8.3,
         "place_odds": 3.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.8%，獨贏8.3）；基本面參考排名第6；近6仗未入三甲（8/6/10/10/9/8）；4檔、負123磅、評分67，黎應揚／方嘉柏；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係5號天時威威（開盤至今+2.7pp）；下午至今最大郁動係6號相映紅（+0.74pp）。獨贏池HK$903,332，彩池未過百萬（細池），郁動只作輕微參考；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "開心老闆",
         "market_prob": 21.4,
         "market_rank": 1,
         "place_prob": 55.6,
         "fundamental_rank": 1,
         "odds": 3.8,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（21.4%，獨贏3.8）；基本面參考排名第1；近6仗2勝、3次入三甲（1/4/6/9/1/2）；9檔、負129磅、評分73，霍宏聲／游達榮；落飛標籤無明顯變化（T-30參考至今+0.01pp；初步版至今+2.9pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "志滿同行",
         "market_prob": 12.3,
         "market_rank": 2,
         "place_prob": 36.7,
         "fundamental_rank": 3,
         "odds": 6.6,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.3%，獨贏6.6）；基本面參考排名第3；2次入三甲（7/8/3/3/7/5）；8檔、負128磅、評分72，麥文堅／文家良；落飛標籤無明顯變化（T-30參考至今+0.19pp；初步版至今+0.9pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "天時威威",
         "market_prob": 11.2,
         "market_rank": 3,
         "place_prob": 33.7,
         "fundamental_rank": 5,
         "odds": 7.3,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.2%，獨贏7.3）；基本面參考排名第5；1次入三甲（3/13/7）；2檔、負124磅、評分68，奧爾民／徐雨石；落飛標籤無明顯變化（T-30參考至今-1.56pp；初步版至今-1.0pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 10,
         "horse_name": "健康波",
         "market_prob": 11.2,
         "market_rank": 4,
         "place_prob": 33.7,
         "fundamental_rank": 10,
         "odds": 7.3,
         "place_odds": 1.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.2%，獨贏7.3）；基本面參考排名第10；近2仗未入三甲（7/12）；6檔、負119磅、評分63，蔡明紹／巫偉傑；落飛標籤中落飛（T-30參考至今+4.37pp；初步版至今+3.7pp）；爆冷訊號：位置概率34%唔低",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "競駿飛翔",
         "market_prob": 10.9,
         "market_rank": 5,
         "place_prob": 33.0,
         "fundamental_rank": 11,
         "odds": 7.5,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（10.9%，獨贏7.5）；基本面參考排名第11；1次入三甲（4/14/3/4/12/11）；1檔、負118磅、評分62，奧璇璧／黎昭昇；落飛標籤無明顯變化（T-30參考至今-0.77pp；初步版至今-2.1pp）；爆冷訊號：位置概率33%唔低",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 22:09，22:12發出）：市場頭5名單同初步版有變（三甲主力2號3號5號、冷門備選10號11號）。初步版至今最大升幅係10號健康波（+3.7pp，標籤中落飛）；T-30參考至今最大郁動係10號健康波（+4.37pp）。獨贏池HK$10,893,277；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R8：9號長勝猛將負114磅（21:56，初步版基線120磅；市場已反映，news_adj=0）；無退出/後備/換騎師/裝備變更。並列註明：5號天時威威同10號健康波獨贏同為7.3、市場概率並列（11.2%），跨三甲主力/冷門備選邊界，引擎按較細馬號排5號第3、10號第4。",
       "data_as_of": "2026-12-16T22:09+08:00",
       "issued_at": "2026-12-16T22:12:25+08:00"
      }
     ],
     "race_info": "夜鷹讓賽 1650米 第三班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 6,
      "winner_name": "相映紅",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍6號相映紅屬名單外（臨場第6、基本面參考第6、封盤7.0倍），3+2未覆蓋；亞軍2號開心老闆屬三甲主力（臨場第1）、季軍10號健康波屬冷門備選（臨場第4）、殿軍3號志滿同行屬三甲主力（臨場第2）、第5名5號天時威威屬三甲主力（臨場第3）——正式名單包辦第2至5名，唯獨冠軍係緊貼名單嘅第6名。落飛留意無馬（6號臨場標籤無明顯變化，未達強落飛門檻兼無逐匹投注額核實）。累計8場：三甲主力命中3場、3+2覆蓋3場（37.5%，基線60.9%/78.7%，8場樣本極細），未達方向檢視門檻，無需改方向。3號同11號臨場同為7.3/7.5倍接近3+2邊界，冠軍6號（11.0倍）不在邊界並列之列。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 6號相映紅；2: 2號開心老闆；3: 10號健康波；4: 3號志滿同行；5: 5號天時威威；6: 1號穿甲金鷹；7: 11號競駿飛翔；8: 4號膨才；9: 12號勝本善；10: 8號智勇名駒；11: 9號長勝猛將；12: 7號傲雪神駒",
      "note": "冠軍6號相映紅（名單外、臨場第6、T-3獨贏11.0、封盤7.0，獨贏派70.50）勝出；亞軍2號開心老闆（三甲主力、臨場第1）、季軍10號健康波（冷門備選、臨場第4）、殿軍3號志滿同行（三甲主力、臨場第2）、第5名5號天時威威（三甲主力、臨場第3）；首選2號跑亞軍，top1未中。臨場版log loss 2.6037、Brier 0.9685，差過初步版 2.3211（冠軍初步排第5）同最終市場 2.1594；基本面參考log loss 2.6958、冠軍排第6。教訓：冠軍尾段大幅落飛（11.0→7.0，+4.14pp）係尾段最熱馬之一，T-3決策點呢場輸畀尾段資金；但單場唔改決策點，框架維持v1.2，尾段組別累計繼續量度。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更易事項22:16讀取只有9號負磅）。賽果經雙源核實門檻（bet.hkjc.com 22:26公佈 + racing.hkjc.com 22:23/22:25/22:27/22:29 程式核對全過；獨贏派彩70.50÷10=7.05顯示7.0同冠軍封盤賠率相符）。披露：賠率頁22:15更新（22:16讀取）係封盤前快照（6號12.0倍），已由22:25更新覆核為封盤7.0倍；racing.hkjc.com 22:23首讀報告練馬師/負磅/檔位欄抄錄有誤，22:29逐格重讀同bet.hkjc.com及基線全等，先入帳。",
      "steam_note": "臨場落飛（T-30參考）：6號相映紅標籤無明顯變化（-1.08pp），未達強落飛門檻（無逐匹投注額，彩池份額未可核實），落飛留意無馬，冠軍以名單外身份勝出。尾段（臨場版22:09至封盤22:25）：6號11.0→7.0（+4.14pp、中落飛）勝出、2號3.8→2.5（+10.89pp、中落飛）跑亞軍、10號7.3→8.3（-1.42pp）跑季軍、3號6.6→11（-4.99pp）跑殿軍、5號7.3→9.2（-2.37pp）跑第5。尾段中落飛以上組別[2, 6]實際1勝對T-3預期0.288勝（n=2）。最終市場log loss 2.1594 對臨場版 2.6037，尾段資金呢場有資訊增益（同R7相反）。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "更易事項R8：9號長勝猛將負114磅（21:56；初步版基線120磅），已於臨場版披露、news_adj=0；9號封盤75倍跑第11，負磅變化無影響名單。無退出/後備/換騎師/裝備變更，無臨場更正觸發。同日跑道偏差：R8頭3名檔位4/9/6，8場樣本檔位分佈分散，仍不足以判斷偏差，唔作調整。",
      "rank_prelim": 5,
      "rank_live": 6,
      "rank_correction": null,
      "rank_market": 6,
      "logloss_live": 2.603731,
      "logloss_correction": null,
      "logloss_market": 2.603731
     }
    },
    {
     "race_no": 9,
     "start_time_hkt": "22:50",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "飛馬座",
         "market_prob": 27.3,
         "market_rank": 1,
         "place_prob": 66.0,
         "fundamental_rank": 7,
         "odds": 3.0,
         "place_odds": 1.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（27.3%，獨贏3.0）；基本面參考排名第7；2次入三甲（2/7/6/4/2/7）；2檔、負123磅、評分64，紀仁安／徐雨石",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "福進",
         "market_prob": 12.6,
         "market_rank": 2,
         "place_prob": 38.6,
         "fundamental_rank": 2,
         "odds": 6.5,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.6%，獨贏6.5）；基本面參考排名第2；近6仗3勝、4次入三甲（8/3/1/1/1/6）；9檔、負125磅、評分66，黃智弘／方嘉柏",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "佐治傳奇",
         "market_prob": 12.6,
         "market_rank": 3,
         "place_prob": 38.6,
         "fundamental_rank": 1,
         "odds": 6.5,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.6%，獨贏6.5）；基本面參考排名第1；近6仗2勝、6次入三甲（1/3/2/1/2/3）；5檔、負122磅、評分63，鍾易禮／告東尼",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "紅逸舍",
         "market_prob": 10.4,
         "market_rank": 4,
         "place_prob": 32.8,
         "fundamental_rank": 4,
         "odds": 7.9,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.4%，獨贏7.9）；基本面參考排名第4；近6仗1勝、3次入三甲（1/2/2/13/11/8）；8檔、負130磅、評分71，蔡明紹／韋達；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "江江彩彩",
         "market_prob": 8.6,
         "market_rank": 5,
         "place_prob": 27.9,
         "fundamental_rank": 8,
         "odds": 9.5,
         "place_odds": 2.9,
         "steam_label": "輕微郁動（細池）",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.6%，獨贏9.5）；基本面參考排名第8；近3仗未入三甲（7/4/8）；12檔、負124磅、評分65，艾道拿／甘敏斯；爆冷訊號：開盤至今市場概率升+1.8pp",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係7號飛馬座（開盤至今+4.7pp）；下午至今最大郁動係5號江江彩彩（+1.23pp）。獨贏池HK$858,673，彩池未過百萬（細池），郁動只作輕微參考；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "飛馬座",
         "market_prob": 24.7,
         "market_rank": 1,
         "place_prob": 62.3,
         "fundamental_rank": 7,
         "odds": 3.3,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（24.7%，獨贏3.3）；基本面參考排名第7；2次入三甲（2/7/6/4/2/7）；2檔、負123磅、評分64，紀仁安／徐雨石；落飛標籤無明顯變化（22:26參考至今+0.09pp；初步版至今-2.6pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "紅逸舍",
         "market_prob": 14.8,
         "market_rank": 2,
         "place_prob": 43.8,
         "fundamental_rank": 4,
         "odds": 5.5,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.8%，獨贏5.5）；基本面參考排名第4；近6仗1勝、3次入三甲（1/2/2/13/11/8）；8檔、負130磅、評分71，蔡明紹／韋達；落飛標籤無明顯變化（22:26參考至今-1.75pp；初步版至今+4.4pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "福進",
         "market_prob": 14.6,
         "market_rank": 3,
         "place_prob": 43.2,
         "fundamental_rank": 2,
         "odds": 5.6,
         "place_odds": 2.5,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（14.6%，獨贏5.6）；基本面參考排名第2；近6仗3勝、4次入三甲（8/3/1/1/1/6）；9檔、負125磅、評分66，黃智弘／方嘉柏；落飛標籤退熱（22:26參考至今-2.02pp；初步版至今+1.9pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 8,
         "horse_name": "佐治傳奇",
         "market_prob": 12.2,
         "market_rank": 4,
         "place_prob": 37.4,
         "fundamental_rank": 1,
         "odds": 6.7,
         "place_odds": 2.0,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（12.2%，獨贏6.7）；基本面參考排名第1；近6仗2勝、6次入三甲（1/3/2/1/2/3）；5檔、負122磅、評分63，鍾易禮／告東尼；落飛標籤輕微受注（22:26參考至今+1.48pp；初步版至今-0.5pp）；爆冷訊號：基本面參考第1高過市場第4；位置概率37%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "江江彩彩",
         "market_prob": 6.8,
         "market_rank": 5,
         "place_prob": 22.4,
         "fundamental_rank": 8,
         "odds": 12.0,
         "place_odds": 3.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.8%，獨贏12）；基本面參考排名第8；近3仗未入三甲（7/4/8）；12檔、負124磅、評分65，艾道拿／甘敏斯；落飛標籤無明顯變化（22:26參考至今-0.59pp；初步版至今-1.8pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 22:44，22:46發出）：市場頭5名單同初步版相同、次序有變（三甲主力7號1號2號、冷門備選8號5號）。初步版至今最大升幅係1號紅逸舍（+4.4pp，標籤中落飛）；22:26參考至今最大郁動係2號福進（-2.02pp）。獨贏池HK$13,361,322；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R9「--」，無退出/後備/換騎師/裝備變更。",
       "data_as_of": "2026-12-16T22:44+08:00",
       "issued_at": "2026-12-16T22:46:57+08:00"
      }
     ],
     "race_info": "海鵰讓賽 1000米 第三班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 2,
      "winner_name": "福進",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍2號福進屬三甲主力（臨場第3、基本面參考第2、封盤5.1倍），3+2覆蓋；亞軍8號佐治傳奇屬冷門備選（臨場第4）、季軍1號紅逸舍屬三甲主力（臨場第2）、第5名5號江江彩彩屬冷門備選（臨場第5）——頭3名全入正式名單，名單包辦第1、2、3、5名。首選7號飛馬座跑第9，top1未中。落飛留意無馬（冠軍臨場標籤退熱）。累計9場：三甲主力命中4場、3+2覆蓋4場（44.4%，基線60.9%/78.7%，9場樣本極細），未達方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 2號福進；2: 8號佐治傳奇；3: 1號紅逸舍；4: 9號賢知友您；5: 5號江江彩彩；6: 3號駿馬之曲；7: 12號叻叻豬；8: 4號領航君子；9: 7號飛馬座；10: 6號滬上金尊；11: 10號活力禾道；12: 11號赤海",
      "note": "冠軍2號福進（三甲主力、臨場第3、T-3獨贏5.6、封盤5.1，獨贏派51.50）勝出；亞軍8號佐治傳奇（冷門備選、臨場第4）、季軍1號紅逸舍（三甲主力、臨場第2）、殿軍9號賢知友您（名單外、臨場第8）、第5名5號江江彩彩（冷門備選、臨場第5）；首選7號飛馬座跑第9，top1未中。臨場版log loss 1.9271、Brier 0.8451，好過初步版 2.0697（冠軍初步排第2）、差過最終市場 1.8312；基本面參考log loss 1.9544、冠軍排第2。教訓：名單覆蓋同頭3名包辦係9場最好一場，但首選大熱跑第9提醒top1同名單覆蓋係兩回事；框架維持v1.2。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更易事項22:49讀取R9「--」；尾段快照22:48頭5名單集合不變）。賽果經雙源核實門檻（bet.hkjc.com 23:01公佈 + racing.hkjc.com 23:01完整1-12名，程式核對全過；獨贏派彩51.50÷10=5.15顯示5.1同冠軍封盤賠率相符；A負磅為排位負磅、B為實際負磅，減見習減磅後一致）。",
      "steam_note": "臨場落飛（22:26參考）：2號福進標籤退熱（-2.02pp）、8號佐治傳奇標籤輕微受注（+1.48pp），均未達強落飛門檻（無逐匹投注額，彩池份額未可核實），落飛留意無馬。尾段（臨場版22:44至封盤）：8號6.7→3.7（+9.92pp、中落飛）跑亞軍、3號14→6.3（+7.15pp、中落飛）跑第6、2號5.6→5.1（+1.47pp）勝出、1號5.5→10（-6.65pp、退熱）跑季軍、7號3.3→4.9（-8.03pp）跑第9。尾段中落飛以上組別[3, 5, 8]實際0勝對T-3預期0.248勝（n=3）。最終市場log loss 1.8312 對臨場版 1.9271，尾段資金呢場無資訊增益（最熱嘅8號只跑亞軍、3號跑第6）。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "更易事項R9「--」（22:49讀取），無退出/後備/換騎師/裝備變更，無臨場更正觸發；news_adj=0。同日跑道偏差：R9頭3名檔位9/5/8，9場樣本檔位分佈分散，仍不足以判斷偏差，唔作調整。",
      "rank_prelim": 2,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 1.927139,
      "logloss_correction": null,
      "logloss_market": 1.927139
     }
    }
   ],
   "summary": "2026-12-16 跑馬地夜賽全日總結（框架 v1.2 市場主導 3+2，紙上試行第一晚，9場全覆盤，賽果逐場雙源核實門檻通過）：冠軍組別分佈——三甲主力4場（R1 12號幸運同行第2、R5 2號黃金大亨第3、R7 7號天福第3、R9 2號福進第3）、冷門備選0場、落飛留意0場、名單外5場（R2第8、R3第6、R4第10、R6第6、R8第6）；首選（市場頭名）0/9命中。對照試行前定好嘅正常波動範圍：三甲主力4/9（44.4%）喺3–8場範圍內；3+2覆蓋4/9（44.4%，基線78.7%）低過預設5–9場範圍，屬約2.6%機會嘅尾部波動，照實披露，唔搬龍門；名單外5場入面3場冠軍係緊貼名單嘅第6名（R3、R6、R8），3匹都係尾段落飛馬。平均準確度（log loss，越低越準）：臨場版（T-3市場）2.4137、初步版2.3543、基本面參考（T=4）2.7101、最終市場（封盤）2.1603；Brier：臨場版0.9264、基本面0.9897。臨場版好過初步版3場（R4、R7、R9），差過6場，9場樣本屬噪音範圍。落飛量度：全日強落飛0匹（賠率頁無逐匹投注額，彩池份額門檻未可核實，標籤最高中落飛，已逐場披露），落飛留意組別未有樣本；尾段（T-3至封盤）中落飛以上組別累計5勝對T-3預期2.673勝（n=26，z≈1.42），跑贏預期但未達改決策點門檻，R7、R9尾段最熱馬無勝出係反例，T-3決策點維持，繼續量度。基本面對市場配對差總和+2.6673（平均每場+0.2964，z=2.169）：方向同v1.2權重0一致（基本面差過市場），唔構成加權理由；再加權門檻要求挑戰者樣本外顯著贏T-3市場，未達。臨場更正0次、突發消息調整0次（9場更易事項無名單內退出/換騎師觸發）。紙上回報（每注HK$10、官方派彩）：首選獨贏-100.0%（投注HK$90、派彩HK$0.00）、三甲主力獨贏-13.2%、3+2名單獨贏-47.9%、三甲主力位置-18.7%、3+2名單位置-15.6%；全部負數，同回測預期一致，9場樣本唔聲稱任何優勢。試行流程對照（試行前五項標準）：(1)準時出名單——初步版16:39發出（目標16:30，遲9分鐘，開跑前完成）；9場臨場版全部開跑前發出，其中R3喺19:39:44發出、距開跑16秒，時間風險照實披露；(2)資料齊兼老實——逐匹投注額全日未有提供，強落飛標明未可核實、唔估數；R2覆盤曾誤讀冠軍（19:22誤報4號辣得金，用戶截圖指出後19:35更正為2號經典多寶，19:40起加雙源核實門檻，其後R3–R9覆盤全經門檻入帳），屬流程事故加即晚修復，照實披露；(3)聊天同工具一致——9場初步/臨場/覆盤全同步工具並逐次核對，唯R2工具覆盤明細因工具未有覆寫已記錄覆盤功能，工具累計層已更正、明細待工具修正功能，ledger為準；(4)覆盤齊全——9場逐場覆盤加本總結完成；(5)唔亂改方向——全日無改權重、無改3+2定義。結構結論：無需改方向。原因：9場未達任何證據門檻（深覆盤門檻200場/20賽日）；覆蓋率低過預設範圍屬尾部波動，未有挑戰者樣本外贏T-3市場；基本面差異方向支持維持權重0；尾段資金增益未達門檻。值得留意嘅變化（未達門檻，繼續量度）：尾段落飛組別跑贏預期（5對2.673）、名單外冠軍集中喺第6名（3場）、冷門備選0勝出（機會約17%，單獨唔出奇）、初步版今日準過臨場版（9場噪音）。工具同步狀態：9場覆盤全入工具（R9 review_id 2026-12-16-HV-R9-review），工具累計9場同ledger一致（R2明細除外，見上）。公開版推送狀態：初步版至R9覆盤逐版推送並以repo檔案讀回核對（R9覆盤commit 847430e3，verified=true），本總結入ledger後同程序推送。"
  }
 ],
 "cumulative": {
  "races_reviewed": 9,
  "top1_hits_live": 0,
  "winner_in_top3_live": 4,
  "winner_in_top5_live": 4,
  "winner_groups": {
   "confidence3": 4,
   "longshot2": 0,
   "watch": 0,
   "outside": 5
  },
  "baselines": {
   "confidence3": 0.609,
   "top5": 0.7866
  },
  "logloss_live_avg": 2.4137,
  "logloss_market_avg": 2.4137,
  "paper_roi_note": "Paper only ($10 units, official dividends); ROI requires T-3 decision odds and official dividends. After 9 reviewed races: top1 WIN -100.0%, 3+2 list WIN -47.9%, 3+2 list PLA -15.6%. No edge claim before 200 reviewed races."
 },
 "structural_conclusion": {
  "conclusion": "無需改方向，維持 v1.2",
  "detail": "v1.2 市場主導框架經近幾年官方數據重跑驗證（1,987 場，市場 log loss 2.0235 對舊 v1 2.2111）；覆盤時持續監察冠軍出自邊組分佈、基本面差距同強落飛增量；挑戰者要過多重測試修正門檻（試得越多，門檻越高）先算贏市場，未達證據門檻唔改方向。"
 },
 "pending_direction_proposal": null,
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
    "metric": "冠軍入三甲主力（頭三名）",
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
   "detail": "賽後逐場記錄冠軍出自邊組、命中同準確度，累計監察指標，達證據門檻先提出方向建議。"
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
  "selection": "三甲主力 = 最終排名 1–3；冷門備選 = 排名 4–5（附賠率、落飛標籤、模型參考排名、爆冷訊號）；落飛留意 = 排名 6–10 且強落飛，只作留意、獨立覆盤",
  "selection_evidence": "2024-09 起 1,987 場官方重跑：三甲主力覆蓋冠軍 60.9%，3+2 覆蓋 78.7%；模型分歧揀冷門只有 70.7%，已否決",
  "late_correction": "決策點係開跑前 3 分鐘（T-3）市場排名；臨場版發出後，純賠率/落飛變動唔推翻名單，只記錄覆盤；已核實退賽（含後備補上）或騎師更換先觸發即時更正版，原版保留、兩版一齊覆盤"
 },
 "governance": "方向/權重變更要證據達門檻（挑戰者樣本外配對 log loss 顯著贏 T-3 市場，z ≥ max(2, 多重測試修正門檻)：試得越多挑戰者，門檻越高，N=3→2.39、N=5→2.58、N=10→2.81、N=20→3.02；且差異具實質意義）加用戶批准；未批准唔套用；沉默唔等於批准",
 "watch_metrics": [
  "冠軍出自邊組（三甲主力／冷門備選／落飛留意／名單以外）累計分佈，對照 60.9%／78.7% 基線",
  "基本面（T=4）與市場配對 log loss 差同 z（累計）",
  "強落飛組別實際勝率 vs T-3 市場預期（增量 pp）",
  "突發消息調整命中紀錄",
  "深覆盤：每 200 場或 20 個賽日"
 ]
};
