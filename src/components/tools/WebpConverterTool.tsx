"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Download, ImagePlus, Lock, LockOpen, RefreshCw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type OutputFormat = "image/webp" | "image/jpeg" | "image/png";

const FORMAT_LABELS: Record<OutputFormat, { label: string; ext: string }> = {
  "image/webp": { label: "WebP (Önerilen)", ext: "webp" },
  "image/jpeg": { label: "JPEG", ext: "jpg" },
  "image/png": { label: "PNG (Kayıpsız)", ext: "png" },
};

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function WebpConverterTool() {
  const inputRef = useRef<HTMLInputElement>(null);
  const bitmapRef = useRef<HTMLImageElement | null>(null);

  const [sourceInfo, setSourceInfo] = useState<{
    name: string;
    origWidth: number;
    origHeight: number;
    origBytes: number;
  } | null>(null);

  const [width, setWidth] = useState(1280);
  const [height, setHeight] = useState(720);
  const [keepRatio, setKeepRatio] = useState(true);
  const [format, setFormat] = useState<OutputFormat>("image/webp");
  const [quality, setQuality] = useState(82);
  const [dragging, setDragging] = useState(false);

  const [result, setResult] = useState<{
    url: string;
    bytes: number;
    width: number;
    height: number;
  } | null>(null);

  const renderCanvas = useCallback(
    (img: HTMLImageElement, targetW: number, targetH: number, fmt: OutputFormat, q: number) => {
      const safeW = Math.max(1, Math.min(8192, Math.round(targetW)));
      const safeH = Math.max(1, Math.min(8192, Math.round(targetH)));
      const canvas = document.createElement("canvas");
      canvas.width = safeW;
      canvas.height = safeH;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (fmt === "image/jpeg") {
        ctx.fillStyle = "#050507";
        ctx.fillRect(0, 0, safeW, safeH);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, safeW, safeH);

      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const nextUrl = URL.createObjectURL(blob);
          setResult((prev) => {
            if (prev?.url) URL.revokeObjectURL(prev.url);
            return { url: nextUrl, bytes: blob.size, width: safeW, height: safeH };
          });
        },
        fmt,
        fmt === "image/png" ? undefined : q / 100,
      );
    },
    [],
  );

  useEffect(() => {
    return () => {
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [result]);

  const loadFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const readerUrl = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      URL.revokeObjectURL(readerUrl);
      bitmapRef.current = img;
      setSourceInfo({
        name: file.name.replace(/\.[^.]+$/, ""),
        origWidth: img.naturalWidth,
        origHeight: img.naturalHeight,
        origBytes: file.size,
      });
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
      renderCanvas(img, img.naturalWidth, img.naturalHeight, format, quality);
    };
    img.src = readerUrl;
  };

  const loadDemoGraphic = () => {
    const demo = document.createElement("canvas");
    demo.width = 1600;
    demo.height = 900;
    const ctx = demo.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1600, 900);
    grad.addColorStop(0, "#050507");
    grad.addColorStop(0.5, "#0F1117");
    grad.addColorStop(1, "#1e1042");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1600, 900);

    const glow = ctx.createRadialGradient(520, 420, 40, 520, 420, 520);
    glow.addColorStop(0, "rgba(0, 229, 255, 0.55)");
    glow.addColorStop(1, "rgba(0, 229, 255, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1600, 900);

    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 2;
    for (let x = 0; x < 1600; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 900);
      ctx.stroke();
    }
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 78px sans-serif";
    ctx.fillText("Bilgisayar Adam · WebP Studio", 120, 440);
    ctx.fillStyle = "#00E5FF";
    ctx.font = "36px monospace";
    ctx.fillText("1600 x 900 · HTML5 Canvas Örnek Görseli", 120, 515);

    demo.toBlob(
      (pngBlob) => {
        if (!pngBlob) return;
        const file = new File([pngBlob], "ornek-gorsel.png", { type: "image/png" });
        loadFile(file);
      },
      "image/png",
    );
  };

  const updateDimensions = (nextW: number, nextH: number, changed: "w" | "h") => {
    let w = nextW;
    let h = nextH;
    if (keepRatio && sourceInfo && sourceInfo.origWidth > 0 && sourceInfo.origHeight > 0) {
      const ratio = sourceInfo.origWidth / sourceInfo.origHeight;
      if (changed === "w") h = Math.max(1, Math.round(w / ratio));
      else w = Math.max(1, Math.round(h * ratio));
    }
    setWidth(w);
    setHeight(h);
    if (bitmapRef.current) {
      renderCanvas(bitmapRef.current, w, h, format, quality);
    }
  };

  const updateFormatOrQuality = (nextFmt: OutputFormat, nextQ: number) => {
    setFormat(nextFmt);
    setQuality(nextQ);
    if (bitmapRef.current) {
      renderCanvas(bitmapRef.current, width, height, nextFmt, nextQ);
    }
  };

  const savingsPct =
    sourceInfo && result && sourceInfo.origBytes > 0
      ? Math.round((1 - result.bytes / sourceInfo.origBytes) * 100)
      : 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
      {/* Sol: Yükleme ve Ayarlar */}
      <div className="space-y-5">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const f = e.dataTransfer.files?.[0];
            if (f) loadFile(f);
          }}
          className={cn(
            "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors",
            dragging
              ? "border-cyan bg-cyan/10"
              : "border-line-strong bg-void/60 hover:border-cyan/60",
          )}
        >
          <ImagePlus className="h-9 w-9 text-cyan" />
          <p className="mt-3 font-display text-base font-semibold text-white">
            Görseli sürükleyip bırakın veya cihazınızdan seçin
          </p>
          <p className="mt-1 text-xs text-muted">
            PNG, JPEG, WebP veya AVIF · Dosyalarınız sunucuya yüklenmez
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-full bg-white px-5 py-2 text-xs font-semibold text-void transition-shadow hover:shadow-[0_0_24px_rgba(0,229,255,0.6)]"
            >
              Dosya Seç
            </button>
            <button
              type="button"
              onClick={loadDemoGraphic}
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-xs font-medium text-white hover:border-cyan hover:text-cyan"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan" />
              Örnek Görsel Üret
            </button>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) loadFile(f);
            }}
            className="hidden"
          />
        </div>

        {/* Boyutlandırma */}
        <div className="rounded-2xl border border-line bg-surface/60 p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-white">Boyutlandırma (Piksel)</p>
            <button
              type="button"
              onClick={() => setKeepRatio((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors",
                keepRatio ? "border-cyan/40 bg-cyan/10 text-cyan" : "border-line text-muted",
              )}
            >
              {keepRatio ? <Lock className="h-3.5 w-3.5" /> : <LockOpen className="h-3.5 w-3.5" />}
              En-Boy Oranı
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="block">
              <span className="font-mono text-[11px] text-muted">GENİŞLİK (px)</span>
              <input
                type="number"
                min={1}
                max={8192}
                value={width}
                onChange={(e) => updateDimensions(Number(e.target.value) || 1, height, "w")}
                className="mt-1 w-full rounded-xl border border-line bg-void px-3.5 py-2 font-mono text-sm text-white focus:border-cyan focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[11px] text-muted">YÜKSEKLİK (px)</span>
              <input
                type="number"
                min={1}
                max={8192}
                value={height}
                onChange={(e) => updateDimensions(width, Number(e.target.value) || 1, "h")}
                className="mt-1 w-full rounded-xl border border-line bg-void px-3.5 py-2 font-mono text-sm text-white focus:border-cyan focus:outline-none"
              />
            </label>
          </div>

          {sourceInfo && (
            <div className="mt-3 flex flex-wrap gap-2">
              {[1, 0.75, 0.5].map((scale) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() =>
                    updateDimensions(
                      Math.round(sourceInfo.origWidth * scale),
                      Math.round(sourceInfo.origHeight * scale),
                      "w",
                    )
                  }
                  className="rounded-lg border border-line bg-void px-2.5 py-1 font-mono text-xs text-muted hover:border-cyan hover:text-white"
                >
                  %{Math.round(scale * 100)}
                </button>
              ))}
              <button
                type="button"
                onClick={() => updateDimensions(sourceInfo.origWidth, sourceInfo.origHeight, "w")}
                className="inline-flex items-center gap-1 rounded-lg border border-line bg-void px-2.5 py-1 font-mono text-xs text-muted hover:border-cyan hover:text-white"
              >
                <RefreshCw className="h-3 w-3" />
                Orijinal ({sourceInfo.origWidth}×{sourceInfo.origHeight})
              </button>
            </div>
          )}
        </div>

        {/* Çıktı Formatı & Kalite */}
        <div className="rounded-2xl border border-line bg-surface/60 p-5">
          <p className="text-sm font-medium text-white">Çıktı Formatı ve Sıkıştırma Kalitesi</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {(Object.keys(FORMAT_LABELS) as OutputFormat[]).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => updateFormatOrQuality(fmt, quality)}
                className={cn(
                  "rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
                  format === fmt
                    ? "border-cyan/60 bg-cyan/15 text-white"
                    : "border-line bg-void/50 text-muted hover:text-white",
                )}
              >
                {FORMAT_LABELS[fmt].label}
              </button>
            ))}
          </div>

          {format !== "image/png" && (
            <div className="mt-4">
              <div className="flex justify-between text-xs">
                <label htmlFor="gorsel-kalite" className="text-muted">
                  Kalite Seviyesi
                </label>
                <span className="font-mono text-cyan">%{quality}</span>
              </div>
              <input
                id="gorsel-kalite"
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => updateFormatOrQuality(format, Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer accent-cyan"
              />
            </div>
          )}
        </div>
      </div>

      {/* Sağ: Önizleme & Karşılaştırma */}
      <div className="flex flex-col justify-between rounded-2xl border border-line bg-void/70 p-6">
        {result && sourceInfo ? (
          <>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-cyan uppercase">ÇIKTI ÖNİZLEMESİ</span>
                <span
                  className={cn(
                    "rounded-full px-3 py-0.5 font-mono text-xs",
                    savingsPct >= 0
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-amber-500/15 text-amber-300",
                  )}
                >
                  {savingsPct >= 0 ? `%${savingsPct} daha küçük` : `%${Math.abs(savingsPct)} daha büyük`}
                </span>
              </div>

              <div className="bg-grid relative mt-4 flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface p-2">
                <Image
                  src={result.url}
                  alt="Dönüştürülmüş görsel önizlemesi"
                  width={result.width}
                  height={result.height}
                  unoptimized
                  className="max-h-full w-auto rounded-lg object-contain"
                />
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-line bg-surface p-3.5">
                  <dt className="font-mono text-muted">ORİJİNAL BOYUT</dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-white">
                    {formatBytes(sourceInfo.origBytes)}
                  </dd>
                  <dd className="font-mono text-[11px] text-muted">
                    {sourceInfo.origWidth} × {sourceInfo.origHeight} px
                  </dd>
                </div>
                <div className="rounded-xl border border-cyan/30 bg-cyan/[0.06] p-3.5">
                  <dt className="font-mono text-cyan">YENİ BOYUT ({FORMAT_LABELS[format].ext.toUpperCase()})</dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-white">
                    {formatBytes(result.bytes)}
                  </dd>
                  <dd className="font-mono text-[11px] text-muted">
                    {result.width} × {result.height} px
                  </dd>
                </div>
              </dl>
            </div>

            <a
              href={result.url}
              download={`${sourceInfo.name}-${result.width}x${result.height}.${FORMAT_LABELS[format].ext}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-void transition-shadow hover:shadow-[0_0_28px_rgba(0,229,255,0.65)]"
            >
              <Download className="h-4 w-4" />
              Dönüştürülen Görseli İndir (.{FORMAT_LABELS[format].ext})
            </a>
          </>
        ) : (
          <div className="my-auto py-12 text-center">
            <p className="font-display text-lg font-semibold text-white">
              Henüz bir görsel seçilmedi
            </p>
            <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-muted">
              Sol taraftan bir görsel yükleyin veya &ldquo;Örnek Görsel Üret&rdquo; butonuna
              tıklayarak HTML5 Canvas dönüştürücüyü anında test edin.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
