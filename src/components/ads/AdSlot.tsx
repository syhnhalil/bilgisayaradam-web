"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type AdFormat = "horizontal" | "rectangle" | "in-article";

interface AdSlotProps {
  /** AdSense panelinden alınan reklam birimi kimliği (data-ad-slot). */
  slot: string;
  format?: AdFormat;
  className?: string;
}

/**
 * CLS (Cumulative Layout Shift) oluşturmayan reklam konteyneri.
 * Yükseklik, reklam yüklenmeden önce sabit olarak rezerve edilir ve
 * `contain: layout` ile iç değişimlerin sayfayı etkilemesi engellenir.
 */
const heights: Record<AdFormat, string> = {
  horizontal: "h-[100px] md:h-[120px]",
  rectangle: "h-[280px]",
  "in-article": "h-[280px]",
};

export function AdSlot({ slot, format = "horizontal", className }: AdSlotProps) {
  const pushed = useRef(false);
  const client = siteConfig.adsenseClient;

  useEffect(() => {
    if (!client || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // Reklam engelleyici veya henüz yüklenmemiş script: sessizce yoksay.
    }
  }, [client]);

  return (
    <aside
      aria-label="Reklam"
      className={cn("my-12 w-full", className)}
      style={{ contain: "layout paint" }}
    >
      <p className="mb-2 text-center font-mono text-[10px] tracking-[0.25em] text-muted/50 uppercase">
        Reklam
      </p>
      <div
        className={cn(
          "relative mx-auto flex w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-line bg-surface/40",
          format === "horizontal" ? "max-w-[970px]" : "max-w-[336px] md:max-w-[728px]",
          heights[format],
        )}
      >
        {client ? (
          <ins
            className="adsbygoogle block h-full w-full"
            style={{ display: "block" }}
            data-ad-client={client}
            data-ad-slot={slot}
            data-ad-format={format === "horizontal" ? "horizontal" : "rectangle"}
            data-full-width-responsive="false"
          />
        ) : (
          <div className="bg-grid absolute inset-0 grid place-items-center opacity-60">
            <span className="font-mono text-xs text-muted/60">Reklam Alanı · {slot}</span>
          </div>
        )}
      </div>
    </aside>
  );
}
