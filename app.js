(function () {
  var D = window.SITE_DATA || {};
  function esc(s) {
    return String(s == null ? "" : s).replace(/三甲主力/g, "三甲主力").replace(/[&<>"']/g, function (c) {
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

  function cumulativeHtml() {
    var notStarted = reviewed === 0;
    var h = '<div class="big-stats">' +
      '<div class="stat"><div class="v">' + reviewed + '</div><div class="k">已覆盤場數' + (notStarted ? "（首個試行賽日 12 月 16 日）" : "") + "</div></div>" +
      '<div class="stat"><div class="v">' + (notStarted ? "未開始" : (cum.top1_hits_live || 0)) + '</div><div class="k">首選命中（冠軍）</div></div>' +
      '<div class="stat"><div class="v">' + (notStarted ? "未開始" : (cum.winner_in_top5_live || 0)) + '</div><div class="k">冠軍入名單（3+2）</div></div>' +
      '<div class="stat"><div class="v">' + (notStarted ? "未開始" : (cum.winner_in_top3_live || 0)) + '</div><div class="k">冠軍入頭三名</div></div></div>';
    h += '<h3>冠軍出自邊組</h3>' +
      '<p class="muted">每場賽後睇返：冠軍嗰匹馬，開跑前屬於邊一組。頭兩組加埋就係我哋每場揀嘅 5 匹名單（3+2）。</p><div class="big-stats">' +
      '<div class="stat"><div class="v">' + (groups.confidence3 || 0) + '</div><div class="k">三甲主力出冠軍<br>市場頭 3 名嗰組</div></div>' +
      '<div class="stat"><div class="v">' + (groups.longshot2 || 0) + '</div><div class="k">爆冷兩隻出冠軍<br>市場第 4、5 名嗰組</div></div>' +
      '<div class="stat"><div class="v">' + (groups.watch || 0) + '</div><div class="k">落飛留意出冠軍<br>第 6–10 名強落飛，只留意唔入名單</div></div>' +
      '<div class="stat"><div class="v">' + (groups.outside || 0) + '</div><div class="k">名單以外出冠軍<br>冠軍唔喺我哋揀嘅馬入面</div></div></div>';
    if (reviewed > 0) {
      var cover = ((groups.confidence3 || 0) + (groups.longshot2 || 0)) / reviewed * 100;
      h += '<p>名單覆蓋率：<strong>' + cover.toFixed(1) + '%</strong> 嘅冠軍喺我哋 5 匹名單入面。長期基準約 78.7%（近兩年 1,987 場官方重跑）；場數少嘅時候波動會好大，要累計多啲場先睇得準。覆蓋率越高，代表名單越跟得貼市場。</p>';
    } else {
      h += "<p>長期基準：約 78.7% 冠軍會喺 5 匹名單入面（近兩年 1,987 場官方重跑）。</p>";
    }
    if (reviewed > 0) {
      h += '<div class="big-stats">' +
        '<div class="stat"><div class="v">' + (cum.logloss_live_avg != null ? cum.logloss_live_avg : "—") + '</div><div class="k">準確度分數（臨場版 log loss）</div></div>' +
        '<div class="stat"><div class="v">' + (cum.logloss_market_avg != null ? cum.logloss_market_avg : "—") + '</div><div class="k">準確度分數（市場）</div></div></div>';
    }
    if (cum.paper_roi_note) h += "<p class='muted'>" + esc(cum.paper_roi_note) + "</p>";
    return h;
  }
  function watchHtml() {
    return '<ul class="check-list">' + (D.watch_metrics || []).map(function (w) {
      return "<li>" + esc(w) + ' <span class="tag">' + (reviewed === 0 ? "未開始" : "監察中") + "</span></li>";
    }).join("") + "</ul>";
  }
  function structuralHtml() {
    var sc = D.structural_conclusion || {};
    var h = "<p><strong>結構檢視結論：" + esc(sc.conclusion || "無需改方向，維持 v1.2") + "</strong></p>";
    if (sc.detail) h += "<p>" + esc(sc.detail) + "</p>";
    if (D.pending_direction_proposal) {
      h += '<div class="proposal-box">待你決定嘅建議：' + esc(JSON.stringify(D.pending_direction_proposal)) + "。未經你批准，唔會套用新方向。</div>";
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
      " · 首場 " + esc(times[0] || "") + "、尾場 " + esc(times[times.length - 1] || "") + "</p>" +
      '<div class="capsules">' +
      '<span class="tag">狀態：' + esc(statusLabel[nm.status] || nm.status || "") + "</span>" +
      '<span class="tag">初步分析：' + esc(nm.prelim_at || "賽日下午") + "</span>" +
      '<span class="tag">臨場版：每場開跑前 3–5 分鐘</span>' +
      '<span class="tag">每場：三甲主力＋爆冷兩隻</span>' +
      '<span class="tag">更正規則：已核實退賽/換騎師先出更正版</span>' +
      '<span class="tag">監察：' + esc(nm.monitor_from || "") + "</span></div>" +
      '<button type="button" class="action-btn" id="go-raceday">睇賽日分析</button></div>';
  } else {
    ov += '<div class="card"><h2>下一賽日</h2><p>未有下一賽日資料，每日早上會自動更新。</p></div>';
  }
  ov += '<div class="card honesty"><h2>老實講</h2><p>' + esc(D.honesty) + "</p></div>";
  ov += '<div class="card"><h2>累計表現</h2>' + cumulativeHtml() + "</div>";
  ov += '<div class="card"><h2>監察指標（覆盤時一路睇變化）</h2>' + watchHtml() + structuralHtml() + "</div>";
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
    if (group === "longshot" && p.odds != null) h += '<span class="tag">賠率 ' + esc(p.odds) + "</span>";
    h += "</div>";
    h += "<p>市場勝率 " + pct(p.market_prob) + " · 市場第 " + esc(p.market_rank || p.rank) + " 熱門 · 入三甲約 " + pct(p.place_prob) +
      (p.odds != null ? " · 賠率 " + esc(p.odds) : "") + "</p>";
    h += '<div class="prob-bar"><span style="width:' + prob + '%"></span></div>';
    if (p.fundamental_rank != null) h += "<p class='muted'>自己模型參考排名：第 " + esc(p.fundamental_rank) + "（唔影響排名）" + (p.confidence ? " · 信心：" + esc(p.confidence) : "") + "</p>";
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
    h += '<h3>爆冷兩隻</h3><p class="muted">市場第 4、5 名，防爆冷覆蓋，唔係買入建議；3+2 合計基準 78.7%，買晒 5 匹紙上預期仍蝕。</p>' + long.map(function (p) { return pickCard(p, "longshot"); }).join("");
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
    var allMeetings = meetings.slice();
    if (nm && !allMeetings.some(function (m) { return m.date === nm.date; })) {
      allMeetings.push({ date: nm.date, venue: nm.venue, venue_zh: nm.venue_zh, course: nm.course, status: nm.status,
        races: (nm.races || []).map(function (r) { return { race_no: r.race_no, start_time_hkt: r.start_time_hkt, cards: [] }; }) });
    }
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
      h += '<div class="card"><p>臨場版將於開跑前 3–5 分鐘發出，按 T-3 市場排名出三甲主力＋爆冷兩隻，監察由 ' + esc((nm && nm.monitor_from) || "開跑前") + "。</p></div>";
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
  function placementsHtml(pl) {
    var parts = String(pl).split(/[；;]/).map(function (s) { return s.trim(); }).filter(Boolean);
    var posNames = { 1: "冠軍", 2: "亞軍", 3: "季軍" };
    var chips = parts.map(function (p) {
      var mm = p.match(/^(\d+)\s*[:：]\s*(\d{1,2})號(.+)$/);
      if (!mm) return '<span class="place-chip">' + esc(p) + "</span>";
      var pos = +mm[1];
      return '<span class="place-chip' + (pos === 1 ? " place-win" : pos <= 3 ? " place-top3" : "") + '">' +
        '<span class="place-pos">' + (posNames[pos] || "第" + pos) + "</span>" + badge(mm[2]) +
        '<span class="place-name">' + esc(mm[3]) + "</span></span>";
    }).join("");
    return '<div class="place-chips">' + chips + "</div>";
  }
  function noteRow(label, text) {
    return '<div class="note-row"><span class="note-label">' + esc(label) + '</span><p>' + hlHorses(text) + "</p></div>";
  }
  var reviewCards = [];
  meetings.forEach(function (m) {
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
      if (rv.placements) h += placementsHtml(rv.placements);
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
      if (rv.steam_note) h += noteRow("落飛", rv.steam_note);
      if (rv.news_note) h += noteRow("突發消息", rv.news_note);
      if (rv.structural) h += noteRow("結構檢視", rv.structural);
      reviewCards.push(h + "</div>");
    });
  });
  var meetingSummaries = meetings.filter(function (m) { return m.summary || m.structural_conclusion; }).map(function (m) {
    return '<div class="card"><h3>' + esc(m.date) + " " + esc(m.venue_zh || m.venue) + " 賽日總結</h3>" +
      (m.summary ? noteRow("總結", m.summary) : "") +
      (m.structural_conclusion ? noteRow("結構檢視", m.structural_conclusion) : "") + "</div>";
  }).join("");
  document.getElementById("review-content").innerHTML =
    '<div class="card"><h2>累計指標</h2>' + cumulativeHtml() + "</div>" +
    '<div class="card"><h2>監察狀態</h2>' + watchHtml() + "</div>" +
    '<div class="card"><h2>結構檢視結論</h2>' + structuralHtml() + "</div>" +
    '<div class="card"><h2>逐場覆盤</h2>' +
    (reviewCards.length ? "" : "<p>未有覆盤紀錄。首個試行賽日係 12 月 16 日跑馬地，賽後逐場覆盤會喺度顯示。</p>") + "</div>" +
    reviewCards.join("") + meetingSummaries;

  // ---------- Backtest ----------
  function compareBar(label, marketVal, v1Val, unit) {
    var max = Math.max(marketVal, v1Val);
    return "<h4>" + esc(label) + "</h4>" +
      '<div class="bar-row"><span class="bar-label">跟市場（v1.2）</span><span class="bar-track"><span class="bar-fill market-fill" style="width:' + Math.round(marketVal / max * 100) + '%"></span></span><span class="bar-val">' + marketVal + unit + "</span></div>" +
      '<div class="bar-row"><span class="bar-label">跟舊 v1 混合</span><span class="bar-track"><span class="bar-fill v1-fill" style="width:' + Math.round(v1Val / max * 100) + '%"></span></span><span class="bar-val">' + v1Val + unit + "</span></div>";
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
    '<div class="table-scroll"><table><tr><th>指標</th><th class="num">純市場</th><th class="num">舊 v1</th></tr>' + tableRows + "</table></div>" +
    "<p>" + esc((D.backtest_table || {}).note || "") + "</p>" +
    "<p class='muted'>" + esc((D.backtest_table || {}).data_source || bt.data || "") + "</p></div>" +
    '<div class="card"><h2>測試窗（2025-09 之後）（1,140 場）</h2><div class="big-stats">' +
    '<div class="stat"><div class="v">' + (tw.market_logloss || "—") + '</div><div class="k">市場準確度分數</div></div>' +
    '<div class="stat"><div class="v">' + (tw.v1_logloss || "—") + '</div><div class="k">舊 v1（差 +' + (tw.diff || "") + "，z = " + (tw.z || "") + "）</div></div></div></div>" +
    '<div class="card"><h2>舊回測（2008–2018 數據，主窗 2014–2018）（3,603 場）</h2><div class="big-stats">' +
    '<div class="stat"><div class="v">' + ((old.primary || {}).market_logloss || "2.0160") + '</div><div class="k">市場準確度分數</div></div>' +
    '<div class="stat"><div class="v">' + ((old.primary || {}).v1_logloss || "2.1714") + '</div><div class="k">舊 v1</div></div></div>' +
    "<p>舊回測入面強落飛組別實際勝率比 T-3 市場預期低 0.32 個百分點，冇證據顯示落飛標籤本身有額外優勢，所以權重定為 0，只作標籤同覆盤分組。</p></div>" +
    '<div class="card honesty"><h2>結論</h2><p>市場喺所有窗口都顯著贏舊 v1 混合模型；連最佳變體都差過純市場。v1.2 市場主導係證據支持嘅選擇，但跟市場買紙上長遠仍蝕約 18%，呢個框架嘅價值係紀律同量度覆盤，唔係盈利保證。</p></div>';

  // ---------- Framework ----------
  var def = D.definitions || {};
  var ruleCards = [
    ["排名點計", def.final_probability || ""],
    ["自己模型（基本面）", def.fundamental || ""],
    ["落飛標籤", def.steam || ""],
    ["集中資金", "強落飛＋投注速度 ≥ 同場中位數 2 倍，先標示為疑似集中資金；只係彩池形態，唔證明大戶身份或內幕消息。"],
    ["價值候選", def.value_candidates || ""],
    ["每場點出（3+2）", (def.selection || "") + "。" + (def.selection_evidence || "")],
    ["快照時間", def.snapshots || ""],
    ["臨場更正規則", def.late_correction || ""],
  ].map(function (x) {
    return '<div class="pick-card"><strong>' + esc(x[0]) + "</strong><p>" + esc(x[1]) + "</p></div>";
  }).join("");
  var thresholdRows = (D.steam_thresholds || []).map(function (t) {
    return "<tr><td>" + steamTag(t.label) + "</td><td>" + esc(t.rule) + "</td></tr>";
  }).join("");
  var flowHtml = (D.race_day_flow || []).map(function (f) {
    return "<li><strong>" + esc(f.step) + "</strong>：" + esc(f.detail) + "</li>";
  }).join("");
  document.getElementById("framework-content").innerHTML =
    '<div class="card"><h2>v1.2 市場主導（3+2 輸出）（' + esc(D.framework_version || "hkjc-racing-v1.2") + "）點運作</h2>" + ruleCards + "</div>" +
    '<div class="card"><h2>落飛門檻（同邊個時間點比？）</h2>' +
    "<p>以開跑前約 30 分鐘嘅快照，對臨場 3–5 分鐘嘅快照比較：</p>" +
    '<div class="table-scroll"><table><tr><th>標籤</th><th>規則</th></tr>' + thresholdRows + "</table></div></div>" +
    '<div class="card"><h2>賽日流程</h2><ol class="check-list">' + flowHtml + "</ol></div>" +
    '<div class="card"><h2>管治：幾時先會改方向</h2>' +
    "<p>" + esc(D.governance || "") + "</p>" +
    "<p>深覆盤每 200 場或 20 個賽日。覆盤一路睇三樣嘢：冠軍出自邊組、自己模型同市場嘅差距有冇收窄、強落飛組別實際勝率有冇贏過市場預期；未達門檻就維持 v1.2。</p></div>" +
    '<div class="card honesty"><h2>誠實框架</h2><p>' + esc(D.honesty) + "</p></div>";
})();
