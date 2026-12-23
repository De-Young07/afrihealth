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
const KV_KEY = "afrihealthwatch:db:v1";

function cleanEnv(val: string | undefined): string {
  return (val || "").trim().replace(/^["']|["']$/g, "");
}

function getKvConfig() {
  const url =
    cleanEnv(process.env.UPSTASH_REDIS_REST_URL) ||
    cleanEnv(process.env.KV_REST_API_URL) ||
    cleanEnv(process.env.REDIS_REST_API_URL);
  const token =
    cleanEnv(process.env.UPSTASH_REDIS_REST_TOKEN) ||
    cleanEnv(process.env.KV_REST_API_TOKEN) ||
    cleanEnv(process.env.REDIS_REST_API_TOKEN);
  return { url, token };
}

function getSupabaseConfig() {
  return {
    url: cleanEnv(process.env.SUPABASE_URL),
    serviceKey: cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY)
  };
}

let memoryFallbackDb: DatabaseSchema | null = null;

export interface StorageModeInfo {
  mode: "upstash_kv" | "supabase_rest" | "local_file" | "vercel_ephemeral";
  persistentOnVercel: boolean;
  label: string;
  guidance: string;
}

export function getStorageModeInfo(): StorageModeInfo {
  const kv = getKvConfig();
  if (kv.url && kv.token) {
    return {
      mode: "upstash_kv",
      persistentOnVercel: true,
      label: "Persistent Cloud Store (Upstash Redis / Vercel KV)",
      guidance: "All edits in /admin persist globally across Vercel deployments and serverless instances."
    };
  }
  const supa = getSupabaseConfig();
  if (supa.url && supa.serviceKey) {
    return {
      mode: "supabase_rest",
      persistentOnVercel: true,
      label: "Persistent Cloud Store (Supabase Postgres REST)",
      guidance: "All edits in /admin persist in your Supabase afrihealth_store table."
    };
  }
  if (IS_VERCEL) {
    return {
      mode: "vercel_ephemeral",
      persistentOnVercel: false,
      label: "Ephemeral Serverless Storage (/tmp — NOT PERSISTENT)",
      guidance:
        "Add UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN (or connect Upstash Redis in Vercel Storage and redeploy) so posted news persists across serverless instances."
    };
  }
  return {
    mode: "local_file",
    persistentOnVercel: false,
    label: "Local JSON Datastore (data/afrihealthwatch-db.json)",
    guidance: "Persisting locally to disk. Add Upstash Redis or Supabase env vars when deploying to Vercel."
  };
}

function hydrateDatabase(raw: Partial<DatabaseSchema>): DatabaseSchema {
  return {
    ...structuredClone(INITIAL_DATABASE),
    ...raw,
    siteConfig: {
      ...INITIAL_DATABASE.siteConfig,
      ...(raw.siteConfig || {})
    },
    autonomy: {
      ...INITIAL_DATABASE.autonomy,
      ...(raw.autonomy || {}),
      alerts: raw.autonomy?.alerts || []
    }
  };
}

async function readFromKv(): Promise<DatabaseSchema | null> {
  const { url, token } = getKvConfig();
  if (!url || !token) return null;
  try {
    const res = await fetch(url.replace(/\/$/, ""), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(["GET", KV_KEY]),
      cache: "no-store"
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    if (!data.result) return null;
    const parsed = typeof data.result === "string" ? JSON.parse(data.result) : data.result;
    return hydrateDatabase(parsed as Partial<DatabaseSchema>);
  } catch {
    return null;
  }
}

async function writeToKv(db: DatabaseSchema): Promise<{ ok: boolean; error?: string }> {
  const { url, token } = getKvConfig();
  if (!url || !token) return { ok: false, error: "Upstash KV env vars not configured" };
  try {
    const res = await fetch(url.replace(/\/$/, ""), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(["SET", KV_KEY, JSON.stringify(db)]),
      cache: "no-store"
    });
    const text = await res.text().catch(() => "");
    if (!res.ok) {
      return { ok: false, error: `Upstash HTTP ${res.status}: ${text.slice(0, 140)}` };
    }
    try {
      const parsed = JSON.parse(text) as { error?: string; result?: string };
      if (parsed.error) {
        return { ok: false, error: `Upstash Redis error: ${parsed.error}` };
      }
    } catch {
      // Non-JSON 200
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Upstash network error" };
  }
}

export async function testCloudStorageConnection(): Promise<{
  ok: boolean;
  detail: string;
}> {
  const kv = getKvConfig();
  if (kv.url && kv.token) {
    try {
      const probeKey = "afrihealthwatch:healthcheck";
      const probeVal = `ok-${Date.now()}`;
      const setRes = await fetch(kv.url.replace(/\/$/, ""), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${kv.token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(["SET", probeKey, probeVal]),
        cache: "no-store"
      });
      const setText = await setRes.text();
      if (!setRes.ok) {
        return { ok: false, detail: `Upstash SET failed (HTTP ${setRes.status}): ${setText.slice(0, 140)}` };
      }
      const setJson = JSON.parse(setText) as { error?: string; result?: string };
      if (setJson.error) {
        return { ok: false, detail: `Upstash SET rejected: ${setJson.error} (check that you used the Read-Write token, not READ_ONLY token)` };
      }

      const getRes = await fetch(kv.url.replace(/\/$/, ""), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${kv.token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(["GET", probeKey]),
        cache: "no-store"
      });
      const getJson = (await getRes.json()) as { result?: string; error?: string };
      if (getJson.result === probeVal) {
        return { ok: true, detail: "Upstash Redis Read + Write verified OK! Posts and edits will persist permanently." };
      }
      return { ok: false, detail: `Upstash GET mismatch: ${JSON.stringify(getJson)}` };
    } catch (err) {
      return { ok: false, detail: `Upstash connection error: ${err instanceof Error ? err.message : "unknown"}` };
    }
  }
  return { ok: false, detail: "No Upstash Redis REST env vars detected on this server." };
}

async function readFromSupabase(): Promise<DatabaseSchema | null> {
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) return null;
  try {
    const endpoint = `${url.replace(/\/$/, "")}/rest/v1/afrihealth_store?id=eq.main&select=payload`;
    const res = await fetch(endpoint, {
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`
      },
      cache: "no-store"
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{ payload?: Partial<DatabaseSchema> }>;
    if (!rows[0]?.payload) return null;
    return hydrateDatabase(rows[0].payload);
  } catch {
    return null;
  }
}

async function writeToSupabase(db: DatabaseSchema): Promise<{ ok: boolean; error?: string }> {
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) return { ok: false, error: "Supabase env vars not configured" };
  try {
    const endpoint = `${url.replace(/\/$/, "")}/rest/v1/afrihealth_store`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates"
      },
      body: JSON.stringify({
        id: "main",
        payload: db,
        updated_at: new Date().toISOString()
      }),
      cache: "no-store"
    });
    if (!res.ok) {
      return { ok: false, error: `Supabase HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Supabase network error" };
  }
}

export async function readDatabase(): Promise<DatabaseSchema> {
  // 1. Try cloud persistent adapters first
  const kvDb = await readFromKv();
  if (kvDb) return kvDb;

  const supaDb = await readFromSupabase();
  if (supaDb) return supaDb;

  // 2. Local / tmp disk fallback
  try {
    const raw = await fs.readFile(DB_FILE, "utf-8");
    return hydrateDatabase(JSON.parse(raw) as Partial<DatabaseSchema>);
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

export async function writeDatabase(db: DatabaseSchema): Promise<{ cloudSaved: boolean; warning?: string }> {
  memoryFallbackDb = structuredClone(db);
  let cloudSaved = false;
  let warning: string | undefined;

  const kv = getKvConfig();
  const supa = getSupabaseConfig();

  if (kv.url && kv.token) {
    const result = await writeToKv(db);
    cloudSaved = result.ok;
    if (!result.ok) {
      warning = `Cloud save failed (${result.error}). Check UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN in Vercel.`;
    }
  } else if (supa.url && supa.serviceKey) {
    const result = await writeToSupabase(db);
    cloudSaved = result.ok;
    if (!result.ok) {
      warning = `Cloud save failed (${result.error}). Check SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY in Vercel.`;
    }
  } else if (IS_VERCEL) {
    warning = "Saved to ephemeral /tmp only. Connect Upstash Redis in Vercel Storage and redeploy so posts persist across instances.";
  }

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tempFile = `${DB_FILE}.tmp`;
    await fs.writeFile(tempFile, JSON.stringify(db, null, 2), "utf-8");
    await fs.rename(tempFile, DB_FILE);
  } catch {
    // Read-only fallback retained in memoryFallbackDb
  }

  return { cloudSaved, warning };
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
