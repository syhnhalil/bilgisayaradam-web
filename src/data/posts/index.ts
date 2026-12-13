import { mobilMimari } from "./mobil-mimari";
import { siberGuvenlik } from "./siber-guvenlik";
import type { BlogBlock, BlogCategory, BlogPost } from "./types";
import { webPerformansi } from "./web-performansi";
import { yapayZekaAjanlari } from "./yapay-zeka-ajanlari";

export type { BlogBlock, BlogCategory, BlogPost } from "./types";

export const posts: BlogPost[] = [
  yapayZekaAjanlari,
  webPerformansi,
  mobilMimari,
  siberGuvenlik,
].sort((a, b) => (a.date < b.date ? 1 : -1));

export const categories: BlogCategory[] = [
  "Yapay Zeka",
  "Web Geliştirme",
  "Mobil",
  "Siber Güvenlik",
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

function blockText(block: BlogBlock): string {
  switch (block.type) {
    case "ul":
    case "ol":
      return block.items.join(" ");
    case "code":
      return block.code;
    case "callout":
      return `${block.title} ${block.text}`;
    default:
      return block.text;
  }
}

export function getWordCount(post: BlogPost): number {
  return post.content
    .map(blockText)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Türkçe okuma hızı ortalaması ~200 kelime/dakika kabul edilir. */
export function getReadingTime(post: BlogPost): number {
  return Math.max(1, Math.ceil(getWordCount(post) / 200));
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export function getToc(post: BlogPost): TocItem[] {
  return post.content.flatMap((b) =>
    b.type === "h2" || b.type === "h3"
      ? [{ id: b.id, text: b.text, level: b.type === "h2" ? 2 : 3 } as TocItem]
      : [],
  );
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function getRelatedPosts(slug: string, limit = 2): BlogPost[] {
  return posts.filter((p) => p.slug !== slug).slice(0, limit);
}
