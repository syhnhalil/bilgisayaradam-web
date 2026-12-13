"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";
import type { TocItem } from "@/data/posts";
import { cn } from "@/lib/utils";

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: 0 },
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav aria-label="İçindekiler" className="card p-5">
      <p className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-cyan uppercase">
        <List className="h-3.5 w-3.5" />
        İçindekiler
      </p>
      <ul className="mt-4 space-y-2 border-l border-line pl-3.5 text-sm">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id} className={cn(item.level === 3 && "pl-3")}>
              <a
                href={`#${item.id}`}
                className={cn(
                  "block leading-snug transition-colors",
                  active ? "font-medium text-cyan" : "text-muted hover:text-white",
                )}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
