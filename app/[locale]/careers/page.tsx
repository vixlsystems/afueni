import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/PageHero";
import { TalentForm } from "@/components/forms/TalentForm";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return { title: dict.meta.careers.title, description: dict.meta.careers.description };
}

export default async function CareersPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  const t = dict.careers;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        sub={t.hero.sub}
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=2000&q=80&auto=format&fit=crop"
        imageAlt="Confident young professionals"
      />

      {/* Candidate journey */}
      <section className="bg-paper py-24 lg:py-32">
        <Container>
          <SectionHead
            eyebrow={t.journey.eyebrow}
            title={t.journey.title}
            sub={t.journey.sub}
            className="mb-16"
          />
          <div className="grid grid-cols-1 gap-x-8 gap-y-0 lg:grid-cols-2">
            {t.journey.steps.map((step, i) => (
              <Reveal key={step.title} delay={(i % 2) * 0.06}>
                <div className="group flex gap-6 border-b border-line py-7 transition-colors duration-300 hover:bg-cream/40 lg:px-4">
                  <span className="w-12 shrink-0 font-serif text-3xl leading-tight text-forest/15 transition-colors duration-300 group-hover:text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-ink">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-mist">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Registration form */}
      <section id="register" className="scroll-mt-24 bg-cream py-24 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHead eyebrow={t.form.eyebrow} title={t.form.title} sub={t.form.sub} />
              </div>
            </div>
            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <div className="rounded-3xl border border-line bg-paper p-7 lg:p-10">
                <TalentForm locale={locale} fields={t.form.fields} shared={dict.common.form} />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
