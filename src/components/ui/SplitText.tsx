"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";

interface SplitTextProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Kelime bazında vurgulanacak (gradyan) kelime indeksleri. */
  highlight?: number[];
  delay?: number;
  stagger?: number;
  /** true ise sayfa kaydırıldığında görünür olunca animasyon başlar. */
  onScroll?: boolean;
}

/**
 * Metni kelimelere bölerek her kelimeyi maskenin altından yukarı kaydıran
 * GSAP tabanlı "split-text reveal" animasyonu. Metin sunucuda render edilir (SEO dostu).
 */
export function SplitText({
  text,
  as = "h2",
  className,
  highlight = [],
  delay = 0,
  stagger = 0.06,
  onScroll = false,
}: SplitTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-split-inner]");
    if (prefersReducedMotion()) {
      gsap.set(words, { yPercent: 0, rotate: 0, opacity: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 115, rotate: 4, opacity: 0 },
        {
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          duration: 1.2,
          ease: "expo.out",
          stagger,
          delay,
          scrollTrigger: onScroll ? { trigger: el, start: "top 85%", once: true } : undefined,
        },
      );
    }, el);
    return () => ctx.revert();
  }, [delay, stagger, onScroll]);

  const words = text.split(" ");
  const Tag = as;

  return (
    <Tag ref={ref} className={cn("split-text", className)}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="split-word inline-block overflow-hidden pb-[0.12em] align-top"
        >
          <span
            data-split-inner
            className={cn(
              "inline-block will-change-transform",
              highlight.includes(i) && "text-gradient-accent",
            )}
          >
            {word}
          </span>
          {i < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </Tag>
  );
}
