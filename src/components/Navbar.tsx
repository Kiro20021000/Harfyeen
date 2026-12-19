const links = [
  { href: "#home", label: "الرئيسية" },
  { href: "#services", label: "خدماتنا" },
  { href: "#contact", label: "تواصل معنا" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-navy text-white shadow">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2 sm:px-6"
        aria-label="التنقل الرئيسي"
      >
        <a href="#home" className="flex min-h-11 items-center gap-2 text-2xl font-extrabold">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-orange text-lg text-navy">
            ح
          </span>
          حرفيين
        </a>

        <ul className="flex items-center gap-1 text-sm font-semibold sm:gap-3 sm:text-base">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="flex min-h-11 items-center rounded-lg px-2 hover:bg-white/10 sm:px-3"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
