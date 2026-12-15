import React from "react";
import type { Metadata } from "next";
import {
  GraduationCap,
  HeartHandshake,
  PenTool,
  MapPin,
  Building2,
  ShieldCheck
} from "lucide-react";
import { ApplicationForm } from "@/components/ApplicationForm";

export const metadata: Metadata = {
  title: "Get Involved — Volunteer, Intern, Report, or Partner",
  description:
    "Apply for public health internships, volunteer with state chapters, join as a health reporter, or partner with AfriHealth Watch."
};

const PATHWAYS = [
  {
    icon: GraduationCap,
    title: "Public Health & Media Internships",
    desc: "Structured mentorship for students and recent graduates in epidemiology, medicine, journalism, health policy, and health communications."
  },
  {
    icon: HeartHandshake,
    title: "Community & Chapter Volunteers",
    desc: "Support ward primary healthcare scorecard monitoring, community blood-pressure outreach, and health literacy campaigns."
  },
  {
    icon: PenTool,
    title: "Health Reporters & Contributing Writers",
    desc: "Pitch and report evidence-based public health stories under experienced editorial and clinical mentorship."
  },
  {
    icon: MapPin,
    title: "State & Regional Chapter Participation",
    desc: "Collaborate with active Nigerian state coordinators or register interest for upcoming African country chapters."
  }
];

export default function GetInvolvedPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      <section className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
          Get Involved · Mobilisation & Partnerships
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
          Advance Public Health Journalism, Research & Community Action
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          AfriHealth Watch grows through the dedication of health professionals, reporters, students, community organisers, and institutional partners committed to credible health information across Africa.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Pathways + Institutional Support Policy (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            {PATHWAYS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-white p-5"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-900">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-serif text-lg font-bold text-emerald-950">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Institutional Partnership & Support Card (Honoring D2: No fake Donate gateway) */}
          <div
            id="partner"
            className="rounded-2xl border border-emerald-900/30 bg-emerald-950 p-6 text-ivory scroll-mt-28"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-terracotta-light">
              <Building2 className="h-4 w-4" />
              <span>Partnership & Institutional Support</span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-bold text-white">
              Partner With or Support AfriHealth Watch
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-ivory/80">
              We collaborate with healthcare institutions, research universities, NGOs, and development partners on public health investigations, primary healthcare tracking, and community health literacy.
            </p>
            <div className="mt-4 rounded-xl border border-ivory/15 bg-white/5 p-3.5 text-xs text-ivory/90">
              <p className="flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-100 shrink-0 mt-0.5" />
                <span>
                  <strong>Transparent Funding Policy:</strong> In accordance with our governance standards, AfriHealth Watch processes institutional grants and sponsorship agreements directly through verified organisational channels. Select <em>&ldquo;Institutional Partnership &amp; Support&rdquo;</em> in the form or call <strong className="font-mono">+234 817 996 9112</strong>.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Online Registration & Application Form (7 cols) */}
        <div className="lg:col-span-7">
          <ApplicationForm />
        </div>
      </div>
    </div>
  );
}
