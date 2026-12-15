import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { readDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects & Programmes",
  description:
    "AfriHealth Watch programmes across primary healthcare reporting, public health capacity building, and mobile-first community health briefings."
};

export default async function ProjectsPage() {
  const db = await readDatabase();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="max-w-3xl border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          Programmes
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-emerald-950">
          Projects &amp; Initiatives
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Core programmes connecting public health journalism, contributor mentorship, and accessible community health education.
        </p>
      </div>

      <div className="mt-12 divide-y divide-border">
        {db.projects.map((proj) => (
          <article
            key={proj.id}
            id={proj.slug}
            className="py-10 first:pt-0 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                {proj.category} · {proj.status}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
                {proj.title}
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                {proj.summary}
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Objectives
              </p>
              <ul className="space-y-2 text-sm leading-relaxed text-ink-muted">
                {proj.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-terracotta shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 border-t border-border pt-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-emerald-950">
            Partner on a Public Health Programme
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            We collaborate with healthcare institutions, universities, NGOs, and development partners.
          </p>
        </div>
        <Link
          href="/get-involved#partner"
          className="rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-800"
        >
          Propose a Partnership
        </Link>
      </div>
    </div>
  );
}
