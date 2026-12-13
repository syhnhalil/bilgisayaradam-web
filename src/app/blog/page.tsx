import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { categories, formatDate, getReadingTime, getWordCount, posts } from "@/data/posts";
import { absoluteUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Teknoloji Blogu — Yazılım Mimarisi, Yapay Zeka ve Siber Güvenlik",
  description:
    "Yapay zeka ajanları, Core Web Vitals web performansı, ölçeklenebilir mobil uygulama mimarisi ve sıfır güven siber güvenlik üzerine kapsamlı Türkçe mühendislik makaleleri.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Teknoloji Blogu | Bilgisayar Adam",
    description:
      "Üretim ortamı deneyimlerine dayanan derinlemesine Türkçe yazılım, yapay zeka ve güvenlik rehberleri.",
    url: absoluteUrl("/blog"),
  },
};

export default function BlogIndexPage() {
  const summaries = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    tags: p.tags,
    date: p.date,
    formattedDate: formatDate(p.date),
    readingTime: getReadingTime(p),
    wordCount: getWordCount(p),
    accent: p.accent,
  }));

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${siteConfig.name} Teknoloji Blogu`,
    description:
      "Yazılım geliştirme, yapay zeka, mobil mimari ve siber güvenlik üzerine özgün Türkçe makaleler.",
    url: absoluteUrl("/blog"),
    inLanguage: "tr-TR",
    publisher: { "@id": `${siteConfig.url}/#organization` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: absoluteUrl(`/blog/${p.slug}`),
      datePublished: p.date,
      author: { "@type": "Organization", name: p.author },
    })),
  };

  return (
    <div className="container-x pt-32 pb-16">
      <JsonLd
        data={[
          blogSchema,
          breadcrumbSchema([
            { name: "Ana Sayfa", path: "/" },
            { name: "Teknoloji Blogu", path: "/blog" },
          ]),
        ]}
      />

      <SectionHeading
        as="h1"
        eyebrow="TEKNOLOJİ & MÜHENDİSLİK BLOGU"
        title="Derinlemesine Yazılım, Mimari ve Yapay Zeka Rehberleri"
        highlight={[1, 4]}
        description="Yüzeysel haberler yerine; kod örnekleri, mimari desenler ve gerçek üretim ortamı dersleriyle hazırlanmış uzun soluklu Türkçe teknik makaleler."
      />

      <div className="mt-12">
        <BlogExplorer items={summaries} categories={categories} />
      </div>

      <AdSlot slot="blog-index-bottom" format="horizontal" />
    </div>
  );
}
