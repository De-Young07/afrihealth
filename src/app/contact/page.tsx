import React from "react";
import type { Metadata } from "next";
import {
  Phone,
  Mail,
  Globe,
  MessageCircle,
  ShieldAlert,
  MapPin
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Media, Partnerships & Official Desk",
  description:
    "Contact AfriHealth Watch at afrihealthwatch.com.ng or +234 817 996 9112 for partnerships, media enquiries, research collaborations, and public health reporting."
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <section className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
          Contact AfriHealth Watch
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
          Official Contact, Media & Partnership Desk
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Reach our editorial newsroom, research & policy desk, or partnerships team directly via telephone, WhatsApp, email, or the enquiry form below.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Official Channels + Sensitive Source Notice (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-border bg-white p-6 space-y-5">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-900">
                Direct Telephone & WhatsApp Desk
              </p>
              <a
                href="tel:+2348179969112"
                className="mt-1.5 flex items-center gap-2 font-serif text-2xl font-bold text-emerald-950 hover:text-emerald-800"
              >
                <Phone className="h-5 w-5 text-terracotta" />
                <span>+234 817 996 9112</span>
              </a>
              <a
                href="https://wa.me/2348179969112"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-1.5 text-xs font-semibold text-ivory hover:bg-emerald-800"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Message Official WhatsApp Desk</span>
              </a>
            </div>

            <div className="border-t border-border pt-4 space-y-2.5 text-sm">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-900">
                Official Domain & Departmental Emails
              </p>
              <p className="flex items-center gap-2 text-ink">
                <Globe className="h-4 w-4 text-emerald-800 shrink-0" />
                <span className="font-mono text-xs">https://afrihealthwatch.com.ng</span>
              </p>
              <p className="flex items-center gap-2 text-ink">
                <Mail className="h-4 w-4 text-emerald-800 shrink-0" />
                <a href="mailto:info@afrihealthwatch.com.ng" className="font-mono text-xs hover:underline">
                  info@afrihealthwatch.com.ng
                </a>
                <span className="text-xs text-ink-subtle">(General)</span>
              </p>
              <p className="flex items-center gap-2 text-ink">
                <Mail className="h-4 w-4 text-emerald-800 shrink-0" />
                <a href="mailto:editorial@afrihealthwatch.com.ng" className="font-mono text-xs hover:underline">
                  editorial@afrihealthwatch.com.ng
                </a>
                <span className="text-xs text-ink-subtle">(Newsroom)</span>
              </p>
              <p className="flex items-center gap-2 text-ink">
                <Mail className="h-4 w-4 text-emerald-800 shrink-0" />
                <a href="mailto:partnerships@afrihealthwatch.com.ng" className="font-mono text-xs hover:underline">
                  partnerships@afrihealthwatch.com.ng
                </a>
                <span className="text-xs text-ink-subtle">(Partners)</span>
              </p>
            </div>

            <div className="border-t border-border pt-4 text-xs text-ink-muted">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-emerald-800 shrink-0 mt-0.5" />
                <span>
                  <strong>Operational Coordination:</strong> Abuja, Federal Capital Territory, Nigeria — with active coordinators across FCT, Lagos, Kano, Rivers, Enugu, and Oyo States.
                </span>
              </p>
            </div>
          </div>

          {/* Sensitive Investigative Sources Warning (Mandatory per D4) */}
          <div className="rounded-2xl border border-terracotta/40 bg-terracotta-light p-6 text-ink">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-terracotta-dark">
              <ShieldAlert className="h-4 w-4" />
              <span>Source Protection & Confidential Tips</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed">
              <strong>Do not submit confidential whistleblower documents or sensitive patient/source records through ordinary public web forms.</strong> Standard web forms transmit metadata over routine internet infrastructure. If you are a healthcare worker or public servant seeking to share sensitive public-interest evidence, request an end-to-end encrypted Signal or Proton contact directly from the Managing Editor without disclosing confidential details in your initial message.
            </p>
          </div>
        </div>

        {/* Contact Form (7 cols) */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
