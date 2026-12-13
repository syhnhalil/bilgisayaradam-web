import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageSquare } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { GithubIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "İletişim — Bilgisayar Adam ile İletişime Geçin",
  description:
    "Bilgisayar Adam ekibine ulaşın: yazılım iş birlikleri, Melodify uygulama desteği, teknik sorular, reklam ve geri bildirim kanallarımız.",
  alternates: { canonical: "/iletisim" },
  openGraph: {
    title: "İletişim | Bilgisayar Adam",
    description:
      "Sorularınız, iş birliği önerileriniz ve geri bildirimleriniz için kurumsal iletişim bilgilerimiz ve iletişim formumuz.",
    url: absoluteUrl("/iletisim"),
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `İletişim | ${siteConfig.name}`,
    url: absoluteUrl("/iletisim"),
    inLanguage: "tr-TR",
    mainEntity: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      contactPoint: {
        "@type": "ContactPoint",
        email: siteConfig.email,
        contactType: "customer support",
        availableLanguage: ["Turkish", "English"],
      },
    },
  };

  return (
    <div className="container-x pt-32 pb-16">
      <JsonLd
        data={[
          contactSchema,
          breadcrumbSchema([
            { name: "Ana Sayfa", path: "/" },
            { name: "İletişim", path: "/iletisim" },
          ]),
        ]}
      />

      <SectionHeading
        as="h1"
        eyebrow="KURUMSAL İLETİŞİM"
        title="Sorularınız, Önerileriniz ve İş Birlikleri İçin Buradayız"
        highlight={[1, 3]}
        description="Melodify uygulaması, ücretsiz web araçlarımız, teknik makalelerimiz veya yeni proje fikirleriniz hakkında bize doğrudan ulaşabilirsiniz."
      />

      <div className="mt-14 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Sol: Kurumsal İletişim Bilgileri */}
        <div className="space-y-4">
          <div className="card p-6">
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-cyan/10 text-cyan">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-white">Kurumsal E-posta</h2>
                <p className="mt-1 text-xs text-muted">Resmî yazışmalar, destek ve iş birliği:</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-2 inline-block font-mono text-sm text-cyan hover:underline"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-cyan/10 text-cyan">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-white">Merkez &amp; Çalışma Alanı</h2>
                <p className="mt-1 text-sm text-muted">{siteConfig.city}</p>
                <p className="mt-1 font-mono text-xs text-muted/80">
                  Uzaktan Öncelikli Dijital Mühendislik Stüdyosu
                </p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-cyan/10 text-cyan">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-white">Yanıt Süresi</h2>
                <p className="mt-1 text-sm text-muted">
                  Hafta içi gönderilen iletilere ortalama <strong className="text-white">24 saat</strong> içinde
                  dönüş yapılmaktadır.
                </p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-violet/15 text-violet-300">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-white">Açık Kaynak &amp; GitHub</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Melodify katalog önerileri veya hata bildirimleri için GitHub depomuz üzerinden de
                  kayıt açabilirsiniz.
                </p>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-2 font-mono text-xs text-cyan hover:underline"
                >
                  <GithubIcon className="h-4 w-4" />
                  github.com/syhnhalil
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Sağ: Doğrulamalı İletişim Formu */}
        <ContactForm />
      </div>
    </div>
  );
}
