import React from "react";
import Link from "next/link";
import { BrandLockup } from "./BrandMark";
import { NewsletterBox } from "./NewsletterBox";
import { readDatabase } from "@/lib/db";

export async function SiteFooter() {
  const db = await readDatabase();
  const cfg = db.siteConfig;
  const cleanDomain = cfg.domain.replace(/^https?:\/\//, "");
  const telHref = `tel:${cfg.officialPhone.replace(/[^+\d]/g, "")}`;

  return (
    <footer className="mt-24 border-t-4 border-gold bg-emerald-950 text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        {/* Newsletter Band */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl font-bold text-white">
              Public Health Briefing
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Periodic health journalism, open-access policy briefs, and fellowship updates formatted for low-bandwidth reading.
            </p>
          </div>
          <div className="lg:col-span-7 rounded-2xl bg-white p-5 text-ink shadow-editorial">
            <NewsletterBox compact />
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="inline-block">
              <BrandLockup className="h-16 w-auto bg-emerald-900 p-2 rounded-xl ring-1 ring-white/15" />
            </Link>
            <p className="text-sm leading-relaxed text-white/80 max-w-sm">
              {cfg.tagline} Non-profit health journalism, research, and public health policy platform.
            </p>
            <div className="space-y-1.5 pt-1 text-xs text-white/75 font-mono">
              <p className="text-gold font-semibold">{cleanDomain}</p>
              <p>
                <a href={telHref} className="hover:text-gold">
                  {cfg.officialPhone}
                </a>
                {cfg.whatsappNumber && (
                  <>
                    {" · "}
                    <a
                      href={`https://wa.me/${cfg.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gold underline"
                    >
                      WhatsApp
                    </a>
                  </>
                )}
              </p>
              <p>
                <a href={`mailto:${cfg.generalEmail}`} className="hover:text-gold">
                  {cfg.generalEmail}
                </a>
              </p>
            </div>
            {(cfg.twitterUrl || cfg.instagramUrl || cfg.facebookUrl || cfg.linkedinUrl) && (
              <div className="flex flex-wrap gap-3 pt-1 text-xs font-medium text-white/80">
                {cfg.twitterUrl && (
                  <a href={cfg.twitterUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    X / Twitter
                  </a>
                )}
                {cfg.instagramUrl && (
                  <a href={cfg.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    Instagram
                  </a>
                )}
                {cfg.facebookUrl && (
                  <a href={cfg.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    Facebook
                  </a>
                )}
                {cfg.linkedinUrl && (
                  <a href={cfg.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    LinkedIn
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gold">
                Publishing
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li><Link href="/news" className="hover:text-gold">Health News</Link></li>
                <li><Link href="/research" className="hover:text-gold">Research &amp; Policy</Link></li>
                <li><Link href="/advocacy" className="hover:text-gold">Advocacy</Link></li>
                <li><Link href="/projects" className="hover:text-gold">Projects</Link></li>
                <li><Link href="/search" className="hover:text-gold">Archive Search</Link></li>
                <li><a href="/rss.xml" className="hover:text-gold">RSS Feed</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gold">
                Organisation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li><Link href="/about" className="hover:text-gold">About Us</Link></li>
                <li><Link href="/team" className="hover:text-gold">Desks &amp; Chapters</Link></li>
                <li><Link href="/get-involved" className="hover:text-gold">Volunteer &amp; Intern</Link></li>
                <li><Link href="/get-involved#partner" className="hover:text-gold">Partner With Us</Link></li>
                <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gold">
                Governance
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li><Link href="/editorial-policy" className="hover:text-gold">Editorial Policy</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-gold">Privacy (NDPA)</Link></li>
                <li><Link href="/terms" className="hover:text-gold">Terms of Use</Link></li>
                <li><Link href="/admin" className="hover:text-gold">Editorial CMS</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quiet Disclaimer & Copyright */}
        <div className="mt-14 space-y-3 border-t border-white/15 pt-8 text-xs leading-relaxed text-white/70">
          <p>
            <strong className="font-medium text-white">Medical Information Disclaimer:</strong>{" "}
            Publications on {cleanDomain} are intended for public health education, journalism, and policy dialogue and do not replace clinical consultation with a qualified healthcare professional.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-1">
            <p>© {new Date().getFullYear()} {cfg.organisationName}. All rights reserved.</p>
            <p>{cfg.headquartersLocation}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
