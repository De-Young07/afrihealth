import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  FileText,
  Download,
  Megaphone,
  Users,
  CheckCircle2,
  Clock,
  MapPin,
  Handshake,
  BookOpen
} from "lucide-react";
import {
  getPublishedArticles,
  getPublishedCampaigns,
  getPublishedPublications,
  getVerifiedImpactMetrics,
  readDatabase
} from "@/lib/db";
import { NewsletterBox } from "@/components/NewsletterBox";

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
  const breakingStory = articles.find((a) => a.isBreaking);
  const secondaryStories = articles.filter((a) => a.id !== leadStory?.id).slice(0, 4);
  const projects = db.projects.slice(0, 3);

  return (
    <div>
      {/* Breaking / Active Health Surveillance Strip */}
      {breakingStory && (
        <div className="border-b border-terracotta/25 bg-terracotta-light">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              <span className="inline-flex items-center rounded bg-terracotta px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                Health Watch Alert
              </span>
              <Link
                href={`/news/${breakingStory.slug}`}
                className="font-semibold text-ink hover:text-terracotta-dark line-clamp-1"
              >
                {breakingStory.title}
              </Link>
            </div>
            <Link
              href={`/news/${breakingStory.slug}`}
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-terracotta-dark hover:underline"
            >
              <span>Read Dispatch</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Editorial Masthead Hero & Lead Investigation */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Lead Investigative Story (7 cols) */}
          {leadStory && (
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-editorial">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-emerald-900 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ivory">
                    {leadStory.category}
                  </span>
                  <span className="font-mono text-ink-muted">
                    {leadStory.locationDateline}
                  </span>
                  <span className="text-border-strong">·</span>
                  <span className="inline-flex items-center gap-1 text-ink-muted">
                    <Clock className="h-3.5 w-3.5" />
                    {leadStory.readingTimeMinutes} min read
                  </span>
                </div>

                <Link href={`/news/${leadStory.slug}`} className="group block mt-4">
                  <h1 className="font-serif text-2xl sm:text-4xl font-bold leading-tight text-emerald-950 group-hover:text-emerald-800 transition">
                    {leadStory.title}
                  </h1>
                </Link>

                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  {leadStory.subtitle}
                </p>

                {/* Key Findings Preview */}
                <div className="mt-6 rounded-xl border border-border bg-ivory p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-900">
                    Key Field Findings
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-ink">
                    {leadStory.keyTakeaways.slice(0, 2).map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-terracotta shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                <div className="text-xs text-ink-muted">
                  <p className="font-semibold text-ink">By {leadStory.authorName}</p>
                  {leadStory.medicalReviewer && (
                    <p className="mt-0.5 inline-flex items-center gap-1 text-emerald-800 font-medium">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Clinical Review: {leadStory.medicalReviewer}</span>
                    </p>
                  )}
                </div>

                <Link
                  href={`/news/${leadStory.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-emerald-800"
                >
                  <span>Read Full Investigation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}

          {/* Right: Organisational Mandate + Latest Dispatches (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Organisational Mission Card */}
            <div className="rounded-2xl bg-emerald-950 p-6 sm:p-7 text-ivory">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-100/80">
                African Public Health Media & Advocacy
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold leading-snug text-white">
                Evidence-driven journalism and policy accountability for healthier African communities.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                AfriHealth Watch unites investigative health reporting, peer-reviewed policy research, public health advocacy, and state-level community engagement—starting in Nigeria and built for Africa.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href="/get-involved"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-terracotta px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-terracotta-dark transition"
                >
                  <Users className="h-3.5 w-3.5" />
                  <span>Join / Volunteer</span>
                </Link>
                <Link
                  href="/get-involved#partner"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-ivory/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ivory hover:bg-white/15 transition"
                >
                  <Handshake className="h-3.5 w-3.5" />
                  <span>Partner With Us</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-emerald-100 hover:text-white"
                >
                  <span>Our Mission</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Latest Newsroom Dispatches */}
            <div className="rounded-2xl border border-border bg-white p-6">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-950">
                  Latest Health Dispatches
                </h2>
                <Link
                  href="/news"
                  className="text-xs font-semibold text-emerald-900 hover:underline"
                >
                  All News →
                </Link>
              </div>
              <div className="divide-y divide-border">
                {secondaryStories.slice(0, 3).map((story) => (
                  <article key={story.id} className="py-3.5 first:pt-3.5 last:pb-0">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-ink-muted">
                      <span className="font-semibold text-terracotta">{story.category}</span>
                      <span>·</span>
                      <span>{story.readingTimeMinutes}m read</span>
                    </div>
                    <Link
                      href={`/news/${story.slug}`}
                      className="mt-1 block font-serif text-base font-bold leading-snug text-ink hover:text-emerald-900"
                    >
                      {story.title}
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Organisational Impact Strip (Strictly Verified Only per D6) */}
      {impact.enabled && (
        <section className="border-y border-border bg-ivory-warm py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-800" />
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-950">
                  Verified Organisational Activity & Publishing Footprint
                </h2>
              </div>
              <span className="font-mono text-[11px] text-ink-muted">
                Live verified baseline · Updated via Editorial CMS
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
              {[
                { label: "Health Articles", value: impact.metrics.publishedArticlesCount },
                { label: "Research Reports", value: impact.metrics.researchReportsCount },
                { label: "Active Campaigns", value: impact.metrics.advocacyCampaignsCount },
                { label: "Nigerian States", value: impact.metrics.activeStatesReachedCount },
                { label: "Active Volunteers", value: impact.metrics.activeVolunteersCount },
                { label: "Partnerships", value: impact.metrics.partnershipsCount },
                { label: "Community Drives", value: impact.metrics.communityActivitiesCount }
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-white p-4 text-center"
                >
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Health Journalism Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
              Pillar 01 · Health News & Journalism
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
              In-Depth Reporting & Clinical Interviews
            </h2>
          </div>
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:underline"
          >
            <span>Explore Full Newsroom</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(1, 4).map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 transition hover:border-emerald-900/40 hover:shadow-editorial"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold text-emerald-900">{article.category}</span>
                  <span className="text-ink-subtle">{article.locationDateline}</span>
                </div>
                <Link href={`/news/${article.slug}`} className="mt-3 block group">
                  <h3 className="font-serif text-xl font-bold leading-snug text-ink group-hover:text-emerald-900">
                    {article.title}
                  </h3>
                </Link>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted line-clamp-3">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-5 border-t border-border pt-3.5 text-xs text-ink-muted">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-ink">{article.authorName}</span>
                  <span className="font-mono">{article.readingTimeMinutes} min</span>
                </div>
                {article.medicalReviewer && (
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-emerald-800">
                    <ShieldCheck className="h-3 w-3" />
                    <span>Reviewed by {article.medicalReviewer.split("—")[0]}</span>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Research & Policy Publications Hub */}
      <section className="bg-emerald-950 py-14 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ivory/15 pb-5">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta-light">
                Pillar 02 · Research & Policy Hub
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-white">
                HTML-First Policy Papers & Low-Bandwidth Downloads
              </h2>
            </div>
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-100 hover:text-white"
            >
              <span>View All Publications</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {publications.slice(0, 3).map((pub) => (
              <div
                key={pub.id}
                className="flex flex-col justify-between rounded-2xl border border-ivory/15 bg-white/5 p-6 backdrop-blur-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="rounded bg-ivory/15 px-2.5 py-0.5 text-emerald-100">
                      {pub.reportCode}
                    </span>
                    <span className="text-ivory/70">{pub.type}</span>
                  </div>
                  <Link href={`/research/${pub.slug}`} className="mt-3 block">
                    <h3 className="font-serif text-xl font-bold leading-snug text-white hover:text-emerald-100">
                      {pub.title}
                    </h3>
                  </Link>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/75 line-clamp-3">
                    {pub.executiveSummary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-ivory/15 pt-4">
                  <Link
                    href={`/research/${pub.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Read HTML Summary</span>
                  </Link>
                  <a
                    href={`/api/publications/${pub.slug}/download`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-ivory px-3 py-1.5 text-xs font-semibold text-emerald-950 hover:bg-emerald-50 transition"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{pub.fileSizeLabel}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advocacy Campaigns + Featured Projects */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Active Advocacy Campaigns (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between border-b border-border pb-3">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
                  Pillar 03 · Public Health Advocacy
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-emerald-950">
                  Current Policy Campaigns
                </h2>
              </div>
              <Link
                href="/advocacy"
                className="text-xs font-semibold text-emerald-900 hover:underline"
              >
                All Campaigns →
              </Link>
            </div>

            <div className="mt-6 space-y-4">
              {campaigns.slice(0, 3).map((camp) => (
                <div
                  key={camp.id}
                  className="rounded-2xl border border-border bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-900">
                      <Megaphone className="h-3.5 w-3.5 text-terracotta" />
                      {camp.focusArea}
                    </span>
                    <span className="rounded-full bg-emerald-50 border border-emerald-700/20 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-900">
                      {camp.status}
                    </span>
                  </div>
                  <Link href={`/advocacy/${camp.slug}`} className="mt-2 block">
                    <h3 className="font-serif text-xl font-bold text-ink hover:text-emerald-900">
                      {camp.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-ink-muted">{camp.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-emerald-800" />
                      {camp.regions.join(", ")}
                    </span>
                    <Link
                      href={`/advocacy/${camp.slug}`}
                      className="font-semibold text-emerald-900 hover:underline"
                    >
                      Policy Brief & Demands →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Projects & Programmes (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex items-end justify-between border-b border-border pb-3">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  Pillar 04 · Community Action
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-emerald-950">
                  Projects & Programmes
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-xs font-semibold text-emerald-900 hover:underline"
              >
                All Projects →
              </Link>
            </div>

            <div className="mt-6 space-y-4">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-2xl border border-border bg-ivory-warm/70 p-5"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-semibold text-emerald-900">{proj.category}</span>
                    <span className="rounded bg-white px-2 py-0.5 text-ink-muted border border-border">
                      {proj.status}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-lg font-bold text-ink">
                    {proj.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted line-clamp-2">
                    {proj.summary}
                  </p>
                  <p className="mt-3 rounded-lg bg-white px-3 py-2 text-xs font-medium text-emerald-950 border border-border">
                    <strong>Verified Outcome:</strong> {proj.verifiedOutcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Calls to Action & Newsletter Signup */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border-strong bg-white p-6 sm:p-10 shadow-editorial">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
                Collaborate With AfriHealth Watch
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
                Volunteer, Report, Intern, or Partner Across Africa
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                Whether you are a clinician, investigative journalist, public health researcher, student intern, or development institution, join our network advancing credible health information and primary care accountability.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/get-involved"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-800 transition"
                >
                  <FileText className="h-4 w-4" />
                  <span>Apply as Volunteer / Intern / Reporter</span>
                </Link>
                <Link
                  href="/get-involved#partner"
                  className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-ivory px-4 py-2.5 text-sm font-semibold text-emerald-950 hover:border-emerald-900 transition"
                >
                  <Handshake className="h-4 w-4" />
                  <span>Institutional Partnership & Support</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-border bg-ivory p-5 sm:p-6">
              <NewsletterBox />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
