import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Kullanım Şartları ve Yasal Sorumluluk Reddi",
  description:
    "Bilgisayar Adam (bilgisayaradam.com.tr) web sitesi kullanım koşulları, fikri mülkiyet hakları ve ücretsiz çevrim içi araçlar için yasal sorumluluk reddi beyanı.",
  alternates: { canonical: "/kullanim-sartlari" },
  openGraph: {
    title: "Kullanım Şartları ve Sorumluluk Reddi | Bilgisayar Adam",
    description: "Bilgisayar Adam platformu kullanım koşulları ve yasal bilgilendirme metni.",
    url: absoluteUrl("/kullanim-sartlari"),
  },
};

export default function TermsOfUsePage() {
  return (
    <div className="container-x pt-32 pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Ana Sayfa", path: "/" },
          { name: "Kullanım Şartları", path: "/kullanim-sartlari" },
        ])}
      />

      <div className="mx-auto max-w-3xl">
        <Eyebrow>YASAL KOŞULLAR · SON GÜNCELLEME: 13 ARALIK 2026</Eyebrow>
        <h1 className="mt-5 font-display text-3xl font-semibold text-white sm:text-5xl">
          Kullanım Şartları ve Sorumluluk Reddi
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          <strong className="text-white">{siteConfig.url}</strong> adresini ziyaret ederek veya bu
          platformda yer alan içerik, yazılım ve ücretsiz araçları kullanarak aşağıdaki kullanım
          şartlarını kabul etmiş sayılırsınız.
        </p>

        <article className="prose-ba card mt-10 p-7 sm:p-10">
          <h2 id="hizmet-tanimi">1. Hizmetin Kapsamı</h2>
          <p>
            <strong>{siteConfig.name}</strong>; yazılım mimarisi, yapay zeka, mobil uygulama
            geliştirme ve siber güvenlik alanlarında bilgilendirici Türkçe makaleler, Melodify ürün
            tanıtımları ve tarayıcı tabanlı ücretsiz yardımcı araçlar sunan bir dijital yayın ve
            teknoloji platformudur.
          </p>

          <h2 id="fikri-mulkiyet">2. Fikri Mülkiyet Hakları</h2>
          <p>
            Aksi açıkça belirtilmedikçe (örneğin açık kaynak lisansı ile paylaşılan GitHub katalog
            depoları veya makaleler içindeki kısa eğitim kod parçacıkları hariç), bu sitede yer alan
            tüm özgün metinler, marka unsurları, arayüz tasarımları, logolar ve görseller{" "}
            {siteConfig.name}&apos;a aittir. Kaynak gösterilerek ve aktif bağlantı verilerek yapılan
            makul alıntılar dışında içeriklerin izinsiz kopyalanması ve ticari amaçla çoğaltılması
            yasaktır.
          </p>

          <h2 id="kullanim-kurallari">3. Kabul Edilebilir Kullanım</h2>
          <p>Ziyaretçiler siteyi kullanırken aşağıdaki kurallara uymayı taahhüt eder:</p>
          <ul>
            <li>
              Site altyapısına zarar verecek, hizmet kalitesini düşürecek veya otomatik aşırı istek
              gönderecek saldırı/tarama girişimlerinde bulunmamak,
            </li>
            <li>
              Ücretsiz web araçlarını Türkiye Cumhuriyeti yasalarına ve uluslararası hukuka aykırı
              faaliyetler amacıyla kullanmamak,
            </li>
            <li>
              İletişim kanalları üzerinden yanıltıcı, istenmeyen (spam) veya hukuka aykırı içerik
              iletmemek.
            </li>
          </ul>

          <h2 id="sorumluluk-reddi">4. Yasal Sorumluluk Reddi (Disclaimer)</h2>
          <p>
            Sitede yayınlanan makaleler, kod örnekleri ve hesaplama araçları (KDV, komisyon, yazılım
            maliyeti, şifre entropisi vb.) genel bilgilendirme ve üretkenlik amacıyla{" "}
            <strong>&ldquo;olduğu gibi&rdquo; (as-is)</strong> sunulmaktadır.
          </p>
          <ul>
            <li>
              <strong>Finansal ve Vergisel Hesaplamalar:</strong> Maliyet ve KDV hesaplayıcı çıktıları
              resmî mali müşavirlik veya hukuki danışmanlık niteliği taşımaz; ticari kararlarınızda
              güncel mevzuatı ve uzman görüşünü esas almanız gerekir.
            </li>
            <li>
              <strong>Teknik Rehberler ve Kod Örnekleri:</strong> Blog yazılarındaki mimari öneriler
              ve kod blokları eğitim amaçlıdır. Üretim ortamına alınmadan önce kendi güvenlik ve
              kapsam testlerinizden geçirilmesi kullanıcının sorumluluğundadır.
            </li>
            <li>
              <strong>Kesintisiz Hizmet Garantisi:</strong> {siteConfig.name}, sitenin veya araçların
              her zaman kesintisiz çalışacağını taahhüt etmez; bakım veya güncelleme nedeniyle
              içeriklerde değişiklik yapma hakkını saklı tutar.
            </li>
          </ul>

          <h2 id="dis-baglantilar">5. Harici Bağlantılar ve Reklamlar</h2>
          <p>
            Sitemizde üçüncü taraf web sitelerine yönlendiren bağlantılar ve Google AdSense gibi
            reklam ağları aracılığıyla sunulan sponsorlu içerikler yer alabilir. Bağlantı verilen dış
            sitelerin içeriklerinden, ürünlerinden veya gizlilik politikalarından {siteConfig.name}{" "}
            sorumlu tutulamaz.
          </p>

          <h2 id="uyusmazlik">6. Uygulanacak Hukuk ve İletişim</h2>
          <p>
            İşbu Kullanım Şartları Türkiye Cumhuriyeti kanunlarına tabidir. Şartlarla ilgili her
            türlü bildirim ve sorunuz için{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-cyan underline">
              {siteConfig.email}
            </a>{" "}
            adresinden bizimle iletişime geçebilirsiniz.
          </p>
        </article>
      </div>
    </div>
  );
}
