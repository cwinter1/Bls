// Correct-is-longest rate for the extra questions in partb.js (correct option is stored first).
const src = require('fs').readFileSync(process.argv[2] || 'artifact/partb.js', 'utf8');
const a = src.indexOf('var EXTRA = ['), b = src.indexOf('\n  ];', a) + 5;
const mk = (p, rows) => rows;
const EXTRA = new Function('mk', src.slice(a, b) + '; return EXTRA;')(mk);
const rows = EXTRA.flatMap(t => t.qs.map((q, i) => ({ id: t.id + i, o: q.slice(1, 5) })));
const hit = rows.filter(r => r.o.slice(1).every(x => x.length < r.o[0].length));
console.log(hit.length + '/' + rows.length + ' correct-is-longest');
if (process.argv.includes('--list')) hit.forEach(r => console.log(r.id, r.o.map(x => x.length).join(',')));
