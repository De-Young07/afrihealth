import {
  ApplicationTrack,
  AutonomousAlert,
  ContactEnquiry,
  DatabaseSchema,
  SiteConfiguration
} from "./types";
import { slugify } from "./db";
import { enrichSurveillanceDraftWithGemini } from "./llm";
import { evaluateArticleSeo, getCanonicalBase } from "./seo";

const PUBLIC_HEALTH_FEEDS = [
  {
    name: "ReliefWeb Nigeria Health",
    url: "https://reliefweb.int/updates/rss.xml?advanced-search=(C175)_(T4595)"
  },
  {
    name: "WHO Disease Outbreak News",
    url: "https://www.who.int/rss-feeds/news-english.xml"
  }
];

const AFRICA_HEALTH_KEYWORDS = [
  "nigeria",
  "africa",
  "west africa",
  "lassa",
  "cholera",
  "malaria",
  "mpox",
  "polio",
  "diphtheria",
  "meningitis",
  "maternal",
  "vaccine",
  "immunisation",
  "immunization",
  "primary health",
  "antimicrobial",
  "outbreak",
  "who"
];

export function triageApplication(input: {
  track: ApplicationTrack;
  organisation?: string;
  backgroundSummary: string;
}): { priority: "High" | "Normal"; recommendedDesk: string } {
  const hay = `${input.organisation || ""} ${input.backgroundSummary}`.toLowerCase();
  if (input.track === "Institutional Partnership & Support") {
    return { priority: "High", recommendedDesk: "Office of the Executive Director" };
  }
  if (input.track === "Health Reporter / Writer") {
    const isExperienced = hay.includes("journalist") || hay.includes("mph") || hay.includes("doctor") || hay.includes("mbbs");
    return {
      priority: isExperienced ? "High" : "Normal",
      recommendedDesk: "Editorial Review Desk"
    };
  }
  if (input.track === "State Chapter Participation") {
    return { priority: "Normal", recommendedDesk: "State Coordination Desk" };
  }
  return { priority: "Normal", recommendedDesk: "Communications & Advocacy Desk" };
}

export function triageEnquiry(input: {
  enquiryType: ContactEnquiry["enquiryType"];
  subject: string;
  message: string;
}): { priority: "High" | "Normal"; recommendedDesk: string } {
  if (input.enquiryType === "Editorial Correction Request") {
    return { priority: "High", recommendedDesk: "Editorial Review Desk (24h Correction SLA)" };
  }
  if (input.enquiryType === "Partnership & Institutional Support") {
    return { priority: "High", recommendedDesk: "Office of the Executive Director" };
  }
  if (input.enquiryType === "Media & Press Enquiry") {
    return { priority: "High", recommendedDesk: "Communications & Advocacy Desk" };
  }
  if (input.enquiryType === "Research Collaboration") {
    return { priority: "Normal", recommendedDesk: "Research & Policy Desk" };
  }
  return { priority: "Normal", recommendedDesk: "General Coordination Desk" };
}

export async function pingIndexNow(
  urls: string[],
  siteConfig: SiteConfiguration
): Promise<{ sent: boolean; detail: string }> {
  const indexNowKey = process.env.INDEXNOW_KEY || "";
  if (!indexNowKey) {
    return {
      sent: false,
      detail: "IndexNow skipped (set INDEXNOW_KEY env var on Vercel to enable instant search engine pings)."
    };
  }
  if (urls.length === 0) {
    return { sent: false, detail: "No URLs provided for IndexNow ping." };
  }

  try {
    const base = getCanonicalBase(siteConfig.domain);
    const host = new URL(base).host;
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key: indexNowKey,
        keyLocation: `${base}/${indexNowKey}.txt`,
        urlList: urls
      }),
      signal: AbortSignal.timeout(5000)
    });
    if (res.ok || res.status === 202) {
      return { sent: true, detail: `IndexNow accepted ${urls.length} URL(s) for rapid indexing.` };
    }
    return { sent: false, detail: `IndexNow responded with HTTP ${res.status}.` };
  } catch {
    return { sent: false, detail: "IndexNow network ping timed out (non-blocking)." };
  }
}

interface ParsedFeedItem {
  title: string;
  link: string;
  description: string;
  pubDate?: string;
}

function stripXmlTags(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function parseRssItems(xml: string): ParsedFeedItem[] {
  const items: ParsedFeedItem[] = [];
  const matches = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  for (const raw of matches.slice(0, 12)) {
    const titleMatch = raw.match(/<title>([\s\S]*?)<\/title>/i);
    const linkMatch = raw.match(/<link>([\s\S]*?)<\/link>/i);
    const descMatch = raw.match(/<description>([\s\S]*?)<\/description>/i);
    const dateMatch = raw.match(/<pubDate>([\s\S]*?)<\/pubDate>/i);

    const title = stripXmlTags(titleMatch?.[1] || "");
    const link = stripXmlTags(linkMatch?.[1] || "");
    const description = stripXmlTags(descMatch?.[1] || "");
    if (title.length >= 12 && link.startsWith("http")) {
      items.push({
        title,
        link,
        description,
        pubDate: dateMatch?.[1]?.trim()
      });
    }
  }
  return items;
}

export async function runAutonomousIntelligenceCycle(
  db: DatabaseSchema,
  options: { pollExternalFeeds?: boolean } = { pollExternalFeeds: true }
): Promise<{
  draftsCreated: number;
  seoAlertsCount: number;
  slaAlertsCount: number;
  highPriorityInboxCount: number;
  summary: string;
}> {
  const now = new Date();
  const nowIso = now.toISOString();
  const newAlerts: AutonomousAlert[] = [];
  let draftsCreated = 0;

  // 1. Guardrailed Surveillance Radar (Draft-Only — NEVER auto-publishes)
  if (db.autonomy.enabled && db.autonomy.autoSurveillanceDrafts && options.pollExternalFeeds) {
    for (const feed of PUBLIC_HEALTH_FEEDS) {
      if (draftsCreated >= 2) break;
      try {
        const res = await fetch(feed.url, {
          headers: { "User-Agent": "AfriHealthWatch-SurveillanceBot/1.0 (+https://afrihealthwatch.com.ng)" },
          signal: AbortSignal.timeout(5500)
        });
        if (!res.ok) continue;
        const xml = await res.text();
        const items = parseRssItems(xml);

        for (const item of items) {
          if (draftsCreated >= 2) break;
          const hay = `${item.title} ${item.description}`.toLowerCase();
          const relevant = AFRICA_HEALTH_KEYWORDS.some((kw) => hay.includes(kw));
          if (!relevant) continue;

          const alreadyExists = db.articles.some(
            (a) => a.sourceUrl === item.link || a.title.toLowerCase() === item.title.toLowerCase()
          );
          if (alreadyExists) continue;

          const slug = `${slugify(item.title)}-${Date.now().toString().slice(-4)}`;
          const cleanDesc =
            item.description.slice(0, 260) ||
            `Official public health update detected via ${feed.name}. Verify primary source before editorial publication.`;

          // Attempt guardrailed Gemini enrichment; falls back cleanly to raw brief if key missing or quota reached
          const enriched = await enrichSurveillanceDraftWithGemini({
            sourceName: feed.name,
            title: item.title,
            description: cleanDesc,
            sourceUrl: item.link
          });

          const finalTitle = enriched.ok && enriched.data?.refinedHeadline
            ? enriched.data.refinedHeadline
            : item.title;
          const finalSubtitle = enriched.ok && enriched.data?.subtitle
            ? `${enriched.data.subtitle} (AI-Assisted Draft — Human & Clinical Review Required)`
            : `Surveillance Radar Brief from ${feed.name} — awaiting Editor & Clinical verification.`;
          const finalTakeaways = enriched.ok && enriched.data?.keyTakeaways?.length
            ? enriched.data.keyTakeaways
            : [
                `Automatically captured from official feed: ${feed.name}.`,
                "Requires editorial verification, local Nigerian/African context, and clinical review before publishing."
              ];
          const verificationLines = enriched.ok && enriched.data?.verificationChecklist?.length
            ? `Clinical & Editorial Verification Checklist: ${enriched.data.verificationChecklist.join(" | ")}`
            : "Editors should verify all figures, add frontline context, assign a named reporter and clinical reviewer, and transition through the 5-stage approval gate prior to publication.";

          db.articles.unshift({
            id: `art-auto-${Date.now()}-${draftsCreated}`,
            slug,
            title: finalTitle,
            subtitle: finalSubtitle,
            excerpt: cleanDesc,
            sourceUrl: item.link,
            autoGeneratedDraft: true,
            category: "Breaking Health News",
            tags:
              enriched.ok && enriched.data?.tags?.length
                ? enriched.data.tags
                : ["Public Health Alert", "Surveillance", "Africa"],
            featured: false,
            isBreaking: true,
            countryCode: "NG",
            locationDateline: "SURVEILLANCE RADAR",
            authorName: enriched.usedLlm
              ? "Gemini Surveillance Co-Pilot (Draft)"
              : "Autonomous Surveillance Desk (Draft)",
            authorRole: "Requires Human Editor & Clinical Attribution",
            requiresMedicalDisclaimer: true,
            readingTimeMinutes: 3,
            publishedAt: nowIso,
            workflowStage: "submitted", // Strictly Stage 2: Submitted for Human Review
            keyTakeaways: finalTakeaways,
            bodyParagraphs: [
              cleanDesc,
              `Primary source reference: ${item.link}.`,
              verificationLines
            ],
            corrections: [],
            views: 0
          });

          draftsCreated += 1;
          newAlerts.push({
            id: `al-surv-${Date.now()}-${draftsCreated}`,
            timestamp: nowIso,
            severity: "info",
            category: "surveillance",
            title: `New Surveillance Draft Queued: ${item.title.slice(0, 72)}`,
            detail: `Captured from ${feed.name}. Placed in Stage 2 (Submitted) for human editorial review.`,
            resolved: false
          });
        }
      } catch {
        // Non-blocking network timeout when offline or feed unreachable
      }
    }
  }

  // 2. Editorial Review SLA Watchdog
  let slaAlertsCount = 0;
  const slaMs = (db.autonomy.slaReviewHours || 48) * 60 * 60 * 1000;
  for (const art of db.articles) {
    if (
      art.workflowStage === "submitted" ||
      art.workflowStage === "editor_review" ||
      art.workflowStage === "medical_review"
    ) {
      const ageMs = now.getTime() - new Date(art.updatedAt || art.publishedAt).getTime();
      if (ageMs > slaMs) {
        slaAlertsCount += 1;
        newAlerts.push({
          id: `al-sla-${art.id}`,
          timestamp: nowIso,
          severity: "warning",
          category: "sla",
          title: `Review SLA Exceeded (${db.autonomy.slaReviewHours}h): ${art.title.slice(0, 64)}`,
          detail: `Currently waiting in '${art.workflowStage}'. Assign an editor or clinical reviewer.`,
          resolved: false
        });
      }
    }
  }

  // 3. Autonomous YMYL / E-E-A-T SEO Audit Sweep
  let seoAlertsCount = 0;
  for (const art of db.articles.filter((a) => a.workflowStage === "published")) {
    const audit = evaluateArticleSeo(art);
    if (audit.score < 75) {
      seoAlertsCount += 1;
      newAlerts.push({
        id: `al-seo-${art.id}`,
        timestamp: nowIso,
        severity: "warning",
        category: "seo",
        title: `SEO & E-E-A-T Score ${audit.score}/100: ${art.title.slice(0, 58)}`,
        detail: audit.issues[0] || "Add named author, clinical reviewer, and optimized meta description.",
        resolved: false
      });
    }
  }

  // 4. High-Priority Intake Triage Watchdog
  const unreadHighEnquiries = db.enquiries.filter(
    (e) => e.status === "Unread" && e.priority === "High"
  ).length;
  const newHighApps = db.applications.filter(
    (a) => a.status === "New" && a.priority === "High"
  ).length;
  const highPriorityInboxCount = unreadHighEnquiries + newHighApps;

  if (highPriorityInboxCount > 0) {
    newAlerts.push({
      id: `al-intake-${nowIso.slice(0, 10)}`,
      timestamp: nowIso,
      severity: "high",
      category: "intake",
      title: `${highPriorityInboxCount} High-Priority Partnership, Press, or Correction Item(s) Pending`,
      detail: `${newHighApps} high-priority application(s) and ${unreadHighEnquiries} urgent enquiry/enquiries require attention in the Inbox tab.`,
      resolved: false
    });
  }

  const summary = `Cycle complete: ${draftsCreated} surveillance draft(s) queued, ${seoAlertsCount} SEO optimization alert(s), ${slaAlertsCount} SLA alert(s), ${highPriorityInboxCount} high-priority inbox item(s).`;

  db.autonomy.lastRunAt = nowIso;
  db.autonomy.lastRunSummary = summary;
  db.autonomy.alerts = newAlerts.slice(0, 20);

  db.auditLog.unshift({
    id: `aud-auto-${Date.now()}`,
    timestamp: nowIso,
    actorName: "Autonomous Intelligence Engine",
    actorRole: "autonomous_engine",
    action: "Executed Guardrailed Surveillance, SEO Audit & SLA Cycle",
    targetTitle: summary
  });

  return {
    draftsCreated,
    seoAlertsCount,
    slaAlertsCount,
    highPriorityInboxCount,
    summary
  };
}
