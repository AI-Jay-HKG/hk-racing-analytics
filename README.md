# 香港賽馬量化分析系統 | HK Racing Analytics

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Live site](https://img.shields.io/badge/Live-GitHub%20Pages-blue)](https://ai-quant-hk.github.io/hk-racing-analytics/)

**網站（即時睇）**：https://ai-quant-hk.github.io/hk-racing-analytics/

市場主導嘅香港賽馬分析框架公開版：賽前初步分析、開跑前 3–5 分鐘臨場版、逐場覆盤，
全部用回測證據量度，方向變更要證據達門檻先提出。每個賽日自動更新。

## 功能

- **賽日分析**：場次 R1–R9 選擇、初步版／臨場版（T-3）／更正版三段切換；每場 3+2 名單
  （三甲主力＋冷門備選＋落飛留意），每匹馬有市場勝率、入三甲率、落飛標籤、理由同風險
- **覆盤**：逐場冠軍組別、首選命中、準確度分數，累計對照 60.9%／78.6% 基線
- **回測證據**：近幾年 HKJC 官方數據重跑（1,987 場）：市場 log loss 2.0235，舊混合版 2.2111（z = 14.2）
- **框架說明**：落飛門檻表、賽日流程、更正規則、管治同誠實框架

## 框架要點（hkjc-racing-v1.2）

- 最終概率 = 市場概率（賠率正規化）；臨場版 = T-3 市場概率 × 已核實突發消息調整（上限 ±0.35）
- 基本面模型權重 0，只作解釋同覆盤參考；落飛只作標籤同覆盤分組
- 決策點係 T-3 市場排名；已核實退賽／騎師更換先觸發更正版，原版保留一齊覆盤

## 誠實聲明

紙上分析工具：唔登入投注戶口、唔落注、唔保證盈利。回測顯示跟市場揀馬長遠紙上仍蝕約 18%
（派彩扣減所致）；工具價值係紀律、量度同覆盤，唔係預測優勢。唔好將名單當投注建議。

## 結構

- `index.html` / `style.css` / `app.js` — 靜態網站（總覽／賽日分析／覆盤／回測證據／框架說明）
- `data.js` — 由分析帳本產生嘅數據快照（賽日關鍵時間點更新）
- `build_site.py` — 由帳本重新產生 `data.js` 嘅腳本

數據來源：香港賽馬會官方賽果同賽事資料。

## 相關項目

- [香港六合彩量化分析系統](https://ai-quant-hk.github.io/hk-marksix-analytics/) — 六合彩四組推介＋七字複式，逐期覆盤
- [雙色球量化分析系統](https://ai-quant-hk.github.io/ssq-analytics/) — 雙色球四組推介、結構分析、對獎預算

## English

HK Racing Analytics is a market-dominant Hong Kong horse racing analysis framework:
pre-race preliminary picks, T-3 live updates, late-correction rules, and per-race
post-race reviews measured against the market on recent official HKJC data
(1,987 races: market log loss 2.0235 vs 2.2111 for a blended model).
Paper analysis only — no betting, no profit guarantee.

Keywords: Hong Kong horse racing, HKJC, horse racing analytics, market odds,
backtest, log loss, Sha Tin, Happy Valley.

## 授權

MIT License，見 [LICENSE](LICENSE)。
