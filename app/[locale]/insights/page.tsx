import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/PageHero";
import { CTABanner } from "@/components/CTABanner";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { articles } from "@/content/insights";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return { title: dict.meta.insights.title, description: dict.meta.insights.description };
}

export default async function InsightsPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  const t = dict.insights;

  const dateFmt = new Intl.DateTimeFormat(locale === "pt" ? "pt-PT" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const [featured, ...rest] = articles;
  const f = featured.content[locale];

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        sub={t.hero.sub}
        image="/images/insights-banner.jpg"
        imageAlt="Colleagues reviewing reports and charts together"
      />

      <section className="bg-paper py-20 lg:py-28">
        <Container>
          {/* Featured article */}
          <Reveal>
            <Link
              href={`/${locale}/insights/${featured.slug}`}
              className="group grid grid-cols-1 gap-10 rounded-3xl border border-line bg-cream/50 p-6 transition-all duration-500 hover:bg-cream lg:grid-cols-2 lg:items-center lg:p-8"
            >
              <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: "16/10" }}>
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="pb-4 lg:pr-6">
                <div className="flex items-center gap-4 text-[0.7rem] font-bold tracking-[0.12em] uppercase">
                  <span className="text-gold-2">{f.category}</span>
                  <span className="font-medium normal-case tracking-normal text-mist">
                    {dateFmt.format(new Date(featured.date))} · {featured.minutes} {t.minRead}
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl leading-[1.15] text-ink lg:text-4xl">
                  {f.title}
                </h2>
                <p className="mt-4 text-[0.95rem] leading-[1.8] text-mist">{f.excerpt}</p>
                <span className="mt-7 inline-block text-[0.78rem] font-semibold tracking-[0.08em] uppercase text-forest">
                  <span className="link-underline">{dict.common.cta.readArticle}</span>
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Grid */}
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {rest.map((article, i) => {
              const c = article.content[locale];
              return (
                <Reveal key={article.slug} delay={i * 0.08}>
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
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-[0.68rem] font-bold tracking-[0.12em] uppercase text-gold-2">
                        {c.category}
                      </span>
                      <span className="text-[0.78rem] text-mist">
                        {article.minutes} {t.minRead}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl leading-snug text-ink transition-colors duration-300 group-hover:text-forest">
                      {c.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mist">{c.excerpt}</p>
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
