// Gate: node site-src/tools/check-partb.js /tmp/out/index.html  (needs playwright from /opt/npm-tools)
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const path = require('path');
(async () => {
  const file = process.argv[2] || '/tmp/out/index.html';
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 360, height: 800 } });
  const errs = []; pg.on('pageerror', e => { if (!/\/sim\/:\d/.test(e.stack || '')) errs.push('pageerror ' + e.message); }); /* errors from the file:// directory listing of the sim iframe are an environment artifact */ pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_|net::/.test(m.text())) errs.push('console ' + m.text()); });
  await pg.route(/^https?:/, r => r.abort());
  await pg.goto('file://' + path.resolve(file)); await pg.waitForTimeout(500);
  await pg.click('#tab-partb'); await pg.waitForTimeout(200);
  const bad = [];
  const check = async (name) => {
    const r = await pg.evaluate(() => { const v = document.getElementById('view-partb'); const t = v.innerText; return { dir: getComputedStyle(v).direction, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, und: /undefined|\[object Object\]|NaN/.test(t), len: t.length, xs: v.querySelectorAll('details.xs').length }; });
    if (r.dir !== 'rtl' || r.und || r.len < 20) bad.push(name + ' ' + JSON.stringify(r));
    if (r.sw > r.cw + 1) bad.push(name + ' overflow ' + r.sw + '>' + r.cw);
    return r;
  };
  const home = await check('home');
  const titles = await pg.$$eval('#view-partb [data-pb="quiz"] b', e => e.map(x => x.textContent));
  const dupTitles = titles.filter((t, i) => titles.indexOf(t) !== i);
  console.log('quiz groups', titles.length, 'dupTitles', JSON.stringify(dupTitles));
  // info screens
  for (const sel of ['abcde', 'xabc']) {
    const btn = await pg.$('#view-partb [data-pb="' + sel + '"]'); if (!btn) { bad.push('missing button ' + sel); continue; }
    await btn.click(); await pg.waitForTimeout(100); const r = await check(sel);
    if (sel === 'abcde' && r.xs !== 5) bad.push('abcde details.xs=' + r.xs + ' expected 5');
    await pg.click('#view-partb [data-pb="home"]'); await pg.waitForTimeout(50);
  }
  // every quiz to the end
  const n = titles.length;
  for (let i = 0; i < n; i++) {
    const btns = await pg.$$('#view-partb [data-pb="quiz"]'); await btns[i].click(); await pg.waitForTimeout(50);
    let guard = 0;
    while (guard++ < 80) {
      const opt = await pg.$('#view-partb [data-pb="pick"]:not([disabled])');
      if (opt) { await opt.click(); await pg.waitForTimeout(10); await check('quiz' + i); continue; }
      const nx = await pg.$('#view-partb [data-pb="next"]'); if (nx) { await nx.click(); continue; }
      break;
    }
    await check('quiz' + i + ' end');
    await pg.click('#view-partb [data-pb="home"]'); await pg.waitForTimeout(30);
  }
  // checks
  const ck = await pg.$$('#view-partb [data-pb="check"]');
  for (let i = 0; i < ck.length; i++) { const bs = await pg.$$('#view-partb [data-pb="check"]'); await bs[i].click(); await check('check' + i); await pg.click('#view-partb [data-pb="home"]'); }
  // exam
  const ex = await pg.$('#view-partb [data-pb="exam"]'); if (ex) { await ex.click(); await pg.waitForTimeout(50); await check('exam'); }
  await b.close();
  console.log('errors', errs.length, JSON.stringify(errs.slice(0, 5))); console.log('bad', bad.length, JSON.stringify(bad.slice(0, 10)));
  process.exit(errs.length || bad.length ? 1 : 0);
})();
