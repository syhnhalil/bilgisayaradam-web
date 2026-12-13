"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Search } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import type { BlogCategory, BlogPost } from "@/data/posts";
import { cn } from "@/lib/utils";

interface PostSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  date: string;
  formattedDate: string;
  readingTime: number;
  wordCount: number;
  accent: BlogPost["accent"];
}

export function BlogExplorer({
  items,
  categories,
}: {
  items: PostSummary[];
  categories: BlogCategory[];
}) {
  const [selected, setSelected] = useState<"Tümü" | BlogCategory>("Tümü");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return items.filter((item) => {
      const catMatch = selected === "Tümü" || item.category === selected;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLocaleLowerCase("tr-TR").includes(q) ||
        item.excerpt.toLocaleLowerCase("tr-TR").includes(q) ||
        item.tags.some((t) => t.toLocaleLowerCase("tr-TR").includes(q))
      );
    });
  }, [items, selected, query]);

  return (
    <div>
      {/* Filtre & Arama Çubuğu */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-surface/70 p-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kategori filtresi">
          {(["Tümü", ...categories] as const).map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-medium transition-all",
                  active
                    ? "border-cyan/60 bg-cyan/15 text-white shadow-[0_0_20px_-6px_rgba(0,229,255,0.7)]"
                    : "border-line bg-void/40 text-muted hover:border-line-strong hover:text-white",
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <label className="relative block w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Makale veya etiket ara..."
            aria-label="Makale ara"
            className="w-full rounded-full border border-line bg-void py-2 pr-4 pl-10 text-sm text-white placeholder:text-muted/70 focus:border-cyan focus:outline-none"
          />
        </label>
      </div>

      {/* Makale Listesi */}
      {filtered.length === 0 ? (
        <div className="card mt-8 p-12 text-center">
          <p className="font-display text-xl text-white">Eşleşen makale bulunamadı</p>
          <p className="mt-2 text-sm text-muted">
            Farklı bir kategori seçebilir veya arama terimini temizleyebilirsiniz.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelected("Tümü");
              setQuery("");
            }}
            className="mt-5 rounded-full border border-line-strong px-5 py-2 text-xs font-medium text-cyan hover:border-cyan"
          >
            Filtreleri Sıfırla
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((post, idx) => (
            <motion.article
              key={post.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <SpotlightCard className="group flex h-full flex-col justify-between p-7 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span
                      className={cn(
                        "rounded-full border px-3 py-1 font-mono",
                        post.accent === "cyan"
                          ? "border-cyan/30 bg-cyan/10 text-cyan"
                          : "border-violet/40 bg-violet/15 text-violet-300",
                      )}
                    >
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-muted">
                      <Clock className="h-3.5 w-3.5 text-cyan" />
                      {post.readingTime} dk okuma · {post.wordCount} kelime
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl leading-snug font-semibold text-white transition-colors group-hover:text-cyan">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>

                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Etiketler">
                    {post.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-line bg-void/60 px-2.5 py-0.5 font-mono text-[11px] text-muted"
                      >
                        #{tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
                  <time dateTime={post.date}>{post.formattedDate}</time>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 font-medium text-white transition-colors group-hover:text-cyan"
                  >
                    Tamamını Oku
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
