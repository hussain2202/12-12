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
    apiKey: "PASTE_API_KEY",
    authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
    projectId: "PASTE_PROJECT_ID",
    storageBucket: "PASTE_PROJECT_ID.appspot.com",
    messagingSenderId: "PASTE_SENDER_ID",
    appId: "PASTE_APP_ID"
  },

  // اسم الـ collection في Firestore اللي الرسائل بتتسجل فيه
  collection: "messages",

  // اختياري: لو حبيت يظهر تلميح بإيميل الأدمن في صفحة الدخول
  adminEmailHint: "",

  // إشعار واتساب بيتبعت من Cloud Function على السيرفر بس (functions/index.js)
  // ومش بيتقرأ من هنا أبدًا. سيبها زي ما هي.
  whatsappNotice: false
};
