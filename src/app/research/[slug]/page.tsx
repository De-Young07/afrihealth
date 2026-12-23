import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import { getPublicationBySlug, readDatabase } from "@/lib/db";
import {
  buildBreadcrumbJsonLd,
  buildDynamicOgUrl,
  buildScholarlyArticleJsonLd,
  getCanonicalBase
} from "@/lib/seo";
import { ShareBar } from "@/components/ShareBar";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [pub, db] = await Promise.all([getPublicationBySlug(slug), readDatabase()]);
  if (!pub) return { title: "Publication Not Found" };
  const base = getCanonicalBase(db.siteConfig.domain);
  const title = `${pub.reportCode}: ${pub.title}`;
  const ogImage = buildDynamicOgUrl(
    { title: pub.title, category: pub.type, dateline: pub.reportCode },
    base
  );

  return {
    title,
    description: pub.executiveSummary,
    keywords: pub.tags,
    alternates: { canonical: `${base}/research/${pub.slug}` },
    openGraph: {
      type: "article",
      url: `${base}/research/${pub.slug}`,
      title,
      description: pub.executiveSummary,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: pub.executiveSummary,
      images: [ogImage]
    }
  };
}

export default async function PublicationDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [pub, db] = await Promise.all([getPublicationBySlug(slug), readDatabase()]);
  if (!pub) notFound();

  const scholarlyJsonLd = buildScholarlyArticleJsonLd(pub, db.siteConfig);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(
    [
      { name: "Home", path: "/" },
      { name: "Research & Policy", path: "/research" },
      { name: pub.reportCode, path: `/research/${pub.slug}` }
    ],
    db.siteConfig.domain
  );

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(scholarlyJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Link
        href="/research"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted hover:text-emerald-950"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Publications</span>
      </Link>

      <header className="mt-6">
        <p className="font-mono text-xs text-terracotta font-semibold">
          {pub.reportCode} · {pub.type} · {pub.publishedAt}
        </p>

        <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-bold leading-[1.15] tracking-tight text-emerald-950">
          {pub.title}
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-ink-muted">
          {pub.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 text-xs text-ink-muted">
          <div>
            <p className="font-semibold text-ink">{pub.authors.join(", ")}</p>
            <p className="mt-0.5">Review: {pub.medicalOrPeerReviewer}</p>
          </div>

          <a
            href={`/api/publications/${pub.slug}/download`}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2.5 text-xs font-semibold text-ivory hover:bg-emerald-800 transition"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Summary</span>
          </a>
        </div>

        <div className="mt-6">
          <ShareBar title={`${pub.reportCode}: ${pub.title}`} path={`/research/${pub.slug}`} />
        </div>
      </header>

      {pub.coverImageUrl && (
        <figure className="mt-8">
          <div className="overflow-hidden rounded-2xl border border-border bg-ivory-warm/40">
            <img
              src={pub.coverImageUrl}
              alt={pub.coverImageCaption || pub.title}
              className="w-full h-auto max-h-[680px] object-contain mx-auto"
            />
          </div>
          {pub.coverImageCaption && (
            <figcaption className="mt-2.5 text-xs text-ink-subtle">
              {pub.coverImageCaption}
            </figcaption>
          )}
        </figure>
      )}

      <div className="mt-12 space-y-12 text-base leading-[1.8] text-ink">
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
            Executive Summary
          </h2>
          <p className="mt-3">{pub.executiveSummary}</p>
        </section>

        <section className="border-t border-border pt-8">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
            Methodology
          </h2>
          <p className="mt-3 text-ink-muted">{pub.methodology}</p>
        </section>

        <section className="border-t border-border pt-8">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
            Key Findings
          </h2>
          <ul className="mt-4 space-y-3">
            {pub.keyFindings.map((finding, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-terracotta shrink-0" />
                <span>{finding}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-border pt-8">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
            Policy Recommendations
          </h2>
          <ol className="mt-4 space-y-4">
            {pub.policyRecommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start gap-3.5">
                <span className="font-mono text-xs font-bold text-terracotta mt-1">
                  0{idx + 1}.
                </span>
                <span>{rec}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-border pt-8">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
            Suggested Citation
          </h2>
          <p className="mt-3 font-mono text-xs leading-relaxed text-ink-muted">
            {pub.citationText}
          </p>
        </section>
      </div>
    </article>
  );
}
