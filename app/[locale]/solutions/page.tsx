import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/PageHero";
import { CTABanner } from "@/components/CTABanner";
import { TextLink } from "@/components/ui/Button";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return { title: dict.meta.solutions.title, description: dict.meta.solutions.description };
}

export default async function SolutionsPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  const t = dict.solutions;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        sub={t.hero.sub}
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=2000&q=80&auto=format&fit=crop"
        imageAlt="Business strategy discussion over documents"
      />

      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <div className="flex flex-col gap-20 lg:gap-24">
            {t.services.map((service, i) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-32 border-t border-line pt-14 first:border-t-0 first:pt-0"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  {/* Index + title */}
                  <Reveal className="lg:col-span-4">
                    <span className="font-serif text-5xl leading-none text-forest/10">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-5 font-serif text-3xl leading-tight text-ink lg:text-4xl">
                      {service.title}
                    </h2>
                    <div className="mt-7">
                      <TextLink href={`/${locale}/contact`}>
                        {dict.common.cta.requestConsultation}
                      </TextLink>
                    </div>
                  </Reveal>

                  {/* Challenge / Solution / Outcome */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-8">
                    {(
                      [
                        [t.labels.challenge, service.challenge, false],
                        [t.labels.solution, service.solution, false],
                        [t.labels.outcome, service.outcome, true],
                      ] as const
                    ).map(([label, text, highlight], j) => (
                      <Reveal key={label} delay={0.08 + j * 0.08}>
                        <div
                          className={
                            highlight
                              ? "flex h-full flex-col rounded-2xl bg-forest p-7"
                              : "flex h-full flex-col rounded-2xl border border-line bg-cream/60 p-7"
                          }
                        >
                          <span
                            className={
                              "text-[0.66rem] font-bold tracking-[0.16em] uppercase " +
                              (highlight ? "text-gold" : "text-gold-2")
                            }
                          >
                            {label}
                          </span>
                          <p
                            className={
                              "mt-4 text-[0.875rem] leading-[1.8] " +
                              (highlight ? "text-cream/85" : "text-ink/75")
                            }
                          >
                            {text}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </article>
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
