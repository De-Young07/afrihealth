import React from "react";
import type { Metadata } from "next";
import { ApplicationForm } from "@/components/ApplicationForm";

export const metadata: Metadata = {
  title: "Get Involved — Volunteer, Intern, Report, or Partner",
  description:
    "Apply for public health internships, volunteer with state chapters, contribute as a health reporter, or partner with AfriHealth Watch."
};

const PATHWAYS = [
  {
    title: "Internships",
    desc: "Mentored placements for students and graduates in public health, medicine, journalism, and policy research."
  },
  {
    title: "Volunteers & State Chapters",
    desc: "Support community health literacy, primary care tracking, and state chapter mobilisation across Nigeria."
  },
  {
    title: "Health Reporters & Writers",
    desc: "Pitch and report evidence-based public health stories under our 5-stage editorial and clinical review process."
  },
  {
    title: "Institutional Partnerships",
    desc: "Collaborate with healthcare institutions, universities, NGOs, and development partners on research and advocacy."
  }
];

export default function GetInvolvedPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 space-y-16">
      <section className="max-w-3xl border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          Get Involved
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-emerald-950">
          Collaborate With AfriHealth Watch
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Join our network of healthcare professionals, journalists, researchers, student interns, volunteers, and institutional partners advancing credible public health information across Africa.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-10">
          <div className="divide-y divide-border">
            {PATHWAYS.map((item) => (
              <div key={item.title} className="py-5 first:pt-0 last:pb-0">
                <h2 className="font-serif text-xl font-bold text-emerald-950">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div
            id="partner"
            className="rounded-2xl bg-emerald-900 border-t-4 border-gold p-7 text-ivory scroll-mt-28 space-y-3 shadow-editorial"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Partnerships &amp; Support
            </p>
            <h2 className="font-serif text-xl font-bold text-white">
              Institutional Support &amp; Collaboration
            </h2>
            <p className="text-xs leading-relaxed text-white/85">
              AfriHealth Watch coordinates research grants, programme sponsorships, and institutional partnerships directly through verified organisational channels. Select <em>&ldquo;Institutional Partnership &amp; Support&rdquo;</em> in the form or call <strong className="font-mono text-gold">+234 817 996 9112</strong>.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ApplicationForm />
        </div>
      </div>
    </div>
  );
}
