"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Lock,
  LogOut,
  Download,
  ExternalLink
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import {
  ArticleCategory,
  DatabaseSchema,
  PublicationType,
  WorkflowStage
} from "@/lib/types";
import {
  ROLE_METADATA,
  StaffSession,
  WORKFLOW_STAGE_LABELS
} from "@/lib/rbac";

export function AdminDashboardClient({
  session,
  db
}: {
  session: StaffSession | null;
  db: DatabaseSchema;
}) {
  const router = useRouter();

  // Sign-in form state (never pre-filled on public deployments)
  const [selectedStaffId, setSelectedStaffId] = useState(db.staffAccounts[0]?.id || "staff-ed");
  const [passcode, setPasscode] = useState("");
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard tabs
  const [activeTab, setActiveTab] = useState<
    "editorial" | "new-article" | "research" | "inbox" | "governance"
  >("editorial");
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);

  const [reviewerInputs, setReviewerInputs] = useState<Record<string, string>>({});
  const [correctionInputs, setCorrectionInputs] = useState<Record<string, string>>({});

  // New article form
  const [artTitle, setArtTitle] = useState("");
  const [artSubtitle, setArtSubtitle] = useState("");
  const [artCategory, setArtCategory] = useState<ArticleCategory>("Public Health Reports");
  const [artDateline, setArtDateline] = useState("NIGERIA");
  const [artTags, setArtTags] = useState("Primary Healthcare, Public Health");
  const [artTakeaways, setArtTakeaways] = useState("");
  const [artBody, setArtBody] = useState("");
  const [artMedicalDisclaimer, setArtMedicalDisclaimer] = useState(true);

  // New research publication form
  const [pubTitle, setPubTitle] = useState("");
  const [pubSubtitle, setPubSubtitle] = useState("");
  const [pubType, setPubType] = useState<PublicationType>("Policy Brief");
  const [pubRegions, setPubRegions] = useState("Nigeria");
  const [pubReviewer, setPubReviewer] = useState("");
  const [pubSummary, setPubSummary] = useState("");
  const [pubFindings, setPubFindings] = useState("");
  const [pubRecs, setPubRecs] = useState("");

  // Verified impact baseline controls
  const [showImpact, setShowImpact] = useState(db.siteConfig.showVerifiedImpactMetrics);
  const [partnersCount, setPartnersCount] = useState(db.siteConfig.verifiedPartnershipsCount);
  const [volunteersCount, setVolunteersCount] = useState(db.siteConfig.verifiedActiveVolunteersCount);
  const [activitiesCount, setActivitiesCount] = useState(db.siteConfig.verifiedCommunityActivitiesCount);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          staffId: selectedStaffId,
          passcode,
          twoFactorCode
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Authentication failed.");
        setAuthLoading(false);
        return;
      }
      router.refresh();
    } catch {
      setAuthError("Network error signing in.");
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.refresh();
  }

  async function runAdminAction(payload: Record<string, unknown>, successMsg: string) {
    setBusy(true);
    setFeedback("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(`Error: ${data.error || "Action rejected."}`);
      } else {
        setFeedback(successMsg);
        router.refresh();
      }
    } catch {
      setFeedback("Error: Network request failed.");
    } finally {
      setBusy(false);
    }
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-md px-5 py-20 sm:px-8">
        <div className="rounded-2xl border border-border border-t-4 border-t-gold bg-white p-8 shadow-editorial">
          <div className="flex items-center gap-3">
            <BrandMark className="h-11 w-11 shrink-0" />
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-900">
                <Lock className="h-3.5 w-3.5 text-emerald-800" />
                <span>Editorial CMS</span>
              </div>
              <h1 className="mt-0.5 font-serif text-2xl font-bold text-emerald-950">
                Staff Sign-In
              </h1>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-muted">
            Authorised access for AfriHealth Watch editorial, research, coordination, and administrative desks.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="staff-role" className="block text-xs font-semibold text-ink">
                Operational Desk / Role
              </label>
              <select
                id="staff-role"
                value={selectedStaffId}
                onChange={(e) => setSelectedStaffId(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border-strong bg-white px-3.5 py-2.5 text-sm text-ink focus:border-emerald-900 focus:outline-none"
              >
                {db.staffAccounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.roleLabel} ({acc.name})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="staff-pass" className="block text-xs font-semibold text-ink">
                Editorial Passcode
              </label>
              <input
                id="staff-pass"
                type="password"
                required
                autoComplete="current-password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter staff passcode"
                className="mt-1.5 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="staff-2fa" className="block text-xs font-semibold text-ink">
                6-Digit Verification PIN
              </label>
              <input
                id="staff-2fa"
                type="password"
                inputMode="numeric"
                maxLength={6}
                required
                autoComplete="one-time-code"
                value={twoFactorCode}
                onChange={(e) => setTwoFactorCode(e.target.value)}
                placeholder="••••••"
                className="mt-1.5 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm font-mono tracking-widest focus:border-emerald-900 focus:outline-none"
              />
            </div>

            {authError && (
              <p className="rounded-lg bg-terracotta-light px-3.5 py-2 text-xs font-semibold text-terracotta-dark">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-emerald-800 disabled:opacity-60"
            >
              {authLoading ? "Verifying..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const perms = ROLE_METADATA[session.role];
  const publishedArticles = db.articles.filter((a) => a.workflowStage === "published").length;
  const reviewQueueCount = db.articles.filter((a) => a.workflowStage !== "published").length;

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 space-y-10">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-8">
        <div className="flex items-start gap-3.5">
          <BrandMark className="h-11 w-11 shrink-0 mt-1" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
              {perms.label} · 2FA Verified
            </p>
            <h1 className="mt-1 font-serif text-3xl font-bold text-emerald-950">
              {session.name}
            </h1>
            <p className="mt-1 text-sm text-ink-muted">{perms.description}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-white px-4 py-2 text-xs font-semibold text-ink hover:border-emerald-900"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Spacious 4-Metric Summary */}
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {[
          { label: "Published Stories", val: publishedArticles },
          { label: "In Review Queue", val: reviewQueueCount },
          { label: "Policy Publications", val: db.publications.filter((p) => p.workflowStage === "published").length },
          { label: "Applications & Enquiries", val: db.applications.length + db.enquiries.length }
        ].map((card) => (
          <div key={card.label} className="rounded-xl border border-border bg-white p-5">
            <p className="text-xs text-ink-muted">{card.label}</p>
            <p className="mt-1.5 font-serif text-2xl font-bold text-emerald-950">{card.val}</p>
          </div>
        ))}
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-800/30 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-950">
          {feedback}
        </div>
      )}

      {/* Clean Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-4">
        {[
          { id: "editorial" as const, label: `Editorial Queue (${db.articles.length})`, show: true },
          { id: "new-article" as const, label: "New Story / Report", show: perms.canCreateArticle },
          { id: "research" as const, label: `Publications (${db.publications.length})`, show: true },
          { id: "inbox" as const, label: `Inbox (${db.applications.length + db.enquiries.length})`, show: true },
          { id: "governance" as const, label: "Impact, Audit & Export", show: true }
        ]
          .filter((t) => t.show)
          .map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeTab === tab.id
                  ? "bg-emerald-900 text-ivory"
                  : "text-ink-muted hover:bg-ivory-warm hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
      </div>

      {/* TAB 1: Editorial Queue */}
      {activeTab === "editorial" && (
        <div className="space-y-5">
          {db.articles.map((art) => {
            const stageMeta = WORKFLOW_STAGE_LABELS[art.workflowStage];
            return (
              <div
                key={art.id}
                className="rounded-2xl border border-border bg-white p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className={`rounded-full border px-2.5 py-0.5 font-medium ${stageMeta.badgeClass}`}>
                        {stageMeta.label}
                      </span>
                      <span className="font-semibold text-terracotta">{art.category}</span>
                    </div>
                    <h2 className="font-serif text-xl font-bold text-emerald-950">
                      {art.title}
                    </h2>
                    <p className="text-xs text-ink-muted">
                      {art.authorName}
                      {art.medicalReviewer && <> · Review: {art.medicalReviewer}</>}
                    </p>
                  </div>

                  {art.workflowStage === "published" && (
                    <Link
                      href={`/news/${art.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 hover:underline"
                    >
                      <span>View live</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
                  {(
                    [
                      "draft",
                      "submitted",
                      "editor_review",
                      "medical_review",
                      "approved",
                      "published"
                    ] as WorkflowStage[]
                  ).map((st) => {
                    const allowed =
                      st === "draft" || st === "submitted"
                        ? true
                        : st === "editor_review" || st === "medical_review"
                        ? perms.canEditorReview
                        : perms.canApproveAndPublish;
                    const isCurrent = art.workflowStage === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        disabled={busy || isCurrent || !allowed}
                        onClick={() =>
                          runAdminAction(
                            {
                              action: "transition_article_stage",
                              articleId: art.id,
                              nextStage: st,
                              medicalReviewer: reviewerInputs[art.id] || undefined
                            },
                            `Moved '${art.title}' to ${WORKFLOW_STAGE_LABELS[st].label}`
                          )
                        }
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                          isCurrent
                            ? "bg-emerald-900 text-ivory font-semibold"
                            : allowed
                            ? "border border-border bg-ivory hover:border-emerald-900 text-ink"
                            : "border border-border/50 text-ink-subtle opacity-40 cursor-not-allowed"
                        }`}
                      >
                        {WORKFLOW_STAGE_LABELS[st].label}
                      </button>
                    );
                  })}
                </div>

                {(perms.canEditorReview || perms.canApproveAndPublish) && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1">
                    <input
                      type="text"
                      value={reviewerInputs[art.id] ?? ""}
                      onChange={(e) =>
                        setReviewerInputs({ ...reviewerInputs, [art.id]: e.target.value })
                      }
                      placeholder="Clinical reviewer attribution (optional)"
                      className="rounded-lg border border-border-strong px-3 py-2 text-xs"
                    />

                    {art.workflowStage === "published" && (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={correctionInputs[art.id] ?? ""}
                          onChange={(e) =>
                            setCorrectionInputs({ ...correctionInputs, [art.id]: e.target.value })
                          }
                          placeholder="Add public correction or clarification..."
                          className="flex-1 rounded-lg border border-border-strong px-3 py-2 text-xs"
                        />
                        <button
                          type="button"
                          disabled={busy || !(correctionInputs[art.id] || "").trim()}
                          onClick={() => {
                            const note = correctionInputs[art.id];
                            setCorrectionInputs({ ...correctionInputs, [art.id]: "" });
                            runAdminAction(
                              {
                                action: "add_correction",
                                articleId: art.id,
                                corrType: "correction",
                                note
                              },
                              `Logged correction notice on '${art.title}'.`
                            );
                          }}
                          className="rounded-lg border border-border-strong bg-ivory px-3 py-2 text-xs font-semibold text-ink hover:border-emerald-900 disabled:opacity-40"
                        >
                          Log Notice
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: New Story */}
      {activeTab === "new-article" && perms.canCreateArticle && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await runAdminAction(
              {
                action: "create_article",
                title: artTitle,
                subtitle: artSubtitle,
                category: artCategory,
                locationDateline: artDateline,
                tags: artTags,
                keyTakeaways: artTakeaways,
                bodyText: artBody,
                requiresMedicalDisclaimer: artMedicalDisclaimer,
                submitImmediately: true
              },
              "Story submitted for editorial review."
            );
            setArtTitle("");
            setArtSubtitle("");
            setArtTakeaways("");
            setArtBody("");
            setActiveTab("editorial");
          }}
          className="rounded-2xl border border-border bg-white p-8 space-y-5 max-w-3xl"
        >
          <h2 className="font-serif text-2xl font-bold text-emerald-950">
            Submit Story or State Report
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-ink">Headline *</label>
              <input
                type="text"
                required
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">Category *</label>
              <select
                value={artCategory}
                onChange={(e) => setArtCategory(e.target.value as ArticleCategory)}
                className="mt-1.5 w-full rounded-lg border border-border-strong bg-white px-3 py-2.5 text-sm"
              >
                <option value="Breaking Health News">Breaking Health News</option>
                <option value="Investigative Journalism">Investigative Journalism</option>
                <option value="Health Policy">Health Policy</option>
                <option value="Public Health Reports">Public Health Reports</option>
                <option value="Expert Interviews">Expert Interviews</option>
                <option value="Features & Opinion">Features &amp; Opinion</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink">Summary / Deck *</label>
            <input
              type="text"
              required
              value={artSubtitle}
              onChange={(e) => setArtSubtitle(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-ink">Dateline</label>
              <input
                type="text"
                value={artDateline}
                onChange={(e) => setArtDateline(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">Tags (comma-separated)</label>
              <input
                type="text"
                value={artTags}
                onChange={(e) => setArtTags(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink">
              Key Takeaways (one per line)
            </label>
            <textarea
              rows={3}
              value={artTakeaways}
              onChange={(e) => setArtTakeaways(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink">
              Article Body *
            </label>
            <textarea
              rows={8}
              required
              value={artBody}
              onChange={(e) => setArtBody(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-ink">
            <input
              type="checkbox"
              checked={artMedicalDisclaimer}
              onChange={(e) => setArtMedicalDisclaimer(e.target.checked)}
            />
            <span>Include Medical Information Disclaimer</span>
          </label>

          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-emerald-900 px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-800"
          >
            Submit for Editorial Review
          </button>
        </form>
      )}

      {/* TAB 3: Research */}
      {activeTab === "research" && (
        <div className="space-y-8">
          <div className="space-y-4">
            {db.publications.map((pub) => (
              <div
                key={pub.id}
                className="rounded-2xl border border-border bg-white p-6 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-xs text-ink-subtle">
                    {pub.reportCode} · {pub.type} · {WORKFLOW_STAGE_LABELS[pub.workflowStage].label}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-bold text-emerald-950">
                    {pub.title}
                  </h3>
                </div>

                {perms.canApproveAndPublish && pub.workflowStage !== "published" && (
                  <button
                    type="button"
                    onClick={() =>
                      runAdminAction(
                        {
                          action: "transition_publication_stage",
                          publicationId: pub.id,
                          nextStage: "published"
                        },
                        `Published ${pub.reportCode}.`
                      )
                    }
                    className="rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-ivory"
                  >
                    Approve &amp; Publish
                  </button>
                )}
              </div>
            ))}
          </div>

          {(perms.canCreateResearch || perms.canApproveAndPublish) && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await runAdminAction(
                  {
                    action: "create_publication",
                    title: pubTitle,
                    subtitle: pubSubtitle,
                    type: pubType,
                    regionsCovered: pubRegions,
                    medicalOrPeerReviewer: pubReviewer,
                    executiveSummary: pubSummary,
                    keyFindings: pubFindings,
                    policyRecommendations: pubRecs,
                    publishNow: perms.canApproveAndPublish
                  },
                  "Publication saved."
                );
                setPubTitle("");
                setPubSubtitle("");
                setPubSummary("");
                setPubFindings("");
                setPubRecs("");
              }}
              className="rounded-2xl border border-border bg-white p-8 space-y-4 max-w-3xl"
            >
              <h3 className="font-serif text-xl font-bold text-emerald-950">
                New Research Paper or Policy Brief
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold">Title *</label>
                  <input
                    type="text"
                    required
                    value={pubTitle}
                    onChange={(e) => setPubTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Type</label>
                  <select
                    value={pubType}
                    onChange={(e) => setPubType(e.target.value as PublicationType)}
                    className="mt-1 w-full rounded-lg border border-border-strong bg-white px-3 py-2 text-sm"
                  >
                    <option value="Policy Brief">Policy Brief</option>
                    <option value="Policy Paper">Policy Paper</option>
                    <option value="Research Report">Research Report</option>
                    <option value="Health Survey">Health Survey</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold">Geographic Scope</label>
                  <input
                    type="text"
                    value={pubRegions}
                    onChange={(e) => setPubRegions(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Peer / Clinical Reviewer</label>
                  <input
                    type="text"
                    value={pubReviewer}
                    onChange={(e) => setPubReviewer(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold">Executive Summary *</label>
                <textarea
                  rows={3}
                  required
                  value={pubSummary}
                  onChange={(e) => setPubSummary(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold">Key Findings (one per line)</label>
                  <textarea
                    rows={3}
                    value={pubFindings}
                    onChange={(e) => setPubFindings(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Policy Recommendations (one per line)</label>
                  <textarea
                    rows={3}
                    value={pubRecs}
                    onChange={(e) => setPubRecs(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="rounded-xl bg-emerald-900 px-5 py-2.5 text-xs font-semibold text-ivory"
              >
                {perms.canApproveAndPublish ? "Publish Brief" : "Submit Brief for Review"}
              </button>
            </form>
          )}
        </div>
      )}

      {/* TAB 4: Inbox */}
      {activeTab === "inbox" && (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-serif text-xl font-bold text-emerald-950">
              Applications ({db.applications.length})
            </h2>
            {db.applications.length === 0 ? (
              <p className="rounded-xl border border-border bg-white p-6 text-sm text-ink-muted">
                No applications received yet. Submissions from /get-involved will appear here.
              </p>
            ) : (
              db.applications.map((app) => (
                <div key={app.id} className="rounded-2xl border border-border bg-white p-5 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-mono">
                    <span className="font-bold text-emerald-900">{app.referenceCode}</span>
                    <span className="rounded bg-ivory-warm px-2 py-0.5 font-semibold">{app.status}</span>
                  </div>
                  <p className="text-sm font-bold text-ink">
                    {app.fullName} · <span className="text-terracotta">{app.track}</span>
                  </p>
                  <p className="text-ink-muted">
                    {app.email} · {app.phone} · {app.countryCode} ({app.regionName})
                  </p>
                  <p className="text-ink bg-ivory p-3 rounded-lg">{app.backgroundSummary}</p>
                  {perms.canManageApplications && (
                    <div className="flex gap-1.5 pt-1">
                      {(["Under Review", "Shortlisted", "Archived"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() =>
                            runAdminAction(
                              {
                                action: "update_application_status",
                                applicationId: app.id,
                                status: st
                              },
                              `Application ${app.referenceCode} marked ${st}.`
                            )
                          }
                          className="rounded border border-border-strong px-2.5 py-1 text-[11px] font-medium hover:border-emerald-900"
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-xl font-bold text-emerald-950">
              Enquiries ({db.enquiries.length})
            </h2>
            {db.enquiries.length === 0 ? (
              <p className="rounded-xl border border-border bg-white p-6 text-sm text-ink-muted">
                No enquiries logged yet. Messages from /contact will appear here.
              </p>
            ) : (
              db.enquiries.map((enq) => (
                <div key={enq.id} className="rounded-2xl border border-border bg-white p-5 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-mono">
                    <span className="font-bold text-terracotta">{enq.enquiryType}</span>
                    <span className="text-ink-subtle">{enq.referenceCode}</span>
                  </div>
                  <p className="text-sm font-bold text-ink">{enq.subject}</p>
                  <p className="text-ink-muted">
                    {enq.fullName} {enq.organisation ? `(${enq.organisation})` : ""} · {enq.email}
                  </p>
                  <p className="text-ink bg-ivory p-3 rounded-lg">{enq.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 5: Governance, Impact & Export */}
      {activeTab === "governance" && (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-white p-6 space-y-3">
              <h2 className="font-serif text-xl font-bold text-emerald-950">
                Data Export &amp; Backup
              </h2>
              <p className="text-xs text-ink-muted leading-relaxed">
                Download full organisational records in portable JSON or CSV formats.
              </p>
              {perms.canManageSettingsAndExport ? (
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="/api/admin/export?format=json"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-ivory hover:bg-emerald-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Full Backup (.JSON)</span>
                  </a>
                  <a
                    href="/api/admin/export?format=applications-csv"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-ivory px-4 py-2 text-xs font-semibold text-ink hover:border-emerald-900"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Applications (.CSV)</span>
                  </a>
                </div>
              ) : (
                <p className="text-xs text-ink-muted">
                  Restricted to Executive Director and Website Administrator roles.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-border bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-emerald-950">
                Homepage Verified Impact Indicators
              </h2>
              <p className="text-xs text-ink-muted">
                Disabled by default until baseline organisational figures are formally verified.
              </p>
              <label className="flex items-center gap-2 text-xs font-semibold text-ink">
                <input
                  type="checkbox"
                  disabled={!perms.canManageSettingsAndExport}
                  checked={showImpact}
                  onChange={(e) => setShowImpact(e.target.checked)}
                />
                <span>Display Verified Impact Indicators on Homepage</span>
              </label>

              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-ink-muted">Partnerships</label>
                  <input
                    type="number"
                    min={0}
                    disabled={!perms.canManageSettingsAndExport}
                    value={partnersCount}
                    onChange={(e) => setPartnersCount(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-border-strong px-2.5 py-1.5"
                  />
                </div>
                <div>
                  <label className="block text-ink-muted">Volunteers</label>
                  <input
                    type="number"
                    min={0}
                    disabled={!perms.canManageSettingsAndExport}
                    value={volunteersCount}
                    onChange={(e) => setVolunteersCount(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-border-strong px-2.5 py-1.5"
                  />
                </div>
                <div>
                  <label className="block text-ink-muted">Community Drives</label>
                  <input
                    type="number"
                    min={0}
                    disabled={!perms.canManageSettingsAndExport}
                    value={activitiesCount}
                    onChange={(e) => setActivitiesCount(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-border-strong px-2.5 py-1.5"
                  />
                </div>
              </div>

              {perms.canManageSettingsAndExport && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    runAdminAction(
                      {
                        action: "update_impact_settings",
                        showVerifiedImpactMetrics: showImpact,
                        verifiedPartnershipsCount: partnersCount,
                        verifiedActiveVolunteersCount: volunteersCount,
                        verifiedCommunityActivitiesCount: activitiesCount
                      },
                      "Impact settings updated."
                    )
                  }
                  className="rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-ivory"
                >
                  Save Settings
                </button>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6">
            <h2 className="font-serif text-xl font-bold text-emerald-950">
              Audit Log
            </h2>
            {db.auditLog.length === 0 ? (
              <p className="mt-4 text-xs text-ink-muted">
                Administrative and editorial actions recorded during active sessions appear here.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-border max-h-[420px] overflow-y-auto">
                {db.auditLog.slice(0, 20).map((entry) => (
                  <div key={entry.id} className="py-3 text-xs">
                    <p className="font-semibold text-ink">{entry.action}</p>
                    <p className="text-ink-muted mt-0.5">{entry.targetTitle}</p>
                    <p className="font-mono text-[11px] text-ink-subtle mt-0.5">
                      {entry.actorName} · {new Date(entry.timestamp).toLocaleString("en-GB")}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
