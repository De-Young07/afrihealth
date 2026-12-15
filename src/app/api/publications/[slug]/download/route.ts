import { NextResponse } from "next/server";
import { readDatabase, writeDatabase } from "@/lib/db";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const db = await readDatabase();
  const pub = db.publications.find((p) => p.slug === slug && p.workflowStage === "published");

  if (!pub) {
    return NextResponse.json({ error: "Publication not found." }, { status: 404 });
  }

  pub.downloads = (pub.downloads || 0) + 1;
  await writeDatabase(db);

  const lines = [
    "================================================================================",
    "AFRIHEALTH WATCH — RESEARCH & POLICY PUBLICATION BRIEF",
    "Domain: https://afrihealthwatch.com.ng  |  Tel: +234 817 996 9112",
    "Informing Africa. Advancing Health. Strengthening Advocacy.",
    "================================================================================",
    "",
    `REPORT CODE:         ${pub.reportCode}`,
    `DOCUMENT TYPE:       ${pub.type}`,
    `TITLE:               ${pub.title}`,
    `SUBTITLE:            ${pub.subtitle}`,
    `AUTHORS:             ${pub.authors.join(", ")}`,
    `PEER / CLINICAL REV: ${pub.medicalOrPeerReviewer}`,
    `PUBLISHED DATE:      ${pub.publishedAt}`,
    `GEOGRAPHIC SCOPE:    ${pub.countryScope} (${pub.regionsCovered.join(", ")})`,
    "",
    "--------------------------------------------------------------------------------",
    "1. EXECUTIVE SUMMARY",
    "--------------------------------------------------------------------------------",
    pub.executiveSummary,
    "",
    "--------------------------------------------------------------------------------",
    "2. METHODOLOGY & ETHICAL GOVERNANCE",
    "--------------------------------------------------------------------------------",
    pub.methodology,
    "",
    "--------------------------------------------------------------------------------",
    "3. KEY FINDINGS",
    "--------------------------------------------------------------------------------",
    ...pub.keyFindings.map((f, idx) => `  [${idx + 1}] ${f}`),
    "",
    "--------------------------------------------------------------------------------",
    "4. POLICY RECOMMENDATIONS",
    "--------------------------------------------------------------------------------",
    ...pub.policyRecommendations.map((r, idx) => `  (${idx + 1}) ${r}`),
    "",
    "--------------------------------------------------------------------------------",
    "SUGGESTED CITATION",
    "--------------------------------------------------------------------------------",
    pub.citationText,
    "",
    "MEDICAL & POLICY DISCLAIMER: Published for public health education, research, and",
    "policy advocacy. Clinical decisions must always be made in consultation with a",
    "qualified healthcare professional.",
    "================================================================================"
  ].join("\r\n");

  return new NextResponse(lines, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${pub.reportCode}-${pub.slug}.txt"`
    }
  });
}
