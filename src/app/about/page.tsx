import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Globe2,
  BookOpen,
  Megaphone,
  Users,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Vision, Mission & Organisational Structure",
  description:
    "Learn about AfriHealth Watch's mission, founding history, core values, 5-stage editorial & clinical review governance, and Pan-African structure."
};

const CORE_VALUES = [
  {
    title: "Scientific & Journalistic Integrity",
    body: "Every story, survey, and policy brief undergoes multi-stage editorial fact-checking and—where clinical claims appear—subject-matter verification before publication."
  },
  {
    title: "Public Interest Accountability",
    body: "We track public health commitments from ministerial budgets down to ward-level primary healthcare clinics without partisan bias."
  },
  {
    title: "Pan-African Solidarity, Local Depth",
    body: "Anchored initially in Nigerian state chapters and engineered to connect public health practitioners and communities across West, East, Central, and Southern Africa."
  },
  {
    title: "Accessible & Ethical Communication",
    body: "We publish low-bandwidth, jargon-free public health information while safeguarding personal data under the Nigeria Data Protection Act (NDPA)."
  },
  {
    title: "Transparent Corrections",
    body: "When facts evolve or errors occur, we issue dated, permanent correction and clarification notices directly on the record."
  }
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      {/* Who We Are Hero */}
      <section className="max-w-4xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
          About AfriHealth Watch · afrihealthwatch.com.ng
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold leading-tight text-emerald-950">
          A Pan-African Health Journalism, Research, and Public Policy Platform
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          AfriHealth Watch is a non-profit health advocacy and media organisation committed to improving public health outcomes across Africa through rigorous health journalism, empirical research, constructive policy advocacy, and grassroots community engagement.
        </p>
      </section>

      {/* Vision, Mission, History */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-white p-7 shadow-editorial">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Our Vision
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-emerald-950">
            An Informed Continent With Accountable Health Systems
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            To build a trusted African health media and advocacy institution that informs citizens, shapes evidence-based health policy, strengthens community participation, and advances equitable health outcomes across the continent.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-7 shadow-editorial">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
            Our Mission
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-emerald-950">
            Bridging Clinics, Communities, and Policymakers
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            To publish clinically verified health journalism and open-access research, elevate frontline primary healthcare realities, mentor emerging health reporters, and mobilise multi-stakeholder coalitions for public health reform.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-ivory-warm p-7">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Our Founding Context & History
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-emerald-950">
            Born From Frontline Public Health Gaps
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Established to close the disconnect between high-level health policy announcements, academic research locked in heavy PDFs, and the lived reality of ward-level clinics across Nigeria and Africa, AfriHealth Watch brings physicians, investigative editors, policy researchers, and state coordinators onto one operational platform.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section>
        <div className="border-b border-border pb-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
            Institutional Principles
          </p>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
            Core Values
          </h2>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CORE_VALUES.map((val) => (
            <div key={val.title} className="rounded-2xl border border-border bg-white p-6">
              <CheckCircle2 className="h-5 w-5 text-emerald-800" />
              <h3 className="mt-3 font-serif text-lg font-bold text-ink">{val.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{val.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Organisational Structure & 4 Pillars */}
      <section className="rounded-3xl bg-emerald-950 p-7 sm:p-10 text-ivory">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-100/80">
            Organisational Structure
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-white">
            How AfriHealth Watch Operates
          </h2>
          <p className="mt-2 text-sm text-ivory/80 leading-relaxed">
            Led by the Executive Director alongside Departmental Leads and State/Regional Coordinators, our operations unite four mutually reinforcing desks under one 5-stage editorial and clinical governance workflow.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: BookOpen,
              title: "1. Health Journalism Desk",
              desc: "Investigative reporting, breaking outbreak alerts, policy tracking, and clinician interviews managed by the Managing Editor and Health Reporters."
            },
            {
              icon: ShieldCheck,
              title: "2. Research & Policy Hub",
              desc: "Primary healthcare scorecards, essential medicine surveys, and peer-reviewed policy briefs produced in HTML-first low-bandwidth formats."
            },
            {
              icon: Megaphone,
              title: "3. Advocacy & Campaigns",
              desc: "Evidence-backed campaigns, coalition statements, and community radio literacy initiatives led by the Advocacy & Communications team."
            },
            {
              icon: Globe2,
              title: "4. Country → Region → Chapter Network",
              desc: "Active Nigerian State Coordinators documenting local clinic realities, built on a Pan-African geographic architecture ready for cross-border growth."
            }
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-ivory/15 bg-white/5 p-5"
              >
                <Icon className="h-6 w-6 text-terracotta-light" />
                <h3 className="mt-3 font-serif text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ivory/80">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* 5-Step Governance Bar */}
        <div className="mt-8 rounded-2xl border border-ivory/15 bg-black/20 p-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-100">
            Mandatory 5-Stage Publication Gate
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-5 text-xs">
            {[
              "1. Reporter / Desk Submission",
              "2. Editorial Fact & Source Review",
              "3. Medical / SME Clinical Review",
              "4. Authorised Executive Approval",
              "5. Published + Corrections Audit Trail"
            ].map((step) => (
              <div
                key={step}
                className="rounded-lg border border-ivory/15 bg-white/5 px-3 py-2.5 font-medium text-ivory"
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Involvement Links */}
      <section className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-border bg-white p-7">
        <div>
          <h2 className="font-serif text-2xl font-bold text-emerald-950">
            Meet Our Leadership, Departmental Leads & State Coordinators
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Explore the physicians, editors, policy researchers, and state coordinators driving AfriHealth Watch.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-800"
          >
            <Users className="h-4 w-4" />
            <span>View Our Team</span>
          </Link>
          <Link
            href="/editorial-policy"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong px-4 py-2.5 text-sm font-semibold text-ink hover:border-emerald-900"
          >
            <span>Editorial Policy</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
