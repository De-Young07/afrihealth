import { NextResponse } from "next/server";
import { getPublishedArticles, getPublishedPublications, readDatabase } from "@/lib/db";
import { getCanonicalBase } from "@/lib/seo";

export const dynamic = "force-dynamic";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const [articles, publications, db] = await Promise.all([
    getPublishedArticles(),
    getPublishedPublications(),
    readDatabase()
  ]);

  const base = getCanonicalBase(db.siteConfig.domain);

  const items = [
    ...articles.map((a) => ({
      title: a.seoTitle || a.title,
      link: `${base}/news/${a.slug}`,
      description: a.seoDescription || a.excerpt,
      category: a.category,
      author: a.authorName,
      pubDate: new Date(a.publishedAt).toUTCString(),
      sortTs: new Date(a.publishedAt).getTime()
    })),
    ...publications.map((p) => ({
      title: `[${p.reportCode}] ${p.title}`,
      link: `${base}/research/${p.slug}`,
      description: p.executiveSummary,
      category: p.type,
      author: p.authors.join(", "),
      pubDate: new Date(p.publishedAt).toUTCString(),
      sortTs: new Date(p.publishedAt).getTime()
    }))
  ].sort((a, b) => b.sortTs - a.sortTs);

  const itemsXml = items
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <category>${escapeXml(item.category)}</category>
      <author>${escapeXml(db.siteConfig.editorialEmail)} (${escapeXml(item.author)})</author>
      <pubDate>${item.pubDate}</pubDate>
    </item>`
    )
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(db.siteConfig.organisationName)} — African Health Journalism &amp; Policy</title>
    <link>${escapeXml(base)}</link>
    <atom:link href="${escapeXml(base)}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml(db.siteConfig.tagline)} ${escapeXml(db.siteConfig.missionSummary)}</description>
    <language>en-ng</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600"
    }
  });
}
