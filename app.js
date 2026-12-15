(function () {
  var D = window.SITE_DATA || {};
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pct(x, d) { return x == null ? "—" : (x * 100).toFixed(d == null ? 1 : d) + "%"; }

  document.getElementById("site-title").textContent = D.site_title || "香港賽馬量化分析系統";
  document.getElementById("site-subtitle").textContent = D.site_subtitle || "HK Racing Analytics";
  var CLOTH = {1:["#d81f26","#fff"],2:["#f5f5f5","#222"],3:["#1668d8","#fff"],4:["#f2c94c","#222"],5:["#149a4c","#fff"],6:["#222","#fff"],7:["#f2994a","#222"],8:["#f7a8c4","#222"],9:["#7ec8ff","#123"],10:["#7b2d8b","#fff"],11:["#9aa3ad","#222"],12:["#a8e063","#123"],13:["#8b5a2b","#fff"],14:["#7a1020","#fff"]};
  function clothBadge(no) {
    var c = CLOTH[no] || ["#444", "#fff"];
    return '<span class="cloth" style="background:' + c[0] + ';color:' + c[1] + '">' + esc(no) + "</span>";
  }

  document.getElementById("framework-badge").textContent = "框架 " + (D.framework_version || "");
  document.getElementById("updated-at").textContent = "數據更新：" + (D.updated_at || "");

  // Tabs
  var tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.classList.remove("active"); });
      t.classList.add("active");
      document.querySelectorAll(".panel").forEach(function (p) { p.classList.remove("active"); });
      document.getElementById("tab-" + t.dataset.tab).classList.add("active");
    });
  });

  // Overview
  document.getElementById("honesty-card").innerHTML =
    "<h2>先講清楚</h2><p>" + esc(D.honesty) + "</p>";

  var nm = D.next_meeting || {};
  var nmHtml = "<h2>下一賽日</h2>";
  if (nm.date) {
    nmHtml += "<p><strong>" + esc(nm.date) + "（" + esc(nm.weekday || "") + "）" + esc(nm.venue_zh || nm.venue || "") +
      "</strong> · " + esc(nm.course || "") + "</p>";
    if (nm.races && nm.races.length) {
      nmHtml += "<table><tr><th>場次</th><th>開跑時間 (HKT)</th></tr>" +
        nm.races.map(function (r) {
          return "<tr><td>第 " + esc(r.race_no) + " 場</td><td>" + esc(r.start_time_hkt) + "</td></tr>";
        }).join("") + "</table>";
    }
    nmHtml += '<p class="muted">初步分析喺賽日 16:30 發佈；臨場版喺每場開跑前 3–5 分鐘。</p>';
  } else {
    nmHtml += '<p class="empty">暫時未有已排定賽日資料。</p>';
  }
  document.getElementById("next-meeting-card").innerHTML = nmHtml;

  var c = D.cumulative || {};
  var g = c.winner_groups || {};
  var cumHtml = "<h2>累計表現（紙上）</h2>";
  if (!c.races_reviewed) {
    cumHtml += '<p class="empty">試行未開始：已覆盤場次 0。第一個試行賽日係 2026-12-16 跑馬地。</p>';
  } else {
    cumHtml += '<div class="big-stats">' +
      '<div class="stat"><div class="v">' + c.races_reviewed + '</div><div class="k">已覆盤場次</div></div>' +
      '<div class="stat"><div class="v">' + c.top1_hits_live + '</div><div class="k">臨場版第一名命中</div></div>' +
      '<div class="stat"><div class="v">' + c.winner_in_top3_live + '</div><div class="k">冠軍入信心三寶</div></div>' +
      '<div class="stat"><div class="v">' + c.winner_in_top5_live + '</div><div class="k">冠軍入 3+2</div></div></div>' +
      "<h3>冠軍出自邊組</h3><table><tr><th>組別</th><th class='num'>次數</th><th class='num'>回測基線</th></tr>" +
      "<tr><td>信心三寶（排名 1–3）</td><td class='num'>" + (g.confidence3 || 0) + "</td><td class='num'>60.9%</td></tr>" +
      "<tr><td>爆冷兩隻（排名 4–5）</td><td class='num'>" + (g.longshot2 || 0) + "</td><td class='num'>17.8%</td></tr>" +
      "<tr><td>落飛留意（排名 6–10 強落飛）</td><td class='num'>" + (g.watch || 0) + "</td><td class='num'>—</td></tr>" +
      "<tr><td>名單外</td><td class='num'>" + (g.outside || 0) + "</td><td class='num'>21.3%</td></tr></table>";
  }
  document.getElementById("cumulative-card").innerHTML = cumHtml;

  document.getElementById("watch-card").innerHTML =
    "<h2>覆盤監察指標</h2><ul>" +
    (D.watch_metrics || []).map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") +
    "</ul><p class='muted'>" + esc(D.governance || "") + "</p>";

  // Race day
  function pickRow(p, winnerNo) {
    var isW = winnerNo != null && String(p.horse_no) === String(winnerNo);
    var tags = "";
    if (p.steam_label) tags += '<span class="tag' + (p.steam_label.indexOf("強") >= 0 ? " strong" : "") + '">' + esc(p.steam_label) + "</span>";
    var detail = [];
    if (p.market_prob != null) detail.push("勝率 " + p.market_prob + "%（市場第 " + (p.market_rank || p.rank) + "）");
    if (p.place_prob != null) detail.push("入位 " + p.place_prob + "%");
    if (p.fundamental_rank != null) detail.push("模型參考第 " + p.fundamental_rank);
    if (p.odds != null) detail.push("賠率 " + p.odds);
    var html = '<tr' + (isW ? ' class="winner-row"' : "") + "><td>" + clothBadge(p.horse_no) + " <strong>" + esc(p.horse_name) + "</strong>" + tags +
      (isW ? ' <span class="tag">冠軍</span>' : "") + "</td><td>" + esc(detail.join(" · ")) + "</td></tr>";
    if (p.reason || p.risk) {
      html += '<tr><td colspan="2" class="muted">' +
        (p.reason ? "支持：" + esc(p.reason) + " " : "") +
        (p.risk ? "風險：" + esc(p.risk) : "") + "</td></tr>";
    }
    return html;
  }
  function cardHtml(card, winnerNo) {
    var picks = (card.picks || []).slice().sort(function (a, b) { return a.rank - b.rank; });
    var conf = picks.filter(function (p) { return p.rank <= 3; });
    var long = picks.filter(function (p) { return p.rank >= 4 && p.rank <= 5; });
    var watch = picks.filter(function (p) { return p.rank >= 6; });
    var h = "";
    if (conf.length) h += '<p class="group-title group-confidence">信心三寶</p><table>' + conf.map(function (p) { return pickRow(p, winnerNo); }).join("") + "</table>";
    if (long.length) h += '<p class="group-title group-longshot">爆冷兩隻</p><table>' + long.map(function (p) { return pickRow(p, winnerNo); }).join("") + "</table>";
    if (watch.length) h += '<p class="group-title group-watch">落飛留意（只作留意）</p><table>' + watch.map(function (p) { return pickRow(p, winnerNo); }).join("") + "</table>";
    if (card.summary) h += '<p class="muted">' + esc(card.summary) + "</p>";
    return h;
  }
  function meetingHtml(m, withReview) {
    var h = "<h2>" + esc(m.date) + " " + esc(m.venue_zh || m.venue || "") + "</h2>";
    (m.races || []).forEach(function (r) {
      var winnerNo = r.review && r.review.winner_horse_no;
      h += '<div class="card"><h3>第 ' + esc(r.race_no) + " 場" +
        (r.start_time_hkt ? " · " + esc(r.start_time_hkt) : "") + "</h3>";
      var cards = r.cards || [];
      var corr = cards.filter(function (x) { return x.stage === "live_correction"; })[0];
      var live = cards.filter(function (x) { return x.stage === "live"; })[0];
      var prelim = cards.filter(function (x) { return x.stage === "prelim"; })[0];
      if (corr) {
        h += '<p><strong>更正版</strong>' + (corr.correction ? "：" + esc(corr.correction.note || "") : "") + "</p>" + cardHtml(corr, winnerNo);
        if (live) h += "<h3>原臨場版（保留覆盤）</h3>" + cardHtml(live, winnerNo);
      } else if (live) {
        h += "<h3>臨場版</h3>" + cardHtml(live, winnerNo);
        if (prelim) h += "<h3>初步版</h3>" + cardHtml(prelim, winnerNo);
      } else if (prelim) {
        h += "<h3>初步版</h3>" + cardHtml(prelim, winnerNo);
      } else {
        h += '<p class="empty">未有分析名單。</p>';
      }
      if (withReview && r.review) {
        var rv = r.review;
        h += "<h3>覆盤</h3><p>冠軍：" + (rv.winner_horse_no ? clothBadge(rv.winner_horse_no) + " " : "") + esc(rv.winner_name || "") +
          "（" + esc(rv.winner_group_label || "") + "）</p>" +
          (rv.structural ? '<p class="muted">' + esc(rv.structural) + "</p>" : "");
      }
      h += "</div>";
    });
    return h;
  }
  var meetings = D.meetings || [];
  document.getElementById("raceday-content").innerHTML = meetings.length
    ? meetings.map(function (m) { return meetingHtml(m, false); }).join("")
    : '<div class="card"><p class="empty">賽日分析未發佈。初步分析喺賽日 16:30 出，臨場版喺每場開跑前 3–5 分鐘更新。</p></div>';
  document.getElementById("review-content").innerHTML = meetings.length
    ? meetings.map(function (m) { return meetingHtml(m, true); }).join("")
    : '<div class="card"><p class="empty">未有覆盤紀錄。試行賽日之後逐場更新。</p></div>';

  // Backtest
  var br = D.backtest_recent || {};
  var pw = br.primary_window_2024_09_onwards || {};
  var tw = br.test_window_2025_09_onwards || {};
  var bo = D.backtest_old || {};
  document.getElementById("backtest-content").innerHTML =
    '<div class="card"><h2>回測證據（點解用市場主導）</h2>' +
    "<p>" + esc(br.plain_language || "") + "</p>" +
    "<h3>近幾年官方重跑</h3><p class='muted'>" + esc(br.data || "") + "</p>" +
    "<table><tr><th>窗口</th><th class='num'>場次</th><th class='num'>市場 log loss</th><th class='num'>舊 v1 混合</th><th class='num'>差距 z</th></tr>" +
    "<tr><td>2024-09 起（主窗）</td><td class='num'>" + pw.races + "</td><td class='num'>" + pw.market_logloss + "</td><td class='num'>" + pw.v1_logloss + "</td><td class='num'>" + pw.z + "</td></tr>" +
    "<tr><td>2025-09 起（測試窗）</td><td class='num'>" + tw.races + "</td><td class='num'>" + tw.market_logloss + "</td><td class='num'>" + tw.v1_logloss + "</td><td class='num'>" + tw.z + "</td></tr></table>" +
    "<table><tr><th>主窗指標</th><th class='num'>市場</th></tr>" +
    "<tr><td>第一名命中率</td><td class='num'>" + pct(pw.market_top1) + "</td></tr>" +
    "<tr><td>冠軍入頭三名（信心三寶基線）</td><td class='num'>" + pct(pw.market_top3) + "</td></tr>" +
    "<tr><td>冠軍入頭五名（3+2 基線）</td><td class='num'>" + pct(pw.market_top5) + "</td></tr>" +
    "<tr><td>跟第一名紙上回報</td><td class='num'>" + pct(pw.paper_roi_market_top1) + "</td></tr></table>" +
    "<p class='muted'>舊 v1 混合跟第一名紙上回報 " + pct(pw.paper_roi_v1_top1) + "；最佳微調變體（基本面權重 0.05）log loss " +
    pw.best_variant_T4_w005_logloss + "，仍然顯著差過市場。所以基本面權重定為 0，只作解釋同覆盤參考。</p>" +
    "<h3>舊回測（2008–2018）</h3><p class='muted'>" + esc(bo.data || "") + "：市場 log loss " + bo.market_logloss +
    "，v1 混合 " + bo.v1_logloss + "；強落飛增量 " + bo.strong_steam_increment_pp + "pp（冇增量）。結論同近幾年重跑一致。</p></div>";

  // Framework
  var def = D.definitions || {};
  document.getElementById("framework-content").innerHTML =
    '<div class="card"><h2>框架說明（' + esc(D.framework_version || "") + "）</h2>" +
    "<h3>最終概率</h3><p>" + esc(def.final_probability || "") + "</p>" +
    "<h3>每場名單（3+2）</h3><p>" + esc(def.selection || "") + "</p><p class='muted'>" + esc(def.selection_evidence || "") + "</p>" +
    "<h3>基本面模型</h3><p>" + esc(def.fundamental || "") + "</p>" +
    "<h3>落飛（資金流向）</h3><p>" + esc(def.steam || "") + "</p>" +
    "<h3>價值候選</h3><p>" + esc(def.value_candidates || "") + "</p>" +
    "<h3>快照同臨場版</h3><p>" + esc(def.snapshots || "") + "</p>" +
    "<h3>臨場更正規則</h3><p>" + esc(def.late_correction || "") + "</p>" +
    "<h3>管治</h3><p>" + esc(D.governance || "") + "</p></div>";
})();
