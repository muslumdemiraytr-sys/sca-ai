#!/usr/bin/env node
/* İçerik doğrulayıcı.
   Kullanım: node tools/check.js            → tüm modüller
             node tools/check.js 3          → yalnızca Modül 3
   Şemayı, alıştırma cevaplarını, bölüm eşleşmelerini ve HTML dengesini kontrol eder. */
const vm = require("vm"), fs = require("fs"), path = require("path");
const JS = path.join(__dirname, "..", "assets", "js");
const only = process.argv[2] ? Number(process.argv[2]) : null;
const w = {}; const ctx = vm.createContext({ window: w });
const errs = [], warn = [];
function run(f) {
  try { vm.runInContext(fs.readFileSync(path.join(JS, f), "utf8"), ctx, { filename: f }); }
  catch (e) { errs.push(f + ": sözdizimi hatası: " + e.message); }
}
run("content.js");
for (let i = 1; i <= 7; i++) run("modules/m" + i + ".js");
const C = w.COURSE;
if (!C) { console.error("window.COURSE yok"); process.exit(1); }
const VOID = new Set(["br", "hr", "img", "input", "meta", "link", "source", "col", "wbr", "circle", "rect", "path", "line", "polyline", "polygon", "ellipse", "stop", "use"]);
function balance(html, where) {
  const stack = [], re = /<\/?([a-zA-Z][a-zA-Z0-9-]*)[^>]*?(\/?)>/g; let m;
  while ((m = re.exec(html))) {
    const tag = m[1].toLowerCase(), closing = m[0][1] === "/", self = m[2] === "/";
    if (VOID.has(tag) || self) continue;
    if (!closing) stack.push(tag);
    else if (stack.pop() !== tag) { errs.push(where + ": HTML etiketi dengesiz (</" + tag + ">)"); return; }
  }
  if (stack.length) errs.push(where + ": kapanmamış etiket(ler): " + stack.join(", "));
}
const words = (h) => h.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
let totalWords = 0;
C.modules.forEach((mod, i) => {
  const id = i + 1; if (only && id !== only) return;
  const W = "M" + id;
  if (!mod) { errs.push(W + ": tanımsız"); return; }
  ["title", "short", "desc"].forEach((k) => { if (!mod[k]) errs.push(W + ": '" + k + "' eksik"); });
  const n = (mod.sections || []).length;
  if (n < 1) errs.push(W + ": bölüm yok");
  let mw = 0;
  (mod.sections || []).forEach((s, j) => {
    if (!s.title || !s.html) errs.push(W + "-" + (j + 1) + ": title/html eksik");
    else { balance(s.html, W + "-" + (j + 1)); const c = words(s.html); mw += c; if (c < 250) warn.push(W + "-" + (j + 1) + ": kısa bölüm (" + c + " kelime)"); }
    if (/\$\{/.test(s.html || "")) errs.push(W + "-" + (j + 1) + ": '${' içeriyor");
  });
  totalWords += mw;
  const perSec = {};
  (mod.quiz || []).forEach((q, k) => {
    const Q = W + " soru " + (k + 1);
    if (!q.q) errs.push(Q + ": metin yok");
    if (q.s !== undefined && (q.s < 1 || q.s > n)) errs.push(Q + ": s=" + q.s + " geçersiz (1.." + n + ")");
    perSec[q.s || 0] = (perSec[q.s || 0] || 0) + 1;
    if (q.type === "open") { if (!q.model) errs.push(Q + ": açık uçlu soruda 'model' yok"); else balance(q.model, Q + " model"); }
    else {
      if (!Array.isArray(q.options) || q.options.length < 3) errs.push(Q + ": en az 3 seçenek olmalı");
      else if (!(q.answer >= 0 && q.answer < q.options.length)) errs.push(Q + ": answer indeksi geçersiz");
      if (!q.explain) errs.push(Q + ": explain yok");
    }
  });
  (mod.terms || []).forEach((t) => { if (!t.term || !t.def) errs.push(W + ": eksik terim"); });
  const pos = [0, 0, 0, 0, 0]; (mod.quiz || []).forEach((q) => { if (q.type !== "open") pos[q.answer] = (pos[q.answer] || 0) + 1; });
  console.log(W + ": " + n + " bölüm, " + mw + " kelime, " + (mod.quiz || []).length + " alıştırma (" + (mod.quiz || []).filter((q) => q.type === "open").length + " açık uçlu), " + (mod.terms || []).length + " terim; doğru şık dağılımı A-D: " + pos.slice(0, 4).join("/"));
});
const allTerms = {}; C.modules.forEach((m) => (m && m.terms || []).forEach((t) => { const k = t.term.toLocaleLowerCase("tr"); if (allTerms[k]) warn.push("yinelenen terim: " + t.term); allTerms[k] = 1; }));
if (!only) console.log("Toplam: " + totalWords + " kelime, " + Object.keys(allTerms).length + " terim");
warn.forEach((x) => console.log("uyarı: " + x));
if (errs.length) { errs.forEach((x) => console.log("HATA: " + x)); process.exit(1); }
console.log("OK");
