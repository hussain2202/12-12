/* ==========================================================================
   12/12 — طبقة الحركة: نجوم بتلمع، قلوب طايرة، جزيئات، وانفجارات ضوء.
   بتتوقف كلها لو المستخدم طالب تقليل الحركة.
   ========================================================================== */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var html = document.documentElement;
  if (reduce) { html.setAttribute('data-motion', 'reduced'); }

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function build() {
    var body = document.body;
    var layer = document.createElement('div');
    layer.className = 'fx';
    layer.setAttribute('aria-hidden', 'true');

    var dots = parseInt(body.getAttribute('data-particles') || '40', 10);
    var bursts = [];
    try { bursts = JSON.parse(body.getAttribute('data-bursts') || '[]'); } catch (e) { bursts = []; }

    if (!reduce) {
      for (var i = 0; i < dots; i++) {
        var d = document.createElement('span');
        d.className = 'dot';
        var s = rnd(1.2, 3.2);
        d.style.width = s + 'px';
        d.style.height = s + 'px';
        d.style.left = rnd(2, 98) + '%';
        d.style.top = rnd(2, 98) + '%';
        d.style.opacity = rnd(.25, .8).toFixed(2);
        d.style.animation = 'twinkle ' + rnd(3, 7).toFixed(1) + 's ease-in-out ' + rnd(0, 4).toFixed(1) + 's infinite';
        layer.appendChild(d);
      }

      for (var k = 0; k < 9; k++) {
        var st = document.createElement('span');
        st.className = 'star';
        st.style.left = rnd(3, 97) + '%';
        st.style.top = rnd(3, 97) + '%';
        st.style.setProperty('--ss', rnd(3, 6).toFixed(1) + 'px');
        st.style.setProperty('--tdur', rnd(3, 6).toFixed(1) + 's');
        st.style.setProperty('--tdel', rnd(0, 5).toFixed(1) + 's');
        layer.appendChild(st);
      }

      for (var h = 0; h < 12; h++) {
        var heart = document.createElement('span');
        heart.className = 'heart';
        heart.style.left = rnd(2, 96) + '%';
        heart.style.setProperty('--hs', rnd(11, 22).toFixed(0) + 'px');
        heart.style.setProperty('--dur', rnd(14, 26).toFixed(1) + 's');
        heart.style.setProperty('--del', rnd(0, 16).toFixed(1) + 's');
        heart.style.setProperty('--dx', rnd(-60, 60).toFixed(0) + 'px');
        layer.appendChild(heart);
      }

      bursts.forEach(function (b) {
        var wrap = document.createElement('div');
        wrap.className = 'burst ' + (b[4] || '');
        wrap.style.left = b[0] + '%';
        wrap.style.top = b[1] + '%';
        var rays = 9;
        for (var r = 0; r < rays; r++) {
          var ray = document.createElement('i');
          var len = (b[2] || 110) * rnd(.6, 1);
          ray.style.height = len.toFixed(0) + 'px';
          ray.style.transform = 'rotate(' + (r * (360 / rays) + rnd(-6, 6)).toFixed(1) + 'deg)';
          wrap.appendChild(ray);
        }
        var core = document.createElement('em');
        wrap.appendChild(core);
        layer.appendChild(wrap);
      });
    }

    body.appendChild(layer);
    html.setAttribute('data-motion', reduce ? 'reduced' : 'full');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
