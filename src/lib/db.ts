import fs from "fs/promises";
import os from "os";
import path from "path";
import { INITIAL_DATABASE } from "./seed";
import {
  AdvocacyCampaign,
  Article,
  DatabaseSchema,
  ProgrammeProject,
  ResearchPublication
} from "./types";

const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL ? os.tmpdir() : path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "afrihealthwatch-db.json");

let memoryFallbackDb: DatabaseSchema | null = null;

export async function readDatabase(): Promise<DatabaseSchema> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf-8");
    return JSON.parse(raw) as DatabaseSchema;
  } catch {
    if (memoryFallbackDb) {
      return structuredClone(memoryFallbackDb);
    }
    const fresh = structuredClone(INITIAL_DATABASE);
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DB_FILE, JSON.stringify(fresh, null, 2), "utf-8");
    } catch {
      memoryFallbackDb = structuredClone(fresh);
    }
    return fresh;
  }
}

export async function writeDatabase(db: DatabaseSchema): Promise<void> {
  memoryFallbackDb = structuredClone(db);
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tempFile = `${DB_FILE}.tmp`;
    await fs.writeFile(tempFile, JSON.stringify(db, null, 2), "utf-8");
    await fs.rename(tempFile, DB_FILE);
  } catch {
    // Ephemeral / read-only serverless environment: retained in memoryFallbackDb
  }
}

export async function getPublishedArticles(): Promise<Article[]> {
  const db = await readDatabase();
  return db.articles
    .filter((a) => a.workflowStage === "published")
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getArticleBySlug(slug: string, includeUnpublished = false): Promise<Article | null> {
  const db = await readDatabase();
  const article = db.articles.find((a) => a.slug === slug);
  if (!article) return null;
  if (!includeUnpublished && article.workflowStage !== "published") return null;
  return article;
}

export async function getPublishedPublications(): Promise<ResearchPublication[]> {
  const db = await readDatabase();
  return db.publications
    .filter((p) => p.workflowStage === "published")
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getPublicationBySlug(
  slug: string,
  includeUnpublished = false
): Promise<ResearchPublication | null> {
  const db = await readDatabase();
  const pub = db.publications.find((p) => p.slug === slug);
  if (!pub) return null;
  if (!includeUnpublished && pub.workflowStage !== "published") return null;
  return pub;
}

export async function getPublishedCampaigns(): Promise<AdvocacyCampaign[]> {
  const db = await readDatabase();
  return db.campaigns.filter((c) => c.workflowStage === "published");
}

export async function getCampaignBySlug(slug: string): Promise<AdvocacyCampaign | null> {
  const db = await readDatabase();
  const camp = db.campaigns.find((c) => c.slug === slug && c.workflowStage === "published");
  return camp ?? null;
}

export interface VerifiedImpactIndicators {
  publishedArticlesCount: number;
  researchReportsCount: number;
  advocacyCampaignsCount: number;
  activeStatesReachedCount: number;
  activeVolunteersCount: number;
  partnershipsCount: number;
  communityActivitiesCount: number;
}

export async function getVerifiedImpactMetrics(): Promise<{
  enabled: boolean;
  metrics: VerifiedImpactIndicators;
}> {
  const db = await readDatabase();
  const publishedArticlesCount = db.articles.filter((a) => a.workflowStage === "published").length;
  const researchReportsCount = db.publications.filter((p) => p.workflowStage === "published").length;
  const advocacyCampaignsCount = db.campaigns.filter((c) => c.workflowStage === "published").length;
  const activeStatesReachedCount = db.chapters.filter((ch) => ch.status === "active").length;

  return {
    enabled: db.siteConfig.showVerifiedImpactMetrics,
    metrics: {
      publishedArticlesCount,
      researchReportsCount,
      advocacyCampaignsCount,
      activeStatesReachedCount,
      activeVolunteersCount: db.siteConfig.verifiedActiveVolunteersCount,
      partnershipsCount: db.siteConfig.verifiedPartnershipsCount,
      communityActivitiesCount: db.siteConfig.verifiedCommunityActivitiesCount
    }
  };
}

export interface UnifiedSearchResult {
  type: "Article" | "Research" | "Advocacy" | "Project";
  title: string;
  subtitle: string;
  href: string;
  badge: string;
  dateOrMeta: string;
}

export async function searchPlatform(query: string): Promise<UnifiedSearchResult[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const db = await readDatabase();
  const results: UnifiedSearchResult[] = [];

  for (const a of db.articles.filter((x) => x.workflowStage === "published")) {
    const hay = `${a.title} ${a.subtitle} ${a.excerpt} ${a.category} ${a.tags.join(" ")} ${a.authorName} ${a.locationDateline}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: "Article",
        title: a.title,
        subtitle: a.excerpt,
        href: `/news/${a.slug}`,
        badge: a.category,
        dateOrMeta: `${new Date(a.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · ${a.readingTimeMinutes} min read`
      });
    }
  }

  for (const p of db.publications.filter((x) => x.workflowStage === "published")) {
    const hay = `${p.title} ${p.subtitle} ${p.executiveSummary} ${p.reportCode} ${p.tags.join(" ")} ${p.regionsCovered.join(" ")}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: "Research",
        title: `${p.reportCode}: ${p.title}`,
        subtitle: p.executiveSummary,
        href: `/research/${p.slug}`,
        badge: p.type,
        dateOrMeta: `${p.publishedAt} · ${p.fileSizeLabel}`
      });
    }
  }

  for (const c of db.campaigns.filter((x) => x.workflowStage === "published")) {
    const hay = `${c.title} ${c.focusArea} ${c.summary} ${c.policyTarget} ${c.regions.join(" ")}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: "Advocacy",
        title: c.title,
        subtitle: c.summary,
        href: `/advocacy/${c.slug}`,
        badge: c.status,
        dateOrMeta: c.focusArea
      });
    }
  }

  for (const pr of db.projects as ProgrammeProject[]) {
    const hay = `${pr.title} ${pr.category} ${pr.summary} ${pr.regions.join(" ")} ${pr.verifiedOutcome}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: "Project",
        title: pr.title,
        subtitle: pr.summary,
        href: `/projects#${pr.slug}`,
        badge: `${pr.category} (${pr.status})`,
        dateOrMeta: pr.regions.join(", ")
      });
    }
  }

  return results;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
