const { chromium } = require('playwright');
const vm = require('vm'), fs = require('fs');
(async () => {
  const w = {}; const ctx = vm.createContext({ window: w }); ['content.js', ...[1,2,3,4,5,6,7].map(i => 'modules/m' + i + '.js')].forEach(f => vm.runInContext(fs.readFileSync(require('path').join(__dirname, '..', 'assets', 'js', f), 'utf8'), ctx));
  const C = w.COURSE, B = process.env.BASE || 'http://localhost:8765/', errs = [];
  const urls = ['index.html', 'sozluk.html', 'vaka.html', 'kontrol-listesi.html'];
  C.modules.forEach(m => { urls.push('kurs.html?m=' + m.id); m.sections.forEach((_, i) => urls.push(`kurs.html?m=${m.id}&s=${i + 1}`)); });
  const b = await chromium.launch();
  for (const vp of [[1280, 900], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: vp[0], height: vp[1] } });
    p.on('pageerror', e => errs.push(p.url() + ' ' + e.message));
    for (const u of urls) {
      await p.goto(B + u); await p.waitForTimeout(150);
      if (!(await p.$('#app main'))) errs.push(u + ' boş');
      const sw = await p.evaluate(() => document.documentElement.scrollWidth);
      if (sw > vp[0]) errs.push(`${u} @${vp[0]} taşma ${sw}`);
    }
    await p.close();
  }
  const p = await b.newPage();
  await p.goto(B + 'kurs.html?m=1&s=1'); await p.waitForTimeout(200);
  if ((await p.$$('.exercise')).length) {
    await p.click('.exercise .opt >> nth=0'); await p.click('.exercise .submit');
    if (!(await p.$('.exercise .feedback'))) errs.push('geri bildirim yok');
  } else errs.push('1.1 alıştırma yok');
  console.log(urls.length + ' sayfa x 2 genişlik: ' + (errs.length ? errs.join('\n') : 'hata yok'));
  await b.close();
})();
