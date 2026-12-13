"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileJson,
  Smartphone,
} from "lucide-react";
import { melodifyCatalogSample, melodifyScreens } from "@/data/melodify";
import { cn } from "@/lib/utils";

export function MelodifyInteractive() {
  const [activeIndex, setActiveIndex] = useState(1); // Varsayılan: Seviyeler (A1 -> C2) ekranı
  const [viewMode, setViewMode] = useState<"gallery" | "json">("gallery");
  const [copied, setCopied] = useState(false);

  const activeScreen = melodifyScreens[activeIndex] ?? melodifyScreens[0];

  const stepScreen = (dir: -1 | 1) => {
    const total = melodifyScreens.length;
    setActiveIndex((prev) => (prev + dir + total) % total);
  };

  const jsonPreview = useMemo(() => JSON.stringify(melodifyCatalogSample, null, 2), []);

  const copyJson = async () => {
    await navigator.clipboard.writeText(jsonPreview);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-8">
      {/* ÜST SEKME ÇUBUĞU (6 Ekran Seçici) */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {melodifyScreens.map((screen, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={screen.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setViewMode("gallery");
              }}
              aria-pressed={active}
              className={cn(
                "relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm",
                active
                  ? "border-cyan/60 bg-cyan/15 text-white shadow-[0_0_28px_-6px_rgba(0,229,255,0.65)]"
                  : "border-line bg-surface/60 text-muted hover:border-line-strong hover:text-white",
              )}
            >
              <span className="font-mono text-[11px] text-cyan">0{idx + 1}</span>
              <span>{screen.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* ANA VİTRİN: TELEFON MOCKUP + DETAY & GALERİ PANELİ */}
      <div className="grid items-center gap-10 lg:grid-cols-[370px_1fr] xl:gap-14">
        {/* İNTERAKTİF TELEFON ÇERÇEVESİ */}
        <div className="mx-auto w-full max-w-[350px]">
          <div
            className="relative rounded-[2.9rem] border border-white/15 bg-linear-to-b from-surface-2 via-surface to-void p-3 shadow-[0_32px_90px_-20px_rgba(0,229,255,0.3)]"
            style={{
              boxShadow: `0 32px 90px -22px ${activeScreen.accent}45`,
            }}
          >
            {/* Yan ses / güç tuşu detayları */}
            <span
              aria-hidden="true"
              className=" absolute top-28 -left-[3px] h-12 w-[3px] rounded-l bg-white/20"
            />
            <span
              aria-hidden="true"
              className="absolute top-44 -left-[3px] h-12 w-[3px] rounded-l bg-white/20"
            />
            <span
              aria-hidden="true"
              className="absolute top-36 -right-[3px] h-16 w-[3px] rounded-r bg-white/20"
            />

            {/* Telefon Ekranı (716x1600 gerçek uygulama görüntüsü) */}
            <div className="relative aspect-[716/1600] w-full overflow-hidden rounded-[2.25rem] border border-white/10 bg-black">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreen.id}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.015 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeScreen.src}
                    alt={activeScreen.alt}
                    width={716}
                    height={1600}
                    priority={activeIndex <= 1}
                    sizes="(max-width: 768px) 85vw, 350px"
                    className="h-full w-full object-cover select-none"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Mockup üzerinde hızlı ileri/geri okları */}
              <button
                type="button"
                onClick={() => stepScreen(-1)}
                aria-label="Önceki ekran görüntüsü"
                className="absolute top-1/2 left-2.5 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition-colors hover:border-cyan hover:text-cyan"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepScreen(1)}
                aria-label="Sonraki ekran görüntüsü"
                className="absolute top-1/2 right-2.5 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition-colors hover:border-cyan hover:text-cyan"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Alt nokta göstergesi */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {melodifyScreens.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`${sc.tabLabel} ekranını göster`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  idx === activeIndex ? "w-7 bg-cyan" : "w-2 bg-white/20 hover:bg-white/40",
                )}
              />
            ))}
          </div>
        </div>

        {/* SAĞ PANEL: AKTİF EKRAN AÇIKLAMASI, KÜÇÜK ÖNİZLEMELER & JSON KATALOG */}
        <div className="card overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
            <span className="font-mono text-xs tracking-wider text-cyan uppercase">
              {activeScreen.badge}
            </span>

            <div
              role="tablist"
              aria-label="Panel görünümü"
              className="inline-flex rounded-full border border-line bg-void p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "gallery"}
                onClick={() => setViewMode("gallery")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  viewMode === "gallery" ? "bg-white text-void" : "text-muted hover:text-white",
                )}
              >
                <Smartphone className="h-3.5 w-3.5" />
                Ekran Detayı
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "json"}
                onClick={() => setViewMode("json")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors",
                  viewMode === "json" ? "bg-white text-void" : "text-muted hover:text-white",
                )}
              >
                <FileJson className="h-3.5 w-3.5" />
                melodify-catalog
              </button>
            </div>
          </div>

          {viewMode === "gallery" ? (
            <div className="mt-6 space-y-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreen.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-display text-2xl leading-snug font-semibold text-white sm:text-3xl">
                    {activeScreen.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {activeScreen.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {activeScreen.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-fg/90">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* 6 Ekranlı Tıklanabilir Küçük Önizleme Galerisi */}
              <div className="border-t border-line pt-6">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-xs tracking-wider text-muted uppercase">
                    UYGULAMA EKRAN GALERİSİ ({activeIndex + 1} / {melodifyScreens.length})
                  </p>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => stepScreen(-1)}
                      aria-label="Önceki ekran"
                      className="grid h-8 w-8 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-cyan hover:text-cyan"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepScreen(1)}
                      aria-label="Sonraki ekran"
                      className="grid h-8 w-8 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-cyan hover:text-cyan"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {melodifyScreens.map((screen, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={screen.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={cn(
                          "group flex flex-col items-center rounded-xl border p-1.5 text-center transition-all",
                          active
                            ? "border-cyan bg-cyan/10 shadow-[0_0_20px_-6px_rgba(0,229,255,0.7)]"
                            : "border-line bg-void/60 opacity-70 hover:border-line-strong hover:opacity-100",
                        )}
                      >
                        <div className="relative aspect-[716/1600] w-full overflow-hidden rounded-lg bg-black">
                          <Image
                            src={screen.src}
                            alt={screen.alt}
                            width={716}
                            height={1600}
                            sizes="110px"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <span
                          className={cn(
                            "mt-1.5 line-clamp-1 text-[11px] font-medium",
                            active ? "text-cyan" : "text-muted",
                          )}
                        >
                          {screen.tabLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-6">
              <p className="mb-3 text-xs leading-relaxed text-muted">
                Melodify şarkı listeleri, zaman damgalı İngilizce–Türkçe dizeler, kelime kartları ve
                mini test soruları{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-cyan">
                  syhnhalil/melodify-catalog
                </code>{" "}
                yapısıyla uyumlu JSON paketleri halinde sunulur:
              </p>
              <div className="overflow-hidden rounded-2xl border border-line bg-void">
                <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5">
                  <span className="font-mono text-xs text-muted">
                    melodify-catalog/songs/b2-someone-like-you.json
                  </span>
                  <button
                    type="button"
                    onClick={copyJson}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1 font-mono text-xs text-fg transition-colors hover:border-cyan hover:text-cyan"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copied ? "Kopyalandı" : "JSON Kopyala"}
                  </button>
                </div>
                <pre className="max-h-[380px] overflow-auto p-4 font-mono text-xs leading-relaxed text-cyan/90">
                  <code>{jsonPreview}</code>
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
