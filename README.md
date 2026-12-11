# 12/12 — موقع الاحتفال

موقع تحية خاص، عربي RTL أساسي مع زرار تبديل للإنجليزي. الزائر بيكتب اسمه،
بيختار نبرة التحية، بيشوف تحيته، وبيقدر يبعت رسالة خاصة توصل للأدمن بس.

الفولدر ده هو الموقع كامل + إعدادات النشر. مفيش build step ومفيش npm،
يعني يفتح كملفات ثابتة ويتنشر على Firebase Hosting زي ما هو.

---

## 1) الملفات

| الملف | إيه ده |
| --- | --- |
| `index.html` | صفحة البداية |
| `join.html` | الاسم + العلاقة + تاريخ أول معرفة (اختياري) في شاشة واحدة |
| `greeting.html` | التحية (بتتغير حسب النبرة) |
| `message.html` | فورم الرسالة الخاصة |
| `admin.html` | دخول الأدمن + لوحة الرسائل |
| `config.js` | **الملف الوحيد اللي تعدّل فيه** — مفاتيح Firebase |
| `assets/css/app.css` | كل الستايل |
| `assets/css/fonts.css` | تعريف الخطوط (Tajawal / IBM Plex Sans Arabic / Cormorant / Jost) |
| `assets/js/app.js` | اللغة، الاسم، النبرة، التحية، الفورم |
| `assets/js/firebase.js` | كل التعامل مع Firebase |
| `assets/js/admin.js` | لوحة الإدارة |
| `assets/js/fx.js` | الفايروركس والجزيئات (بيتوقف لو المستخدم طالب تقليل الحركة) |
| `firestore.rules` | قواعد الأمان |
| `firebase.json` | إعدادات Hosting + Firestore + Functions |
| `functions/` | إشعار واتساب اختياري |

---

## 2) تشغيل محلي

من غير أي تثبيت، افتح `index.html` في المتصفح. كل حاجة بتشتغل ما عدا
حفظ الرسائل (لأنه محتاج Firebase).

أو من تيرمنال:

```bash
cd site
python3 -m http.server 8080
# افتح http://localhost:8080
```

---

## 3) وضع العرض (Firebase مش متظبط)

طول ما `config.js` فيه قيم `PASTE_`:

- البداية، الاسم، النبرة، التحية، والتبديل بين عربي/إنجليزي: **كلهم شغالين**.
- فورم الرسالة: بيظهر تنبيه واضح إن الإرسال مش متاح، ومش بيدّعي إن الرسالة اتبعتت.
- لوحة الإدارة: بتعرض خطوات التشغيل بدل ما تفتح.

يعني تقدر تعرض الموقع قبل ما تعمل مشروع Firebase.

---

## 4) إعداد Firebase (مرة واحدة)

1. **مشروع جديد**: <https://console.firebase.google.com> ← Add project.
2. **Firestore**: Build ← Firestore Database ← Create database ← Production mode.
3. **Authentication**: Build ← Authentication ← Get started ← Sign-in method ←
   Email/Password ← Enable.
4. **مستخدم الأدمن**: من نفس صفحة Authentication ← Users ← Add user ←
   إيميل وباسورد. ده حساب الأدمن. **مفيش باسورد مكتوب في الكود خالص.**
5. **مفاتيح الويب**: Project settings (⚙) ← General ← Your apps ← Web `</>` ←
   سجّل app ← انسخ قيم `firebaseConfig`.
6. **حطهم في `config.js`** بدل قيم `PASTE_...`:

```js
window.APP_CONFIG = {
  firebase: {
    apiKey: "AIza...",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef"
  },
  collection: "messages"
};
```

> مفاتيح الويب دي مش أسرار — Firebase بيحمي البيانات بالقواعد والـ Auth،
> مش بإخفاء الـ apiKey. اللي **ممنوع** يتحط في الموقع: Service Account key
> أو أي توكن سيرفر.

7. **انشر القواعد**:

```bash
npm i -g firebase-tools
firebase login
cd site
firebase use --add          # اختار مشروعك
firebase deploy --only firestore:rules
```

### تقييد اللوحة بحساب واحد (مستحسن)

في `firestore.rules` بدّل:

```js
allow read, delete: if request.auth != null;
```

بـ:

```js
allow read, delete: if request.auth != null && request.auth.uid == 'UID_HERE';
```

الـ UID بتاعك موجود في Authentication ← Users.

---

## 5) النشر على Hosting

```bash
cd site
firebase deploy --only hosting
```

الموقع هيطلع على `https://<project-id>.web.app`. بعد كده أي تعديل تصميم
= `firebase deploy --only hosting` تاني.

لو عايز دومين خاص: Hosting ← Add custom domain من الكونسول.

---

## 6) إشعار واتساب (اختياري)

الإشعار بيتبعت من Cloud Function على السيرفر، ومش بيتقرأ من الواجهة:

```bash
firebase functions:secrets:set WHATSAPP_TOKEN
firebase functions:secrets:set WHATSAPP_PHONE_ID
firebase functions:secrets:set ADMIN_WHATSAPP     # مثال: 201100984141
cd functions && npm install && cd ..
firebase deploy --only functions
```

لو المفاتيح مش متظبطة، الدالة بتسجّل في اللوج وترجع، والموقع بيكمل عادي.

---

## 7) الأمان — اللي متعمول واللي ممنوع

- الزائر **بس** بيعمل رسالة جديدة (create) بحدود: الاسم ≤ 80 حرف، النص ≤ 2000،
  نبرة من التلاتة، `read` لازم false، والتاريخ لازم يكون وقت السيرفر.
- قراءة/تعديل/حذف الرسائل للأدمن المسجّل بس، والتعديل مسموح على `read` لوحده.
- أي مسار تاني في Firestore مقفول.
- مفيش باسورد ولا توكن في أي ملف واجهة. الأدمن بيتعمل من Firebase Console.
- `admin.html` عليه `noindex`.

---

## 8) اللي اتاختبر فعليًا

- كل صفحة على 1440×900 وعلى 390×844: مفيش سكرول أفقي، والطول بيقعد في الشاشة.
- الرحلة كاملة: اسم + علاقة ← تحية، والنبرة بتتحدد من العلاقة اللي بيختارها الزائر.
- فورم الرسالة وFirebase مش متظبط: بيظهر تنبيه واضح، ومفيش أي ادعاء بالإرسال.
- لوحة الإدارة وFirebase مش متظبط: بتظهر خطوات التشغيل والفورم مقفول.
- تبديل اللغة: التحية واللافتات والتوقيع بيتحولوا للإنجليزي والاتجاه LTR.
- `prefers-reduced-motion`: الفايروركس والجزيئات بتتشال، والحركة بتتوقف.

اللي **مش** متختبر عندي: الإرسال الفعلي لـ Firestore، دخول الأدمن الحقيقي،
وإشعار واتساب — دول محتاجين مشروع Firebase بتاعك ومفاتيحك، ومحصلوش هنا.

---

## 9) ملاحظات تصميم

- عربي: **Tajawal** للعناوين، **IBM Plex Sans Arabic** للنص. إنجليزي:
  Cormorant Garamond + Jost.
- مفيش letter-spacing على العربي خالص (بيكسر توصيل الحروف).
- الأرقام في العربي عربية-هندية (١٢/١٢)، ما عدا علامة البراند "12/12" فبتفضل
  أرقام غربية.
- الألوان: أسود مطفي `#060608`، ذهبي شامبانيا `#e9cd8b`، تدرّج ذهبي للعناوين.
- التحية بتتبع نبرة التحية المختارة: لها / له / محايد.

## 10) حدود معروفة

- النص الإنجليزي للتحية واحد في التلات نبرات، لأن الإنجليزي مابيفرقش في المخاطبة.
- لوحة الإدارة مافيهاش حذف رسالة (مقصود في النسخة دي).
- البحث والفلترة بيشتغلوا على آخر 500 رسالة محمّلة في اللوحة.

## رحلة الزائر (النسخة الحالية)

ترحيب (index) → شاشة واحدة (join: الاسم + العلاقة + تاريخ أول معرفة اختياري) → التحية + العدّاد (greeting) → الهدية (gift) → الخطاب + الذكريات (letter) → الرسالة (message).

الصفحات القديمة `name.html` و`meet.html` و`relations.html` بقت تحويلات لـ `join.html` عشان أي لينك قديم يفضل شغال. الهدية بتفتح بضغطة واحدة من غير كلمة سر، ولو مفيش تاريخ أول معرفة العدّاد بيختفي.

- العلاقات ثمانية: صاحب، صاحبة، أعز صاحب، أعز صاحبة، حبيبتي، شخص مميز، معرفة، تهنئة عامة. النص بيتغير حسب الاختيار، ومفيش أي استنتاج جنس أو علاقة من الاسم.
- تاريخ أول معرفة: تاريخ كامل، أو شهر وسنة، أو «مش فاكر». التاريخ بيدخل في الخطاب وفي العدّاد، ولو تقريبي بيتكتب «التاريخ تقريبي».
- العدّاد بيحسب من التاريخ: سنوات / شهور / أيام + عدّاد ثواني حي.
- الهدية: `config.js` ← `gifts.public` و`gifts.secret` (وكلمة السر). الهدية العامة بتفتح لأي حد.
- الذكريات: `config.js` ← `memories`. لو فاضية القسم بيختفي لوحده.
- فورم الرسالة: اسم اختياري + «من غير اسم» + شاشة تأكيد بعد الإرسال.

## ملاحظة مهمة عن قواعد Firestore

القواعد في `firestore.rules` بسماح بالحقول الجديدة (rel, metMode, metY, metM, metD, anon). لو القواعد المنشورة على Firebase لسه النسخة القديمة، الفورم بيبعت الحقول القديمة تلقائيًا (name, tone, text, lang) وباقي البيانات بتفضل في المتصفح. عشان تتسجل كاملة:

    firebase deploy --only firestore:rules

