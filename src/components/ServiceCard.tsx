import { Phone } from "lucide-react";
import type { Service } from "../data/services";
import { getDisplayNumber } from "../config/whatsapp";
import WhatsAppButton from "./WhatsAppButton";
import WhatsAppLink from "./WhatsAppLink";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>

      <h3 className="text-xl font-bold text-navy">
        <WhatsAppLink
          serviceName={service.name}
          className="text-start hover:text-teal-600 hover:underline"
        >
          {service.name}
        </WhatsAppLink>
      </h3>

      <p className="mt-2 flex-1 leading-relaxed text-slate-600">{service.description}</p>

      <WhatsAppLink
        serviceName={service.name}
        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy-700 hover:text-teal-600"
        ariaLabel={`رقم واتساب لطلب خدمة ${service.name}`}
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        <span dir="ltr">{getDisplayNumber()}</span>
      </WhatsAppLink>

      <WhatsAppButton serviceName={service.name} className="mt-2" />
    </article>
  );
}
