/* scene dressing: gold particles + firework bursts.
   Skipped entirely when the visitor asks for reduced motion. */
(function (window, document) {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) { return; }

  var seed = 20261212;
  function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }

  var layer = document.createElement('div');
  layer.className = 'fx';
  layer.setAttribute('aria-hidden', 'true');

  var body = document.body;
  var N = +(body.getAttribute('data-particles') || 44);
  var w = window.innerWidth || 1200;
  if (w < 720) { N = Math.round(N * 0.6); }

  for (var i = 0; i < N; i++) {
    var d = document.createElement('div');
    d.className = 'dot';
    var r = 0.8 + rnd() * 2.2;
    d.style.cssText = 'width:' + r + 'px;height:' + r + 'px;left:' + (rnd() * 100).toFixed(2) + '%;top:' +
      (rnd() * 100).toFixed(2) + '%;opacity:' + (0.12 + rnd() * 0.5).toFixed(2) +
      ';animation:drift ' + (16 + rnd() * 26).toFixed(1) + 's linear ' + (-rnd() * 30).toFixed(1) + 's infinite;';
    layer.appendChild(d);
  }

  var spec = [];
  try { spec = JSON.parse(body.getAttribute('data-bursts') || '[]'); } catch (e) { spec = []; }
  spec.forEach(function (b) {
    var x = b[0], y = b[1], rad = b[2], rays = b[3], cls = b[4] || '';
    var burst = document.createElement('div');
    burst.className = 'burst ' + cls;
    burst.style.left = x + '%';
    burst.style.top = y + '%';
    var html = '<em></em>';
    for (var k = 0; k < rays; k++) {
      var a = (360 / rays) * k + rnd() * 6;
      var len = rad * (0.72 + rnd() * 0.42);
      html += '<i style="transform:rotate(' + a.toFixed(1) + 'deg);--len:' + len.toFixed(0) + 'px;height:' +
        len.toFixed(0) + 'px;opacity:' + (0.35 + rnd() * 0.55).toFixed(2) + '"></i>';
    }
    burst.innerHTML = html;
    layer.appendChild(burst);
  });

  document.body.appendChild(layer);

  var st = document.createElement('style');
  st.textContent = '@keyframes drift{0%{transform:translate3d(0,0,0)}50%{transform:translate3d(14px,-26px,0)}100%{transform:translate3d(0,0,0)}}';
  document.head.appendChild(st);
})(window, document);
