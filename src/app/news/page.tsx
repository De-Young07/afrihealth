import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { getPublishedArticles } from "@/lib/db";
import { ArticleCategory } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Health News & Journalism",
  description:
    "African public health news, investigative health journalism, policy analysis, and public health reports."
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
      `${a.title} ${a.subtitle} ${a.excerpt} ${a.authorName} ${a.tags.join(" ")}`
        .toLowerCase()
        .includes(query);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      {/* Clean Page Header */}
      <div className="flex flex-col gap-6 border-b border-border pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
            Newsroom
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-emerald-950">
            Health News &amp; Journalism
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Evidence-based reporting on primary healthcare, epidemic preparedness, health policy, and community health across Nigeria and Africa.
          </p>
        </div>

        <form action="/news" method="GET" className="flex w-full max-w-sm gap-2">
          {selectedCategory !== "All" && (
            <input type="hidden" name="category" value={selectedCategory} />
          )}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
            <input
              type="search"
              name="q"
              defaultValue={params.q || ""}
              placeholder="Filter coverage..."
              className="w-full rounded-lg border border-border-strong bg-white py-2.5 pl-10 pr-3 text-sm text-ink focus:border-emerald-900 focus:outline-none"
            />
          </div>
        </form>
      </div>

      {/* Minimal Category Filter Bar */}
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/news"
          className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
            selectedCategory === "All"
              ? "bg-emerald-900 text-ivory font-semibold"
              : "text-ink-muted hover:bg-ivory-warm hover:text-ink"
          }`}
        >
          All
        </Link>
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <Link
              key={cat}
              href={`/news?category=${encodeURIComponent(cat)}${params.q ? `&q=${encodeURIComponent(params.q)}` : ""}`}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                active
                  ? "bg-emerald-900 text-ivory font-semibold"
                  : "text-ink-muted hover:bg-ivory-warm hover:text-ink"
              }`}
            >
              {cat}
            </Link>
          );
        })}
      </div>

      {/* Spacious Editorial Feed */}
      {filtered.length === 0 ? (
        <div className="mt-14 py-16 text-center border-t border-border">
          <p className="font-serif text-xl font-bold text-ink">
            No published stories matched your filter.
          </p>
          <Link
            href="/news"
            className="mt-4 inline-block text-sm font-semibold text-emerald-900 underline"
          >
            View all newsroom stories
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between border-t border-border pt-6"
            >
              <div>
                {article.coverImageUrl && (
                  <Link
                    href={`/news/${article.slug}`}
                    className="block mb-4 overflow-hidden rounded-xl border border-border"
                  >
                    <img
                      src={article.coverImageUrl}
                      alt={article.coverImageCaption || article.title}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </Link>
                )}
                <p className="text-xs font-semibold text-terracotta">
                  {article.category}
                </p>
                <Link href={`/news/${article.slug}`} className="mt-2.5 block group">
                  <h2 className="font-serif text-xl font-bold leading-snug text-emerald-950 group-hover:text-emerald-800">
                    {article.title}
                  </h2>
                </Link>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {article.excerpt}
                </p>
              </div>

              <p className="mt-6 text-xs text-ink-subtle">
                {new Date(article.publishedAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                })}
                {" · "}
                {article.readingTimeMinutes} min read
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
