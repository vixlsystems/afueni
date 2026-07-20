import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/motion/Reveal";
import type { Locale } from "@/lib/i18n/config";

interface CTABannerProps {
  locale: Locale;
  eyebrow?: string;
  title: string;
  primaryLabel: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTABanner({
  locale,
  eyebrow,
  title,
  primaryLabel,
  secondaryLabel,
  secondaryHref,
}: CTABannerProps) {
  return (
    <section className="relative overflow-hidden bg-forest py-24 lg:py-32">
      {/* Soft radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1/2 left-1/2 h-[120%] w-[80%] -translate-x-1/2 rounded-full bg-gold/[0.07] blur-3xl"
      />
      <Container className="relative">
        <Reveal className="flex flex-col items-center text-center">
          {eyebrow && <Eyebrow tone="light" className="mb-6">{eyebrow}</Eyebrow>}
          <h2 className="max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight text-cream md:text-6xl">
            {title}
          </h2>
          <div className="mt-11 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={`/${locale}/contact`}>{primaryLabel}</ButtonLink>
            {secondaryLabel && (
              <ButtonLink
                href={secondaryHref ?? `/${locale}/contact`}
                variant="ghost-light"
                arrow={false}
              >
                {secondaryLabel}
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
