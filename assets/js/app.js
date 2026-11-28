/* SCA·AI uygulama mantığı: ortak başlık/altbilgi, ilerleme, sayfa oluşturucular. */
(function () {
  "use strict";
  var C = window.COURSE;
  var KEY = "scaai.progress.v1";
  // Tek sayfa modu: tüm sayfalar <template id="tpl-..."> olarak aynı dosyadaysa adres # ile yönlendirilir.
  var SPA = !!document.getElementById("tpl-home");
  var ROUTES = { home: "index.html", modules: "index.html#moduller", glossary: "sozluk.html", "case": "vaka.html", checklist: "kontrol-listesi.html" };
  var HASHES = { home: "#home", modules: "#moduller", glossary: "#sozluk", "case": "#vaka", checklist: "#kontrol" };
  function pageHref(p) { return SPA ? HASHES[p] : ROUTES[p]; }

  /* ---------- Depolama (tarayıcı destek vermezse sessizce bellekte tutar) ---------- */
  var memory = {};
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return memory; }
  }
  function save(state) {
    memory = state;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* yok say */ }
  }
  var S = load();
  S.read = S.read || {};     // "m-s": true
  S.quiz = S.quiz || {};     // "m": {qi: chosenIndex}
  S.caseNotes = S.caseNotes || {};
  S.checks = S.checks || {};

  function quizDone(m) {
    var mod = C.modules[m - 1], ans = S.quiz[m] || {};
    return mod.quiz.every(function (q, i) { return ans[i] === q.answer; });
  }
  function sectionDone(m, s) { // s: 1-based; sections.length+1 = alıştırma
    var mod = C.modules[m - 1];
    return s > mod.sections.length ? quizDone(m) : !!S.read[m + "-" + s];
  }
  function moduleSteps(m) {
    var n = C.modules[m - 1].sections.length + 1, out = [];
    for (var s = 1; s <= n; s++) out.push(sectionDone(m, s));
    return out;
  }
  function moduleDone(m) { return moduleSteps(m).every(Boolean); }
  function overall() {
    var all = 0, done = 0;
    C.modules.forEach(function (mod) { moduleSteps(mod.id).forEach(function (d) { all++; if (d) done++; }); });
    return { all: all, done: done, pct: Math.round(done / all * 100) };
  }

  /* ---------- Yardımcılar ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function param(name) {
    if (SPA) {
      var mm = /^#m(\d+)-s(\d+)$/.exec(location.hash);
      return mm ? (name === "m" ? mm[1] : mm[2]) : null;
    }
    return new URLSearchParams(location.search).get(name);
  }
  function link(m, s) { return SPA ? "#m" + m + "-s" + s : "kurs.html?m=" + m + "&s=" + s; }
  function nextUnread(m) {
    var steps = moduleSteps(m);
    var i = steps.indexOf(false);
    return i === -1 ? 1 : i + 1;
  }
  function firstUnfinished() {
    for (var i = 0; i < C.modules.length; i++) if (!moduleDone(C.modules[i].id)) return link(C.modules[i].id, nextUnread(C.modules[i].id));
    return link(1, 1);
  }

  /* ---------- Tema ---------- */
  var THEME_KEY = "scaai.theme";
  function applyTheme(t) { if (t) document.documentElement.setAttribute("data-theme", t); }
  try { applyTheme(localStorage.getItem(THEME_KEY)); } catch (e) {}
  function currentTheme() {
    var t = document.documentElement.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  /* ---------- Ortak başlık / altbilgi ---------- */
  var LOGO = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="5" cy="6" r="2.4" fill="#ffd23f"/><circle cx="19" cy="6" r="2.4" fill="#fff"/><circle cx="12" cy="18" r="2.6" fill="#fff"/><path d="M7 7.2 10.6 16M17 7.2 13.4 16M7.4 6h9.2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';

  function renderChrome(page) {
    var nav = [
      [pageHref("home"), "Ana Sayfa", "home"],
      [pageHref("modules"), "Modüller", "modules"],
      [pageHref("glossary"), "Sözlük", "glossary"],
      [pageHref("case"), "Bitirme Projesi", "case"],
      [pageHref("checklist"), "Kontrol Listesi", "checklist"]
    ];
    var header = el(
      '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="' + pageHref("home") + '"><span class="brand-mark">' + LOGO + '</span><span>SCA·AI<small>Tedarik Zinciri için Yapay Zeka</small></span></a>' +
      '<button class="menu-btn" aria-label="Menüyü aç" aria-expanded="false"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
      '<nav class="nav" aria-label="Ana menü">' +
      nav.map(function (n) { return '<a href="' + n[0] + '" data-nav="' + n[2] + '"' + (n[2] === page ? ' aria-current="page"' : "") + ">" + n[1] + "</a>"; }).join("") +
      '<button class="theme-btn" aria-label="Temayı değiştir" title="Açık / koyu tema"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>' +
      "</nav></div></header>"
    );
    document.body.prepend(header);
    document.body.prepend(el('<a class="skip" href="#main">İçeriğe geç</a>'));
    var menuBtn = $(".menu-btn", header), navEl = $(".nav", header);
    menuBtn.addEventListener("click", function () {
      var open = navEl.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open);
    });
    navEl.addEventListener("click", function (e) { if (e.target.closest("a")) { navEl.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); } });
    $(".theme-btn", header).addEventListener("click", function () {
      var t = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(t);
      try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    });

    document.body.append(el(
      '<footer class="site-footer"><div class="wrap">' +
      '<div><strong style="color:var(--ink);font-family:var(--font-head)">SCA·AI</strong> — Tedarik zinciri liderleri için ücretsiz, yazılı yapay zeka eğitimi.</div>' +
      '<nav><a href="' + pageHref("modules") + '">Modüller</a><a href="' + pageHref("glossary") + '">Sözlük</a><a href="' + pageHref("case") + '">Bitirme Projesi</a><a href="' + pageHref("checklist") + '">Kontrol Listesi</a></nav>' +
      "</div></footer>"
    ));
  }

  /* ---------- Ana sayfa ---------- */
  function renderHome() {
    var o = overall();
    var startBtn = $("#start-btn");
    if (startBtn) {
      startBtn.href = firstUnfinished();
      if (o.done > 0) startBtn.firstChild.textContent = o.pct === 100 ? "Kursu tekrar gez " : "Kaldığın yerden devam et ";
    }
    var factMods = $("#fact-modules"); if (factMods) factMods.textContent = C.modules.length;
    var factSecs = $("#fact-sections");
    if (factSecs) factSecs.textContent = C.modules.reduce(function (a, m) { return a + m.sections.length; }, 0);
    var factEx = $("#fact-exercises");
    if (factEx) factEx.textContent = C.modules.reduce(function (a, m) { return a + m.quiz.length; }, 0);

    var prog = $("#overall");
    if (prog && o.done > 0) {
      prog.hidden = false;
      $(".bar > span", prog).style.width = o.pct + "%";
      $("#overall-txt", prog).textContent = "İlerlemen: %" + o.pct + " (" + o.done + "/" + o.all + " adım)";
    }

    var grid = $("#chapters");
    C.modules.forEach(function (mod) {
      var steps = moduleSteps(mod.id), done = steps.every(Boolean);
      grid.append(el(
        '<a class="chapter-card" href="' + link(mod.id, nextUnread(mod.id)) + '">' +
        (done ? '<span class="badge-done">✓ Tamamlandı</span>' : "") +
        '<span class="chapter-num">' + String(mod.id).padStart(2, "0") + "</span>" +
        "<h3>" + esc(mod.title) + "</h3><p>" + esc(mod.desc) + "</p>" +
        '<div class="chapter-meta"><span>' + mod.sections.length + " bölüm · 1 alıştırma</span>" +
        '<span class="dots">' + steps.map(function (d) { return "<i" + (d ? ' class="done"' : "") + "></i>"; }).join("") + "</span></div></a>"
      ));
    });
  }

  /* ---------- Ders sayfası ---------- */
  function renderCourse() {
    var m = parseInt(param("m"), 10) || 1;
    if (m < 1 || m > C.modules.length) m = 1;
    var mod = C.modules[m - 1];
    var total = mod.sections.length + 1;
    var s = parseInt(param("s"), 10) || 1;
    if (s < 1 || s > total) s = 1;
    var isQuiz = s === total;
    document.title = (isQuiz ? "Alıştırma" : mod.sections[s - 1].title) + " · Modül " + m + " · SCA·AI";

    // Üst bölüm
    var tabs = mod.sections.map(function (sec, i) {
      return '<a href="' + link(m, i + 1) + '"' + (s === i + 1 ? ' aria-current="page"' : "") + '><span class="chk' + (sectionDone(m, i + 1) ? " done" : "") + '">✓</span>' + m + "." + (i + 1) + " " + esc(sec.title) + "</a>";
    }).join("") + '<a href="' + link(m, total) + '"' + (isQuiz ? ' aria-current="page"' : "") + '><span class="chk' + (quizDone(m) ? " done" : "") + '">✓</span>Alıştırma</a>';

    $("#course-top").innerHTML =
      '<div class="wrap"><div class="crumb"><a href="' + pageHref("modules") + '">Modüller</a> / Modül ' + m + "</div>" +
      '<div class="course-title"><div class="big">' + String(m).padStart(2, "0") + "</div><div><h1>" + esc(mod.title) + "</h1><p>" + esc(mod.desc) + "</p></div></div>" +
      '<nav class="sec-tabs" aria-label="Bölümler">' + tabs + "</nav></div>";
    var cur = $('.sec-tabs [aria-current="page"]');
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest", inline: "center" });

    // İçerik
    var body = $("#lesson-body");
    if (isQuiz) {
      body.innerHTML = '<h2><span class="sec-no">' + m + "." + total + "</span>Alıştırma</h2>" +
        '<p class="intro">Bu modülde öğrendiklerini pekiştir. Her soruyu doğru yanıtladığında modül tamamlanır; yanlış cevapta tekrar deneyebilirsin.</p>' +
        '<div id="quiz"></div><div id="quiz-done"></div>';
      renderQuiz(m, $("#quiz"));
    } else {
      body.innerHTML = '<h2><span class="sec-no">' + m + "." + s + "</span>" + esc(mod.sections[s - 1].title) + "</h2>" + mod.sections[s - 1].html;
      mountWidgets(body);
    }

    // Sayfalama
    var prev = s > 1 ? link(m, s - 1) : (m > 1 ? link(m - 1, C.modules[m - 2].sections.length + 1) : null);
    var prevLabel = s > 1 ? (s - 1 === total ? "Alıştırma" : m + "." + (s - 1) + " " + mod.sections[s - 2].title) : (m > 1 ? "Modül " + (m - 1) + " alıştırması" : "");
    var next = s < total ? link(m, s + 1) : (m < C.modules.length ? link(m + 1, 1) : pageHref("case"));
    var nextLabel = s < total ? (s + 1 === total ? "Alıştırma" : m + "." + (s + 1) + " " + mod.sections[s].title) : (m < C.modules.length ? "Modül " + (m + 1) + ": " + C.modules[m].short : "Bitirme Projesi");
    $("#pager").innerHTML =
      (prev ? '<a class="prev" href="' + prev + '"><small>← Önceki</small><b>' + esc(prevLabel) + "</b></a>" : "<span></span>") +
      '<a class="next" href="' + next + '"><small>Sonraki →</small><b>' + esc(nextLabel) + "</b></a>";

    // Okuma bölümü sonuna gelindiğinde "okundu" işaretle
    if (!isQuiz) {
      var mark = function () {
        if (S.read[m + "-" + s]) return;
        S.read[m + "-" + s] = true; save(S);
        var c = $('.sec-tabs [aria-current="page"] .chk'); if (c) c.classList.add("done");
      };
      $("#pager .next").addEventListener("click", mark);
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { mark(); io.disconnect(); } }, { threshold: 1 });
        io.observe($("#pager"));
      }
    }
  }

  function renderQuiz(m, root) {
    var mod = C.modules[m - 1];
    S.quiz[m] = S.quiz[m] || {};
    var L = "ABCDE";
    mod.quiz.forEach(function (q, qi) {
      var box = el(
        '<section class="exercise"><div class="exercise-head"><span>Soru ' + (qi + 1) + "</span><small>" + (qi + 1) + " / " + mod.quiz.length + "</small></div>" +
        '<div class="exercise-body"><div class="qtext">' + esc(q.q) + '</div><div class="opts"></div><div class="feedback" role="status"></div></div></section>'
      );
      var opts = $(".opts", box), fb = $(".feedback", box);
      q.options.forEach(function (o, oi) {
        var b = el('<button class="opt" type="button"><span class="letter">' + L[oi] + "</span><span>" + esc(o) + "</span></button>");
        b.addEventListener("click", function () { choose(oi); });
        opts.append(b);
      });
      function paint(chosen) {
        var btns = opts.querySelectorAll(".opt");
        btns.forEach(function (b, i) {
          b.classList.remove("correct", "wrong");
          b.disabled = chosen !== undefined;
          if (chosen === undefined) return;
          if (i === q.answer && chosen === q.answer) b.classList.add("correct");
          if (i === chosen && chosen !== q.answer) b.classList.add("wrong");
        });
        fb.className = "feedback";
        if (chosen === undefined) { fb.innerHTML = ""; return; }
        var ok = chosen === q.answer;
        fb.className = "feedback show " + (ok ? "ok" : "bad");
        fb.innerHTML = "<strong>" + (ok ? "Doğru! " : "Tam değil. ") + "</strong>" + (ok ? esc(q.explain) : "İlgili bölümü hatırlayıp tekrar dene.") +
          (ok ? "" : '<br><button class="retry" type="button">Tekrar dene ↻</button>');
        var r = $(".retry", fb);
        if (r) r.addEventListener("click", function () { delete S.quiz[m][qi]; save(S); paint(undefined); updateDone(); });
      }
      function choose(oi) { S.quiz[m][qi] = oi; save(S); paint(oi); updateDone(); }
      paint(S.quiz[m][qi]);
      root.append(box);
    });
    function updateDone() {
      var holder = $("#quiz-done");
      var chk = $('.sec-tabs [aria-current="page"] .chk');
      if (quizDone(m)) {
        if (chk) chk.classList.add("done");
        var nextHref = m < C.modules.length ? link(m + 1, 1) : pageHref("case");
        var nextTxt = m < C.modules.length ? "Modül " + (m + 1) + "'e geç" : "Bitirme Projesine geç";
        holder.innerHTML = '<div class="done-panel"><div class="big">🎉</div><h3>Modül ' + m + " tamamlandı!</h3>" +
          '<p class="muted">Genel ilerlemen: %' + overall().pct + '</p><a class="btn accent" href="' + nextHref + '">' + nextTxt + " →</a></div>";
      } else {
        if (chk) chk.classList.remove("done");
        holder.innerHTML = "";
      }
    }
    updateDone();
  }

  /* ---------- Etkileşimli bileşenler ---------- */
  function mountWidgets(root) {
    root.querySelectorAll('[data-widget="scorer"]').forEach(mountScorer);
  }

  function mountScorer(host) {
    var dims = {
      value: [["fin", "Finansal Etki"], ["ops", "Operasyonel Etki"], ["str", "Stratejik Uyum"]],
      cx: [["tek", "Teknik Zorluk"], ["veri", "Veri Hazırlığı"], ["uyg", "Uygulama Çabası"]]
    };
    function rows(list) {
      return list.map(function (d) {
        return '<div class="range-row"><label for="r-' + d[0] + '">' + d[1] + ' <output id="o-' + d[0] + '">3</output></label>' +
          '<input type="range" id="r-' + d[0] + '" min="1" max="5" step="1" value="3"></div>';
      }).join("");
    }
    host.className = "scorer";
    host.innerHTML =
      "<h4>Proje Puanlama Aracı</h4><p class=\"muted\" style=\"margin:0;font-size:.92rem\">1 = en düşük, 5 = en yüksek</p>" +
      '<div class="score-grid"><div><fieldset><legend>Değer</legend>' + rows(dims.value) + "</fieldset>" +
      '<fieldset style="margin-top:10px"><legend>Karmaşıklık</legend>' + rows(dims.cx) + "</fieldset></div>" +
      '<div><div class="matrix" style="margin:0;grid-template-rows:1fr 1fr 30px">' +
      '<div class="axis-y">Değer →</div>' +
      '<div class="q q-hk"><b>Hızlı Kazanımlar</b></div><div class="q q-sp"><b>Stratejik Öncelikler</b></div>' +
      '<div class="q q-ik"><b>İvme Kazandırıcılar</b></div><div class="q q-si"><b>Soru İşaretleri</b></div>' +
      '<div class="matrix-plot"><span class="pin"></span></div>' +
      '<div></div><div class="axis-x">Karmaşıklık →</div></div>' +
      '<div class="score-result" role="status"></div></div></div>';
    var pin = $(".pin", host), result = $(".score-result", host);
    var verdict = {
      hk: ["Hızlı Kazanım", "Önce bununla başlayın: yüksek değer, düşük karmaşıklık."],
      sp: ["Stratejik Öncelik", "Değerli ama zor: fazlara bölün ve planlayın."],
      ik: ["İvme Kazandırıcı", "Kolay ama sınırlı değer: ekibe özgüven kazandırmak için iyi."],
      si: ["Soru İşareti", "Düşük değer, yüksek karmaşıklık: önceliğini düşürün veya iptal edin."]
    };
    function avg(list) { return list.reduce(function (a, d) { return a + Number($("#r-" + d[0], host).value); }, 0) / list.length; }
    function update() {
      dims.value.concat(dims.cx).forEach(function (d) { $("#o-" + d[0], host).textContent = $("#r-" + d[0], host).value; });
      var v = avg(dims.value), c = avg(dims.cx);
      pin.style.left = ((c - 1) / 4 * 100) + "%";
      pin.style.top = ((5 - v) / 4 * 100) + "%";
      var key = v >= 3 ? (c < 3 ? "hk" : "sp") : (c < 3 ? "ik" : "si");
      result.innerHTML = "Değer: <b>" + v.toFixed(1) + "</b> · Karmaşıklık: <b>" + c.toFixed(1) + "</b><br><span style=\"color:var(--accent)\">→ " + verdict[key][0] + "</span> — " + verdict[key][1];
    }
    host.querySelectorAll("input[type=range]").forEach(function (r) { r.addEventListener("input", update); });
    update();
  }

  /* ---------- Sözlük ---------- */
  function renderGlossary() {
    var list = $("#terms"), input = $("#q"), letters = $("#letters");
    var items = C.glossary.slice().sort(function (a, b) { return a.term.localeCompare(b.term, "tr"); });
    var seen = {};
    items.forEach(function (it) {
      var L0 = it.term.charAt(0).toLocaleUpperCase("tr");
      var id = "t-" + it.term.toLocaleLowerCase("tr").replace(/[^a-z0-9çğıöşü]+/g, "-");
      it.id = id;
      if (!seen[L0]) { seen[L0] = id; letters.append(el('<a href="#' + id + '">' + L0 + "</a>")); }
    });
    function draw(qs) {
      var q = (qs || "").trim().toLocaleLowerCase("tr");
      var re = q ? new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi") : null;
      var hl = function (s) { return re ? esc(s).replace(re, "<mark>$1</mark>") : esc(s); };
      var shown = items.filter(function (it) {
        return !q || (it.term + " " + it.en + " " + it.def).toLocaleLowerCase("tr").indexOf(q) !== -1;
      });
      list.innerHTML = shown.length ? shown.map(function (it) {
        var mod = C.modules[it.m - 1];
        return '<article class="term" id="' + it.id + '"><h3>' + hl(it.term) + ' <span class="en">(' + hl(it.en) + ")</span></h3><p>" + hl(it.def) + "</p>" +
          '<a class="tag" href="' + link(it.m, 1) + '">Modül ' + it.m + ": " + esc(mod.short) + " →</a></article>";
      }).join("") : '<p class="muted" style="padding:24px 0">"' + esc(qs) + '" için sonuç bulunamadı.</p>';
      $("#count").textContent = shown.length + " terim";
    }
    input.addEventListener("input", function () { draw(input.value); });
    draw("");
  }

  /* ---------- Bitirme projesi ---------- */
  function renderCase() {
    document.querySelectorAll("textarea[data-note]").forEach(function (ta) {
      var k = ta.getAttribute("data-note"), msg = ta.parentNode.querySelector(".saved"), t;
      ta.value = S.caseNotes[k] || "";
      ta.addEventListener("input", function () {
        S.caseNotes[k] = ta.value; save(S);
        clearTimeout(t); msg.textContent = "✓ Bu tarayıcıda kaydedildi"; t = setTimeout(function () { msg.textContent = ""; }, 1800);
      });
    });
    var p = $("#print-case");
    if (p) { if (SPA) p.hidden = true; else p.addEventListener("click", function () { window.print(); }); }
  }

  /* ---------- Kontrol listesi ---------- */
  function renderChecklist() {
    var ul = $("#checklist"), bar = $("#chk-bar"), txt = $("#chk-txt");
    C.checklist.forEach(function (c, i) {
      var li = el('<li><label><input type="checkbox"' + (S.checks[i] ? " checked" : "") + '><span class="txt">' + esc(c.t) +
        '<a class="mod no-print" href="' + link(c.m, 1) + '">Modül ' + c.m + " · " + esc(C.modules[c.m - 1].short) + "</a></span></label></li>");
      $("input", li).addEventListener("change", function (e) { S.checks[i] = e.target.checked; save(S); count(); });
      ul.append(li);
    });
    function count() {
      var n = C.checklist.filter(function (_, i) { return S.checks[i]; }).length;
      bar.style.width = (n / C.checklist.length * 100) + "%";
      txt.textContent = n + " / " + C.checklist.length + " madde tamam";
    }
    count();
    if (SPA) $("#print").hidden = true; else $("#print").addEventListener("click", function () { window.print(); });
    $("#reset").addEventListener("click", function () {
      S.checks = {}; save(S);
      ul.querySelectorAll("input").forEach(function (i) { i.checked = false; }); count();
    });
  }

  /* ---------- Başlat ---------- */
  var RENDER = { home: renderHome, course: renderCourse, glossary: renderGlossary, "case": renderCase, checklist: renderChecklist };

  function spaRoute() {
    var h = location.hash.replace(/^#/, "") || "home";
    var page = /^m\d+-s\d+$/.test(h) ? "course" : ({ sozluk: "glossary", vaka: "case", kontrol: "checklist", moduller: "home" }[h] || "home");
    var main = $("#main");
    main.innerHTML = document.getElementById("tpl-" + page).innerHTML;
    document.body.setAttribute("data-page", page);
    var navKey = page === "course" || h === "moduller" ? "modules" : page;
    document.querySelectorAll(".nav a[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === navKey) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (page !== "course") document.title = { home: "SCA·AI", glossary: "Terimler Sözlüğü · SCA·AI", "case": "Bitirme Projesi · SCA·AI", checklist: "Liderin Kontrol Listesi · SCA·AI" }[page];
    RENDER[page]();
    var target = h === "moduller" ? document.getElementById("moduller") : null;
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (SPA) {
      renderChrome("home");
      window.addEventListener("hashchange", spaRoute);
      spaRoute();
      return;
    }
    var page = document.body.getAttribute("data-page");
    renderChrome(page === "course" ? "modules" : page);
    (RENDER[page] || function () {})();
  });
})();
