"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { gsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** true ise doğrudan alt öğeler sırayla (stagger) görünür. */
  stagger?: boolean;
  y?: number;
  delay?: number;
}

/** ScrollTrigger ile görünür alana girdiğinde içeriği yumuşakça ortaya çıkarır. */
export function Reveal({ children, className, stagger = false, y = 48, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = stagger ? Array.from(el.children) : [el];
    if (prefersReducedMotion()) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.1,
          delay,
          ease: "expo.out",
          stagger: stagger ? 0.09 : 0,
          clearProps: "filter",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [stagger, y, delay]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
