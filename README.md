# 香港賽馬量化分析系統 | HK Racing Analytics

市場主導嘅香港賽馬分析框架公開版：賽前初步分析、開跑前 3–5 分鐘臨場版、逐場覆盤，
全部用回測證據量度，方向變更要證據達門檻先提出。

**網站**：GitHub Pages（本 repo 發佈）

## 框架要點（hkjc-racing-v1.2）

- 最終概率 = 市場概率（賠率正規化）；臨場版 = T-3 市場概率 × 已核實突發消息調整（上限 ±0.35）
- 每場名單 3+2：信心三寶（排名 1–3）＋ 爆冷兩隻（排名 4–5）；排名 6–10 強落飛列「落飛留意」
- 基本面模型權重 0，只作解釋同覆盤參考（近幾年官方重跑 1,987 場：市場 log loss 2.0235，
  舊混合版 2.2111，差距 z = 14.2）
- 落飛只作標籤同覆盤分組；「集中資金」只係公開彩池形態，唔證明投注者身份
- 決策點係 T-3 市場排名；已核實退賽／騎師更換先觸發更正版，原版保留一齊覆盤

## 誠實聲明

紙上分析工具：唔登入投注戶口、唔落注、唔保證盈利。回測顯示跟市場揀馬長遠紙上仍蝕約 18%
（派彩扣減所致）；工具價值係紀律、量度同覆盤，唔係預測優勢。唔好將名單當投注建議。

## 結構

- `index.html` / `style.css` / `app.js` — 靜態網站（總覽／賽日分析／覆盤／回測證據／框架說明）
- `data.js` — 由分析帳本產生嘅數據快照（賽日關鍵時間點更新）
- `build_site.py` — 由帳本重新產生 `data.js` 嘅腳本

數據來源：香港賽馬會官方賽果同賽事資料。

## 授權

MIT License — 可以自由下載、使用、修改同再發佈，保留版權聲明即可。詳見 `LICENSE`。

---

*HK Racing Analytics — a market-dominant HKJC horse-racing analysis framework with
disciplined post-race review. Paper only; no betting edge is claimed. Backtests on
1,987 recent official races show the market beats model blends (log loss 2.0235 vs
2.2111, z = 14.2), so fundamentals are kept for explanation and review only.*
