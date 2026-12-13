import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SplitText } from "./SplitText";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  highlight?: number[];
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-cyan uppercase",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_#00E5FF]" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  highlight,
  align = "left",
  className,
  as = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <SplitText
        as={as}
        text={title}
        highlight={highlight}
        onScroll={as === "h2"}
        className={cn(
          "mt-5 font-display font-semibold text-white",
          as === "h1" ? "text-4xl leading-[1.05] md:text-6xl lg:text-7xl" : "text-3xl leading-[1.1] md:text-5xl",
        )}
      />
      {description ? (
        <Reveal delay={0.15}>
          <p className={cn("mt-5 text-base leading-relaxed text-muted md:text-lg", align === "center" && "mx-auto")}>
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
