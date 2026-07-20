import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Variant = "gold" | "ghost-light" | "ghost-dark" | "forest";

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[0.8rem] font-semibold tracking-[0.06em] uppercase transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-forest-3 hover:bg-[#d3b463] hover:shadow-[0_8px_30px_rgba(194,161,77,0.35)]",
  "ghost-light":
    "border border-cream/30 text-cream hover:border-cream/70 hover:bg-cream/5",
  "ghost-dark":
    "border border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-cream",
  forest: "bg-forest text-cream hover:bg-forest-2",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "gold",
  arrow = true,
  className,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
      {arrow && (
        <ArrowRight
          size={15}
          className="transition-transform duration-300 group-hover/btn:translate-x-1"
        />
      )}
    </Link>
  );
}

/** Inline text link with sliding arrow. */
export function TextLink({
  href,
  children,
  tone = "dark",
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light" | "gold";
  className?: string;
}) {
  const tones = {
    dark: "text-forest",
    light: "text-cream",
    gold: "text-gold",
  };
  return (
    <Link
      href={href}
      className={cn(
        "group/tl inline-flex items-center gap-2 text-[0.8rem] font-semibold tracking-[0.08em] uppercase",
        tones[tone],
        className
      )}
    >
      <span className="link-underline">{children}</span>
      <ArrowRight
        size={14}
        className="transition-transform duration-300 group-hover/tl:translate-x-1"
      />
    </Link>
  );
}
