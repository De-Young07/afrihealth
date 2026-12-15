import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedCampaigns } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Public Health Advocacy & Policy Campaigns",
  description:
    "AfriHealth Watch advocacy focus areas, health policy campaigns, statements, and policy recommendations."
};

export default async function AdvocacyPage() {
  const campaigns = await getPublishedCampaigns();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="max-w-3xl border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          Public Health Advocacy
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-emerald-950">
          Evidence-Backed Policy Campaigns
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Translating verified public health reporting and policy analysis into constructive, non-partisan reform priorities for primary healthcare, safe water, and patient safety.
        </p>
      </div>

      <div className="mt-12 divide-y divide-border">
        {campaigns.map((camp) => (
          <article key={camp.id} className="py-10 first:pt-0 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                {camp.focusArea} · {camp.status}
              </p>
              <Link href={`/advocacy/${camp.slug}`} className="block group">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950 group-hover:text-emerald-800">
                  {camp.title}
                </h2>
              </Link>
              <p className="text-base leading-relaxed text-ink-muted">
                {camp.summary}
              </p>
              <div className="pt-2">
                <Link
                  href={`/advocacy/${camp.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:underline"
                >
                  <span>Read campaign brief</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Core Policy Priorities
              </p>
              <ul className="space-y-2.5 text-sm leading-relaxed text-ink-muted">
                {camp.keyDemands.map((d, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-800 shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
