import React from "react";
import Link from "next/link";
import { Phone, Mail, Globe, MapPin, ShieldAlert, MessageCircle } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { NewsletterBox } from "./NewsletterBox";

export function SiteFooter() {
  return (
    <footer className="border-t border-border-strong bg-ivory-warm text-ink mt-16">
      {/* Medical Disclaimer Strip (Mandatory per D4) */}
      <div className="border-b border-border bg-emerald-950 text-ivory/90">
        <div className="mx-auto flex max-w-7xl items-start sm:items-center gap-3 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <ShieldAlert className="h-4 w-4 text-terracotta shrink-0 mt-0.5 sm:mt-0" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-white">Public Health & Medical Information Disclaimer:</strong>{" "}
            Content published on <span className="font-mono">afrihealthwatch.com.ng</span> is produced for public health journalism, education, research, and policy advocacy. It does not replace individualized clinical diagnosis or emergency medical care from a licensed healthcare practitioner.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Mission */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BrandMark className="h-10 w-10" />
              <div>
                <p className="font-serif text-xl font-bold text-emerald-950">AfriHealth Watch</p>
                <p className="text-xs font-medium text-ink-muted">
                  Informing Africa. Advancing Health. Strengthening Advocacy.
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted max-w-md">
              AfriHealth Watch is a non-profit health journalism, research, and policy advocacy organisation committed to advancing evidence-based public health, primary healthcare accountability, and community participation across Africa—starting from Nigeria.
            </p>
            <div className="space-y-1.5 pt-1 text-xs text-ink-muted">
              <p className="flex items-center gap-2">
                <Globe className="h-3.5 w-3.5 text-emerald-800" />
                <span className="font-mono">https://afrihealthwatch.com.ng</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-emerald-800" />
                <a href="tel:+2348179969112" className="font-mono hover:text-emerald-900 font-medium">
                  +234 817 996 9112
                </a>
                <span>·</span>
                <a
                  href="https://wa.me/2348179969112"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-900 font-semibold hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Desk
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-emerald-800" />
                <a href="mailto:info@afrihealthwatch.com.ng" className="font-mono hover:text-emerald-900">
                  info@afrihealthwatch.com.ng
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-emerald-800" />
                <span>Abuja, FCT, Nigeria · Active State Chapters Across Nigeria</span>
              </p>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-950">
                Editorial & Research
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li>
                  <Link href="/news" className="hover:text-emerald-900">
                    Health News & Journalism
                  </Link>
                </li>
                <li>
                  <Link href="/research" className="hover:text-emerald-900">
                    Research & Policy Hub
                  </Link>
                </li>
                <li>
                  <Link href="/advocacy" className="hover:text-emerald-900">
                    Public Health Advocacy
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-emerald-900">
                    Projects & Programmes
                  </Link>
                </li>
                <li>
                  <Link href="/search" className="hover:text-emerald-900">
                    Search Full Archive
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-950">
                Organisation
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li>
                  <Link href="/about" className="hover:text-emerald-900">
                    About AfriHealth Watch
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="hover:text-emerald-900">
                    Leadership & State Chapters
                  </Link>
                </li>
                <li>
                  <Link href="/get-involved" className="hover:text-emerald-900">
                    Volunteer & Internships
                  </Link>
                </li>
                <li>
                  <Link href="/get-involved#partner" className="hover:text-emerald-900">
                    Partner & Support Our Work
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-emerald-900">
                    Contact & Media Desk
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-950">
                Governance & Standards
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li>
                  <Link href="/editorial-policy" className="hover:text-emerald-900">
                    Editorial & Corrections Policy
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-emerald-900">
                    NDPA Privacy & Data Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-emerald-900">
                    Terms of Use & Licensing
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-emerald-900 font-medium text-emerald-950">
                    Staff Editorial Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Bar */}
        <div className="mt-10 rounded-2xl border border-border bg-ivory p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h3 className="font-serif text-xl font-bold text-emerald-950">
                Subscribe to the Weekly Public Health Briefing
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Evidence-based health investigations, policy briefs, and fellowship opportunities—formatted for fast mobile reading.
              </p>
            </div>
            <div className="lg:col-span-7">
              <NewsletterBox compact />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-6 text-xs text-ink-subtle">
          <p>
            © {new Date().getFullYear()} AfriHealth Watch (<span className="font-mono">afrihealthwatch.com.ng</span>). All organisational assets and publications owned by AfriHealth Watch.
          </p>
          <p className="font-mono">
            Low-Bandwidth Mobile First · NDPA Compliant · Nigeria & Pan-African Network
          </p>
        </div>
      </div>
    </footer>
  );
}
