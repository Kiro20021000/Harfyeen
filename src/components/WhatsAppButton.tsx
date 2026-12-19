import { MessageCircle } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";

interface Props {
  serviceName: string;
  label?: string;
  className?: string;
}

/** Reusable green WhatsApp action button. */
export default function WhatsAppButton({
  serviceName,
  label = "اطلب الخدمة الآن",
  className = "",
}: Props) {
  return (
    <WhatsAppLink
      serviceName={serviceName}
      className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-base font-bold text-white transition-colors hover:bg-whatsapp-dark ${className}`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {label}
    </WhatsAppLink>
  );
}
