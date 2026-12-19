/**
 * ============================================================
 *  رقم واتساب النشاط  |  BUSINESS WHATSAPP NUMBER
 * ============================================================
 *
 * Put the business WhatsApp number below, in INTERNATIONAL format,
 * DIGITS ONLY (no +, no spaces, no dashes), including the country code.
 *
 * Egypt's country code is 20.
 * To convert a local number that starts with 01:
 *   1) remove the first 0
 *   2) add 20 in front
 *
 *   Local:          01012345678
 *   International:  201012345678   <-- write this one
 *
 * Until a valid number is set, the website shows a configuration notice
 * and does NOT open WhatsApp.
 */
export const BUSINESS_WHATSAPP_NUMBER = "201220971851";

/** True only when the number above looks like a valid international number. */
export const isWhatsAppConfigured = /^[1-9]\d{7,14}$/.test(BUSINESS_WHATSAPP_NUMBER);

/** Number shown on the service cards (readable form, e.g. +20 101 234 5678). */
export function getDisplayNumber(): string {
  if (!isWhatsAppConfigured) return "رقم واتساب غير مُعدّ";
  const n = BUSINESS_WHATSAPP_NUMBER;
  if (n.startsWith("20") && n.length === 12) {
    return `+20 ${n.slice(2, 5)} ${n.slice(5, 8)} ${n.slice(8)}`;
  }
  return `+${n}`;
}
