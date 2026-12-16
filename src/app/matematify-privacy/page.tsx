import type { Metadata } from "next";
import { Baby, Database, EyeOff, ShieldCheck } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Matematify Gizlilik Politikası (Google Play Aileler & COPPA Uyumlu)",
  description:
    "Matematify mobil uygulaması gizlilik politikası: Google Play Aileler Politikası ve COPPA uyumluluğu, sıfır kişisel veri toplama, cihaz içi yerel ilerleme kaydı ve çocuklara uygun kişiselleştirilmemiş AdMob reklamları.",
  alternates: { canonical: "/matematify-privacy" },
  openGraph: {
    title: "Matematify Gizlilik Politikası | Bilgisayar Adam",
    description:
      "Google Play Aileler Politikası ve COPPA uyumlu Matematify uygulamasının çocuk güvenliği ve gizlilik esasları.",
    url: absoluteUrl("/matematify-privacy"),
  },
};

const highlights = [
  {
    icon: Baby,
    title: "Aileler Politikası & COPPA",
    text: "Google Play Aileler Politikası, COPPA ve KVKK çocuk gizliliği ilkelerine %100 uyumludur.",
  },
  {
    icon: EyeOff,
    title: "Sıfır Kişisel Veri",
    text: "Ad, e-posta, konum, rehber, kamera veya mikrofon gibi hiçbir kişisel veri toplanmaz.",
  },
  {
    icon: Database,
    title: "Cihaz İçi İlerleme",
    text: "Puanlar ve seviye ilerlemesi yalnızca cihazda tutulur; harici bir sunucuya gönderilmez.",
  },
  {
    icon: ShieldCheck,
    title: "Güvenli AdMob Reklamları",
    text: "Yalnızca çocuklara uygun (G dereceli) ve kişiselleştirilmemiş Google AdMob reklamları gösterilir.",
  },
] as const;

export default function MatematifyPrivacyPage() {
  return (
    <div className="container-x pt-32 pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Ana Sayfa", path: "/" },
          { name: "Matematify Gizlilik Politikası", path: "/matematify-privacy" },
        ])}
      />

      <div className="mx-auto max-w-3xl">
        <Eyebrow>MATEMATIFY MOBİL UYGULAMASI · SON GÜNCELLEME: 16 ARALIK 2026</Eyebrow>
        <h1 className="mt-5 font-display text-3xl font-semibold text-white sm:text-5xl">
          Matematify Gizlilik Politikası
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          <strong className="text-white">Matematify</strong>, çocuklar ve her yaştan öğrenci için{" "}
          <strong className="text-white">{siteConfig.name}</strong> tarafından geliştirilen eğitici
          bir matematik uygulamasıdır. Çocukların dijital güvenliği ve mahremiyeti en temel
          önceliğimizdir. İşbu Gizlilik Politikası; Matematify uygulamasının{" "}
          <strong className="text-white">Google Play Aileler Politikası (Families Policy)</strong> ve{" "}
          <strong className="text-white">
            Çocukların Çevrim İçi Gizliliğini Koruma Yasası (COPPA)
          </strong>{" "}
          kapsamında nasıl çalıştığını şeffaf biçimde açıklar.
        </p>

        {/* Özet Güvence Kartları */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <SpotlightCard key={item.title} className="p-5">
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-cyan/10 text-cyan">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{item.text}</p>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        <article className="prose-ba card mt-8 p-7 sm:p-10">
          <h2 id="kapsam-ve-gelistirici">1. Kapsam ve Geliştirici Bilgileri</h2>
          <p>
            Bu gizlilik politikası, Google Play Store ve diğer uygulama mağazalarında yayınlanan{" "}
            <strong>Matematify</strong> mobil uygulaması için geçerlidir. Uygulama{" "}
            <strong>{siteConfig.name}</strong> ({siteConfig.url}) tarafından geliştirilmekte ve
            yönetilmektedir. Gizlilikle ilgili her türlü soru için{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-cyan underline">
              {siteConfig.email}
            </a>{" "}
            adresinden bizimle doğrudan iletişime geçebilirsiniz.
          </p>

          <h2 id="aileler-politikasi-ve-coppa">
            2. Google Play Aileler Politikası ve COPPA Uyumluluğu
          </h2>
          <p>
            Matematify, çocukların güvenle kullanabileceği bir eğitim uygulaması olarak
            tasarlanmıştır ve aşağıdaki ulusal/uluslararası düzenlemelere tam uyum sağlar:
          </p>
          <ul>
            <li>
              <strong>Google Play Aileler Politikası (Designed for Families):</strong> Uygulama
              içeriği, kullanılan SDK&apos;lar ve reklam ayarları Google Play&apos;in çocuklara ve
              ailelere yönelik katı güvenlik gereksinimlerine uygun olarak yapılandırılmıştır.
            </li>
            <li>
              <strong>COPPA (Children&apos;s Online Privacy Protection Act):</strong> 13 yaş altı
              çocuklar dahil olmak üzere hiçbir kullanıcıdan bilerek veya dolaylı yoldan kişisel
              bilgi toplanmaz, saklanmaz ve paylaşılmaz.
            </li>
            <li>
              <strong>6698 Sayılı KVKK ve GDPR Çocuk Verisi İlkeleri:</strong> Kişisel veri işleme
              faaliyeti bulunmadığından çocuklara ait herhangi bir kullanıcı profili oluşturulmaz.
            </li>
          </ul>

          <h2 id="kisisel-veri-toplanmamasi">3. Kişisel Veri Toplanmaması ve İzinler</h2>
          <p>
            Matematify&apos;ı kullanmak için hesap oluşturma, kayıt olma veya oturum açma
            zorunluluğu <strong>yoktur</strong>. Uygulamamız kullanıcılarından aşağıdaki verilerin{" "}
            <strong>hiçbirini toplamaz, istemez ve işlemez:</strong>
          </p>
          <ul>
            <li>Ad, soyad, yaş, doğum tarihi, e-posta adresi veya telefon numarası,</li>
            <li>Kesin veya yaklaşık konum bilgisi (GPS),</li>
            <li>Kamera, mikrofon, fotoğraf galerisi, rehber veya dosya sistemi erişimi,</li>
            <li>Davranışsal izleme amacıyla kullanılan kalıcı cihaz veya reklam kimlikleri (AAID).</li>
          </ul>

          <h2 id="cihaz-ici-ilerleme">4. Öğrenme İlerlemesi ve Cihaz İçi Yerel Depolama</h2>
          <p>
            Kullanıcının uygulama içindeki matematik alıştırmaları, çözdüğü sorular, kazandığı
            puanlar, seviye ilerlemesi ve ses/tema tercihleri{" "}
            <strong>yalnızca kullanıcının kendi cihazında yerel olarak (local storage)</strong>{" "}
            tutulur.
          </p>
          <p>
            Bu veriler internet üzerinden geliştirici sunucularına veya üçüncü taraf veritabanlarına{" "}
            <strong>aktarılmaz</strong>. Uygulama cihazdan kaldırıldığında veya cihaz ayarlarından
            uygulama verileri temizlendiğinde yerel ilerleme kayıtları da kalıcı olarak silinir.
          </p>

          <h2 id="cocuklara-uygun-admob-reklamlari">
            5. Reklam Gösterimi (Çocuklara Uygun, Kişiselleştirilmemiş AdMob Reklamları)
          </h2>
          <p>
            Matematify&apos;ın ücretsiz olarak sunulabilmesi amacıyla uygulama içinde yalnızca
            Google Play Aileler Politikası sertifikalı reklam ağı olan{" "}
            <strong>Google AdMob</strong> kullanılmaktadır. Reklam yapılandırmamız çocuk güvenliği
            için en sıkı kısıtlamalarla sınırlandırılmıştır:
          </p>
          <ul>
            <li>
              <strong>Kişiselleştirilmemiş Reklamlar (Non-Personalized Ads):</strong> Gösterilen
              reklamlar kullanıcının geçmiş davranışlarına, ilgi alanlarına veya kişisel profiline
              dayanmaz; reklam kimliği (Advertising ID) üzerinden kullanıcı takibi ve yeniden
              pazarlama (remarketing) yapılmaz.
            </li>
            <li>
              <strong>Çocuklara Yönelik İşaretleme (Child-Directed Treatment):</strong> Tüm reklam
              istekleri COPPA uyumluluğu için{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan">
                tagForChildDirectedTreatment = true
              </code>{" "}
              ve{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan">
                maxAdContentRating = G
              </code>{" "}
              (Genel İzleyici / Çocuklara Uygun) parametreleriyle gönderilir.
            </li>
            <li>
              <strong>Hassas Kategori Engellemesi:</strong> Çocuklara uygun olmayan tüm reklam
              kategorileri engellenmiştir. Reklamların teknik sunumu için Google AdMob yalnızca
              bağlamsal uygulama bilgisi ve dolandırıcılık/hata önleme için gerekli sınırlı teknik
              sinyalleri işler.
            </li>
          </ul>
          <p>
            Google&apos;ın veri güvenliği standartları hakkında ayrıntılı bilgiye{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan underline"
            >
              Google Gizlilik Politikası
            </a>{" "}
            sayfasından ulaşabilirsiniz.
          </p>

          <h2 id="ebeveyn-haklari-ve-iletisim">6. Ebeveyn Bilgilendirmesi ve İletişim</h2>
          <p>
            Matematify hiçbir kişisel veri toplamadığı için sunucularımızda silinmesi veya
            düzeltilmesi gereken herhangi bir kullanıcı kaydı bulunmamaktadır. Ebeveynler ve
            eğitimciler, diledikleri zaman cihaz üzerinden uygulamayı kaldırarak cihazdaki yerel
            ilerleme verilerini tamamen temizleyebilirler.
          </p>
          <p>
            Uygulamamızın gizlilik uygulamaları, çocuk güvenliği standartları veya bu politika
            hakkında her türlü soru ve geri bildiriminiz için bizimle iletişime geçebilirsiniz:
          </p>
          <ul>
            <li>
              <strong>Geliştirici:</strong> {siteConfig.name}
            </li>
            <li>
              <strong>E-posta:</strong>{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-cyan underline">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <strong>Web Sitesi:</strong>{" "}
              <a href={siteConfig.url} className="text-cyan underline">
                {siteConfig.url}
              </a>
            </li>
          </ul>

          <h2 id="degisiklikler">7. Gizlilik Politikası Değişiklikleri</h2>
          <p>
            Uygulamamızda yapılacak yeni özellik eklemeleri veya yasal mevzuat güncellemeleri
            doğrultusunda bu gizlilik politikası güncellenebilir. Herhangi bir değişiklik
            yapıldığında sayfanın üst kısmındaki &ldquo;Son Güncelleme&rdquo; tarihi yenilenir ve
            güncel metin bu adreste yayınlandığı andan itibaren geçerli olur; kişisel veri
            toplamama ve çocuk güvenliği taahhüdümüz her zaman korunur.
          </p>
        </article>
      </div>
    </div>
  );
}
