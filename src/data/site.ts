export const siteConfig = {
  name: "Bilgisayar Adam",
  shortName: "BilgisayarAdam",
  url: "https://bilgisayaradam.com.tr",
  locale: "tr_TR",
  title: "Bilgisayar Adam — Teknolojinin Geleceğini Kodluyor ve Tasarlıyoruz",
  description:
    "Bilgisayar Adam; yazılım geliştirme, mobil uygulamalar, ücretsiz çevrim içi araçlar ve derinlemesine teknoloji yazılarıyla geleceğin dijital deneyimlerini inşa eden bağımsız bir teknoloji stüdyosudur.",
  keywords: [
    "Bilgisayar Adam",
    "yazılım geliştirme",
    "teknoloji blogu",
    "Melodify",
    "ücretsiz online araçlar",
    "şifre oluşturucu",
    "JSON formatlayıcı",
    "WebP dönüştürücü",
    "KDV hesaplama",
    "Next.js",
    "mobil uygulama",
  ],
  email: "iletisim@bilgisayaradam.com.tr",
  city: "İstanbul, Türkiye",
  github: "https://github.com/syhnhalil",
  melodifyCatalog: "https://github.com/syhnhalil/melodify-catalog",
  /** AdSense yayıncı kimliğinizi buraya veya NEXT_PUBLIC_ADSENSE_CLIENT ortam değişkenine girin. */
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "",
  lastUpdated: "2026-12-16",
} as const;

export const navLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/melodify", label: "Melodify" },
  { href: "/blog", label: "Blog" },
  { href: "/araclar", label: "Araçlar" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
] as const;

export const footerLinks = {
  Keşfet: [
    { href: "/melodify", label: "Melodify" },
    { href: "/blog", label: "Teknoloji Blogu" },
    { href: "/araclar", label: "Ücretsiz Araçlar" },
  ],
  Kurumsal: [
    { href: "/hakkimizda", label: "Hakkımızda" },
    { href: "/iletisim", label: "İletişim" },
  ],
  Yasal: [
    { href: "/gizlilik-politikasi", label: "Gizlilik Politikası" },
    { href: "/matematify-privacy", label: "Matematify Gizlilik" },
    { href: "/kullanim-sartlari", label: "Kullanım Şartları" },
  ],
} as const;

export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}
