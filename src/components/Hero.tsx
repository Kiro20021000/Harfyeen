export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-b from-navy to-navy-700 text-white">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <p className="mx-auto mb-5 inline-block rounded-full bg-brand-orange px-5 py-1.5 text-base font-bold text-navy-900 sm:text-lg">
          أسرع خدمة في مصر
        </p>
        <h1 className="text-3xl font-extrabold leading-snug sm:text-5xl sm:leading-tight">
          كل خدمات الصيانة المنزلية في القاهرة، في مكان واحد
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
          اختار الخدمة اللي محتاجها واطلبها مباشرة عبر واتساب. هنتواصل معاك وننسق مع الحرفي المناسب.
        </p>
        <a
          href="#services"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-brand-orange px-8 py-3 text-lg font-bold text-navy-900 transition-colors hover:bg-brand-orange-dark hover:text-white"
        >
          تصفح الخدمات
        </a>
      </div>
    </section>
  );
}
