import React from "react";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import {
  getPublishedArticles,
  getPublishedCampaigns,
  getPublishedPublications,
  getVerifiedImpactMetrics,
  readDatabase
} from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [articles, publications, campaigns, impact, db] = await Promise.all([
    getPublishedArticles(),
    getPublishedPublications(),
    getPublishedCampaigns(),
    getVerifiedImpactMetrics(),
    readDatabase()
  ]);

  const leadStory = articles.find((a) => a.featured) || articles[0];
  const recentDispatches = articles.filter((a) => a.id !== leadStory?.id).slice(0, 4);
  const featuredPubs = publications.slice(0, 2);
  const featuredCampaigns = campaigns.slice(0, 3);
  const featuredProjects = db.projects.slice(0, 2);

  return (
    <div className="divide-y divide-border/80">
      {/* 1. Spacious Editorial Hero */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Lead Feature (7 cols — open canvas, no cramped box) */}
          {leadStory && (
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {leadStory.coverImageUrl && (
                  <Link href={`/news/${leadStory.slug}`} className="block mb-6 overflow-hidden rounded-2xl border border-border bg-ivory-warm/50">
                    <img
                      src={leadStory.coverImageUrl}
                      alt={leadStory.coverImageCaption || leadStory.title}
                      className="w-full h-auto max-h-[460px] object-contain mx-auto"
                    />
                  </Link>
                )}
                <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                  {leadStory.category} · {leadStory.readingTimeMinutes} min read
                </p>

                <Link href={`/news/${leadStory.slug}`} className="group mt-4 block">
                  <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-[1.15] tracking-tight text-emerald-950 transition-colors group-hover:text-emerald-800">
                    {leadStory.title}
                  </h1>
                </Link>

                <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink-muted max-w-2xl">
                  {leadStory.subtitle}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <p className="text-xs text-ink-muted">
                  <span className="font-semibold text-ink">{leadStory.authorName}</span>
                  {" · "}
                  <span>
                    {new Date(leadStory.publishedAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric"
                    })}
                  </span>
                </p>

                <Link
                  href={`/news/${leadStory.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 hover:text-emerald-700"
                >
                  <span>Read full story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}

          {/* Right Column: Latest Dispatches (5 cols — clean hairline list) */}
          <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-12">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                Latest Dispatches
              </h2>
              <Link
                href="/news"
                className="text-xs font-semibold text-emerald-900 hover:underline"
              >
                View newsroom
              </Link>
            </div>

            <div className="mt-6 divide-y divide-border/80">
              {recentDispatches.map((story) => (
                <article key={story.id} className="py-5 first:pt-0 last:pb-0">
                  <p className="text-xs font-medium text-terracotta">
                    {story.category}
                  </p>
                  <Link
                    href={`/news/${story.slug}`}
                    className="mt-1.5 block font-serif text-lg font-bold leading-snug text-ink hover:text-emerald-900 transition-colors"
                  >
                    {story.title}
                  </Link>
                  <p className="mt-1.5 text-xs text-ink-subtle">
                    {story.readingTimeMinutes} min read
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Optional Verified Impact Strip (Hidden until verified baselines are enabled in /admin) */}
      {impact.enabled && (
        <section className="bg-ivory-warm/50">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
              Verified Activity Indicators
            </p>
            <div className="mt-6 grid grid-cols-2 gap-8 sm:grid-cols-4">
              {[
                { label: "Published Articles", value: impact.metrics.publishedArticlesCount },
                { label: "Policy Publications", value: impact.metrics.researchReportsCount },
                { label: "Active Campaigns", value: impact.metrics.advocacyCampaignsCount },
                { label: "Partnerships", value: impact.metrics.partnershipsCount }
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl font-bold text-emerald-950">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2. Institutional Mandate Band */}
      <section className="bg-ivory-warm/40">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
                Our Mandate
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold leading-snug text-emerald-950">
                Credible health journalism, empirical policy briefs, and community accountability across Africa.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-6">
              <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                AfriHealth Watch connects healthcare professionals, journalists, researchers, policymakers, and citizens around verified public health information—starting in Nigeria and structured for Pan-African collaboration.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-emerald-800"
                >
                  About AfriHealth Watch
                </Link>
                <Link
                  href="/get-involved#partner"
                  className="rounded-lg border border-border-strong bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-emerald-900"
                >
                  Partner With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Research & Policy Publications */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
              Research & Policy
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
              Open-Access Policy Papers & Briefs
            </h2>
          </div>
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:underline"
          >
            <span>All publications</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {featuredPubs.map((pub) => (
            <article
              key={pub.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-8 transition hover:border-emerald-900/40"
            >
              <div>
                {pub.coverImageUrl && (
                  <Link href={`/research/${pub.slug}`} className="block mb-5 overflow-hidden rounded-xl border border-border bg-ivory-warm/50">
                    <img
                      src={pub.coverImageUrl}
                      alt={pub.coverImageCaption || pub.title}
                      className="w-full h-auto max-h-72 object-contain mx-auto"
                    />
                  </Link>
                )}
                <p className="font-mono text-xs text-ink-subtle">
                  {pub.reportCode} · {pub.type}
                </p>
                <Link href={`/research/${pub.slug}`} className="mt-3 block group">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold leading-snug text-emerald-950 group-hover:text-emerald-800">
                    {pub.title}
                  </h3>
                </Link>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {pub.executiveSummary}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-border/80 pt-5 text-xs font-semibold">
                <Link
                  href={`/research/${pub.slug}`}
                  className="text-emerald-900 hover:underline"
                >
                  Read Policy Paper →
                </Link>
                <a
                  href={`/api/publications/${pub.slug}/download`}
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-emerald-950"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Summary</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Advocacy & Programmes */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Advocacy (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
                Public Health Advocacy
              </h2>
              <Link
                href="/advocacy"
                className="text-sm font-semibold text-emerald-900 hover:underline"
              >
                All campaigns →
              </Link>
            </div>

            <div className="mt-8 divide-y divide-border">
              {featuredCampaigns.map((camp) => (
                <article key={camp.id} className="py-6 first:pt-0 last:pb-0">
                  <p className="text-xs font-medium text-terracotta">
                    {camp.focusArea}
                  </p>
                  <Link href={`/advocacy/${camp.slug}`} className="mt-1.5 block">
                    <h3 className="font-serif text-xl font-bold text-ink hover:text-emerald-900">
                      {camp.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {camp.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Programmes & Involvement (5 cols) */}
          <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-12 flex flex-col justify-between space-y-10">
            <div>
              <div className="flex items-baseline justify-between">
                <h2 className="font-serif text-2xl font-bold text-emerald-950">
                  Programmes
                </h2>
                <Link
                  href="/projects"
                  className="text-sm font-semibold text-emerald-900 hover:underline"
                >
                  View all →
                </Link>
              </div>

              <div className="mt-8 space-y-6">
                {featuredProjects.map((proj) => (
                  <div key={proj.id} className="space-y-1.5">
                    <p className="text-xs font-medium text-emerald-800">
                      {proj.category}
                    </p>
                    <h3 className="font-serif text-lg font-bold text-ink">
                      {proj.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {proj.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-emerald-900 p-7 text-ivory border-t-4 border-gold shadow-editorial">
              <h3 className="font-serif text-xl font-bold text-white">
                Contribute or Collaborate
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                Applications are open for volunteers, public health interns, contributing health writers, and institutional partners.
              </p>
              <Link
                href="/get-involved"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-xs font-bold text-emerald-950 transition hover:bg-gold-hover"
              >
                <span>Explore Opportunities</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
