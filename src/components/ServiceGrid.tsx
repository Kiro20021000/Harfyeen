import { MapPin } from "lucide-react";
import { services } from "../data/services";
import ServiceCard from "./ServiceCard";

export default function ServiceGrid() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-extrabold text-navy">خدماتنا</h2>
        <p className="mt-2 flex items-center justify-center gap-2 font-semibold text-teal-600">
          <MapPin className="h-5 w-5" aria-hidden="true" />
          نقدم خدماتنا داخل محافظة القاهرة فقط
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
