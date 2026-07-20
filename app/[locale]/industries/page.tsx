import type { Metadata } from "next";
import {
  Flame,
  Gem,
  HardHat,
  Factory,
  Landmark,
  ConciergeBell,
  HeartPulse,
  GraduationCap,
  Globe2,
  CalendarDays,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/PageHero";
import { CTABanner } from "@/components/CTABanner";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "en");
  return { title: dict.meta.industries.title, description: dict.meta.industries.description };
}

const icons = [
  Flame,
  Gem,
  HardHat,
  Factory,
  Landmark,
  ConciergeBell,
  HeartPulse,
  GraduationCap,
  Globe2,
  CalendarDays,
];

export default async function IndustriesPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  const t = dict.industries;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        sub={t.hero.sub}
        image="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=2000&q=80&auto=format&fit=crop"
        imageAlt="Industrial energy facility"
      />

      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.items.map((industry, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={industry.id} delay={(i % 2) * 0.08}>
                  <article
                    id={industry.id}
                    className="group flex h-full scroll-mt-32 flex-col rounded-3xl border border-line bg-cream/50 p-9 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-cream hover:shadow-[0_24px_60px_-28px_rgba(10,35,24,0.25)] lg:p-11"
                  >
                    <div className="flex items-start justify-between">
                      <Icon size={26} className="text-gold-2" />
                      <span className="font-serif text-3xl leading-none text-forest/10">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h2 className="mt-7 font-serif text-2xl text-ink lg:text-[1.65rem]">
                      {industry.title}
                    </h2>
                    <p className="mt-3 text-[0.9rem] leading-relaxed text-mist">{industry.desc}</p>
                    <div className="mt-7 border-t border-line pt-6">
                      <span className="text-[0.66rem] font-bold tracking-[0.16em] uppercase text-gold-2">
                        {t.how}
                      </span>
                      <p className="mt-3 text-[0.875rem] leading-[1.8] text-ink/75">
                        {industry.support}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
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
