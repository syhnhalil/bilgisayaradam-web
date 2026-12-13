import type { Metadata } from "next";
import { ArrowUpRight, Code2, Compass, Cpu, ShieldCheck, Sparkles, Target } from "lucide-react";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Hakkımızda — Bilgisayar Adam'ın Vizyonu ve Hikayesi",
  description:
    "Bilgisayar Adam kimdir? Yazılım mimarisi, mobil ürün geliştirme, ücretsiz geliştirici araçları ve Türkçe teknik yayıncılık vizyonumuzu tanıyın.",
  alternates: { canonical: "/hakkimizda" },
  openGraph: {
    title: "Hakkımızda | Bilgisayar Adam",
    description:
      "Bağımsız dijital mühendislik stüdyosu Bilgisayar Adam'ın kuruluş hikayesi, değerleri ve teknik uzmanlık alanları.",
    url: absoluteUrl("/hakkimizda"),
  },
};

const pillars = [
  {
    icon: Target,
    title: "Performans ve Zanaat",
    text: "Yazdığımız her bileşende milisaniyelerin, erişilebilirliğin ve temiz tipografinin izini sürüyoruz. Hızlı açılan, düzeni kaymayan ve her cihazda kusursuz çalışan arayüzler temel standardımızdır.",
  },
  {
    icon: ShieldCheck,
    title: "Gizlilik Öncelikli Ürünler",
    text: "Kullanıcı verisini gereksiz yere toplayan sistemler yerine, Melodify açık kataloğu ve %100 tarayıcı içinde çalışan web araçları gibi şeffaf mimariler kurguluyoruz.",
  },
  {
    icon: Compass,
    title: "Özgün Türkçe Bilgi Paylaşımı",
    text: "Türkçe yazılım ekosisteminde çeviri özetlerin ötesine geçerek; yapay zeka ajanlarından sıfır güven güvenliğine kadar sahada sınanmış mühendislik rehberleri üretiyoruz.",
  },
];

const expertise = [
  {
    icon: Code2,
    area: "Modern Web Platformları",
    stack: "Next.js App Router · TypeScript · Tailwind CSS · Three.js · GSAP",
  },
  {
    icon: Sparkles,
    area: "Mobil Uygulama Mimarisi",
    stack: "Çevrimdışı Öncelikli Veri Katmanı · Modüler Tasarım · Melodify Ekosistemi",
  },
  {
    icon: Cpu,
    area: "Yapay Zeka & Güvenlik",
    stack: "LLM Ajan İş Akışları · Web Crypto API · Zero Trust & Core Web Vitals",
  },
];

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `Hakkımızda | ${siteConfig.name}`,
    url: absoluteUrl("/hakkimizda"),
    inLanguage: "tr-TR",
    mainEntity: { "@id": `${siteConfig.url}/#organization` },
  };

  return (
    <div className="container-x pt-32 pb-16">
      <JsonLd
        data={[
          aboutSchema,
          breadcrumbSchema([
            { name: "Ana Sayfa", path: "/" },
            { name: "Hakkımızda", path: "/hakkimizda" },
          ]),
        ]}
      />

      <SectionHeading
        as="h1"
        eyebrow="BİZ KİMİZ?"
        title="Mühendislik Disiplinini Estetik ve Faydayla Buluşturuyoruz"
        highlight={[0, 1]}
        description="Bilgisayar Adam (bilgisayaradam.com.tr); modern yazılım mimarisi, kullanıcı odaklı mobil ürünler ve herkesin ücretsiz erişebileceği pratik dijital araçlar geliştirmek amacıyla İstanbul'da kurulmuş bağımsız bir teknoloji girişimidir."
      />

      {/* Hikayemiz */}
      <Reveal className="mt-14">
        <SpotlightCard className="grid gap-8 p-8 sm:p-11 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
            <Eyebrow>HİKAYEMİZ &amp; VİZYONUMUZ</Eyebrow>
            <h2 className="pt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
              Neden Bilgisayar Adam?
            </h2>
            <p>
              İnternet üzerinde basit bir görseli WebP formatına dönüştürmek, bir JSON çıktısını
              doğrulamak ya da gerçekten doyurucu bir Türkçe yazılım makalesi okumak istediğinizde
              çoğu zaman yavaş, karmaşık ve kullanıcı deneyimini ikinci plana atan sayfalarla
              karşılaşırsınız. <strong className="text-white">Bilgisayar Adam</strong>, tam olarak
              bu boşluğu doldurmak için doğdu.
            </p>
            <p>
              Amacımız iki yönlüdür: Bir yandan{" "}
              <strong className="text-white">Melodify</strong> gibi günlük hayata dokunan, hafif ve
              açık veri yapısına sahip ürünler geliştirmek; diğer yandan geliştiricilerin ve dijital
              üreticilerin her gün ihtiyaç duyduğu araçları ve derinlemesine teknik içerikleri tek,
              güvenilir ve yüksek performanslı bir çatı altında sunmak.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-void/70 p-6">
            <div>
              <p className="font-mono text-xs tracking-wider text-cyan uppercase">KURUMSAL ÖZET</p>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-xs text-muted">MARKA</dt>
                  <dd className="mt-0.5 font-medium text-white">{siteConfig.name}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-muted">KONUM</dt>
                  <dd className="mt-0.5 font-medium text-white">{siteConfig.city}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-muted">ODAK ALANLARI</dt>
                  <dd className="mt-0.5 font-medium text-white">
                    Web Mimarisi, Mobil Uygulamalar, Geliştirici Araçları &amp; Teknik Yayıncılık
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-muted">İLETİŞİM</dt>
                  <dd className="mt-0.5 font-mono text-cyan">{siteConfig.email}</dd>
                </div>
              </dl>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>

      {/* Temel İlkeler */}
      <section className="mt-20" aria-labelledby="ilkeler-baslik">
        <h2 id="ilkeler-baslik" className="font-display text-2xl font-semibold text-white sm:text-3xl">
          Tasarım ve Mühendislik İlkelerimiz
        </h2>
        <Reveal stagger className="mt-8 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <SpotlightCard key={p.title} className="p-7">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-cyan/10 text-cyan">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{p.text}</p>
              </SpotlightCard>
            );
          })}
        </Reveal>
      </section>

      {/* Teknik Uzmanlık */}
      <section className="mt-20" aria-labelledby="uzmanlik-baslik">
        <h2 id="uzmanlik-baslik" className="font-display text-2xl font-semibold text-white sm:text-3xl">
          Teknik Uzmanlık Alanlarımız
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {expertise.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.area} className="card p-6">
                <Icon className="h-5 w-5 text-cyan" />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{item.area}</h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-muted">{item.stack}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* İletişim CTA */}
      <div className="card mt-20 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">
            Bizimle Tanışmak İster misiniz?
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Projelerimiz, içeriklerimiz veya iş birliği talepleriniz için her zaman ulaşabilirsiniz.
          </p>
        </div>
        <ButtonLink href="/iletisim" variant="primary">
          İletişim Sayfası
          <ArrowUpRight className="h-4 w-4" />
        </ButtonLink>
      </div>
    </div>
  );
}
