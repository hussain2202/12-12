/* ==========================================================================
   12/12 — تجربة الزائر: العلاقة، تاريخ أول معرفة، النصوص، الخطاب، العدّاد.
   بتمدّ app.js من غير ما تغيّر باقي المنطق.
   ========================================================================== */
(function (window, document) {
  'use strict';

  var RELS = [
    { id: 'friend_m',     ar: 'صاحب',        en: 'Friend (male)',     sub_ar: 'صحاب',        sub_en: 'friend',      ic: '♡' },
    { id: 'friend_f',     ar: 'صاحبة',       en: 'Friend (female)',   sub_ar: 'صحاب',        sub_en: 'friend',      ic: '♡' },
    { id: 'best_m',       ar: 'أعز صاحب',    en: 'Best friend (male)',   sub_ar: 'من زمان',     sub_en: 'old friend',  ic: '★' },
    { id: 'best_f',       ar: 'أعز صاحبة',   en: 'Best friend (female)', sub_ar: 'من زمان',     sub_en: 'old friend',  ic: '★' },
    { id: 'girlfriend',   ar: 'حبيبتي',      en: 'Girlfriend',        sub_ar: 'رومانسي',     sub_en: 'romantic',    ic: '❤' },
    { id: 'special',      ar: 'شخص مميز',    en: 'Someone special',   sub_ar: 'قريب',        sub_en: 'close',       ic: '✦' },
    { id: 'acquaintance', ar: 'معرفة',       en: 'Acquaintance',      sub_ar: 'لسه بنتعرف',  sub_en: 'new',         ic: '◇' },
    { id: 'general',      ar: 'تهنئة عامة',  en: 'Just a greeting',   sub_ar: 'لأي حد',      sub_en: 'anyone',      ic: '☀' }
  ];

  function relById(id) {
    for (var i = 0; i < RELS.length; i++) { if (RELS[i].id === id) { return RELS[i]; } }
    return RELS[7];
  }
  function relTone(id) {
    if (id === 'friend_m' || id === 'best_m') { return 'male'; }
    if (id === 'friend_f' || id === 'best_f' || id === 'girlfriend') { return 'female'; }
    return 'neutral';
  }

  var COPY = {
    ar: {
      friend_m: { h: 'كل سنة وانت طيب', v: [
        'كل سنة وانت طيب يا {name}. مش هعملها كبيرة، بس بجد السنة اللي فاتت كانت أحلى بوجودك فيها. نفسي السنة الجاية نضحك أكتر ونتقابل أكتر.',
        'يا {name}، كل سنة وانت طيب. انت من الناس اللي بتخلي اليوم العادي يبقى حكاية، وده مش مجاملة. عقبال سنين وإحنا لسه بنقول نفس الكلام.'
      ] },
      friend_f: { h: 'كل سنة وانتي طيبة', v: [
        'كل سنة وانتي طيبة يا {name}. طيبتك وذوقك بيفرقوا في يوم أي حد تقابليه، وده مش كلام مجاملة. نفسي السنة الجاية تاخدي أكتر مما بتدي.',
        'يا {name}، كل سنة وانتي طيبة. في ناس بتعدي وتنسى، وانتِ من الناس اللي بتفضل. ربنا يديك سنة هادية وحلوة على قد قلبك.'
      ] },
      best_m: { h: 'كل سنة وانت طيب', v: [
        'كل سنة وانت طيب يا {name}. احنا مش بنتكلم كل يوم، بس كل مرة بنتكلم فيها بلاقي إن مفيش حاجة اتغيرت. ده مش بيحصل كتير، وده اللي مخليك غالي.',
        'يا {name}، كل سنة وانت طيب. فاكر أول مرة قعدنا نتكلم؟ لو قلتلي ساعتها إنك هتبقى الشخص اللي بكلمه في أي وقت، مكنتش هصدق. الحمد لله إنك هنا.'
      ] },
      best_f: { h: 'كل سنة وانتي طيبة', v: [
        'كل سنة وانتي طيبة يا {name}. احنا مش بنتكلم كل يوم، بس كل مرة بنتكلم فيها بلاقي إن مفيش حاجة اتغيرت. ده مش بيحصل كتير، وده اللي مخليكي غالية.',
        'يا {name}، كل سنة وانتي طيبة. فاكرة أول مرة قعدنا نتكلم؟ لو قلتلي ساعتها إنك هتبقي الشخص اللي بكلمه في أي وقت، مكنتيش هتصدقي. الحمد لله إنك هنا.'
      ] },
      girlfriend: { h: 'كل سنة وانتي طيبة', v: [
        'كل سنة وانتي طيبة يا {name}. السنة اللي فاتت كان فيها حاجات كتير، وأحلى حاجة فيها كنتِ انتي. نفسي السنة الجاية أشوفك مبسوطة أكتر، وأكون أنا السبب.',
        'يا {name}، كل سنة وانتي طيبة. مش محتاج يوم في التقويم عشان أقولك إنك أهم حد عندي، بس النهارده فرصة أقولها بصوت عالي. بحبك.'
      ] },
      special: { h: 'كل سنة بخير', v: [
        'كل سنة بخير يا {name}. في ناس بتدخل حياتنا بالهدوء وبتسيب أثر كبير، وانت من الناس دي. نفسي السنة الجاية تبقى أحلى مما تتوقع.',
        'يا {name}، كل سنة بخير. مش هقول كل اللي في دماغي، بس خليني أقول إن وجودك في السنة اللي فاتت كان من أحلى الحاجات اللي حصلتلي.'
      ] },
      acquaintance: { h: 'كل سنة بخير', v: [
        'كل سنة بخير يا {name}. معرفتنا لسه في أولها، وكل حاجة حلوة بتبدأ بخطوة زي دي. نفسي السنة الجاية تبقى سنة خير عليك.',
        'يا {name}، كل سنة بخير. مكنتش أعرفك من زمان، بس حبيت أبعتلك حاجة بسيطة في يوم زي ده. عقبال ما نبقى نعرف بعض أكتر.'
      ] },
      general: { h: 'كل سنة بخير', v: [
        'كل سنة بخير يا {name}. يوم ١٢/١٢ بيعدي عادي عند ناس كتير، بس أنا حبيت أخليه يوم فيه حاجة حلوة، وانت جزء منها. سنة سعيدة عليك.',
        'يا {name}، كل سنة بخير. أتمنى السنة الجاية تديك هدوء وضحكة كتير وحاجات حلوة من غير مقدمات. وكل سنة وانت بخير.'
      ] }
    },
    en: {
      friend_m: { h: 'Happy 12/12', v: [
        'Happy 12/12, {name}. Last year was better with you in it, and I am not just being polite. Here is to more laughing and more showing up.',
        'Happy 12/12, {name}. You are the kind of friend who makes an ordinary Tuesday worth retelling. Same time next year, same dumb jokes.'
      ] },
      friend_f: { h: 'Happy 12/12', v: [
        'Happy 12/12, {name}. Your kindness makes days easier for everyone around you, and that is not flattery. I hope next year gives you back more than you give.',
        'Happy 12/12, {name}. Plenty of people pass through; you are one of the ones who stays. Wishing you a year as gentle as you are.'
      ] },
      best_m: { h: 'Happy 12/12', v: [
        'Happy 12/12, {name}. We do not talk every day, but every time we do, nothing has changed. That is rare, and it is why you matter to me.',
        'Happy 12/12, {name}. Remember the first time we got talking? If you had told me then you would become the person I call at any hour, I would not have believed you.'
      ] },
      best_f: { h: 'Happy 12/12', v: [
        'Happy 12/12, {name}. We do not talk every day, but every time we do, nothing has changed. That is rare, and it is why you matter to me.',
        'Happy 12/12, {name}. Remember the first time we got talking? If you had told me then you would become the person I call at any hour, I would not have believed you.'
      ] },
      girlfriend: { h: 'Happy 12/12', v: [
        'Happy 12/12, {name}. A lot happened this year, and the best part of it was you. I hope next year is kinder to you, and I hope I am part of the reason.',
        'Happy 12/12, {name}. I do not need a date on the calendar to tell you you are the most important person in my life, but today is a good excuse. I love you.'
      ] },
      special: { h: 'Happy 12/12', v: [
        'Happy 12/12, {name}. Some people arrive quietly and leave a big mark. You are one of them. I hope next year turns out better than you expect.',
        'Happy 12/12, {name}. I will not say everything I am thinking, but I will say this: having you around was one of the best parts of my year.'
      ] },
      acquaintance: { h: 'Happy 12/12', v: [
        'Happy 12/12, {name}. We are still at the beginning of knowing each other, and that is fine. Every good thing starts with a small step. Have a good year.',
        'Happy 12/12, {name}. I have not known you long, but I wanted to send you something on a day like this. Here is to knowing each other better.'
      ] },
      general: { h: 'Happy 12/12', v: [
        'Happy 12/12, {name}. The date passes quietly for most people. I wanted it to carry something good, and you are part of it. Have a good year.',
        'Happy 12/12, {name}. I hope the year ahead brings you quiet, a lot of laughing, and good things that arrive without warning.'
      ] }
    }
  };

  /* ---- الخطاب: نص أطول لكل نوع علاقة ---------------------------------- */
  var LETTERS = {
    ar: {
      friend_m: 'يا {name}،\nمش كل يوم الواحد يلاقي حد يقدر يقول له الكلام ده، فخليني أستغلها.\nالسنة اللي فاتت كانت مليانة حاجات مش سهلة، وانت من الناس اللي خففتها من غير ما تطلب حاجة. ضحكتنا على أتفه حاجة، والكلام اللي بنتكلمه في نص الليل، ده كله بيفرق أكتر مما تتخيل.\n{since}\nكل سنة وانت طيب، وعقبال سنين وإحنا لسه بنتكلم.',
      friend_f: 'يا {name}،\nمش كل يوم الواحد يلاقي حد يقدر يقول له الكلام ده، فخليني أستغلها.\nالسنة اللي فاتت كانت مليانة حاجات مش سهلة، وانتِ من الناس اللي خففتيها من غير ما تطلبي حاجة. ضحكتك على أتفه حاجة، والكلام اللي بنتكلمه في نص الليل، ده كله بيفرق أكتر مما تتخيلي.\n{since}\nكل سنة وانتي طيبة، وعقبال سنين وإحنا لسه بنتكلم.',
      best_m: 'يا {name}،\nاحنا الاتنين عارفين إن الكلام مش هو اللي بينا. بينا سنين، وحاجات مش بنحكيها لحد، ومواقف كنا فيها لبعض من غير ما نتكلم.\n{since}\nالناس بتمشي، وانت لسه هنا. ده مش حاجة بعديها، ده حاجة بشكر ربنا عليها كل يوم.\nكل سنة وانت طيب يا صاحبي.',
      best_f: 'يا {name}،\nاحنا الاتنين عارفين إن الكلام مش هو اللي بينا. بينا سنين، وحاجات مش بنحكيها لحد، ومواقف كنا فيها لبعض من غير ما نتكلم.\n{since}\nالناس بتمشي، وانتِ لسه هنا. ده مش حاجة بعديها، ده حاجة بشكر ربنا عليها كل يوم.\nكل سنة وانتي طيبة يا صاحبتي.',
      girlfriend: 'يا {name}،\nمش عارف أبدأ منين، بس خليني أقول إن السنة اللي فاتت كانت أحلى بكتير عشان انتي فيها.\n{since}\nبحب تفاصيلك الصغيرة، والطريقة اللي بتضحكي بيها، وإنك بتفهميني قبل ما أتكلم. وعد مني: السنة الجاية أحاول أكون أحسن لك.\nكل سنة وانتي طيبة، وبحبك.',
      special: 'يا {name}،\nمش كل حاجة محتاجة اسم. في ناس بتقرب من غير تعريف، وبتفضل في المكان ده.\n{since}\nحبيت أقولك إن وجودك السنة اللي فاتت كان حاجة حلوة، وإنك بتعملي يوم أحسن من غير ما تعرف.\nكل سنة بخير، وسنة جاية أحلى.',
      acquaintance: 'يا {name}،\nمعرفتش أتكلم كتير، فخليني أقول البسيط.\n{since}\nالدنيا بتقرّب ناس من ناس، وأنا مبسوط إننا اتقابلنا، حتى لو لسه في الأول.\nكل سنة بخير، وعقبال ما نبقى نعرف بعض أكتر.',
      general: 'يا {name}،\nمش محتاج مناسبة كبيرة عشان أقولك حاجة حلوة.\n{since}\nأتمنى السنة الجاية تبقى أهدى عليك، وتلاقي فيها اللي بتتمناه، وتضحك كتير.\nكل سنة بخير.'
    },
    en: {
      friend_m: 'Hey {name},\nNot every day you get to say this to someone, so let me use it.\nLast year was full of things that were not easy, and you made them lighter without being asked. The laughing at nothing, the long talks late at night, all of it matters more than you think.\n{since}\nHappy 12/12. Here is to many more years of this.',
      friend_f: 'Hey {name},\nNot every day you get to say this to someone, so let me use it.\nLast year was full of things that were not easy, and you made them lighter without being asked. Your laugh at the smallest thing, the long talks late at night, all of it matters more than you think.\n{since}\nHappy 12/12. Here is to many more years of this.',
      best_m: 'Hey {name},\nWe both know words are not what we are built on. Years are, and things we do not tell anyone else, and the times we showed up without being asked.\n{since}\nPeople leave. You are still here. I do not take that for granted.\nHappy 12/12, my friend.',
      best_f: 'Hey {name},\nWe both know words are not what we are built on. Years are, and things we do not tell anyone else, and the times we showed up without being asked.\n{since}\nPeople leave. You are still here. I do not take that for granted.\nHappy 12/12, my friend.',
      girlfriend: 'Hey {name},\nI do not know where to start, so let me start here: last year was better because you were in it.\n{since}\nI love the small things about you, the way you laugh, the way you understand me before I finish a sentence. Next year I will try to be better for you.\nHappy 12/12. I love you.',
      special: 'Hey {name},\nNot everything needs a name. Some people get close without a label, and stay there.\n{since}\nI wanted to say that having you around last year was a good thing, and that you make days better without knowing it.\nHappy 12/12. Here is to a better year.',
      acquaintance: 'Hey {name},\nI do not have a lot to say yet, so I will keep it simple.\n{since}\nThe world brings people together, and I am glad we met, even if it is still early.\nHappy 12/12. Here is to knowing each other better.',
      general: 'Hey {name},\nI do not need a big occasion to say something kind.\n{since}\nI hope the year ahead is gentler on you, that you find what you are hoping for, and that you laugh a lot.\nHappy 12/12.'
    }
  };

  /* ---- helpers ---------------------------------------------------------- */
  function cfg() { return window.APP_CONFIG || {}; }
  function t(k) { return window.App ? window.App.t(k) : k; }
  function lang() { return window.App ? window.App.lang() : 'ar'; }
  function num(n) { return window.App ? window.App.num(n) : String(n); }
  function hash(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) { h = (h * 31 + str.charCodeAt(i)) | 0; }
    return Math.abs(h);
  }
  function copyFor(rel, name) {
    var pack = COPY[lang()] || COPY.ar;
    var c = pack[rel] || pack.general;
    var i = hash((name || '') + '|' + rel) % c.v.length;
    return { h: c.h, b: c.v[i].replace('{name}', name || '') };
  }

  var MONTHS_AR = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  function metDate(p) {
    if (!p || !p.met || p.met.mode === 'unknown' || !p.met.y) { return null; }
    var m = (p.met.m === null || p.met.m === undefined) ? 0 : p.met.m;
    var d = (p.met.mode === 'approx' || !p.met.d) ? 1 : p.met.d;
    return new Date(p.met.y, m, d);
  }
  function metLabel(p) {
    if (!p || !p.met || p.met.mode === 'unknown' || !p.met.y) { return ''; }
    var ar = lang() === 'ar';
    var months = ar ? MONTHS_AR : MONTHS_EN;
    if (p.met.mode === 'approx' || p.met.m === null || p.met.m === undefined) {
      return (ar ? 'حوالي ' : 'around ') + months[p.met.m || 0] + ' ' + num(p.met.y);
    }
    return num(p.met.d) + ' ' + months[p.met.m] + ' ' + num(p.met.y);
  }
  function sinceLine(p) {
    var d = metDate(p);
    if (!d) { return lang() === 'ar' ? 'الوقت بيعدي، وأنا مبسوط إنك جزء منه.' : 'Time passes, and I am glad you are part of it.'; }
    var now = new Date();
    var months = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
    if (now.getDate() < d.getDate()) { months -= 1; }
    var years = Math.floor(months / 12);
    var rest = months % 12;
    var ar = lang() === 'ar';
    var approx = p.met.mode === 'approx';
    var bits = [];
    if (years > 0) { bits.push(num(years) + (ar ? (years === 1 ? ' سنة' : ' سنين') : (years === 1 ? ' year' : ' years'))); }
    if (rest > 0) { bits.push(num(rest) + (ar ? (rest === 1 ? ' شهر' : ' شهور') : (rest === 1 ? ' month' : ' months'))); }
    if (!bits.length) { bits.push(num(0) + (ar ? ' شهر' : ' months')); }
    var joined = bits.join(ar ? ' و' : ' and ');
    var line = ar
      ? 'بقالنا ' + joined + ' مع بعض' + (approx ? ' (التاريخ تقريبي)' : '') + '.'
      : 'That is ' + joined + ' we have known each other' + (approx ? ' (approximate date)' : '') + '.';
    return line;
  }
  function letterFor(p) {
    var pack = LETTERS[lang()] || LETTERS.ar;
    var body = (pack[p.rel] || pack.general).replace('{name}', p.name || '').replace('{since}', sinceLine(p));
    return body;
  }

  /* ---- profile helpers -------------------------------------------------- */
  function profile() {
    var p = window.App ? window.App.getProfile() : { name: '', rel: 'general', met: null };
    if (!p.rel) { p.rel = 'general'; }
    if (!p.met) { p.met = { mode: 'unknown', y: null, m: null, d: null }; }
    return p;
  }
  function save(p) { if (window.App) { window.App.setProfile(p); } }

  /* ---- counter ---------------------------------------------------------- */
  var tickTimer = null;
  function paintCounter() {
    var box = document.getElementById('counter');
    if (!box) { return; }
    var p = profile();
    var d = metDate(p);
    if (!d) { box.hidden = true; return; }
    box.hidden = false;
    var ar = lang() === 'ar';
    var now = new Date();
    var months = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
    if (now.getDate() < d.getDate()) { months -= 1; }
    var years = Math.max(0, Math.floor(months / 12));
    var restM = Math.max(0, months % 12);
    var days = Math.max(0, Math.floor((now - d) / 86400000));
    var secs = Math.max(0, Math.floor((now - d) / 1000));
    var set = function (id, v) { var el = document.getElementById(id); if (el) { el.textContent = num(v); } };
    set('cYears', years); set('cMonths', restM); set('cDays', days);
    var group = function (n) {
      var s = String(n), out = '';
      while (s.length > 3) { out = (ar ? '٬' : ',') + s.slice(-3) + out; s = s.slice(0, -3); }
      return s + out;
    };
    var paintLive = function (total) {
      var el = document.getElementById('cLive');
      if (el) { el.textContent = num(group(total)) + (ar ? ' ثانية' : ' seconds'); }
    };
    paintLive(secs);
    var approx = document.getElementById('cApprox');
    if (approx) {
      approx.textContent = (p.met.mode === 'approx')
        ? (ar ? 'التاريخ تقريبي، فالعدّ تقريبي برضه.' : 'The date is approximate, so the count is approximate too.')
        : (ar ? 'من ' + metLabel(p) : 'Since ' + metLabel(p));
    }
    var lbl = document.getElementById('cTitle');
    if (lbl) { lbl.textContent = ar ? 'كل ثانية بتعدّ' : 'Every second counts'; }
    var units = ar ? ['سنوات', 'شهور', 'أيام'] : ['years', 'months', 'days'];
    ['uY', 'uM', 'uD'].forEach(function (id, ix) {
      var el = document.getElementById(id);
      if (el) { el.textContent = units[ix]; }
    });
    clearInterval(tickTimer);
    tickTimer = setInterval(function () {
      paintLive(Math.max(0, Math.floor((new Date() - d) / 1000)));
    }, 1000);
  }

  /* ---- greeting --------------------------------------------------------- */
  function paintGreeting() {
    var p = profile();
    var c = copyFor(p.rel, p.name);
    var head = document.getElementById('greetHead');
    var body = document.getElementById('greetBody');
    var nameEl = document.getElementById('greetName');
    var relEl = document.getElementById('greetRel');
    if (nameEl) { nameEl.textContent = p.name || ''; }
    if (head) { head.textContent = c.h; }
    if (body) { body.textContent = c.b; }
    if (relEl) { relEl.textContent = lang() === 'ar' ? relById(p.rel).ar : relById(p.rel).en; }
    paintCounter();
  }

  /* ---- page: first met -------------------------------------------------- */
  function initMeet() {
    var p = profile();
    var mode = (p.met && p.met.mode) || 'unknown';
    var exact = document.getElementById('metExact');
    var approx = document.getElementById('metApprox');
    var hint = document.getElementById('metHint');
    var form = document.getElementById('metForm');
    var dSel = document.getElementById('metDay');
    var mSel = document.getElementById('metMonth');
    var ySel = document.getElementById('metYear');
    var mSel2 = document.getElementById('metMonth2');
    var ySel2 = document.getElementById('metYear2');
    var nowY = new Date().getFullYear();
    var ar = lang() === 'ar';
    var months = ar ? MONTHS_AR : MONTHS_EN;

    function fill(sel, items, cur) {
      if (!sel || sel.options.length) { return; }
      items.forEach(function (it) {
        var o = document.createElement('option');
        o.value = it.v; o.textContent = it.t;
        if (String(cur) === String(it.v)) { o.selected = true; }
        sel.appendChild(o);
      });
    }
    var days = []; for (var i = 1; i <= 31; i++) { days.push({ v: i, t: num(i) }); }
    var mos = months.map(function (m, ix) { return { v: ix, t: m }; });
    var yrs = []; for (var y = nowY; y >= nowY - 30; y--) { yrs.push({ v: y, t: num(y) }); }
    fill(dSel, days, (p.met && p.met.d) || 1);
    fill(mSel, mos, (p.met && p.met.m) || 0);
    fill(ySel, yrs, (p.met && p.met.y) || nowY);
    fill(mSel2, mos, (p.met && p.met.m) || 0);
    fill(ySel2, yrs, (p.met && p.met.y) || nowY);

    function paint() {
      if (exact) { exact.hidden = mode !== 'exact'; }
      if (approx) { approx.hidden = mode !== 'approx'; }
      document.querySelectorAll('[data-met]').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-met') === mode ? 'true' : 'false');
      });
      if (hint) { hint.hidden = mode !== 'unknown'; }
    }
    document.querySelectorAll('[data-met]').forEach(function (b) {
      b.addEventListener('click', function () { mode = b.getAttribute('data-met'); paint(); });
    });
    paint();

    if (!form) { return; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var met = { mode: mode, y: null, m: null, d: null };
      if (mode === 'exact') {
        met.y = parseInt(ySel.value, 10);
        met.m = parseInt(mSel.value, 10);
        met.d = parseInt(dSel.value, 10);
      } else if (mode === 'approx') {
        met.y = parseInt(ySel2.value, 10);
        met.m = parseInt(mSel2.value, 10);
      }
      var pr = profile(); pr.met = met; save(pr);
      window.location.href = 'relations.html';
    });
  }

  /* ---- page: relations -------------------------------------------------- */
  function initRelations() {
    var p = profile();
    var sel = p.rel || '';
    var grid = document.getElementById('relGrid');
    if (grid && !grid.children.length) {
      RELS.forEach(function (r) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'pill';
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', 'false');
        b.setAttribute('data-rel', r.id);
        var ic = document.createElement('span');
        ic.className = 'ic'; ic.setAttribute('aria-hidden', 'true'); ic.textContent = r.ic;
        var lb = document.createElement('span'); lb.className = 'lb'; lb.textContent = r.ar;
        var sb = document.createElement('small'); sb.textContent = r.sub_ar;
        b.appendChild(ic); b.appendChild(lb); b.appendChild(sb);
        grid.appendChild(b);
      });
    }
    function paintLabels() {
      document.querySelectorAll('[data-rel]').forEach(function (b) {
        var r = relById(b.getAttribute('data-rel'));
        var lb = b.querySelector('.lb'); var sb = b.querySelector('small');
        if (lb) { lb.textContent = lang() === 'ar' ? r.ar : r.en; }
        if (sb) { sb.textContent = lang() === 'ar' ? r.sub_ar : r.sub_en; }
      });
    }
    paintLabels();
    document.addEventListener('app:lang', paintLabels);
    function paint() {
      document.querySelectorAll('[data-rel]').forEach(function (b) {
        b.setAttribute('aria-checked', b.getAttribute('data-rel') === sel ? 'true' : 'false');
      });
    }
    document.querySelectorAll('[data-rel]').forEach(function (b) {
      b.addEventListener('click', function () {
        sel = b.getAttribute('data-rel');
        paint();
        var pr = profile(); pr.rel = sel; pr.tone = relTone(sel); save(pr);
      });
    });
    paint();
    var form = document.getElementById('relForm');
    if (!form) { return; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var pr = profile();
      pr.rel = sel || 'general';
      pr.tone = relTone(pr.rel);
      save(pr);
      window.location.href = 'greeting.html';
    });
  }

  /* ---- page: join (name + relationship + optional date, one screen) ----- */
  var joinState = { rel: 'general', mode: 'exact' };

  function buildRelGrid(grid, sel) {
    if (!grid || grid.children.length) { return; }
    RELS.forEach(function (r) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', 'false');
      b.setAttribute('data-rel', r.id);
      var ic = document.createElement('span');
      ic.className = 'ic'; ic.setAttribute('aria-hidden', 'true'); ic.textContent = r.ic;
      var lb = document.createElement('span'); lb.className = 'lb'; lb.textContent = r.ar;
      var sb = document.createElement('small'); sb.textContent = r.sub_ar;
      b.appendChild(ic); b.appendChild(lb); b.appendChild(sb);
      grid.appendChild(b);
    });
  }
  function paintRelLabels() {
    document.querySelectorAll('[data-rel]').forEach(function (b) {
      var r = relById(b.getAttribute('data-rel'));
      var lb = b.querySelector('.lb'); var sb = b.querySelector('small');
      if (lb) { lb.textContent = lang() === 'ar' ? r.ar : r.en; }
      if (sb) { sb.textContent = lang() === 'ar' ? r.sub_ar : r.sub_en; }
    });
  }
  function paintRelChecked(sel) {
    document.querySelectorAll('[data-rel]').forEach(function (b) {
      b.setAttribute('aria-checked', b.getAttribute('data-rel') === sel ? 'true' : 'false');
    });
  }

  function initJoin() {
    var p = profile();
    var form = document.getElementById('joinForm');
    var nameInput = document.getElementById('nameInput');
    var hint = document.getElementById('joinHint');
    var grid = document.getElementById('relGrid');
    var block = document.getElementById('dateBlock');
    var toggle = document.getElementById('dateToggle');
    var skip = document.getElementById('dateSkip');
    var exact = document.getElementById('metExact');
    var approx = document.getElementById('metApprox');
    var dSel = document.getElementById('metDay');
    var mSel = document.getElementById('metMonth');
    var ySel = document.getElementById('metYear');
    var mSel2 = document.getElementById('metMonth2');
    var ySel2 = document.getElementById('metYear2');
    var nowY = new Date().getFullYear();
    var months = lang() === 'ar' ? MONTHS_AR : MONTHS_EN;

    joinState.rel = p.rel || 'general';
    joinState.mode = (p.met && p.met.mode === 'approx') ? 'approx' : 'exact';

    if (nameInput) {
      nameInput.value = p.name || '';
      nameInput.setAttribute('dir', 'auto');
    }

    /* relation cards */
    buildRelGrid(grid, joinState.rel);
    paintRelLabels();
    paintRelChecked(joinState.rel);
    document.querySelectorAll('[data-rel]').forEach(function (b) {
      b.addEventListener('click', function () {
        joinState.rel = b.getAttribute('data-rel');
        paintRelChecked(joinState.rel);
        var pr = profile(); pr.rel = joinState.rel; pr.tone = relTone(joinState.rel); save(pr);
      });
    });

    /* date selects */
    function fill(sel, items, cur) {
      if (!sel || sel.options.length) { return; }
      items.forEach(function (it) {
        var o = document.createElement('option');
        o.value = it.v; o.textContent = it.t;
        if (String(cur) === String(it.v)) { o.selected = true; }
        sel.appendChild(o);
      });
    }
    var days = []; for (var i = 1; i <= 31; i++) { days.push({ v: i, t: num(i) }); }
    var mos = months.map(function (m, ix) { return { v: ix, t: m }; });
    var yrs = []; for (var y = nowY; y >= nowY - 30; y--) { yrs.push({ v: y, t: num(y) }); }
    var pd = (p.met && p.met.y) ? p.met : {};
    fill(dSel, days, pd.d || 1);
    fill(mSel, mos, (pd.m !== null && pd.m !== undefined) ? pd.m : 0);
    fill(ySel, yrs, pd.y || nowY);
    fill(mSel2, mos, (pd.m !== null && pd.m !== undefined) ? pd.m : 0);
    fill(ySel2, yrs, pd.y || nowY);

    function paintDate() {
      if (exact) { exact.hidden = joinState.mode !== 'exact'; }
      if (approx) { approx.hidden = joinState.mode !== 'approx'; }
      document.querySelectorAll('[data-met]').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-met') === joinState.mode ? 'true' : 'false');
      });
    }
    document.querySelectorAll('[data-met]').forEach(function (b) {
      b.addEventListener('click', function () {
        joinState.mode = b.getAttribute('data-met');
        paintDate();
      });
    });
    paintDate();

    function openBlock(open) {
      if (!block) { return; }
      block.hidden = !open;
      if (toggle) { toggle.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    }
    if (toggle) {
      toggle.addEventListener('click', function () { openBlock(block ? block.hidden : false); });
    }
    if (skip) {
      skip.addEventListener('click', function () {
        var pr = profile();
        pr.met = { mode: 'unknown', y: null, m: null, d: null };
        save(pr);
        openBlock(false);
      });
    }

    var wantDate = !!(p.met && p.met.y) || /date/i.test(window.location.hash || '') || /(^|[?&])date=1/.test(window.location.search || '');
    openBlock(wantDate);

    /* one button */
    if (!form) { return; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (nameInput && nameInput.value ? nameInput.value : '').trim().replace(/\s+/g, ' ');
      if (!name) {
        if (hint) { hint.hidden = false; hint.textContent = t('join.need'); }
        if (nameInput) { nameInput.focus(); }
        return;
      }
      if (hint) { hint.hidden = true; }

      var pr = profile();
      pr.name = name.slice(0, 40);
      pr.rel = joinState.rel || 'general';
      pr.tone = relTone(pr.rel);

      var met = { mode: 'unknown', y: null, m: null, d: null };
      if (block && !block.hidden) {
        if (joinState.mode === 'exact' && ySel && mSel && dSel) {
          met = { mode: 'exact', y: parseInt(ySel.value, 10), m: parseInt(mSel.value, 10), d: parseInt(dSel.value, 10) };
        } else if (joinState.mode === 'approx' && ySel2 && mSel2) {
          met = { mode: 'approx', y: parseInt(ySel2.value, 10), m: parseInt(mSel2.value, 10), d: null };
        }
      }
      pr.met = met;
      save(pr);
      window.location.href = 'greeting.html';
    });
  }

  function paintJoin() {
    if (document.body.getAttribute('data-page') !== 'join') { return; }
    paintRelLabels();
    paintRelChecked(joinState.rel);
    /* month and numeral labels follow the language without losing what is typed */
    var months = lang() === 'ar' ? MONTHS_AR : MONTHS_EN;
    ['metMonth', 'metMonth2'].forEach(function (id) {
      var sel = document.getElementById(id);
      if (!sel) { return; }
      Array.prototype.forEach.call(sel.options, function (o, ix) {
        if (months[ix]) { o.textContent = months[ix]; }
      });
    });
    ['metDay', 'metYear', 'metYear2'].forEach(function (id) {
      var sel = document.getElementById(id);
      if (!sel) { return; }
      Array.prototype.forEach.call(sel.options, function (o) { o.textContent = num(o.value); });
    });
  }

  /* ---- page: gift ------------------------------------------------------- */
  function initGift() {
    var g = (cfg().gifts) || {};
    var box = document.getElementById('giftBox');
    var out = document.getElementById('giftOut');
    var title = document.getElementById('giftTitle');
    var body = document.getElementById('giftBody');

    function reveal() {
      var data = g.public || {};
      if (out) { out.hidden = false; }
      if (title) { title.textContent = lang() === 'ar' ? (data.title_ar || data.title || '') : (data.title_en || data.title || ''); }
      if (body) { body.textContent = lang() === 'ar' ? (data.body_ar || data.body || '') : (data.body_en || data.body || ''); }
      if (box) { box.classList.add('open'); }
    }
    if (box) { box.addEventListener('click', reveal); }
    document.addEventListener('app:lang', function () {
      if (out && !out.hidden) { reveal(); }
    });
  }

  /* ---- page: letter + memories ------------------------------------------ */
  function initLetter() {
    var p = profile();
    var env = document.getElementById('env');
    var letter = document.getElementById('letter');
    var tap = document.getElementById('envTap');
    if (letter) { letter.textContent = letterFor(p); }
    if (env) {
      env.addEventListener('click', function () {
        env.classList.add('open');
        if (letter) { letter.hidden = false; }
        if (tap) { tap.hidden = true; }
      });
    }
    var mems = (cfg().memories) || [];
    var sec = document.getElementById('memories');
    var grid = document.getElementById('memGrid');
    if (sec && grid) {
      if (!mems.length) { sec.hidden = true; }
      else {
        sec.hidden = false;
        mems.forEach(function (m) {
          var card = document.createElement('figure');
          card.className = 'mem';
          var img = document.createElement('img');
          img.src = m.img; img.alt = m.title || ''; img.loading = 'lazy';
          var cap = document.createElement('figcaption');
          cap.className = 'cap';
          cap.textContent = m.title || '';
          if (m.note) { var n = document.createElement('span'); n.className = 'dt'; n.textContent = m.note; cap.appendChild(n); }
          card.appendChild(img); card.appendChild(cap);
          grid.appendChild(card);
        });
      }
    }
  }

  /* ---- boot ------------------------------------------------------------- */
  function boot() {
    var page = document.body.getAttribute('data-page');
    if (page === 'join') { initJoin(); }
    if (page === 'meet') { initMeet(); }
    if (page === 'relations') { initRelations(); }
    if (page === 'gift') { initGift(); }
    if (page === 'letter') { initLetter(); }
    if (page === 'greeting') { paintGreeting(); }
    document.addEventListener('app:lang', function () {
      if (page === 'greeting') { paintGreeting(); }
      if (page === 'meet') { window.location.reload(); }
    });
  }

  window.XP = {
    rels: RELS, relById: relById, relTone: relTone,
    copyFor: copyFor, letterFor: letterFor, sinceLine: sinceLine,
    paintGreeting: paintGreeting, paintCounter: paintCounter, paintJoin: paintJoin,
    profile: profile, metLabel: metLabel, MONTHS_AR: MONTHS_AR, MONTHS_EN: MONTHS_EN
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window, document);
