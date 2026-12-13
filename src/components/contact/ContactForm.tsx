"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  kvkk: boolean;
}

type Errors = Partial<Record<keyof FormValues, string>>;

const SUBJECT_OPTIONS = [
  "Genel Soru & Geri Bildirim",
  "Melodify Uygulama Desteği",
  "Yazılım & Proje İş Birliği",
  "Reklam & Sponsorluk",
  "Telif / Yasal Bildirim",
];

export function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: SUBJECT_OPTIONS[0],
    message: "",
    kvkk: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): Errors => {
    const next: Errors = {};
    if (values.name.trim().length < 2) {
      next.name = "Lütfen adınızı ve soyadınızı girin (en az 2 karakter).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      next.email = "Lütfen geçerli bir e-posta adresi girin.";
    }
    if (values.message.trim().length < 20) {
      next.message = "Mesajınız en az 20 karakter olmalıdır.";
    }
    if (!values.kvkk) {
      next.kvkk = "Devam etmek için Gizlilik Politikası aydınlatma metnini onaylamalısınız.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `[${values.subject}] - ${values.name}`,
  )}&body=${encodeURIComponent(`${values.message}\n\nGönderen: ${values.name} (${values.email})`)}`;

  if (submitted) {
    return (
      <div className="card p-8 sm:p-10" role="status" aria-live="polite">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-semibold text-white">
          Mesajınız Hazırlandı, Teşekkür Ederiz!
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          Sayın <strong className="text-white">{values.name}</strong>, form doğrulaması başarıyla
          tamamlandı. Mesajınızı doğrudan kurumsal e-posta istemcinizle göndermek için aşağıdaki
          butonu kullanabilir veya bize her zaman{" "}
          <span className="font-mono text-cyan">{siteConfig.email}</span> adresinden
          yazabilirsiniz. En geç 24–48 iş saati içinde yanıt veriyoruz.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-void transition-shadow hover:shadow-[0_0_28px_rgba(0,229,255,0.65)]"
          >
            <Mail className="h-4 w-4" />
            E-posta İstemcisinde Gönder
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setValues({
                name: "",
                email: "",
                subject: SUBJECT_OPTIONS[0],
                message: "",
                kvkk: false,
              });
            }}
            className="rounded-full border border-line-strong px-5 py-3 text-sm text-white hover:border-cyan"
          >
            Yeni Mesaj Yaz
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-7 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="iletisim-ad" className="block font-mono text-xs text-muted">
            AD SOYAD *
          </label>
          <input
            id="iletisim-ad"
            type="text"
            required
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            placeholder="Örn: Ahmet Yılmaz"
            aria-invalid={Boolean(errors.name)}
            className="mt-2 w-full rounded-xl border border-line bg-void px-4 py-3 text-sm text-white placeholder:text-muted/60 focus:border-cyan focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="iletisim-eposta" className="block font-mono text-xs text-muted">
            E-POSTA ADRESİ *
          </label>
          <input
            id="iletisim-eposta"
            type="email"
            required
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            placeholder="ornek@alanadi.com"
            aria-invalid={Boolean(errors.email)}
            className="mt-2 w-full rounded-xl border border-line bg-void px-4 py-3 text-sm text-white placeholder:text-muted/60 focus:border-cyan focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="iletisim-konu" className="block font-mono text-xs text-muted">
          KONU *
        </label>
        <select
          id="iletisim-konu"
          value={values.subject}
          onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
          className="mt-2 w-full rounded-xl border border-line bg-void px-4 py-3 text-sm text-white focus:border-cyan focus:outline-none"
        >
          {SUBJECT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="flex justify-between">
          <label htmlFor="iletisim-mesaj" className="font-mono text-xs text-muted">
            MESAJINIZ *
          </label>
          <span className="font-mono text-[11px] text-muted">{values.message.length} karakter</span>
        </div>
        <textarea
          id="iletisim-mesaj"
          rows={5}
          required
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          placeholder="Projeniz, sorunuz veya öneriniz hakkında ayrıntıları paylaşabilirsiniz..."
          aria-invalid={Boolean(errors.message)}
          className="mt-2 w-full rounded-xl border border-line bg-void px-4 py-3 text-sm leading-relaxed text-white placeholder:text-muted/60 focus:border-cyan focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errors.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted">
          <input
            type="checkbox"
            checked={values.kvkk}
            onChange={(e) => setValues((v) => ({ ...v, kvkk: e.target.checked }))}
            className="mt-0.5 h-4 w-4 shrink-0 accent-cyan"
          />
          <span>
            İletişim talebimin yanıtlanması amacıyla paylaştığım bilgilerin{" "}
            <Link href="/gizlilik-politikasi" className="text-cyan underline">
              Gizlilik Politikası ve KVKK Aydınlatma Metni
            </Link>{" "}
            kapsamında değerlendirilmesini kabul ediyorum.
          </span>
        </label>
        {errors.kvkk && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errors.kvkk}
          </p>
        )}
      </div>

      <Button type="submit" variant="primary" className="w-full sm:w-auto">
        <Send className="h-4 w-4" />
        Mesajı Doğrula ve Gönder
      </Button>
    </form>
  );
}
