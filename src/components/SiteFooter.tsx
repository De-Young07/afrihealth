import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { NewsletterBox } from "./NewsletterBox";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-ivory-warm/70 text-ink">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        {/* Newsletter Band */}
        <div className="grid grid-cols-1 gap-8 border-b border-border pb-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl font-bold text-emerald-950">
              Public Health Briefing
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Periodic health journalism, open-access policy briefs, and fellowship updates formatted for low-bandwidth reading.
            </p>
          </div>
          <div className="lg:col-span-7">
            <NewsletterBox compact />
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BrandMark className="h-9 w-9" />
              <span className="font-serif text-xl font-bold text-emerald-950">
                AfriHealth Watch
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted max-w-sm">
              Informing Africa. Advancing Health. Strengthening Advocacy. Non-profit health journalism, research, and public health policy platform.
            </p>
            <div className="space-y-1 pt-2 text-xs text-ink-muted font-mono">
              <p>afrihealthwatch.com.ng</p>
              <p>
                <a href="tel:+2348179969112" className="hover:text-emerald-950">
                  +234 817 996 9112
                </a>
                {" · "}
                <a
                  href="https://wa.me/2348179969112"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-950 underline"
                >
                  WhatsApp
                </a>
              </p>
              <p>
                <a href="mailto:info@afrihealthwatch.com.ng" className="hover:text-emerald-950">
                  info@afrihealthwatch.com.ng
                </a>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-950">
                Publishing
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                <li><Link href="/news" className="hover:text-emerald-950">Health News</Link></li>
                <li><Link href="/research" className="hover:text-emerald-950">Research & Policy</Link></li>
                <li><Link href="/advocacy" className="hover:text-emerald-950">Advocacy</Link></li>
                <li><Link href="/projects" className="hover:text-emerald-950">Projects</Link></li>
                <li><Link href="/search" className="hover:text-emerald-950">Archive Search</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-950">
                Organisation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                <li><Link href="/about" className="hover:text-emerald-950">About Us</Link></li>
                <li><Link href="/team" className="hover:text-emerald-950">Desks & Chapters</Link></li>
                <li><Link href="/get-involved" className="hover:text-emerald-950">Volunteer & Intern</Link></li>
                <li><Link href="/get-involved#partner" className="hover:text-emerald-950">Partner With Us</Link></li>
                <li><Link href="/contact" className="hover:text-emerald-950">Contact</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-950">
                Governance
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                <li><Link href="/editorial-policy" className="hover:text-emerald-950">Editorial Policy</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-emerald-950">Privacy (NDPA)</Link></li>
                <li><Link href="/terms" className="hover:text-emerald-950">Terms of Use</Link></li>
                <li><Link href="/admin" className="hover:text-emerald-950">Editorial CMS</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quiet Disclaimer & Copyright */}
        <div className="mt-14 space-y-3 border-t border-border pt-8 text-xs leading-relaxed text-ink-subtle">
          <p>
            <strong className="font-medium text-ink-muted">Medical Information Disclaimer:</strong>{" "}
            Publications on afrihealthwatch.com.ng are intended for public health education, journalism, and policy dialogue and do not replace clinical consultation with a qualified healthcare professional.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-1">
            <p>© {new Date().getFullYear()} AfriHealth Watch. All rights reserved.</p>
            <p>Nigeria &amp; Pan-African Public Health Network</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
