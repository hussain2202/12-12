/* ==========================================================================
   12/12 — لوحة الإدارة
   دخول بحساب Firebase Auth، قائمة الرسائل، إحصاءات، بحث وفلترة، مقروء/غير مقروء.
   مفيش أي باسورد أو سر في الكود: الحساب بيتعمل من Firebase Console.
   ========================================================================== */
(function (window, document) {
  'use strict';

  var state = {
    items: [],
    status: 'all',      // all | unread | read
    tone: null,         // male | female | neutral
    q: '',
    sel: null,
    user: null,
    loading: false
  };

  function $(id) { return document.getElementById(id); }
  function t(k) { return window.App ? window.App.t(k) : k; }
  function lang() { return window.App ? window.App.lang() : 'ar'; }

  function fmtTime(ms) {
    if (!ms) { return ''; }
    var loc = lang() === 'ar' ? 'ar-EG' : 'en-GB';
    var d = new Date(ms);
    var now = new Date();
    var sameDay = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
    try {
      if (now - d < 60000) { return t('time.now'); }
      if (sameDay) {
        return new Intl.DateTimeFormat(loc, { hour: '2-digit', minute: '2-digit' }).format(d);
      }
      return new Intl.DateTimeFormat(loc, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(d);
    } catch (e) {
      return d.toISOString().slice(0, 16).replace('T', ' ');
    }
  }

  function fmtFull(ms) {
    if (!ms) { return ''; }
    var loc = lang() === 'ar' ? 'ar-EG' : 'en-GB';
    try {
      return new Intl.DateTimeFormat(loc, {
        dateStyle: 'medium', timeStyle: 'short'
      }).format(new Date(ms));
    } catch (e) { return new Date(ms).toISOString(); }
  }

  function toneLabel(tone) {
    if (tone === 'male') { return t('filter.male'); }
    if (tone === 'female') { return t('filter.female'); }
    return t('filter.neutral');
  }

  /* ---- rendering -------------------------------------------------------- */
  function visibleItems() {
    var q = state.q.trim().toLowerCase();
    return state.items.filter(function (m) {
      if (state.status === 'unread' && m.read) { return false; }
      if (state.status === 'read' && !m.read) { return false; }
      if (state.tone && m.tone !== state.tone) { return false; }
      if (!q) { return true; }
      return (m.name || '').toLowerCase().indexOf(q) >= 0 || (m.text || '').toLowerCase().indexOf(q) >= 0;
    });
  }

  function paintStats() {
    var total = state.items.length;
    var unread = state.items.filter(function (m) { return !m.read; }).length;
    var startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    var today = state.items.filter(function (m) { return m.createdAt && m.createdAt >= startOfDay.getTime(); }).length;
    var tones = {};
    state.items.forEach(function (m) { tones[m.tone || 'neutral'] = true; });

    $('sTotal').textContent = window.App ? window.App.num(total) : total;
    $('sUnread').textContent = window.App ? window.App.num(unread) : unread;
    $('sToday').textContent = window.App ? window.App.num(today) : today;
    $('sTones').textContent = window.App ? window.App.num(Object.keys(tones).length) : Object.keys(tones).length;

    var num = function (n) { return window.App ? window.App.num(n) : n; };
    if ($('cAll')) { $('cAll').textContent = num(total); }
    if ($('cUnread')) { $('cUnread').textContent = num(unread); }
    if ($('cRead')) { $('cRead').textContent = num(total - unread); }

    $('cAll').textContent = window.App ? window.App.num(total) : total;
    $('cUnread').textContent = window.App ? window.App.num(unread) : unread;
    $('cRead').textContent = window.App ? window.App.num(total - unread) : (total - unread);
  }

  function paintList() {
    var rows = $('rows');
    var items = visibleItems();
    rows.innerHTML = '';

    items.forEach(function (m) {
      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'row';
      row.setAttribute('aria-selected', state.sel === m.id ? 'true' : 'false');
      row.setAttribute('data-id', m.id);

      var nm = document.createElement('span');
      nm.className = 'nm';
      nm.setAttribute('dir', 'auto');
      nm.textContent = m.name || t('detail.noname');

      var pv = document.createElement('span');
      pv.className = 'pv';
      pv.setAttribute('dir', 'auto');
      pv.textContent = (m.text || '').replace(/\s+/g, ' ').slice(0, 90);

      var tm = document.createElement('span');
      tm.className = 'tm';
      tm.textContent = fmtTime(m.createdAt);

      var st = document.createElement('span');
      st.className = 'st';
      var badge = document.createElement('span');
      badge.className = 'badge' + (m.read ? '' : ' unread');
      badge.textContent = m.read ? t('badge.read') : t('badge.unread');
      st.appendChild(badge);

      row.appendChild(nm);
      row.appendChild(pv);
      row.appendChild(tm);
      row.appendChild(st);
      row.addEventListener('click', function () { select(m.id); });
      rows.appendChild(row);
    });

    var empty = $('empty');
    if (!items.length) {
      empty.hidden = false;
      empty.textContent = state.items.length ? t('empty.filter') : t('empty.none');
    } else {
      empty.hidden = true;
    }
  }

  function paintDetail() {
    var box = $('detail');
    var m = state.items.filter(function (x) { return x.id === state.sel; })[0];
    if (!m) { box.hidden = true; return; }
    box.hidden = false;
    $('dName').textContent = (m.name || t('detail.noname')) + ' · ' + toneLabel(m.tone);
    $('dName').setAttribute('dir', 'auto');
    $('dMeta').textContent = fmtFull(m.createdAt) + (m.lang === 'en' ? ' · EN' : ' · AR');
    $('dBody').textContent = m.text || '';
    $('dBody').setAttribute('dir', 'auto');
    var badge = $('dBadge');
    badge.className = 'badge' + (m.read ? '' : ' unread');
    badge.textContent = m.read ? t('badge.read') : t('badge.unread');
    $('dToggle').textContent = m.read ? t('detail.unread') : t('detail.read');
  }

  function paintAll() {
    paintStats();
    paintList();
    paintDetail();
    document.querySelectorAll('[data-nav]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-nav') === state.status);
    });
    document.querySelectorAll('[data-filter]').forEach(function (b) {
      var f = b.getAttribute('data-filter');
      var on = (f === 'all' && state.status === 'all' && !state.tone) ||
        (f === state.status && f !== 'all') ||
        (f.indexOf('tone:') === 0 && state.tone === f.slice(5));
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* ---- data ------------------------------------------------------------- */
  function note(msg, kind) {
    var el = $('dashNote');
    if (!el) { return; }
    if (!msg) { el.hidden = true; return; }
    el.hidden = false;
    el.className = 'notice' + (kind ? ' ' + kind : ' bad');
    el.innerHTML = '<span class="ic">◆</span><span>' + msg + '</span>';
  }

  var loadSeq = 0;

  function load() {
    if (!window.FB || !window.FB.configured || !state.user) { return; }
    var mine = ++loadSeq;
    state.loading = true;
    note('');
    window.FB.listMessages().then(function (items) {
      if (mine !== loadSeq) { return; }   // رد قديم اتجاوزه تحميل أحدث
      state.items = items;
      state.loading = false;
      paintAll();
    }).catch(function (err) {
      if (mine !== loadSeq) { return; }
      state.loading = false;
      var code = window.FB.errorCode(err);
      note(code === 'permission-denied' ? t('msg.permission') : t('admin.err'));
    });
  }

  function select(id) {
    state.sel = id;
    paintList();
    paintDetail();
    var box = $('detail');
    if (box && window.matchMedia('(max-width:900px)').matches) {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      try { box.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { box.scrollIntoView(); }
    }
    var m = state.items.filter(function (x) { return x.id === id; })[0];
    if (m && !m.read) {
      window.FB.setRead(id, true).then(function () {
        m.read = true;
        paintAll();
      }).catch(function () { /* keep the local state as is */ });
    }
  }

  /* ---- views ------------------------------------------------------------ */
  function showLogin() {
    $('loginView').hidden = false;
    $('dashView').hidden = true;
    $('signOutBtn').hidden = true;
  }

  function showDash(user) {
    $('loginView').hidden = true;
    $('dashView').hidden = false;
    $('signOutBtn').hidden = false;
    $('whoEmail').textContent = user && user.email ? user.email : '';
    load();
  }

  function setLoginError(msg) {
    var el = $('loginNote');
    if (!el) { return; }
    if (!msg) { el.hidden = true; return; }
    el.hidden = false;
    el.className = 'notice bad';
    el.innerHTML = '<span class="ic">◆</span><span>' + msg + '</span>';
  }

  /* ---- boot ------------------------------------------------------------- */
  function boot() {
    var configured = !!(window.FB && window.FB.configured);

    if (!configured) {
      var notice = $('fbNotice');
      if (notice) {
        notice.hidden = false;
        notice.innerHTML = '<span class="ic">◆</span><span>' + t('admin.needfb') + '</span>';
      }
      var form = $('loginForm');
      if (form) {
        form.querySelectorAll('input,button').forEach(function (el) { el.disabled = true; });
      }
    }

    var loginForm = $('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!configured) { return; }
        var email = ($('adminEmail').value || '').trim();
        var pass = $('adminPass').value || '';
        if (!email || !pass) { setLoginError(t('admin.badlogin')); return; }
        var btn = $('loginBtn');
        btn.disabled = true;
        setLoginError('');
        window.FB.signIn(email, pass).then(function () {
          btn.disabled = false;
          $('adminPass').value = '';
        }).catch(function (err) {
          btn.disabled = false;
          var code = window.FB.errorCode(err);
          if (code === 'auth/too-many-requests') { setLoginError(t('admin.toomany')); }
          else if (code === 'auth/network-request-failed' || code === 'sdk-load-failed') { setLoginError(t('admin.err')); }
          else { setLoginError(t('admin.badlogin')); }
        });
      });
    }

    var out = $('signOutBtn');
    if (out) {
      out.addEventListener('click', function () {
        if (!configured) { return; }
        window.FB.signOut().then(function () { state.user = null; state.items = []; showLogin(); });
      });
    }

    if (configured) {
      window.FB.onAuth(function (user) {
        state.user = user;
        if (user) { showDash(user); } else { showLogin(); }
      });
    } else {
      showLogin();
    }

    document.querySelectorAll('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.status = b.getAttribute('data-nav');
        state.tone = null;
        paintAll();
      });
    });

    document.querySelectorAll('[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        if (f.indexOf('tone:') === 0) {
          var tone = f.slice(5);
          state.tone = (state.tone === tone) ? null : tone;
        } else {
          state.status = f;
          state.tone = null;
        }
        paintAll();
      });
    });

    var q = $('q');
    if (q) {
      q.addEventListener('input', function () {
        state.q = q.value || '';
        paintList();
      });
    }

    var refresh = $('refreshBtn');
    if (refresh) { refresh.addEventListener('click', load); }

    var toggle = $('dToggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var m = state.items.filter(function (x) { return x.id === state.sel; })[0];
        if (!m) { return; }
        var next = !m.read;
        window.FB.setRead(m.id, next).then(function () {
          m.read = next;
          paintAll();
        }).catch(function () { note(t('admin.err')); });
      });
    }

    var close = $('dClose');
    if (close) {
      close.addEventListener('click', function () {
        state.sel = null;
        paintList();
        paintDetail();
      });
    }

    document.addEventListener('app:lang', function () {
      paintAll();
      if (!configured) {
        var n = $('fbNotice');
        if (n && !n.hidden) {
          n.innerHTML = '<span class="ic">◆</span><span>' + t('admin.needfb') + '</span>';
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window, document);
