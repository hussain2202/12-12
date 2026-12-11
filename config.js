/* ==========================================================================
   12/12 — الإعدادات
   --------------------------------------------------------------------------
   ده الملف الوحيد اللي محتاج تعدّل فيه. مفيش أي مفاتيح أو أسرار في أي ملف
   تاني: كل حاجة بتتقرأ من هنا.

   إزاي تظبطه:
   1) اعمل مشروع على https://console.firebase.google.com
   2) Project settings ← General ← Your apps ← Web app (</>) ← انسخ الـ config
   3) استبدل القيم اللي تحت بالقيم بتاعتك (بدون علامات الاقتباس الزيادة)
   4) شغّل Firestore و Authentication (Email/Password) من نفس المشروع
   5) انشر القواعد:  firebase deploy --only firestore:rules

   طول ما القيم دي فيها PASTE_ الموقع بيشتغل عادي في وضع العرض:
   التجربة والتحية والتلات نبرات كلها بتشتغل، لكن فورم الرسالة بيقول
   بوضوح إن الإرسال لسه مش متظبط، ولوحة الإدارة بتوريك خطوات التشغيل.
   ========================================================================== */

window.APP_CONFIG = {
  firebase: {
    apiKey: "AIzaSyDo78ZqNpsfefcGbeDuVxpbr3PNvK1zwKg",
    authDomain: "happy-12-12.firebaseapp.com",
    projectId: "happy-12-12",
    storageBucket: "happy-12-12.firebasestorage.app",
    messagingSenderId: "265944900859",
    appId: "1:265944900859:web:bdfd1c717214132359fc5e"
  },

  // اسم الـ collection في Firestore اللي الرسائل بتتسجل فيه
  collection: "messages",

  // اختياري: لو حبيت يظهر تلميح بإيميل الأدمن في صفحة الدخول
  adminEmailHint: "2hussa2021@gmail.com",

  // إشعار واتساب بيتبعت من Cloud Function على السيرفر بس (functions/index.js)
  whatsappNotice: false,

  // ---- الهدية ----------------------------------------------------------
  // الهدية العامة بتظهر لأي حد يدوس على العلبة.
  // الهدية السرية بتظهر بس لو كتب كلمة السر الصح.
  // غيّر النصوص دي لمحتواك انت قبل النشر.
  gifts: {
    "public": {
      title_ar: "هدية ١٢/١٢",
      title_en: "The 12/12 gift",
      body_ar: "الهدية الحقيقية إنك هنا. كل سنة وانت بخير، وعقبال سنين وإحنا بنحتفل بنفس اليوم.",
      body_en: "The real gift is that you are here. Happy 12/12, and here is to many more of the same day."
    },
    secret: {
      password: "1212",
      title_ar: "الهدية المخبية",
      title_en: "The hidden gift",
      body_ar: "وصلت للسر. سيب المكان ده لصاحبه: حط هنا اللي انت عايز تقوله للشخص ده بالظبط.",
      body_en: "You found the secret. This slot is yours to fill: put here what you want to say to that person."
    }
  },

  // ---- الذكريات ---------------------------------------------------------
  // سيبها فاضية و القسم هيختفي لوحده. لما تحط صور وتواريخ، القسم هيظهر.
  // كل عنصر: { img: "assets/mem/1.jpg", title: "أول مرة", note: "مارس ٢٠٢٢" }
  memories: []
};
