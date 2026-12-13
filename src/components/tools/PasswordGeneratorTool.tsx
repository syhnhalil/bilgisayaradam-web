"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Eye, EyeOff, RefreshCw, ShieldAlert, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const CHARSETS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  digits: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?",
};

const AMBIGUOUS = new Set(["0", "O", "o", "1", "l", "I", "|"]);

function cryptoRandomInt(max: number): number {
  const array = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  let val = 0;
  do {
    crypto.getRandomValues(array);
    val = array[0];
  } while (val >= limit);
  return val % max;
}

function buildPassword(
  length: number,
  opts: { lower: boolean; upper: boolean; digits: boolean; symbols: boolean; noAmbiguous: boolean },
): string {
  const groups: string[] = [];
  if (opts.lower) groups.push(CHARSETS.lower);
  if (opts.upper) groups.push(CHARSETS.upper);
  if (opts.digits) groups.push(CHARSETS.digits);
  if (opts.symbols) groups.push(CHARSETS.symbols);
  if (groups.length === 0) groups.push(CHARSETS.lower);

  const filterChars = (s: string) =>
    opts.noAmbiguous ? [...s].filter((ch) => !AMBIGUOUS.has(ch)).join("") : s;

  const filteredGroups = groups.map(filterChars).filter((g) => g.length > 0);
  const pool = filteredGroups.join("");
  if (!pool) return "";

  const chars: string[] = [];
  // Her seçili kümeden en az 1 karakter garantile
  for (const g of filteredGroups) {
    if (chars.length < length) {
      chars.push(g[cryptoRandomInt(g.length)]);
    }
  }
  while (chars.length < length) {
    chars.push(pool[cryptoRandomInt(pool.length)]);
  }
  // Fisher-Yates karıştırma
  for (let i = chars.length - 1; i > 0; i--) {
    const j = cryptoRandomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

function analyzeEntropy(pwd: string) {
  if (!pwd) {
    return {
      entropy: 0,
      poolSize: 0,
      label: "Boş",
      color: "text-muted",
      barColor: "bg-white/20",
      score: 0,
      crackTime: "Anında",
      warnings: ["Analiz için bir şifre oluşturun veya girin."],
    };
  }

  let pool = 0;
  if (/[a-z]/.test(pwd)) pool += 26;
  if (/[A-Z]/.test(pwd)) pool += 26;
  if (/[0-9]/.test(pwd)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(pwd)) pool += 32;

  const uniqueRatio = new Set(pwd).size / pwd.length;
  const effectiveLength = pwd.length * (0.65 + 0.35 * uniqueRatio);
  const entropy = Math.round(effectiveLength * Math.log2(Math.max(pool, 2)) * 10) / 10;

  // Saniyede 100 milyar (1e11) tahmin yapabilen modern GPU kümesi varsayımı
  const guesses = Math.pow(2, Math.min(entropy, 200));
  const seconds = guesses / 1e11;

  let crackTime = "1 saniyeden az";
  if (seconds >= 3.154e13) crackTime = "Milyonlarca yıl";
  else if (seconds >= 3.154e10) crackTime = `${Math.round(seconds / 3.154e7).toLocaleString("tr-TR")} yıl`;
  else if (seconds >= 3.154e7) crackTime = `${Math.round(seconds / 3.154e7)} yıl`;
  else if (seconds >= 86400) crackTime = `${Math.round(seconds / 86400)} gün`;
  else if (seconds >= 3600) crackTime = `${Math.round(seconds / 3600)} saat`;
  else if (seconds >= 60) crackTime = `${Math.round(seconds / 60)} dakika`;
  else if (seconds >= 1) crackTime = `${Math.round(seconds)} saniye`;

  const warnings: string[] = [];
  if (pwd.length < 12) warnings.push("En az 12–16 karakter uzunluk önerilir.");
  if (!/[^a-zA-Z0-9]/.test(pwd)) warnings.push("Özel sembol eklemek karakter havuzunu genişletir.");
  if (/(.)\1{2,}/.test(pwd)) warnings.push("Ardışık tekrar eden karakterler entropiyi düşürür.");

  if (entropy < 45) {
    return {
      entropy,
      poolSize: pool,
      label: "Zayıf",
      color: "text-rose-400",
      barColor: "bg-rose-500",
      score: 25,
      crackTime,
      warnings,
    };
  }
  if (entropy < 70) {
    return {
      entropy,
      poolSize: pool,
      label: "Orta",
      color: "text-amber-400",
      barColor: "bg-amber-400",
      score: 55,
      crackTime,
      warnings,
    };
  }
  if (entropy < 95) {
    return {
      entropy,
      poolSize: pool,
      label: "Güçlü",
      color: "text-emerald-400",
      barColor: "bg-emerald-400",
      score: 82,
      crackTime,
      warnings,
    };
  }
  return {
    entropy,
    poolSize: pool,
    label: "Kriptografik Güçte",
    color: "text-cyan",
    barColor: "bg-linear-to-r from-cyan to-violet",
    score: 100,
    crackTime,
    warnings,
  };
}

export function PasswordGeneratorTool() {
  const [length, setLength] = useState(20);
  const [opts, setOpts] = useState({
    lower: true,
    upper: true,
    digits: true,
    symbols: true,
    noAmbiguous: false,
  });
  const [password, setPassword] = useState("B!lg1sayar#Adam_2026$Xz9");
  const [visible, setVisible] = useState(true);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const syncHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  useEffect(() => {
    syncHeight();
    window.addEventListener("resize", syncHeight);
    return () => window.removeEventListener("resize", syncHeight);
  }, [password, visible, syncHeight]);

  const regenerate = useCallback(
    (nextLen = length, nextOpts = opts) => {
      if (typeof window === "undefined" || !window.crypto) return;
      setPassword(buildPassword(nextLen, nextOpts));
    },
    [length, opts],
  );

  const toggleOpt = (key: keyof typeof opts) => {
    const updated = { ...opts, [key]: !opts[key] };
    if (!updated.lower && !updated.upper && !updated.digits && !updated.symbols) {
      updated.lower = true;
    }
    setOpts(updated);
    regenerate(length, updated);
  };

  const analysis = useMemo(() => analyzeEntropy(password), [password]);

  const copyPassword = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      {/* Sol: Şifre Üretici */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-line bg-void p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sifre-cikti" className="font-mono text-xs text-muted">
              ÜRETİLEN VEYA TEST EDİLEN ŞİFRE
            </label>
            <span className="font-mono text-[11px] text-muted">{password.length} kr</span>
          </div>

          {/* Üst Satır: Tam genişlikte, taşmadan alt satıra kırılan şifre alanı */}
          <div className="mt-2.5 w-full rounded-xl border border-line bg-surface/60 px-3.5 py-3 focus-within:border-cyan">
            {visible ? (
              <textarea
                ref={textareaRef}
                id="sifre-cikti"
                rows={1}
                value={password}
                onChange={(e) => setPassword(e.target.value.replace(/[\r\n]+/g, ""))}
                spellCheck={false}
                autoComplete="off"
                className="block w-full resize-none overflow-hidden bg-transparent font-mono text-lg leading-relaxed break-all text-white focus:outline-none sm:text-xl"
              />
            ) : (
              <div
                id="sifre-cikti"
                aria-label="Gizlenmiş şifre"
                className="w-full font-mono text-lg leading-relaxed break-all text-white select-none sm:text-xl"
              >
                {password ? "•".repeat(password.length) : "\u00A0"}
              </div>
            )}
          </div>

          {/* Alt Satır: Aksiyon butonları ayrı satırda */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              aria-label={visible ? "Şifreyi gizle" : "Şifreyi göster"}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-surface/50 px-3.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-white"
            >
              {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              <span>{visible ? "Gizle" : "Göster"}</span>
            </button>
            <button
              type="button"
              onClick={() => regenerate()}
              aria-label="Yeni şifre üret"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-surface/50 px-3.5 text-xs font-medium text-muted transition-colors hover:border-cyan hover:text-cyan"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Yeni Şifre</span>
            </button>
            <button
              type="button"
              onClick={copyPassword}
              className="ml-auto inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-4 text-xs font-semibold text-void transition-shadow hover:shadow-[0_0_24px_rgba(0,229,255,0.65)]"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              {copied ? "Kopyalandı" : "Kopyala"}
            </button>
          </div>

          {/* Güç Çubuğu */}
          <div className="mt-4">
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={cn("h-full rounded-full transition-all duration-300", analysis.barColor)}
                style={{ width: `${analysis.score}%` }}
              />
            </div>
          </div>
        </div>

        {/* Uzunluk Ayarı */}
        <div className="rounded-2xl border border-line bg-surface/60 p-5">
          <div className="flex items-center justify-between">
            <label htmlFor="sifre-uzunluk" className="text-sm font-medium text-white">
              Şifre Uzunluğu
            </label>
            <span className="rounded-lg border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-sm text-cyan">
              {length} karakter
            </span>
          </div>
          <input
            id="sifre-uzunluk"
            type="range"
            min={8}
            max={64}
            value={length}
            onChange={(e) => {
              const val = Number(e.target.value);
              setLength(val);
              regenerate(val, opts);
            }}
            className="mt-4 h-2 w-full cursor-pointer accent-cyan"
          />
          <div className="mt-1.5 flex justify-between font-mono text-[11px] text-muted">
            <span>8</span>
            <span>16 (Önerilen)</span>
            <span>32</span>
            <span>64</span>
          </div>
        </div>

        {/* Karakter Kümeleri */}
        <div className="grid gap-3 sm:grid-cols-2">
          {(
            [
              ["lower", "Küçük Harfler (a-z)"],
              ["upper", "Büyük Harfler (A-Z)"],
              ["digits", "Rakamlar (0-9)"],
              ["symbols", "Semboller (!@#$...)"],
              ["noAmbiguous", "Benzer Karakterleri Çıkar (0/O, 1/l)"],
            ] as const
          ).map(([key, label]) => (
            <label
              key={key}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-xl border p-3.5 text-sm transition-colors",
                key === "noAmbiguous" && "sm:col-span-2",
                opts[key]
                  ? "border-cyan/50 bg-cyan/[0.07] text-white"
                  : "border-line bg-void/40 text-muted hover:border-line-strong",
              )}
            >
              <span>{label}</span>
              <input
                type="checkbox"
                checked={opts[key]}
                onChange={() => toggleOpt(key)}
                className="h-4 w-4 accent-cyan"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Sağ: Entropi & Güvenlik Analizi */}
      <div className="flex flex-col justify-between rounded-2xl border border-line bg-void/70 p-6">
        <div>
          <p className="font-mono text-xs tracking-wider text-cyan uppercase">
            GERÇEK ZAMANLI ENTROPİ ANALİZİ
          </p>
          <div className="mt-4 flex items-baseline justify-between">
            <p className={cn("font-display text-3xl font-semibold", analysis.color)}>
              {analysis.label}
            </p>
            <p className="font-mono text-sm text-white">{analysis.entropy} bit</p>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-line bg-surface p-3.5">
              <dt className="font-mono text-[11px] text-muted">KARAKTER HAVUZU</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-white">
                {analysis.poolSize} sembol
              </dd>
            </div>
            <div className="rounded-xl border border-line bg-surface p-3.5">
              <dt className="font-mono text-[11px] text-muted">TAHMİNİ KIRILMA</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-white">
                {analysis.crackTime}
              </dd>
            </div>
          </dl>

          <div className="mt-6 space-y-2.5">
            {analysis.warnings.length > 0 ? (
              analysis.warnings.map((w) => (
                <div
                  key={w}
                  className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs text-amber-200"
                >
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{w}</span>
                </div>
              ))
            ) : (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs text-emerald-200">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Harika! Şifreniz modern GPU kaba kuvvet saldırılarına karşı yüksek entropi
                  korumasına sahip.
                </span>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 border-t border-line pt-4 font-mono text-[11px] leading-relaxed text-muted">
          Gizlilik Notu: Şifre üretimi tarayıcınızın{" "}
          <code className="text-cyan">window.crypto.getRandomValues</code> API&apos;si ile yerel
          olarak yapılır; hiçbir veri ağ üzerinden gönderilmez.
        </p>
      </div>
    </div>
  );
}
