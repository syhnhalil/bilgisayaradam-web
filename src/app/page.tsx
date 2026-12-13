import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Calculator,
  Clock,
  Code2,
  Cpu,
  Disc3,
  Image as ImageIcon,
  KeyRound,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { HeroSceneLazy } from "@/components/three/HeroSceneLazy";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AdSlot } from "@/components/ads/AdSlot";
import { formatDate, getReadingTime, posts } from "@/data/posts";
import { tools } from "@/data/tools";
import { melodifyStats } from "@/data/melodify";

const toolIcons = {
  key: KeyRound,
  braces: Braces,
  image: ImageIcon,
  calculator: Calculator,
} as const;

const capabilities = [
  {
    title: "Modern Web Mimarisi",
    desc: "Next.js App Router, React Server Components ve Core Web Vitals odaklı ultra hızlı arayüzler.",
    icon: Layers,
  },
  {
    title: "Mobil Ürün Geliştirme",
    desc: "Çevrimdışı öncelikli veri senkronizasyonu, 60 FPS akıcı mikro etkileşimler ve modüler mimari.",
    icon: Disc3,
  },
  {
    title: "Yapay Zeka & Otomasyon",
    desc: "Büyük dil modelleri, araç kullanan otonom ajan iş akışları ve üretim seviyesi entegrasyonlar.",
    icon: Cpu,
  },
  {
    title: "Sıfır Güven & Performans",
    desc: "İstemci taraflı gizlilik öncelikli araçlar, güvenlik sertleştirmesi ve uçtan uca gözlemlenebilirlik.",
    icon: ShieldCheck,
  },
];

const tickerItems = [
  "NEXT.JS MİMARİSİ",
  "MELODIFY EKOSİSTEMİ",
  "YAPAY ZEKA AJANLARI",
  "ÜCRETSİZ WEB ARAÇLARI",
  "CORE WEB VITALS 100",
  "SIFIR GÜVEN GÜVENLİĞİ",
  " SİNEMATİK UI / UX",
  "AÇIK KAYNAK KATALOG",
];

export default function HomePage() {
  const latestPosts = posts.slice(0, 3);

  return (
    <>
      {/* SİNEMATİK HERO */}
      <section className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-20">
        {/* Arka plan radyal ışıklar + ızgara */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(0,229,255,0.16),transparent_65%),radial-gradient(ellipse_55%_45%_at_80%_75%,rgba(124,58,237,0.18),transparent_65%)]"
        />
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

        {/* Three.js Parçacık & Geometri Sahnesi */}
        <HeroSceneLazy />

        {/* Alt geçiş maskesi */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-linear-to-t from-void via-void/70 to-transparent"
        />

        <div className="container-x relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <Eyebrow className="mx-auto">
                BİLGİSAYAR ADAM · DİJİTAL MÜHENDİSLİK STÜDYOSU
              </Eyebrow>
            </Reveal>

            <SplitText
              as="h1"
              text="Teknolojinin Geleceğini Kodluyor ve Tasarlıyoruz"
              highlight={[1, 2]}
              delay={0.08}
              stagger={0.07}
              className="mt-7 font-display text-4xl leading-[1.04] font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
            />

            <Reveal delay={0.35}>
              <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                Yüksek performanslı web platformları, şarkılarla seviye bazlı İngilizce öğreten{" "}
                <span className="text-white">Melodify</span> mobil uygulaması, tarayıcınızda anlık
                çalışan ücretsiz geliştirici araçları ve derinlemesine Türkçe mühendislik
                makaleleri.
              </p>
            </Reveal>

            <Reveal delay={0.48}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <ButtonLink href="/melodify" variant="primary">
                  <Sparkles className="h-4 w-4" />
                  Melodify&apos;ı Keşfet
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </ButtonLink>
                <ButtonLink href="/araclar" variant="ghost">
                  <Wrench className="h-4 w-4 text-cyan" />
                  Ücretsiz Araçlar
                </ButtonLink>
              </div>
            </Reveal>

            {/* Mikro metrik şeridi */}
            <Reveal delay={0.6}>
              <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-2 gap-4 rounded-2xl border border-line bg-surface/60 p-4 backdrop-blur-md sm:grid-cols-4">
                <div className="text-center">
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    Web Araçları
                  </dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-white">%100 İstemci</dd>
                </div>
                <div className="text-center">
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    Melodify
                  </dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-cyan">A1 → C2 İngilizce</dd>
                </div>
                <div className="text-center">
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    Performans
                  </dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-white">0.00 CLS</dd>
                </div>
                <div className="text-center">
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    İçerik
                  </dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-white">Derin Rehberler</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* KAYAN TEKNOLOJİ BANDI */}
      <div
        aria-hidden="true"
        className="relative overflow-hidden border-y border-line bg-surface/50 py-3.5"
      >
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-muted"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ADSENSE ÜST REKLAM ALANI (CLS = 0) */}
      <div className="container-x">
        <AdSlot slot="home-top-banner" format="horizontal" />
      </div>

      {/* BENTO GRID VİTRİN */}
      <section className="container-x py-16 md:py-24" aria-labelledby="vitrin-baslik">
        <SectionHeading
          eyebrow="EKOSİSTEM & VİTRİN"
          title="Mühendislik, Ürün ve Bilgi Tek Bir Çatı Altında"
          highlight={[0, 1]}
          description="Geliştirdiğimiz mobil uygulamalardan günlük iş akışınızı hızlandıran tarayıcı içi araçlara ve üretim ortamı deneyimlerini aktaran teknik makalelere kadar Bilgisayar Adam ekosistemini keşfedin."
        />

        <Reveal stagger className="mt-14 grid gap-5 md:grid-cols-6 lg:grid-cols-12">
          {/* 1. Melodify Öne Çıkan Kart (7 sütun) */}
          <SpotlightCard className="relative flex flex-col justify-between overflow-hidden p-7 md:col-span-6 lg:col-span-7 lg:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-linear-to-br from-cyan/25 to-violet/25 blur-3xl"
            />
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs text-cyan">
                  <Disc3 className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: "8s" }} />
                  MOBİL ÜRÜN VİTRİNİ
                </span>
                <span className="font-mono text-xs text-muted">syhnhalil/melodify-catalog</span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-white sm:text-3xl">
                Melodify — Şarkılarla Seviye Bazlı İngilizce Öğrenimi
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                A1&apos;den C2&apos;ye seviyelendirilmiş dünya hitleri, YouTube entegreli senkronize
                Türkçe altyazı, 0.75x–1.25x hız kontrolü, dokunmatik Kelime Kartı ve her şarkıya özel
                Mini Kelime Testi.
              </p>

              {/* Canlı ders & altyazı önizlemesi */}
              <div className="mt-7 flex items-center gap-4 rounded-2xl border border-line bg-void/70 p-4">
                <div className="flex h-10 items-end gap-1" aria-hidden="true">
                  {[0.45, 0.9, 0.6, 1, 0.5, 0.8, 0.35, 0.95, 0.65, 0.4, 0.85, 0.55].map((h, i) => (
                    <span
                      key={i}
                      className="animate-wave w-1 origin-bottom rounded-full bg-linear-to-t from-violet to-cyan"
                      style={{
                        height: `${Math.round(h * 34)}px`,
                        animationDelay: `${i * 0.09}s`,
                      }}
                    />
                  ))}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">
                    B2 · Someone Like You — Adele
                  </p>
                  <p className="truncate font-mono text-xs text-muted">
                    Türkçe Altyazı · 0.75x–1.25x · Kelime Kartı &amp; Mini Test
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <div className="flex gap-6">
                {melodifyStats.slice(0, 3).map((st) => (
                  <div key={st.label}>
                    <p className="font-display text-lg font-semibold text-white">{st.value}</p>
                    <p className="font-mono text-[11px] text-muted">{st.label}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/melodify"
                className="group inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-cyan hover:text-cyan"
              >
                Ürün Sayfasını İncele
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </SpotlightCard>

          {/* 2. İnteraktif Web Araçları Kartı (5 sütun) */}
          <SpotlightCard className="flex flex-col justify-between p-7 md:col-span-6 lg:col-span-5 lg:p-9">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/15 px-3 py-1 font-mono text-xs text-violet-300">
                  <Code2 className="h-3.5 w-3.5 text-cyan" />4 PRATİK ARAÇ
                </span>
                <span className="font-mono text-xs text-muted">Veri Sunucuya Çıkmaz</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold text-white">
                Tarayıcı İçi Ücretsiz Geliştirici Araçları
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                Şifre entropi analizinden HTML5 Canvas tabanlı WebP dönüştürücüye kadar tüm işlemler
                %100 kendi cihazınızda gerçekleşir.
              </p>

              <ul className="mt-6 grid gap-2.5">
                {tools.map((tool) => {
                  const Icon = toolIcons[tool.icon];
                  return (
                    <li key={tool.slug}>
                      <Link
                        href={`/araclar?arac=${tool.slug}`}
                        className="group flex items-center justify-between rounded-xl border border-line bg-void/60 px-3.5 py-2.5 text-sm transition-colors hover:border-cyan/50"
                      >
                        <span className="flex items-center gap-2.5 text-fg">
                          <Icon className="h-4 w-4 text-cyan" />
                          {tool.shortTitle}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-cyan" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6 border-t border-line pt-5">
              <Link
                href="/araclar"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan hover:underline"
              >
                Tüm araçları tam ekranda aç
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </SpotlightCard>

          {/* 3. Marka Yetkinlikleri (4 kart x 3 sütun) */}
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <SpotlightCard
                key={cap.title}
                className="flex flex-col justify-between p-6 md:col-span-3 lg:col-span-3"
              >
                <div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-gradient-to-br from-cyan/15 to-violet/15 text-cyan">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{cap.desc}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </Reveal>
      </section>

      {/* SON TEKNOLOJİ YAZILARI */}
      <section className="container-x py-16 md:py-24" aria-labelledby="blog-vitrin-baslik">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="TEKNOLOJİ BLOGU"
            title="Sahadan Derinlemesine Yazılım ve Mimari Makaleleri"
            highlight={[2, 4]}
            description="Yüzeysel özetler yerine; üretim ortamında karşılaşılan gerçek mühendislik problemlerini, kod örneklerini ve mimari kararları ele alıyoruz."
          />
          <ButtonLink href="/blog" variant="outline">
            Tüm Makaleler ({posts.length})
            <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        <Reveal stagger className="mt-14 grid gap-6 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <SpotlightCard key={post.slug} className="group flex flex-col justify-between p-7">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full border border-line bg-white/[0.04] px-3 py-1 font-mono text-cyan">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-muted">
                    <Clock className="h-3.5 w-3.5" />
                    {getReadingTime(post)} dk okuma
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl leading-snug font-semibold text-white transition-colors group-hover:text-cyan">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-white transition-colors group-hover:text-cyan"
                >
                  Makaleyi Oku
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </Reveal>
      </section>

      {/* ADSENSE ALT REKLAM ALANI */}
      <div className="container-x">
        <AdSlot slot="home-bottom-rectangle" format="rectangle" />
      </div>

      {/* KAPANIŞ CTA */}
      <section className="container-x pt-10 pb-8">
        <SpotlightCard className="relative overflow-hidden p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-linear-to-tr from-violet/30 to-cyan/25 blur-3xl"
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <Eyebrow>İŞ BİRLİĞİ & İLETİŞİM</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
                Bir fikriniz, geri bildiriminiz veya teknik sorunuz mu var?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Bilgisayar Adam ekibiyle ürün geliştirme, açık kaynak projeler veya içerik önerileri
                için doğrudan iletişime geçebilirsiniz.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/iletisim" variant="primary">
                İletişime Geç
                <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/hakkimizda" variant="ghost">
                Hikayemizi Oku
              </ButtonLink>
            </div>
          </div>
        </SpotlightCard>
      </section>
    </>
  );
}
