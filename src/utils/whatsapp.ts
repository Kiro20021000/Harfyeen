/**
 * Builds the exact prefilled WhatsApp message for a service.
 * Only the service name changes between services.
 */
export function buildServiceMessage(serviceName: string): string {
  return [
    `مرحباً، أنا عايز أطلب خدمة ${serviceName} من موقع حرفيين.`,
    "الاسم:",
    "العنوان:",
    "تفاصيل الخدمة:",
  ].join("\n");
}

/**
 * Builds an official WhatsApp click-to-chat link:
 *   https://wa.me/PHONE_NUMBER?text=ENCODED_MESSAGE
 *
 * `phone` must be international format, digits only (e.g. 201012345678).
 */
export function buildWhatsAppLink(phone: string, serviceName: string): string {
  const text = encodeURIComponent(buildServiceMessage(serviceName));
  return `https://wa.me/${phone}?text=${text}`;
}
