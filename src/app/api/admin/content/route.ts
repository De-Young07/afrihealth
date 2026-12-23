import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  canTransitionWorkflow,
  getCurrentStaffSession,
  ROLE_METADATA
} from "@/lib/auth";
import { readDatabase, slugify, testCloudStorageConnection, writeDatabase } from "@/lib/db";
import { pingIndexNow, runAutonomousIntelligenceCycle } from "@/lib/autonomy";
import { analyzeArticleEditorialAndSeo, triageAndDraftInboxReply } from "@/lib/llm";
import { getCanonicalBase } from "@/lib/seo";
import {
  ArticleCategory,
  PublicationType,
  TeamMember,
  WorkflowStage
} from "@/lib/types";

function revalidateAllPublicRoutes(extraPath?: string) {
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/news");
  revalidatePath("/research");
  revalidatePath("/advocacy");
  revalidatePath("/projects");
  revalidatePath("/team");
  revalidatePath("/contact");
  revalidatePath("/admin");
  revalidatePath("/sitemap.xml");
  revalidatePath("/news-sitemap.xml");
  revalidatePath("/rss.xml");
  if (extraPath) revalidatePath(extraPath);
}

export async function POST(request: Request) {
  const session = await getCurrentStaffSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized. Please sign in to the editorial dashboard." }, { status: 401 });
  }

  const perms = ROLE_METADATA[session.role];
  const body = await request.json();
  const action = String(body.action || "");
  const db = await readDatabase();
  const now = new Date().toISOString();

  if (action === "create_article") {
    if (!perms.canCreateArticle) {
      return NextResponse.json({ error: "Your role does not have permission to create articles." }, { status: 403 });
    }
    const title = String(body.title || "").trim();
    const subtitle = String(body.subtitle || "").trim();
    const category = (body.category || "Public Health Reports") as ArticleCategory;
    const locationDateline = String(body.locationDateline || "NIGERIA").trim().toUpperCase();
    const bodyText = String(body.bodyText || "").trim();
    const takeawaysRaw = String(body.keyTakeaways || "").trim();
    const requiresMedicalDisclaimer = Boolean(body.requiresMedicalDisclaimer ?? true);
    const submitImmediately = Boolean(body.submitImmediately ?? true);

    if (title.length < 8 || bodyText.length < 40) {
      return NextResponse.json(
        { error: "Please provide a clear headline (8+ chars) and article body (40+ chars)." },
        { status: 400 }
      );
    }

    const paragraphs = bodyText.split(/\n+/).map((p) => p.trim()).filter(Boolean);
    const keyTakeaways = takeawaysRaw
      ? takeawaysRaw.split(/\n+/).map((t) => t.trim()).filter(Boolean)
      : [subtitle || paragraphs[0].slice(0, 140)];

    const publishImmediately = Boolean(body.publishImmediately) && perms.canApproveAndPublish;
    const initialStage: WorkflowStage = publishImmediately
      ? "published"
      : submitImmediately
      ? "submitted"
      : "draft";
    const baseSlug = slugify(title);
    const slug = db.articles.some((a) => a.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const wordCount = bodyText.split(/\s+/).length;
    const readingTimeMinutes = Math.max(2, Math.round(wordCount / 190));

    db.articles.unshift({
      id: `art-${Date.now()}`,
      slug,
      title,
      subtitle: subtitle || paragraphs[0].slice(0, 160),
      excerpt: subtitle || paragraphs[0].slice(0, 180),
      seoTitle: String(body.seoTitle || "").trim() || undefined,
      seoDescription: String(body.seoDescription || "").trim() || undefined,
      coverImageUrl: String(body.coverImageUrl || "").trim() || undefined,
      coverImageCaption: String(body.coverImageCaption || "").trim() || undefined,
      category,
      tags: String(body.tags || "Public Health, Africa")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      featured: false,
      isBreaking: category === "Breaking Health News",
      countryCode: String(body.countryCode || "NG"),
      regionCode: body.regionCode ? String(body.regionCode) : undefined,
      locationDateline,
      authorName: String(body.authorName || session.name).trim(),
      authorRole: perms.label,
      editorReviewer: publishImmediately ? `${session.name} (${perms.label})` : undefined,
      requiresMedicalDisclaimer,
      readingTimeMinutes,
      publishedAt: now,
      workflowStage: initialStage,
      keyTakeaways,
      bodyParagraphs: paragraphs,
      corrections: [],
      views: 0
    });

    let indexNote = "";
    if (publishImmediately && db.autonomy.autoIndexNowPing) {
      const base = getCanonicalBase(db.siteConfig.domain);
      const ping = await pingIndexNow([`${base}/news/${slug}`], db.siteConfig);
      indexNote = ` · ${ping.detail}`;
    }

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: `Created Article (${initialStage})${indexNote}`,
      targetTitle: title
    });

    const saveResult = await writeDatabase(db);
    revalidateAllPublicRoutes(`/news/${slug}`);
    return NextResponse.json({
      ok: true,
      slug,
      workflowStage: initialStage,
      liveUrl: initialStage === "published" ? `/news/${slug}` : undefined,
      warning: saveResult.warning
    });
  }

  if (action === "update_article") {
    if (!perms.canEditorReview && !perms.canApproveAndPublish) {
      return NextResponse.json({ error: "Only Editors, Admins, or the Executive Director can edit existing articles." }, { status: 403 });
    }
    const article = db.articles.find((a) => a.id === String(body.articleId || ""));
    if (!article) return NextResponse.json({ error: "Article not found." }, { status: 404 });

    if (body.title) article.title = String(body.title).trim();
    if (body.subtitle) {
      article.subtitle = String(body.subtitle).trim();
      article.excerpt = String(body.subtitle).trim();
    }
    if (body.seoTitle !== undefined) article.seoTitle = String(body.seoTitle).trim() || undefined;
    if (body.seoDescription !== undefined) article.seoDescription = String(body.seoDescription).trim() || undefined;
    if (body.coverImageUrl !== undefined) article.coverImageUrl = String(body.coverImageUrl).trim() || undefined;
    if (body.coverImageCaption !== undefined) article.coverImageCaption = String(body.coverImageCaption).trim() || undefined;
    if (body.authorName) article.authorName = String(body.authorName).trim();
    if (body.medicalReviewer !== undefined) article.medicalReviewer = String(body.medicalReviewer).trim() || undefined;
    if (body.category) article.category = body.category as ArticleCategory;
    if (body.locationDateline) article.locationDateline = String(body.locationDateline).trim().toUpperCase();
    if (body.tags !== undefined) {
      article.tags = String(body.tags).split(",").map((t) => t.trim()).filter(Boolean);
    }
    if (body.bodyText) {
      article.bodyParagraphs = String(body.bodyText).split(/\n+/).map((p) => p.trim()).filter(Boolean);
      const wc = String(body.bodyText).split(/\s+/).length;
      article.readingTimeMinutes = Math.max(2, Math.round(wc / 190));
    }
    article.updatedAt = now;

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: "Updated Article Details & SEO Metadata",
      targetTitle: article.title
    });
    const saveResult = await writeDatabase(db);
    revalidateAllPublicRoutes(`/news/${article.slug}`);
    return NextResponse.json({ ok: true, warning: saveResult.warning });
  }

  if (action === "delete_article") {
    if (!perms.canManageSettingsAndExport) {
      return NextResponse.json({ error: "Only Executive Director or Website Administrator can delete articles." }, { status: 403 });
    }
    const idx = db.articles.findIndex((a) => a.id === String(body.articleId || ""));
    if (idx === -1) return NextResponse.json({ error: "Article not found." }, { status: 404 });
    const [removed] = db.articles.splice(idx, 1);
    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: "Deleted Article",
      targetTitle: removed.title
    });
    const saveResult = await writeDatabase(db);
    revalidateAllPublicRoutes();
    return NextResponse.json({ ok: true, warning: saveResult.warning });
  }

  if (action === "transition_article_stage") {
    const articleId = String(body.articleId || "");
    const nextStage = body.nextStage as WorkflowStage;
    const medicalReviewer = String(body.medicalReviewer || "").trim();

    if (!canTransitionWorkflow(session.role, nextStage)) {
      return NextResponse.json(
        { error: `Role '${perms.label}' is not permitted to transition content to '${nextStage}'.` },
        { status: 403 }
      );
    }

    const article = db.articles.find((a) => a.id === articleId);
    if (!article) return NextResponse.json({ error: "Article not found." }, { status: 404 });

    article.workflowStage = nextStage;
    article.updatedAt = now;
    if (nextStage === "editor_review" || nextStage === "approved" || nextStage === "published") {
      article.editorReviewer = article.editorReviewer || `${session.name} (${perms.label})`;
    }
    if (medicalReviewer) {
      article.medicalReviewer = medicalReviewer;
    }
    if (nextStage === "published") {
      article.publishedAt = now;
    }

    let indexNote = "";
    if (nextStage === "published" && db.autonomy.autoIndexNowPing) {
      const base = getCanonicalBase(db.siteConfig.domain);
      const ping = await pingIndexNow([`${base}/news/${article.slug}`], db.siteConfig);
      indexNote = ` · ${ping.detail}`;
    }

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: `Moved Article to '${nextStage}'${indexNote}`,
      targetTitle: article.title
    });

    const saveResult = await writeDatabase(db);
    revalidateAllPublicRoutes(`/news/${article.slug}`);
    return NextResponse.json({
      ok: true,
      indexNote,
      liveUrl: nextStage === "published" ? `/news/${article.slug}` : undefined,
      warning: saveResult.warning
    });
  }

  if (action === "add_correction") {
    if (!perms.canEditorReview && !perms.canApproveAndPublish) {
      return NextResponse.json({ error: "Insufficient permissions to issue correction notices." }, { status: 403 });
    }
    const article = db.articles.find((a) => a.id === String(body.articleId || ""));
    if (!article) return NextResponse.json({ error: "Article not found." }, { status: 404 });
    const note = String(body.note || "").trim();
    if (note.length < 10) return NextResponse.json({ error: "Correction note must be at least 10 characters." }, { status: 400 });

    article.corrections.unshift({
      id: `corr-${Date.now()}`,
      date: now.slice(0, 10),
      type: (body.corrType || "correction") as "correction" | "clarification" | "update",
      note
    });
    article.updatedAt = now;

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: "Issued Public Correction Notice",
      targetTitle: article.title
    });
    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "create_publication") {
    if (!perms.canCreateResearch && !perms.canApproveAndPublish) {
      return NextResponse.json({ error: "Your role cannot submit research publications." }, { status: 403 });
    }
    const title = String(body.title || "").trim();
    const executiveSummary = String(body.executiveSummary || "").trim();
    if (title.length < 8 || executiveSummary.length < 30) {
      return NextResponse.json({ error: "Please provide a publication title and executive summary." }, { status: 400 });
    }

    const seq = String(db.publications.length + 1).padStart(2, "0");
    const reportCode = `AHW-PB-2026-${seq}`;
    const slug = slugify(`${title}-${seq}`);
    const nextStage: WorkflowStage = perms.canApproveAndPublish && body.publishNow ? "published" : "submitted";

    db.publications.unshift({
      id: `pub-${Date.now()}`,
      slug,
      reportCode,
      title,
      subtitle: String(body.subtitle || executiveSummary.slice(0, 140)).trim(),
      coverImageUrl: String(body.coverImageUrl || "").trim() || undefined,
      coverImageCaption: String(body.coverImageCaption || "").trim() || undefined,
      type: (body.type || "Policy Brief") as PublicationType,
      authors: [String(body.authorName || session.name).trim()],
      medicalOrPeerReviewer: String(body.medicalOrPeerReviewer || "Pending Peer Review").trim(),
      publishedAt: now.slice(0, 10),
      countryScope: String(body.countryScope || "Nigeria"),
      regionsCovered: String(body.regionsCovered || "Nigeria").split(",").map((r) => r.trim()).filter(Boolean),
      tags: ["Public Health Policy", "AfriHealth Watch Research"],
      workflowStage: nextStage,
      executiveSummary,
      methodology: String(body.methodology || "Documentary policy review and stakeholder analysis.").trim(),
      keyFindings: String(body.keyFindings || executiveSummary).split(/\n+/).map((x) => x.trim()).filter(Boolean),
      policyRecommendations: String(body.policyRecommendations || "Publish quarterly implementation updates.").split(/\n+/).map((x) => x.trim()).filter(Boolean),
      fileSizeLabel: "Downloadable Brief",
      citationText: `${session.name}. (2026). ${title} (${reportCode}). AfriHealth Watch.`,
      downloads: 0
    });

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: `Created Research Publication (${nextStage})`,
      targetTitle: `${reportCode}: ${title}`
    });
    const saveResult = await writeDatabase(db);
    revalidateAllPublicRoutes(`/research/${slug}`);
    return NextResponse.json({ ok: true, warning: saveResult.warning });
  }

  if (action === "update_publication") {
    if (!perms.canCreateResearch && !perms.canApproveAndPublish) {
      return NextResponse.json({ error: "Insufficient permissions to edit publications." }, { status: 403 });
    }
    const pub = db.publications.find((p) => p.id === String(body.publicationId || ""));
    if (!pub) return NextResponse.json({ error: "Publication not found." }, { status: 404 });

    if (body.title) pub.title = String(body.title).trim();
    if (body.subtitle !== undefined) pub.subtitle = String(body.subtitle).trim();
    if (body.coverImageUrl !== undefined) pub.coverImageUrl = String(body.coverImageUrl).trim() || undefined;
    if (body.coverImageCaption !== undefined) pub.coverImageCaption = String(body.coverImageCaption).trim() || undefined;
    if (body.executiveSummary) pub.executiveSummary = String(body.executiveSummary).trim();

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: "Updated Research Publication & Cover Image",
      targetTitle: `${pub.reportCode}: ${pub.title}`
    });
    const saveResult = await writeDatabase(db);
    revalidateAllPublicRoutes(`/research/${pub.slug}`);
    return NextResponse.json({ ok: true, warning: saveResult.warning });
  }

  if (action === "transition_publication_stage") {
    const nextStage = body.nextStage as WorkflowStage;
    if (!canTransitionWorkflow(session.role, nextStage)) {
      return NextResponse.json({ error: "Insufficient permissions for this transition." }, { status: 403 });
    }
    const pub = db.publications.find((p) => p.id === String(body.publicationId || ""));
    if (!pub) return NextResponse.json({ error: "Publication not found." }, { status: 404 });
    pub.workflowStage = nextStage;
    if (nextStage === "published" && db.autonomy.autoIndexNowPing) {
      const base = getCanonicalBase(db.siteConfig.domain);
      await pingIndexNow([`${base}/research/${pub.slug}`], db.siteConfig);
    }
    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: `Moved Publication to '${nextStage}'`,
      targetTitle: pub.title
    });
    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "update_application_status") {
    if (!perms.canManageApplications) {
      return NextResponse.json({ error: "Not permitted to update applications." }, { status: 403 });
    }
    const app = db.applications.find((a) => a.id === String(body.applicationId || ""));
    if (!app) return NextResponse.json({ error: "Application not found." }, { status: 404 });
    app.status = body.status;
    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: `Updated Application ${app.referenceCode} to '${app.status}'`,
      targetTitle: app.fullName
    });
    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "update_enquiry_status") {
    if (!perms.canManageApplications) {
      return NextResponse.json({ error: "Not permitted to update enquiries." }, { status: 403 });
    }
    const enq = db.enquiries.find((e) => e.id === String(body.enquiryId || ""));
    if (!enq) return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    enq.status = body.status;
    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "update_site_config") {
    if (!perms.canManageSettingsAndExport) {
      return NextResponse.json({ error: "Only Executive Director or Website Administrator can update site configuration." }, { status: 403 });
    }
    const cfg = db.siteConfig;
    if (body.organisationName) cfg.organisationName = String(body.organisationName).trim();
    if (body.tagline) cfg.tagline = String(body.tagline).trim();
    if (body.missionSummary) cfg.missionSummary = String(body.missionSummary).trim();
    if (body.domain) cfg.domain = String(body.domain).trim();
    if (body.officialPhone) cfg.officialPhone = String(body.officialPhone).trim();
    if (body.whatsappNumber) cfg.whatsappNumber = String(body.whatsappNumber).replace(/[^0-9]/g, "");
    if (body.generalEmail) cfg.generalEmail = String(body.generalEmail).trim();
    if (body.editorialEmail) cfg.editorialEmail = String(body.editorialEmail).trim();
    if (body.partnershipsEmail) cfg.partnershipsEmail = String(body.partnershipsEmail).trim();
    if (body.researchEmail) cfg.researchEmail = String(body.researchEmail).trim();
    if (body.headquartersLocation) cfg.headquartersLocation = String(body.headquartersLocation).trim();
    if (body.twitterUrl !== undefined) cfg.twitterUrl = String(body.twitterUrl).trim() || undefined;
    if (body.instagramUrl !== undefined) cfg.instagramUrl = String(body.instagramUrl).trim() || undefined;
    if (body.facebookUrl !== undefined) cfg.facebookUrl = String(body.facebookUrl).trim() || undefined;
    if (body.linkedinUrl !== undefined) cfg.linkedinUrl = String(body.linkedinUrl).trim() || undefined;

    if (body.showVerifiedImpactMetrics !== undefined) {
      cfg.showVerifiedImpactMetrics = Boolean(body.showVerifiedImpactMetrics);
    }
    if (body.verifiedPartnershipsCount !== undefined) {
      cfg.verifiedPartnershipsCount = Math.max(0, Number(body.verifiedPartnershipsCount) || 0);
    }
    if (body.verifiedActiveVolunteersCount !== undefined) {
      cfg.verifiedActiveVolunteersCount = Math.max(0, Number(body.verifiedActiveVolunteersCount) || 0);
    }
    if (body.verifiedCommunityActivitiesCount !== undefined) {
      cfg.verifiedCommunityActivitiesCount = Math.max(0, Number(body.verifiedCommunityActivitiesCount) || 0);
    }

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: "Updated Site Identity, Contact & Social Configuration",
      targetTitle: cfg.organisationName
    });
    const saveResult = await writeDatabase(db);
    revalidateAllPublicRoutes();
    return NextResponse.json({ ok: true, warning: saveResult.warning });
  }

  if (action === "upsert_team_member") {
    if (!perms.canManageSettingsAndExport) {
      return NextResponse.json({ error: "Only Executive Director or Website Administrator can manage team & leadership profiles." }, { status: 403 });
    }
    const id = String(body.id || "").trim();
    const name = String(body.name || "").trim();
    const roleTitle = String(body.roleTitle || "").trim();
    const bio = String(body.bio || "").trim();
    if (name.length < 2 || roleTitle.length < 2) {
      return NextResponse.json({ error: "Name and Role Title are required." }, { status: 400 });
    }

    const memberPayload: TeamMember = {
      id: id || `team-${Date.now()}`,
      name,
      roleTitle,
      group: (body.group || "Executive Leadership") as TeamMember["group"],
      credentials: String(body.credentials || "").trim() || undefined,
      countryCode: String(body.countryCode || "NG").trim().toUpperCase(),
      regionName: String(body.regionName || "Nigeria").trim(),
      bio: bio || "AfriHealth Watch leadership and operations.",
      focusAreas: String(body.focusAreas || "Public Health")
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean)
    };

    const existingIdx = db.team.findIndex((m) => m.id === memberPayload.id);
    if (existingIdx >= 0) {
      db.team[existingIdx] = { ...db.team[existingIdx], ...memberPayload };
    } else {
      db.team.push(memberPayload);
    }

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: existingIdx >= 0 ? "Updated Team Profile" : "Added Team Profile",
      targetTitle: `${name} (${roleTitle})`
    });
    const saveResult = await writeDatabase(db);
    revalidateAllPublicRoutes();
    return NextResponse.json({ ok: true, warning: saveResult.warning });
  }

  if (action === "delete_team_member") {
    if (!perms.canManageSettingsAndExport) {
      return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
    }
    const idx = db.team.findIndex((m) => m.id === String(body.id || ""));
    if (idx === -1) return NextResponse.json({ error: "Profile not found." }, { status: 404 });
    const [removed] = db.team.splice(idx, 1);
    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: "Removed Team Profile",
      targetTitle: removed.name
    });
    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "update_autonomy_settings") {
    if (!perms.canManageSettingsAndExport) {
      return NextResponse.json({ error: "Only Executive Director or Website Administrator can configure autonomous operations." }, { status: 403 });
    }
    db.autonomy.enabled = Boolean(body.enabled);
    db.autonomy.autoSurveillanceDrafts = Boolean(body.autoSurveillanceDrafts);
    db.autonomy.autoIndexNowPing = Boolean(body.autoIndexNowPing);
    db.autonomy.slaReviewHours = Math.max(6, Math.min(168, Number(body.slaReviewHours) || 48));

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: "Updated Autonomous Intelligence Settings",
      targetTitle: `Enabled=${db.autonomy.enabled}, SLA=${db.autonomy.slaReviewHours}h`
    });
    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "test_storage") {
    const probe = await testCloudStorageConnection();
    return NextResponse.json({
      ok: probe.ok,
      detail: probe.detail,
      warning: probe.ok ? undefined : probe.detail
    });
  }

  if (action === "ai_assist_article") {
    const article = db.articles.find((a) => a.id === String(body.articleId || ""));
    if (!article) return NextResponse.json({ error: "Article not found." }, { status: 404 });
    const suggestion = await analyzeArticleEditorialAndSeo(article);
    return NextResponse.json({ ok: true, suggestion });
  }

  if (action === "ai_assist_inbox") {
    if (!perms.canManageApplications) {
      return NextResponse.json({ error: "Not permitted to draft inbox replies." }, { status: 403 });
    }
    const kind = String(body.kind || "");
    const recordId = String(body.recordId || "");
    if (kind === "application") {
      const app = db.applications.find((a) => a.id === recordId);
      if (!app) return NextResponse.json({ error: "Application not found." }, { status: 404 });
      const draft = await triageAndDraftInboxReply({ kind: "application", record: app });
      return NextResponse.json({ ok: true, draft });
    }
    if (kind === "enquiry") {
      const enq = db.enquiries.find((e) => e.id === recordId);
      if (!enq) return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
      const draft = await triageAndDraftInboxReply({ kind: "enquiry", record: enq });
      return NextResponse.json({ ok: true, draft });
    }
    return NextResponse.json({ error: "Invalid inbox record kind." }, { status: 400 });
  }

  if (action === "run_autonomy_now") {
    if (!perms.canManageSettingsAndExport && !perms.canEditorReview) {
      return NextResponse.json({ error: "Insufficient permissions to trigger autonomous intelligence." }, { status: 403 });
    }
    const result = await runAutonomousIntelligenceCycle(db, { pollExternalFeeds: true });
    await writeDatabase(db);
    return NextResponse.json({ ok: true, summary: result.summary });
  }

  if (action === "ping_indexnow_all") {
    if (!perms.canManageSettingsAndExport && !perms.canEditorReview) {
      return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
    }
    const base = getCanonicalBase(db.siteConfig.domain);
    const urls = [
      base,
      `${base}/news`,
      `${base}/research`,
      `${base}/advocacy`,
      ...db.articles.filter((a) => a.workflowStage === "published").map((a) => `${base}/news/${a.slug}`),
      ...db.publications.filter((p) => p.workflowStage === "published").map((p) => `${base}/research/${p.slug}`)
    ];
    const ping = await pingIndexNow(urls, db.siteConfig);
    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: "Triggered Search Engine IndexNow Ping",
      targetTitle: ping.detail
    });
    await writeDatabase(db);
    return NextResponse.json({ ok: true, detail: ping.detail });
  }

  // Backward-compatible impact settings action
  if (action === "update_impact_settings") {
    if (!perms.canManageSettingsAndExport) {
      return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
    }
    db.siteConfig.showVerifiedImpactMetrics = Boolean(body.showVerifiedImpactMetrics);
    db.siteConfig.verifiedPartnershipsCount = Math.max(0, Number(body.verifiedPartnershipsCount) || 0);
    db.siteConfig.verifiedActiveVolunteersCount = Math.max(0, Number(body.verifiedActiveVolunteersCount) || 0);
    db.siteConfig.verifiedCommunityActivitiesCount = Math.max(0, Number(body.verifiedCommunityActivitiesCount) || 0);
    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown administrative action." }, { status: 400 });
}
