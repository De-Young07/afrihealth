import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MapPin, Calendar, Users, Handshake } from "lucide-react";
import { readDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects & Community Programmes",
  description:
    "Ongoing and completed AfriHealth Watch community interventions, primary healthcare monitoring programmes, and health journalism fellowships."
};

export default async function ProjectsPage() {
  const db = await readDatabase();
  const projects = db.projects;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="border-b border-border pb-8 max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
          Projects & Programmes
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
          Community Interventions, Fellowships & Field Programmes
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Showcasing ongoing and completed field programmes connecting health journalism, citizen primary healthcare monitoring, and grassroots health literacy across our state chapters.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {projects.map((proj) => (
          <article
            key={proj.id}
            id={proj.slug}
            className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-editorial"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="rounded bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-900">
                  {proj.category}
                </span>
                <span
                  className={`rounded-full px-3 py-0.5 font-semibold ${
                    proj.status === "Ongoing"
                      ? "bg-emerald-900 text-ivory"
                      : "border border-border-strong bg-ivory-warm text-ink"
                  }`}
                >
                  {proj.status}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-2xl font-bold text-emerald-950">
                {proj.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {proj.summary}
              </p>

              <div className="mt-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-900">
                  Programme Objectives
                </p>
                <ul className="mt-2 space-y-2 text-xs text-ink">
                  {proj.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-emerald-800 shrink-0" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-border pt-4 text-xs">
              <div className="rounded-xl bg-ivory p-3.5 text-emerald-950">
                <strong>Verified Milestone:</strong> {proj.verifiedOutcome}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-ink-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-emerald-800" />
                  {proj.countryCode} · {proj.regions.join(", ")}
                </span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <Calendar className="h-3.5 w-3.5" />
                  {proj.timeline}
                </span>
              </div>
              <p className="inline-flex items-center gap-1.5 text-ink-muted">
                <Users className="h-3.5 w-3.5 text-emerald-800 shrink-0" />
                <span>
                  <strong>Collaborators:</strong> {proj.partners.join(" · ")}
                </span>
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-2xl border border-border-strong bg-ivory-warm p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-emerald-950">
            Co-Design a Public Health Programme With Us
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            We partner with clinics, universities, NGOs, and development agencies on evidence-backed public health initiatives.
          </p>
        </div>
        <Link
          href="/get-involved#partner"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-800"
        >
          <Handshake className="h-4 w-4" />
          <span>Propose a Partnership</span>
        </Link>
      </div>
    </div>
  );
}
