import Link from "next/link";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/config";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/site";

interface FooterProps {
  locale: Locale;
  dict: Dictionary["common"];
}

export function Footer({ locale, dict }: FooterProps) {
  const year = new Date().getFullYear();

  const companyLinks = [
    { label: dict.nav.about, href: `/${locale}/about` },
    { label: dict.nav.industries, href: `/${locale}/industries` },
    { label: dict.nav.insights, href: `/${locale}/insights` },
    { label: dict.nav.careers, href: `/${locale}/careers` },
  ];
  const serviceLinks = [
    { label: dict.nav.solutions, href: `/${locale}/solutions` },
    { label: dict.nav.academy, href: `/${locale}/academy` },
    { label: dict.nav.contact, href: `/${locale}/contact` },
  ];

  return (
    <footer className="bg-forest-3 text-cream">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href={`/${locale}`} className="font-serif text-2xl">
              AFUENI<span className="text-gold">.</span>
            </Link>
            <p className="mt-3 text-[0.8rem] font-semibold tracking-[0.14em] uppercase text-gold">
              {dict.tagline}
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">
              {dict.footer.blurb}
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h3 className="text-[0.72rem] font-bold tracking-[0.16em] uppercase text-cream/40">
              {dict.footer.company}
            </h3>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-cream/70 transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="text-[0.72rem] font-bold tracking-[0.16em] uppercase text-cream/40">
              {dict.footer.services}
            </h3>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-cream/70 transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="text-[0.72rem] font-bold tracking-[0.16em] uppercase text-cream/40">
              {dict.footer.contact}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-cream/70">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Mail size={15} className="text-gold" /> {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <MessageCircle size={15} className="text-gold" /> WhatsApp
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin size={15} className="text-gold" /> {dict.footer.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-8 text-[0.78rem] text-cream/40 md:flex-row md:items-center md:justify-between">
          <p>{dict.footer.legalName}</p>
          <p>
            © {year} AFUENI. {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
