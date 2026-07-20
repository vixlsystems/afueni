"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/config";

interface NavProps {
  locale: Locale;
  dict: Dictionary["common"];
}

const routes = [
  { key: "about", path: "about" },
  { key: "solutions", path: "solutions" },
  { key: "industries", path: "industries" },
  { key: "academy", path: "academy" },
  { key: "insights", path: "insights" },
  { key: "careers", path: "careers" },
] as const;

export function Nav({ locale, dict }: NavProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const otherLocale: Locale = locale === "en" ? "pt" : "en";
  const switchedPath = pathname.replace(`/${locale}`, `/${otherLocale}`) || `/${otherLocale}`;

  const isActive = (path: string) => pathname.startsWith(`/${locale}/${path}`);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-forest-3/85 backdrop-blur-xl border-b border-cream/10 py-3.5"
            : "bg-transparent py-6"
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Wordmark */}
          <Link
            href={`/${locale}`}
            className="font-serif text-[1.35rem] tracking-[0.02em] text-cream"
            aria-label="AFUENI — Home"
          >
            AFUENI<span className="text-gold">.</span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {routes.map(({ key, path }) => (
              <Link
                key={key}
                href={`/${locale}/${path}`}
                data-active={isActive(path)}
                className={cn(
                  "link-underline text-[0.8rem] font-medium tracking-[0.04em] transition-colors duration-300",
                  isActive(path) ? "text-cream" : "text-cream/70 hover:text-cream"
                )}
              >
                {dict.nav[key]}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            {/* Locale switch */}
            <Link
              href={switchedPath}
              className="text-[0.75rem] font-semibold tracking-[0.1em] text-cream/60 transition-colors hover:text-gold"
              aria-label={dict.langSwitch.label}
            >
              {locale === "en" ? dict.langSwitch.pt : dict.langSwitch.en}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="rounded-full bg-gold px-5.5 py-2.5 text-[0.72rem] font-bold tracking-[0.08em] uppercase text-forest-3 transition-all duration-300 hover:bg-[#d3b463]"
            >
              {dict.cta.bookConsultation}
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="text-cream lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-forest-3 px-6 pt-28 pb-10 lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {[{ key: "home" as const, path: "" }, ...routes].map(({ key, path }, i) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={`/${locale}${path ? `/${path}` : ""}`}
                    className="block py-3 font-serif text-3xl text-cream/90 transition-colors hover:text-gold"
                  >
                    {dict.nav[key]}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex items-center justify-between border-t border-cream/10 pt-6"
            >
              <Link
                href={`/${locale}/contact`}
                className="rounded-full bg-gold px-6 py-3 text-[0.75rem] font-bold tracking-[0.08em] uppercase text-forest-3"
              >
                {dict.cta.bookConsultation}
              </Link>
              <Link
                href={switchedPath}
                className="text-sm font-semibold tracking-[0.1em] text-cream/60"
              >
                {locale === "en" ? "Português" : "English"}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
