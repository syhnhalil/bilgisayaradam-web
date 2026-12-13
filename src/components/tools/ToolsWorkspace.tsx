"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { Braces, Calculator, Image as ImageIcon, KeyRound } from "lucide-react";
import { tools, type ToolSlug } from "@/data/tools";
import { cn } from "@/lib/utils";
import { PasswordGeneratorTool } from "./PasswordGeneratorTool";
import { JsonFormatterTool } from "./JsonFormatterTool";
import { WebpConverterTool } from "./WebpConverterTool";
import { CostCalculatorTool } from "./CostCalculatorTool";

const iconMap = {
  key: KeyRound,
  braces: Braces,
  image: ImageIcon,
  calculator: Calculator,
} as const;

function isValidSlug(val: string | null): val is ToolSlug {
  return tools.some((t) => t.slug === val);
}

export function ToolsWorkspace() {
  const searchParams = useSearchParams();
  const paramSlug = searchParams.get("arac");
  const [manualSlug, setManualSlug] = useState<ToolSlug | null>(null);
  const panelRef = useRef<HTMLElement>(null);

  const activeSlug: ToolSlug =
    manualSlug ?? (isValidSlug(paramSlug) ? paramSlug : "sifre-olusturucu");
  const activeTool = tools.find((t) => t.slug === activeSlug) ?? tools[0];

  const selectTool = (slug: ToolSlug) => {
    setManualSlug(slug);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("arac", slug);
      window.history.replaceState(null, "", url.toString());
      requestAnimationFrame(() => {
        panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  return (
    <div>
      {/* Sekme Çubuğu */}
      <div
        role="tablist"
        aria-label="Web araçları"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {tools.map((tool) => {
          const Icon = iconMap[tool.icon];
          const active = tool.slug === activeSlug;
          return (
            <button
              key={tool.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectTool(tool.slug)}
              className={cn(
                "flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-300",
                active
                  ? "border-cyan/60 bg-surface shadow-[0_0_32px_-10px_rgba(0,229,255,0.55)]"
                  : "border-line bg-surface/50 text-muted hover:border-line-strong hover:text-white",
              )}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={cn(
                    "grid h-9 w-9 place-items-center rounded-xl border",
                    active
                      ? "border-cyan/40 bg-cyan/15 text-cyan"
                      : "border-line bg-void/60 text-muted",
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                {active && (
                  <span className="rounded-full bg-cyan/15 px-2.5 py-0.5 font-mono text-[10px] text-cyan">
                    AKTİF
                  </span>
                )}
              </div>
              <span className="mt-3.5 font-display text-base font-semibold text-white">
                {tool.shortTitle}
              </span>
              <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                {tool.description}
              </span>
            </button>
          );
        })}
      </div>

      {/* Seçili Araç Çalışma Alanı */}
      <section
        ref={panelRef}
        id="aktif-arac-paneli"
        role="tabpanel"
        aria-label={activeTool.title}
        className="card mt-6 scroll-mt-24 p-6 sm:scroll-mt-28 sm:p-8 lg:p-10"
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">{activeTool.title}</h2>
            <p className="mt-1 text-sm text-muted">{activeTool.description}</p>
          </div>
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
            %100 Tarayıcı İçi · Sunucusuz
          </span>
        </div>

        {activeSlug === "sifre-olusturucu" && <PasswordGeneratorTool />}
        {activeSlug === "json-formatlayici" && <JsonFormatterTool />}
        {activeSlug === "webp-donusturucu" && <WebpConverterTool />}
        {activeSlug === "kdv-hesaplayici" && <CostCalculatorTool />}
      </section>
    </div>
  );
}
