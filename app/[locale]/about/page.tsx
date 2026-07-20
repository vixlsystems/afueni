import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/PageHero";
import { CTABanner } from "@/components/CTABanner";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return { title: dict.meta.about.title, description: dict.meta.about.description };
}

export default async function AboutPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  const t = dict.about;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        sub={t.hero.sub}
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=2000&q=80&auto=format&fit=crop"
        imageAlt="Elegant modern office interior"
      />

      {/* Why AFUENI exists */}
      <section className="bg-paper py-24 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHead eyebrow={t.why.eyebrow} title={t.why.title} />
            </div>
            <Reveal delay={0.1} className="space-y-6 lg:col-span-6 lg:col-start-7">
              <p className="text-base leading-[1.9] text-ink/80">{t.why.p1}</p>
              <p className="text-base leading-[1.9] text-ink/80">{t.why.p2}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Mission / Vision */}
      <section className="bg-cream py-24 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[t.mission, t.vision].map((block, i) => (
              <Reveal key={block.label} delay={i * 0.12}>
                <div className="flex h-full flex-col rounded-3xl bg-forest p-10 lg:p-14">
                  <Eyebrow tone="light" className="mb-8">{block.label}</Eyebrow>
                  <p className="font-serif text-2xl leading-[1.4] text-cream lg:text-[1.7rem]">
                    {block.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-paper py-24 lg:py-32">
        <Container>
          <SectionHead eyebrow={t.values.eyebrow} title={t.values.title} className="mb-14" />
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {t.values.items.map((v, i) => (
              <div key={v.title} className="bg-paper p-8 lg:p-9">
                <Reveal delay={i * 0.06}>
                  <span className="font-serif text-4xl leading-none text-forest/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-serif text-lg text-ink">{v.title}</h3>
                  <p className="mt-3 text-[0.85rem] leading-relaxed text-mist">{v.desc}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Approach */}
      <section className="bg-cream py-24 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <Reveal className="relative overflow-hidden rounded-3xl lg:col-span-5" >
              <div className="relative" style={{ aspectRatio: "4/5" }}>
                <Image
                  src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?w=1200&q=80&auto=format&fit=crop"
                  alt="Professional consultation in progress"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div className="lg:col-span-6 lg:col-start-7">
              <SectionHead eyebrow={t.approach.eyebrow} title={t.approach.title} />
              <Reveal delay={0.1} className="mt-8 space-y-6">
                <p className="text-base leading-[1.9] text-ink/80">{t.approach.p1}</p>
                <p className="text-base leading-[1.9] text-ink/80">{t.approach.p2}</p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section className="bg-paper py-24 lg:py-32">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <SectionHead
              eyebrow={t.leadership.eyebrow}
              title={t.leadership.title}
              align="center"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 text-[0.95rem] leading-relaxed text-mist">{t.leadership.text}</p>
            </Reveal>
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
