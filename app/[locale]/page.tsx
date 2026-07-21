import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Users, Globe, GraduationCap, Languages, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Eyebrow, SectionHead } from "@/components/ui/SectionHead";
import { Reveal, Entrance } from "@/components/motion/Reveal";
import { CTABanner } from "@/components/CTABanner";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { articles } from "@/content/insights";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return {
    title: { absolute: dict.meta.home.title },
    description: dict.meta.home.description,
  };
}

export default async function HomePage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  const t = dict.home;

  const solutionIcons = [Globe, Users, GraduationCap, Languages];
  const solutionHrefs = [
    `/${locale}/solutions`,
    `/${locale}/solutions#recruitment`,
    `/${locale}/academy`,
    `/${locale}/solutions#language-services`,
  ];

  const dateFmt = new Intl.DateTimeFormat(locale === "pt" ? "pt-PT" : "en-GB", {
    month: "long",
    year: "numeric",
  });

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative flex min-h-svh items-end overflow-hidden bg-forest-3">
        <Image
          src="/images/hero-luanda-bay.jpg"
          alt="Luanda bay and the Marginal at dusk"
          fill
          priority
          sizes="100vw"
          // Dimmer on small screens: the tall crop lands on the brightest lit
          // buildings, and the stacked copy sits high where the scrim is weakest.
          className="object-cover opacity-[0.28] lg:opacity-[0.45]"
        />
        {/* Vertical ground. Carries legibility alone on small screens, where the
            copy spans the full width; eases off at lg where the left scrim takes over. */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-3 via-forest-3/80 to-forest-3/25 lg:via-forest-3/55" />
        {/* lg+ only: a left scrim protects the text column instead of dimming the
            whole photo, keeping the bay visible on the right. */}
        <div className="absolute inset-0 hidden lg:block lg:bg-[linear-gradient(to_right,rgba(10,35,24,0.85)_0%,rgba(10,35,24,0)_62%)]" />

        <Container className="relative pb-24 pt-44 lg:pb-32">
          <Entrance>
            <Eyebrow tone="light">{t.hero.eyebrow}</Eyebrow>
          </Entrance>
          <h1 className="mt-7 max-w-4xl font-serif text-[2.9rem] leading-[1.04] tracking-tight text-cream sm:text-6xl lg:text-[4.9rem]">
            <Entrance delay={0.08}>
              <span className="block">{t.hero.titleA}</span>
            </Entrance>
            <Entrance delay={0.18}>
              <span className="block text-gold">{t.hero.titleB}</span>
            </Entrance>
          </h1>
          <Entrance delay={0.28}>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-cream/70 lg:text-lg">
              {t.hero.sub}
            </p>
          </Entrance>
          <Entrance delay={0.38}>
            <div className="mt-11 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href={`/${locale}/contact`}>{dict.common.cta.bookConsultation}</ButtonLink>
              <ButtonLink href={`/${locale}/careers`} variant="ghost-light">
                {dict.common.cta.joinTalent}
              </ButtonLink>
            </div>
          </Entrance>
        </Container>

        {/* Scroll cue */}
        <div
          aria-hidden
          className="absolute bottom-10 right-10 hidden flex-col items-center gap-3 text-cream/40 lg:flex"
        >
          <span className="text-[0.62rem] tracking-[0.22em] uppercase [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="h-12 w-px animate-pulse bg-cream/30" />
        </div>
      </section>

      {/* ── Who we serve ─────────────────────────────────────── */}
      <section className="bg-paper py-24 lg:py-32">
        <Container>
          <SectionHead eyebrow={t.serve.eyebrow} title={t.serve.title} className="mb-14" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[
              {
                data: t.serve.business,
                icon: Building2,
                href: `/${locale}/solutions`,
                img: "/images/for-businesses.jpg",
                alt: "The Banco Nacional de Angola on Luanda's Marginal",
              },
              {
                data: t.serve.professionals,
                icon: Users,
                href: `/${locale}/careers`,
                img: "/images/for-professionals.jpg",
                alt: "Professionals meeting around a boardroom table",
              },
            ].map(({ data, icon: Icon, href, img, alt }, i) => (
              <Reveal key={data.title} delay={i * 0.1}>
                <Link
                  href={href}
                  className="group img-tint relative block overflow-hidden rounded-3xl bg-forest-3"
                  style={{ aspectRatio: "16/11" }}
                >
                  <Image
                    src={img}
                    alt={alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover opacity-60 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 lg:p-12">
                    <Icon size={26} className="mb-5 text-gold" />
                    <h3 className="font-serif text-3xl text-cream lg:text-4xl">{data.title}</h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/75">
                      {data.desc}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[0.78rem] font-semibold tracking-[0.08em] uppercase text-gold">
                      {data.cta}
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-1.5"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Solutions ────────────────────────────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <Container>
          <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-2">
            <SectionHead eyebrow={t.solutions.eyebrow} title={t.solutions.title} />
            <Reveal delay={0.1}>
              <p className="max-w-md text-[0.95rem] leading-relaxed text-mist lg:justify-self-end">
                {t.solutions.sub}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.solutions.cards.map((card, i) => {
              const Icon = solutionIcons[i];
              return (
                <Reveal key={card.title} delay={i * 0.08}>
                  <Link
                    href={solutionHrefs[i]}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-transparent hover:bg-forest hover:shadow-[0_24px_60px_-20px_rgba(10,35,24,0.45)]"
                  >
                    <div className="mb-8 flex items-center justify-between">
                      <Icon size={24} className="text-gold" />
                      <ArrowUpRight
                        size={18}
                        className="text-mist/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                      />
                    </div>
                    <h3 className="font-serif text-xl text-ink transition-colors duration-500 group-hover:text-cream">
                      {card.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-mist transition-colors duration-500 group-hover:text-cream/70">
                      {card.desc}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Why AFUENI ───────────────────────────────────────── */}
      <section className="bg-paper py-24 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHead eyebrow={t.why.eyebrow} title={t.why.title} sub={t.why.sub} />
                <Reveal delay={0.15} className="mt-8">
                  <TextLink href={`/${locale}/about`}>{dict.common.cta.learnMore}</TextLink>
                </Reveal>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              {t.why.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08}>
                  <span className="font-serif text-5xl leading-none text-forest/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mt-4 h-px w-10 bg-gold/60" />
                  <h3 className="mt-5 font-serif text-xl text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{item.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── The AFUENI Method ────────────────────────────────── */}
      <section className="bg-forest py-24 lg:py-32">
        <Container>
          <SectionHead
            eyebrow={t.method.eyebrow}
            title={t.method.title}
            sub={t.method.sub}
            tone="light"
            align="center"
            className="mb-16 items-center [&>p]:mx-auto"
          />

          {/* Desktop: horizontal timeline */}
          <div className="relative hidden lg:block">
            <div aria-hidden className="absolute left-[10%] right-[10%] top-5 h-px bg-gold/25" />
            <div className="grid grid-cols-5 gap-6">
              {t.method.steps.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.1} className="flex flex-col items-center text-center">
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold bg-forest">
                    <span className="text-[0.66rem] font-bold tracking-wider text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-lg text-cream">{step.title}</h3>
                  <p className="mt-2.5 text-[0.82rem] leading-relaxed text-cream/55">{step.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Mobile: vertical timeline */}
          <div className="flex flex-col lg:hidden">
            {t.method.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.05} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold bg-forest">
                    <span className="text-[0.6rem] font-bold text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  {i < t.method.steps.length - 1 && <div className="mt-2 w-px flex-1 bg-gold/20" />}
                </div>
                <div className="pb-9 pt-1.5">
                  <h3 className="font-serif text-lg text-cream">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/55">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Industries ───────────────────────────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHead eyebrow={t.industries.eyebrow} title={t.industries.title} sub={t.industries.sub} />
              <Reveal delay={0.15} className="mt-8">
                <TextLink href={`/${locale}/industries`}>{t.industries.cta}</TextLink>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <div className="flex flex-wrap gap-3">
                {dict.industries.items.map((ind) => (
                  <Link
                    key={ind.id}
                    href={`/${locale}/industries#${ind.id}`}
                    className="rounded-full border border-forest/20 px-5 py-2.5 text-[0.84rem] font-medium text-forest transition-all duration-300 hover:border-forest hover:bg-forest hover:text-cream"
                  >
                    {ind.title}
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Insights ─────────────────────────────────────────── */}
      <section className="bg-paper py-24 lg:py-32">
        <Container>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow={t.insights.eyebrow} title={t.insights.title} />
            <Reveal delay={0.1}>
              <TextLink href={`/${locale}/insights`}>{t.insights.cta}</TextLink>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
            {articles.slice(0, 3).map((article, i) => {
              const c = article.content[locale];
              return (
                <Reveal key={article.slug} delay={i * 0.1}>
                  <Link href={`/${locale}/insights/${article.slug}`} className="group block">
                    <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: "16/10" }}>
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-[0.68rem] font-bold tracking-[0.12em] uppercase text-gold-2">
                        {c.category}
                      </span>
                      <span className="text-[0.78rem] text-mist">{dateFmt.format(new Date(article.date))}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl leading-snug text-ink transition-colors duration-300 group-hover:text-forest">
                      {c.title}
                    </h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-mist">{c.excerpt}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <CTABanner
        locale={locale}
        eyebrow={t.banner.eyebrow}
        title={t.banner.title}
        primaryLabel={dict.common.cta.talkToAfueni}
        secondaryLabel={dict.common.cta.requestConsultation}
      />
    </>
  );
}
