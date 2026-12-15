import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy & Data Protection Policy (NDPA Compliant)",
  description:
    "How AfriHealth Watch collects, protects, and manages personal information under the Nigeria Data Protection Act (NDPA) and Pan-African privacy standards."
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
          Data Protection & Confidentiality
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
          Privacy & Data Protection Policy (NDPA Compliant)
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          Data Controller: AfriHealth Watch (<span className="font-mono">afrihealthwatch.com.ng</span> · Tel: <span className="font-mono">+234 817 996 9112</span>).
        </p>
      </div>

      <div className="space-y-6 rounded-2xl border border-border bg-white p-6 sm:p-8 text-sm leading-relaxed text-ink">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            1. Regulatory Alignment
          </h2>
          <p className="text-ink-muted">
            AfriHealth Watch processes personal data strictly in accordance with the <strong>Nigeria Data Protection Act (NDPA)</strong> and applicable African and international data protection frameworks as our chapter network expands.
          </p>
        </section>

        <section className="space-y-2 border-t border-border pt-6">
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            2. Personal Data We Collect & Lawful Purpose
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-ink-muted">
            <li><strong>Internship, Volunteer &amp; Reporter Applications:</strong> Name, email, telephone, state/country, and professional summary—collected with explicit consent solely to evaluate participation and coordinate onboarding.</li>
            <li><strong>Partnership &amp; Contact Enquiries:</strong> Contact details and institutional correspondence used strictly to respond to your enquiry.</li>
            <li><strong>Newsletter Subscriptions:</strong> Email address and topic preference used solely to deliver requested public health dispatches.</li>
            <li><strong>Minimal Analytics:</strong> Aggregated, privacy-respecting readership metrics without invasive cross-site ad tracking or sale of personal information.</li>
          </ul>
        </section>

        <section className="space-y-2 border-t border-border pt-6">
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            3. Retention, Access Controls & Security
          </h2>
          <p className="text-ink-muted">
            Applicant and enquiry records are accessible only to authorised AfriHealth Watch administrative and coordination personnel under role-based access controls (RBAC) and two-factor authentication. Unsuccessful application records are purged or anonymised within 12 months unless the applicant consents to remain in our talent pool.
          </p>
        </section>

        <section className="space-y-2 border-t border-border pt-6">
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            4. Your Data Subject Rights
          </h2>
          <p className="text-ink-muted">
            Under the NDPA, you have the right to request access to, correction of, export of, or erasure of your personal data, and to withdraw consent at any time by contacting <span className="font-mono">info@afrihealthwatch.com.ng</span> or calling <span className="font-mono">+234 817 996 9112</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
