import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Megaphone, CheckCircle2, Handshake, MapPin } from "lucide-react";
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
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <Link
        href="/advocacy"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-900 hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Advocacy Campaigns</span>
      </Link>

      <header className="rounded-3xl border border-border bg-white p-6 sm:p-9 shadow-editorial">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-terracotta">
            <Megaphone className="h-4 w-4" />
            {camp.focusArea}
          </span>
          <span className="rounded-full bg-emerald-900 px-3 py-1 font-mono text-xs font-semibold text-ivory">
            {camp.status}
          </span>
        </div>

        <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-bold text-emerald-950">
          {camp.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">{camp.summary}</p>

        <div className="mt-5 rounded-xl bg-ivory p-4 text-xs text-ink">
          <p>
            <strong>Primary Institutional & Policy Target:</strong> {camp.policyTarget}
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1 text-ink-muted">
            <MapPin className="h-3.5 w-3.5 text-emerald-800" />
            <span>Active Focus Regions: {camp.regions.join(", ")}</span>
          </p>
        </div>

        <div className="mt-5">
          <ShareBar title={`${camp.title} — AfriHealth Watch Advocacy`} path={`/advocacy/${camp.slug}`} />
        </div>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-white p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-950">
            Policy Recommendations & Demands
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-ink">
            {camp.keyDemands.map((demand, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-800 shrink-0" />
                <span>{demand}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-terracotta">
            Verified Outcomes & Milestones
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-ink">
            {camp.outcomesToDate.map((outcome, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-terracotta shrink-0" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-ivory-warm p-6 sm:p-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta-dark">
          Official Press & Policy Statement · {camp.latestStatement.date}
        </p>
        <h2 className="mt-2 font-serif text-2xl font-bold text-emerald-950">
          {camp.latestStatement.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink">
          {camp.latestStatement.excerpt}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/get-involved"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-800"
          >
            <Handshake className="h-4 w-4" />
            <span>Endorse or Partner on This Campaign</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg border border-border-strong bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-emerald-900"
          >
            Media & Coalition Enquiries
          </Link>
        </div>
      </section>
    </div>
  );
}
