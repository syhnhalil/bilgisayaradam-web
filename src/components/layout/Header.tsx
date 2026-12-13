"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/data/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { Magnetic } from "@/components/ui/Magnetic";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Mobil menü açıkken arka plan karartma katmanı */}
      <AnimatePresence>
        {open && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden"
          />
        )}
      </AnimatePresence>

      <div
        className={cn(
          "relative z-50 mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-700 ease-(--ease-expo) md:px-6",
          open
            ? "mx-3 border border-white/10 bg-[#07080D]/95 shadow-[0_12px_48px_rgba(0,0,0,0.9)] backdrop-blur-2xl md:mx-auto"
            : scrolled
              ? "glass mx-3 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)] md:mx-auto"
              : "border border-transparent",
        )}
      >
        <Logo onClick={close} />

        <nav aria-label="Ana menü" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm transition-colors duration-300",
                  active ? "text-white" : "text-muted hover:text-white",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-line bg-white/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic className="hidden md:inline-block">
            <Link
              href="/araclar"
              className="group hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-void transition-shadow duration-500 hover:shadow-[0_0_30px_-4px_rgba(0,229,255,0.8)] md:inline-flex"
            >
              Ücretsiz Araçlar
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            aria-controls="mobil-menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-surface/80 text-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobil-menu"
            aria-label="Mobil menü"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-50 mx-3 mt-2 rounded-3xl border border-white/10 bg-[#07080D]/95 p-3 shadow-[0_28px_90px_rgba(0,0,0,0.95)] backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-0.5">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.035 * i }}
                >
                  <Link
                    href={link.href}
                    onClick={close}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg transition-colors",
                      isActive(pathname, link.href)
                        ? "border border-cyan/25 bg-cyan/10 text-white"
                        : "text-fg/85 hover:bg-white/[0.05] hover:text-white",
                    )}
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 text-cyan/70" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
