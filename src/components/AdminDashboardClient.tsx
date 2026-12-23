"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Lock,
  LogOut,
  Download,
  ExternalLink,
  Sparkles,
  Pencil,
  Trash2,
  Globe,
  AlertTriangle
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import { CoverImageField } from "./CoverImageField";
import {
  Article,
  ArticleCategory,
  DatabaseSchema,
  PublicationType,
  ResearchPublication,
  TeamMember,
  WorkflowStage
} from "@/lib/types";
import {
  ROLE_METADATA,
  StaffSession,
  WORKFLOW_STAGE_LABELS
} from "@/lib/rbac";
import { evaluateArticleSeo } from "@/lib/seo";
import type { StorageModeInfo } from "@/lib/db";
import type {
  ArticleCoPilotSuggestion,
  InboxCoPilotDraft,
  LlmStatusInfo
} from "@/lib/llm";

export function AdminDashboardClient({
  session,
  db,
  storageInfo,
  llmInfo
}: {
  session: StaffSession | null;
  db: DatabaseSchema;
  storageInfo: StorageModeInfo;
  llmInfo: LlmStatusInfo;
}) {
  const router = useRouter();

  // Sign-in form state
  const [selectedStaffId, setSelectedStaffId] = useState(db.staffAccounts[0]?.id || "staff-ed");
  const [passcode, setPasscode] = useState("");
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard tabs
  const [activeTab, setActiveTab] = useState<
    "editorial" | "new-article" | "research" | "team" | "inbox" | "site-autonomy"
  >("editorial");
  const [feedback, setFeedback] = useState("");
  const [feedbackLink, setFeedbackLink] = useState<string | null>(null);
  const [storageWarning, setStorageWarning] = useState("");
  const [busy, setBusy] = useState(false);

  const [reviewerInputs, setReviewerInputs] = useState<Record<string, string>>({});
  const [correctionInputs, setCorrectionInputs] = useState<Record<string, string>>({});

  // Guardrailed AI Co-Pilot state
  const [articleAiMap, setArticleAiMap] = useState<Record<string, ArticleCoPilotSuggestion>>({});
  const [inboxAiMap, setInboxAiMap] = useState<Record<string, InboxCoPilotDraft>>({});
  const [aiBusyId, setAiBusyId] = useState<string | null>(null);

  // Inline Article Editor state
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSubtitle, setEditSubtitle] = useState("");
  const [editSeoTitle, setEditSeoTitle] = useState("");
  const [editSeoDesc, setEditSeoDesc] = useState("");
  const [editAuthor, setEditAuthor] = useState("");
  const [editMedicalReviewer, setEditMedicalReviewer] = useState("");
  const [editTags, setEditTags] = useState("");
  const [editBody, setEditBody] = useState("");
  const [editCoverUrl, setEditCoverUrl] = useState("");
  const [editCoverCaption, setEditCoverCaption] = useState("");

  // New article form
  const [artTitle, setArtTitle] = useState("");
  const [artSubtitle, setArtSubtitle] = useState("");
  const [artAuthor, setArtAuthor] = useState("");
  const [artCategory, setArtCategory] = useState<ArticleCategory>("Public Health Reports");
  const [artDateline, setArtDateline] = useState("NIGERIA");
  const [artTags, setArtTags] = useState("Primary Healthcare, Public Health, Nigeria");
  const [artTakeaways, setArtTakeaways] = useState("");
  const [artBody, setArtBody] = useState("");
  const [artCoverUrl, setArtCoverUrl] = useState("");
  const [artCoverCaption, setArtCoverCaption] = useState("");
  const [artMedicalDisclaimer, setArtMedicalDisclaimer] = useState(true);

  // New & Edit research publication form
  const [editingPub, setEditingPub] = useState<ResearchPublication | null>(null);
  const [editPubCoverUrl, setEditPubCoverUrl] = useState("");
  const [editPubCoverCaption, setEditPubCoverCaption] = useState("");
  const [pubTitle, setPubTitle] = useState("");
  const [pubSubtitle, setPubSubtitle] = useState("");
  const [pubType, setPubType] = useState<PublicationType>("Policy Brief");
  const [pubRegions, setPubRegions] = useState("Nigeria");
  const [pubReviewer, setPubReviewer] = useState("");
  const [pubSummary, setPubSummary] = useState("");
  const [pubFindings, setPubFindings] = useState("");
  const [pubRecs, setPubRecs] = useState("");
  const [pubCoverUrl, setPubCoverUrl] = useState("");
  const [pubCoverCaption, setPubCoverCaption] = useState("");

  // Team Member editor
  const [teamEditId, setTeamEditId] = useState("");
  const [teamName, setTeamName] = useState("");
  const [teamRoleTitle, setTeamRoleTitle] = useState("");
  const [teamGroup, setTeamGroup] = useState<TeamMember["group"]>("Executive Leadership");
  const [teamCredentials, setTeamCredentials] = useState("");
  const [teamRegion, setTeamRegion] = useState("Nigeria");
  const [teamBio, setTeamBio] = useState("");
  const [teamFocus, setTeamFocus] = useState("Public Health, Journalism");

  // Site Configuration editor (every admin detail)
  const [cfgOrgName, setCfgOrgName] = useState(db.siteConfig.organisationName);
  const [cfgTagline, setCfgTagline] = useState(db.siteConfig.tagline);
  const [cfgMission, setCfgMission] = useState(db.siteConfig.missionSummary);
  const [cfgDomain, setCfgDomain] = useState(db.siteConfig.domain);
  const [cfgPhone, setCfgPhone] = useState(db.siteConfig.officialPhone);
  const [cfgWhatsapp, setCfgWhatsapp] = useState(db.siteConfig.whatsappNumber);
  const [cfgHq, setCfgHq] = useState(db.siteConfig.headquartersLocation);
  const [cfgGeneralEmail, setCfgGeneralEmail] = useState(db.siteConfig.generalEmail);
  const [cfgEditorialEmail, setCfgEditorialEmail] = useState(db.siteConfig.editorialEmail);
  const [cfgPartnersEmail, setCfgPartnersEmail] = useState(db.siteConfig.partnershipsEmail);
  const [cfgResearchEmail, setCfgResearchEmail] = useState(db.siteConfig.researchEmail);
  const [cfgTwitter, setCfgTwitter] = useState(db.siteConfig.twitterUrl || "");
  const [cfgInstagram, setCfgInstagram] = useState(db.siteConfig.instagramUrl || "");
  const [cfgFacebook, setCfgFacebook] = useState(db.siteConfig.facebookUrl || "");
  const [cfgLinkedin, setCfgLinkedin] = useState(db.siteConfig.linkedinUrl || "");
  const [showImpact, setShowImpact] = useState(db.siteConfig.showVerifiedImpactMetrics);
  const [partnersCount, setPartnersCount] = useState(db.siteConfig.verifiedPartnershipsCount);
  const [volunteersCount, setVolunteersCount] = useState(db.siteConfig.verifiedActiveVolunteersCount);
  const [activitiesCount, setActivitiesCount] = useState(db.siteConfig.verifiedCommunityActivitiesCount);

  // Autonomy settings
  const [autoEnabled, setAutoEnabled] = useState(db.autonomy.enabled);
  const [autoSurveillance, setAutoSurveillance] = useState(db.autonomy.autoSurveillanceDrafts);
  const [autoIndexNow, setAutoIndexNow] = useState(db.autonomy.autoIndexNowPing);
  const [autoSlaHours, setAutoSlaHours] = useState(db.autonomy.slaReviewHours);

  function openArticleEditor(art: Article) {
    setEditingArticle(art);
    setEditTitle(art.title);
    setEditSubtitle(art.subtitle);
    setEditSeoTitle(art.seoTitle || "");
    setEditSeoDesc(art.seoDescription || "");
    setEditAuthor(art.authorName);
    setEditMedicalReviewer(art.medicalReviewer || "");
    setEditTags(art.tags.join(", "));
    setEditBody(art.bodyParagraphs.join("\n\n"));
    setEditCoverUrl(art.coverImageUrl || "");
    setEditCoverCaption(art.coverImageCaption || "");
  }

  function loadTeamForEdit(member: TeamMember) {
    setTeamEditId(member.id);
    setTeamName(member.name);
    setTeamRoleTitle(member.roleTitle);
    setTeamGroup(member.group);
    setTeamCredentials(member.credentials || "");
    setTeamRegion(member.regionName || "Nigeria");
    setTeamBio(member.bio);
    setTeamFocus(member.focusAreas.join(", "));
  }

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

  async function runArticleCoPilot(articleId: string) {
    setAiBusyId(articleId);
    setFeedback("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "ai_assist_article", articleId })
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(`Error: ${data.error || "Co-Pilot unavailable."}`);
      } else if (data.suggestion) {
        setArticleAiMap((prev) => ({ ...prev, [articleId]: data.suggestion }));
      }
    } catch {
      setFeedback("Error: Network request failed.");
    } finally {
      setAiBusyId(null);
    }
  }

  async function runInboxCoPilot(kind: "application" | "enquiry", recordId: string) {
    setAiBusyId(recordId);
    setFeedback("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "ai_assist_inbox", kind, recordId })
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(`Error: ${data.error || "Co-Pilot unavailable."}`);
      } else if (data.draft) {
        setInboxAiMap((prev) => ({ ...prev, [recordId]: data.draft }));
      }
    } catch {
      setFeedback("Error: Network request failed.");
    } finally {
      setAiBusyId(null);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.refresh();
  }

  async function runAdminAction(
    payload: Record<string, unknown>,
    successMsg: string
  ): Promise<boolean> {
    setBusy(true);
    setFeedback("");
    setFeedbackLink(null);
    setStorageWarning("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(`Error: ${data.error || "Action rejected."}`);
        return false;
      } else {
        setFeedback(data.summary || data.detail || successMsg);
        if (data.liveUrl) setFeedbackLink(String(data.liveUrl));
        if (data.warning) setStorageWarning(String(data.warning));
        router.refresh();
        return !data.warning;
      }
    } catch {
      setFeedback("Error: Network request failed.");
      return false;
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
  const publishedArticles = db.articles.filter((a) => a.workflowStage === "published");
  const reviewQueueCount = db.articles.filter((a) => a.workflowStage !== "published").length;
  const avgSeoScore =
    publishedArticles.length > 0
      ? Math.round(
          publishedArticles.reduce((acc, a) => acc + evaluateArticleSeo(a).score, 0) /
            publishedArticles.length
        )
      : 0;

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

      {/* Storage & AI Co-Pilot Status Bar */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div
          className={`rounded-xl border px-4 py-3 text-xs flex items-center justify-between gap-3 ${
            storageInfo.persistentOnVercel
              ? "border-emerald-800/30 bg-emerald-50 text-emerald-950"
              : "border-gold bg-gold-soft text-gold-ink"
          }`}
        >
          <span>
            <strong>Storage:</strong> {storageInfo.label}
          </span>
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              runAdminAction({ action: "test_storage" }, "Storage probe completed.")
            }
            className="shrink-0 rounded-md border border-emerald-900/30 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-950 hover:border-emerald-900"
          >
            Test Write
          </button>
        </div>
        <div
          className={`rounded-xl border px-4 py-3 text-xs ${
            llmInfo.configured
              ? "border-emerald-800/30 bg-emerald-50 text-emerald-950"
              : "border-border bg-white text-ink-muted"
          }`}
        >
          <strong>Intelligence:</strong> {llmInfo.label}
        </div>
      </div>

      {/* 4-Metric Summary */}
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {[
          { label: "Published Stories", val: publishedArticles.length },
          { label: "In Review Queue", val: reviewQueueCount },
          { label: "Avg SEO / E-E-A-T Score", val: `${avgSeoScore}/100` },
          { label: "Autonomous Alerts", val: db.autonomy.alerts.length }
        ].map((card) => (
          <div key={card.label} className="rounded-xl border border-border bg-white p-5">
            <p className="text-xs text-ink-muted">{card.label}</p>
            <p className="mt-1.5 font-serif text-2xl font-bold text-emerald-950">{card.val}</p>
          </div>
        ))}
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-800/30 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-950 flex flex-wrap items-center justify-between gap-3">
          <span>{feedback}</span>
          {feedbackLink && (
            <Link
              href={feedbackLink}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-900 px-3 py-1.5 text-xs font-semibold text-ivory hover:bg-emerald-800"
            >
              <span>View Live Story</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      )}

      {storageWarning && (
        <div className="rounded-xl border border-terracotta-dark/40 bg-terracotta-light px-4 py-3 text-xs font-semibold text-terracotta-dark">
          Persistence Warning: {storageWarning}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-4">
        {[
          { id: "editorial" as const, label: `Editorial Queue (${db.articles.length})`, show: true },
          { id: "new-article" as const, label: "New Story", show: perms.canCreateArticle },
          { id: "research" as const, label: `Publications (${db.publications.length})`, show: true },
          { id: "team" as const, label: `Team & Desks (${db.team.length})`, show: perms.canManageSettingsAndExport },
          { id: "inbox" as const, label: `Inbox (${db.applications.length + db.enquiries.length})`, show: true },
          { id: "site-autonomy" as const, label: "Site Settings, SEO & Autonomy", show: true }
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

      {/* TAB 1: Editorial Queue + Full Article & SEO Editor */}
      {activeTab === "editorial" && (
        <div className="space-y-6">
          {editingArticle && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await runAdminAction(
                  {
                    action: "update_article",
                    articleId: editingArticle.id,
                    title: editTitle,
                    subtitle: editSubtitle,
                    seoTitle: editSeoTitle,
                    seoDescription: editSeoDesc,
                    authorName: editAuthor,
                    medicalReviewer: editMedicalReviewer,
                    tags: editTags,
                    bodyText: editBody,
                    coverImageUrl: editCoverUrl,
                    coverImageCaption: editCoverCaption
                  },
                  `Saved updates to '${editTitle}'.`
                );
                setEditingArticle(null);
              }}
              className="rounded-2xl border-2 border-emerald-900 bg-white p-6 sm:p-8 space-y-4 shadow-editorial"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-emerald-950">
                  Editing Article &amp; SEO Metadata
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingArticle(null)}
                  className="text-xs font-semibold text-ink-muted hover:text-ink"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold">Headline *</label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold">Subtitle / Excerpt *</label>
                  <input
                    type="text"
                    required
                    value={editSubtitle}
                    onChange={(e) => setEditSubtitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Named Author (Boosts E-E-A-T SEO)</label>
                  <input
                    type="text"
                    value={editAuthor}
                    onChange={(e) => setEditAuthor(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Named Clinical / Medical Reviewer</label>
                  <input
                    type="text"
                    value={editMedicalReviewer}
                    onChange={(e) => setEditMedicalReviewer(e.target.value)}
                    placeholder="e.g. Dr. Name, MBBS, MPH"
                    className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Custom SEO Title (Optional, 45–70 chars)</label>
                  <input
                    type="text"
                    value={editSeoTitle}
                    onChange={(e) => setEditSeoTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Custom SEO Meta Description (110–160 chars)</label>
                  <input
                    type="text"
                    value={editSeoDesc}
                    onChange={(e) => setEditSeoDesc(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={editTags}
                    onChange={(e) => setEditTags(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <CoverImageField
                    imageUrl={editCoverUrl}
                    caption={editCoverCaption}
                    onImageChange={setEditCoverUrl}
                    onCaptionChange={setEditCoverCaption}
                    label="Article Cover Image (Optional)"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold">Body Paragraphs *</label>
                  <textarea
                    rows={7}
                    required
                    value={editBody}
                    onChange={(e) => setEditBody(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="rounded-lg bg-emerald-900 px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-emerald-800"
              >
                Save Article Changes
              </button>
            </form>
          )}

          {[...db.articles]
            .sort((a, b) => {
              const aPending = a.workflowStage !== "published" ? 0 : 1;
              const bPending = b.workflowStage !== "published" ? 0 : 1;
              return aPending - bPending;
            })
            .map((art) => {
              const stageMeta = WORKFLOW_STAGE_LABELS[art.workflowStage];
              const seo = evaluateArticleSeo(art);
              return (
                <div
                  key={art.id}
                  className={`rounded-2xl border bg-white p-6 space-y-4 ${
                    art.workflowStage !== "published"
                      ? "border-gold ring-1 ring-gold/40"
                      : "border-border"
                  }`}
                >
                  {art.workflowStage !== "published" && (
                    <div className="rounded-lg bg-gold-soft px-3 py-1.5 text-[11px] font-semibold text-gold-ink">
                      Pending Review — Not yet visible on public /news page.{" "}
                      {perms.canApproveAndPublish
                        ? "Click 'Published Live' below to publish it now."
                        : "Waiting for an Editor or Executive Director to click 'Published Live'."}
                    </div>
                  )}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className={`rounded-full border px-2.5 py-0.5 font-medium ${stageMeta.badgeClass}`}>
                        {stageMeta.label}
                      </span>
                      <span className="font-semibold text-terracotta">{art.category}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                          seo.score >= 80
                            ? "bg-emerald-50 text-emerald-900"
                            : "bg-gold-soft text-gold-ink"
                        }`}
                      >
                        SEO {seo.score}/100
                      </span>
                      {art.autoGeneratedDraft && (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-900">
                          Surveillance Radar Draft
                        </span>
                      )}
                    </div>
                    <h2 className="font-serif text-xl font-bold text-emerald-950">
                      {art.title}
                    </h2>
                    <p className="text-xs text-ink-muted">
                      {art.authorName}
                      {art.medicalReviewer && <> · Clinical Review: {art.medicalReviewer}</>}
                    </p>
                    {seo.issues.length > 0 && (
                      <p className="text-[11px] text-gold-ink">
                        SEO tip: {seo.issues[0]}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={aiBusyId === art.id}
                      onClick={() => runArticleCoPilot(art.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-gold px-3 py-1.5 text-xs font-bold text-emerald-950 hover:bg-gold-hover disabled:opacity-60"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{aiBusyId === art.id ? "Analyzing..." : "AI Co-Pilot"}</span>
                    </button>
                    {(perms.canEditorReview || perms.canApproveAndPublish) && (
                      <button
                        type="button"
                        onClick={() => openArticleEditor(art)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border-strong px-3 py-1.5 text-xs font-semibold text-ink hover:border-emerald-900"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                    )}
                    {art.workflowStage === "published" && (
                      <Link
                        href={`/news/${art.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 hover:underline px-2"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    {perms.canManageSettingsAndExport && (
                      <button
                        type="button"
                        onClick={() =>
                          runAdminAction(
                            { action: "delete_article", articleId: art.id },
                            `Deleted '${art.title}'.`
                          )
                        }
                        aria-label="Delete article"
                        className="inline-flex items-center rounded-lg border border-border p-1.5 text-ink-subtle hover:text-terracotta-dark"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {articleAiMap[art.id] && (
                  <div className="rounded-xl border border-emerald-900/25 bg-emerald-50/70 p-4 space-y-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold uppercase tracking-wider text-emerald-950">
                        {articleAiMap[art.id].usedLlm
                          ? `Gemini Co-Pilot (${llmInfo.model}) · Guardrailed Draft Assist`
                          : "Rule-Based Co-Pilot Fallback"}
                      </span>
                      {(perms.canEditorReview || perms.canApproveAndPublish) && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() =>
                            runAdminAction(
                              {
                                action: "update_article",
                                articleId: art.id,
                                seoTitle: articleAiMap[art.id].seoTitle,
                                seoDescription: articleAiMap[art.id].seoDescription,
                                tags: articleAiMap[art.id].suggestedTags.join(", ")
                              },
                              `Applied SEO title, meta description, and tags to '${art.title}'.`
                            )
                          }
                          className="rounded-lg bg-emerald-900 px-3 py-1.5 font-semibold text-ivory hover:bg-emerald-800"
                        >
                          Apply SEO Suggestions
                        </button>
                      )}
                    </div>
                    {articleAiMap[art.id].fallbackReason && (
                      <p className="text-gold-ink">{articleAiMap[art.id].fallbackReason}</p>
                    )}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <p>
                        <strong>SEO Title:</strong> {articleAiMap[art.id].seoTitle}
                      </p>
                      <p>
                        <strong>SEO Description:</strong> {articleAiMap[art.id].seoDescription}
                      </p>
                    </div>
                    <div>
                      <strong>WhatsApp Dispatch Ready to Forward:</strong>
                      <pre className="mt-1 whitespace-pre-wrap rounded-lg bg-white p-2.5 font-sans text-xs text-ink border border-border">
                        {articleAiMap[art.id].whatsappDispatch}
                      </pre>
                    </div>
                    <div>
                      <strong>Clinical &amp; Editorial Verification Flags:</strong>
                      <ul className="mt-1 list-disc pl-4 space-y-0.5 text-ink-muted">
                        {articleAiMap[art.id].clinicalVerificationFlags.map((flag, idx) => (
                          <li key={idx}>{flag}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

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
                      placeholder="Assign named clinical reviewer before advancing..."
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
            const saved = await runAdminAction(
              {
                action: "create_article",
                title: artTitle,
                subtitle: artSubtitle,
                authorName: artAuthor || session.name,
                category: artCategory,
                locationDateline: artDateline,
                tags: artTags,
                keyTakeaways: artTakeaways,
                bodyText: artBody,
                coverImageUrl: artCoverUrl,
                coverImageCaption: artCoverCaption,
                requiresMedicalDisclaimer: artMedicalDisclaimer,
                submitImmediately: true
              },
              "Story submitted to Stage 2 (Review Queue). Click 'Published Live' in Editorial Queue to publish."
            );
            if (saved) {
              setArtTitle("");
              setArtSubtitle("");
              setArtTakeaways("");
              setArtBody("");
              setArtCoverUrl("");
              setArtCoverCaption("");
              setActiveTab("editorial");
            }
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-ink">Author Name (E-E-A-T)</label>
              <input
                type="text"
                value={artAuthor}
                onChange={(e) => setArtAuthor(e.target.value)}
                placeholder={session.name}
                className="mt-1.5 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm"
              />
            </div>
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

          <CoverImageField
            imageUrl={artCoverUrl}
            caption={artCoverCaption}
            onImageChange={setArtCoverUrl}
            onCaptionChange={setArtCoverCaption}
            label="Story Cover Image (Optional)"
          />

          <label className="flex items-center gap-2 text-xs text-ink">
            <input
              type="checkbox"
              checked={artMedicalDisclaimer}
              onChange={(e) => setArtMedicalDisclaimer(e.target.checked)}
            />
            <span>Include Medical Information Disclaimer</span>
          </label>

          <div className="flex flex-wrap gap-3 pt-1">
            {perms.canApproveAndPublish && (
              <button
                type="button"
                disabled={busy || artTitle.trim().length < 8 || artBody.trim().length < 40}
                onClick={async () => {
                  const saved = await runAdminAction(
                    {
                      action: "create_article",
                      title: artTitle,
                      subtitle: artSubtitle,
                      authorName: artAuthor || session.name,
                      category: artCategory,
                      locationDateline: artDateline,
                      tags: artTags,
                      keyTakeaways: artTakeaways,
                      bodyText: artBody,
                      coverImageUrl: artCoverUrl,
                      coverImageCaption: artCoverCaption,
                      requiresMedicalDisclaimer: artMedicalDisclaimer,
                      publishImmediately: true
                    },
                    "Story published live to /news and Homepage!"
                  );
                  if (saved) {
                    setArtTitle("");
                    setArtSubtitle("");
                    setArtTakeaways("");
                    setArtBody("");
                    setArtCoverUrl("");
                    setArtCoverCaption("");
                    setActiveTab("editorial");
                  }
                }}
                className="rounded-xl bg-emerald-900 px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-800 disabled:opacity-50 border-b-2 border-gold"
              >
                Publish Live Immediately
              </button>
            )}
            <button
              type="submit"
              disabled={busy}
              className={`rounded-xl px-6 py-2.5 text-sm font-semibold transition ${
                perms.canApproveAndPublish
                  ? "border border-border-strong bg-white text-ink hover:border-emerald-900"
                  : "bg-emerald-900 text-ivory hover:bg-emerald-800"
              }`}
            >
              Submit to Review Queue (Stage 2)
            </button>
          </div>
          {!perms.canApproveAndPublish && (
            <p className="text-xs text-ink-muted">
              Stories submitted by this role enter Stage 2 (Review Queue) and appear on /news once an Editor or Executive Director clicks <strong>Published Live</strong>.
            </p>
          )}
        </form>
      )}

      {/* TAB 3: Research */}
      {activeTab === "research" && (
        <div className="space-y-8">
          {editingPub && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const saved = await runAdminAction(
                  {
                    action: "update_publication",
                    publicationId: editingPub.id,
                    coverImageUrl: editPubCoverUrl,
                    coverImageCaption: editPubCoverCaption
                  },
                  `Updated cover image on ${editingPub.reportCode}.`
                );
                if (saved) setEditingPub(null);
              }}
              className="rounded-2xl border-2 border-emerald-900 bg-white p-6 space-y-4 max-w-3xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-emerald-950">
                  Attach / Edit Cover Image — {editingPub.reportCode}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingPub(null)}
                  className="text-xs font-semibold text-ink-muted"
                >
                  Cancel
                </button>
              </div>
              <CoverImageField
                imageUrl={editPubCoverUrl}
                caption={editPubCoverCaption}
                onImageChange={setEditPubCoverUrl}
                onCaptionChange={setEditPubCoverCaption}
                label="Publication Cover Image"
              />
              <button
                type="submit"
                disabled={busy}
                className="rounded-lg bg-emerald-900 px-5 py-2 text-xs font-semibold text-ivory"
              >
                Save Publication Image
              </button>
            </form>
          )}

          <div className="space-y-4">
            {db.publications.map((pub) => (
              <div
                key={pub.id}
                className="rounded-2xl border border-border bg-white p-6 flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  {pub.coverImageUrl && (
                    <img
                      src={pub.coverImageUrl}
                      alt={pub.title}
                      className="h-14 w-20 rounded-lg object-cover border border-border shrink-0"
                    />
                  )}
                  <div>
                    <p className="font-mono text-xs text-ink-subtle">
                      {pub.reportCode} · {pub.type} · {WORKFLOW_STAGE_LABELS[pub.workflowStage].label}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-bold text-emerald-950">
                      {pub.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {(perms.canCreateResearch || perms.canApproveAndPublish) && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPub(pub);
                        setEditPubCoverUrl(pub.coverImageUrl || "");
                        setEditPubCoverCaption(pub.coverImageCaption || "");
                      }}
                      className="rounded-lg border border-border-strong px-3 py-1.5 text-xs font-semibold text-ink hover:border-emerald-900"
                    >
                      {pub.coverImageUrl ? "Change Image" : "Attach Image"}
                    </button>
                  )}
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
                    coverImageUrl: pubCoverUrl,
                    coverImageCaption: pubCoverCaption,
                    publishNow: perms.canApproveAndPublish
                  },
                  "Publication saved."
                );
                setPubTitle("");
                setPubSubtitle("");
                setPubSummary("");
                setPubFindings("");
                setPubRecs("");
                setPubCoverUrl("");
                setPubCoverCaption("");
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
              <CoverImageField
                imageUrl={pubCoverUrl}
                caption={pubCoverCaption}
                onImageChange={setPubCoverUrl}
                onCaptionChange={setPubCoverCaption}
                label="Publication Cover Image (Optional)"
              />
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

      {/* TAB 4: Team & Leadership Desks CRUD (Replace every placeholder live) */}
      {activeTab === "team" && perms.canManageSettingsAndExport && (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-emerald-950">
              Current Team &amp; Desk Profiles ({db.team.length})
            </h2>
            {db.team.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-border bg-white p-5 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                    {member.group} · {member.roleTitle}
                  </p>
                  <h3 className="font-serif text-lg font-bold text-emerald-950">{member.name}</h3>
                  <p className="text-xs text-ink-muted line-clamp-2">{member.bio}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => loadTeamForEdit(member)}
                    className="rounded-lg border border-border-strong px-2.5 py-1.5 text-xs font-semibold hover:border-emerald-900"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      runAdminAction(
                        { action: "delete_team_member", id: member.id },
                        `Removed ${member.name}.`
                      )
                    }
                    aria-label="Delete member"
                    className="rounded-lg border border-border p-1.5 text-ink-subtle hover:text-terracotta-dark"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await runAdminAction(
                {
                  action: "upsert_team_member",
                  id: teamEditId || undefined,
                  name: teamName,
                  roleTitle: teamRoleTitle,
                  group: teamGroup,
                  credentials: teamCredentials,
                  regionName: teamRegion,
                  bio: teamBio,
                  focusAreas: teamFocus
                },
                teamEditId ? `Updated ${teamName}.` : `Added ${teamName} to /team.`
              );
              setTeamEditId("");
              setTeamName("");
              setTeamRoleTitle("");
              setTeamCredentials("");
              setTeamBio("");
            }}
            className="lg:col-span-6 rounded-2xl border border-border bg-white p-6 sm:p-8 space-y-4 h-fit"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-emerald-950">
                {teamEditId ? "Edit Leadership / Desk Profile" : "Add Real Team Member"}
              </h2>
              {teamEditId && (
                <button
                  type="button"
                  onClick={() => {
                    setTeamEditId("");
                    setTeamName("");
                    setTeamRoleTitle("");
                    setTeamBio("");
                  }}
                  className="text-xs font-semibold text-ink-muted"
                >
                  New Profile
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold">Full Name or Desk Title *</label>
              <input
                type="text"
                required
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="e.g. Dr. Full Name, MBBS, MPH"
                className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold">Role Title *</label>
                <input
                  type="text"
                  required
                  value={teamRoleTitle}
                  onChange={(e) => setTeamRoleTitle(e.target.value)}
                  placeholder="e.g. Executive Director"
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">Group</label>
                <select
                  value={teamGroup}
                  onChange={(e) => setTeamGroup(e.target.value as TeamMember["group"])}
                  className="mt-1 w-full rounded-lg border border-border-strong bg-white px-3 py-2 text-sm"
                >
                  <option value="Executive Leadership">Executive Leadership</option>
                  <option value="Departmental Leads">Departmental Leads</option>
                  <option value="State Coordinators">State Coordinators</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold">Credentials (Optional)</label>
                <input
                  type="text"
                  value={teamCredentials}
                  onChange={(e) => setTeamCredentials(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">State / Region</label>
                <input
                  type="text"
                  value={teamRegion}
                  onChange={(e) => setTeamRegion(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold">Focus Areas (comma-separated)</label>
              <input
                type="text"
                value={teamFocus}
                onChange={(e) => setTeamFocus(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold">Bio *</label>
              <textarea
                rows={4}
                required
                value={teamBio}
                onChange={(e) => setTeamBio(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-emerald-900 px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-emerald-800"
            >
              {teamEditId ? "Save Profile Changes" : "Add to Live /team Page"}
            </button>
          </form>
        </div>
      )}

      {/* TAB 5: Inbox (with Autonomous Priority Triage badges) */}
      {activeTab === "inbox" && (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-serif text-xl font-bold text-emerald-950">
              Applications ({db.applications.length})
            </h2>
            {db.applications.length === 0 ? (
              <p className="rounded-xl border border-border bg-white p-6 text-sm text-ink-muted">
                No applications received yet. Submissions from /get-involved are automatically triaged by priority and desk.
              </p>
            ) : (
              db.applications.map((app) => (
                <div key={app.id} className="rounded-2xl border border-border bg-white p-5 space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                    <span className="font-bold text-emerald-900">{app.referenceCode}</span>
                    <div className="flex items-center gap-1.5">
                      {app.priority === "High" && (
                        <span className="rounded bg-gold px-2 py-0.5 font-bold text-emerald-950">
                          HIGH PRIORITY
                        </span>
                      )}
                      <span className="rounded bg-ivory-warm px-2 py-0.5 font-semibold">{app.status}</span>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-ink">
                    {app.fullName} · <span className="text-terracotta">{app.track}</span>
                  </p>
                  {app.recommendedDesk && (
                    <p className="text-[11px] text-emerald-900 font-medium">
                      Auto-Routed Desk: {app.recommendedDesk}
                    </p>
                  )}
                  <p className="text-ink-muted">
                    {app.email} · {app.phone} · {app.countryCode} ({app.regionName})
                  </p>
                  <p className="text-ink bg-ivory p-3 rounded-lg">{app.backgroundSummary}</p>
                  {perms.canManageApplications && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <button
                        type="button"
                        disabled={aiBusyId === app.id}
                        onClick={() => runInboxCoPilot("application", app.id)}
                        className="inline-flex items-center gap-1 rounded bg-gold px-2.5 py-1 text-[11px] font-bold text-emerald-950"
                      >
                        <Sparkles className="h-3 w-3" />
                        <span>{aiBusyId === app.id ? "Drafting..." : "AI Summary & Reply"}</span>
                      </button>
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
                  {inboxAiMap[app.id] && (
                    <div className="mt-2 rounded-lg border border-emerald-900/20 bg-emerald-50/70 p-3 space-y-1.5">
                      <p><strong>Summary:</strong> {inboxAiMap[app.id].oneLineSummary}</p>
                      <p><strong>Next Step:</strong> {inboxAiMap[app.id].recommendedAction}</p>
                      <pre className="whitespace-pre-wrap rounded bg-white p-2 font-sans text-[11px] border border-border">
                        {inboxAiMap[app.id].draftReply}
                      </pre>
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
                No enquiries logged yet. Messages from /contact are automatically triaged by urgency.
              </p>
            ) : (
              db.enquiries.map((enq) => (
                <div key={enq.id} className="rounded-2xl border border-border bg-white p-5 space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                    <span className="font-bold text-terracotta">{enq.enquiryType}</span>
                    <div className="flex items-center gap-1.5">
                      {enq.priority === "High" && (
                        <span className="rounded bg-gold px-2 py-0.5 font-bold text-emerald-950">
                          HIGH PRIORITY
                        </span>
                      )}
                      <span className="text-ink-subtle">{enq.status}</span>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-ink">{enq.subject}</p>
                  {enq.recommendedDesk && (
                    <p className="text-[11px] text-emerald-900 font-medium">
                      Auto-Routed Desk: {enq.recommendedDesk}
                    </p>
                  )}
                  <p className="text-ink-muted">
                    {enq.fullName} {enq.organisation ? `(${enq.organisation})` : ""} · {enq.email}
                  </p>
                  <p className="text-ink bg-ivory p-3 rounded-lg">{enq.message}</p>
                  {perms.canManageApplications && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <button
                        type="button"
                        disabled={aiBusyId === enq.id}
                        onClick={() => runInboxCoPilot("enquiry", enq.id)}
                        className="inline-flex items-center gap-1 rounded bg-gold px-2.5 py-1 text-[11px] font-bold text-emerald-950"
                      >
                        <Sparkles className="h-3 w-3" />
                        <span>{aiBusyId === enq.id ? "Drafting..." : "AI Summary & Reply"}</span>
                      </button>
                      {(["Responded", "Archived"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() =>
                            runAdminAction(
                              { action: "update_enquiry_status", enquiryId: enq.id, status: st },
                              `Enquiry ${enq.referenceCode} marked ${st}.`
                            )
                          }
                          className="rounded border border-border-strong px-2.5 py-1 text-[11px] font-medium hover:border-emerald-900"
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  )}
                  {inboxAiMap[enq.id] && (
                    <div className="mt-2 rounded-lg border border-emerald-900/20 bg-emerald-50/70 p-3 space-y-1.5">
                      <p><strong>Summary:</strong> {inboxAiMap[enq.id].oneLineSummary}</p>
                      <p><strong>Next Step:</strong> {inboxAiMap[enq.id].recommendedAction}</p>
                      <pre className="whitespace-pre-wrap rounded bg-white p-2 font-sans text-[11px] border border-border">
                        {inboxAiMap[enq.id].draftReply}
                      </pre>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 6: Site Identity Editor, Autonomous Intelligence & Ownership Exports */}
      {activeTab === "site-autonomy" && (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Full Site & Contact Editor (7 cols) */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await runAdminAction(
                {
                  action: "update_site_config",
                  organisationName: cfgOrgName,
                  tagline: cfgTagline,
                  missionSummary: cfgMission,
                  domain: cfgDomain,
                  officialPhone: cfgPhone,
                  whatsappNumber: cfgWhatsapp,
                  headquartersLocation: cfgHq,
                  generalEmail: cfgGeneralEmail,
                  editorialEmail: cfgEditorialEmail,
                  partnershipsEmail: cfgPartnersEmail,
                  researchEmail: cfgResearchEmail,
                  twitterUrl: cfgTwitter,
                  instagramUrl: cfgInstagram,
                  facebookUrl: cfgFacebook,
                  linkedinUrl: cfgLinkedin,
                  showVerifiedImpactMetrics: showImpact,
                  verifiedPartnershipsCount: partnersCount,
                  verifiedActiveVolunteersCount: volunteersCount,
                  verifiedCommunityActivitiesCount: activitiesCount
                },
                "Saved site configuration, contacts, social profiles, and impact baselines live."
              );
            }}
            className="lg:col-span-7 rounded-2xl border border-border bg-white p-6 sm:p-8 space-y-5"
          >
            <div>
              <h2 className="font-serif text-2xl font-bold text-emerald-950">
                Site Identity, Contacts &amp; Social Profiles
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Every field below updates the live footer, Contact page, SEO JSON-LD structured data, and RSS feed immediately.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold">Organisation Name</label>
                <input
                  type="text"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgOrgName}
                  onChange={(e) => setCfgOrgName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">Canonical Domain</label>
                <input
                  type="url"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgDomain}
                  onChange={(e) => setCfgDomain(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold">Tagline</label>
                <input
                  type="text"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgTagline}
                  onChange={(e) => setCfgTagline(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold">Mission Summary (Used in SEO &amp; RSS)</label>
                <textarea
                  rows={2}
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgMission}
                  onChange={(e) => setCfgMission(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">Official Telephone</label>
                <input
                  type="text"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgPhone}
                  onChange={(e) => setCfgPhone(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">WhatsApp Number (digits only)</label>
                <input
                  type="text"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgWhatsapp}
                  onChange={(e) => setCfgWhatsapp(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold">Headquarters / Operating Location</label>
                <input
                  type="text"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgHq}
                  onChange={(e) => setCfgHq(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">General Email</label>
                <input
                  type="email"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgGeneralEmail}
                  onChange={(e) => setCfgGeneralEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">Editorial Email</label>
                <input
                  type="email"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgEditorialEmail}
                  onChange={(e) => setCfgEditorialEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">Partnerships Email</label>
                <input
                  type="email"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgPartnersEmail}
                  onChange={(e) => setCfgPartnersEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">Research Email</label>
                <input
                  type="email"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgResearchEmail}
                  onChange={(e) => setCfgResearchEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">X (Twitter) URL</label>
                <input
                  type="url"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgTwitter}
                  onChange={(e) => setCfgTwitter(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">Instagram URL</label>
                <input
                  type="url"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgInstagram}
                  onChange={(e) => setCfgInstagram(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">Facebook URL</label>
                <input
                  type="url"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgFacebook}
                  onChange={(e) => setCfgFacebook(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">LinkedIn URL</label>
                <input
                  type="url"
                  disabled={!perms.canManageSettingsAndExport}
                  value={cfgLinkedin}
                  onChange={(e) => setCfgLinkedin(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-strong px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="border-t border-border pt-4 space-y-3">
              <label className="flex items-center gap-2 text-xs font-semibold text-ink">
                <input
                  type="checkbox"
                  disabled={!perms.canManageSettingsAndExport}
                  checked={showImpact}
                  onChange={(e) => setShowImpact(e.target.checked)}
                />
                <span>Display Verified Impact Indicators on Homepage (D6 Rule)</span>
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
            </div>

            {perms.canManageSettingsAndExport && (
              <button
                type="submit"
                disabled={busy}
                className="rounded-xl bg-emerald-900 px-6 py-2.5 text-xs font-semibold text-ivory hover:bg-emerald-800"
              >
                Save All Site &amp; Administrative Details
              </button>
            )}
          </form>

          {/* Right: Autonomous Engine + SEO Feeds + Export (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Autonomous Intelligence Control Card */}
            <div className="rounded-2xl border border-border border-t-4 border-t-gold bg-white p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-900" />
                <h2 className="font-serif text-xl font-bold text-emerald-950">
                  Autonomous Intelligence Engine
                </h2>
              </div>
              <p className="text-xs leading-relaxed text-ink-muted">
                Runs automatically every day at 07:00 WAT (06:00 UTC) via Vercel Cron (<span className="font-mono">/api/cron/intelligence</span>) and on demand below. Polls official public health feeds into Draft review, audits YMYL SEO, checks review SLAs, and pings search engines on publish—never auto-publishing without human approval.
              </p>

              <div className="space-y-2 text-xs">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    disabled={!perms.canManageSettingsAndExport}
                    checked={autoEnabled}
                    onChange={(e) => setAutoEnabled(e.target.checked)}
                  />
                  <span>Enable Autonomous Operations</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    disabled={!perms.canManageSettingsAndExport}
                    checked={autoSurveillance}
                    onChange={(e) => setAutoSurveillance(e.target.checked)}
                  />
                  <span>Auto-Queue WHO / ReliefWeb Draft Briefs</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    disabled={!perms.canManageSettingsAndExport}
                    checked={autoIndexNow}
                    onChange={(e) => setAutoIndexNow(e.target.checked)}
                  />
                  <span>Auto-Ping Search Engines (IndexNow) on Publish</span>
                </label>
                <div className="flex items-center gap-2 pt-1">
                  <label className="text-ink-muted">Review SLA Alert (hours):</label>
                  <input
                    type="number"
                    min={6}
                    max={168}
                    disabled={!perms.canManageSettingsAndExport}
                    value={autoSlaHours}
                    onChange={(e) => setAutoSlaHours(Number(e.target.value))}
                    className="w-20 rounded border border-border-strong px-2 py-1"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {perms.canManageSettingsAndExport && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      runAdminAction(
                        {
                          action: "update_autonomy_settings",
                          enabled: autoEnabled,
                          autoSurveillanceDrafts: autoSurveillance,
                          autoIndexNowPing: autoIndexNow,
                          slaReviewHours: autoSlaHours
                        },
                        "Autonomous settings saved."
                      )
                    }
                    className="rounded-lg border border-border-strong px-3 py-2 text-xs font-semibold hover:border-emerald-900"
                  >
                    Save Rules
                  </button>
                )}
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    runAdminAction(
                      { action: "run_autonomy_now" },
                      "Autonomous intelligence cycle completed."
                    )
                  }
                  className="rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-semibold text-ivory hover:bg-emerald-800"
                >
                  Run Cycle Now
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    runAdminAction(
                      { action: "ping_indexnow_all" },
                      "IndexNow search ping triggered."
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-gold px-3 py-2 text-xs font-bold text-emerald-950 hover:bg-gold-hover"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>Ping Search Engines</span>
                </button>
              </div>

              {db.autonomy.lastRunAt && (
                <p className="font-mono text-[11px] text-ink-subtle pt-1">
                  Last run: {new Date(db.autonomy.lastRunAt).toLocaleString("en-GB")}
                </p>
              )}

              {db.autonomy.alerts.length > 0 && (
                <div className="border-t border-border pt-3 space-y-2 max-h-56 overflow-y-auto">
                  {db.autonomy.alerts.map((al) => (
                    <div
                      key={al.id}
                      className="rounded-lg border border-border bg-ivory p-2.5 text-xs space-y-0.5"
                    >
                      <p className="font-semibold text-emerald-950 flex items-center gap-1.5">
                        <AlertTriangle className="h-3.5 w-3.5 text-ochre shrink-0" />
                        <span>{al.title}</span>
                      </p>
                      <p className="text-ink-muted">{al.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Live SEO Endpoints & Export */}
            <div className="rounded-2xl border border-border bg-white p-6 space-y-4">
              <h2 className="font-serif text-lg font-bold text-emerald-950">
                Live SEO Feeds &amp; Data Backup
              </h2>
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                <a href="/sitemap.xml" target="_blank" className="rounded bg-ivory px-2.5 py-1 hover:underline">
                  /sitemap.xml
                </a>
                <a href="/news-sitemap.xml" target="_blank" className="rounded bg-ivory px-2.5 py-1 hover:underline">
                  /news-sitemap.xml
                </a>
                <a href="/rss.xml" target="_blank" className="rounded bg-ivory px-2.5 py-1 hover:underline">
                  /rss.xml
                </a>
              </div>

              {perms.canManageSettingsAndExport && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                  <a
                    href="/api/admin/export?format=json"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-semibold text-ivory"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Backup (.JSON)</span>
                  </a>
                  <a
                    href="/api/admin/export?format=applications-csv"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-ivory px-3.5 py-2 text-xs font-semibold text-ink"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Applications (.CSV)</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
