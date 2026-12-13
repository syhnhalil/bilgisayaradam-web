"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Masaüstünde imleci yumuşakça takip eden sinematik ışık halesi. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      gsap.to(el, { opacity: 1, duration: 0.4, overwrite: "auto" });
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const onLeave = () => gsap.to(el, { opacity: 0, duration: 0.4 });

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 h-[480px] w-[480px] rounded-full opacity-0 mix-blend-screen"
      style={{
        background:
          "radial-gradient(circle, rgba(0,229,255,0.09) 0%, rgba(124,58,237,0.06) 35%, transparent 70%)",
      }}
    />
  );
}
