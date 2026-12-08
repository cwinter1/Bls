// Usage: node smoke_sim.js page.html  (needs jsdom on NODE_PATH)
const { JSDOM } = require('jsdom'), fs = require('fs');
const errors = [];
const { VirtualConsole } = require('jsdom');
const vc = new VirtualConsole(); vc.on('jsdomError', e => errors.push(e.message));
const w = new JSDOM(fs.readFileSync(process.argv[2], 'utf8'), { runScripts: 'dangerously', url: 'https://x.test/', virtualConsole: vc }).window;
setTimeout(() => {
  const d = w.document, buttons = [...d.querySelectorAll('button')];
  console.log('menu:', buttons.map(b => b.textContent.trim().slice(0, 25)).join(' | '));
  w.scrollTo = () => {};
  let played = 0, multi = 0;
  const bad = [];
  buttons[0].click();
  for (let i = 0; i < 200; i++) {
    let opts = [...d.querySelectorAll('[data-o]')];
    if (!opts.length) { const go = [...d.querySelectorAll('button')].find(b => /התחל|המשך|למקרה/.test(b.textContent)); if (!go) break; go.click(); continue; }
    const q = w.__sim.DATA[0][Math.floor(played / 3)].qs[played % 3];
    const need = q.t === 'multi' ? q.n : 1;
    for (let k = 0; k < need; k++) {
      if (k && !d.querySelector('#chk').disabled) bad.push('submit open early q' + played);
      d.querySelector('[data-o="' + q.a[k] + '"]').click();
    }
    if (d.querySelector('#chk').disabled) bad.push('submit locked q' + played);
    if (q.t === 'multi') { multi++; if (!d.querySelector('.need')) bad.push('no count q' + played); }
    d.querySelector('#chk').click();
    if (!d.querySelector('.fb.ok')) bad.push('not graded correct q' + played);
    d.querySelector('#nxt').click(); played++;
    if (played === 30) break;
  }
  console.log('played', played, 'multi', multi, 'problems', bad.slice(0, 5));
  console.log('exposed:', Object.keys(w.__sim || {}).join(','), 'errors:', errors.slice(0, 3));
  process.exit(0);
}, 500);
