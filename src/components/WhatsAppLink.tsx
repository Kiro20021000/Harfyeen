import type { ReactNode } from "react";
import { BUSINESS_WHATSAPP_NUMBER, isWhatsAppConfigured } from "../config/whatsapp";
import { buildWhatsAppLink } from "../utils/whatsapp";

interface Props {
  /** Arabic service name used in the prefilled message. */
  serviceName: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

/**
 * Opens WhatsApp with the prefilled message for one service.
 * If the business number is not configured yet, it never opens WhatsApp:
 * it scrolls to the configuration notice instead.
 */
export default function WhatsAppLink({ serviceName, className, children, ariaLabel }: Props) {
  if (!isWhatsAppConfigured) {
    return (
      <button
        type="button"
        className={className}
        aria-label={ariaLabel}
        onClick={() =>
          document.getElementById("config-notice")?.scrollIntoView({ behavior: "smooth", block: "center" })
        }
      >
        {children}
      </button>
    );
  }

  return (
    <a
      href={buildWhatsAppLink(BUSINESS_WHATSAPP_NUMBER, serviceName)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
