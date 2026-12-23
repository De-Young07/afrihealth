import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/admin", "/api/cron"]
      }
    ],
    sitemap: [
      "https://afrihealthwatch.com.ng/sitemap.xml",
      "https://afrihealthwatch.com.ng/news-sitemap.xml"
    ]
  };
}
