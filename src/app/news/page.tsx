import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Search, ShieldCheck, Clock, ArrowRight } from "lucide-react";
import { getPublishedArticles } from "@/lib/db";
import { ArticleCategory } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Health News & Journalism",
  description:
    "Breaking African public health news, investigative health journalism, policy updates, clinical interviews, and public health reports."
};

const CATEGORIES: ArticleCategory[] = [
  "Breaking Health News",
  "Investigative Journalism",
  "Health Policy",
  "Public Health Reports",
  "Expert Interviews",
  "Features & Opinion"
];

export default async function NewsPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const selectedCategory = params.category || "All";
  const query = (params.q || "").trim().toLowerCase();

  const allArticles = await getPublishedArticles();
  const filtered = allArticles.filter((a) => {
    const matchesCategory =
      selectedCategory === "All" || a.category === selectedCategory;
    const matchesQuery =
      !query ||
      `${a.title} ${a.subtitle} ${a.excerpt} ${a.authorName} ${a.tags.join(" ")} ${a.locationDateline}`
        .toLowerCase()
        .includes(query);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header & Search */}
      <div className="border-b border-border pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
          AfriHealth Watch Newsroom
        </p>
        <div className="mt-2 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
              Health News & Investigative Journalism
            </h1>
            <p className="mt-2 text-base text-ink-muted">
              Original public health investigations, disease surveillance dispatches, policy analyses, and frontline clinician interviews—reviewed under our 5-stage editorial standard.
            </p>
          </div>

          <form action="/news" method="GET" className="flex w-full max-w-md gap-2">
            {selectedCategory !== "All" && (
              <input type="hidden" name="category" value={selectedCategory} />
            )}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
              <input
                type="search"
                name="q"
                defaultValue={params.q || ""}
                placeholder="Filter stories by topic, state, author..."
                className="w-full rounded-lg border border-border-strong bg-white py-2.5 pl-9 pr-3 text-sm text-ink focus:border-emerald-900 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-800"
            >
              Filter
            </button>
          </form>
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/news"
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedCategory === "All"
                ? "bg-emerald-900 text-ivory"
                : "border border-border-strong bg-white text-ink hover:border-emerald-900"
            }`}
          >
            All Coverage ({allArticles.length})
          </Link>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <Link
                key={cat}
                href={`/news?category=${encodeURIComponent(cat)}${params.q ? `&q=${encodeURIComponent(params.q)}` : ""}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-emerald-900 text-ivory"
                    : "border border-border-strong bg-white text-ink hover:border-emerald-900"
                }`}
              >
                {cat}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Articles Listing */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-border bg-white p-10 text-center">
          <p className="font-serif text-xl font-bold text-ink">
            No published stories matched your filter.
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Try clearing your search filter or exploring all newsroom categories.
          </p>
          <Link
            href="/news"
            className="mt-4 inline-block rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-ivory"
          >
            Reset Newsroom Filters
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-sm transition hover:border-emerald-900/50 hover:shadow-editorial"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span
                    className={`rounded px-2 py-0.5 font-semibold ${
                      article.isBreaking
                        ? "bg-terracotta text-white"
                        : "bg-emerald-50 text-emerald-900"
                    }`}
                  >
                    {article.category}
                  </span>
                  <span className="text-ink-subtle">{article.locationDateline}</span>
                </div>

                <Link href={`/news/${article.slug}`} className="mt-3.5 block group">
                  <h2 className="font-serif text-xl font-bold leading-snug text-ink group-hover:text-emerald-900">
                    {article.title}
                  </h2>
                </Link>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {article.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-ivory-warm px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-4 text-xs text-ink-muted space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-ink">{article.authorName}</span>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Clock className="h-3 w-3" />
                    {article.readingTimeMinutes} min
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>
                    {new Date(article.publishedAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric"
                    })}
                  </span>
                  <Link
                    href={`/news/${article.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-emerald-900 hover:underline"
                  >
                    <span>Read</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                {article.medicalReviewer && (
                  <p className="inline-flex items-center gap-1 text-[11px] text-emerald-800 pt-0.5">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">Clinical Review: {article.medicalReviewer}</span>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
