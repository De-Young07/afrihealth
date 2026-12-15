import { MetadataRoute } from "next";
import { getPublishedArticles, getPublishedCampaigns, getPublishedPublications } from "@/lib/db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://afrihealthwatch.com.ng";
  const [articles, publications, campaigns] = await Promise.all([
    getPublishedArticles(),
    getPublishedPublications(),
    getPublishedCampaigns()
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/news",
    "/research",
    "/advocacy",
    "/projects",
    "/team",
    "/get-involved",
    "/contact",
    "/search",
    "/editorial-policy",
    "/privacy-policy",
    "/terms"
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8
  }));

  const articleRoutes = articles.map((a) => ({
    url: `${base}/news/${a.slug}`,
    lastModified: new Date(a.updatedAt || a.publishedAt),
    changeFrequency: "weekly" as const,
    priority: 0.9
  }));

  const pubRoutes = publications.map((p) => ({
    url: `${base}/research/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.85
  }));

  const campRoutes = campaigns.map((c) => ({
    url: `${base}/advocacy/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8
  }));

  return [...staticRoutes, ...articleRoutes, ...pubRoutes, ...campRoutes];
}
