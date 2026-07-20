import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/PageHero";
import { EnquiryTabs } from "@/components/forms/EnquiryTabs";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/site";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return { title: dict.meta.contact.title, description: dict.meta.contact.description };
}

export default async function ContactPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  const t = dict.contact;

  const infoItems = [
    {
      icon: Mail,
      label: t.info.email,
      value: CONTACT_EMAIL,
      href: `mailto:${CONTACT_EMAIL}`,
    },
    {
      icon: MessageCircle,
      label: t.info.whatsapp,
      value: t.info.whatsappNote,
      href: WHATSAPP_URL,
    },
    { icon: MapPin, label: t.info.office, value: t.info.officeAddress },
    { icon: Clock, label: t.info.hours, value: t.info.hoursValue },
  ];

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} sub={t.hero.sub} />

      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Info column */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <Reveal>
                  <h2 className="font-serif text-2xl text-ink">{t.info.title}</h2>
                  <ul className="mt-8 space-y-6">
                    {infoItems.map(({ icon: Icon, label, value, href }) => (
                      <li key={label} className="flex items-start gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/[0.06]">
                          <Icon size={16} className="text-gold-2" />
                        </span>
                        <div>
                          <span className="block text-[0.68rem] font-bold tracking-[0.14em] uppercase text-mist">
                            {label}
                          </span>
                          {href ? (
                            <a
                              href={href}
                              target={href.startsWith("http") ? "_blank" : undefined}
                              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                              className="mt-1 block text-[0.92rem] font-medium text-ink transition-colors hover:text-forest"
                            >
                              {value}
                            </a>
                          ) : (
                            <span className="mt-1 block text-[0.92rem] font-medium text-ink">
                              {value}
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>

            {/* Forms */}
            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <div className="rounded-3xl border border-line bg-cream/50 p-7 lg:p-10">
                <Suspense>
                  <EnquiryTabs
                    locale={locale}
                    tabs={t.tabs}
                    forms={t.forms}
                    shared={dict.common.form}
                  />
                </Suspense>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Map */}
      <section className="bg-cream pb-24 pt-4 lg:pb-32">
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-line">
              <iframe
                title={t.map.title}
                src="https://www.google.com/maps?q=Luanda,+Angola&output=embed"
                className="h-[380px] w-full border-0 grayscale-[0.35] contrast-[0.95]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
