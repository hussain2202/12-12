/* ==========================================================================
   12/12 — منطق الموقع
   اللغة، الاسم، نبرة التحية، صفحة التحية، وفورم الرسالة.
   ========================================================================== */
(function (window, document) {
  'use strict';

  var STORE_PROFILE = '1212.profile';
  var STORE_LANG = '1212.lang';

  /* ---- strings ---------------------------------------------------------- */
  var S = {
    ar: {
      'doc.title': '12/12 — احتفال فاخر',
      'brand.sub': 'احتفال فاخر',
      'nav.restart': 'من الأول',
      'nav.lang': 'English',
      'landing.eyebrow': '١٢ / ١٢ · الثاني عشر من ديسمبر',
      'landing.h1': 'ليلة مكتوبة بالذهب',
      'landing.sub': 'تاريخ واحد، ليلة واحدة، احتفال واحد. ادخل تلاقي تحية مكتوبة لك وحدك.',
      'landing.cta': 'ادخل التجربة',
      'landing.note': 'بالدعوة فقط · ١٢ ديسمبر ٢٠٢٦',
      'name.eyebrow': 'قبل أن نبدأ',
      'name.h1': 'ما الاسم الذي نناديك به؟',
      'name.lede': 'اسمك بيظهر في تحيتك وحدها. مش بيتبعت لأي حد، ومش بيتسجل غير لو بعتت رسالة.',
      'name.label': 'الاسم',
      'name.ph': 'اكتب اسمك',
      'name.tone': 'اختر نبرة التحية',
      'tone.male': 'له',
      'tone.male.sub': 'صديق',
      'tone.female': 'لها',
      'tone.female.sub': 'صديقة',
      'tone.neutral': 'محايد',
      'tone.neutral.sub': 'لأي حد',
      'name.cta': 'متابعة',
      'name.note': 'لا نحفظ شيئًا قبل أن ترسل رسالة',
      'name.need': 'اكتب الاسم الأول، وبعدها نكمّل.',
      'greet.eyebrow': '١٢/١٢ · تحية مكتوبة لك',
      'greet.sig': 'بحب، من حسين',
      'greet.share': 'شارك تحيتك',
      'greet.msg': 'ابعت رسالة خاصة',
      'greet.tone': 'نبرة التحية',
      'greet.copied': 'اتنسخ اللينك',
      'msg.eyebrow': 'رسالة خاصة',
      'msg.h1': 'اكتب لحسين',
      'msg.lede': 'الرسالة بتوصل لحسين لوحده. مش بتظهر لأي زائر تاني.',
      'msg.label': 'رسالتك',
      'msg.ph': 'اكتب اللي في نفسك...',
      'msg.cta': 'ابعت الرسالة',
      'msg.sending': 'بيتبعت…',
      'msg.ok': 'وصلت رسالتك. شكرًا إنك كتبت.',
      'msg.offline': 'الإرسال مش متاح لسه: Firebase مش متظبط على الموقع، فمفيش رسالة هتتسجل. حط بيانات المشروع في <code>config.js</code> وانشر القواعد، وبعدها الفورم هيشتغل.',
      'msg.error': 'مش قادر أبعت دلوقتي. جرّب تاني بعد شوية.',
      'msg.permission': 'الإرسال مرفوض من قواعد Firestore. راجع القواعد المنشورة.',
      'msg.anon': 'هيتبعت باسمك من غير إيميل',
      'msg.empty': 'اكتب حاجة الأول.',
      'admin.title': 'لوحة الإدارة',
      'admin.login.kicker': 'دخول خاص',
      'admin.login.h1': 'لوحة الرسائل',
      'admin.login.lede': 'الدخول بحساب الأدمن اللي عملته في Firebase Authentication.',
      'admin.email': 'الإيميل',
      'admin.password': 'الباسورد',
      'admin.signin': 'دخول',
      'admin.signingin': 'بيدخل…',
      'admin.signout': 'خروج',
      'admin.refresh': 'تحديث',
      'admin.needfb': 'لوحة الإدارة محتاجة Firebase متظبط. حط بيانات المشروع في <code>config.js</code>، شغّل Authentication (Email/Password)، اعمل مستخدم أدمن من الـ Console، وانشر <code>firestore.rules</code>.',
      'admin.badlogin': 'الإيميل أو الباسورد مش صح.',
      'admin.toomany': 'محاولات كتير. استنى شوية وجرّب تاني.',
      'admin.err': 'حصل خطأ. جرّب تاني.',
      'admin.nav.inbox': 'الصندوق',
      'admin.nav.unread': 'غير مقروء',
      'admin.nav.read': 'مقروء',
      'admin.kicker': 'الرسائل الواردة',
      'admin.h1': 'الصندوق',
      'stat.total': 'الإجمالي',
      'stat.unread': 'غير مقروء',
      'stat.today': 'النهارده',
      'stat.tones': 'نبرات',
      'admin.search': 'ابحث بالاسم أو في نص الرسالة…',
      'filter.all': 'الكل',
      'filter.unread': 'غير مقروء',
      'filter.read': 'مقروء',
      'filter.male': 'له',
      'filter.female': 'لها',
      'filter.neutral': 'محايد',
      'list.name': 'الاسم',
      'list.preview': 'الرسالة',
      'list.time': 'الوقت',
      'list.state': 'الحالة',
      'badge.unread': 'جديد',
      'badge.read': 'مقروء',
      'empty.none': 'مفيش رسائل لسه.',
      'empty.filter': 'مفيش رسائل مطابقة للفلتر.',
      'detail.kicker': 'رسالة',
      'detail.read': 'علّم كمقروء',
      'detail.unread': 'علّم كغير مقروء',
      'detail.close': 'إغلاق',
      'detail.noname': 'من غير اسم',
      'join.eyebrow': '١٢/١٢ · خطوة واحدة',
      'join.h1': 'اسمك، وعلاقتنا',
      'join.lede': 'اكتب اسمك واختار علاقتنا، وبعدها تحيتك جاهزة.',
      'join.nameLabel': 'الاسم',
      'join.relLabel': 'علاقتنا',
      'join.dateToggle': 'تاريخ أول معرفة (اختياري)',
      'join.exact': 'تاريخ كامل',
      'join.approx': 'شهر وسنة',
      'join.skip': 'مش عايز أقول',
      'join.dateNote': 'من غير تاريخ، العدّاد مش هيظهر. عادي خالص.',
      'join.cta': 'كمّل',
      'join.need': 'اكتب اسمك الأول، وبعدها نكمّل.',
      'join.note': 'مفيش حاجة بتتحفظ قبل ما تبعت رسالة.',
      'meet.eyebrow': '١٢/١٢ · خطوة ٢ من ٣',
      'meet.h1': 'تعرفني من إمتى؟',
      'meet.lede': 'التاريخ بيدخل في خطابك وفي العدّاد. لو مش فاكره بالظبط، اختار الأقرب.',
      'meet.exact': 'تاريخ كامل',
      'meet.approx': 'شهر وسنة',
      'meet.unknown': 'مش فاكر التاريخ بالظبط',
      'meet.day': 'اليوم',
      'meet.month': 'الشهر',
      'meet.year': 'السنة',
      'meet.monthA': 'الشهر (تقريبي)',
      'meet.cta': 'متابعة',
      'meet.hint': 'مفيش مشكلة، هنكمل من غير تاريخ.',
      'rel.eyebrow': '١٢/١٢ · خطوة ٣ من ٣',
      'rel.h1': 'إيه علاقتنا ببعض؟',
      'rel.lede': 'اختار اللي أقرب لك. مفيش استنتاج من الاسم، الاختيار اختيارك.',
      'rel.cta': 'كمّل',
      'gift.eyebrow': 'هدية سرية',
      'gift.h1': 'في حاجة مستنياك',
      'gift.lede': 'دوس على العلبة، والهدية بتفتح على طول.',
      'gift.tap': 'دوس على العلبة',
      'gift.pass': 'كلمة السر',
      'gift.unlock': 'افتح',
      'gift.wrong': 'كلمة السر مش صح. الهدية العامة مفتوحة لك برضه.',
      'letter.eyebrow': 'خطاب',
      'letter.h1': 'الخطاب بتاعك',
      'letter.lede': 'دوس على الظرف.',
      'letter.tap': 'دوس على الظرف تفتحه',
      'letter.next': 'كمّل',
      'greet.rel': 'علاقتنا',
      'greet.change': 'غيّر',
      'greet.gift': 'الهدية',
      'greet.letter': 'الخطاب',
      'msg.name': 'اسمك (اختياري)',
      'msg.nameph': 'لو حابب تقول مين',
      'msg.anon': 'ابعت من غير اسم',
      'msg.confirm.title': 'وصلت رسالتك',
      'msg.confirm.sub': 'شكرًا إنك كتبت. هتوصل لحسين لوحده.',
      'time.now': 'دلوقتي'
    },
    en: {
      'doc.title': '12/12 — A private celebration',
      'brand.sub': 'A private celebration',
      'nav.restart': 'Start over',
      'nav.lang': 'العربية',
      'landing.eyebrow': '12/12 · The twelfth of December',
      'landing.h1': 'A night written in gold',
      'landing.sub': 'One date, one night, one celebration. Step in to find a greeting written for you alone.',
      'landing.cta': 'Enter the experience',
      'landing.note': 'By invitation only · 12 December 2026',
      'name.eyebrow': 'Before we begin',
      'name.h1': 'What should we call you?',
      'name.lede': 'Your name appears only in your greeting. It is not sent to anyone, and nothing is saved unless you send a message.',
      'name.label': 'Name',
      'name.ph': 'Type your name',
      'name.tone': 'Choose the greeting tone',
      'tone.male': 'Him',
      'tone.male.sub': 'friend',
      'tone.female': 'Her',
      'tone.female.sub': 'friend',
      'tone.neutral': 'Neutral',
      'tone.neutral.sub': 'anyone',
      'name.cta': 'Continue',
      'name.note': 'Nothing is saved until you send a message',
      'name.need': 'Add a name first, then we can continue.',
      'greet.eyebrow': '12/12 · A greeting written for you',
      'greet.sig': 'With love, from Hussein',
      'greet.share': 'Share your greeting',
      'greet.msg': 'Send a private message',
      'greet.tone': 'Greeting tone',
      'greet.copied': 'Link copied',
      'msg.eyebrow': 'A private message',
      'msg.h1': 'Write to Hussein',
      'msg.lede': 'The message goes to Hussein alone. No other visitor ever sees it.',
      'msg.label': 'Your message',
      'msg.ph': 'Write what is on your mind…',
      'msg.cta': 'Send message',
      'msg.sending': 'Sending…',
      'msg.ok': 'Your message arrived. Thank you for writing.',
      'msg.offline': 'Sending is not available yet: Firebase is not configured on this site, so nothing would be stored. Add the project settings in <code>config.js</code> and deploy the rules, then this form works.',
      'msg.error': 'Could not send right now. Please try again in a moment.',
      'msg.permission': 'Sending was refused by the Firestore rules. Check the deployed rules.',
      'msg.anon': 'Sent with your name only, no email',
      'msg.empty': 'Write something first.',
      'admin.title': 'Admin',
      'admin.login.kicker': 'Private access',
      'admin.login.h1': 'Messages',
      'admin.login.lede': 'Sign in with the admin account you created in Firebase Authentication.',
      'admin.email': 'Email',
      'admin.password': 'Password',
      'admin.signin': 'Sign in',
      'admin.signingin': 'Signing in…',
      'admin.signout': 'Sign out',
      'admin.refresh': 'Refresh',
      'admin.needfb': 'The dashboard needs Firebase. Add the project settings in <code>config.js</code>, enable Authentication (Email/Password), create an admin user in the console, and deploy <code>firestore.rules</code>.',
      'admin.badlogin': 'Email or password is not correct.',
      'admin.toomany': 'Too many attempts. Wait a moment and try again.',
      'admin.err': 'Something went wrong. Try again.',
      'admin.nav.inbox': 'Inbox',
      'admin.nav.unread': 'Unread',
      'admin.nav.read': 'Read',
      'admin.kicker': 'Inbox',
      'admin.h1': 'Messages',
      'stat.total': 'Total',
      'stat.unread': 'Unread',
      'stat.today': 'Today',
      'stat.tones': 'Tones',
      'admin.search': 'Search by name or message…',
      'filter.all': 'All',
      'filter.unread': 'Unread',
      'filter.read': 'Read',
      'filter.male': 'Him',
      'filter.female': 'Her',
      'filter.neutral': 'Neutral',
      'list.name': 'Name',
      'list.preview': 'Message',
      'list.time': 'Time',
      'list.state': 'State',
      'badge.unread': 'New',
      'badge.read': 'Read',
      'empty.none': 'No messages yet.',
      'empty.filter': 'No messages match this filter.',
      'detail.kicker': 'Message',
      'detail.read': 'Mark read',
      'detail.unread': 'Mark unread',
      'detail.close': 'Close',
      'detail.noname': 'No name',
      'time.now': 'now',
      'join.eyebrow': '12/12 · One step',
      'join.h1': 'Your name, and ours',
      'join.lede': 'Add your name and pick how we know each other. Your greeting is ready after that.',
      'join.nameLabel': 'Name',
      'join.relLabel': 'How we know each other',
      'join.dateToggle': 'First met date (optional)',
      'join.exact': 'Exact date',
      'join.approx': 'Month and year',
      'join.skip': 'I would rather not say',
      'join.dateNote': 'Without a date the counter stays hidden. That is fine.',
      'join.cta': 'Continue',
      'join.need': 'Add your name first, then we can continue.',
      'join.note': 'Nothing is saved until you send a message.',
      'meet.eyebrow': '12/12 · Step 2 of 3',
      'meet.h1': 'When did we first meet?',
      'meet.lede': 'The date goes into your letter and the counter. If you do not remember exactly, pick the closest.',
      'meet.exact': 'Exact date',
      'meet.approx': 'Month and year',
      'meet.unknown': 'I do not remember the date',
      'meet.day': 'Day',
      'meet.month': 'Month',
      'meet.year': 'Year',
      'meet.monthA': 'Month (approximate)',
      'meet.cta': 'Continue',
      'meet.hint': 'No problem, we will carry on without a date.',
      'rel.eyebrow': '12/12 · Step 3 of 3',
      'rel.h1': 'What are we to each other?',
      'rel.lede': 'Pick what fits best. Nothing is guessed from your name; the choice is yours.',
      'rel.cta': 'Continue',
      'gift.eyebrow': 'A secret gift',
      'gift.h1': 'Something is waiting for you',
      'gift.lede': 'Tap the box and the gift opens right away.',
      'gift.tap': 'Tap the box',
      'gift.pass': 'Password',
      'gift.unlock': 'Open',
      'gift.wrong': 'That password is not right. The public gift is still open to you.',
      'letter.eyebrow': 'A letter',
      'letter.h1': 'Your letter',
      'letter.lede': 'Tap the envelope.',
      'letter.tap': 'Tap the envelope to open it',
      'letter.next': 'Continue',
      'greet.rel': 'Relationship',
      'greet.change': 'Change',
      'greet.gift': 'The gift',
      'greet.letter': 'The letter',
      'msg.name': 'Your name (optional)',
      'msg.nameph': 'If you want to say who',
      'msg.anon': 'Send without a name',
      'msg.confirm.title': 'Your message arrived',
      'msg.confirm.sub': 'Thank you for writing. It reaches Hussein alone.',    }
  };

  /* ---- greeting copy, driven by the tone selector ----------------------- */
  var GREET = {
    ar: {
      female: {
        h: 'كل سنة وانتي طيبة',
        b: 'كل سنة وانتي طيبة يا {name}. النهارده يومك انتي، مش يوم في التقويم بس. نفسي السنة الجاية تبقى أهدى وأحلى، والحلو فيها يجيلك لوحده.'
      },
      male: {
        h: 'كل سنة وانت طيب',
        b: 'كل سنة وانت طيب يا {name}. النهارده يومك انت، مش يوم في التقويم بس. نفسي السنة الجاية تبقى أهدى وأحلى، والحلو فيها يجيلك لوحده.'
      },
      neutral: {
        h: 'كل سنة بخير',
        b: 'كل سنة بخير يا {name}. النهارده يومك، مش يوم في التقويم بس. نفسي السنة الجاية تبقى أهدى وأحلى، والحلو فيها ييجي لوحده.'
      }
    },
    en: {
      female: {
        h: 'Happy 12/12',
        b: 'Happy 12/12, {name}. Today is yours, not just a day on the calendar. I hope the year ahead is calmer and kinder, and that the good things find you on their own.'
      },
      male: {
        h: 'Happy 12/12',
        b: 'Happy 12/12, {name}. Today is yours, not just a day on the calendar. I hope the year ahead is calmer and kinder, and that the good things find you on their own.'
      },
      neutral: {
        h: 'Happy 12/12',
        b: 'Happy 12/12, {name}. Today is yours, not just a day on the calendar. I hope the year ahead is calmer and kinder, and that the good things find you on their own.'
      }
    }
  };

  /* ---- state helpers ---------------------------------------------------- */
  function getLang() {
    try { return localStorage.getItem(STORE_LANG) === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
  }
  function setLang(l) {
    try { localStorage.setItem(STORE_LANG, l); } catch (e) {}
  }
  function getProfile() {
    try {
      var raw = localStorage.getItem(STORE_PROFILE);
      if (!raw) { return { name: '', tone: 'neutral', rel: '', met: { mode: 'unknown', y: null, m: null, d: null } }; }
      var p = JSON.parse(raw) || {};
      var tone = ['male', 'female', 'neutral'].indexOf(p.tone) >= 0 ? p.tone : 'neutral';
      var rel = typeof p.rel === 'string' ? p.rel : '';
      return {
        name: typeof p.name === 'string' ? p.name : '',
        tone: tone,
        rel: rel,
        met: (p.met && typeof p.met === 'object') ? p.met : { mode: 'unknown', y: null, m: null, d: null }
      };
    } catch (e) { return { name: '', tone: 'neutral', rel: '', met: { mode: 'unknown', y: null, m: null, d: null } }; }
  }
  function setProfile(p) {
    try { localStorage.setItem(STORE_PROFILE, JSON.stringify(p)); } catch (e) {}
  }

  function qs() {
    var out = {};
    var raw = (window.location.search || '').replace(/^\?/, '');
    if (!raw) { return out; }
    raw.split('&').forEach(function (kv) {
      var i = kv.indexOf('=');
      if (i < 0) { return; }
      try {
        out[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1));
      } catch (e) {}
    });
    return out;
  }
  function validTone(v) {
    return ['male', 'female', 'neutral'].indexOf(v) >= 0 ? v : null;
  }

  var lang = getLang();
  function t(key) {
    var pack = S[lang] || S.ar;
    return (key in pack) ? pack[key] : (S.ar[key] || key);
  }
  function tn(key) { return t(key); }

  function num(n) {
    var s = String(n);
    if (lang !== 'ar') { return s; }
    var map = { '0': '٠', '1': '١', '2': '٢', '3': '٣', '4': '٤', '5': '٥', '6': '٦', '7': '٧', '8': '٨', '9': '٩' };
    return s.replace(/[0-9]/g, function (d) { return map[d]; });
  }

  /* ---- apply language to the DOM ---------------------------------------- */
  function applyLang() {
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = t('doc.title');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });

    document.dispatchEvent(new CustomEvent('app:lang', { detail: { lang: lang } }));

    var btn = document.getElementById('langBtn');
    if (btn) {
      var a = btn.querySelector('[data-lang="ar"]');
      var b = btn.querySelector('[data-lang="en"]');
      if (a && b) {
        if (lang === 'ar') { a.setAttribute('aria-current', 'true'); b.removeAttribute('aria-current'); }
        else { b.setAttribute('aria-current', 'true'); a.removeAttribute('aria-current'); }
      }
      btn.setAttribute('aria-label', t('nav.lang'));
    }
  }

  /* ---- page: name entry -------------------------------------------------- */
  function initName() {
    var input = document.getElementById('nameInput');
    var form = document.getElementById('nameForm');
    var hint = document.getElementById('nameHint');
    var profile = getProfile();
    var tone = profile.tone || 'female';

    if (input) {
      input.value = profile.name || '';
      input.setAttribute('dir', 'auto');
    }

    function paintTones() {
      document.querySelectorAll('[data-tone]').forEach(function (el) {
        el.setAttribute('aria-checked', el.getAttribute('data-tone') === tone ? 'true' : 'false');
      });
    }
    paintTones();

    document.querySelectorAll('[data-tone]').forEach(function (el) {
      el.addEventListener('click', function () {
        tone = el.getAttribute('data-tone');
        paintTones();
        var p = getProfile();
        p.tone = tone;
        setProfile(p);
      });
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = (input && input.value ? input.value : '').trim().replace(/\s+/g, ' ');
        if (!name) {
          if (hint) { hint.hidden = false; hint.textContent = t('name.need'); }
          if (input) { input.focus(); }
          return;
        }
        if (hint) { hint.hidden = true; }
        var pr = getProfile();
        pr.name = name.slice(0, 40);
        setProfile(pr);
        window.location.href = 'meet.html';
      });
    }
  }

  /* ---- page: greeting ---------------------------------------------------- */
  function initGreeting() {
    var profile = getProfile();
    var q = qs();
    if (q.n) {
      profile.name = String(q.n).slice(0, 40);
      if (validTone(q.t)) { profile.tone = q.t; }
      setProfile(profile);
    }
    if (!profile.name) {
      window.location.replace('name.html');
      return;
    }
    var head = document.getElementById('greetHead');
    var body = document.getElementById('greetBody');
    var nameEl = document.getElementById('greetName');
    var tone = profile.tone;

    if (nameEl) { nameEl.textContent = profile.name; }

    function paint() {
      var copy = (GREET[lang] || GREET.ar)[tone] || GREET.ar.female;
      if (head) { head.textContent = copy.h; }
      if (body) { body.textContent = copy.b.replace('{name}', profile.name); }
      document.querySelectorAll('[data-tone]').forEach(function (el) {
        el.setAttribute('aria-checked', el.getAttribute('data-tone') === tone ? 'true' : 'false');
      });
    }
    paint();
    if (window.XP) { window.XP.paintGreeting(); }

    var shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var copy = window.XP ? window.XP.copyFor(profile.rel, profile.name) : { h: '', b: '' };
        var text = copy.h + '\n' + copy.b;
        if (navigator.share) {
          navigator.share({ title: t('doc.title'), text: text, url: location.href }).catch(function () {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(function () { toast(t('greet.copied')); }).catch(function () {});
        }
      });
    }
  }

  /* ---- page: message form ------------------------------------------------ */
  function initMessage() {
    var form = document.getElementById('msgForm');
    var area = document.getElementById('msgText');
    var count = document.getElementById('msgCount');
    var btn = document.getElementById('msgSend');
    var note = document.getElementById('msgNote');
    var nameInput = document.getElementById('msgName');
    var anon = document.getElementById('msgAnon');
    var confirmBox = document.getElementById('msgConfirm');
    var profile = getProfile();
    if (nameInput && !nameInput.value) { nameInput.value = profile.name || ''; }
    var q = qs();
    if (q.n) {
      profile.name = String(q.n).slice(0, 40);
      if (validTone(q.t)) { profile.tone = q.t; }
      setProfile(profile);
    }
    var MAX = 2000;

    function paintCount() {
      if (!area || !count) { return; }
      var n = area.value.length;
      count.textContent = num(n) + ' / ' + num(MAX);
    }
    paintCount();
    if (area) { area.addEventListener('input', paintCount); }

    function showNote(kind, html) {
      if (!note) { return; }
      note.hidden = false;
      note.className = 'notice' + (kind ? ' ' + kind : '');
      note.innerHTML = '<span class="ic">◆</span><span>' + html + '</span>';
    }

    if (!window.FB || !window.FB.configured) {
      showNote('', t('msg.offline'));
    } else if (window.FB.boot) {
      // تحميل مسبق للـ SDK عشان أول إرسال ميلاقيش تأخير
      try { window.FB.boot().catch(function () {}); } catch (e) {}
    }

    if (!form) { return; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = area ? area.value.trim() : '';
      if (!text) {
        showNote('bad', t('msg.empty'));
        if (area) { area.focus(); }
        return;
      }
      if (!window.FB || !window.FB.configured) {
        showNote('', t('msg.offline'));
        return;
      }
      btn.disabled = true;
      var label = btn.querySelector('span');
      var old = label ? label.textContent : '';
      if (label) { label.textContent = t('msg.sending'); }

      var anonOn = !!(anon && anon.checked);
      var sendName = anonOn ? '' : String((nameInput && nameInput.value) || profile.name || '').trim().slice(0, 40);
      var met = profile.met || {};
      var pending;
      try {
        pending = window.FB.submitMessage({
          name: sendName,
          tone: anonOn ? 'neutral' : profile.tone,
          rel: profile.rel || 'general',
          metMode: met.mode || 'unknown',
          metY: met.y, metM: met.m, metD: met.d,
          anon: anonOn,
          text: text,
          lang: lang
        });
      } catch (err) {
        // لو الإرسال وقع قبل ما يرجّع promise، الزرار ميفضلش معلّق
        btn.disabled = false;
        if (label) { label.textContent = old || t('msg.cta'); }
        showNote('bad', t('msg.error'));
        return;
      }
      pending
        .then(function () {
          if (confirmBox) {
            confirmBox.hidden = false;
            var cname = document.getElementById('confirmName');
            if (cname) { cname.textContent = anonOn ? '' : sendName; }
            var form2 = document.getElementById('msgForm');
            if (form2) { form2.hidden = true; }
            confirmBox.scrollIntoView({ block: 'center', behavior: 'smooth' });
          } else {
            showNote('ok', t('msg.ok'));
          }
          if (area) { area.value = ''; }
          paintCount();
        })
        .catch(function (err) {
          var code = window.FB.errorCode(err);
          if (code === 'not-configured') { showNote('', t('msg.offline')); }
          else if (code === 'permission-denied') { showNote('bad', t('msg.permission')); }
          else { showNote('bad', t('msg.error')); }
        })
        .then(function () {
          btn.disabled = false;
          if (label) { label.textContent = old || t('msg.cta'); }
        });
    });
  }

  /* ---- toast ------------------------------------------------------------- */
  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) { return; }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  /* ---- boot -------------------------------------------------------------- */
  function boot() {
    applyLang();

    var btn = document.getElementById('langBtn');
    if (btn) {
      btn.addEventListener('click', function () {
        lang = (lang === 'ar') ? 'en' : 'ar';
        setLang(lang);
        applyLang();
        var page = document.body.getAttribute('data-page');
        if (page === 'greeting') { initGreeting(); }
        if (page === 'message') { initMessage(); }
        if (page === 'name') { initName(); }
        if (page === 'join' && window.XP) { window.XP.paintJoin(); }
      });
    }

    var page = document.body.getAttribute('data-page');
    if (page === 'name') { initName(); }
    if (page === 'greeting') { initGreeting(); }
    if (page === 'message') { initMessage(); }

    document.documentElement.setAttribute('data-motion',
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'reduced' : 'full');
  }

  window.App = {
    t: t, num: num, lang: function () { return lang; },
    getProfile: getProfile, setProfile: setProfile, toast: toast,
    greeting: function () { return (GREET[lang] || GREET.ar); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window, document);
