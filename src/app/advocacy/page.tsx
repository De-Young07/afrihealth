import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Megaphone, ArrowRight, CheckCircle2, MapPin, FileText } from "lucide-react";
import { getPublishedCampaigns } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Public Health Advocacy & Policy Campaigns",
  description:
    "AfriHealth Watch advocacy focus areas, health policy campaigns, coalition statements, policy briefs, and community mobilisation outcomes."
};

const FOCUS_AREAS = [
  "Primary Healthcare Revitalisation & Maternal Survival",
  "Sub-National Health Budget & BHCPF Transparency",
  "Clean Water (WASH) & Epidemic Preparedness",
  "Antimicrobial Stewardship & Essential Medicines Access"
];

export default async function AdvocacyPage() {
  const campaigns = await getPublishedCampaigns();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <section className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
          Public Health Advocacy
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
          Turning Investigative Evidence Into Health Policy Reform
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Our advocacy desk translates verified frontline reporting and research into clear, non-partisan policy recommendations, public statements, and multi-state coalition campaigns.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {FOCUS_AREAS.map((area) => (
            <span
              key={area}
              className="rounded-full border border-border-strong bg-white px-3.5 py-1.5 text-xs font-medium text-emerald-950"
            >
              {area}
            </span>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {campaigns.map((camp) => (
          <article
            key={camp.id}
            className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-editorial"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-terracotta">
                  <Megaphone className="h-3.5 w-3.5" />
                  {camp.focusArea}
                </span>
                <span className="rounded-full bg-emerald-900 px-3 py-0.5 font-mono text-[11px] font-semibold text-ivory">
                  {camp.status}
                </span>
              </div>

              <Link href={`/advocacy/${camp.slug}`} className="mt-3 block group">
                <h2 className="font-serif text-2xl font-bold text-emerald-950 group-hover:text-emerald-800">
                  {camp.title}
                </h2>
              </Link>

              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {camp.summary}
              </p>

              <div className="mt-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-900">
                  Core Policy Demands
                </p>
                <ul className="mt-2 space-y-2 text-xs text-ink">
                  {camp.keyDemands.map((d, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-emerald-800 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Latest Press Release / Statement */}
              <div className="mt-5 rounded-xl border border-border bg-ivory p-4">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-terracotta-dark">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Advocacy Statement · {camp.latestStatement.date}</span>
                </div>
                <p className="mt-1 font-serif text-sm font-bold text-ink">
                  {camp.latestStatement.title}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {camp.latestStatement.excerpt}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs">
              <span className="inline-flex items-center gap-1 text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-emerald-800" />
                {camp.regions.join(", ")}
              </span>
              <Link
                href={`/advocacy/${camp.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-emerald-900 hover:underline"
              >
                <span>View Campaign Brief & Outcomes</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
