import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Users, BadgeCheck, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/PageHero";
import { CTABanner } from "@/components/CTABanner";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return { title: dict.meta.academy.title, description: dict.meta.academy.description };
}

export default async function AcademyPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  const t = dict.academy;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        sub={t.hero.sub}
        image="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=2000&q=80&auto=format&fit=crop"
        imageAlt="Professional training session in progress"
      />

      {/* Intro */}
      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionHead eyebrow={t.intro.eyebrow} title={t.intro.title} align="center" />
            <Reveal delay={0.1}>
              <p className="mt-7 text-base leading-[1.9] text-ink/75">{t.intro.text}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Programmes */}
      <section className="bg-cream py-20 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.programmes.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.08}>
                <article
                  id={p.id}
                  className="flex h-full scroll-mt-32 flex-col rounded-3xl border border-line bg-paper p-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_rgba(10,35,24,0.28)] lg:p-9"
                >
                  <span className="font-serif text-4xl leading-none text-forest/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-5 font-serif text-[1.45rem] leading-tight text-ink">
                    {p.title}
                  </h2>
                  <p className="mt-4 text-[0.865rem] leading-[1.75] text-mist">{p.overview}</p>

                  <div className="mt-6">
                    <span className="text-[0.64rem] font-bold tracking-[0.16em] uppercase text-gold-2">
                      {t.labels.outcomes}
                    </span>
                    <ul className="mt-3 space-y-2">
                      {p.outcomes.map((o) => (
                        <li key={o} className="flex gap-2.5 text-[0.83rem] leading-relaxed text-ink/75">
                          <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-gold" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-7">
                    <div className="flex flex-col gap-2.5 border-t border-line pt-5 text-[0.82rem] text-mist">
                      <span className="inline-flex items-center gap-2.5">
                        <Clock size={14} className="text-gold-2" />
                        <strong className="font-semibold text-ink/80">{t.labels.duration}:</strong> {p.duration}
                      </span>
                      <span className="inline-flex items-center gap-2.5">
                        <Users size={14} className="text-gold-2" />
                        {p.audience}
                      </span>
                      <span className="inline-flex items-center gap-2.5">
                        <BadgeCheck size={14} className="text-gold-2" />
                        {t.labels.certText}
                      </span>
                    </div>
                    <Link
                      href={`/${locale}/contact?tab=training`}
                      className="group/enq mt-6 inline-flex items-center gap-2 text-[0.76rem] font-semibold tracking-[0.08em] uppercase text-forest"
                    >
                      <span className="link-underline">{t.labels.enquire}</span>
                      <ArrowRight size={13} className="transition-transform duration-300 group-hover/enq:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTABanner
        locale={locale}
        title={t.banner.title}
        primaryLabel={dict.common.cta.talkToAfueni}
      />
    </>
  );
}
