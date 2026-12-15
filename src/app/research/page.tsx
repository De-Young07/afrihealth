import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Download, BookOpen, ShieldCheck, FileSpreadsheet } from "lucide-react";
import { getPublishedPublications } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Research & Policy Publications Hub",
  description:
    "Open-access African public health research reports, policy papers, health financing scorecards, and community surveys in low-bandwidth HTML and downloadable formats."
};

export default async function ResearchPage({
  searchParams
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  const selectedType = params.type || "All";
  const allPubs = await getPublishedPublications();
  const filtered =
    selectedType === "All"
      ? allPubs
      : allPubs.filter((p) => p.type === selectedType);

  const types = Array.from(new Set(allPubs.map((p) => p.type)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
          AfriHealth Watch Research & Policy Hub
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
          Research Reports, Policy Papers & Health Surveys
        </h1>
        <p className="mt-3 max-w-3xl text-base text-ink-muted leading-relaxed">
          Every AfriHealth Watch publication is engineered <strong>HTML-first</strong> so policymakers, health workers, and students on mobile data can read executive summaries, methodologies, and recommendations immediately—with ultra-lightweight downloadable briefs (&lt;200 KB) for offline reference.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/research"
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              selectedType === "All"
                ? "bg-emerald-900 text-ivory"
                : "border border-border-strong bg-white text-ink hover:border-emerald-900"
            }`}
          >
            All Publications ({allPubs.length})
          </Link>
          {types.map((t) => (
            <Link
              key={t}
              href={`/research?type=${encodeURIComponent(t)}`}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                selectedType === t
                  ? "bg-emerald-900 text-ivory"
                  : "border border-border-strong bg-white text-ink hover:border-emerald-900"
              }`}
            >
              {t}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {filtered.map((pub) => (
          <article
            key={pub.id}
            className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-editorial"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-emerald-900 px-2.5 py-1 font-semibold text-ivory">
                  {pub.reportCode}
                </span>
                <span className="rounded bg-ivory-warm px-2.5 py-1 font-semibold text-emerald-950">
                  {pub.type}
                </span>
                <span className="text-ink-muted">Published: {pub.publishedAt}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-emerald-800 font-semibold">
                <FileSpreadsheet className="h-3.5 w-3.5" />
                {pub.downloads} downloads
              </span>
            </div>

            <Link href={`/research/${pub.slug}`} className="mt-4 block group">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950 group-hover:text-emerald-800">
                {pub.title}
              </h2>
            </Link>
            <p className="mt-2 text-base font-medium text-ink-muted">{pub.subtitle}</p>

            <div className="mt-4 rounded-xl border border-border bg-ivory p-4 text-sm leading-relaxed text-ink">
              <strong className="font-mono text-xs uppercase tracking-wider text-emerald-900 block mb-1">
                Executive Summary
              </strong>
              {pub.executiveSummary}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 text-xs text-ink-muted">
              <div className="space-y-1">
                <p>
                  <strong className="text-ink">Authors:</strong> {pub.authors.join(", ")}
                </p>
                <p className="inline-flex items-center gap-1 text-emerald-800 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Peer / Clinical Reviewer: {pub.medicalOrPeerReviewer}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/research/${pub.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-white px-4 py-2 text-xs font-semibold text-ink hover:border-emerald-900"
                >
                  <BookOpen className="h-4 w-4 text-emerald-800" />
                  <span>Read Full HTML Paper</span>
                </Link>
                <a
                  href={`/api/publications/${pub.slug}/download`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-ivory hover:bg-emerald-800"
                >
                  <Download className="h-4 w-4" />
                  <span>Download ({pub.fileSizeLabel})</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
