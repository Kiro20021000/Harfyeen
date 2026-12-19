import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center sm:px-6">
        <p className="text-xl font-extrabold text-white">حرفيين</p>
        <p className="mt-1">نقدم خدماتنا داخل محافظة القاهرة فقط</p>
        <div className="mt-5">
          <SocialLinks />
        </div>
        <p className="mt-4 text-sm">© {new Date().getFullYear()} حرفيين. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}
