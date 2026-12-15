import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Organisational Desks & Chapter Network",
  description:
    "AfriHealth Watch's executive leadership, editorial and policy desks, and Nigerian state coordination structure built for Pan-African expansion."
};

export default async function TeamPage() {
  const db = await readDatabase();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 space-y-16">
      <section className="max-w-3xl border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          Organisation &amp; Desks
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-emerald-950">
          Leadership Desks &amp; Chapter Structure
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          AfriHealth Watch operates across dedicated editorial, research, advocacy, and platform governance desks, paired with a flexible <span className="font-mono text-xs text-emerald-900">Country → Region → Chapter</span> network anchored initially in Nigeria.
        </p>
      </section>

      {/* Institutional Desks */}
      <section className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
        {db.team.map((desk) => (
          <div key={desk.id} className="border-t border-border pt-6 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
              {desk.roleTitle}
            </p>
            <h2 className="font-serif text-2xl font-bold text-emerald-950">
              {desk.name}
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              {desk.bio}
            </p>
            <p className="pt-1 text-xs text-ink-subtle">
              {desk.focusAreas.join(" · ")}
            </p>
          </div>
        ))}
      </section>

      {/* Regional & State Coordination Framework */}
      <section className="rounded-2xl border border-border bg-white p-8 sm:p-10 space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
            Country: Nigeria (NG) · Pan-African Architecture
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
            Regional &amp; State Chapter Network
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Our geographic structure is designed to onboard state coordinators across Nigeria while supporting expansion into additional African countries without structural redesign.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {db.chapters.map((chapter) => (
            <div key={chapter.id} className="border-t border-border pt-5 space-y-2">
              <p className="font-mono text-xs text-ink-subtle">
                {chapter.countryCode} · {chapter.regionName}
              </p>
              <h3 className="font-serif text-lg font-bold text-emerald-950">
                {chapter.chapterName}
              </h3>
              <p className="text-xs leading-relaxed text-ink-muted">
                {chapter.outreachSummary}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <p className="text-sm text-ink-muted">
            Apply to coordinate or volunteer with a state chapter, or contribute as a health reporter.
          </p>
          <Link
            href="/get-involved"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-emerald-800"
          >
            <span>Apply via Get Involved</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
