import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ShieldCheck,
  Clock,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  UserCheck
} from "lucide-react";
import { getArticleBySlug, getPublishedArticles } from "@/lib/db";
import { ShareBar } from "@/components/ShareBar";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt
    }
  };
}

export default async function ArticleDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const allArticles = await getPublishedArticles();
  const related = allArticles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/news"
        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-900 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Health Newsroom</span>
      </Link>

      {/* Article Header */}
      <header className="mt-5">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
          <span className="rounded-full bg-emerald-900 px-3 py-1 font-semibold uppercase tracking-wider text-ivory">
            {article.category}
          </span>
          <span className="font-semibold text-terracotta">{article.locationDateline}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1 text-ink-muted">
            <Clock className="h-3.5 w-3.5" />
            {article.readingTimeMinutes} min read
          </span>
        </div>

        <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-bold leading-tight text-emerald-950">
          {article.title}
        </h1>

        <p className="mt-4 text-lg sm:text-xl leading-relaxed text-ink-muted">
          {article.subtitle}
        </p>

        {/* Attribution & Clinical Verification Card */}
        <div className="mt-6 rounded-2xl border border-border bg-white p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-ink-subtle">
                Reported & Written By
              </p>
              <p className="mt-1 text-sm font-bold text-ink">{article.authorName}</p>
              <p className="text-xs text-ink-muted">{article.authorRole}</p>
              <p className="mt-1.5 font-mono text-[11px] text-ink-subtle">
                Published:{" "}
                {new Date(article.publishedAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric"
                })}
                {article.updatedAt && (
                  <>
                    {" · "}Updated:{" "}
                    {new Date(article.updatedAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric"
                    })}
                  </>
                )}
              </p>
            </div>

            <div className="border-t border-border pt-3 sm:border-t-0 sm:border-l sm:pl-4 sm:pt-0 space-y-1.5">
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-900 font-semibold">
                Editorial & Clinical Governance
              </p>
              {article.editorReviewer && (
                <p className="flex items-center gap-1.5 text-xs text-ink">
                  <UserCheck className="h-3.5 w-3.5 text-emerald-800 shrink-0" />
                  <span>
                    <strong>Edited by:</strong> {article.editorReviewer}
                  </span>
                </p>
              )}
              {article.medicalReviewer && (
                <p className="flex items-center gap-1.5 text-xs text-emerald-900 font-medium">
                  <ShieldCheck className="h-4 w-4 text-emerald-800 shrink-0" />
                  <span>
                    <strong>Medical Review:</strong> {article.medicalReviewer}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <ShareBar title={article.title} path={`/news/${article.slug}`} />
        </div>
      </header>

      {/* Key Takeaways Summary Box */}
      {article.keyTakeaways.length > 0 && (
        <section
          aria-label="Key takeaways"
          className="mt-8 rounded-2xl border border-emerald-900/20 bg-emerald-50/70 p-6"
        >
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-950">
            At a Glance · Key Public Health Findings
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink">
            {article.keyTakeaways.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-800 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Long-Form Story Body */}
      <div className="mt-8 space-y-6 text-base sm:text-lg leading-relaxed text-ink">
        {article.bodyParagraphs.map((para, idx) => (
          <React.Fragment key={idx}>
            <p className={idx === 0 ? "editorial-dropcap" : ""}>{para}</p>
            {idx === 1 && article.pullQuote && (
              <blockquote className="my-8 rounded-2xl border-l-4 border-terracotta bg-ivory-warm p-6">
                <p className="font-serif text-xl sm:text-2xl font-bold italic leading-snug text-emerald-950">
                  “{article.pullQuote.quote}”
                </p>
                <footer className="mt-3 font-mono text-xs font-semibold text-ink-muted">
                  — {article.pullQuote.attribution}
                </footer>
              </blockquote>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Tags */}
      <div className="mt-8 flex flex-wrap gap-2">
        {article.tags.map((tag) => (
          <Link
            key={tag}
            href={`/search?q=${encodeURIComponent(tag)}`}
            className="rounded-full border border-border bg-white px-3 py-1 font-mono text-xs text-ink-muted hover:border-emerald-900 hover:text-emerald-900"
          >
            #{tag}
          </Link>
        ))}
      </div>

      {/* Transparent Corrections & Clarifications Log (Mandatory per D4) */}
      {article.corrections.length > 0 && (
        <section className="mt-8 rounded-2xl border border-ochre/40 bg-ochre-light p-5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            Editorial Corrections & Clarifications Log
          </h2>
          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-ink">
            {article.corrections.map((c) => (
              <li key={c.id}>
                <span className="font-mono font-bold uppercase">
                  [{c.type} · {c.date}]:
                </span>{" "}
                {c.note}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Medical Disclaimer Box */}
      {article.requiresMedicalDisclaimer && (
        <section className="mt-8 rounded-2xl border border-border-strong bg-ivory-warm p-5 text-xs leading-relaxed text-ink-muted">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 text-terracotta shrink-0 mt-0.5" />
            <p>
              <strong className="text-ink">Medical Information Notice:</strong> This report was reviewed under AfriHealth Watch&apos;s clinical & editorial standards for public health awareness and policy dialogue. Readers experiencing symptoms or seeking medical treatment should consult a qualified healthcare professional or nearest accredited health facility. To request a factual review, see our{" "}
              <Link href="/editorial-policy" className="underline text-emerald-900">
                Corrections Policy
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      {/* Related Dispatches */}
      <section className="no-print mt-12 border-t border-border pt-8">
        <h2 className="font-serif text-2xl font-bold text-emerald-950">
          More From AfriHealth Watch Newsroom
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.id}
              href={`/news/${item.slug}`}
              className="rounded-xl border border-border bg-white p-4 hover:border-emerald-900/50 transition"
            >
              <span className="font-mono text-[11px] font-semibold text-terracotta">
                {item.category}
              </span>
              <h3 className="mt-1.5 font-serif text-base font-bold leading-snug text-ink">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
