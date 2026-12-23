import React from "react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { readDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us — Media, Partnerships & Official Desk",
  description:
    "Contact AfriHealth Watch at afrihealthwatch.com.ng or +234 817 996 9112 for partnerships, media enquiries, research collaborations, and editorial correspondence."
};

export default async function ContactPage() {
  const db = await readDatabase();
  const cfg = db.siteConfig;
  const telHref = `tel:${cfg.officialPhone.replace(/[^+\d]/g, "")}`;

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 space-y-16">
      <section className="max-w-3xl border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          Contact
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-emerald-950">
          Official Desk &amp; Enquiries
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Reach our editorial newsroom, research desk, or partnership coordination team directly.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-6 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                Telephone &amp; WhatsApp
              </p>
              <a
                href={telHref}
                className="mt-1.5 block font-serif text-2xl font-bold text-emerald-950 hover:text-emerald-800"
              >
                {cfg.officialPhone}
              </a>
              {cfg.whatsappNumber && (
                <a
                  href={`https://wa.me/${cfg.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-block text-xs font-semibold text-emerald-900 underline"
                >
                  Message via WhatsApp →
                </a>
              )}
            </div>

            <div className="border-t border-border pt-6 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                Departmental Desks
              </p>
              <p className="font-mono text-xs text-ink">
                <a href={`mailto:${cfg.generalEmail}`} className="hover:underline">
                  {cfg.generalEmail}
                </a>
                <span className="text-ink-subtle"> · General</span>
              </p>
              <p className="font-mono text-xs text-ink">
                <a href={`mailto:${cfg.editorialEmail}`} className="hover:underline">
                  {cfg.editorialEmail}
                </a>
                <span className="text-ink-subtle"> · Newsroom</span>
              </p>
              <p className="font-mono text-xs text-ink">
                <a href={`mailto:${cfg.partnershipsEmail}`} className="hover:underline">
                  {cfg.partnershipsEmail}
                </a>
                <span className="text-ink-subtle"> · Partnerships</span>
              </p>
              <p className="font-mono text-xs text-ink">
                <a href={`mailto:${cfg.researchEmail}`} className="hover:underline">
                  {cfg.researchEmail}
                </a>
                <span className="text-ink-subtle"> · Research</span>
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-ivory-warm p-6 text-xs leading-relaxed text-ink-muted">
            <strong className="block text-ink font-semibold mb-1.5">
              Confidential Investigative Sources
            </strong>
            Do not transmit sensitive source documents or confidential clinical records through public web forms. Contact the editorial desk first without disclosing sensitive material to arrange an encrypted communication channel.
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
