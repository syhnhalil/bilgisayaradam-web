"use client";

import { useRef, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Fare konumunu CSS değişkenlerine yazarak kart üzerinde ışık efekti oluşturur. */
export function SpotlightCard({ className, children, ...props }: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div ref={ref} onPointerMove={onMove} className={cn("spotlight card", className)} {...props}>
      {children}
    </div>
  );
}
