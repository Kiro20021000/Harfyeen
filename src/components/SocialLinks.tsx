import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { INSTAGRAM_URL, TIKTOK_URL, whatsappProfileLink } from "../config/social";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M16.6 3a5.6 5.6 0 0 0 4.4 4.9v3.2a8.8 8.8 0 0 1-4.3-1.3v6.2a6.1 6.1 0 1 1-6.1-6.1c.3 0 .6 0 .9.1v3.3a2.9 2.9 0 1 0 2 2.7V3h3.1Z" />
    </svg>
  );
}

interface Item {
  label: string;
  href: string;
  icon: ReactNode;
}

export default function SocialLinks() {
  const items: Item[] = [
    { label: "إنستجرام", href: INSTAGRAM_URL, icon: <InstagramIcon /> },
    { label: "تيك توك", href: TIKTOK_URL, icon: <TikTokIcon /> },
    { label: "واتساب", href: whatsappProfileLink, icon: <MessageCircle className="h-6 w-6" aria-hidden="true" /> },
  ].filter((item) => item.href);

  if (items.length === 0) return null;

  return (
    <ul className="flex items-center justify-center gap-3">
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-orange hover:text-navy-900"
          >
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
