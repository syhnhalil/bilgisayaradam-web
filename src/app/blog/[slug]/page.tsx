import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, Sparkles, User } from "lucide-react";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { CodeBlock } from "@/components/blog/CodeBlock";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import {
  formatDate,
  getPostBySlug,
  getReadingTime,
  getRelatedPosts,
  getToc,
  getWordCount,
  posts,
  type BlogBlock,
} from "@/data/posts";
import { absoluteUrl, siteConfig } from "@/data/site";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Makale Bulunamadı" };
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: absoluteUrl(`/blog/${post.slug}`),
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

function RenderBlock({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return <h2 id={block.id}>{block.text}</h2>;
    case "h3":
      return <h3 id={block.id}>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      );
    case "code":
      return <CodeBlock lang={block.lang} code={block.code} />;
    case "quote":
      return (
        <blockquote className="my-6 rounded-r-2xl border-l-2 border-cyan bg-surface/70 px-5 py-4 italic text-fg">
          {block.text}
        </blockquote>
      );
    case "callout":
      return (
        <div className="my-6 rounded-2xl border border-cyan/30 bg-cyan/[0.06] p-5">
          <p className="flex items-center gap-2 font-display text-sm font-semibold text-cyan">
            <Sparkles className="h-4 w-4" />
            {block.title}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-fg/90">{block.text}</p>
        </div>
      );
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const readingTime = getReadingTime(post);
  const wordCount = getWordCount(post);
  const toc = getToc(post);
  const related = getRelatedPosts(post.slug, 2);
  const midAdIndex = Math.floor(post.content.length / 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description: post.description,
    inLanguage: "tr-TR",
    wordCount,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    url: absoluteUrl(`/blog/${post.slug}`),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${post.slug}`),
    },
    author: {
      "@type": "Organization",
      name: post.author,
      url: siteConfig.url,
    },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };

  return (
    <div className="container-x pt-32 pb-16">
      <JsonLd
        data={[
          articleSchema,
          breadcrumbSchema([
            { name: "Ana Sayfa", path: "/" },
            { name: "Teknoloji Blogu", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-cyan"
      >
        <ArrowLeft className="h-4 w-4" />
        Tüm Makalelere Dön
      </Link>

      {/* Makale Başlığı */}
      <header className="mt-6 max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full border border-cyan/40 bg-cyan/10 px-3.5 py-1 font-mono text-cyan">
            {post.category}
          </span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-muted"
            >
              #{tag}
            </span>
          ))}
        </div>

        <h1 className="mt-5 font-display text-3xl leading-[1.12] font-semibold text-white sm:text-5xl">
          {post.title}
        </h1>

        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{post.excerpt}</p>

        <div className="mt-6 flex flex-wrap items-center gap-5 border-y border-line py-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-cyan" />
            {post.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-cyan" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono">
            <Clock className="h-3.5 w-3.5 text-cyan" />
            {readingTime} dk okuma ({wordCount} kelime)
          </span>
        </div>
      </header>

      {/* Makale Gövdesi + Sabit TOC */}
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_290px] xl:gap-14">
        <div>
          {/* Mobil TOC */}
          <div className="mb-8 lg:hidden">
            <TableOfContents items={toc} />
          </div>

          <article className="prose-ba">
            {post.content.map((block, index) => (
              <div key={index}>
                <RenderBlock block={block} />
                {index === midAdIndex && <AdSlot slot="blog-in-article" format="in-article" />}
              </div>
            ))}
          </article>

          {/* Makale sonu yazar kutusu */}
          <div className="card mt-14 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs text-cyan">YAZAR EKİBİ</p>
              <p className="mt-1 font-display text-lg font-semibold text-white">{post.author}</p>
              <p className="mt-1 text-sm text-muted">
                Modern web, mobil mimari ve yapay zeka sistemleri üzerine sahadan teknik notlar.
              </p>
            </div>
            <Link
              href="/araclar"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-xs font-medium text-white transition-colors hover:border-cyan hover:text-cyan"
            >
              Ücretsiz Araçları Dene
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Masaüstü Yapışkan TOC + Yan Reklam */}
        <aside className="hidden space-y-6 lg:sticky lg:top-28 lg:block">
          <TableOfContents items={toc} />
          <div className="card p-5">
            <p className="font-mono text-xs text-cyan">ÜCRETSİZ ARAÇLAR</p>
            <p className="mt-2 font-display text-base font-semibold text-white">
              Tarayıcı İçi Geliştirici Araç Seti
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Şifre entropi analizi, JSON formatlayıcı, WebP dönüştürücü ve KDV/maliyet
              hesaplayıcıyı hemen kullanın.
            </p>
            <Link
              href="/araclar"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-cyan hover:underline"
            >
              Araçlara Git
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </div>

      {/* İlgili Makaleler */}
      <section className="mt-20 border-t border-line pt-12" aria-labelledby="ilgili-yazilar">
        <h2 id="ilgili-yazilar" className="font-display text-2xl font-semibold text-white">
          Okumaya Devam Edin
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {related.map((rel) => (
            <SpotlightCard key={rel.slug} className="group flex flex-col justify-between p-6">
              <div>
                <span className="font-mono text-xs text-cyan">{rel.category}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-white transition-colors group-hover:text-cyan">
                  <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted">{rel.excerpt}</p>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-muted">
                <span>{getReadingTime(rel)} dk okuma</span>
                <Link
                  href={`/blog/${rel.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-white group-hover:text-cyan"
                >
                  Oku
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
}
