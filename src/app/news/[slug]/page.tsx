import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getArticleBySlug, getPublishedArticles, readDatabase } from "@/lib/db";
import {
  buildBreadcrumbJsonLd,
  buildDynamicOgUrl,
  buildNewsArticleJsonLd,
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
  const [article, db] = await Promise.all([getArticleBySlug(slug), readDatabase()]);
  if (!article) return { title: "Article Not Found" };
  const base = getCanonicalBase(db.siteConfig.domain);
  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt;
  const ogImage = buildDynamicOgUrl(
    { title, category: article.category, dateline: article.locationDateline },
    base
  );

  return {
    title,
    description,
    keywords: article.tags,
    alternates: { canonical: `${base}/news/${article.slug}` },
    openGraph: {
      type: "article",
      url: `${base}/news/${article.slug}`,
      title,
      description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      section: article.category,
      tags: article.tags,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage]
    }
  };
}

export default async function ArticleDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, db] = await Promise.all([getArticleBySlug(slug), readDatabase()]);
  if (!article) notFound();

  const allArticles = await getPublishedArticles();
  const related = allArticles.filter((a) => a.id !== article.id).slice(0, 3);
  const newsJsonLd = buildNewsArticleJsonLd(article, db.siteConfig);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(
    [
      { name: "Home", path: "/" },
      { name: "Health News", path: "/news" },
      { name: article.title, path: `/news/${article.slug}` }
    ],
    db.siteConfig.domain
  );

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(newsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Link
        href="/news"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted hover:text-emerald-950"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Newsroom</span>
      </Link>

      <header className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          {article.category} · {article.readingTimeMinutes} min read
        </p>

        <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-bold leading-[1.15] tracking-tight text-emerald-950">
          {article.title}
        </h1>

        <p className="mt-5 text-lg sm:text-xl leading-relaxed text-ink-muted">
          {article.subtitle}
        </p>

        <div className="mt-8 flex flex-col gap-1 border-t border-border pt-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-semibold text-ink">{article.authorName}</span>
            {article.medicalReviewer && (
              <span> · Clinical Review: {article.medicalReviewer}</span>
            )}
          </div>
          <span>
            {new Date(article.publishedAt).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric"
            })}
          </span>
        </div>

        <div className="mt-5">
          <ShareBar title={article.title} path={`/news/${article.slug}`} />
        </div>
      </header>

      {article.coverImageUrl && (
        <figure className="mt-8">
          <div className="overflow-hidden rounded-2xl border border-border bg-ivory-warm/40">
            <img
              src={article.coverImageUrl}
              alt={article.coverImageCaption || article.title}
              className="w-full h-auto max-h-[680px] object-contain mx-auto"
            />
          </div>
          {article.coverImageCaption && (
            <figcaption className="mt-2.5 text-xs text-ink-subtle">
              {article.coverImageCaption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Calm Key Points */}
      {article.keyTakeaways.length > 0 && (
        <section
          aria-label="Key points"
          className="mt-10 border-l-2 border-emerald-900 pl-5 py-1"
        >
          <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
            Key Takeaways
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-muted">
            {article.keyTakeaways.map((item, idx) => (
              <li key={idx}>• {item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Spacious Editorial Reading Column */}
      <div className="mt-10 space-y-7 text-base sm:text-[18px] leading-[1.8] text-ink">
        {article.bodyParagraphs.map((para, idx) => (
          <React.Fragment key={idx}>
            <p className={idx === 0 ? "editorial-dropcap" : ""}>{para}</p>
            {idx === 1 && article.pullQuote && (
              <blockquote className="my-10 border-l-2 border-terracotta pl-6 py-2">
                <p className="font-serif text-xl sm:text-2xl font-bold italic leading-snug text-emerald-950">
                  “{article.pullQuote.quote}”
                </p>
                <footer className="mt-2 text-xs font-medium text-ink-muted">
                  — {article.pullQuote.attribution}
                </footer>
              </blockquote>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Corrections Log (shown only when present) */}
      {article.corrections.length > 0 && (
        <section className="mt-12 rounded-xl border border-border bg-ivory-warm p-5 text-xs leading-relaxed text-ink">
          <h2 className="font-semibold uppercase tracking-wider text-emerald-950">
            Corrections &amp; Clarifications
          </h2>
          <ul className="mt-2 space-y-1.5 text-ink-muted">
            {article.corrections.map((c) => (
              <li key={c.id}>
                <strong className="uppercase text-ink">{c.type} ({c.date}):</strong> {c.note}
              </li>
            ))}
          </ul>
        </section>
      )}

      {article.requiresMedicalDisclaimer && (
        <p className="mt-12 border-t border-border pt-6 text-xs leading-relaxed text-ink-subtle">
          <strong className="text-ink-muted">Medical Disclaimer:</strong> This report is published for public health awareness and policy analysis. Seek advice from a qualified clinician for individual medical care.{" "}
          <Link href="/editorial-policy" className="underline hover:text-emerald-950">
            Editorial &amp; Corrections Policy
          </Link>
          .
        </p>
      )}

      {/* Related Stories */}
      <section className="no-print mt-16 border-t border-border pt-10">
        <h2 className="font-serif text-2xl font-bold text-emerald-950">
          Further Reading
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {related.map((item) => (
            <Link key={item.id} href={`/news/${item.slug}`} className="group block">
              <p className="text-xs font-medium text-terracotta">{item.category}</p>
              <h3 className="mt-1.5 font-serif text-base font-bold leading-snug text-ink group-hover:text-emerald-900">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
