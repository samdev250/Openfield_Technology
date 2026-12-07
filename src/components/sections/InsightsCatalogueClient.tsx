"use client";

import { ArrowRight, BookOpen, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ActionLink } from "@/components/ui/Button";

export interface PublicArticleItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  author_display_name: string | null;
  reading_time_minutes: number;
  published_at: string | null;
  category_name: string | null;
}

export function InsightsCatalogueClient({
  initialArticles,
}: {
  initialArticles: PublicArticleItem[];
}) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = useMemo(() => {
    const unique = new Set<string>();
    initialArticles.forEach((a) => {
      if (a.category_name) unique.add(a.category_name);
    });
    return Array.from(unique);
  }, [initialArticles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialArticles.filter((article) => {
      const matchesCat =
        selectedCategory === "all" ||
        article.category_name === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        (article.author_display_name ?? "").toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [initialArticles, query, selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-of-navy/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-of-navy/50"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, topics, or authors..."
            aria-label="Search insights"
            className="h-10 w-full border border-of-navy/15 bg-of-light/60 pl-10 pr-4 text-sm text-of-navy placeholder:text-of-navy/50 focus:border-of-blue focus:bg-white focus:outline-none"
          />
        </div>

        {categories.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 text-xs font-medium transition-colors border border-transparent ${
                selectedCategory === "all"
                  ? "bg-of-navy text-white"
                  : "bg-of-light text-of-navy hover:bg-of-navy/10"
              }`}
            >
              All Topics
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors border border-transparent ${
                  selectedCategory === cat
                    ? "bg-of-blue text-white"
                    : "bg-of-light text-of-navy hover:bg-of-navy/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="flex h-full flex-col justify-between border border-of-navy/10 bg-white p-7 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-of-navy/60">
                  {article.category_name ? (
                    <span className="border border-of-blue/20 bg-of-blue/10 px-2 py-0.5 font-semibold text-of-blue">
                      {article.category_name}
                    </span>
                  ) : null}
                  <span>{article.reading_time_minutes} min read</span>
                  {article.author_display_name ? (
                    <span>· {article.author_display_name}</span>
                  ) : null}
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-of-navy">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-of-navy/75">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-of-navy/10">
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-of-blue hover:underline"
                >
                  Read article
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-of-navy/12 bg-white p-10 text-center shadow-sm">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center bg-of-navy text-white">
            <BookOpen className="h-6 w-6 text-of-green" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold text-of-navy">
            {initialArticles.length === 0
              ? "Insights Publishing System Ready"
              : "No Articles Match Your Search"}
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-of-navy/75">
            {initialArticles.length === 0
              ? "No placeholder articles are fabricated here. Published articles, categories, author attributions, and SEO metadata will appear here automatically once authored through the admin CMS."
              : "Try adjusting your search query or topic filter."}
          </p>
          <div className="mt-7">
            <ActionLink href="/contact" variant="primary">
              Request a Briefing
            </ActionLink>
          </div>
        </div>
      )}
    </div>
  );
}
