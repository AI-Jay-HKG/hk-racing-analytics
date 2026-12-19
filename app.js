(function () {
  var D = window.SITE_DATA || {};
  function esc(s) {
    return String(s == null ? "" : s).replace(/爆冷兩隻/g, "冷門備選").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  document.getElementById("site-title").textContent = D.site_title || "香港賽馬量化分析系統";
  document.getElementById("site-subtitle").textContent = D.site_subtitle || "HK Racing Analytics";
  document.getElementById("framework-badge").textContent = "框架 v1.2 · 市場主導（3+2＋更正規則）· 紙上分析 · 唔落注";
  document.getElementById("updated-at").textContent = "數據更新：" + (D.updated_at || "");

  var tabs = document.querySelectorAll(".tab");
  function showTab(name) {
    tabs.forEach(function (x) { x.classList.toggle("active", x.dataset.tab === name); });
    document.querySelectorAll(".panel").forEach(function (p) { p.classList.remove("active"); });
    var panel = document.getElementById("tab-" + name);
    if (panel) panel.classList.add("active");
    window.scrollTo(0, 0);
  }
  tabs.forEach(function (t) {
    t.addEventListener("click", function () { showTab(t.dataset.tab); });
  });

  var cum = D.cumulative || {};
  var reviewed = cum.races_reviewed || 0;
  var groups = cum.winner_groups || {};
  var nm = D.next_meeting || null;
  var meetings = D.meetings || [];
  var meetingsDesc = meetings.slice().sort(function (a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : 0); });

  var SADDLE = { 1: "#e30613", 2: "#f2f2f2", 3: "#0057b8", 4: "#ffd400", 5: "#009444", 6: "#111111", 7: "#f58220", 8: "#f4a6c0", 9: "#7ec8e3", 10: "#7b2d8b", 11: "#9e9e9e", 12: "#b7e26b", 13: "#8b5a2b", 14: "#7a1f2b" };
  function badge(no) {
    var bg = SADDLE[no] || "#666";
    var fg = (no === 2 || no === 4 || no === 9 || no === 12) ? "#111" : "#fff";
    return '<span class="horse-badge" style="background:' + bg + ";color:" + fg + '">' + esc(no) + "</span>";
  }
  function steamTag(label) {
    if (!label) return "";
    var cls = (label.indexOf("強") >= 0 || label.indexOf("集中") >= 0) ? "steam-strong" :
              (label.indexOf("中") >= 0 || label.indexOf("輕微") >= 0) ? "steam-mid" : "steam-other";
    return '<span class="tag ' + cls + '">' + esc(label) + "</span>";
  }
  function pct(v) { return v == null ? "—" : (+v).toFixed(1) + "%"; }

  function plainGuideHtml() {
    var cells = [
      ["三甲主力", "最熱門嗰 3 匹", "市場頭 3 名，係名單嘅主力。長期約 61% 冠軍出自呢組。"],
      ["冷門備選", "第 4、5 熱門", "防爆冷嘅覆蓋，唔係買入建議。加埋三甲主力，長期約 79% 冠軍喺 5 匹名單入面。"],
      ["落飛留意", "第 6–10 名入面突然受注嗰啲", "只留意，唔入正式名單，用嚟量度尾段資金有冇訊息。"],
      ["名單外", "冇包到冠軍", "冠軍唔喺上面任何一組，即係嗰場我哋冇包到冠軍。"]
    ];
    return '<div class="card guide-card"><h2>30 秒睇明</h2><p class="muted">每場我哋會揀 5 匹馬（3+2）。賽後睇返冠軍出自邊一組，就知張名單跟唔跟得貼市場。</p><div class="guide-grid">' +
      cells.map(function (c) {
        return '<div class="guide-cell"><div class="guide-name">' + esc(c[0]) + '</div><div class="guide-sub">' + esc(c[1]) + "</div><p>" + esc(c[2]) + "</p></div>";
      }).join("") + "</div></div>";
  }
  function glossaryHtml() {
    var terms = [
      ["熱門排名（市場估計贏面）", "跟獨贏賠率排：賠率越低，代表越多人買、市場估佢贏面越大，排名越前。"],
      ["獨贏／位置賠率", "名單每匹馬同時顯示兩個賠率：獨贏賠率係買佢跑第一嘅賠率，位置賠率係買佢入頭三名嘅賠率。排名跟獨贏賠率排（越低越熱門）。「入頭三名機會約 X%」係機會率，唔係賠率；賠率顯示「—」即係未有嗰個數。"],
      ["三甲主力", "每場最熱門嗰 3 匹。過去近兩年，約 61% 冠軍喺呢組出。"],
      ["冷門備選", "第 4、5 熱門。加埋係驚爆冷，唔係叫你買；加埋三甲主力正常包到約 79% 冠軍。"],
      ["第一選擇", "市場最熱門嗰匹（排名第 1）。"],
      ["落飛", "臨開跑前賠率突然跌好多，即係突然好多人買嗰匹。「強落飛」係跌得特別勁。"],
      ["落飛留意", "第 6–10 熱門入面有強落飛嘅馬，只標記觀察，唔入正式 5 匹名單。"],
      ["名單外", "冠軍唔喺我哋揀嗰 5 匹入面，又唔係落飛留意，即係嗰場完全冇包到。"],
      ["包到／冇包到", "冠軍喺唔喺我哋 5 匹名單入面。包到唔代表賺錢，買晒 5 匹紙上長遠仍蝕。"],
      ["覆蓋率（名單覆蓋率）", "冠軍喺名單入面嘅比率，長期基準約 78.7%（1,987 場重跑）。79% 即係 100 場約 79 場包到，唔係贏錢機會。"],
      ["入三甲率", "估計嗰匹馬跑入頭三名嘅機會。"],
      ["自己模型參考排名", "我哋自己模型嘅排名，只作參考同覆盤比較，唔影響揀馬。"],
      ["初步版／臨場版", "初步版係賽前出嘅名單；臨場版係開跑前約 3 分鐘、睇埋最新賠率同突發消息先定嘅最終名單。"],
      ["覆盤", "賽後逐場檢討：冠軍屬邊組、判斷啱唔啱，累積落嚟睇方法要唔要改。"],
      ["結構檢視（要唔要改方法）", "賽後檢查成個方法有冇出問題、要唔要改方向；要改都要有足夠證據同經批准。"],
      ["紙上回報", "假設跟名單買會賺蝕幾多，純粹記錄，唔係真係落咗注。"],
      ["準確度分數（log loss）", "量度預測準唔準嘅分數，越低越好，好似考試扣分咁。唔明可以唔睇，唔影響睇名單。"],
      ["回測", "用過去嘅真實賽果重跑方法，睇佢以前表現點，唔保證將來。"],
      ["pp（百分點）", "百分比嘅差，例如由 10% 升到 12%，即係 +2pp。"]
    ];
    return '<div class="card"><h2>名詞解釋</h2><div class="glossary">' +
      terms.map(function (t) { return '<div class="gloss-row"><span class="gloss-term">' + esc(t[0]) + "</span><span>" + esc(t[1]) + "</span></div>"; }).join("") +
      "</div></div>";
  }
  function groupBar(label, sub, count, expectedPct) {
    var pctVal = reviewed > 0 ? count / reviewed * 100 : 0;
    var marker = expectedPct != null ? '<span class="group-marker" style="left:' + expectedPct + '%" title="長期期望約 ' + expectedPct + '%"></span>' : "";
    var expText = expectedPct != null ? "長期期望約 " + expectedPct + "%（黑線）" : "未有長期基準，累計量度緊";
    return '<div class="group-row"><div class="group-head"><span class="group-label">' + esc(label) + '</span><span class="group-count">' + count + " 場（" + pctVal.toFixed(0) + "%）</span></div>" +
      '<div class="group-track"><span class="group-fill" style="width:' + pctVal + '%"></span>' + marker + "</div>" +
      '<div class="group-sub">' + esc(sub) + " · " + expText + "</div></div>";
  }
  function listPlaceHits() {
    var total = 0;
    meetings.forEach(function (m) {
      (m.races || []).forEach(function (r) {
        if (!r.review || !r.review.placements) return;
        var liveCards = (r.cards || []).filter(function (c) { return c.stage === "live" || c.stage === "live_correction"; });
        if (!liveCards.length) return;
        var rankByNo = {};
        (liveCards[liveCards.length - 1].picks || []).forEach(function (p) { rankByNo[p.horse_no] = p.rank; });
        parsePlacements(r.review.placements).forEach(function (x) {
          if (x.pos <= 4 && rankByNo[x.no] != null && rankByNo[x.no] <= 5) total++;
        });
      });
    });
    return total;
  }
  function cumulativeHtml() {
    var notStarted = reviewed === 0;
    var covered = (groups.confidence3 || 0) + (groups.longshot2 || 0);
    var h = "";
    if (!notStarted) {
      var coverPct = covered / reviewed * 100;
      var expected = reviewed * 0.787;
      h += '<p class="conclusion-line">已檢討 <strong>' + reviewed + ' 場</strong>，名單包到冠軍 <strong>' + covered + " 場（" + coverPct.toFixed(1) + "%）</strong>。按長期基準，" + reviewed + " 場正常期望約 <strong>" + expected.toFixed(1) + " 場</strong>。" +
        (reviewed < 30 ? "場數仲少，波動會好大，唔好咁快下結論。" : (covered >= expected ? "而家同長期基準相若或更好。" : "而家低過長期基準，要累計多啲場先知係咪真係差咗。")) + "</p>";
    }
    h += '<div class="big-stats">' +
      '<div class="stat"><div class="v">' + reviewed + '</div><div class="k">已檢討場數' + (notStarted ? "（首個試行賽日 12 月 16 日）" : "") + "</div></div>" +
      '<div class="stat"><div class="v">' + (notStarted ? "未開始" : (cum.top1_hits_live || 0)) + '</div><div class="k">第一選擇（最熱門）中冠軍次數</div></div>' +
      '<div class="stat"><div class="v">' + (notStarted ? "未開始" : covered) + '</div><div class="k">冠軍喺 5 匹名單入面（包到）</div></div>' +
      '<div class="stat"><div class="v">' + (notStarted ? "未開始" : (cum.winner_in_top3_live || 0)) + '</div><div class="k">冠軍喺三甲主力入面</div></div>' +
      '<div class="stat"><div class="v">' + (notStarted ? "未開始" : listPlaceHits()) + '</div><div class="k">名單馬入頭四名（累計匹次）</div></div></div>';
    h += '<h3>冠軍出自邊組</h3>' +
      '<p class="muted">每場賽後睇返：冠軍嗰匹馬，開跑前屬於邊一組。頭兩組加埋就係我哋每場揀嘅 5 匹名單（3+2）。</p>' +
      groupBar("三甲主力出冠軍", "市場頭 3 名嗰組", groups.confidence3 || 0, 60.9) +
      groupBar("冷門備選出冠軍", "市場第 4、5 名嗰組", groups.longshot2 || 0, 17.8) +
      groupBar("落飛留意出冠軍", "第 6–10 名強落飛，只留意唔入名單", groups.watch || 0, null) +
      groupBar("名單以外出冠軍", "冠軍唔喺我哋揀嘅馬入面（冇包到）", groups.outside || 0, null) +
      '<p class="muted">落飛留意加名單外合計，長期約 21.3% 冠軍會喺 5 匹名單以外（1,987 場重跑）。</p>';
    if (reviewed > 0) {
      h += '<details class="adv-box"><summary>進階數字（準確度分數，唔睇都得）</summary>' +
        '<p class="muted">準確度分數（log loss）越低越準，用嚟比較臨場版同市場邊個準啲，唔係中獎機會。</p><div class="big-stats">' +
        '<div class="stat"><div class="v">' + (cum.logloss_live_avg != null ? cum.logloss_live_avg : "—") + '</div><div class="k">準確度分數（臨場版）</div></div>' +
        '<div class="stat"><div class="v">' + (cum.logloss_market_avg != null ? cum.logloss_market_avg : "—") + '</div><div class="k">準確度分數（封盤市場）</div></div></div></details>';
    }
    if (cum.paper_roi_note) h += "<p class='muted'>" + esc(cum.paper_roi_note) + "</p>";
    return h;
  }
  function plainWatch(w) {
    if (w.indexOf("冠軍出自") >= 0 || w.indexOf("冠軍組別") >= 0) return ["冠軍出自邊組", "名單包唔包到冠軍，同長期基準（約 78.7%）比差幾遠。"];
    if (w.indexOf("log loss") >= 0 || w.indexOf("基本面") >= 0) return ["自己模型同市場邊個準啲", "用進階準確度分數比較；自己模型未贏過市場之前，唔會俾佢影響揀馬。"];
    if (w.indexOf("強落飛") >= 0) return ["強落飛馬匹有冇額外訊息", "突然受注嘅馬，實際勝率有冇高過市場原本嘅預期。"];
    if (w.indexOf("尾段") >= 0) return ["尾段資金有冇額外訊息", "臨場版出咗之後先落飛嘅馬，係咪真係贏得多啲。"];
    if (w.indexOf("首選") >= 0 || w.indexOf("top1") >= 0 || w.indexOf("Top1") >= 0) return ["第一選擇中唔中冠軍", "最熱門嗰匹贏出嘅比率，長期約三成。"];
    if (w.indexOf("更正") >= 0) return ["臨場更正有冇用", "退賽／換騎師觸發嘅更正版，表現有冇好過原版。"];
    return [w, ""];
  }
  function watchHtml() {
    return '<div class="watch-list">' + (D.watch_metrics || []).map(function (w) {
      var p = plainWatch(w);
      return '<div class="watch-row"><div class="watch-title">' + esc(p[0]) + ' <span class="tag">' + (reviewed === 0 ? "未開始" : "留意緊") + "</span></div>" +
        (p[1] ? '<p class="muted">' + esc(p[1]) + "</p>" : "") +
        (p[0] !== w ? '<details class="adv-box"><summary>原文</summary><p class="muted">' + esc(w) + "</p></details>" : "") + "</div>";
    }).join("") + "</div>";
  }
  function structuralHtml() {
    var sc = D.structural_conclusion || {};
    var h = "<p><strong>要唔要改方法：" + esc(sc.conclusion || "無需改方向，維持 v1.2") + "</strong></p>" +
      "<p class='muted'>簡單講：而家未有證據顯示要改方法，所以維持而家嘅做法，繼續累計場數再檢討。</p>";
    if (sc.detail) h += '<details class="adv-box"><summary>詳細檢視（原文）</summary><p>' + esc(sc.detail) + "</p></details>";
    if (D.pending_direction_proposal) {
      h += '<div class="proposal-box">有一個待決定嘅建議，未經批准唔會套用新方向。</div>';
    } else {
      h += "<p>暫時冇待決定嘅方向建議。</p>";
    }
    return h;
  }

  // ---------- Overview ----------
  var statusLabel = { awaiting_preliminary: "等待初步分析", preliminary_issued: "初步分析已發出", live_monitoring: "臨場監察中", in_progress: "賽事進行中", reviewing: "覆盤中", completed: "已完成覆盤" };
  var ov = "";
  if (nm) {
    var times = (nm.races || []).map(function (r) { return r.start_time_hkt; });
    ov += '<div class="card"><h2>下一賽日</h2>' +
      "<p>" + esc(nm.date) + "（" + esc(nm.weekday) + "）" + esc(nm.venue_zh || nm.venue) + " · " + (nm.races || []).length + " 場 · " + esc(nm.course) +
      (nm.starters != null ? " · " + nm.starters + " 匹正選＋" + (nm.reserves || 0) + " 匹後備" : "") +
      " · 首場 " + esc(times[0] || "") + "、尾場 " + esc(times[times.length - 1] || "") + "</p>" +
      '<div class="capsules">' +
      '<span class="tag">狀態：' + esc(statusLabel[nm.status] || nm.status || "") + "</span>" +
      '<span class="tag">初步分析：' + esc(nm.prelim_at || "賽日下午") + "</span>" +
      '<span class="tag">臨場版：每場開跑前 3–5 分鐘</span>' +
      '<span class="tag">每場：三甲主力＋冷門備選</span>' +
      '<span class="tag">更正規則：已核實退賽/換騎師先出更正版</span>' +
      '<span class="tag">監察：' + esc(nm.monitor_from || "") + "</span></div>" +
      '<button type="button" class="action-btn" id="go-raceday">睇賽日分析</button></div>';
  } else {
    ov += '<div class="card"><h2>下一賽日</h2><p>未有下一賽日資料，每日早上會自動更新。</p></div>';
  }
  ov += plainGuideHtml();
  ov += '<div class="card honesty"><h2>老實講</h2><p>' + esc(D.honesty) + "</p></div>";
  ov += '<div class="card"><h2>成績點睇</h2>' + cumulativeHtml() + "</div>";
  ov += '<div class="card"><h2>一路留意緊咩</h2>' + watchHtml() + structuralHtml() + "</div>";
  ov += glossaryHtml();
  ov += '<div class="card"><h2>點解用市場主導？</h2>' +
    "<p>跟市場揀第一名，100 場中約 30 場；跟舊 v1 混合模型，100 場中約 26 場。冠軍出現喺頭三名入面，市場約 61%、舊 v1 約 55%。</p>" +
    '<button type="button" class="action-btn" id="go-backtest">睇回測證據</button></div>';
  document.getElementById("overview-content").innerHTML = ov;
  var gb = document.getElementById("go-raceday");
  if (gb) gb.addEventListener("click", function () { showTab("raceday"); });
  var gbt = document.getElementById("go-backtest");
  if (gbt) gbt.addEventListener("click", function () { showTab("backtest"); });

  // ---------- Race day ----------
  function raceState(race) {
    var stages = (race.cards || []).map(function (c) { return c.stage; });
    if (stages.indexOf("live_correction") >= 0) return "更正已出";
    if (stages.indexOf("live") >= 0) return "臨場已出";
    if (stages.indexOf("prelim") >= 0) return "初步已出";
    return "未出";
  }
  function pickCard(p, group) {
    var prob = p.market_prob != null ? Math.max(2, Math.min(100, +p.market_prob)) : 0;
    var h = '<div class="pick-card"><div class="pick-head">' +
      '<span class="rank-circle">' + esc(p.rank) + "</span>" + badge(p.horse_no) +
      "<strong>" + esc(p.horse_name || "") + "</strong>" + steamTag(p.steam_label);
    if (group === "longshot" && p.odds != null) h += '<span class="tag">獨贏賠率 ' + esc(p.odds) + "</span>";
    h += "</div>";
    h += "<p>市場估計贏面 " + pct(p.market_prob) + " · 市場第 " + esc(p.market_rank || p.rank) + " 熱門 · 入三甲約 " + pct(p.place_prob) +
      (p.odds != null ? " · 獨贏賠率 " + esc(p.odds) : "") + (p.place_odds != null ? " · 位置賠率 " + esc(p.place_odds) : "") + "</p>";
    h += '<div class="prob-bar"><span style="width:' + prob + '%"></span></div>';
    if (p.fundamental_rank != null) h += "<p class='muted'>自己模型參考排名：第 " + esc(p.fundamental_rank) + "（只作參考，唔影響揀馬）" + (p.confidence ? " · 信心：" + esc(p.confidence) : "") + "</p>";
    var reasonLabel = group === "longshot" ? "爆冷訊號：" : group === "watch" ? "留意原因：" : "理由：";
    if (p.reason) h += "<p>" + reasonLabel + esc(p.reason) + "</p>";
    if (p.risk) h += "<p>風險：" + esc(p.risk) + "</p>";
    return h + "</div>";
  }
  function cardHtml(card, race) {
    var picks = (card.picks || []).slice().sort(function (a, b) { return (a.rank || 99) - (b.rank || 99); });
    var conf = picks.filter(function (p) { return (p.rank || 99) <= 3; });
    var long = picks.filter(function (p) { return (p.rank || 99) >= 4 && (p.rank || 99) <= 5; });
    var watch = picks.filter(function (p) { return (p.rank || 99) > 5; });
    var h = "";
    if (card.stage === "live_correction") {
      var corr = card.correction || {};
      h += '<div class="card correction-box"><h3>臨場更正版（最新）</h3>' +
        "<p>觸發：" + esc(corr.trigger || "名單內馬匹退出（包括後備補上）或換騎師") + "</p>" +
        (corr.affected ? "<p>受影響馬：" + esc(corr.affected) + "</p>" : "") +
        (corr.replacement ? "<p>補上馬（按當刻市場排名順延）：" + esc(corr.replacement) + "</p>" : "") +
        (corr.note ? "<p>" + esc(corr.note) + "</p>" : "") +
        "<p class='muted'>已核實標記：" + (corr.verified ? "已核實" : "未核實") + " · 原版保留，兩版一齊覆盤。</p></div>";
    }
    if (card.summary) h += '<div class="card"><p>' + esc(card.summary) + "</p></div>";
    h += '<h3>三甲主力</h3><p class="muted">市場頭 3 名，基準覆蓋冠軍 60.9%。</p>' + conf.map(function (p) { return pickCard(p, "conf"); }).join("");
    h += '<h3>冷門備選</h3><p class="muted">市場第 4、5 名，防爆冷覆蓋，唔係買入建議；3+2 合計基準 78.7%，買晒 5 匹紙上預期仍蝕。</p>' + long.map(function (p) { return pickCard(p, "longshot"); }).join("");
    if (watch.length) {
      h += '<h3>落飛留意</h3><p class="muted">市場第 6–10 名強落飛，唔入正式名單，只作留意同獨立覆盤。</p>' + watch.map(function (p) { return pickCard(p, "watch"); }).join("");
    }
    if (card.news && card.news.length) {
      h += '<h3>突發消息</h3>' + card.news.map(function (n) {
        var verified = n.verified || n.status === "verified";
        return '<div class="pick-card"><span class="tag ' + (verified ? "steam-mid" : "steam-other") + '">' + (verified ? "已核實" : "未核實") + "</span> " +
          esc(n.text || n.content || "") + (n.time ? ' <span class="muted">' + esc(n.time) + "</span>" : "") + "</div>";
      }).join("") + "<p class='muted'>未核實消息唔入調整；已核實調整上限 ±0.35。</p>";
    }
    var asOf = card.data_as_of || card.issued_at || card.generated_at || "";
    h += "<p class='muted'>資料截止：" + esc(asOf || "—") + " · 已發出版本唔會事後改寫。</p>";
    return h;
  }

  var rdState = { meeting: 0, race: 1, stage: "prelim" };
  function renderRaceDay() {
    var box = document.getElementById("raceday-content");
    var allMeetings = meetingsDesc.slice();
    if (nm && !allMeetings.some(function (m) { return m.date === nm.date; })) {
      allMeetings.push({ date: nm.date, venue: nm.venue, venue_zh: nm.venue_zh, course: nm.course, status: nm.status,
        races: (nm.races || []).map(function (r) { return { race_no: r.race_no, start_time_hkt: r.start_time_hkt, cards: [] }; }) });
    }
    allMeetings.sort(function (a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : 0); });
    if (!allMeetings.length) {
      box.innerHTML = '<div class="card"><h2>賽日分析</h2><p>未有賽日資料。</p></div>';
      return;
    }
    var m = allMeetings[Math.min(rdState.meeting, allMeetings.length - 1)];
    var h = '<div class="card"><h2>' + esc(m.date) + " " + esc(m.venue_zh || m.venue) + "</h2>";
    if (allMeetings.length > 1) {
      h += '<div class="sort-btns">' + allMeetings.map(function (mm, i) {
        return '<button type="button" class="sort-btn' + (i === rdState.meeting ? " active" : "") + '" data-meeting="' + i + '">' + esc(mm.date.slice(5)) + " " + esc(mm.venue_zh || mm.venue) + "</button>";
      }).join("") + "</div>";
    }
    h += '<div class="race-grid">' + (m.races || []).map(function (r) {
      return '<button type="button" class="race-btn' + (r.race_no === rdState.race ? " active" : "") + '" data-race="' + r.race_no + '">' +
        "R" + r.race_no + '<span class="race-meta">' + esc(r.start_time_hkt || "") + " · " + raceState(r) + "</span></button>";
    }).join("") + "</div>";
    h += '<div class="sort-btns">' +
      [["prelim", "初步版"], ["live", "臨場版（T-3）"], ["live_correction", "更正版"]].map(function (x) {
        return '<button type="button" class="sort-btn' + (rdState.stage === x[0] ? " active" : "") + '" data-stage="' + x[0] + '">' + x[1] + "</button>";
      }).join("") + "</div>";
    var race = (m.races || []).filter(function (r) { return r.race_no === rdState.race; })[0] || (m.races || [])[0] || {};
    h += "<h3>第 " + esc(race.race_no) + " 場 · " + esc(race.start_time_hkt || "") + " 開跑" +
      (race.race_info ? " · " + esc(race.race_info) : "") + (race.runners_count ? " · " + esc(race.runners_count) + " 匹參賽" : "") + "</h3>";
    var cards = race.cards || [];
    var corrections = cards.filter(function (c) { return c.stage === "live_correction"; });
    var hasCorrection = corrections.length > 0;
    if (hasCorrection && rdState.stage !== "live_correction") {
      h += '<div class="correction-banner">呢場已有臨場更正版。 <button type="button" class="action-btn" id="go-correction">睇更正版</button></div>';
    }
    var card = null;
    if (rdState.stage === "live_correction") card = corrections[corrections.length - 1] || null;
    else card = cards.filter(function (c) { return c.stage === rdState.stage; })[0] || null;
    if (card) {
      h += cardHtml(card, race);
      if (rdState.stage === "live_correction" && corrections.length > 1) {
        h += "<h4>較早更正版</h4>" + corrections.slice(0, -1).map(function (c) {
          return "<p class='muted'>更正版：" + esc((c.correction || {}).note || (c.correction || {}).trigger || "") + "</p>";
        }).join("");
      }
    } else if (rdState.stage === "prelim") {
      h += '<div class="card"><p>初步分析將於 ' + esc((nm && nm.prelim_at) || "賽日下午") + " 發出。初步版按賽事資料同市場（開售後）出 3+2 名單。</p></div>";
    } else if (rdState.stage === "live") {
      h += '<div class="card"><p>臨場版將於開跑前 3–5 分鐘發出，按 T-3 市場排名出三甲主力＋冷門備選，監察由 ' + esc((nm && nm.monitor_from) || "開跑前") + "。</p></div>";
    } else {
      h += '<div class="card"><p>未有臨場更正版。只有已核實退賽（包括後備補上）或騎師更換先會出更正版。</p></div>';
    }
    h += "</div>";
    box.innerHTML = h;
    box.querySelectorAll("[data-meeting]").forEach(function (b) {
      b.addEventListener("click", function () { rdState.meeting = +b.dataset.meeting; rdState.race = 1; rdState.stage = "prelim"; renderRaceDay(); });
    });
    box.querySelectorAll("[data-race]").forEach(function (b) {
      b.addEventListener("click", function () {
        rdState.race = +b.dataset.race;
        var r2 = (m.races || []).filter(function (r) { return r.race_no === rdState.race; })[0];
        if (r2 && (r2.cards || []).some(function (c) { return c.stage === "live_correction"; })) rdState.stage = "live_correction";
        renderRaceDay();
      });
    });
    box.querySelectorAll("[data-stage]").forEach(function (b) {
      b.addEventListener("click", function () { rdState.stage = b.dataset.stage; renderRaceDay(); });
    });
    var gc = document.getElementById("go-correction");
    if (gc) gc.addEventListener("click", function () { rdState.stage = "live_correction"; renderRaceDay(); });
  }
  renderRaceDay();

  // ---------- Review ----------
  function hlHorses(text) {
    return esc(text).replace(/(\d{1,2})號([^\s，。；、（）()：:「」·\/]{2,7})/g, '<span class="horse-hl">$1號$2</span>');
  }
  function parsePlacements(pl) {
    return String(pl || "").split(/[；;]/).map(function (s) { return s.trim(); }).filter(Boolean).map(function (p) {
      var mm = p.match(/^(\d+)\s*[:：]\s*(\d{1,2})號(.+)$/);
      return mm ? { pos: +mm[1], no: +mm[2], name: mm[3] } : null;
    }).filter(Boolean);
  }
  function pickGroupLabel(rank) {
    return rank <= 3 ? "三甲主力" : rank <= 5 ? "冷門備選" : "落飛留意";
  }
  function placementsHtml(pl, pickRankByNo) {
    var posNames = { 1: "冠軍", 2: "亞軍", 3: "季軍" };
    var chips = parsePlacements(pl).map(function (x) {
      var rank = pickRankByNo ? pickRankByNo[x.no] : null;
      var ours = rank != null && rank <= 5;
      var watch = rank != null && rank > 5;
      var grp = rank != null && rank <= 3 ? "main" : "cold";
      return '<span class="place-chip' + (x.pos === 1 ? " place-win" : x.pos <= 3 ? " place-top3" : "") + (ours ? " place-ours-" + grp : "") + '">' +
        '<span class="place-pos">' + (posNames[x.pos] || "第" + x.pos) + "</span>" + badge(x.no) +
        '<span class="place-name">' + esc(x.name) + "</span>" +
        (ours ? '<span class="ours-tag ours-' + grp + '">我哋名單·' + pickGroupLabel(rank) + "</span>" : watch ? '<span class="ours-tag watch-tag">落飛留意</span>' : "") + "</span>";
    }).join("");
    return '<div class="place-chips">' + chips + "</div>";
  }
  function listResultHtml(pl, pickRankByNo) {
    var placed = parsePlacements(pl).filter(function (x) { return x.pos <= 4 && pickRankByNo && pickRankByNo[x.no] != null && pickRankByNo[x.no] <= 5; });
    var posNames = { 1: "冠軍", 2: "亞軍", 3: "季軍", 4: "殿軍" };
    if (!placed.length) return '<p class="list-result list-miss">名單成績：5 匹名單冇馬入頭四名。</p>';
    var items = placed.map(function (x) {
      var grp = pickRankByNo[x.no] <= 3 ? "main" : "cold";
      return badge(x.no) + '<span class="horse-hl hl-' + grp + '">' + esc(x.name) + "</span> " + posNames[x.pos] + "（" + pickGroupLabel(pickRankByNo[x.no]) + "）";
    }).join("、");
    return '<p class="list-result">名單成績：入頭四名 ' + placed.length + " 匹 — " + items + "。</p>";
  }
  function noteRow(label, text) {
    return '<div class="note-row"><span class="note-label">' + esc(label) + '</span><p>' + hlHorses(text) + "</p></div>";
  }
  var reviewCards = [];
  meetingsDesc.forEach(function (m) {
    (m.races || []).forEach(function (r) {
      if (!r.review) return;
      var rv = r.review;
      var h = '<div class="card review-card"><div class="review-head"><h3>' + esc(m.date.slice(5)) + " " + esc(m.venue_zh || m.venue) + " 第 " + esc(r.race_no) + " 場</h3>" +
        '<div class="capsules"><span class="tag' + (rv.top1_hit ? " tag-hit" : "") + '">' + (rv.top1_hit ? "首選命中" : "首選未中") + "</span>" +
        '<span class="tag">冠軍出自：' + esc(rv.winner_group_label || "") + "</span>" +
        '<span class="tag' + (rv.winner_in_list ? " tag-hit" : "") + '">' + (rv.winner_in_list ? "冠軍入名單" : "冠軍唔入名單") + "</span></div></div>";
      h += '<div class="winner-banner"><span class="winner-crown">冠軍</span>' +
        (rv.winner_horse_no != null ? badge(rv.winner_horse_no) : "") +
        '<span class="winner-name">' + esc(rv.winner_name || "") + "</span></div>";
      var verdict = rv.winner_in_list ? "✅ 呢場包到冠軍：冠軍喺我哋 5 匹名單入面（" + esc(rv.winner_group_label || "") + "）" :
        (rv.winner_group_label === "落飛留意" ? "呢場冇包到：冠軍喺落飛留意（只留意，唔入正式名單）" : "❌ 呢場冇包到冠軍：冠軍喺名單以外");
      h += '<p class="verdict-line">' + verdict + "</p>";
      var liveCards = (r.cards || []).filter(function (c) { return c.stage === "live" || c.stage === "live_correction"; });
      var pickRankByNo = {};
      if (liveCards.length) (liveCards[liveCards.length - 1].picks || []).forEach(function (p) { pickRankByNo[p.horse_no] = p.rank; });
      if (rv.placements) h += placementsHtml(rv.placements, pickRankByNo) + listResultHtml(rv.placements, pickRankByNo);
      var tiles = [];
      if (rv.rank_live != null) tiles.push(["冠軍臨場排名", "第 " + rv.rank_live]);
      if (rv.rank_prelim != null) tiles.push(["冠軍初步排名", "第 " + rv.rank_prelim]);
      if (rv.rank_correction != null) tiles.push(["冠軍更正版排名", "第 " + rv.rank_correction]);
      if (rv.logloss_live != null) tiles.push(["準確度（臨場）", rv.logloss_live]);
      if (rv.logloss_market != null) tiles.push(["準確度（市場）", rv.logloss_market]);
      if (rv.logloss_correction != null) tiles.push(["準確度（更正版）", rv.logloss_correction]);
      if (tiles.length) h += '<div class="big-stats review-tiles">' + tiles.map(function (t) {
        return '<div class="stat"><div class="v">' + esc(t[1]) + '</div><div class="k">' + esc(t[0]) + "</div></div>";
      }).join("") + "</div>";
      if (rv.note) h += noteRow("覆盤", rv.note);
      if (rv.correction_note) h += noteRow("臨場更正", rv.correction_note);
      if (rv.news_note) h += noteRow("突發消息", rv.news_note);
      var advNotes = "";
      if (rv.steam_note) advNotes += noteRow("落飛", rv.steam_note);
      if (rv.structural) advNotes += noteRow("結構檢視", rv.structural);
      if (advNotes) h += '<details class="adv-box"><summary>詳細分析（落飛／結構檢視，唔睇都得）</summary>' + advNotes + "</details>";
      reviewCards.push(h + "</div>");
    });
  });
  var meetingSummaries = meetingsDesc.filter(function (m) {
    var hasReview = (m.races || []).some(function (r) { return r.review; });
    return hasReview && (m.summary || m.structural_conclusion);
  }).map(function (m) {
    return '<div class="card"><h3>' + esc(m.date) + " " + esc(m.venue_zh || m.venue) + " 賽日總結</h3>" +
      "<p class='muted'>詳細總結原文收喺下面，唔睇都得；重點睇上面「成績點睇」嘅結論就夠。</p>" +
      (m.summary ? '<details class="adv-box"><summary>賽日總結（原文）</summary>' + noteRow("總結", m.summary) + "</details>" : "") +
      (m.structural_conclusion ? '<details class="adv-box"><summary>結構檢視（原文）</summary>' + noteRow("結構檢視", m.structural_conclusion) + "</details>" : "") + "</div>";
  }).join("");
  document.getElementById("review-content").innerHTML =
    plainGuideHtml() +
    '<div class="card"><h2>逐場覆盤</h2>' +
    (reviewCards.length ? "" : "<p>未有覆盤紀錄。首個試行賽日係 12 月 16 日跑馬地，賽後逐場覆盤會喺度顯示。</p>") + "</div>" +
    reviewCards.join("") +
    '<div class="card"><h2>成績點睇</h2>' + cumulativeHtml() + "</div>" +
    '<div class="card"><h2>一路留意緊咩</h2>' + watchHtml() + "</div>" +
    '<div class="card"><h2>要唔要改方法</h2>' + structuralHtml() + "</div>" +
    glossaryHtml() + meetingSummaries;

  // ---------- Backtest ----------
  function compareBar(label, marketVal, v1Val, unit) {
    var max = Math.max(marketVal, v1Val);
    return "<h4>" + esc(label) + "</h4>" +
      '<div class="bar-row"><span class="bar-label">跟市場（v1.2）</span><span class="bar-track"><span class="bar-fill market-fill" style="width:' + Math.round(marketVal / max * 100) + '%"></span></span><span class="bar-val">' + marketVal + unit + "</span></div>" +
      '<div class="bar-row"><span class="bar-label">跟舊 v1 混合</span><span class="bar-track"><span class="bar-fill v1-fill" style="width:' + Math.round(v1Val / max * 100) + '%"></span></span><span class="bar-val">' + v1Val + unit + "</span></div>";
  }
  function calibrationCard() {
    var cal = D.calibration || {};
    var bt2 = cal.backtest || {};
    var bins = (bt2.bins || []).filter(function (b) { return b.n > 0; });
    if (!bins.length) return "";
    var rows = bins.map(function (b) {
      var maxv = 55;
      var pw = Math.min(100, b.pred_pct / maxv * 100);
      var aw = Math.min(100, b.actual_pct / maxv * 100);
      return "<div class='cal-row'><div class='cal-lab'>預測約 " + b.pred_pct + "%（" + b.n.toLocaleString() + " 匹）</div>" +
        "<div class='cal-bar'><span class='cal-pred' style='width:" + pw + "%'></span></div>" +
        "<div class='cal-bar'><span class='cal-act' style='width:" + aw + "%'></span></div>" +
        "<div class='cal-val'>實際 " + b.actual_pct + "%</div></div>";
    }).join("");
    var live = cal.live || {};
    var liveLine = live.races_reviewed ? "<p class='muted'>即時累計：" + live.races_reviewed + " 場已覆盤、" + live.picks + " 匹名單馬，樣本細，圖表以回測大樣本為準，即時數據慢慢疊加。</p>" : "";
    return '<div class="card"><h2>市場機率準唔準？（校準檢查）</h2>' +
      "<p>將馬匹按市場預測勝率分組，睇實際勝出頻率跟唔跟得上預測。兩條 bar 越接近，代表市場機率越可信。數據：" + esc(bt2.window || "") + "，" + (bt2.races || "") + " 場；熱門馬預測 " + (bt2.favourite_pred_pct || "") + "%、實際 " + (bt2.favourite_actual_pct || "") + "%。</p>" +
      "<p class='muted'>上 bar = 市場預測，下 bar = 實際勝出。</p>" + rows + liveLine + "</div>";
  }
  function walkforwardCard() {
    var wf = D.walkforward || {};
    if (!wf.test_races) return "";
    var ch = wf.challengers || {};
    var names = { p_fund_t4: "基本面模型（T=4 參考版）", p_fund_t1: "基本面模型（原始版）", p_blend05: "混合版（基本面佔 5%）", p_blend35: "舊 v1 混合版（佔 35%）" };
    var rows = Object.keys(ch).map(function (k) {
      var c = ch[k];
      return "<tr><td>" + esc(names[k] || k) + "</td><td class='num'>" + c.mean_ll + "</td><td class='num'>+" + c.diff_vs_market + "</td><td class='num'>" + c.z_clustered + "</td></tr>";
    }).join("");
    return '<div class="card"><h2>驗證方法（點解信呢啲結論）</h2>' +
      "<p>回測用「滾動向前」方式：每一場只用之前嘅數據計，唔偷睇未來；同一賽日嘅場次分組計誤差，唔會高估精確度；試多個挑戰者時，門檻會自動收緊（多重測試修正），唔俾噪音扮改善。今次驗證：" + wf.test_races.toLocaleString() + " 場、" + wf.test_meetings + " 個賽日，市場準確度分數 " + wf.market_ll + "（越低越準）。</p>" +
      '<div class="table-scroll"><table><tr><th>挑戰者</th><th class="num">準確度分數</th><th class="num">差過市場</th><th class="num">差距 z</th></tr>' + rows + "</table></div>" +
      "<p>四個挑戰者全部差過純市場，差距全部過修正門檻——市場主導唔係口號，係量度結果。</p></div>";
  }
  var bt = D.backtest_recent || {};
  var pw = bt.primary_window_2024_09_onwards || {};
  var tw = bt.test_window_2025_09_onwards || {};
  var old = D.backtest_old || {};
  var tableRows = ((D.backtest_table || {}).primary || []).map(function (r) {
    return "<tr><td>" + esc(r.metric) + "</td><td class='num'>" + esc(r.market) + "</td><td class='num'>" + esc(r.v1) + "</td></tr>";
  }).join("");
  document.getElementById("backtest-content").innerHTML =
    '<div class="card"><h2>講人話版本</h2>' +
    "<p>跟市場揀第一名，100 場中約 30 場；跟舊 v1 混合模型，100 場中約 26 場。冠軍出現喺頭三名入面，市場約 61%、舊 v1 約 55%。賠率係真金白銀投票出嚟嘅共識，自己模型夾埋反而拖低排名，所以 v1.2 以市場為主。</p>" +
    compareBar("揀第一名，100 場中幾多場", 30, 26, " 場") +
    compareBar("冠軍喺頭三名入面嘅比率", 61, 55, "%") + "</div>" +
    '<div class="card"><h2>近幾年官方重跑 · 主要窗（2024-09 之後）（1,987 場）</h2>' +
    "<p class='muted'>「準確度分數」越低越準；z 係量度差距係咪大到唔似撞彩嘅統計數字，越大代表差距越唔似偶然。唔識睇 z 都唔緊要，睇上面「講人話版本」就夠。</p>" +
    '<div class="table-scroll"><table><tr><th>指標</th><th class="num">純市場</th><th class="num">舊 v1</th></tr>' + tableRows + "</table></div>" +
    "<p>" + esc((D.backtest_table || {}).note || "") + "</p>" +
    "<p class='muted'>" + esc((D.backtest_table || {}).data_source || bt.data || "") + "</p></div>" +
    '<div class="card"><h2>測試窗（2025-09 之後）（1,140 場）</h2><div class="big-stats">' +
    '<div class="stat"><div class="v">' + (tw.market_logloss || "—") + '</div><div class="k">市場準確度分數（越低越準）</div></div>' +
    '<div class="stat"><div class="v">' + (tw.v1_logloss || "—") + '</div><div class="k">舊 v1 準確度分數（差 +' + (tw.diff || "") + "）</div></div></div>" +
    '<details class="adv-box"><summary>進階數字</summary><p class="muted">差距 z = ' + esc(tw.z || "") + "，即係差距大到唔似撞彩。</p></details></div>" +
    '<div class="card"><h2>舊回測（2008–2018 數據，主窗 2014–2018）（3,603 場）</h2><div class="big-stats">' +
    '<div class="stat"><div class="v">' + ((old.primary || {}).market_logloss || "2.0160") + '</div><div class="k">市場準確度分數</div></div>' +
    '<div class="stat"><div class="v">' + ((old.primary || {}).v1_logloss || "2.1714") + '</div><div class="k">舊 v1</div></div></div>' +
    "<p>舊回測入面強落飛組別實際勝率比 T-3 市場預期低 0.32 個百分點，冇證據顯示落飛標籤本身有額外優勢，所以權重定為 0，只作標籤同覆盤分組。</p></div>" +
    calibrationCard() +
    walkforwardCard() +
    '<div class="card honesty"><h2>結論</h2><p>市場喺所有窗口都顯著贏舊 v1 混合模型；連最佳變體都差過純市場。v1.2 市場主導係證據支持嘅選擇，但跟市場買紙上長遠仍蝕約 18%，呢個框架嘅價值係紀律同量度覆盤，唔係盈利保證。</p></div>';

  // ---------- Framework ----------
  var def = D.definitions || {};
  var ruleCards = [
    ["排名點計", "簡單講：排名跟市場賠率，賠率越低排越前。", def.final_probability || ""],
    ["自己模型（基本面）", "簡單講：自己模型只作參考，唔影響揀馬，因為回測證明佢準唔過市場。", def.fundamental || ""],
    ["落飛標籤", "簡單講：賠率跌得勁就標示受注；標籤只作量度，唔會令匹馬入名單。", def.steam || ""],
    ["集中資金", "簡單講：受注好勁兼速度快，先標示疑似集中資金；唔證明係邊個落注。", "強落飛＋投注速度 ≥ 同場中位數 2 倍，先標示為疑似集中資金；只係彩池形態，唔證明大戶身份或內幕消息。"],
    ["價值候選", "簡單講：而家唔用「抵買」嗰套揀法，因為回測冇證據佢有用。", def.value_candidates || ""],
    ["每場點出（3+2）", "簡單講：每場揀最熱門 3 匹加第 4、5 熱門，共 5 匹。", (def.selection || "") + "。" + (def.selection_evidence || "")],
    ["快照時間", "簡單講：開跑前幾個時間點影低賠率嚟比較變化。", def.snapshots || ""],
    ["臨場更正規則", "簡單講：名單出咗之後，只有退賽或換騎師先會出更正版，純賠率郁唔會改名單。", def.late_correction || ""],
  ].map(function (x) {
    return '<div class="pick-card"><strong>' + esc(x[0]) + "</strong><p>" + esc(x[1]) + "</p>" +
      (x[2] ? '<details class="adv-box"><summary>詳細定義</summary><p class="muted">' + esc(x[2]) + "</p></details>" : "") + "</div>";
  }).join("");
  var thresholdRows = (D.steam_thresholds || []).map(function (t) {
    return "<tr><td>" + steamTag(t.label) + "</td><td>" + esc(t.rule) + "</td></tr>";
  }).join("");
  var flowHtml = (D.race_day_flow || []).map(function (f) {
    return "<li><strong>" + esc(f.step) + "</strong>：" + esc(f.detail) + "</li>";
  }).join("");
  document.getElementById("framework-content").innerHTML =
    plainGuideHtml() +
    '<div class="card"><h2>方法點運作（v1.2 市場主導，每場出 3+2）</h2>' + ruleCards + "</div>" +
    glossaryHtml() +
    '<div class="card"><h2>落飛門檻（同邊個時間點比？）</h2>' +
    "<p>以開跑前約 30 分鐘嘅快照，對臨場 3–5 分鐘嘅快照比較：</p>" +
    '<div class="table-scroll"><table><tr><th>標籤</th><th>規則</th></tr>' + thresholdRows + "</table></div></div>" +
    '<div class="card"><h2>賽日流程</h2><ol class="check-list">' + flowHtml + "</ol></div>" +
    '<div class="card"><h2>管治：幾時先會改方向</h2>' +
    "<p>" + esc(D.governance || "") + "</p>" +
    "<p>深覆盤每 200 場或 20 個賽日。覆盤一路睇三樣嘢：冠軍出自邊組、自己模型同市場嘅差距有冇收窄、強落飛組別實際勝率有冇贏過市場預期；未達門檻就維持 v1.2。</p></div>" +
    '<div class="card honesty"><h2>誠實框架</h2><p>' + esc(D.honesty) + "</p></div>";
})();
