import { Article, ResearchPublication, SiteConfiguration } from "./types";

export interface SeoAuditResult {
  score: number;
  grade: "Strong" | "Needs Attention" | "Critical";
  issues: string[];
  passedChecks: string[];
}

export function getCanonicalBase(domain?: string): string {
  const clean = (domain || "https://afrihealthwatch.com.ng").trim().replace(/\/+$/, "");
  return clean.startsWith("http") ? clean : `https://${clean}`;
}

export function buildDynamicOgUrl(
  params: { title: string; category: string; dateline?: string },
  domain?: string
): string {
  const base = getCanonicalBase(domain);
  const qs = new URLSearchParams({
    title: params.title.slice(0, 120),
    category: params.category.slice(0, 48)
  });
  if (params.dateline) qs.set("dateline", params.dateline.slice(0, 40));
  return `${base}/api/og?${qs.toString()}`;
}

export function buildOrganizationJsonLd(siteConfig: SiteConfiguration) {
  const base = getCanonicalBase(siteConfig.domain);
  const sameAs = [
    siteConfig.twitterUrl,
    siteConfig.instagramUrl,
    siteConfig.facebookUrl,
    siteConfig.linkedinUrl
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": ["NewsMediaOrganization", "NGO"],
    name: siteConfig.organisationName,
    url: base,
    logo: {
      "@type": "ImageObject",
      url: `${base}/brand/logo-icon.png`,
      width: 512,
      height: 512
    },
    slogan: siteConfig.tagline,
    description: siteConfig.missionSummary,
    telephone: siteConfig.officialPhone,
    email: siteConfig.generalEmail,
    publishingPrinciples: `${base}/editorial-policy`,
    correctionsPolicy: `${base}/editorial-policy`,
    privacyPolicy: `${base}/privacy-policy`,
    areaServed: ["Nigeria", "Africa"],
    sameAs,
    knowsAbout: [
      "African Public Health",
      "Health Journalism",
      "Primary Healthcare Accountability",
      "Health Policy Research",
      "Epidemic Preparedness"
    ]
  };
}

export function buildNewsArticleJsonLd(article: Article, siteConfig: SiteConfiguration) {
  const base = getCanonicalBase(siteConfig.domain);
  const articleUrl = `${base}/news/${article.slug}`;
  const ogImage = buildDynamicOgUrl(
    {
      title: article.seoTitle || article.title,
      category: article.category,
      dateline: article.locationDateline
    },
    base
  );
  const wordCount = article.bodyParagraphs.join(" ").split(/\s+/).filter(Boolean).length;

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl
    },
    headline: (article.seoTitle || article.title).slice(0, 110),
    description: article.seoDescription || article.excerpt,
    image: [
      ...(article.coverImageUrl?.startsWith("http") ? [article.coverImageUrl] : []),
      ogImage,
      `${base}/brand/og-image.png`
    ],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    articleSection: article.category,
    keywords: article.tags.join(", "),
    wordCount,
    inLanguage: "en-NG",
    isAccessibleForFree: true,
    author: {
      "@type": article.authorName.toLowerCase().includes("desk") ? "Organization" : "Person",
      name: article.authorName,
      jobTitle: article.authorRole
    },
    ...(article.medicalReviewer
      ? {
          reviewedBy: {
            "@type": article.medicalReviewer.toLowerCase().includes("panel") ? "Organization" : "Person",
            name: article.medicalReviewer
          }
        }
      : {}),
    publisher: {
      "@type": "NewsMediaOrganization",
      name: siteConfig.organisationName,
      url: base,
      logo: {
        "@type": "ImageObject",
        url: `${base}/brand/logo-icon.png`,
        width: 512,
        height: 512
      }
    }
  };
}

export function buildScholarlyArticleJsonLd(
  pub: ResearchPublication,
  siteConfig: SiteConfiguration
) {
  const base = getCanonicalBase(siteConfig.domain);
  const url = `${base}/research/${pub.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    identifier: pub.reportCode,
    headline: pub.title,
    alternativeHeadline: pub.subtitle,
    abstract: pub.executiveSummary,
    datePublished: pub.publishedAt,
    inLanguage: "en-NG",
    isAccessibleForFree: true,
    keywords: pub.tags.join(", "),
    author: pub.authors.map((name) => ({
      "@type": name.toLowerCase().includes("desk") ? "Organization" : "Person",
      name
    })),
    reviewedBy: {
      "@type": pub.medicalOrPeerReviewer.toLowerCase().includes("panel") ? "Organization" : "Person",
      name: pub.medicalOrPeerReviewer
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.organisationName,
      url: base
    }
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
  domain?: string
) {
  const base = getCanonicalBase(domain);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${base}${item.path}`
    }))
  };
}

export function evaluateArticleSeo(article: Article): SeoAuditResult {
  let score = 0;
  const issues: string[] = [];
  const passedChecks: string[] = [];

  const titleLen = (article.seoTitle || article.title).trim().length;
  if (titleLen >= 35 && titleLen <= 95) {
    score += 20;
    passedChecks.push("Headline length optimized for Google News & search snippets");
  } else {
    issues.push(`Headline length is ${titleLen} chars (aim for 40–90 chars for clean SERP display)`);
    score += 10;
  }

  const descLen = (article.seoDescription || article.excerpt || "").trim().length;
  if (descLen >= 100 && descLen <= 170) {
    score += 20;
    passedChecks.push("Meta description length in optimal 100–170 char range");
  } else if (descLen >= 60) {
    score += 12;
    issues.push(`Meta description is ${descLen} chars (target 110–160 chars for highest CTR)`);
  } else {
    issues.push("Meta description / excerpt is too short (<60 chars)");
  }

  if (article.authorName && !article.authorName.toLowerCase().includes("desk")) {
    score += 20;
    passedChecks.push("Named human author attribution strengthens Google E-E-A-T");
  } else {
    score += 8;
    issues.push("Uses generic desk byline; assigning a named author boosts Google YMYL health rankings");
  }

  if (article.medicalReviewer && !article.medicalReviewer.toLowerCase().includes("panel")) {
    score += 20;
    passedChecks.push("Named clinical / medical reviewer attributed for YMYL health trust");
  } else if (article.requiresMedicalDisclaimer) {
    score += 8;
    issues.push("Health topic lacks a named clinical reviewer (strong E-E-A-T ranking factor)");
  } else {
    score += 16;
    passedChecks.push("Non-clinical policy article; editorial review recorded");
  }

  if (article.tags.length >= 3 && article.keyTakeaways.length >= 2) {
    score += 20;
    passedChecks.push("Structured tags and Key Takeaways ready for rich snippets");
  } else {
    score += 10;
    issues.push("Add at least 3 topic tags and 2+ Key Takeaways for featured snippet eligibility");
  }

  const grade = score >= 80 ? "Strong" : score >= 60 ? "Needs Attention" : "Critical";
  return { score: Math.min(100, score), grade, issues, passedChecks };
}
