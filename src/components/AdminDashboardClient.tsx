"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Lock,
  LogOut,
  ShieldCheck,
  FilePlus2,
  CheckCircle2,
  Download,
  BarChart3,
  Inbox,
  FileText,
  BookOpen,
  History,
  ExternalLink
} from "lucide-react";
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

  // Sign-in form state
  const [selectedStaffId, setSelectedStaffId] = useState(db.staffAccounts[0]?.id || "staff-ed");
  const [passcode, setPasscode] = useState("AfriHealth2026!");
  const [twoFactorCode, setTwoFactorCode] = useState("246810");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard tabs
  const [activeTab, setActiveTab] = useState<
    "editorial" | "new-article" | "research" | "inbox" | "governance"
  >("editorial");
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);

  // Medical reviewer inline map per article
  const [reviewerInputs, setReviewerInputs] = useState<Record<string, string>>({});
  const [correctionInputs, setCorrectionInputs] = useState<Record<string, string>>({});

  // New article form
  const [artTitle, setArtTitle] = useState("");
  const [artSubtitle, setArtSubtitle] = useState("");
  const [artCategory, setArtCategory] = useState<ArticleCategory>("Public Health Reports");
  const [artDateline, setArtDateline] = useState("ABUJA");
  const [artTags, setArtTags] = useState("Primary Healthcare, Nigeria");
  const [artTakeaways, setArtTakeaways] = useState("");
  const [artBody, setArtBody] = useState("");
  const [artMedicalDisclaimer, setArtMedicalDisclaimer] = useState(true);

  // New research publication form
  const [pubTitle, setPubTitle] = useState("");
  const [pubSubtitle, setPubSubtitle] = useState("");
  const [pubType, setPubType] = useState<PublicationType>("Policy Brief");
  const [pubRegions, setPubRegions] = useState("FCT Abuja, Lagos State");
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
      <div className="mx-auto max-w-xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-border bg-white p-7 sm:p-9 shadow-editorial">
          <div className="flex items-center gap-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-900">
            <Lock className="h-4 w-4 text-terracotta" />
            <span>AfriHealth Watch · 7-Role Editorial CMS</span>
          </div>
          <h1 className="mt-2 font-serif text-3xl font-bold text-emerald-950">
            Staff & Editorial Sign-In
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Role-based access control (RBAC) with 2FA verification enforcing AfriHealth Watch&apos;s 5-stage editorial and clinical publication gate.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="staff-role" className="block text-xs font-semibold text-ink">
                Select Staff Role Account (7 Operational Roles)
              </label>
              <select
                id="staff-role"
                value={selectedStaffId}
                onChange={(e) => setSelectedStaffId(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border-strong bg-ivory/70 px-3.5 py-2.5 text-sm font-medium text-ink focus:border-emerald-900 focus:bg-white focus:outline-none"
              >
                {db.staffAccounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.roleLabel} — {acc.name} ({acc.email})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="staff-pass" className="block text-xs font-semibold text-ink">
                  Editorial Passcode
                </label>
                <input
                  id="staff-pass"
                  type="password"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm font-mono focus:border-emerald-900 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="staff-2fa" className="block text-xs font-semibold text-ink">
                  6-Digit 2FA Verification PIN
                </label>
                <input
                  id="staff-2fa"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={twoFactorCode}
                  onChange={(e) => setTwoFactorCode(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm font-mono tracking-widest focus:border-emerald-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-xl border border-border bg-ivory p-3.5 text-xs text-ink-muted">
              <strong className="text-emerald-950">Local Initial Setup Credentials:</strong> Passcode{" "}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-ink">AfriHealth2026!</code> · 2FA PIN{" "}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-ink">246810</code>. (Override via{" "}
              <code className="font-mono">AHW_STAFF_PASSCODE</code> &amp; <code className="font-mono">AHW_2FA_CODE</code> in production.)
            </div>

            {authError && (
              <p className="rounded-lg bg-terracotta-light px-3.5 py-2 text-xs font-semibold text-terracotta-dark">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-ivory hover:bg-emerald-800 disabled:opacity-60"
            >
              {authLoading ? "Verifying 2FA & Signing In..." : "Sign In to Editorial Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const perms = ROLE_METADATA[session.role];
  const totalViews = db.articles.reduce((acc, a) => acc + (a.views || 0), 0);
  const publishedArticles = db.articles.filter((a) => a.workflowStage === "published").length;
  const reviewQueueCount = db.articles.filter((a) => a.workflowStage !== "published").length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Top Role Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-emerald-950 p-6 text-ivory">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="rounded bg-terracotta px-2.5 py-0.5 font-bold uppercase text-white">
              {perms.label}
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-100">
              <ShieldCheck className="h-3.5 w-3.5" />
              2FA Session Active · {session.email}
            </span>
          </div>
          <h1 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-white">
            Welcome, {session.name}
          </h1>
          <p className="mt-1 text-xs text-ivory/80">{perms.description}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-ivory/25 bg-white/10 px-4 py-2 text-xs font-semibold text-ivory hover:bg-white/20"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Switch Role / Sign Out</span>
        </button>
      </div>

      {/* Summary KPIs against 12-Month Targets */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: "Published Articles", val: `${publishedArticles} / 50 target` },
          { label: "In Review Queue", val: `${reviewQueueCount} pending` },
          { label: "Research Pubs", val: `${db.publications.filter((p) => p.workflowStage === "published").length} / 6 target` },
          { label: "Article Reads", val: `${totalViews.toLocaleString()} / 5,000` },
          { label: "Applications", val: `${db.applications.length} / 100 target` },
          { label: "Subscribers", val: `${db.subscribers.length} / 500 target` }
        ].map((card) => (
          <div key={card.label} className="rounded-xl border border-border bg-white p-4">
            <p className="font-mono text-[11px] uppercase text-ink-muted">{card.label}</p>
            <p className="mt-1 font-serif text-xl font-bold text-emerald-950">{card.val}</p>
          </div>
        ))}
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-800/30 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-950">
          {feedback}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("editorial")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
            activeTab === "editorial"
              ? "bg-emerald-900 text-ivory"
              : "border border-border-strong bg-white text-ink"
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          <span>5-Stage Editorial Queue ({db.articles.length})</span>
        </button>

        {perms.canCreateArticle && (
          <button
            type="button"
            onClick={() => setActiveTab("new-article")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
              activeTab === "new-article"
                ? "bg-emerald-900 text-ivory"
                : "border border-border-strong bg-white text-ink"
            }`}
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            <span>Submit Story / State Report</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setActiveTab("research")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
            activeTab === "research"
              ? "bg-emerald-900 text-ivory"
              : "border border-border-strong bg-white text-ink"
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Research & Policy Publications ({db.publications.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("inbox")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
            activeTab === "inbox"
              ? "bg-emerald-900 text-ivory"
              : "border border-border-strong bg-white text-ink"
          }`}
        >
          <Inbox className="h-3.5 w-3.5" />
          <span>Applications & Enquiries ({db.applications.length + db.enquiries.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("governance")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
            activeTab === "governance"
              ? "bg-emerald-900 text-ivory"
              : "border border-border-strong bg-white text-ink"
          }`}
        >
          <BarChart3 className="h-3.5 w-3.5" />
          <span>Impact Metrics, Audit & Ownership Export</span>
        </button>
      </div>

      {/* TAB 1: 5-Stage Editorial Queue */}
      {activeTab === "editorial" && (
        <div className="space-y-4">
          {db.articles.map((art) => {
            const stageMeta = WORKFLOW_STAGE_LABELS[art.workflowStage];
            return (
              <div
                key={art.id}
                className="rounded-2xl border border-border bg-white p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className={`rounded-full border px-2.5 py-0.5 font-semibold ${stageMeta.badgeClass}`}>
                        {stageMeta.label}
                      </span>
                      <span className="text-terracotta font-semibold">{art.category}</span>
                      <span className="text-ink-subtle">{art.locationDateline}</span>
                    </div>
                    <h2 className="font-serif text-xl font-bold text-emerald-950">
                      {art.title}
                    </h2>
                    <p className="text-xs text-ink-muted">
                      Author: <strong>{art.authorName}</strong> ({art.authorRole})
                      {art.medicalReviewer && (
                        <> · Clinical Reviewer: <strong className="text-emerald-900">{art.medicalReviewer}</strong></>
                      )}
                    </p>
                  </div>

                  {art.workflowStage === "published" && (
                    <Link
                      href={`/news/${art.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-border-strong px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:border-emerald-900"
                    >
                      <span>View Live</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                {/* Stage Transition Controls */}
                <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3.5">
                  <span className="font-mono text-[11px] uppercase text-ink-subtle mr-1">
                    5-Stage Workflow Gate:
                  </span>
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
                            `Updated '${art.title}' to stage: ${WORKFLOW_STAGE_LABELS[st].label}`
                          )
                        }
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                          isCurrent
                            ? "bg-emerald-900 text-ivory font-semibold"
                            : allowed
                            ? "border border-border-strong bg-ivory hover:border-emerald-900 text-ink"
                            : "border border-border bg-ivory/40 text-ink-subtle opacity-50 cursor-not-allowed"
                        }`}
                      >
                        {WORKFLOW_STAGE_LABELS[st].label}
                      </button>
                    );
                  })}
                </div>

                {/* Clinical Reviewer Assignment & Corrections Logger for Editors/ED */}
                {(perms.canEditorReview || perms.canApproveAndPublish) && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={reviewerInputs[art.id] ?? ""}
                        onChange={(e) =>
                          setReviewerInputs({ ...reviewerInputs, [art.id]: e.target.value })
                        }
                        placeholder="Assign Medical Reviewer (e.g. Dr. A. Yusuf, MBBS, MPH)"
                        className="flex-1 rounded-lg border border-border-strong px-3 py-1.5 text-xs"
                      />
                    </div>

                    {art.workflowStage === "published" && (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={correctionInputs[art.id] ?? ""}
                          onChange={(e) =>
                            setCorrectionInputs({ ...correctionInputs, [art.id]: e.target.value })
                          }
                          placeholder="Log public correction or clarification note..."
                          className="flex-1 rounded-lg border border-border-strong px-3 py-1.5 text-xs"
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
                              `Logged public correction notice on '${art.title}'.`
                            );
                          }}
                          className="rounded-lg bg-ochre px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-40"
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

      {/* TAB 2: Submit New Story / State Report */}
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
              "Story submitted into Stage 2 (Submitted for Editorial Review)."
            );
            setArtTitle("");
            setArtSubtitle("");
            setArtTakeaways("");
            setArtBody("");
            setActiveTab("editorial");
          }}
          className="rounded-2xl border border-border bg-white p-6 sm:p-8 space-y-4"
        >
          <h2 className="font-serif text-2xl font-bold text-emerald-950">
            Submit Health Story or State Chapter Report
          </h2>
          <p className="text-xs text-ink-muted">
            Submissions automatically enter <strong>Stage 2: Submitted for Editorial Review</strong>. No unreviewed story goes live without editorial approval.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-ink">Headline *</label>
              <input
                type="text"
                required
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
                placeholder="Clear, factual public health headline..."
                className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">Category *</label>
              <select
                value={artCategory}
                onChange={(e) => setArtCategory(e.target.value as ArticleCategory)}
                className="mt-1 w-full rounded-lg border border-border-strong bg-white px-3 py-2 text-sm"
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
            <label className="block text-xs font-semibold text-ink">Subtitle / Deck *</label>
            <input
              type="text"
              required
              value={artSubtitle}
              onChange={(e) => setArtSubtitle(e.target.value)}
              placeholder="One-sentence summary of the core finding and public health impact..."
              className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-ink">Location Dateline</label>
              <input
                type="text"
                value={artDateline}
                onChange={(e) => setArtDateline(e.target.value)}
                placeholder="e.g. KANO / ABUJA"
                className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">Topic Tags (comma-separated)</label>
              <input
                type="text"
                value={artTags}
                onChange={(e) => setArtTags(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink">
              Key Public Health Takeaways (one per line)
            </label>
            <textarea
              rows={3}
              value={artTakeaways}
              onChange={(e) => setArtTakeaways(e.target.value)}
              placeholder="Key finding 1&#10;Key finding 2"
              className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink">
              Article Body (separate paragraphs with a new line) *
            </label>
            <textarea
              rows={7}
              required
              value={artBody}
              onChange={(e) => setArtBody(e.target.value)}
              placeholder="Write full factual report with named sources and verified figures..."
              className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-ink">
            <input
              type="checkbox"
              checked={artMedicalDisclaimer}
              onChange={(e) => setArtMedicalDisclaimer(e.target.checked)}
            />
            <span>Attach Clinical &amp; Medical Information Disclaimer to this report</span>
          </label>

          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-emerald-900 px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-800"
          >
            Submit Into 5-Stage Editorial Queue
          </button>
        </form>
      )}

      {/* TAB 3: Research & Publications */}
      {activeTab === "research" && (
        <div className="space-y-8">
          <div className="space-y-4">
            {db.publications.map((pub) => (
              <div
                key={pub.id}
                className="rounded-2xl border border-border bg-white p-5 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="rounded bg-emerald-900 px-2 py-0.5 text-ivory">
                      {pub.reportCode}
                    </span>
                    <span className="font-semibold text-terracotta">{pub.type}</span>
                    <span>Stage: {WORKFLOW_STAGE_LABELS[pub.workflowStage].label}</span>
                    <span>· {pub.downloads} downloads</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-bold text-emerald-950">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Peer/Clinical Reviewer: {pub.medicalOrPeerReviewer}
                  </p>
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
                        `Published research paper ${pub.reportCode}.`
                      )
                    }
                    className="rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-ivory"
                  >
                    Approve &amp; Publish Paper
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
                  "Research publication logged in repository."
                );
                setPubTitle("");
                setPubSubtitle("");
                setPubSummary("");
                setPubFindings("");
                setPubRecs("");
              }}
              className="rounded-2xl border border-border bg-white p-6 space-y-4"
            >
              <h3 className="font-serif text-xl font-bold text-emerald-950">
                Upload / Publish New HTML-First Research Paper or Policy Brief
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
                  <label className="block text-xs font-semibold">Publication Type</label>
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
                  <label className="block text-xs font-semibold">Regions Covered</label>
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
                    placeholder="e.g. Prof. O. Falade, Health Economist"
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
                {perms.canApproveAndPublish ? "Publish Research Brief" : "Submit Brief for Review"}
              </button>
            </form>
          )}
        </div>
      )}

      {/* TAB 4: Applications & Enquiries Inbox */}
      {activeTab === "inbox" && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-serif text-xl font-bold text-emerald-950">
              Volunteer, Intern, Reporter & Partnership Applications ({db.applications.length})
            </h2>
            {db.applications.map((app) => (
              <div key={app.id} className="rounded-2xl border border-border bg-white p-5 space-y-2 text-xs">
                <div className="flex items-center justify-between font-mono">
                  <span className="font-bold text-emerald-900">{app.referenceCode}</span>
                  <span className="rounded bg-ivory-warm px-2 py-0.5 font-semibold">{app.status}</span>
                </div>
                <p className="text-sm font-bold text-ink">
                  {app.fullName} — <span className="text-terracotta">{app.track}</span>
                </p>
                <p className="text-ink-muted">
                  {app.email} · {app.phone} · {app.countryCode} ({app.regionName})
                </p>
                <p className="text-ink bg-ivory p-3 rounded-lg">{app.backgroundSummary}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    NDPA Consent Logged
                  </span>
                  {perms.canManageApplications && (
                    <div className="flex gap-1.5">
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
                          className="rounded border border-border-strong px-2 py-1 text-[11px] font-medium hover:border-emerald-900"
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-xl font-bold text-emerald-950">
              Official Contact & Media Enquiries ({db.enquiries.length})
            </h2>
            {db.enquiries.map((enq) => (
              <div key={enq.id} className="rounded-2xl border border-border bg-white p-5 space-y-2 text-xs">
                <div className="flex items-center justify-between font-mono">
                  <span className="font-bold text-terracotta">{enq.enquiryType}</span>
                  <span className="text-ink-subtle">{enq.referenceCode}</span>
                </div>
                <p className="text-sm font-bold text-ink">{enq.subject}</p>
                <p className="text-ink-muted">
                  From: {enq.fullName} {enq.organisation ? `(${enq.organisation})` : ""} · {enq.email}
                </p>
                <p className="text-ink bg-ivory p-3 rounded-lg">{enq.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: Verified Impact Settings, Ownership Export & Audit Log */}
      {activeTab === "governance" && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            {/* Ownership Export (Section 4D) */}
            <div className="rounded-2xl border border-border bg-white p-6 space-y-3">
              <h2 className="font-serif text-xl font-bold text-emerald-950">
                100% Organisational Asset & Data Export
              </h2>
              <p className="text-xs text-ink-muted leading-relaxed">
                AfriHealth Watch retains complete ownership and portability of all articles, research papers, applications, subscribers, and audit records.
              </p>
              {perms.canManageSettingsAndExport ? (
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href="/api/admin/export?format=json"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-ivory hover:bg-emerald-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export Full Database Backup (.JSON)</span>
                  </a>
                  <a
                    href="/api/admin/export?format=applications-csv"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-ivory px-4 py-2 text-xs font-semibold text-ink hover:border-emerald-900"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export Applications Register (.CSV)</span>
                  </a>
                </div>
              ) : (
                <p className="text-xs font-mono text-terracotta-dark">
                  Sign in as Executive Director or Website Administrator to download full PII exports.
                </p>
              )}
            </div>

            {/* Verified Impact Baseline Controls (D6) */}
            <div className="rounded-2xl border border-border bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-emerald-950">
                Verified Homepage Impact Indicators (D6 Rule)
              </h2>
              <p className="text-xs text-ink-muted">
                Article, research, campaign, and active state chapter counts are calculated automatically from verified published records. Organisational partnership and volunteer baselines are managed below.
              </p>
              <label className="flex items-center gap-2 text-xs font-semibold text-ink">
                <input
                  type="checkbox"
                  disabled={!perms.canManageSettingsAndExport}
                  checked={showImpact}
                  onChange={(e) => setShowImpact(e.target.checked)}
                />
                <span>Display Verified Impact Strip on Homepage</span>
              </label>

              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block font-medium text-ink-muted">Partnerships</label>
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
                  <label className="block font-medium text-ink-muted">Active Volunteers</label>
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
                  <label className="block font-medium text-ink-muted">Community Drives</label>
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
                      "Verified impact indicator baselines updated."
                    )
                  }
                  className="rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-ivory"
                >
                  Save Verified Impact Baselines
                </button>
              )}
            </div>
          </div>

          {/* Governance Audit Trail */}
          <div className="lg:col-span-6 rounded-2xl border border-border bg-white p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-950">
              <History className="h-4 w-4 text-terracotta" />
              <span>Editorial & Security Audit Trail</span>
            </div>
            <div className="mt-4 divide-y divide-border max-h-[460px] overflow-y-auto">
              {db.auditLog.slice(0, 20).map((entry) => (
                <div key={entry.id} className="py-3 text-xs">
                  <p className="font-semibold text-ink">{entry.action}</p>
                  <p className="text-ink-muted mt-0.5">Target: {entry.targetTitle}</p>
                  <p className="font-mono text-[11px] text-ink-subtle mt-0.5">
                    {entry.actorName} ({entry.actorRole}) · {new Date(entry.timestamp).toLocaleString("en-GB")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
