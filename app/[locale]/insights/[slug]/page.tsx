import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHead";
import { Entrance, Reveal } from "@/components/motion/Reveal";
import { CTABanner } from "@/components/CTABanner";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import { articles, getArticle } from "@/content/insights";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) => articles.map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const article = getArticle(slug);
  if (!article) return {};
  const c = article.content[locale];
  return { title: c.title, description: c.excerpt };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { locale: raw, slug } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  const article = getArticle(slug);
  if (!article) notFound();

  const c = article.content[locale];
  const dateFmt = new Intl.DateTimeFormat(locale === "pt" ? "pt-PT" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const others = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Article hero */}
      <section className="relative overflow-hidden bg-forest-3 pt-40 pb-20 lg:pt-48">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-3/50 via-forest-3/30 to-forest-3" />
        <Container className="relative">
          <Entrance>
            <Link
              href={`/${locale}/insights`}
              className="mb-10 inline-flex items-center gap-2 text-[0.76rem] font-semibold tracking-[0.1em] uppercase text-cream/60 transition-colors hover:text-gold"
            >
              <ArrowLeft size={14} /> {dict.common.nav.insights}
            </Link>
          </Entrance>
          <Entrance delay={0.06}>
            <Eyebrow tone="light">{c.category}</Eyebrow>
          </Entrance>
          <Entrance delay={0.12}>
            <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight text-cream md:text-5xl lg:text-6xl">
              {c.title}
            </h1>
          </Entrance>
          <Entrance delay={0.2}>
            <p className="mt-7 text-[0.85rem] text-cream/50">
              {dict.insights.published} {dateFmt.format(new Date(article.date))} · {article.minutes}{" "}
              {dict.insights.minRead}
            </p>
          </Entrance>
        </Container>
      </section>

      {/* Body */}
      <section className="bg-paper py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <p className="font-serif text-xl leading-[1.7] text-ink/90 lg:text-[1.35rem]">
                {c.intro}
              </p>
            </Reveal>
            {c.sections.map((s, i) => (
              <Reveal key={s.heading} delay={0.05} className="mt-12">
                <div className="mb-5 flex items-baseline gap-4">
                  <span className="font-serif text-lg text-gold-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-serif text-2xl leading-snug text-ink">{s.heading}</h2>
                </div>
                <p className="text-base leading-[1.9] text-ink/75">{s.body}</p>
              </Reveal>
            ))}
            <Reveal className="mt-14 rounded-2xl border-l-2 border-gold bg-cream/70 p-8">
              <p className="font-serif text-lg leading-[1.7] text-ink/85">{c.closing}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* More articles */}
      <section className="border-t border-line bg-cream py-20">
        <Container>
          <Reveal>
            <h2 className="font-serif text-2xl text-ink">{dict.insights.moreArticles}</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-8">
            {others.map((a, i) => {
              const oc = a.content[locale];
              return (
                <Reveal key={a.slug} delay={i * 0.08}>
                  <Link href={`/${locale}/insights/${a.slug}`} className="group block">
                    <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: "16/10" }}>
                      <Image
                        src={a.image}
                        alt={a.imageAlt}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <span className="mt-4 block text-[0.68rem] font-bold tracking-[0.12em] uppercase text-gold-2">
                      {oc.category}
                    </span>
                    <h3 className="mt-2 font-serif text-lg leading-snug text-ink transition-colors duration-300 group-hover:text-forest">
                      {oc.title}
                    </h3>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <CTABanner
        locale={locale}
        title={dict.home.banner.title}
        primaryLabel={dict.common.cta.talkToAfueni}
      />
    </>
  );
}
