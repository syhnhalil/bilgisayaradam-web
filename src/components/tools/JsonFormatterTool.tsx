"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Copy, Download, Minimize2, Sparkles, Trash2 } from "lucide-react";

const SAMPLE_JSON = `{
  "platform": "Bilgisayar Adam",
  "domain": "bilgisayaradam.com.tr",
  "urunler": [
    { "ad": "Melodify", "surum": "2.4.0", "acikKatalog": true },
    { "ad": "Web Araçları", "calismaOrtami": "client-side", "aracSayisi": 4 }
  ],
  "performans": { "cls": 0, "hedefPuan": 100 }
}`;

function sortJsonKeys(val: unknown): unknown {
  if (Array.isArray(val)) return val.map(sortJsonKeys);
  if (val !== null && typeof val === "object") {
    return Object.keys(val as Record<string, unknown>)
      .sort((a, b) => a.localeCompare(b, "tr"))
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = sortJsonKeys((val as Record<string, unknown>)[key]);
        return acc;
      }, {});
  }
  return val;
}

function locateJsonError(raw: string, message: string): string {
  const posMatch = message.match(/position\s+(\d+)/i);
  if (!posMatch) return message;
  const pos = Number(posMatch[1]);
  const head = raw.slice(0, pos);
  const lines = head.split("\n");
  const line = lines.length;
  const col = lines[lines.length - 1].length + 1;
  return `Satır ${line}, Sütun ${col}: ${message}`;
}

export function JsonFormatterTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState<2 | 4>(2);
  const [copied, setCopied] = useState(false);

  const status = useMemo(() => {
    const trimmed = input.trim();
    if (!trimmed) {
      return { valid: false, empty: true, error: "", bytes: 0, keys: 0 };
    }
    try {
      const parsed = JSON.parse(input);
      let keys = 0;
      const walk = (node: unknown) => {
        if (Array.isArray(node)) node.forEach(walk);
        else if (node && typeof node === "object") {
          const entries = Object.entries(node as Record<string, unknown>);
          keys += entries.length;
          entries.forEach(([, v]) => walk(v));
        }
      };
      walk(parsed);
      return {
        valid: true,
        empty: false,
        error: "",
        parsed,
        bytes: new TextEncoder().encode(input).length,
        keys,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Geçersiz JSON sözdizimi";
      return {
        valid: false,
        empty: false,
        error: locateJsonError(input, msg),
        bytes: new TextEncoder().encode(input).length,
        keys: 0,
      };
    }
  }, [input]);

  const formatJson = (sortKeys = false) => {
    if (!status.valid) return;
    const data = sortKeys ? sortJsonKeys(status.parsed) : status.parsed;
    setInput(JSON.stringify(data, null, indent));
  };

  const minifyJson = () => {
    if (!status.valid) return;
    setInput(JSON.stringify(status.parsed));
  };

  const copyOutput = async () => {
    if (!input) return;
    await navigator.clipboard.writeText(input);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const downloadJson = () => {
    if (!input.trim()) return;
    const blob = new Blob([input], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "veri.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Araç Çubuğu */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-void/70 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!status.valid}
            onClick={() => formatJson(false)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-void transition-shadow hover:shadow-[0_0_20px_rgba(0,229,255,0.6)] disabled:opacity-40"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Formatla ({indent} Boşluk)
          </button>
          <button
            type="button"
            disabled={!status.valid}
            onClick={() => formatJson(true)}
            className="rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-cyan disabled:opacity-40"
          >
            Anahtarları Sırala (A-Z)
          </button>
          <button
            type="button"
            disabled={!status.valid}
            onClick={minifyJson}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-cyan disabled:opacity-40"
          >
            <Minimize2 className="h-3.5 w-3.5 text-cyan" />
            Küçült (Minify)
          </button>

          <select
            aria-label="Girinti genişliği"
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value) as 2 | 4)}
            className="rounded-xl border border-line bg-surface px-3 py-2 font-mono text-xs text-white focus:border-cyan focus:outline-none"
          >
            <option value={2}>2 Boşluk</option>
            <option value={4}>4 Boşluk</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setInput(SAMPLE_JSON)}
            className="rounded-xl border border-line px-3 py-2 font-mono text-xs text-muted hover:border-line-strong hover:text-white"
          >
            Örnek Yükle
          </button>
          <button
            type="button"
            onClick={copyOutput}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 font-mono text-xs text-white hover:border-cyan hover:text-cyan"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Kopyalandı" : "Kopyala"}
          </button>
          <button
            type="button"
            onClick={downloadJson}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 font-mono text-xs text-white hover:border-cyan hover:text-cyan"
          >
            <Download className="h-3.5 w-3.5" />
            .json İndir
          </button>
          <button
            type="button"
            onClick={() => setInput("")}
            aria-label="Temizle"
            className="grid h-8 w-8 place-items-center rounded-xl border border-line text-muted hover:border-rose-500/60 hover:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Doğrulama Durum Çubuğu */}
      {!status.empty && (
        <div
          role="status"
          className={
            status.valid
              ? "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200"
              : "flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
          }
        >
          {status.valid ? (
            <>
              <span className="inline-flex items-center gap-2 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Geçerli JSON (RFC 8259 Uyumlu)
              </span>
              <span className="font-mono text-[11px] text-emerald-200/80">
                {status.keys} alan · {status.bytes.toLocaleString("tr-TR")} bayt ·{" "}
                {input.split("\n").length} satır
              </span>
            </>
          ) : (
            <>
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span className="font-mono">{status.error}</span>
            </>
          )}
        </div>
      )}

      {/* Editör Alanı */}
      <label className="block">
        <span className="sr-only">JSON Düzenleyici</span>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          rows={15}
          placeholder='{"anahtar": "değer"} şeklinde JSON verinizi yapıştırın...'
          className="w-full rounded-2xl border border-line bg-void p-4 font-mono text-xs leading-relaxed text-fg placeholder:text-muted/60 focus:border-cyan focus:outline-none sm:text-[13px]"
        />
      </label>
    </div>
  );
}
