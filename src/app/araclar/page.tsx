import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ToolsWorkspace } from "@/components/tools/ToolsWorkspace";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { tools } from "@/data/tools";
import { absoluteUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Ücretsiz İnteraktif Web Araçları — Şifre, JSON, WebP ve KDV Hesaplayıcı",
  description:
    "Tamamen tarayıcınızda anlık çalışan ücretsiz araçlar: Entropi analizli Şifre Oluşturucu, JSON Formatlayıcı & Doğrulayıcı, HTML5 Canvas WebP Dönüştürücü ve KDV/Yazılım Maliyet Hesaplayıcı.",
  alternates: { canonical: "/araclar" },
  openGraph: {
    title: "Ücretsiz İnteraktif Web Araçları | Bilgisayar Adam",
    description:
      "Verilerinizi sunucuya göndermeden tarayıcınızda çalışan 4 pratik geliştirici ve iş aracı.",
    url: absoluteUrl("/araclar"),
  },
};

export default function ToolsPage() {
  const toolsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Bilgisayar Adam Ücretsiz Web Araçları",
    itemListElement: tools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "WebApplication",
        name: t.title,
        description: t.description,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "All",
        url: absoluteUrl(`/araclar?arac=${t.slug}`),
        offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
      },
    })),
  };

  return (
    <div className="container-x pt-32 pb-16">
      <JsonLd
        data={[
          toolsSchema,
          breadcrumbSchema([
            { name: "Ana Sayfa", path: "/" },
            { name: "İnteraktif Web Araçları", path: "/araclar" },
          ]),
        ]}
      />

      <SectionHeading
        as="h1"
        eyebrow="ÜCRETSİZ & GİZLİLİK ÖNCELİKLİ"
        title="Tarayıcınızda Anlık Çalışan Pratik Geliştirici Araçları"
        highlight={[1, 2]}
        description="Hiçbir dosya veya metin sunucuya gönderilmez. Kriptografik şifre üretiminden görsel sıkıştırmaya kadar tüm hesaplamalar kendi cihazınızda gerçekleşir."
      />

      <div className="mt-12">
        <Suspense
          fallback={
            <div className="card h-[520px] animate-pulse p-8" aria-label="Araçlar yükleniyor" />
          }
        >
          <ToolsWorkspace />
        </Suspense>
      </div>

      <AdSlot slot="tools-bottom-banner" format="horizontal" />

      {/* Araçlar Hakkında Bilgilendirici Rehber (AdSense değer katmanı & SEO) */}
      <section className="mt-16 grid gap-6 md:grid-cols-2" aria-labelledby="araclar-rehber">
        <h2 id="araclar-rehber" className="sr-only">
          Araçların Teknik Çalışma Prensibi
        </h2>
        <div className="card p-7">
          <h3 className="font-display text-lg font-semibold text-white">
            Neden %100 İstemci Taraflı (Client-Side) Mimari?
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            Çevrim içi şifre üreticileri, JSON doğrulayıcıları veya görsel dönüştürücüler çoğu zaman
            hassas verilerle çalışır. Bilgisayar Adam araç seti;{" "}
            <code className="font-mono text-cyan">Web Crypto API</code> ve{" "}
            <code className="font-mono text-cyan">HTML5 Canvas</code> standartlarını kullanarak tüm
            işlemleri tarayıcı belleğinde tamamlar. Böylece hem ağ gecikmesi sıfıra iner hem de
            verileriniz cihazınızdan dışarı çıkmaz.
          </p>
        </div>
        <div className="card p-7">
          <h3 className="font-display text-lg font-semibold text-white">
            WebP Formatı ile Core Web Vitals Kazancı
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            WebP formatı, eşdeğer görsel kalitede klasik JPEG ve PNG dosyalarına kıyasla ortalama
            %30–%50 daha düşük dosya boyutu sunar. Görsellerinizi yayınlamadan önce uygun piksel
            boyutuna indirip WebP&apos;ye dönüştürmek, LCP (Largest Contentful Paint) süresini
            doğrudan iyileştirir.
          </p>
        </div>
      </section>
    </div>
  );
}
