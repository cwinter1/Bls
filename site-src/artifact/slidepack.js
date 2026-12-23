/* Artifact only. The artifact can hold at most 512 files, so build.py packs the slide pictures one file per deck
   (slides/p-<deck>.js, each picture as a data URI) and keeps separate .jpg files only for the Part B slides.
   When any slides/<deck>-<n>.jpg picture fails to load, this loads that deck's pack and puts the picture in.
   The page code keeps writing slides/<id>.jpg, the same as on the site. */
(function () {
  'use strict';
  var SP = window.__blsSP = window.__blsSP || {}, asked = {}, wait = {};
  function load(d, cb) {
    if (SP[d]) return cb();
    (wait[d] = wait[d] || []).push(cb);
    if (asked[d]) return;
    asked[d] = 1;
    var s = document.createElement('script');
    s.src = 'slides/p-' + d + '.js';
    s.onload = s.onerror = function () { var l = wait[d] || []; wait[d] = []; l.forEach(function (f) { f(); }); };
    document.head.appendChild(s);
  }
  function fix(e) {
    var im = e.target;
    if (!im || im.tagName !== 'IMG' || im.__bsp) return;
    var m = /(?:^|\/)slides\/(\d+-\d+)-(\d+)\.jpg$/.exec(im.getAttribute('src') || '');
    if (!m) return;
    im.__bsp = 1;
    load(m[1], function () { var p = SP[m[1]]; if (p && p[m[2]]) im.src = p[m[2]]; });
  }
  window.blsSlideFix = fix;
  document.addEventListener('error', fix, true);
})();
