import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getCampaignBySlug } from "@/lib/db";
import { ShareBar } from "@/components/ShareBar";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const camp = await getCampaignBySlug(slug);
  if (!camp) return { title: "Campaign Not Found" };
  return {
    title: `${camp.title} — Public Health Advocacy`,
    description: camp.summary
  };
}

export default async function CampaignDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const camp = await getCampaignBySlug(slug);
  if (!camp) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <Link
        href="/advocacy"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted hover:text-emerald-950"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Advocacy</span>
      </Link>

      <header className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          {camp.focusArea} · {camp.status}
        </p>
        <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-bold leading-[1.15] text-emerald-950">
          {camp.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          {camp.summary}
        </p>
        <p className="mt-4 text-xs text-ink-subtle">
          <strong className="text-ink-muted">Institutional Focus:</strong> {camp.policyTarget}
        </p>

        <div className="mt-6">
          <ShareBar title={`${camp.title} — AfriHealth Watch`} path={`/advocacy/${camp.slug}`} />
        </div>
      </header>

      <div className="mt-12 space-y-12 text-base leading-[1.8] text-ink">
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
            Policy Recommendations
          </h2>
          <ul className="mt-4 space-y-3">
            {camp.keyDemands.map((demand, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-terracotta shrink-0" />
                <span>{demand}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-border pt-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
            Statement · {camp.latestStatement.date}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-emerald-950">
            {camp.latestStatement.title}
          </h2>
          <p className="mt-3 text-ink-muted">{camp.latestStatement.excerpt}</p>
        </section>

        <section className="border-t border-border pt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ink-muted">
            Interested in collaborating on this advocacy priority?
          </p>
          <Link
            href="/get-involved#partner"
            className="rounded-lg bg-emerald-900 px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-emerald-800"
          >
            Collaborate With Us
          </Link>
        </section>
      </div>
    </article>
  );
}
