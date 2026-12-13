"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type CalcMode = "kdv" | "yazilim";

const TRY_FORMAT = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 2,
});

const MODULES = [
  { id: "ui", label: "Özel UI/UX Tasarım Sistemi", hours: 28 },
  { id: "web", label: "Next.js Web Platformu & SEO", hours: 42 },
  { id: "auth", label: "Kimlik Doğrulama & Rol Yönetimi", hours: 18 },
  { id: "payment", label: "Ödeme / Abonelik Entegrasyonu", hours: 20 },
  { id: "admin", label: "Yönetim Paneli & Raporlama", hours: 32 },
  { id: "mobile", label: "Mobil Uygulama (iOS & Android)", hours: 75 },
  { id: "ai", label: "Yapay Zeka / LLM Entegrasyonu", hours: 26 },
] as const;

export function CostCalculatorTool() {
  const [mode, setMode] = useState<CalcMode>("kdv");

  // KDV & Komisyon durumu
  const [amount, setAmount] = useState(10000);
  const [vatType, setVatType] = useState<"haric" | "dahil">("haric");
  const [vatRate, setVatRate] = useState(20);
  const [commissionRate, setCommissionRate] = useState(12);

  // Yazılım Maliyet durumu
  const [hourlyRate, setHourlyRate] = useState(1250);
  const [selectedModules, setSelectedModules] = useState<string[]>(["ui", "web", "auth"]);
  const [complexity, setComplexity] = useState<1 | 1.3 | 1.65>(1);

  const kdvCalc = useMemo(() => {
    const safeAmount = Math.max(0, amount);
    const rate = Math.max(0, vatRate) / 100;
    const comm = Math.min(100, Math.max(0, commissionRate)) / 100;

    const netBeforeVat = vatType === "haric" ? safeAmount : safeAmount / (1 + rate);
    const vatAmount = netBeforeVat * rate;
    const grossTotal = netBeforeVat + vatAmount;

    const commissionFee = grossTotal * comm;
    const commissionVat = commissionFee * 0.2; // Hizmet komisyonu KDV'si (%20)
    const sellerPayout = grossTotal - commissionFee;

    return {
      netBeforeVat,
      vatAmount,
      grossTotal,
      commissionFee,
      commissionVat,
      sellerPayout,
    };
  }, [amount, vatType, vatRate, commissionRate]);

  const softwareCalc = useMemo(() => {
    const baseHours = MODULES.filter((m) => selectedModules.includes(m.id)).reduce(
      (sum, m) => sum + m.hours,
      0,
    );
    const totalHours = Math.round(baseHours * complexity);
    const subtotal = totalHours * Math.max(0, hourlyRate);
    const vat = subtotal * 0.2;
    const grandTotal = subtotal + vat;
    const weeks = Math.max(1, Math.ceil(totalHours / 35));
    return { totalHours, subtotal, vat, grandTotal, weeks };
  }, [selectedModules, complexity, hourlyRate]);

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id],
    );
  };

  return (
    <div className="space-y-6">
      {/* Alt Mod Seçici */}
      <div className="inline-flex rounded-full border border-line bg-void p-1">
        <button
          type="button"
          onClick={() => setMode("kdv")}
          className={cn(
            "rounded-full px-5 py-2 text-xs font-semibold transition-colors",
            mode === "kdv" ? "bg-white text-void" : "text-muted hover:text-white",
          )}
        >
          KDV &amp; Komisyon Hesaplayıcı
        </button>
        <button
          type="button"
          onClick={() => setMode("yazilim")}
          className={cn(
            "rounded-full px-5 py-2 text-xs font-semibold transition-colors",
            mode === "yazilim" ? "bg-white text-void" : "text-muted hover:text-white",
          )}
        >
          Yazılım Projesi Maliyet Hesaplayıcı
        </button>
      </div>

      {mode === "kdv" ? (
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-5">
            <div className="rounded-2xl border border-line bg-surface/60 p-5">
              <label htmlFor="tutar-girdi" className="font-mono text-xs text-muted">
                TUTAR (₺)
              </label>
              <input
                id="tutar-girdi"
                type="number"
                min={0}
                step={100}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value) || 0)}
                className="mt-2 w-full rounded-xl border border-line bg-void px-4 py-3 font-mono text-xl text-white focus:border-cyan focus:outline-none"
              />

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {(
                  [
                    ["haric", "KDV Hariç Tutardan"],
                    ["dahil", "KDV Dahil Tutardan"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setVatType(val)}
                    className={cn(
                      "rounded-xl border py-2.5 text-xs font-medium transition-colors",
                      vatType === val
                        ? "border-cyan/60 bg-cyan/15 text-white"
                        : "border-line bg-void/40 text-muted hover:text-white",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface/60 p-5">
                <p className="font-mono text-xs text-muted">KDV ORANI (%)</p>
                <div className="mt-2.5 flex gap-2">
                  {[1, 10, 20].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setVatRate(r)}
                      className={cn(
                        "flex-1 rounded-lg border py-1.5 font-mono text-xs transition-colors",
                        vatRate === r
                          ? "border-cyan bg-cyan/15 text-cyan"
                          : "border-line bg-void text-muted hover:text-white",
                      )}
                    >
                      %{r}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={0}
                  max={100}
                  aria-label="Özel KDV oranı"
                  value={vatRate}
                  onChange={(e) => setVatRate(Number(e.target.value) || 0)}
                  className="mt-2.5 w-full rounded-xl border border-line bg-void px-3 py-2 font-mono text-sm text-white focus:border-cyan focus:outline-none"
                />
              </div>

              <div className="rounded-2xl border border-line bg-surface/60 p-5">
                <label htmlFor="komisyon-oran" className="font-mono text-xs text-muted">
                  PAZAR YERİ / POS KOMİSYONU (%)
                </label>
                <input
                  id="komisyon-oran"
                  type="number"
                  min={0}
                  max={100}
                  step={0.5}
                  value={commissionRate}
                  onChange={(e) => setCommissionRate(Number(e.target.value) || 0)}
                  className="mt-2.5 w-full rounded-xl border border-line bg-void px-3 py-2 font-mono text-sm text-white focus:border-cyan focus:outline-none"
                />
                <p className="mt-2 text-[11px] text-muted">
                  Mağaza, uygulama marketi veya sanal POS kesintisi.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-void/75 p-6">
            <p className="font-mono text-xs tracking-wider text-cyan uppercase">HESAP DÖKÜMÜ</p>
            <dl className="mt-5 divide-y divide-line text-sm">
              <div className="flex justify-between py-3">
                <dt className="text-muted">KDV Hariç Net Matrah</dt>
                <dd className="font-mono text-white">{TRY_FORMAT.format(kdvCalc.netBeforeVat)}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-muted">Hesaplanan KDV (%{vatRate})</dt>
                <dd className="font-mono text-cyan">{TRY_FORMAT.format(kdvCalc.vatAmount)}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="font-medium text-white">KDV Dahil Brüt Toplam</dt>
                <dd className="font-mono font-semibold text-white">
                  {TRY_FORMAT.format(kdvCalc.grossTotal)}
                </dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-muted">Komisyon Kesintisi (%{commissionRate})</dt>
                <dd className="font-mono text-rose-400">
                  -{TRY_FORMAT.format(kdvCalc.commissionFee)}
                </dd>
              </div>
              <div className="flex justify-between pt-4">
                <dt className="font-display text-base font-semibold text-white">
                  Satıcıya Kalan Net Tahsilat
                </dt>
                <dd className="font-display text-2xl font-semibold text-emerald-400">
                  {TRY_FORMAT.format(kdvCalc.sellerPayout)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="rounded-2xl border border-line bg-surface/60 p-4">
                <span className="font-mono text-xs text-muted">SAATLİK MÜHENDİSLİK ÜCRETİ (₺)</span>
                <input
                  type="number"
                  min={100}
                  step={50}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value) || 0)}
                  className="mt-2 w-full rounded-xl border border-line bg-void px-3.5 py-2 font-mono text-base text-white focus:border-cyan focus:outline-none"
                />
              </label>

              <div className="rounded-2xl border border-line bg-surface/60 p-4">
                <span className="font-mono text-xs text-muted">PROJE KARMAŞIKLIK ÇARPANI</span>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {(
                    [
                      [1, "MVP (1x)"],
                      [1.3, "Standart"],
                      [1.65, "Kurumsal"],
                    ] as const
                  ).map(([factor, label]) => (
                    <button
                      key={factor}
                      type="button"
                      onClick={() => setComplexity(factor)}
                      className={cn(
                        "rounded-lg border py-2 text-xs font-medium transition-colors",
                        complexity === factor
                          ? "border-cyan bg-cyan/15 text-white"
                          : "border-line bg-void text-muted hover:text-white",
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {MODULES.map((mod) => {
                const active = selectedModules.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    className={cn(
                      "flex items-center justify-between rounded-xl border p-3.5 text-left text-xs transition-colors",
                      active
                        ? "border-cyan/50 bg-cyan/[0.08] text-white"
                        : "border-line bg-void/40 text-muted hover:border-line-strong hover:text-white",
                    )}
                  >
                    <span className="font-medium">{mod.label}</span>
                    <span className="ml-2 shrink-0 font-mono text-cyan">{mod.hours} sa</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-void/75 p-6">
            <div>
              <p className="font-mono text-xs tracking-wider text-cyan uppercase">
                TAHMİNİ YAZILIM BÜTÇESİ
              </p>
              <p className="text-gradient mt-3 font-display text-3xl font-semibold sm:text-4xl">
                {TRY_FORMAT.format(softwareCalc.grandTotal)}
              </p>
              <p className="mt-1 font-mono text-xs text-muted">KDV (%20) Dahil Toplam Yatırım</p>

              <dl className="mt-6 space-y-3 border-t border-line pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Toplam Efor</dt>
                  <dd className="font-mono text-white">{softwareCalc.totalHours} saat</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Tahmini Teslim Süresi</dt>
                  <dd className="font-mono text-white">~{softwareCalc.weeks} hafta</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">KDV Hariç Hizmet Bedeli</dt>
                  <dd className="font-mono text-white">{TRY_FORMAT.format(softwareCalc.subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">KDV (%20)</dt>
                  <dd className="font-mono text-cyan">{TRY_FORMAT.format(softwareCalc.vat)}</dd>
                </div>
              </dl>
            </div>

            <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              Not: Bu hesaplama ön bütçe planlaması içindir; nihai kapsam teknik analiz sonrasında
              netleştirilir.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
