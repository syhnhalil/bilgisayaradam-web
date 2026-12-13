import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Gizlilik Politikası ve KVKK Aydınlatma Metni",
  description:
    "Bilgisayar Adam (bilgisayaradam.com.tr) gizlilik politikası, çerez kullanımı, Google AdSense DoubleClick DART çerezi bilgilendirmesi ve 6698 sayılı KVKK kapsamındaki haklarınız.",
  alternates: { canonical: "/gizlilik-politikasi" },
  openGraph: {
    title: "Gizlilik Politikası ve KVKK Aydınlatma Metni | Bilgisayar Adam",
    description:
      "Çerezler, Google AdSense DoubleClick DART çerezi ve 6698 sayılı KVKK kapsamındaki gizlilik politikamız.",
    url: absoluteUrl("/gizlilik-politikasi"),
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container-x pt-32 pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Ana Sayfa", path: "/" },
          { name: "Gizlilik Politikası", path: "/gizlilik-politikasi" },
        ])}
      />

      <div className="mx-auto max-w-3xl">
        <Eyebrow>YASAL BİLGİLENDİRME · SON GÜNCELLEME: 13 ARALIK 2026</Eyebrow>
        <h1 className="mt-5 font-display text-3xl font-semibold text-white sm:text-5xl">
          Gizlilik Politikası ve Çerez Aydınlatma Metni
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          <strong className="text-white">{siteConfig.name}</strong> ({siteConfig.url}) olarak
          ziyaretçilerimizin mahremiyetine ve kişisel verilerinin güvenliğine en üst düzeyde önem
          veriyoruz. İşbu Gizlilik Politikası; sitemizi ziyaret ettiğinizde hangi bilgilerin
          işlendiğini, çerez (cookie) teknolojilerini, Google AdSense reklam hizmetlerini ve 6698
          sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;) kapsamındaki haklarınızı
          açık ve anlaşılır biçimde açıklamaktadır.
        </p>

        <article className="prose-ba card mt-10 p-7 sm:p-10">
          <h2 id="veri-sorumlusu">1. Veri Sorumlusu ve Kapsam</h2>
          <p>
            Bu web sitesi (<strong>{siteConfig.url}</strong>) {siteConfig.name} tarafından
            işletilmektedir. Gizlilik uygulamalarımızla ilgili her türlü soru ve başvurunuzu{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-cyan underline">
              {siteConfig.email}
            </a>{" "}
            e-posta adresine iletebilirsiniz.
          </p>

          <h2 id="toplanan-bilgiler">2. Toplanan Bilgiler ve Günlük (Log) Kayıtları</h2>
          <p>
            Standart web sunucularının tamamında olduğu gibi, sitemiz de güvenlik, hata tespiti ve
            performans izleme amacıyla anonim sunucu günlük dosyaları (log files) tutabilir. Bu
            kayıtlarda; anonimleştirilmiş IP adresi, tarayıcı türü, işletim sistemi, yönlendiren
            sayfa, ziyaret tarihi/saati ve görüntülenen sayfa adresleri yer alır. Bu bilgiler
            herhangi bir kimliği belirli gerçek kişiyle eşleştirilmez.
          </p>
          <p>
            İletişim sayfasındaki formu kullandığınızda paylaştığınız ad-soyad, e-posta adresi ve
            mesaj içeriği yalnızca talebinize yanıt vermek amacıyla kullanılır; açık rızanız
            olmaksızın üçüncü kişilerle paylaşılmaz veya pazarlama listelerine eklenmez.
          </p>

          <h2 id="istemci-tarafli-araclar">3. İnteraktif Web Araçları ve Yerel İşleme Garantisi</h2>
          <p>
            Sitemizin <strong>/araclar</strong> bölümünde sunulan Şifre Oluşturucu, JSON
            Formatlayıcı, WebP Görsel Dönüştürücü ve KDV/Maliyet Hesaplayıcı araçları{" "}
            <strong>%100 istemci taraflı (client-side)</strong> olarak kendi internet tarayıcınızda
            çalışır. Ürettiğiniz şifreler, yapıştırdığınız JSON metinleri veya dönüştürdüğünüz
            görseller sunucularımıza yüklenmez, kaydedilmez ve üçüncü taraflara aktarılmaz.
          </p>

          <h2 id="cerezler-ve-adsense">
            4. Çerezler (Cookies) ve Google AdSense / DoubleClick DART Çerezi
          </h2>
          <p>
            Çerezler, ziyaret ettiğiniz web siteleri tarafından tarayıcınıza kaydedilen küçük metin
            dosyalarıdır. Sitemizde temel kullanıcı tercihlerini hatırlamak, trafik istatistiklerini
            anonim olarak analiz etmek ve sürdürülebilir yayıncılık için reklam göstermek amacıyla
            çerezlerden yararlanılabilir.
          </p>
          <ul>
            <li>
              <strong>Google AdSense Üçüncü Taraf Satıcı Çerezleri:</strong> Google, üçüncü taraf bir
              satıcı olarak sitemizde reklam sunmak için çerezlerden yararlanır.
            </li>
            <li>
              <strong>DoubleClick DART Çerezi:</strong> Google&apos;ın DART çerezini kullanması,
              kullanıcıların sitemize ve internetteki diğer sitelere yaptıkları ziyaretlere dayalı
              olarak ilgi alanlarına uygun reklamlar sunulmasına olanak tanır.
            </li>
            <li>
              <strong>Kişiselleştirilmiş Reklamları Devre Dışı Bırakma:</strong> Kullanıcılar,{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan underline"
              >
                Google Reklam Ayarları
              </a>{" "}
              sayfasını veya{" "}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan underline"
              >
                Google Reklam ve Gizlilik Politikası
              </a>{" "}
              adresini ziyaret ederek DART çerezinin ve kişiselleştirilmiş reklamcılığın
              kullanılmasını istedikleri zaman devre dışı bırakabilirler.
            </li>
          </ul>
          <p>
            Ayrıca tarayıcınızın ayarlarından tüm çerezleri engelleyebilir veya mevcut çerezleri
            silebilirsiniz. Çerezlerin devre dışı bırakılması sitedeki içeriklere ve ücretsiz
            araçlara erişiminizi engellemez.
          </p>

          <h2 id="ucuncu-taraf-baglantilar">5. Üçüncü Taraf Bağlantılar</h2>
          <p>
            Makalelerimiz ve ürün sayfalarımız (örneğin GitHub üzerindeki açık kaynak depolarımız)
            harici web sitelerine bağlantılar içerebilir. Bağlantı verilen üçüncü taraf sitelerin
            gizlilik uygulamalarından ilgili sitelerin kendi politikaları geçerlidir.
          </p>

          <h2 id="kvkk-haklari">6. 6698 Sayılı KVKK Kapsamındaki Haklarınız</h2>
          <p>KVKK&apos;nın 11. maddesi uyarınca veri sahibi olarak aşağıdaki haklara sahipsiniz:</p>
          <ul>
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme ve bilgi talep etme,</li>
            <li>
              İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,
            </li>
            <li>Eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme,</li>
            <li>
              KVKK&apos;nın 7. maddesinde öngörülen şartlar çerçevesinde kişisel verilerinizin
              silinmesini veya yok edilmesini talep etme,
            </li>
            <li>
              Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep
              etme.
            </li>
          </ul>
          <p>
            Bu haklarınıza ilişkin taleplerinizi{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-cyan underline">
              {siteConfig.email}
            </a>{" "}
            adresine yazılı olarak iletebilirsiniz. Başvurularınız en geç 30 gün içinde ücretsiz
            olarak sonuçlandırılır.
          </p>

          <h2 id="degisiklikler">7. Politika Güncellemeleri</h2>
          <p>
            {siteConfig.name}, yasal düzenlemeler veya hizmet kapsamındaki değişiklikler
            doğrultusunda işbu Gizlilik Politikası&apos;nı güncelleyebilir. Güncel metin yayınlandığı
            tarihte yürürlüğe girer.
          </p>
        </article>
      </div>
    </div>
  );
}
