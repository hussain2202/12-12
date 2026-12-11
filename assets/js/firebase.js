/* ==========================================================================
   12/12 — طبقة Firebase
   --------------------------------------------------------------------------
   كل التعامل مع Firebase من هنا. المفاتيح بتتقرأ من config.js بس.
   لو الإعدادات لسه فاضية، أو الـ SDK مش قادر يحمّل، الدوال بترجع أخطاء
   واضحة (not-configured / sdk-load-failed) والواجهة بتعرض حالة مفهومة
   بدل ما تدّعي إن الرسالة اتبعتت.
   ========================================================================== */
(function (window) {
  var CFG = (window.APP_CONFIG || {});
  var FB = CFG.firebase || {};
  var REQUIRED = ['apiKey', 'authDomain', 'projectId', 'appId'];
  var SDK_BASE = 'https://www.gstatic.com/firebasejs/10.12.2/';
  var COLLECTION = CFG.collection || 'messages';

  function isPlaceholder(v) {
    return !v || /^PASTE_/i.test(String(v)) || /^YOUR_/i.test(String(v));
  }

  var configured = REQUIRED.every(function (k) { return !isPlaceholder(FB[k]); });

  var booting = null;
  var db = null;
  var auth = null;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(makeError('sdk-load-failed')); };
      document.head.appendChild(s);
    });
  }

  function makeError(code, extra) {
    var e = new Error(code);
    e.code = code;
    if (extra) { e.detail = extra; }
    return e;
  }

  function boot() {
    if (!configured) { return Promise.reject(makeError('not-configured')); }
    if (db && auth) { return Promise.resolve({ db: db, auth: auth }); }
    if (booting) { return booting; }
    booting = loadScript(SDK_BASE + 'firebase-app-compat.js')
      .then(function () { return loadScript(SDK_BASE + 'firebase-firestore-compat.js'); })
      .then(function () { return loadScript(SDK_BASE + 'firebase-auth-compat.js'); })
      .then(function () {
        if (!window.firebase) { throw makeError('sdk-load-failed'); }
        var existing = null;
        try { existing = window.firebase.app('1212'); } catch (e) { existing = null; }
        var app = existing || window.firebase.initializeApp(FB, '1212');
        db = app.firestore();
        auth = app.auth();
        return { db: db, auth: auth };
      })
      .catch(function (err) {
        booting = null;
        throw (err && err.code) ? err : makeError('sdk-load-failed');
      });
    return booting;
  }

  /* ---- visitor: send a private message ---------------------------------- */
  var REL_IDS = ['friend_m', 'friend_f', 'best_m', 'best_f', 'girlfriend', 'special', 'acquaintance', 'general'];
  var MET_MODES = ['exact', 'approx', 'unknown'];

  function submitMessage(payload) {
    // كل حاجة بتحصل بعد ما الـ SDK يخلص تحميل: قبل كده window.firebase
    // مش موجود، وأي لمسة ليه بترمي خطأ قبل ما الـ promise يترجع.
    return boot().then(function (ctx) {
      var data = {
        name: String((payload && payload.name) || '').slice(0, 80),
        tone: ['male', 'female', 'neutral'].indexOf(payload && payload.tone) >= 0 ? payload.tone : 'neutral',
        text: String((payload && payload.text) || '').slice(0, 2000),
        lang: (payload && payload.lang === 'en') ? 'en' : 'ar',
        read: false,
        createdAt: window.firebase.firestore.FieldValue.serverTimestamp()
      };
      // الحقول الجديدة بتتبعت لو القواعد المنشورة بتسمح بها. لو القواعد القديمة
      // لسه منشورة، الإرسال بيرجع permission-denied وبنعيد تاني بالحقول القديمة.
      var full = Object.assign({}, data);
      if (payload) {
        full.rel = REL_IDS.indexOf(payload.rel) >= 0 ? payload.rel : 'general';
        full.metMode = MET_MODES.indexOf(payload.metMode) >= 0 ? payload.metMode : 'unknown';
        full.metY = (payload.metY === null || payload.metY === undefined) ? null : parseInt(payload.metY, 10);
        full.metM = (payload.metM === null || payload.metM === undefined) ? null : parseInt(payload.metM, 10);
        full.metD = (payload.metD === null || payload.metD === undefined) ? null : parseInt(payload.metD, 10);
        full.anon = payload.anon === true;
      }
      return ctx.db.collection(COLLECTION).add(full).catch(function (err) {
        var code = (err && err.code) || '';
        if (code.indexOf('permission') >= 0) {
          return ctx.db.collection(COLLECTION).add(data);
        }
        throw err;
      });
    }).then(function (ref) {
      return { ok: true, id: ref.id };
    });
  }

  /* ---- admin ------------------------------------------------------------ */
  function signIn(email, password) {
    return boot().then(function (ctx) {
      return ctx.auth.signInWithEmailAndPassword(email, password);
    });
  }

  function signOut() {
    return boot().then(function (ctx) { return ctx.auth.signOut(); });
  }

  function onAuth(cb) {
    boot().then(function (ctx) {
      ctx.auth.onAuthStateChanged(function (user) {
        cb(user || null);
      });
    }).catch(function (err) {
      cb(null, err);
    });
  }

  function listMessages() {
    return boot().then(function (ctx) {
      return ctx.db.collection(COLLECTION).orderBy('createdAt', 'desc').limit(500).get();
    }).then(function (snap) {
      var out = [];
      snap.forEach(function (doc) {
        var d = doc.data() || {};
        var ms = null;
        if (d.createdAt && typeof d.createdAt.toMillis === 'function') {
          ms = d.createdAt.toMillis();
        } else if (typeof d.createdAt === 'number') {
          ms = d.createdAt;
        }
        out.push({
          id: doc.id,
          name: d.name || '',
          tone: d.tone || 'neutral',
          text: d.text || '',
          lang: d.lang || 'ar',
          read: d.read === true,
          createdAt: ms
        });
      });
      return out;
    });
  }

  function setRead(id, read) {
    return boot().then(function (ctx) {
      return ctx.db.collection(COLLECTION).doc(id).update({ read: read === true });
    });
  }

  window.FB = {
    configured: configured,
    boot: boot,
    submitMessage: submitMessage,
    signIn: signIn,
    signOut: signOut,
    onAuth: onAuth,
    listMessages: listMessages,
    setRead: setRead,
    errorCode: function (err) {
      if (!err) { return 'unknown'; }
      if (err.code) { return err.code; }
      var m = String(err.message || '');
      if (m.indexOf('permission') >= 0) { return 'permission-denied'; }
      if (m.indexOf('Missing or insufficient') >= 0) { return 'permission-denied'; }
      return 'unknown';
    }
  };
})(window);
