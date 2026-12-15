import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Editorial Policy, Clinical Verification & Corrections Standard",
  description:
    "AfriHealth Watch's 5-stage editorial and medical review policy, corrections and retractions procedure, and medical information disclaimer."
};

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
          Governance & Credibility · afrihealthwatch.com.ng
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
          Editorial Policy, Medical Review & Corrections Standard
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          Effective Date: December 2026 · Applies across all AfriHealth Watch journalism, research publications, state chapter reports, and public statements.
        </p>
      </div>

      <div className="space-y-6 rounded-2xl border border-border bg-white p-6 sm:p-8 text-sm leading-relaxed text-ink">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            1. Editorial Independence & Non-Partisanship
          </h2>
          <p className="text-ink-muted">
            AfriHealth Watch operates strictly in the public interest. Institutional partners, donors, government agencies, and sponsors have zero pre-publication veto over our health reporting, primary healthcare scorecards, or empirical findings. Every funded research brief discloses its methodology and peer review transparently.
          </p>
        </section>

        <section className="space-y-2 border-t border-border pt-6">
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            2. Universal 5-Stage Publication Gate
          </h2>
          <p className="text-ink-muted">
            No reporter, researcher, state coordinator, or communications officer self-publishes unreviewed material directly to the public website. Every item passes through:
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-ink">
            <li><strong>Submission:</strong> Author submits draft with primary sources, facility logs, or interview notes.</li>
            <li><strong>Editorial Review:</strong> Managing Editor verifies factual claims, right-of-reply fairness, and legal/defamation safety.</li>
            <li><strong>Medical / Subject-Matter Review:</strong> Any report interpreting clinical guidelines, epidemiology, pharmacology, or patient outcomes is reviewed by a credentialed physician, pharmacist, or public health specialist.</li>
            <li><strong>Authorised Approval:</strong> Final sign-off by the Managing Editor or Executive Director.</li>
            <li><strong>Publication & Attribution:</strong> Published with named author, editor, clinical reviewer (where applicable), and publication date.</li>
          </ol>
        </section>

        <section className="space-y-2 border-t border-border pt-6">
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            3. Medical Information Disclaimer
          </h2>
          <p className="text-ink-muted">
            Articles, interviews, and research reports on <span className="font-mono">afrihealthwatch.com.ng</span> provide general public health information and policy analysis. They do not constitute personal medical diagnosis, prescription, or treatment advice. Individuals with health concerns must consult a qualified healthcare professional.
          </p>
        </section>

        <section className="space-y-2 border-t border-border pt-6">
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            4. Corrections, Clarifications & Retractions Policy
          </h2>
          <p className="text-ink-muted">
            We do not silently alter material facts after publication. When a factual inaccuracy is identified:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-ink-muted">
            <li><strong>Corrections:</strong> Material factual errors are corrected promptly in the text and recorded permanently in the article&apos;s public <em>Editorial Corrections &amp; Clarifications Log</em> with date and explanation.</li>
            <li><strong>Clarifications &amp; Updates:</strong> Added context or developing outbreak figures are timestamped clearly.</li>
            <li><strong>Retractions:</strong> Reserved for severe methodological or evidentiary failure, accompanied by a signed editorial note from the Managing Editor and Executive Director.</li>
          </ul>
          <p className="pt-2">
            To submit a factual correction request, use our{" "}
            <Link href="/contact" className="font-semibold text-emerald-900 underline">
              Contact Desk (Editorial Correction Request)
            </Link>{" "}
            or email <span className="font-mono">editorial@afrihealthwatch.com.ng</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
