import Image from "next/image";
import { Entrance } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/SectionHead";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  sub?: string;
  image?: string;
  imageAlt?: string;
}

/** Interior-page hero: deep forest band, editorial serif headline. */
export function PageHero({ eyebrow, title, sub, image, imageAlt = "" }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest-3 pt-40 pb-24 lg:pt-48 lg:pb-28">
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.16]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-3/60 via-forest-3/30 to-forest-3" />
        </>
      )}
      <Container className="relative">
        <Entrance>
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
        </Entrance>
        <Entrance delay={0.08}>
          <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight text-cream md:text-6xl lg:text-7xl">
            {title}
          </h1>
        </Entrance>
        {sub && (
          <Entrance delay={0.16}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-cream/65 lg:text-lg">
              {sub}
            </p>
          </Entrance>
        )}
      </Container>
    </section>
  );
}
