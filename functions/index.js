/* ==========================================================================
   12/12 — إشعار واتساب (اختياري)
   --------------------------------------------------------------------------
   Cloud Function بتشتغل لما رسالة جديدة تتسجل في Firestore، وتبعت إشعار
   على واتساب. المفاتيح بتتقرأ من إعدادات الدالة على السيرفر بس، ومش
   موجودة في أي ملف في الواجهة.

   إزاي تشغّلها (اختياري تمامًا):
   1) اعمل WhatsApp Cloud API app من Meta وخذ:
        WHATSAPP_TOKEN        (توكن دائم)
        WHATSAPP_PHONE_ID     (Phone number ID)
        ADMIN_WHATSAPP        (رقمك بصيغة دولية بدون +، مثال 201100984141)
   2) حدّدهم كـ secrets:
        firebase functions:secrets:set WHATSAPP_TOKEN
        firebase functions:secrets:set WHATSAPP_PHONE_ID
        firebase functions:secrets:set ADMIN_WHATSAPP
   3) انشر:  firebase deploy --only functions

   لو المفاتيح مش متظبطة، الدالة بتسجّل سطر في اللوج وترجع من غير ما تعمل
   أي حاجة، والموقع بيكمل شغل عادي.
   ========================================================================== */
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const { defineSecret } = require('firebase-functions/params');
const logger = require('firebase-functions/logger');

const WHATSAPP_TOKEN = defineSecret('WHATSAPP_TOKEN');
const WHATSAPP_PHONE_ID = defineSecret('WHATSAPP_PHONE_ID');
const ADMIN_WHATSAPP = defineSecret('ADMIN_WHATSAPP');

const TEMPLATE_NAME = process.env.WHATSAPP_TEMPLATE || '';

async function sendWhatsApp({ token, phoneId, to, text }) {
  const url = `https://graph.facebook.com/v20.0/${phoneId}/messages`;
  const body = TEMPLATE_NAME
    ? {
        messaging_product: 'whatsapp',
        to,
        type: 'template',
        template: {
          name: TEMPLATE_NAME,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || 'ar' },
          components: [{ type: 'body', parameters: [{ type: 'text', text: text.slice(0, 900) }] }]
        }
      }
    : {
        messaging_product: 'whatsapp',
        to,
        type: 'text',
        text: { preview_url: false, body: text.slice(0, 4000) }
      };

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`whatsapp ${res.status}: ${detail.slice(0, 300)}`);
  }
  return res.json();
}

exports.notifyNewMessage = onDocumentCreated(
  {
    document: 'messages/{messageId}',
    secrets: [WHATSAPP_TOKEN, WHATSAPP_PHONE_ID, ADMIN_WHATSAPP],
    region: 'europe-west1'
  },
  async (event) => {
    const snap = event.data;
    if (!snap) { return; }

    const token = WHATSAPP_TOKEN.value();
    const phoneId = WHATSAPP_PHONE_ID.value();
    const to = ADMIN_WHATSAPP.value();

    if (!token || !phoneId || !to) {
      logger.info('whatsapp notice skipped: credentials not configured', {
        messageId: event.params.messageId
      });
      return;
    }

    const d = snap.data() || {};
    const name = (d.name || '').toString().slice(0, 80);
    const text = (d.text || '').toString().slice(0, 900);
    const tone = d.tone || 'neutral';

    const body = `رسالة جديدة على 12/12\nمن: ${name || 'من غير اسم'}\nالنبرة: ${tone}\n\n${text}`;

    try {
      await sendWhatsApp({ token, phoneId, to, text: body });
      logger.info('whatsapp notice sent', { messageId: event.params.messageId });
    } catch (err) {
      logger.error('whatsapp notice failed', {
        messageId: event.params.messageId,
        error: String(err && err.message ? err.message : err)
      });
    }
  }
);
