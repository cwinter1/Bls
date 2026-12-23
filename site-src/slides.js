/* Slide viewer for the study tab, flashcards and infographic. Any element with data-sl="2-3-5 2-3-6"
   opens those slides full screen (pictures in slides/<deck>-<n>.jpg, rendered by tools/make_slide_images.py).
   Built into the page by build.py, on the site and in the artifact. */
(function () {
  'use strict';
  function cap(id) { var i = id.lastIndexOf('-'); return 'מצגת ' + id.slice(0, i) + ', שקף ' + id.slice(i + 1); }
  function show(ids) {
    var o = document.getElementById('bls-slides');
    if (!o) {
      o = document.createElement('div');
      o.id = 'bls-slides'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('dir', 'rtl');
      document.body.appendChild(o);
      o.addEventListener('click', function (e) { if (e.target.closest('[data-slclose]')) close(); });
    }
    o.innerHTML = '<div class="bsl-bar"><button type="button" data-slclose="1">סגירה</button><span>' + ids.length + (ids.length === 1 ? ' שקף' : ' שקפים') + '</span></div>' +
      ids.map(function (id) { return '<figure><img src="slides/' + id + '.jpg" alt="' + cap(id) + '" loading="lazy"><figcaption>' + cap(id) + '</figcaption></figure>'; }).join('');
    o.hidden = false; o.scrollTop = 0; document.documentElement.style.overflow = 'hidden';
    var b = o.querySelector('button'); if (b) b.focus();
  }
  function close() { var o = document.getElementById('bls-slides'); if (o) o.hidden = true; document.documentElement.style.overflow = ''; }
  window.blsShowSlides = show;
  document.addEventListener('click', function (e) {
    /* composedPath also finds buttons inside the case simulator's shadow root */
    var path = e.composedPath ? e.composedPath() : [e.target], t = null;
    for (var i = 0; i < path.length && !t; i++) if (path[i].getAttribute && path[i].getAttribute('data-sl')) t = path[i];
    if (!t) return;
    var ids = (t.getAttribute('data-sl') || '').split(/\s+/).filter(Boolean);
    if (ids.length) { e.preventDefault(); e.stopPropagation(); show(ids); }
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  var st = document.createElement('style');
  st.textContent = '#bls-slides{position:fixed;inset:0;z-index:1000;overflow:auto;background:var(--bg,#fff);padding:0 10px 24px}#bls-slides[hidden]{display:none}' +
    '#bls-slides .bsl-bar{position:sticky;top:0;background:var(--bg,#fff);padding:10px 0;display:flex;gap:12px;align-items:center}#bls-slides .bsl-bar button{width:auto;margin:0;padding:8px 16px;font:inherit;border:1px solid currentColor;border-radius:8px;background:none;color:inherit;cursor:pointer}' +
    '#bls-slides figure{margin:0 0 16px}#bls-slides img{display:block;width:100%;height:auto;max-width:1000px;margin:0 auto;border:1px solid #ccc;border-radius:8px}#bls-slides figcaption{font-size:13px;opacity:.75;text-align:center;margin-top:4px}' +
    '.bsrc{margin:8px 0 0;font-size:13px;opacity:.85;display:flex;flex-wrap:wrap;gap:8px;align-items:center}.bsrc button,.ig-sl{width:auto;margin:0;padding:4px 10px;font:inherit;font-size:13px;border:1px solid currentColor;border-radius:999px;background:none;color:inherit;cursor:pointer}.ig-sl{margin:0 0 12px}' +
    '.tabs{grid-template-columns:repeat(5,1fr)!important}.tabs .tab{padding:8px 2px!important;font-size:12.5px!important;line-height:1.25}' +
    '.bplan{display:grid;gap:6px}.bplan .bpd{border:1px solid var(--line,#ccc);border-radius:10px;padding:8px 10px}.bplan .bpd.today{border-width:2px}.bplan .bpd.done{opacity:.7}.bplan .bpd b{display:block}.bplan .bpd .bpa{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.bplan .bpd .bpa button{width:auto;margin:0;padding:4px 10px;font:inherit;font-size:13px;border:1px solid currentColor;border-radius:999px;background:none;color:inherit;cursor:pointer}';
  document.head.appendChild(st);
})();
