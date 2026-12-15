import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { searchPlatform } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search Newsroom & Publication Archive",
  description:
    "Search across AfriHealth Watch health journalism, research publications, policy briefs, advocacy campaigns, and community programmes."
};

export default async function SearchPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = (params.q || "").trim();
  const results = query ? await searchPlatform(query) : [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
        Unified Knowledge Archive
      </p>
      <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
        Search Health News, Research & Policy Briefs
      </h1>

      <form action="/search" method="GET" className="mt-6 flex gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search e.g. 'BHCPF', 'maternal', 'Lassa', 'AMR', 'Kano', 'cholera'..."
            className="w-full rounded-xl border border-border-strong bg-white py-3 pl-10 pr-4 text-sm text-ink focus:border-emerald-900 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-ivory hover:bg-emerald-800"
        >
          Search
        </button>
      </form>

      {!query ? (
        <div className="mt-8 rounded-2xl border border-border bg-white p-6">
          <p className="text-xs font-mono uppercase tracking-wider text-ink-muted">
            Popular Public Health Topics
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "Primary Healthcare",
              "BHCPF",
              "Maternal Health",
              "Lassa Fever",
              "AMR",
              "Cholera",
              "Immunisation",
              "Kano",
              "Lagos"
            ].map((term) => (
              <Link
                key={term}
                href={`/search?q=${encodeURIComponent(term)}`}
                className="rounded-full border border-border-strong bg-ivory px-3.5 py-1.5 text-xs font-medium text-ink hover:border-emerald-900"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          <p className="font-mono text-xs text-ink-muted">
            Found <strong>{results.length}</strong> result{results.length === 1 ? "" : "s"} for “{query}”
          </p>
          {results.map((res, idx) => (
            <Link
              key={idx}
              href={res.href}
              className="block rounded-2xl border border-border bg-white p-5 transition hover:border-emerald-900/50 hover:shadow-editorial"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-emerald-900 px-2 py-0.5 text-ivory font-semibold">
                    {res.type}
                  </span>
                  <span className="text-terracotta font-semibold">{res.badge}</span>
                </div>
                <span className="text-ink-subtle">{res.dateOrMeta}</span>
              </div>
              <h2 className="mt-2 font-serif text-xl font-bold text-emerald-950">
                {res.title}
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted line-clamp-2">{res.subtitle}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-900">
                <span>Open Record</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
