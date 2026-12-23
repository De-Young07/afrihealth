import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Vision, Mission & Governance",
  description:
    "AfriHealth Watch's mission, vision, values, 4-pillar operational structure, and 5-stage editorial and clinical review governance."
};

const CORE_VALUES = [
  {
    title: "Journalistic & Scientific Integrity",
    body: "Every report and policy brief undergoes structured editorial fact-checking and, where clinical guidance is discussed, subject-matter review."
  },
  {
    title: "Public Interest Accountability",
    body: "We examine public health commitments and frontline primary healthcare delivery objectively and without partisan alignment."
  },
  {
    title: "Pan-African Vision, Local Grounding",
    body: "Starting from Nigeria and structured to connect health practitioners, journalists, and communities across Africa."
  },
  {
    title: "Accessible & Ethical Publishing",
    body: "We publish clear, accessible public health reporting for readers across every device while safeguarding personal data under the Nigeria Data Protection Act (NDPA)."
  }
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 space-y-20">
      <section className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          About AfriHealth Watch
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold leading-[1.15] tracking-tight text-emerald-950">
          Informing Africa. Advancing Health. Strengthening Advocacy.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          AfriHealth Watch is a non-profit health journalism, research, and policy advocacy organisation committed to improving public health across Africa through credible reporting, open-access research, policy engagement, and community participation.
        </p>
      </section>

      {/* Vision & Mission */}
      <section className="grid grid-cols-1 gap-10 border-t border-border pt-12 md:grid-cols-2">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
            Vision
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
            A Trusted Voice for African Public Health
          </h2>
          <p className="text-base leading-relaxed text-ink-muted">
            To build a credible African health media and advocacy platform that informs the public, influences evidence-based health policies, strengthens community participation, and contributes to better health outcomes across the continent.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
            Mission
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
            Connecting Evidence, Policy, and Communities
          </h2>
          <p className="text-base leading-relaxed text-ink-muted">
            To publish reliable health journalism and accessible policy research, highlight frontline public health challenges, mentor emerging contributors, and build constructive partnerships across healthcare institutions, civil society, and communities.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-border pt-12">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
          Core Principles
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {CORE_VALUES.map((val) => (
            <div key={val.title} className="space-y-2">
              <h3 className="font-serif text-xl font-bold text-ink">{val.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{val.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5-Stage Governance */}
      <section className="rounded-2xl bg-emerald-900 border-t-4 border-gold p-8 sm:p-12 text-ivory space-y-8 shadow-editorial">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">
            Editorial Governance
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-white">
            Five-Stage Editorial &amp; Clinical Review
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            Every public article, research brief, state update, and campaign announcement passes through structured review prior to publication.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-5 text-xs">
          {[
            "01. Story & Research Filing",
            "02. Editorial Fact-Checking",
            "03. Clinical & Peer Review",
            "04. Executive Sign-Off",
            "05. Publication & Open Record"
          ].map((step) => (
            <div
              key={step}
              className="rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 font-medium text-white"
            >
              {step}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-xs font-bold text-emerald-950 hover:bg-gold-hover transition"
          >
            <span>Desks &amp; Chapter Structure</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/editorial-policy"
            className="inline-flex items-center rounded-lg border border-white/30 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition"
          >
            Read Editorial Policy
          </Link>
        </div>
      </section>
    </div>
  );
}
