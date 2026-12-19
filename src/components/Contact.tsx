import WhatsAppButton from "./WhatsAppButton";

/** The contact section uses the general maintenance service name in the message. */
const GENERAL_SERVICE = "صيانة منزلية عامة";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
      <h2 className="text-3xl font-extrabold text-navy">تواصل معنا</h2>
      <p className="mt-3 text-lg leading-relaxed text-slate-600">
        لو مش لاقي الخدمة اللي محتاجها، ابعتلنا على واتساب واحنا هنساعدك.
      </p>
      <div className="mx-auto mt-6 max-w-sm">
        <WhatsAppButton serviceName={GENERAL_SERVICE} label="تواصل معنا عبر واتساب" />
      </div>
    </section>
  );
}
