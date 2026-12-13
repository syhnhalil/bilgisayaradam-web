import type { Metadata } from "next";
import {
  ArrowUpRight,
  BookOpenCheck,
  Captions,
  FolderGit2,
  Gauge,
  HelpCircle,
  Layers,
} from "lucide-react";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ButtonLink } from "@/components/ui/Button";
import { GithubIcon, PlayStoreIcon, AppleIcon } from "@/components/ui/icons";
import { MelodifyInteractive } from "@/components/melodify/MelodifyInteractive";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import {
  melodifyCatalogSample,
  melodifyFeatures,
  melodifyLevels,
  melodifyStats,
} from "@/data/melodify";
import { absoluteUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Melodify — Şarkılarla Seviye Bazlı İngilizce Öğrenimi (A1 – C2)",
  description:
    "Sevdiğiniz İngilizce şarkılarla A1'den C2'ye seviye bazlı dil öğrenin: YouTube entegreli senkronize Türkçe altyazı, 0.75x–1.25x hız kontrolü, dokunmatik Kelime Kartı, sesli telaffuz ve Mini Kelime Testi.",
  alternates: { canonical: "/melodify" },
  openGraph: {
    title: "Melodify — Şarkılarla Seviye Bazlı İngilizce Öğrenimi | Bilgisayar Adam",
    description:
      "A1–C2 seviye sistemi, senkronize Türkçe altyazı, Kelime Kartı ile anlık anlam/telaffuz ve şarkıya özel Mini Kelime Testi.",
    url: absoluteUrl("/melodify"),
    images: [
      {
        url: "/images/melodify-2-levels.jpg",
        width: 716,
        height: 1600,
        alt: "Melodify — Şarkılarla Seviye Bazlı İngilizce Öğrenimi",
      },
    ],
  },
};

const featureIconMap = {
  layers: Layers,
  subtitles: Captions,
  gauge: Gauge,
  book: BookOpenCheck,
  quiz: HelpCircle,
  github: FolderGit2,
} as const;

export default function MelodifyPage() {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Melodify — Şarkılarla Seviye Bazlı İngilizce Öğrenimi",
    operatingSystem: "Android, iOS",
    applicationCategory: "EducationalApplication",
    softwareVersion: melodifyCatalogSample.version,
    description:
      "A1'den C2'ye seviye bazlı şarkılar, YouTube entegreli senkronize Türkçe altyazı, 0.75x–1.25x oynatma hızı, dokunmatik Kelime Kartı ve her şarkıya özel Mini Kelime Testi ile İngilizce öğrenme uygulaması.",
    screenshot: [
      absoluteUrl("/images/melodify-1-splash.jpg"),
      absoluteUrl("/images/melodify-2-levels.jpg"),
      absoluteUrl("/images/melodify-3-songs.jpg"),
      absoluteUrl("/images/melodify-4-player.jpg"),
      absoluteUrl("/images/melodify-5-wordcard.jpg"),
      absoluteUrl("/images/melodify-6-quiz.jpg"),
    ],
    url: absoluteUrl("/melodify"),
    author: { "@id": `${siteConfig.url}/#organization` },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "TRY",
    },
  };

  return (
    <div className="pt-32 pb-16">
      <JsonLd
        data={[
          appSchema,
          breadcrumbSchema([
            { name: "Ana Sayfa", path: "/" },
            { name: "Melodify", path: "/melodify" },
          ]),
        ]}
      />

      {/* ÜRÜN HERO */}
      <section className="container-x relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[min(90vw,760px)] -translate-x-1/2 rounded-full bg-linear-to-r from-cyan/20 via-violet/20 to-cyan/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <SectionHeading
            as="h1"
            align="center"
            eyebrow="MELODIFY · A1'DEN C2'YE DİL & MÜZİK DENEYİMİ"
            title="Şarkılarla Seviye Bazlı İngilizce Öğrenimi"
            highlight={[1, 3]}
            description="Sıkıcı gramer listeleri yerine sevdiğiniz şarkılarla İngilizce öğrenin. A1'den C2'ye seviyenizi seçin, YouTube entegreli senkronize Türkçe altyazıyla dinleyin, bilmediğiniz kelimeye dokunarak anlamını ve telaffuzunu anında görün, ardından Mini Kelime Testi ile öğrendiklerinizi pekiştirin."
          />

          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#canli-onizleme"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-void transition-shadow hover:shadow-[0_0_36px_rgba(0,229,255,0.7)]"
              >
                Uygulama Ekranlarını İncele
              </a>
              <a
                href={siteConfig.melodifyCatalog}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-cyan/60"
              >
                <GithubIcon className="h-4 w-4 text-cyan" />
                melodify-catalog Deposu
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          {/* İstatistikler */}
          <Reveal delay={0.42}>
            <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {melodifyStats.map((item) => (
                <div key={item.label} className="card p-4 text-center">
                  <dt className="font-mono text-xs text-muted">{item.label}</dt>
                  <dd className="text-gradient mt-1 font-display text-xl font-semibold sm:text-2xl">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* İNTERAKTİF TELEFON MOCKUP & 6 GERÇEK EKRAN GÖRÜNTÜSÜ GALERİSİ */}
      <section id="canli-onizleme" className="container-x mt-20 scroll-mt-28">
        <MelodifyInteractive />
      </section>

      {/* REKLAM ALANI */}
      <div className="container-x">
        <AdSlot slot="melodify-mid-banner" format="horizontal" />
      </div>

      {/* ÖZELLİK KARTLARI */}
      <section className="container-x py-16">
        <SectionHeading
          eyebrow="TEMEL ÖZELLİKLER"
          title="Dinle, Dokun, Anla ve Mini Testle Kalıcı Öğren"
          highlight={[1, 4]}
          description="Melodify, bir şarkıyı pasifçe dinlemekten çıkarıp kulak aşinalığı, telaffuz ve bağlamsal kelime hazinesi kazandıran etkileşimli bir dil stüdyosuna dönüştürür."
        />

        <Reveal stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {melodifyFeatures.map((feat) => {
            const Icon = featureIconMap[feat.icon];
            return (
              <SpotlightCard key={feat.title} className="p-7">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-cyan/10 text-cyan">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{feat.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{feat.description}</p>
              </SpotlightCard>
            );
          })}
        </Reveal>
      </section>

      {/* A1 -> C2 SEVİYE HARİTASI */}
      <section className="container-x py-10" aria-labelledby="seviye-sistemi-baslik">
        <SectionHeading
          eyebrow="A1 → C2 SEVİYE MİMARİSİ"
          title="Kulağınızı Adım Adım Gerçek İngilizce Akışına Alıştırın"
          highlight={[3, 4]}
          description="Şarkılar rastgele değil; artikülasyon hızı, ses yutmaları (connected speech) ve deyimsel yoğunluğa göre 6 CEFR seviyesinde yapılandırılmıştır."
        />

        <Reveal stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {melodifyLevels.map((lvl) => (
            <div key={lvl.code} className="card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full border px-3 py-0.5 font-mono text-xs font-semibold"
                    style={{
                      borderColor: `${lvl.color}66`,
                      backgroundColor: `${lvl.color}1a`,
                      color: lvl.color,
                    }}
                  >
                    {lvl.code}
                  </span>
                  <span className="font-mono text-[11px] text-muted">CEFR Standardı</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">{lvl.name}</h3>
                <p className="mt-1 text-xs font-medium text-fg/85">{lvl.tempo}</p>
              </div>
              <p className="mt-4 border-t border-line pt-3 text-xs text-muted">{lvl.detail}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* KATALOG MİMARİSİ & İNDİRME / İNCELEME BAĞLANTILARI */}
      <section className="container-x pt-12">
        <SpotlightCard className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <Eyebrow>BULUT KATALOG MİMARİSİ</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
              GitHub Tabanlı Şarkı, Altyazı ve Kelime Testi Kataloğu
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Melodify&apos;daki seviye listeleri, zaman damgalı İngilizce–Türkçe şarkı sözleri,
              dokunmatik kelime kartı açıklamaları ve mini kelime testleri{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-cyan">
                syhnhalil/melodify-catalog
              </code>{" "}
              yapısıyla uyumlu modüler JSON paketleri üzerinden güncellenir. Böylece mağaza
              güncellemesi beklemeden yeni şarkılar ve seviyeler uygulamaya anında eklenir.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={siteConfig.melodifyCatalog}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-cyan hover:text-cyan"
              >
                <GithubIcon className="h-4 w-4" />
                Katalog Kaynak Kodunu İncele
              </a>
              <ButtonLink
                href="/blog/mobil-uygulama-mimarisi-olceklenebilir-tasarim"
                variant="ghost"
                magnetic={false}
              >
                Mimari Makalesini Oku
                <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          <div className="space-y-3.5 rounded-2xl border border-line bg-void/80 p-6">
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              PLATFORM &amp; DAĞITIM KANALLARI
            </p>
            <a
              href={siteConfig.melodifyCatalog}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-line bg-surface p-4 transition-colors hover:border-cyan/60"
            >
              <span className="flex items-center gap-3">
                <PlayStoreIcon className="h-5 w-5 text-cyan" />
                <span>
                  <span className="block text-sm font-semibold text-white">
                    Android Paketi &amp; Sürümler
                  </span>
                  <span className="block font-mono text-xs text-muted">
                    Google Play / GitHub Releases
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted" />
            </a>
            <a
              href={siteConfig.melodifyCatalog}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-line bg-surface p-4 transition-colors hover:border-cyan/60"
            >
              <span className="flex items-center gap-3">
                <AppleIcon className="h-5 w-5 text-white" />
                <span>
                  <span className="block text-sm font-semibold text-white">
                    iOS Önizleme &amp; Yol Haritası
                  </span>
                  <span className="block font-mono text-xs text-muted">
                    Sürüm Notları &amp; Katalog
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted" />
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-line bg-surface p-4 transition-colors hover:border-cyan/60"
            >
              <span className="flex items-center gap-3">
                <GithubIcon className="h-5 w-5 text-violet-400" />
                <span>
                  <span className="block text-sm font-semibold text-white">Geliştirici Profili</span>
                  <span className="block font-mono text-xs text-muted">github.com/syhnhalil</span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted" />
            </a>
          </div>
        </SpotlightCard>
      </section>
    </div>
  );
}
