export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; id: string; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "code"; lang: string; code: string }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string };

export type BlogCategory =
  | "Yapay Zeka"
  | "Web Geliştirme"
  | "Mobil"
  | "Siber Güvenlik";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  category: BlogCategory;
  tags: string[];
  date: string;
  updated?: string;
  author: string;
  accent: "cyan" | "violet";
  content: BlogBlock[];
}
