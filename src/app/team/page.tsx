import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Globe2, MapPin, Users, ArrowRight } from "lucide-react";
import { readDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Team & State Chapters Directory",
  description:
    "Meet AfriHealth Watch's Executive Leadership, Departmental Leads, and Nigerian State Coordinators built on a Pan-African chapter structure."
};

export default async function TeamPage() {
  const db = await readDatabase();
  const executive = db.team.filter((m) => m.group === "Executive Leadership");
  const departmental = db.team.filter((m) => m.group === "Departmental Leads");
  const coordinators = db.team.filter((m) => m.group === "State Coordinators");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      <section className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
          Our People & Chapters
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
          Leadership, Editorial Leads & State Chapter Coordinators
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          AfriHealth Watch brings together public health physicians, investigative journalists, health policy researchers, and state coordinators operating under a flexible Pan-African <span className="font-mono text-xs text-emerald-900">Country → Administrative Region → Chapter</span> structure.
        </p>
      </section>

      {/* Executive Leadership */}
      <section>
        <h2 className="border-b border-border pb-3 font-serif text-2xl font-bold text-emerald-950">
          Executive Leadership
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {executive.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl border border-border bg-white p-6 sm:p-7 shadow-editorial"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
                    {member.roleTitle}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-emerald-950">
                    {member.name}
                  </h3>
                  {member.credentials && (
                    <p className="text-xs font-medium text-emerald-800 mt-0.5">
                      {member.credentials}
                    </p>
                  )}
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-900 font-serif text-lg font-bold text-ivory">
                  {member.name
                    .replace(/^Dr\.\s+/i, "")
                    .split(" ")
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join("")}
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">{member.bio}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {member.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-ivory-warm px-2.5 py-1 font-mono text-[11px] text-ink"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Departmental Leads */}
      <section>
        <h2 className="border-b border-border pb-3 font-serif text-2xl font-bold text-emerald-950">
          Departmental Leads
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {departmental.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl border border-border bg-white p-6"
            >
              <span className="font-mono text-xs font-semibold text-emerald-900">
                {member.roleTitle}
              </span>
              <h3 className="mt-1 font-serif text-xl font-bold text-ink">
                {member.name}
              </h3>
              {member.credentials && (
                <p className="text-xs text-ink-subtle mt-0.5">{member.credentials}</p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{member.bio}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {member.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded bg-ivory-warm px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* State Chapters & Coordinators (Country -> Region -> Chapter) */}
      <section className="rounded-3xl border border-border bg-ivory-warm p-6 sm:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border-strong pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-900">
              <Globe2 className="h-4 w-4 text-terracotta" />
              <span>Country: Nigeria (NG) · Initial Operational Chapters</span>
            </div>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
              State Chapters & Coordinators
            </h2>
          </div>
          <span className="rounded-full border border-border-strong bg-white px-3.5 py-1 font-mono text-xs text-ink-muted">
            Pan-African Schema Ready: {db.countries.map((c) => c.code).join(" · ")}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {db.chapters.map((chapter) => {
            const coord = coordinators.find((c) => c.id === chapter.coordinatorId);
            return (
              <div
                key={chapter.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-900">
                      <MapPin className="h-3.5 w-3.5 text-terracotta" />
                      {chapter.countryCode} → {chapter.regionName}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-900">
                      {chapter.status}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-lg font-bold text-emerald-950">
                    {chapter.chapterName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {chapter.outreachSummary}
                  </p>
                </div>

                <div className="mt-4 border-t border-border pt-3 text-xs">
                  {coord && (
                    <p className="font-semibold text-ink">
                      Coordinator: {coord.name}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-1">
                    {chapter.focusAreas.map((f) => (
                      <span
                        key={f}
                        className="rounded bg-ivory px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-emerald-950 p-6 text-ivory">
          <div>
            <h3 className="font-serif text-xl font-bold text-white">
              Interested in Launching or Joining a State or Country Chapter?
            </h3>
            <p className="mt-1 text-xs text-ivory/80">
              Applications are open for state chapter volunteers, public health interns, and contributing health writers across Nigeria and Africa.
            </p>
          </div>
          <Link
            href="/get-involved"
            className="inline-flex items-center gap-2 rounded-lg bg-terracotta px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-terracotta-dark"
          >
            <Users className="h-4 w-4" />
            <span>Apply via Get Involved</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
