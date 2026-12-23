import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Leadership, Desks & Regional Chapters",
  description:
    "AfriHealth Watch's executive leadership, editorial and policy desks, and regional public health chapter network across Nigeria and Africa."
};

export default async function TeamPage() {
  const db = await readDatabase();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 space-y-16">
      <section className="max-w-3xl border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          Organisation &amp; Leadership
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-emerald-950">
          Leadership, Desks &amp; Chapter Network
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          AfriHealth Watch operates through dedicated executive, editorial, research, advocacy, and operations desks, working alongside regional and state chapters anchored in Nigeria and expanding across Africa.
        </p>
      </section>

      {/* Institutional Desks & Leadership Profiles */}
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

      {/* Regional & State Chapter Network */}
      <section className="rounded-2xl border border-border bg-white p-8 sm:p-10 space-y-8 shadow-editorial">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
            Nigeria &amp; Pan-African Footprint
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
            Regional &amp; State Chapters
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Our chapter network strengthens local health reporting, community engagement, and evidence-based advocacy across Nigerian states and partner African regions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {db.chapters.map((chapter) => (
            <div key={chapter.id} className="border-t border-border pt-5 space-y-2">
              <p className="text-xs font-semibold text-emerald-800">
                {chapter.regionName}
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
            Interested in coordinating a chapter, volunteering locally, or contributing as a health reporter?
          </p>
          <Link
            href="/get-involved"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-emerald-800 border-b-2 border-gold"
          >
            <span>Join Our Network</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
