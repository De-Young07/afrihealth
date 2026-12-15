import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Download,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Quote
} from "lucide-react";
import { getPublicationBySlug } from "@/lib/db";
import { ShareBar } from "@/components/ShareBar";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pub = await getPublicationBySlug(slug);
  if (!pub) return { title: "Publication Not Found" };
  return {
    title: `${pub.reportCode}: ${pub.title}`,
    description: pub.executiveSummary
  };
}

export default async function PublicationDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pub = await getPublicationBySlug(slug);
  if (!pub) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <Link
        href="/research"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-900 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Research & Policy Hub</span>
      </Link>

      <header className="rounded-3xl border border-border bg-white p-6 sm:p-9 shadow-editorial">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="rounded bg-emerald-900 px-2.5 py-1 font-semibold text-ivory">
            {pub.reportCode}
          </span>
          <span className="rounded bg-terracotta-light px-2.5 py-1 font-semibold text-terracotta-dark">
            {pub.type}
          </span>
          <span className="text-ink-muted">Published {pub.publishedAt}</span>
        </div>

        <h1 className="mt-4 font-serif text-3xl sm:text-4xl font-bold leading-tight text-emerald-950">
          {pub.title}
        </h1>
        <p className="mt-3 text-lg text-ink-muted">{pub.subtitle}</p>

        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-border pt-4 text-xs sm:grid-cols-2">
          <div>
            <p className="text-ink-subtle font-mono uppercase">Authors</p>
            <p className="mt-0.5 font-semibold text-ink">{pub.authors.join(", ")}</p>
          </div>
          <div>
            <p className="text-ink-subtle font-mono uppercase">Peer & Clinical Review</p>
            <p className="mt-0.5 inline-flex items-center gap-1 font-semibold text-emerald-900">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>{pub.medicalOrPeerReviewer}</span>
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="inline-flex items-center gap-1.5 text-ink-muted">
              <MapPin className="h-3.5 w-3.5 text-emerald-800" />
              <span>
                <strong>Geographic Scope:</strong> {pub.countryScope} — {pub.regionsCovered.join(", ")}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <a
            href={`/api/publications/${pub.slug}/download`}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-800 transition"
          >
            <Download className="h-4 w-4" />
            <span>Download Offline Brief ({pub.fileSizeLabel})</span>
          </a>
          <span className="font-mono text-xs text-ink-muted">
            {pub.downloads} verified downloads
          </span>
        </div>

        <div className="mt-5">
          <ShareBar title={`${pub.reportCode}: ${pub.title}`} path={`/research/${pub.slug}`} />
        </div>
      </header>

      {/* HTML-First Sections */}
      <section className="rounded-2xl border border-border bg-white p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-terracotta">
            01 · Executive Summary
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-ink">
            {pub.executiveSummary}
          </p>
        </div>

        <div className="border-t border-border pt-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-900">
            02 · Methodology & Ethical Standards
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
            {pub.methodology}
          </p>
        </div>

        <div className="border-t border-border pt-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-900">
            03 · Key Empirical Findings
          </h2>
          <ul className="mt-3 space-y-3 text-sm leading-relaxed text-ink">
            {pub.keyFindings.map((finding, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-800 shrink-0" />
                <span>{finding}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-border pt-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-terracotta">
            04 · Actionable Policy Recommendations
          </h2>
          <ol className="mt-3 space-y-3 text-sm leading-relaxed text-ink">
            {pub.policyRecommendations.map((rec, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-border bg-ivory p-4"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-900 font-mono text-xs font-bold text-ivory">
                  {idx + 1}
                </span>
                <span>{rec}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Citation Card */}
      <section className="rounded-2xl border border-border-strong bg-ivory-warm p-6">
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-950">
          <Quote className="h-4 w-4 text-emerald-800" />
          <span>Suggested Academic & Policy Citation</span>
        </div>
        <p className="mt-2 font-mono text-xs leading-relaxed text-ink bg-white p-3.5 rounded-lg border border-border">
          {pub.citationText}
        </p>
      </section>
    </article>
  );
}
