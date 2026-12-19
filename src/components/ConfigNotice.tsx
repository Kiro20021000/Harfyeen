import { TriangleAlert } from "lucide-react";
import { isWhatsAppConfigured } from "../config/whatsapp";

/** Shown only until the business WhatsApp number is configured. */
export default function ConfigNotice() {
  if (isWhatsAppConfigured) return null;

  return (
    <div
      id="config-notice"
      role="alert"
      className="border-b border-amber-300 bg-amber-100 px-4 py-3 text-amber-900"
    >
      <div className="mx-auto flex max-w-6xl items-start gap-3">
        <TriangleAlert className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
        <p className="font-semibold leading-relaxed">
          رقم واتساب النشاط لم يتم إعداده بعد، لذلك لن يتم فتح واتساب. افتح الملف{" "}
          <code dir="ltr" className="rounded bg-amber-200 px-1">
            src/config/whatsapp.ts
          </code>{" "}
          وأضف الرقم بالصيغة الدولية (مثال: 201012345678).
        </p>
      </div>
    </div>
  );
}
