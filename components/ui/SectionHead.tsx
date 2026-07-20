import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

interface SectionHeadProps {
  eyebrow?: string;
  title: string;
  sub?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.18em] uppercase",
        tone === "dark" ? "text-gold-2" : "text-gold",
        className
      )}
    >
      <span className="inline-block h-px w-7 bg-current opacity-70" />
      {children}
    </span>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  tone = "dark",
  align = "left",
  className,
}: SectionHeadProps) {
  return (
    <Reveal
      className={cn(align === "center" && "text-center flex flex-col items-center", className)}
    >
      {eyebrow && <Eyebrow tone={tone} className="mb-5">{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "font-serif text-4xl md:text-5xl leading-[1.08] tracking-tight",
          tone === "dark" ? "text-ink" : "text-cream"
        )}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={cn(
            "mt-5 max-w-xl text-[0.95rem] leading-relaxed",
            tone === "dark" ? "text-mist" : "text-cream/65"
          )}
        >
          {sub}
        </p>
      )}
    </Reveal>
  );
}
