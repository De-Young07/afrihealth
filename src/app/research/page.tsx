import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { getPublishedPublications } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Research & Policy Publications",
  description:
    "Open-access African public health research reports, policy briefs, and primary healthcare analyses."
};

export default async function ResearchPage() {
  const publications = await getPublishedPublications();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="max-w-3xl border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          Research &amp; Policy Hub
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-emerald-950">
          Publications &amp; Policy Briefs
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Open-access public health policy briefs, primary healthcare analyses, and evidence syntheses prepared for policymakers, clinicians, journalists, and civil society across Africa.
        </p>
      </div>

      <div className="mt-12 divide-y divide-border">
        {publications.map((pub) => (
          <article key={pub.id} className="py-10 first:pt-0 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            {pub.coverImageUrl && (
              <Link
                href={`/research/${pub.slug}`}
                className="md:col-span-4 block overflow-hidden rounded-xl border border-border bg-white"
              >
                <img
                  src={pub.coverImageUrl}
                  alt={pub.coverImageCaption || pub.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </Link>
            )}
            <div className={pub.coverImageUrl ? "md:col-span-8" : "md:col-span-12"}>
              <p className="font-mono text-xs text-ink-subtle">
                {pub.reportCode} · {pub.type} · {pub.publishedAt}
              </p>

              <Link href={`/research/${pub.slug}`} className="mt-2.5 block group max-w-4xl">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-snug text-emerald-950 group-hover:text-emerald-800">
                  {pub.title}
                </h2>
              </Link>

              <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
                {pub.executiveSummary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-semibold">
                <Link
                  href={`/research/${pub.slug}`}
                  className="text-emerald-900 hover:underline"
                >
                  Read Full Paper →
                </Link>
                <a
                  href={`/api/publications/${pub.slug}/download`}
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-emerald-950"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Summary</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
