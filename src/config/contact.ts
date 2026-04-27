/**
 * Contact channel constants — single source of truth.
 *
 * Previously the WhatsApp number was hardcoded in 4 different files
 * (Services, ChatbotPlans, Contact, WhatsAppButton). Any change to
 * the number would have meant updating all four; the i18n CTA hrefs
 * in the JSON dictionaries (faq.ctaHref) ALSO carry the number —
 * those need to be edited by hand if the number changes, since JSON
 * cannot import this module.
 *
 * If the number changes:
 *   1. Update `WHATSAPP_NUMBER` here (covers all 4 components).
 *   2. Update `faq.ctaHref` in `src/i18n/es/common.json` and
 *      `src/i18n/en/common.json` to match.
 */

/** International format, no leading `+`, ready for `wa.me/` URLs. */
export const WHATSAPP_NUMBER = '573138587389';

/** Build a `wa.me` deep link with an optional pre-filled message. */
export const buildWhatsAppHref = (message?: string): string =>
  message
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${WHATSAPP_NUMBER}`;

/**
 * Contact form submission endpoint.
 *
 * Currently configured for Formspree (free tier: 50 submissions / month,
 * delivered as email to hola@zolvion.com).
 *
 * SETUP:
 *   1. Create an account at https://formspree.io with hola@zolvion.com.
 *   2. New form → name it "Zolvion contact" → copy the endpoint URL
 *      (looks like https://formspree.io/f/abcd1234).
 *   3. Paste it below replacing the placeholder.
 *
 * If empty / placeholder, the form falls back to the WhatsApp aside
 * channel and shows a soft warning instead of pretending to submit.
 *
 * To switch providers later (Web3Forms, Resend, custom backend),
 * just replace the URL — the form sends a standard FormData POST.
 */
export const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/xqewjlzo';
