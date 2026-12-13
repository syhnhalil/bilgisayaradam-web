import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { footerLinks, siteConfig } from "@/data/site";
import { Logo } from "./Logo";
import { GithubIcon } from "@/components/ui/icons";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-line bg-surface/40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan/60 to-transparent"
      />
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Yazılım, tasarım ve yapay zekanın kesiştiği noktada; ücretsiz araçlar, mobil
              uygulamalar ve derinlemesine teknoloji içerikleri üretiyoruz.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-muted">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cyan" />
                <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-cyan" />
                {siteConfig.city}
              </li>
              <li className="flex items-center gap-2.5">
                <GithubIcon className="h-4 w-4 text-cyan" />
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  github.com/syhnhalil
                </a>
              </li>
            </ul>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted/70">{title}</h2>
              <ul className="mt-5 space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-fg/80 transition-colors hover:text-cyan"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-xs text-muted md:flex-row md:items-center">
          <p>© 2026 {siteConfig.name}. Tüm hakları saklıdır.</p>
          <p className="font-mono">
            Next.js · Three.js · GSAP ile İstanbul&apos;da <span className="text-cyan">♥</span> ile
            kodlandı.
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none overflow-hidden select-none">
        <p className="text-gradient translate-y-[22%] text-center font-display text-[17vw] leading-none font-bold tracking-tighter opacity-[0.07]">
          BilgisayarAdam
        </p>
      </div>
    </footer>
  );
}
