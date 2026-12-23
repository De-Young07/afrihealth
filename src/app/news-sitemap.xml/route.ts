import { NextResponse } from "next/server";
import { getPublishedArticles, readDatabase } from "@/lib/db";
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
  const [articles, db] = await Promise.all([getPublishedArticles(), readDatabase()]);
  const base = getCanonicalBase(db.siteConfig.domain);
  const pubName = escapeXml(db.siteConfig.organisationName);

  const urls = articles
    .map((a) => {
      const loc = `${base}/news/${a.slug}`;
      const pubDate = new Date(a.publishedAt).toISOString();
      const keywords = escapeXml(a.tags.join(", "));
      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>${pubName}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${pubDate}</news:publication_date>
      <news:title>${escapeXml(a.seoTitle || a.title)}</news:title>
      <news:keywords>${keywords}</news:keywords>
    </news:news>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600"
    }
  });
}
