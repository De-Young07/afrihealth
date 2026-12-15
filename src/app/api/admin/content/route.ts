import { NextResponse } from "next/server";
import {
  canTransitionWorkflow,
  getCurrentStaffSession,
  ROLE_METADATA
} from "@/lib/auth";
import { readDatabase, slugify, writeDatabase } from "@/lib/db";
import {
  ArticleCategory,
  PublicationType,
  WorkflowStage
} from "@/lib/types";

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
    const locationDateline = String(body.locationDateline || "ABUJA").trim().toUpperCase();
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

    const paragraphs = bodyText
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    const keyTakeaways = takeawaysRaw
      ? takeawaysRaw
          .split(/\n+/)
          .map((t) => t.trim())
          .filter(Boolean)
      : [subtitle || paragraphs[0].slice(0, 140)];

    // Enforce D4: Non-approvers can only create into 'draft' or 'submitted', never directly 'published'
    const initialStage: WorkflowStage = submitImmediately ? "submitted" : "draft";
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
      authorName: session.name,
      authorRole: perms.label,
      requiresMedicalDisclaimer,
      readingTimeMinutes,
      publishedAt: now,
      workflowStage: initialStage,
      keyTakeaways,
      bodyParagraphs: paragraphs,
      corrections: [],
      views: 0
    });

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: `Created Article (${initialStage === "submitted" ? "Submitted for Editorial Review" : "Saved Draft"})`,
      targetTitle: title
    });

    await writeDatabase(db);
    return NextResponse.json({ ok: true, slug });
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
    if (!article) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }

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

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: `Moved Article to '${nextStage}'${medicalReviewer ? ` (Clinical Reviewer: ${medicalReviewer})` : ""}`,
      targetTitle: article.title
    });

    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "add_correction") {
    if (!perms.canEditorReview && !perms.canApproveAndPublish) {
      return NextResponse.json(
        { error: "Only Editors, Website Admins, or the Executive Director may issue official correction notices." },
        { status: 403 }
      );
    }
    const articleId = String(body.articleId || "");
    const corrType = (body.corrType || "correction") as "correction" | "clarification" | "update";
    const note = String(body.note || "").trim();

    if (note.length < 10) {
      return NextResponse.json({ error: "Correction note must be at least 10 characters." }, { status: 400 });
    }

    const article = db.articles.find((a) => a.id === articleId);
    if (!article) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }

    article.corrections.unshift({
      id: `corr-${Date.now()}`,
      date: now.slice(0, 10),
      type: corrType,
      note
    });
    article.updatedAt = now;

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: `Issued Public ${corrType.toUpperCase()} Notice`,
      targetTitle: article.title
    });

    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "create_publication") {
    if (!perms.canCreateResearch && !perms.canApproveAndPublish) {
      return NextResponse.json(
        { error: "Your role does not have permission to submit research publications." },
        { status: 403 }
      );
    }
    const title = String(body.title || "").trim();
    const subtitle = String(body.subtitle || "").trim();
    const type = (body.type || "Policy Brief") as PublicationType;
    const executiveSummary = String(body.executiveSummary || "").trim();
    const methodology = String(body.methodology || "").trim();
    const findingsRaw = String(body.keyFindings || "").trim();
    const recsRaw = String(body.policyRecommendations || "").trim();

    if (title.length < 8 || executiveSummary.length < 30) {
      return NextResponse.json(
        { error: "Please provide a publication title and executive summary." },
        { status: 400 }
      );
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
      subtitle: subtitle || executiveSummary.slice(0, 140),
      type,
      authors: [session.name],
      medicalOrPeerReviewer: String(body.medicalOrPeerReviewer || "Pending Clinical / Peer Review"),
      publishedAt: now.slice(0, 10),
      countryScope: String(body.countryScope || "Nigeria"),
      regionsCovered: String(body.regionsCovered || "FCT Abuja, Lagos State")
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean),
      tags: ["Public Health Policy", "AfriHealth Watch Research"],
      workflowStage: nextStage,
      executiveSummary,
      methodology: methodology || "Documentary policy review and stakeholder consultation under AfriHealth Watch research standards.",
      keyFindings: findingsRaw
        ? findingsRaw.split(/\n+/).map((x) => x.trim()).filter(Boolean)
        : [executiveSummary],
      policyRecommendations: recsRaw
        ? recsRaw.split(/\n+/).map((x) => x.trim()).filter(Boolean)
        : ["Publish quarterly sub-national implementation updates."],
      fileSizeLabel: "120 KB Low-Bandwidth Brief",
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

    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "transition_publication_stage") {
    const publicationId = String(body.publicationId || "");
    const nextStage = body.nextStage as WorkflowStage;
    if (!canTransitionWorkflow(session.role, nextStage)) {
      return NextResponse.json({ error: "Insufficient permissions for this stage transition." }, { status: 403 });
    }
    const pub = db.publications.find((p) => p.id === publicationId);
    if (!pub) return NextResponse.json({ error: "Publication not found." }, { status: 404 });
    pub.workflowStage = nextStage;
    if (body.medicalOrPeerReviewer) {
      pub.medicalOrPeerReviewer = String(body.medicalOrPeerReviewer).trim();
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
      action: `Updated Application ${app.referenceCode} status to '${app.status}'`,
      targetTitle: `${app.fullName} (${app.track})`
    });
    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "update_impact_settings") {
    if (!perms.canManageSettingsAndExport) {
      return NextResponse.json(
        { error: "Only the Executive Director or Website Administrator may update verified impact baseline settings." },
        { status: 403 }
      );
    }
    db.siteConfig.showVerifiedImpactMetrics = Boolean(body.showVerifiedImpactMetrics);
    db.siteConfig.verifiedPartnershipsCount = Math.max(0, Number(body.verifiedPartnershipsCount) || 0);
    db.siteConfig.verifiedActiveVolunteersCount = Math.max(0, Number(body.verifiedActiveVolunteersCount) || 0);
    db.siteConfig.verifiedCommunityActivitiesCount = Math.max(0, Number(body.verifiedCommunityActivitiesCount) || 0);

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: now,
      actorName: session.name,
      actorRole: session.role,
      action: `Updated Verified Impact Metrics Configuration (Display=${db.siteConfig.showVerifiedImpactMetrics})`,
      targetTitle: "Homepage Verified Indicators"
    });
    await writeDatabase(db);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown administrative action." }, { status: 400 });
}
