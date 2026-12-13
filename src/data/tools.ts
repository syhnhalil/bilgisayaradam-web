export const tools = [
  {
    slug: "sifre-olusturucu",
    title: "Şifre Oluşturucu & Güç Analizörü",
    shortTitle: "Şifre Oluşturucu",
    description:
      "Kriptografik olarak güvenli rastgele şifreler üretin, entropi ve tahmini kırılma süresini anında görün.",
    icon: "key",
  },
  {
    slug: "json-formatlayici",
    title: "JSON Formatlayıcı, Doğrulayıcı & Küçültücü",
    shortTitle: "JSON Formatlayıcı",
    description:
      "JSON verinizi güzelleştirin, hataları satır ve sütun bilgisiyle bulun veya tek satıra küçültün.",
    icon: "braces",
  },
  {
    slug: "webp-donusturucu",
    title: "Görsel Boyutlandırma & WebP Dönüştürücü",
    shortTitle: "WebP Dönüştürücü",
    description:
      "Görsellerinizi sunucuya yüklemeden tarayıcınızda yeniden boyutlandırın ve WebP, JPEG veya PNG'ye dönüştürün.",
    icon: "image",
  },
  {
    slug: "kdv-hesaplayici",
    title: "KDV, Komisyon & Yazılım Maliyet Hesaplayıcı",
    shortTitle: "Maliyet Hesaplayıcı",
    description:
      "KDV dahil/hariç tutarları, pazar yeri komisyonlarını ve yazılım projesi maliyetlerini saniyeler içinde hesaplayın.",
    icon: "calculator",
  },
] as const;

export type ToolSlug = (typeof tools)[number]["slug"];
