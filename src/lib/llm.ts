import { Article, ContactEnquiry, InvolvementApplication } from "./types";

const DEFAULT_GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

export interface LlmStatusInfo {
  configured: boolean;
  model: string;
  label: string;
}

export function getLlmStatusInfo(): LlmStatusInfo {
  const configured = Boolean(process.env.GEMINI_API_KEY?.trim());
  return {
    configured,
    model: DEFAULT_GEMINI_MODEL,
    label: configured
      ? `Gemini Co-Pilot Active (${DEFAULT_GEMINI_MODEL} · Guardrailed Draft-Only)`
      : "Rule-Based Intelligence Mode (Add GEMINI_API_KEY in Vercel to enable Gemini Co-Pilot)"
  };
}

interface GeminiCallResult<T> {
  ok: boolean;
  usedLlm: boolean;
  data?: T;
  fallbackReason?: string;
}

async function callGeminiJson<T>(
  systemInstruction: string,
  userPrompt: string
): Promise<GeminiCallResult<T>> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return {
      ok: false,
      usedLlm: false,
      fallbackReason: "GEMINI_API_KEY is not configured; using built-in rule-based engine."
    };
  }

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemInstruction }]
        },
        contents: [
          {
            role: "user",
            parts: [{ text: userPrompt }]
          }
        ],
        generationConfig: {
          temperature: 0.25,
          responseMimeType: "application/json"
        }
      }),
      signal: AbortSignal.timeout(10000)
    });

    if (res.status === 429) {
      return {
        ok: false,
        usedLlm: false,
        fallbackReason: "Gemini free-tier quota temporarily reached (HTTP 429); continuing in rule-based mode."
      };
    }
    if (res.status === 401 || res.status === 403) {
      return {
        ok: false,
        usedLlm: false,
        fallbackReason: "Gemini API key unauthorized or billing restricted; continuing in rule-based mode."
      };
    }
    if (!res.ok) {
      return {
        ok: false,
        usedLlm: false,
        fallbackReason: `Gemini API returned HTTP ${res.status}; continuing in rule-based mode.`
      };
    }

    const payload = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return {
        ok: false,
        usedLlm: false,
        fallbackReason: "Gemini returned an empty response; continuing in rule-based mode."
      };
    }

    const parsed = JSON.parse(rawText) as T;
    return { ok: true, usedLlm: true, data: parsed };
  } catch {
    return {
      ok: false,
      usedLlm: false,
      fallbackReason: "Gemini request timed out or network unavailable; continuing in rule-based mode."
    };
  }
}

export interface SurveillanceBriefEnrichment {
  refinedHeadline: string;
  subtitle: string;
  keyTakeaways: string[];
  verificationChecklist: string[];
  tags: string[];
}

export async function enrichSurveillanceDraftWithGemini(input: {
  sourceName: string;
  title: string;
  description: string;
  sourceUrl: string;
}): Promise<GeminiCallResult<SurveillanceBriefEnrichment>> {
  const systemInstruction = `You are a strictly guardrailed public health editorial assistant for AfriHealth Watch (afrihealthwatch.com.ng), an African health journalism and policy organisation.
HARD GUARDRAILS:
1. NEVER invent statistics, case numbers, clinic visits, quotes, or medical dosages not present in the source text.
2. Frame everything as a DRAFT requiring human editorial and clinical review before publication.
3. Return ONLY valid JSON matching this exact schema:
{
  "refinedHeadline": "string (45-85 chars, factual, clear)",
  "subtitle": "string (1 sentence summary of the alert and why it matters to Nigeria/Africa)",
  "keyTakeaways": ["string", "string", "string"],
  "verificationChecklist": ["string (specific fact or clinical detail an editor/clinician must verify)"],
  "tags": ["string", "string", "string"]
}`;

  const prompt = `Official Source: ${input.sourceName}
Source URL: ${input.sourceUrl}
Source Headline: ${input.title}
Source Summary: ${input.description}

Prepare a structured, factual editorial draft brief for our Nigerian/African newsroom editors to verify.`;

  return callGeminiJson<SurveillanceBriefEnrichment>(systemInstruction, prompt);
}

export interface ArticleCoPilotSuggestion {
  usedLlm: boolean;
  fallbackReason?: string;
  seoTitle: string;
  seoDescription: string;
  suggestedTags: string[];
  keyTakeaways: string[];
  whatsappDispatch: string;
  clinicalVerificationFlags: string[];
}

export async function analyzeArticleEditorialAndSeo(
  article: Article
): Promise<ArticleCoPilotSuggestion> {
  const systemInstruction = `You are a guardrailed Editorial & YMYL Health SEO Co-Pilot for AfriHealth Watch (afrihealthwatch.com.ng).
HARD GUARDRAILS:
1. NEVER fabricate statistics, names, or medical claims not already in the article.
2. Optimize strictly for Google News & YMYL/E-E-A-T health journalism clarity.
3. Return ONLY valid JSON matching this exact schema:
{
  "seoTitle": "string (45-70 chars, crisp search headline)",
  "seoDescription": "string (120-158 chars, compelling factual meta description)",
  "suggestedTags": ["string", "string", "string", "string"],
  "keyTakeaways": ["string", "string", "string"],
  "whatsappDispatch": "string (concise 3-4 line plain-text summary suitable for WhatsApp forwarding in Nigeria/Africa, ending with https://afrihealthwatch.com.ng/news/<slug>)",
  "clinicalVerificationFlags": ["string (medical, epidemiological, or policy claim in the draft that a human clinical reviewer should verify)"]
}`;

  const prompt = `Slug: ${article.slug}
Category: ${article.category}
Current Title: ${article.title}
Current Subtitle: ${article.subtitle}
Author: ${article.authorName}
Medical Reviewer: ${article.medicalReviewer || "None assigned yet"}
Body:
${article.bodyParagraphs.join("\n\n").slice(0, 4000)}`;

  const llmRes = await callGeminiJson<Omit<ArticleCoPilotSuggestion, "usedLlm" | "fallbackReason">>(
    systemInstruction,
    prompt
  );

  if (llmRes.ok && llmRes.data) {
    return {
      usedLlm: true,
      seoTitle: llmRes.data.seoTitle || article.title.slice(0, 68),
      seoDescription: llmRes.data.seoDescription || article.excerpt.slice(0, 155),
      suggestedTags:
        Array.isArray(llmRes.data.suggestedTags) && llmRes.data.suggestedTags.length > 0
          ? llmRes.data.suggestedTags
          : article.tags,
      keyTakeaways:
        Array.isArray(llmRes.data.keyTakeaways) && llmRes.data.keyTakeaways.length > 0
          ? llmRes.data.keyTakeaways
          : article.keyTakeaways,
      whatsappDispatch:
        llmRes.data.whatsappDispatch ||
        `${article.title}\n\n${article.excerpt}\n\nRead more: https://afrihealthwatch.com.ng/news/${article.slug}`,
      clinicalVerificationFlags:
        Array.isArray(llmRes.data.clinicalVerificationFlags) &&
        llmRes.data.clinicalVerificationFlags.length > 0
          ? llmRes.data.clinicalVerificationFlags
          : ["Confirm named clinical reviewer attribution before moving to Published Live."]
    };
  }

  // Deterministic zero-cost fallback when GEMINI_API_KEY is missing or quota-exhausted
  const cleanTitle = article.title.length > 68 ? `${article.title.slice(0, 65)}...` : article.title;
  const cleanDesc =
    article.excerpt.length > 156 ? `${article.excerpt.slice(0, 153)}...` : article.excerpt;

  return {
    usedLlm: false,
    fallbackReason: llmRes.fallbackReason,
    seoTitle: cleanTitle,
    seoDescription: cleanDesc,
    suggestedTags: article.tags.length >= 3 ? article.tags : [...article.tags, "Nigeria", "Public Health"],
    keyTakeaways: article.keyTakeaways,
    whatsappDispatch: `*${article.title}*\n\n${cleanDesc}\n\nRead on AfriHealth Watch: https://afrihealthwatch.com.ng/news/${article.slug}`,
    clinicalVerificationFlags: [
      article.medicalReviewer && !article.medicalReviewer.toLowerCase().includes("panel")
        ? `Verify final clinical sign-off with ${article.medicalReviewer}.`
        : "Assign a named, credentialed clinical reviewer if the story cites symptoms, treatments, or outbreak guidance.",
      "Confirm all primary source links, dates, and right-of-reply checks are logged."
    ]
  };
}

export interface InboxCoPilotDraft {
  usedLlm: boolean;
  fallbackReason?: string;
  oneLineSummary: string;
  recommendedAction: string;
  draftReply: string;
}

export async function triageAndDraftInboxReply(
  item:
    | { kind: "application"; record: InvolvementApplication }
    | { kind: "enquiry"; record: ContactEnquiry }
): Promise<InboxCoPilotDraft> {
  const systemInstruction = `You are a guardrailed administrative assistant for AfriHealth Watch (afrihealthwatch.com.ng, +234 817 996 9112).
HARD GUARDRAILS:
1. Draft a polite, concise, professional email reply for a human staff member to review and send.
2. NEVER promise funding, medical advice, or binding legal agreements.
3. Return ONLY valid JSON matching this schema:
{
  "oneLineSummary": "string (concise 1-sentence executive summary)",
  "recommendedAction": "string (clear next step for the assigned desk)",
  "draftReply": "string (polite email reply signed 'AfriHealth Watch Coordination Desk')"
}`;

  const prompt =
    item.kind === "application"
      ? `Type: ${item.record.track} Application (${item.record.referenceCode})
Applicant: ${item.record.fullName} (${item.record.organisation || "Individual"})
Location: ${item.record.regionName}, ${item.record.countryCode}
Summary: ${item.record.backgroundSummary}`
      : `Type: ${item.record.enquiryType} (${item.record.referenceCode})
Sender: ${item.record.fullName} (${item.record.organisation || "Individual"})
Subject: ${item.record.subject}
Message: ${item.record.message}`;

  const llmRes = await callGeminiJson<Omit<InboxCoPilotDraft, "usedLlm" | "fallbackReason">>(
    systemInstruction,
    prompt
  );

  if (llmRes.ok && llmRes.data) {
    return {
      usedLlm: true,
      oneLineSummary: llmRes.data.oneLineSummary,
      recommendedAction: llmRes.data.recommendedAction,
      draftReply: llmRes.data.draftReply
    };
  }

  // Deterministic zero-cost fallback
  const name = item.record.fullName;
  const ref = item.record.referenceCode;
  return {
    usedLlm: false,
    fallbackReason: llmRes.fallbackReason,
    oneLineSummary:
      item.kind === "application"
        ? `${name} applied under ${item.record.track} from ${item.record.regionName}.`
        : `${name} sent a ${item.record.enquiryType}: "${item.record.subject}".`,
    recommendedAction: `Route to ${item.record.recommendedDesk || "Coordination Desk"} and respond within 48 hours.`,
    draftReply: `Dear ${name},\n\nThank you for reaching out to AfriHealth Watch (Reference: ${ref}). We have received your submission and routed it to our ${
      item.record.recommendedDesk || "Coordination Desk"
    } for review. A member of our team will follow up with you shortly.\n\nWarm regards,\nAfriHealth Watch Coordination Desk\nhttps://afrihealthwatch.com.ng | +234 817 996 9112`
  };
}
