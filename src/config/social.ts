import { BUSINESS_WHATSAPP_NUMBER, isWhatsAppConfigured } from "./whatsapp";

/**
 * ============================================================
 *  روابط السوشيال ميديا  |  SOCIAL MEDIA LINKS
 * ============================================================
 * Paste your full page links between the quotes, for example:
 *   "https://www.instagram.com/your_page"
 *   "https://www.tiktok.com/@your_page"
 *
 * An icon appears on the website only when its link is filled in.
 * Leave a link empty ("") to hide that icon.
 */
export const INSTAGRAM_URL = "https://www.instagram.com/your_page";
export const TIKTOK_URL = "https://www.tiktok.com/@your_page";

/**
 * WhatsApp icon link. By default it opens a plain chat with the business
 * number above. To use a different link, paste it here (it overrides the default).
 */
export const WHATSAPP_PROFILE_URL = "";

export const whatsappProfileLink: string =
  WHATSAPP_PROFILE_URL || (isWhatsAppConfigured ? `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}` : "");
