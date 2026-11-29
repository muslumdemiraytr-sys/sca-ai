/* SCA·AI uygulama mantığı.
   Sayfalar: genel bakış (home) → modül (chapter) → bölüm (section), ayrıca sözlük, vaka, kontrol listesi.
   İki çalışma biçimi: ayrı HTML dosyaları (GitHub Pages) veya tek sayfa (#hash yönlendirme). */
(function () {
  "use strict";
  var C = window.COURSE, ART = window.ART;
  C.modules = C.modules.filter(Boolean);
  C.modules.forEach(function (mod, i) { mod.id = i + 1; });
  // Sözlük: her modülün "terms" alanından toplanır.
  C.glossary = (C.glossary || []).concat.apply([], C.modules.map(function (mod) {
    return (mod.terms || []).map(function (t) { return { term: t.term, en: t.en || "", def: t.def, m: mod.id }; });
  }));
  var KEY = "scaai.progress.v2";
  var SPA = document.documentElement.hasAttribute("data-spa");
  var PAGE_HUE = { home: "#4844a3", glossary: "#00b3a6", "case": "#ff9f5a", checklist: "#8a8fdc" };

  /* ---------- Depolama ---------- */
  var memory = {};
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return memory; } }
  function save() { memory = S; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  var S = load();
  S.read = S.read || {}; S.quiz = S.quiz || {}; S.open = S.open || {}; S.caseNotes = S.caseNotes || {}; S.checks = S.checks || {};

  /* ---------- Yardımcılar ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function roman(n) {
    var v = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]], r = "";
    v.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } });
    return r;
  }
  var ARROW = '<svg viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 8h19M13 1l7 7-7 7"/></svg>';
  var LOGO = '<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="9" cy="10" r="5" fill="#fff"/><circle cx="25" cy="10" r="5" fill="#fff" fill-opacity=".55"/><circle cx="17" cy="25" r="6.5" fill="#fff"/><path d="M11 13l4.5 8M23 13l-4.5 8M14 10h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';

  /* Bağlantılar */
  function chapterHref(m) { return SPA ? "#m" + m : "kurs.html?m=" + m; }
  function sectionHref(m, s) { return SPA ? "#m" + m + "-s" + s : "kurs.html?m=" + m + "&s=" + s; }
  function pageHref(p) {
    if (SPA) return { home: "#home", glossary: "#sozluk", "case": "#vaka", checklist: "#kontrol" }[p];
    return { home: "index.html", glossary: "sozluk.html", "case": "vaka.html", checklist: "kontrol-listesi.html" }[p];
  }

  /* ---------- Alıştırmaları bölümlere dağıt ---------- */
  function exercisesOf(m, s) {
    var mod = C.modules[m - 1], n = mod.sections.length, Q = mod.quiz.length, out = [];
    mod.quiz.forEach(function (q, qi) {
      var sec = q.s || Math.min(n, Math.floor(qi * n / Q) + 1);
      if (sec === s) out.push(qi);
    });
    return out;
  }
  function isCorrect(m, qi) {
    var q = C.modules[m - 1].quiz[qi];
    if (q.type === "open") { var o = (S.open[m] || {})[qi]; return !!(o && o.done); }
    var a = S.quiz[m] || {}; return a[qi] === q.answer;
  }
  function exStat(m, s) { var ex = exercisesOf(m, s); return { total: ex.length, done: ex.filter(function (qi) { return isCorrect(m, qi); }).length }; }
  function sectionDone(m, s) { var st = exStat(m, s); return !!S.read[m + "-" + s] && st.done === st.total; }
  function moduleDone(m) { return C.modules[m - 1].sections.every(function (_, i) { return sectionDone(m, i + 1); }); }
  function overall() {
    var all = 0, done = 0;
    C.modules.forEach(function (mod) { mod.sections.forEach(function (_, i) { all++; if (sectionDone(mod.id, i + 1)) done++; }); });
    return { all: all, done: done, pct: all ? Math.round(done / all * 100) : 0 };
  }
  function resume() {
    for (var m = 1; m <= C.modules.length; m++) {
      var mod = C.modules[m - 1];
      for (var s = 1; s <= mod.sections.length; s++) if (!sectionDone(m, s)) return sectionHref(m, s);
    }
    return sectionHref(1, 1);
  }

  function secRows(m) {
    var mod = C.modules[m - 1];
    return '<div class="sec-table"><div class="th"><span>Bölüm</span><span>Alıştırmalar</span></div>' +
      mod.sections.map(function (sec, i) {
        var s = i + 1, st = exStat(m, s);
        var n = st.total ? st.done + "/" + st.total : "---";
        return '<a href="' + sectionHref(m, s) + '"><span class="t' + (S.read[m + "-" + s] ? " read" : "") + '">' + roman(s) + ". " + esc(sec.title) + '</span><span class="n' + (st.total && st.done === st.total ? " ok" : "") + '">' + n + "</span></a>";
      }).join("") + "</div>";
  }

  /* ---------- Çerçeve: üst bar, menü, altbilgi ---------- */
  function topbar(crumbs) {
    var c = crumbs && crumbs.length ? '<nav class="crumbs" aria-label="Konum">' + crumbs.map(function (x, i) {
      return (i ? "<i>›</i>" : "") + (x[1] ? '<a href="' + x[1] + '">' + esc(x[0]) + "</a>" : "<span>" + esc(x[0]) + "</span>");
    }).join("") + "</nav>" : "";
    return '<header class="topbar"><div class="topbar-in gutter">' +
      '<a class="logo" href="' + pageHref("home") + '">' + LOGO + "<span>SCA·AI</span></a>" + c +
      '<button class="menu-btn" type="button" aria-haspopup="dialog">Menü <svg viewBox="0 0 26 18" fill="none" stroke="currentColor" stroke-width="2"><path d="M0 1h26M0 9h26M0 17h26"/></svg></button>' +
      "</div></header>";
  }
  function menuLayer() {
    return '<div class="menu-layer" role="dialog" aria-modal="true" aria-label="Menü" hidden>' +
      '<div class="topbar-in gutter"><a class="logo" href="' + pageHref("home") + '">' + LOGO + '<span>SCA·AI</span></a><button class="menu-btn close" type="button">Kapat <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 2l16 16M18 2 2 18"/></svg></button></div>' +
      '<div class="menu-grid gutter"><div><h4>Kurs</h4><ol><li><a href="' + pageHref("home") + '"><b>☰</b>Kurs genel bakışı</a></li>' +
      C.modules.map(function (mod) { return '<li><a href="' + chapterHref(mod.id) + '"><b>' + mod.id + "</b>" + esc(mod.short) + "</a></li>"; }).join("") +
      '</ol></div><div><h4>Kaynaklar</h4><ul><li><a href="' + pageHref("glossary") + '">Terimler Sözlüğü</a></li><li><a href="' + pageHref("case") + '">Bitirme Projesi</a></li><li><a href="' + pageHref("checklist") + '">Liderin Kontrol Listesi</a></li></ul></div></div></div>';
  }
  function footer() {
    return '<footer><div class="footer gutter"><nav><a href="' + pageHref("home") + '">Kurs genel bakışı</a><a href="' + pageHref("glossary") + '">Sözlük</a><a href="' + pageHref("case") + '">Bitirme Projesi</a><a href="' + pageHref("checklist") + '">Kontrol Listesi</a></nav></div>' +
      '<div class="footer-low gutter"><svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="9" cy="10" r="5" fill="#4844a3"/><circle cx="25" cy="10" r="5" fill="#9a97d8"/><circle cx="17" cy="25" r="6.5" fill="#4844a3"/><path d="M11 13l4.5 8M23 13l-4.5 8M14 10h6" stroke="#4844a3" stroke-width="2" stroke-linecap="round"/></svg><b>SCA·AI</b><span>Tedarik zinciri liderleri için ücretsiz yapay zeka kursu</span></div></footer>';
  }
  function wireChrome(root) {
    var layer = $(".menu-layer", root);
    root.querySelectorAll(".menu-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var open = layer.hidden;
        layer.hidden = !open;
        document.body.style.overflow = open ? "hidden" : "";
        if (open) $(".close", layer).focus();
      });
    });
    layer.addEventListener("click", function (e) { if (e.target.closest("a")) { layer.hidden = true; document.body.style.overflow = ""; } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !layer.hidden) { layer.hidden = true; document.body.style.overflow = ""; } });
  }

  function mount(hue, title, crumbs, bodyHtml, after) {
    document.documentElement.style.setProperty("--hue", hue);
    document.title = title;
    var main = $("#app");
    main.innerHTML = '<a class="skip" href="#icerik">İçeriğe geç</a>' + topbar(crumbs) + '<main id="icerik">' + bodyHtml + "</main>" + footer() + menuLayer();
    wireChrome(main);
    if (after) after(main);
    window.scrollTo(0, 0);
  }

  /* ---------- Genel bakış ---------- */
  function renderHome() {
    var o = overall();
    var cards = C.modules.map(function (mod) {
      return '<article class="card"><a class="card-art" href="' + chapterHref(mod.id) + '" style="--c:' + ART.color(mod.id) + '" aria-label="Modül ' + mod.id + '">' + ART.svg(mod.id) + "</a>" +
        '<div class="card-body"><div class="kick"><span>Modül ' + mod.id + "</span>" + (moduleDone(mod.id) ? '<span class="done">Tamamlandı ✓</span>' : "") + "</div>" +
        '<h3><a href="' + chapterHref(mod.id) + '">' + esc(mod.short) + "</a></h3>" + secRows(mod.id) + "</div></article>";
    }).join("");
    var icon = function (d) { return '<span class="ic"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg></span>"; };
    var html =
      '<section class="welcome gutter"><h1>Hoş geldin!</h1>' +
      "<p>Tedarik zinciri liderleri için ücretsiz yapay zeka kursu. Kayıt gerekmez; ilerlemen bu tarayıcıda saklanır.</p>" +
      '<div class="acts"><a class="btn line" href="' + pageHref("glossary") + '">Sözlüğe göz at</a><a class="btn" href="' + resume() + '">' + (o.done ? "Devam et" : "Kursa başla") + "</a></div>" +
      (o.done ? '<div class="prog">İlerlemen: %' + o.pct + " · " + o.done + "/" + o.all + ' bölüm<div class="pbar"><span style="width:' + o.pct + '%"></span></div></div>' : "") +
      "</section>" +
      '<section class="grid-wrap gutter" id="moduller" aria-label="Modüller"><div class="cards">' + cards + "</div>" +
      '<div class="extras">' +
      '<a class="extra" href="' + pageHref("glossary") + '">' + icon('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6M9 12h4"/>') + "<div><b>Terimler Sözlüğü</b><span>Kursun tüm kavramları, aranabilir</span></div></a>" +
      '<a class="extra" href="' + pageHref("case") + '">' + icon('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>') + "<div><b>Bitirme Projesi</b><span>Anadolu Hızlı Tüketim A.Ş. vakası</span></div></a>" +
      '<a class="extra" href="' + pageHref("checklist") + '">' + icon('<path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>') + "<div><b>Liderin Kontrol Listesi</b><span>Projeye başlamadan önce 10 soru</span></div></a>" +
      "</div></section>";
    mount(PAGE_HUE.home, "SCA·AI — Tedarik Zinciri için Yapay Zeka", [["Kurs genel bakışı", null]], html);
  }

  /* ---------- Modül sayfası ---------- */
  function renderChapter(m) {
    var mod = C.modules[m - 1];
    var html =
      '<section class="ch-hero gutter"><div class="kick">Modül ' + m + "/" + C.modules.length + "</div><h1>" + esc(mod.title) + '</h1><div class="art">' + ART.svg(m) + "</div></section>" +
      '<section class="ch-body gutter"><div class="col"><p class="desc">' + esc(mod.desc) + "</p>" +
      "<h2>Modül " + m + "'de şu bölümleri işleyeceğiz. Başlamak için tıkla:</h2>" + secRows(m) +
      '<p class="note">Takıldığın bir kavram olursa <a href="' + pageHref("glossary") + '">Terimler Sözlüğü</a>ne göz at.</p></div></section>';
    mount(ART.color(m), mod.short + " · SCA·AI", [["Kurs genel bakışı", pageHref("home")], [mod.short, null]], html);
  }

  /* ---------- Bölüm sayfası ---------- */
  function renderSection(m, s) {
    var mod = C.modules[m - 1], sec = mod.sections[s - 1];
    var nextHref, nextLabel, nextKick;
    if (s < mod.sections.length) { nextHref = sectionHref(m, s + 1); nextLabel = roman(s + 1) + ". " + mod.sections[s].title; nextKick = "Sonraki bölüm"; }
    else if (m < C.modules.length) { nextHref = chapterHref(m + 1); nextLabel = "Modül " + (m + 1) + ": " + C.modules[m].short; nextKick = "Sonraki modül"; }
    else { nextHref = pageHref("case"); nextLabel = "Bitirme Projesi: Kendi stratejini test et"; nextKick = "Kursun sonu"; }
    var prev = s > 1 ? '<a class="prev" href="' + sectionHref(m, s - 1) + '">← ' + roman(s - 1) + ". " + esc(mod.sections[s - 2].title) + "</a>"
      : '<a class="prev" href="' + chapterHref(m) + '">← Modül ' + m + " genel bakışı</a>";
    var html =
      '<div class="sec-hero">' + ART.svg(m) + "</div>" +
      '<section class="paper gutter"><div class="col">' +
      '<h2 class="sec-title"><span class="num">' + roman(s) + ".</span>" + esc(sec.title) + "</h2>" +
      '<div class="article" id="article">' + sec.html + '</div><div id="exercises"></div><div id="done-slot"></div></div></section>' +
      '<nav class="next-band gutter" aria-label="Sonraki"><div class="col"><div class="lbl">' + nextKick + '</div><a class="row" href="' + nextHref + '"><span class="t">' + esc(nextLabel) + "</span>" + ARROW + "</a>" + prev + "</div></nav>";
    mount(ART.color(m), sec.title + " · SCA·AI", [["Kurs genel bakışı", pageHref("home")], [mod.short, chapterHref(m)], [sec.title, null]], html, function (root) {
      mountWidgets($("#article", root));
      var exs = exercisesOf(m, s), host = $("#exercises", root);
      var firstNo = 1; for (var i = 1; i < s; i++) firstNo += exercisesOf(m, i).length;
      exs.forEach(function (qi, k) { host.append(buildExercise(m, qi, firstNo + k, function () { updateDone(m, s); })); });
      var markRead = function () { if (!S.read[m + "-" + s]) { S.read[m + "-" + s] = true; save(); updateDone(m, s); } };
      $(".next-band a.row", root).addEventListener("click", markRead);
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { markRead(); io.disconnect(); } }, { threshold: 0.3 });
        io.observe($(".next-band", root));
      }
      updateDone(m, s);
    });
  }
  function updateDone(m, s) {
    var slot = $("#done-slot"); if (!slot) return;
    var mod = C.modules[m - 1];
    if (s === mod.sections.length && moduleDone(m)) {
      slot.innerHTML = '<div class="done-msg"><h4>Modül ' + m + " tamamlandı!</h4><p>Tüm bölümleri okudun ve alıştırmaları doğru yanıtladın. Genel ilerlemen: %" + overall().pct + ".</p></div>";
    } else slot.innerHTML = "";
  }

  function buildOpenExercise(m, qi, no, onChange) {
    var q = C.modules[m - 1].quiz[qi];
    S.open[m] = S.open[m] || {};
    var cur = S.open[m][qi] || { text: "", done: false };
    var box = el('<section class="exercise" aria-label="Alıştırma ' + no + '"><div class="ex-head"><span class="lbl">Alıştırma ' + no + ' · Uygulama</span><span class="st"></span></div>' +
      '<div class="ex-body"><div class="qtext">' + esc(q.q) + "</div>" + (q.hint ? '<p style="color:var(--muted);font-size:15px;margin:-8px 0 16px">' + esc(q.hint) + "</p>" : "") +
      '<textarea id="open-' + m + "-" + qi + '" placeholder="Yanıtını buraya yaz (en az birkaç cümle)…"></textarea>' +
      '<div class="ex-actions"><button class="btn small submit" type="button">Yanıtımı kaydet ve uzman yanıtını göster</button></div><div class="fb" role="status"></div></div></section>');
    var ta = $("textarea", box), btn = $(".submit", box), fb = $(".fb", box), st = $(".st", box);
    ta.value = cur.text || "";
    function paint() {
      var ok = (ta.value || "").trim().length >= 20;
      btn.disabled = !ok && !cur.done;
      st.className = "st" + (cur.done ? " ok" : ""); st.textContent = cur.done ? "Tamamlandı ✓" : "Yanıtlanmadı";
      if (cur.done) { fb.className = "feedback ok"; fb.innerHTML = "<strong>Uzman yanıtı:</strong> " + q.model + '<p style="margin:12px 0 0;color:var(--muted);font-size:14px">Kendi yanıtını bununla karşılaştır. Tek doğru yok; önemli olan gerekçenin ve ölçülebilirliğin aynı düzeyde olması.</p>'; }
      else { fb.className = "fb"; fb.innerHTML = ""; }
    }
    ta.addEventListener("input", function () { cur.text = ta.value; S.open[m][qi] = cur; save(); paint(); });
    btn.addEventListener("click", function () { if ((ta.value || "").trim().length < 20) return; cur.text = ta.value; cur.done = true; S.open[m][qi] = cur; save(); paint(); onChange(); });
    paint();
    return box;
  }

  function buildExercise(m, qi, no, onChange) {
    var q = C.modules[m - 1].quiz[qi];
    if (q.type === "open") return buildOpenExercise(m, qi, no, onChange);
    S.quiz[m] = S.quiz[m] || {};
    var box = el('<section class="exercise" aria-label="Alıştırma ' + no + '"><div class="ex-head"><span class="lbl">Alıştırma ' + no + '</span><span class="st"></span></div>' +
      '<div class="ex-body"><div class="qtext">' + esc(q.q) + '</div><div class="opts" role="radiogroup"></div>' +
      '<div class="ex-actions"><button class="btn small submit" type="button" disabled>Yanıtı gönder</button></div><div class="fb" role="status"></div></div></section>');
    var opts = $(".opts", box), submit = $(".submit", box), fb = $(".fb", box), st = $(".st", box), actions = $(".ex-actions", box);
    var picked = null;
    q.options.forEach(function (o, oi) {
      var b = el('<button class="opt" type="button" role="radio" aria-checked="false"><span class="dot"></span><span>' + esc(o) + "</span></button>");
      b.addEventListener("click", function () { picked = oi; paint(); });
      opts.append(b);
    });
    submit.addEventListener("click", function () {
      if (picked === null) return;
      S.quiz[m][qi] = picked; save(); paint(); onChange();
    });
    function paint() {
      var ans = S.quiz[m][qi], answered = ans !== undefined;
      opts.querySelectorAll(".opt").forEach(function (b, i) {
        b.className = "opt"; b.disabled = answered; b.setAttribute("aria-checked", String(i === (answered ? ans : picked)));
        var dot = $(".dot", b); dot.textContent = "";
        if (answered) {
          if (i === ans && ans === q.answer) { b.classList.add("correct"); dot.textContent = "✓"; }
          else if (i === ans) { b.classList.add("wrong"); dot.textContent = "✕"; }
        } else if (i === picked) b.classList.add("sel");
      });
      actions.hidden = answered;
      submit.disabled = picked === null;
      if (!answered) { fb.className = "fb"; fb.innerHTML = ""; st.className = "st"; st.textContent = "Yanıtlanmadı"; return; }
      var ok = ans === q.answer;
      st.className = "st" + (ok ? " ok" : ""); st.textContent = ok ? "Doğru ✓" : "Yeniden dene";
      fb.className = "feedback " + (ok ? "ok" : "bad");
      fb.innerHTML = ok ? "<strong>Doğru!</strong> " + esc(q.explain)
        : '<strong>Bu yanıt doğru değil.</strong> Bölümdeki ilgili kısmı yeniden okuyup tekrar dene. <button class="linkbtn" type="button">Tekrar dene</button>';
      var r = $(".linkbtn", fb);
      if (r) r.addEventListener("click", function () { delete S.quiz[m][qi]; save(); picked = null; paint(); onChange(); });
    }
    paint();
    return box;
  }

  /* ---------- Etkileşimli bileşenler ---------- */
  function mountWidgets(root) { root.querySelectorAll('[data-widget="scorer"]').forEach(mountScorer); }
  function mountScorer(host) {
    var dims = { value: [["fin", "Finansal Etki"], ["ops", "Operasyonel Etki"], ["str", "Stratejik Uyum"]], cx: [["tek", "Teknik Zorluk"], ["veri", "Veri Hazırlığı"], ["uyg", "Uygulama Çabası"]] };
    function rows(list) {
      return list.map(function (d) {
        return '<div class="range-row"><label for="r-' + d[0] + '">' + d[1] + ' <output id="o-' + d[0] + '">3</output></label><input type="range" id="r-' + d[0] + '" min="1" max="5" step="1" value="3"></div>';
      }).join("");
    }
    host.className = "scorer";
    host.innerHTML = "<h4>Proje Puanlama Aracı</h4><p style=\"margin:0;color:var(--muted);font-size:15px\">Bir aday projeyi 1 (en düşük) ile 5 (en yüksek) arasında puanla.</p>" +
      '<div class="score-grid"><div><fieldset><legend>Değer</legend>' + rows(dims.value) + '</fieldset><fieldset style="margin-top:10px"><legend>Karmaşıklık</legend>' + rows(dims.cx) + "</fieldset></div>" +
      '<div><div class="matrix"><div class="axis-y">Değer →</div><div class="q q-hk"><b>Hızlı Kazanımlar</b></div><div class="q q-sp"><b>Stratejik Öncelikler</b></div><div class="q q-ik"><b>İvme Kazandırıcılar</b></div><div class="q q-si"><b>Soru İşaretleri</b></div><div class="matrix-plot"><span class="pin"></span></div><div class="axis-x">Karmaşıklık →</div></div>' +
      '<div class="score-result" role="status"></div></div></div>';
    var pin = $(".pin", host), result = $(".score-result", host);
    var verdict = { hk: ["Hızlı Kazanım", "Önce bununla başlayın: yüksek değer, düşük karmaşıklık."], sp: ["Stratejik Öncelik", "Değerli ama zor: fazlara bölün ve planlayın."], ik: ["İvme Kazandırıcı", "Kolay ama sınırlı değer: ekibe özgüven kazandırmak için iyi."], si: ["Soru İşareti", "Düşük değer, yüksek karmaşıklık: önceliğini düşürün veya iptal edin."] };
    function avg(list) { return list.reduce(function (a, d) { return a + Number($("#r-" + d[0], host).value); }, 0) / list.length; }
    function update() {
      dims.value.concat(dims.cx).forEach(function (d) { $("#o-" + d[0], host).textContent = $("#r-" + d[0], host).value; });
      var v = avg(dims.value), c = avg(dims.cx);
      pin.style.left = ((c - 1) / 4 * 100) + "%"; pin.style.top = ((5 - v) / 4 * 100) + "%";
      var key = v >= 3 ? (c < 3 ? "hk" : "sp") : (c < 3 ? "ik" : "si");
      result.innerHTML = "Değer: <b>" + v.toFixed(1) + "</b> · Karmaşıklık: <b>" + c.toFixed(1) + '</b><br><b style="color:var(--purple)">→ ' + verdict[key][0] + "</b> — " + verdict[key][1];
    }
    host.querySelectorAll("input[type=range]").forEach(function (r) { r.addEventListener("input", update); });
    update();
  }

  /* ---------- Sözlük ---------- */
  function renderGlossary() {
    var html = '<section class="page-hero gutter"><div class="kick">Kaynak</div><h1>Terimler Sözlüğü</h1><p>Kursta geçen kavramları tereddüt ettiğin anda açıp bak. Her terim, anlatıldığı modüle bağlanır.</p></section>' +
      '<section class="paper gutter"><div class="col"><input id="q" class="search" type="search" placeholder="Terim ara… (ör. RAG, halüsinasyon, OTIF)" aria-label="Sözlükte ara" autocomplete="off">' +
      '<div class="letters" id="letters" aria-label="Harfe atla"></div><p class="count" id="count"></p><div class="article" id="terms"></div></div></section>';
    mount(PAGE_HUE.glossary, "Terimler Sözlüğü · SCA·AI", [["Kurs genel bakışı", pageHref("home")], ["Terimler Sözlüğü", null]], html, function (root) {
      var list = $("#terms", root), input = $("#q", root), letters = $("#letters", root);
      var items = C.glossary.slice().sort(function (a, b) { return a.term.localeCompare(b.term, "tr"); });
      var seen = {};
      items.forEach(function (it) {
        var L0 = it.term.charAt(0).toLocaleUpperCase("tr");
        it.id = "t-" + it.term.toLocaleLowerCase("tr").replace(/[^a-z0-9çğıöşü]+/g, "-");
        if (!seen[L0]) { seen[L0] = 1; var a = el('<a href="#">' + L0 + "</a>"); a.addEventListener("click", function (e) { e.preventDefault(); var t = document.getElementById(it.id); if (t) t.scrollIntoView({ behavior: "smooth" }); }); letters.append(a); }
      });
      function draw(qs) {
        var q = (qs || "").trim().toLocaleLowerCase("tr");
        var re = q ? new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi") : null;
        var hl = function (s) { return re ? esc(s).replace(re, "<mark>$1</mark>") : esc(s); };
        var shown = items.filter(function (it) { return !q || (it.term + " " + it.en + " " + it.def).toLocaleLowerCase("tr").indexOf(q) !== -1; });
        list.innerHTML = shown.length ? shown.map(function (it) {
          var mod = C.modules[it.m - 1];
          return '<article class="term" id="' + it.id + '"><h3>' + hl(it.term) + ' <span class="en">(' + hl(it.en) + ")</span></h3><p>" + hl(it.def) + "</p>" +
            (mod ? '<a class="tag" href="' + chapterHref(it.m) + '">Modül ' + it.m + ": " + esc(mod.short) + " →</a>" : "") + "</article>";
        }).join("") : '<p style="padding:24px 0">"' + esc(qs) + '" için sonuç bulunamadı.</p>';
        $("#count", root).textContent = shown.length + " terim";
      }
      input.addEventListener("input", function () { draw(input.value); });
      draw("");
    });
  }

  /* ---------- Bitirme projesi ---------- */
  var TASKS = [
    ["Bu vakadaki en kritik 2 iş ihtiyacını ve \"çözülmezse maliyetini\" yazın.", "İhtiyaç 1: … / Çözülmezse maliyeti: …", "Modül 5'teki ilk adımı hatırla: yuvarlak ifadeler yasak. Hat bekleme saatlerini ve imha oranını ciroya, maliyete ve müşteri puanına bağlayan somut cümleler kur.", [5, 1]],
    ["Her iki ihtiyaç için birer SMART hedef oluşturun.", "Hedef 1: … / Hedef 2: …", "Belirli, Ölçülebilir, Ulaşılabilir, Sonuç Odaklı, Zaman Sınırlı. Yönetimin 1 yıllık beklentisini zaman sınırı olarak kullan; mevcut değerden (35 saat, %12) hedef değere bir sayı koy.", [5, 1]],
    ["Pazartesi günleri harcanan 6 saatlik Excel mesaisini çözmek için hangi madencilik tekniğini kullanacağınızı ve bunu matriste hangi kadrana (Hızlı Kazanım mı, Stratejik Öncelik mi?) koyacağınızı gerekçesiyle açıklayın.", "Teknik: … / Kadran: … / Gerekçe: …", "Bu iş kurumsal sistemlerin dışında, masaüstünde ve Excel'de gerçekleşiyor (Modül 2). Ardından Modül 5'teki puanlama ölçütlerini bu işe uygula.", [2, 1]],
    ["Depolardaki %12'lik ürün imha (fire) oranının Kapsam 1, 2 ve 3 emisyonlarından hangisine girdiğini belirleyin.", "Kapsam: … / Gerekçe: …", "Modül 4'teki tanımlara dön: Kendi araç ve kazanlarından mı çıkıyor, satın alınan enerjiden mi, yoksa ürünün değer zinciri boyunca ömrünün sonuna kadar olan halkadan mı?", [4, 1]]
  ];
  function renderCase() {
    var html = '<section class="page-hero gutter"><div class="kick">Bitirme Projesi</div><h1>Kendi Stratejini Test Et</h1><p>Yedi modülde öğrendiklerini gerçekçi bir şirket senaryosu üzerinde uygula. Cevapların yalnızca bu tarayıcıda kaydedilir.</p></section>' +
      '<section class="paper gutter"><div class="col"><div class="article">' +
      '<h2 class="sec-title" style="font-size:clamp(28px,3.4vw,38px)">Vaka: Anadolu Hızlı Tüketim A.Ş.</h2>' +
      "<p>Şirketin Türkiye genelinde 4 fabrikası ve 12 bölge deposu bulunmaktadır. Son 1 yılda hammadde tedarik gecikmeleri nedeniyle üretim hatları ayda ortalama 35 saat boş beklemekte, öte yandan bazı bölge depolarında son kullanma tarihi yaklaşan ürünlerin imha oranı %12'ye çıkmaktadır.</p>" +
      "<p>Satış ve planlama ekipleri her hafta Pazartesi günleri 6 saat boyunca farklı Excel dosyalarını birleştirerek haftalık sevkiyat planı çıkarmaya çalışmaktadır. Şirket yönetimi bu sorunu çözmek için 1 yıl içinde somut sonuç görmek istemektedir.</p>" +
      '<div class="case-stats"><div><strong>4 + 12</strong>fabrika + bölge deposu</div><div><strong>35 sa</strong>aylık hat bekleme süresi</div><div><strong>%12</strong>SKT kaynaklı imha oranı</div><div><strong>6 sa</strong>haftalık Excel mesaisi</div></div>' +
      '<h3>Görevler</h3></div>' +
      TASKS.map(function (t, i) {
        return '<div class="task"><h4><span class="n">' + (i + 1) + "</span>" + esc(t[0]) + '</h4><textarea id="note-' + (i + 1) + '" data-note="t' + (i + 1) + '" placeholder="' + esc(t[1]) + '"></textarea><div class="saved"></div>' +
          "<details><summary>İpucu</summary><div>" + esc(t[2]) + ' <a href="' + sectionHref(t[3][0], t[3][1]) + '">Modül ' + t[3][0] + "'e git →</a></div></details></div>";
      }).join("") +
      '<div class="toolbar no-print">' + (SPA ? "" : '<button class="btn line small" id="print-case" type="button" style="color:var(--purple)">Cevaplarımı yazdır / PDF</button>') +
      '<a class="btn small" href="' + pageHref("checklist") + '">Kontrol listesine geç</a></div></div></section>';
    mount(PAGE_HUE["case"], "Bitirme Projesi · SCA·AI", [["Kurs genel bakışı", pageHref("home")], ["Bitirme Projesi", null]], html, function (root) {
      root.querySelectorAll("textarea[data-note]").forEach(function (ta) {
        var k = ta.getAttribute("data-note"), msg = ta.parentNode.querySelector(".saved"), t;
        ta.value = S.caseNotes[k] || "";
        ta.addEventListener("input", function () { S.caseNotes[k] = ta.value; save(); clearTimeout(t); msg.textContent = "✓ Bu tarayıcıda kaydedildi"; t = setTimeout(function () { msg.textContent = ""; }, 1800); });
      });
      var p = $("#print-case", root); if (p) p.addEventListener("click", function () { window.print(); });
    });
  }

  /* ---------- Kontrol listesi ---------- */
  function renderChecklist() {
    var html = '<section class="page-hero gutter"><div class="kick">Ücretsiz kaynak · Eğitim özeti</div><h1>Liderin Kontrol Listesi</h1><p>Bir yapay zeka projesine onay vermeden önce bu 10 soruyu ekibinle birlikte yanıtla. İşaretlediklerin bu tarayıcıda saklanır.</p></section>' +
      '<section class="paper gutter"><div class="col"><div class="cl-prog no-print"><span id="chk-txt"></span><div class="pbar"><span id="chk-bar" style="width:0"></span></div></div>' +
      '<div class="toolbar no-print">' + (SPA ? "" : '<button class="btn small" id="print" type="button">PDF olarak indir / yazdır</button>') + '<button class="linkbtn" id="reset" type="button">Listeyi sıfırla</button></div>' +
      '<ol class="checklist" id="checklist"></ol></div></section>';
    mount(PAGE_HUE.checklist, "Liderin Kontrol Listesi · SCA·AI", [["Kurs genel bakışı", pageHref("home")], ["Kontrol Listesi", null]], html, function (root) {
      var ul = $("#checklist", root);
      C.checklist.forEach(function (c, i) {
        var mod = C.modules[c.m - 1];
        var li = el('<li><label><input type="checkbox" id="chk-' + i + '"' + (S.checks[i] ? " checked" : "") + '><span class="txt">' + esc(c.t) +
          (mod ? '<a class="mod no-print" href="' + chapterHref(c.m) + '">Modül ' + c.m + " · " + esc(mod.short) + "</a>" : "") + "</span></label></li>");
        $("input", li).addEventListener("change", function (e) { S.checks[i] = e.target.checked; save(); count(); });
        ul.append(li);
      });
      function count() {
        var n = C.checklist.filter(function (_, i) { return S.checks[i]; }).length;
        $("#chk-bar", root).style.width = (n / C.checklist.length * 100) + "%";
        $("#chk-txt", root).textContent = n + " / " + C.checklist.length + " madde tamam";
      }
      count();
      var p = $("#print", root); if (p) p.addEventListener("click", function () { window.print(); });
      $("#reset", root).addEventListener("click", function () { S.checks = {}; save(); ul.querySelectorAll("input").forEach(function (x) { x.checked = false; }); count(); });
    });
  }

  /* ---------- Yönlendirme ---------- */
  function clampM(m) { return m >= 1 && m <= C.modules.length ? m : 1; }
  function route() {
    if (SPA) {
      var h = location.hash.replace(/^#/, "");
      var mm = /^m(\d+)(?:-s(\d+))?$/.exec(h);
      if (mm) {
        var m = clampM(+mm[1]);
        if (mm[2]) { var s = +mm[2]; return s >= 1 && s <= C.modules[m - 1].sections.length ? renderSection(m, s) : renderChapter(m); }
        return renderChapter(m);
      }
      return ({ sozluk: renderGlossary, vaka: renderCase, kontrol: renderChecklist }[h] || renderHome)();
    }
    var page = document.body.getAttribute("data-page");
    if (page === "course") {
      var qs = new URLSearchParams(location.search), M = clampM(parseInt(qs.get("m"), 10) || 1), Sx = parseInt(qs.get("s"), 10);
      return Sx >= 1 && Sx <= C.modules[M - 1].sections.length ? renderSection(M, Sx) : renderChapter(M);
    }
    ({ glossary: renderGlossary, "case": renderCase, checklist: renderChecklist }[page] || renderHome)();
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (SPA) window.addEventListener("hashchange", route);
    route();
  });
})();
