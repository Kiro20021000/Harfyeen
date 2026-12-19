const steps = [
  "اختار الخدمة اللي محتاجها.",
  "اضغط على واتساب.",
  "ابعت اسمك وعنوانك وتفاصيل الخدمة.",
  "هنتواصل معاك وننسق مع الحرفي المناسب.",
];

export default function HowItWorks() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="mb-8 text-center text-3xl font-extrabold text-navy">كيف تطلب الخدمة؟</h2>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((text, i) => (
            <li key={text} className="flex items-start gap-4 rounded-2xl bg-slate-50 p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-orange text-lg font-extrabold text-navy-900">
                {i + 1}
              </span>
              <p className="pt-1 text-lg font-semibold leading-relaxed text-slate-700">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
