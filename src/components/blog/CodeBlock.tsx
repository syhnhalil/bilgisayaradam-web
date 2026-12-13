"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-line bg-void">
      <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2">
        <span className="font-mono text-[11px] tracking-wider text-muted uppercase">{lang}</span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-cyan hover:text-cyan"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? "Kopyalandı" : "Kopyala"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-fg sm:text-[13px]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
