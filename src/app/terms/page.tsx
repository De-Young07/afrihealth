import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use & Open-Access Citation Guidelines",
  description:
    "Terms governing use of afrihealthwatch.com.ng, republication attribution, and open-access research citations."
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
          Legal & Licensing
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
          Terms of Use & Open-Access Citation Guidelines
        </h1>
      </div>

      <div className="space-y-6 rounded-2xl border border-border bg-white p-6 sm:p-8 text-sm leading-relaxed text-ink">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            1. Ownership of Organisational Assets
          </h2>
          <p className="text-ink-muted">
            The domain <span className="font-mono">afrihealthwatch.com.ng</span>, the AfriHealth Watch name and emblem, original journalism, research datasets, and policy publications are owned by AfriHealth Watch unless otherwise credited.
          </p>
        </section>

        <section className="space-y-2 border-t border-border pt-6">
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            2. Citation & Educational Republication
          </h2>
          <p className="text-ink-muted">
            Researchers, educators, policymakers, and partner health desks are encouraged to cite our research papers and policy briefs using the official report code (e.g., <span className="font-mono">AHW-PP-2026-01</span>) and canonical URL on <span className="font-mono">afrihealthwatch.com.ng</span>. Full-text syndication of investigative stories requires prior written permission from <span className="font-mono">editorial@afrihealthwatch.com.ng</span> and preservation of clinical review disclaimers.
          </p>
        </section>

        <section className="space-y-2 border-t border-border pt-6">
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            3. Acceptable Use
          </h2>
          <p className="text-ink-muted">
            Users must not submit false impersonations, spam, malicious payloads, or unlawful content through application or enquiry forms, nor attempt unauthorized access to administrative endpoints.
          </p>
        </section>
      </div>
    </div>
  );
}
