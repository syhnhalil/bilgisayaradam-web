import type { Metadata } from "next";
import { Baby, Database, EyeOff, LockKeyhole } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Dersify Gizlilik Politikası (Google Play Aileler, COPPA & KVKK Uyumlu)",
  description:
    "Dersify (com.bilgisayaradam.dersify) mobil uygulaması gizlilik politikası: Google Play Aileler Politikası, COPPA ve KVKK uyumu, sıfır kişisel veri, cihaz içi yerel ilerleme (yıldız, seri, tekrar kutusu), kişiselleştirilmemiş AdMob reklamları ve Ebeveyn Kapısı.",
  alternates: { canonical: "/dersify-privacy" },
  openGraph: {
    title: "Dersify Gizlilik Politikası | Bilgisayar Adam",
    description:
      "Google Play Aileler Politikası, COPPA ve KVKK uyumlu Dersify (com.bilgisayaradam.dersify) uygulamasının çocuk güvenliği ve gizlilik esasları.",
    url: absoluteUrl("/dersify-privacy"),
  },
};

const highlights = [
  {
    icon: Baby,
    title: "Aileler Politikası, COPPA & KVKK",
    text: "Google Play Aileler Politikası (Designed for Families), COPPA ve 6698 sayılı KVKK standartlarına %100 uyumludur.",
  },
  {
    icon: EyeOff,
    title: "Sıfır Kişisel Veri & Üyeliksiz",
    text: "Kayıt zorunluluğu yoktur; ad, e-posta, konum, kamera, mikrofon, rehber veya AAID reklam kimliği toplanmaz.",
  },
  {
    icon: Database,
    title: "Cihaz İçi Yerel İlerleme",
    text: "Ders ilerlemesi, yıldızlar, seri (streak) ve tekrar kutusu verileri yalnızca cihaz içinde tutulur.",
  },
  {
    icon: LockKeyhole,
    title: "Güvenli AdMob & Ebeveyn Kapısı",
    text: "Yalnızca G dereceli kişiselleştirilmemiş AdMob reklamları gösterilir ve harici işlemler Ebeveyn Kapısı ile korunur.",
  },
] as const;

export default function DersifyPrivacyPage() {
  return (
    <div className="container-x pt-32 pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Ana Sayfa", path: "/" },
          { name: "Dersify Gizlilik Politikası", path: "/dersify-privacy" },
        ])}
      />

      <div className="mx-auto max-w-3xl">
        <Eyebrow>DERSIFY (COM.BILGISAYARADAM.DERSIFY) · SON GÜNCELLEME: 17 ARALIK 2026</Eyebrow>
        <h1 className="mt-5 font-display text-3xl font-semibold text-white sm:text-5xl">
          Dersify Gizlilik Politikası
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          <strong className="text-white">Dersify</strong> (paket adı:{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan">
            com.bilgisayaradam.dersify
          </code>
          ), çocuklar ve öğrenciler için <strong className="text-white">{siteConfig.name}</strong>{" "}
          tarafından geliştirilen eğitici bir mobil öğrenme uygulamasıdır. Çocukların çevrim içi
          güvenliği ve mahremiyeti en temel önceliğimizdir. İşbu Gizlilik Politikası; Dersify
          uygulamasının{" "}
          <strong className="text-white">
            Google Play Aileler Politikası (Designed for Families)
          </strong>
          ,{" "}
          <strong className="text-white">
            Çocukların Çevrim İçi Gizliliğini Koruma Yasası (COPPA)
          </strong>{" "}
          ve <strong className="text-white">6698 sayılı KVKK</strong> kapsamında nasıl çalıştığını
          açık ve anlaşılır biçimde açıklamaktadır.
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
            Bu gizlilik politikası, Google Play Store ve diğer uygulama mağazalarında{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan">
              com.bilgisayaradam.dersify
            </code>{" "}
            paket kimliğiyle yayınlanan <strong>Dersify</strong> mobil uygulaması için geçerlidir.
            Uygulama <strong>{siteConfig.name}</strong> ({siteConfig.url}) tarafından
            geliştirilmekte ve işletilmektedir. Gizlilikle ilgili her türlü soru ve talebiniz için{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-cyan underline">
              {siteConfig.email}
            </a>{" "}
            adresinden bizimle iletişime geçebilirsiniz.
          </p>

          <h2 id="aileler-politikasi-coppa-kvkk">
            2. Google Play Aileler Politikası (Designed for Families), COPPA ve KVKK Uyumu
          </h2>
          <p>
            Dersify, çocukların ve öğrencilerin güvenle kullanabileceği bir eğitim uygulaması olarak
            tasarlanmıştır ve aşağıdaki ulusal/uluslararası çocuk gizliliği standartlarına tam uyum
            sağlar:
          </p>
          <ul>
            <li>
              <strong>Google Play Aileler Politikası (Designed for Families):</strong> Uygulama
              içeriği, harici erişim kontrolleri, kullanılan SDK&apos;lar ve reklam yapılandırması
              Google Play&apos;in çocuklara ve ailelere yönelik katı güvenlik gereksinimlerine
              birebir uyumludur.
            </li>
            <li>
              <strong>COPPA (Children&apos;s Online Privacy Protection Act):</strong> 13 yaş altı
              çocuklar dahil olmak üzere hiçbir kullanıcıdan bilerek veya dolaylı yoldan kişisel
              veri toplanmaz, saklanmaz, işlenmez ve üçüncü taraflarla paylaşılmaz.
            </li>
            <li>
              <strong>6698 Sayılı KVKK ve GDPR Çocuk Verisi İlkeleri:</strong> Uygulama herhangi bir
              kişisel veri toplamadığından çocuklara veya diğer kullanıcılara ait hiçbir kimlik ya
              da davranış profili oluşturulmaz.
            </li>
          </ul>

          <h2 id="sifir-kisisel-veri">3. Sıfır Kişisel Veri, Kayıtsız Kullanım ve İzinler</h2>
          <p>
            Dersify&apos;ı kullanmak için hesap oluşturma, üyelik, kayıt olma veya oturum açma
            zorunluluğu <strong>kesinlikle yoktur</strong>. Uygulamamız kullanıcılarından aşağıdaki
            bilgi ve izinlerin <strong>hiçbirini talep etmez, toplamaz ve işlemez:</strong>
          </p>
          <ul>
            <li>Ad, soyad, kullanıcı adı, yaş, doğum tarihi, e-posta adresi veya telefon numarası,</li>
            <li>Kesin veya yaklaşık konum bilgisi (GPS / ağ konumu),</li>
            <li>Kamera, mikrofon, fotoğraf galerisi, medya dosyaları veya kişi rehberi erişimi,</li>
            <li>
              Davranışsal izleme veya kullanıcı profilleme amacıyla kullanılan kalıcı cihaz
              tanımlayıcıları ya da <strong>Google Reklam Kimliği (AAID / Advertising ID)</strong>.
            </li>
          </ul>

          <h2 id="cihaz-ici-yerel-veriler">
            4. Ders İlerlemesi ve Cihaz İçi Yerel Depolama (Local Storage)
          </h2>
          <p>
            Öğrencinin uygulama içindeki tüm eğitim etkinlikleri ve öğrenme kazanımları{" "}
            <strong>yalnızca kullanıcının kendi cihazı içinde yerel olarak</strong> saklanır:
          </p>
          <ul>
            <li>Tamamlanan konu ve ders ilerlemesi,</li>
            <li>Kazanılan yıldızlar, başarı rozetleri ve puanlar,</li>
            <li>Günlük çalışma serisi (<strong>streak</strong>) kayıtları,</li>
            <li>
              Yanlış veya zorlanılan soruların pekiştirilmesi için kullanılan{" "}
              <strong>tekrar kutusu</strong> verileri ile ses/görünüm tercihleri.
            </li>
          </ul>
          <p>
            Bu yerel veriler hiçbir şekilde geliştirici sunucularına veya bulut veritabanlarına{" "}
            <strong>gönderilmez</strong>. Uygulama cihazdan kaldırıldığında veya cihaz ayarlarından
            uygulama verileri sıfırlandığında tüm yerel ilerleme kayıtları kalıcı olarak silinir.
          </p>

          <h2 id="admob-ve-ebeveyn-kapisi">
            5. Çocuklara Uygun Google AdMob Reklamları ve Ebeveyn Kapısı (Parent Gate)
          </h2>
          <p>
            Dersify&apos;ın ücretsiz eğitim içeriği sunabilmesi amacıyla yalnızca Google Play
            Aileler Politikası sertifikalı reklam ağı olan <strong>Google AdMob</strong>{" "}
            kullanılmaktadır. Reklam gösterimi ve uygulama dışına çıkış noktaları çocuk güvenliği
            için özel olarak kısıtlanmıştır:
          </p>
          <ul>
            <li>
              <strong>Kişiselleştirilmemiş Reklamlar (Non-Personalized Ads):</strong> Uygulamada
              gösterilen reklamlar kullanıcının geçmiş davranışlarına veya kişisel ilgi alanlarına
              dayanmaz; AAID / reklam kimliği ile profilleme ve yeniden pazarlama (remarketing)
              yapılmaz.
            </li>
            <li>
              <strong>Çocuklara Yönelik Teknik Parametreler:</strong> Tüm AdMob reklam istekleri
              COPPA ve Aileler Politikası uyumluluğu için{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan">
                tagForChildDirectedTreatment = true
              </code>{" "}
              ve{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan">
                maxAdContentRating = G
              </code>{" "}
              (Genel İzleyici — Çocuklara Uygun) yapılandırmasıyla iletilir; hassas ve yaşa uygun
              olmayan reklam kategorileri tamamen engellenmiştir.
            </li>
            <li>
              <strong>Ebeveyn Kapısı (Parent Gate):</strong> Uygulama dışına yönlendiren harici
              bağlantılar (gizlilik politikası web sayfası, mağaza değerlendirme ekranı veya
              ebeveyn bilgilendirme alanları gibi) çocukların yanlışlıkla uygulama dışına çıkmasını
              önleyen bir <strong>Ebeveyn Kapısı (Parent Gate)</strong> doğrulama adımı arkasında
              korunmaktadır. Yalnızca yetişkin doğrulamasını geçen kullanıcılar bu dış bağlantılara
              erişebilir.
            </li>
          </ul>
          <p>
            Google AdMob&apos;un çocuklara yönelik hizmetlerdeki teknik güvenlik standartları
            hakkında daha fazla bilgi için{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan underline"
            >
              Google Gizlilik Politikası
            </a>{" "}
            sayfasını inceleyebilirsiniz.
          </p>

          <h2 id="ebeveyn-haklari-ve-iletisim">6. Ebeveyn Bilgilendirmesi ve İletişim</h2>
          <p>
            Dersify hiçbir kişisel veriyi toplamadığı ve uzak sunucularda saklamadığı için
            sistemlerimizde silinmesi veya dışa aktarılması gereken herhangi bir kişisel kayıt yer
            almaz. Ebeveynler, diledikleri an cihaz ayarlarından uygulama verilerini temizleyerek
            veya uygulamayı kaldırarak cihazdaki yerel ilerleme verilerini sıfırlayabilirler.
          </p>
          <p>
            Gizlilik politikamız veya çocuk güvenliği uygulamalarımız hakkındaki tüm soru ve
            bildirimleriniz için iletişim kanallarımız:
          </p>
          <ul>
            <li>
              <strong>Uygulama:</strong> Dersify (
              <code className="font-mono text-xs text-cyan">com.bilgisayaradam.dersify</code>)
            </li>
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

          <h2 id="degisiklikler">7. Politika Güncellemeleri</h2>
          <p>
            Yasal düzenlemeler veya uygulama içi yenilikler doğrultusunda işbu Gizlilik Politikası
            güncellenebilir. Yapılan güncellemeler bu sayfada yayınlandığı tarihte yürürlüğe girer
            ve sayfa başındaki &ldquo;Son Güncelleme&rdquo; tarihi revize edilir; sıfır kişisel veri
            ve çocuk güvenliği ilkemiz her koşulda korunur.
          </p>
        </article>
      </div>
    </div>
  );
}
