import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { readDatabase } from "@/lib/db";
import { buildOrganizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL("https://afrihealthwatch.com.ng"),
  title: {
    default: "AfriHealth Watch | African Health Journalism, Research & Policy Advocacy",
    template: "%s | AfriHealth Watch"
  },
  description:
    "AfriHealth Watch is a non-profit African health journalism, research, and policy advocacy platform committed to credible public health reporting, primary healthcare accountability, and community engagement across Nigeria and Africa.",
  keywords: [
    "AfriHealth Watch",
    "African public health",
    "health journalism Nigeria",
    "health policy Africa",
    "primary healthcare accountability",
    "public health research briefs",
    "afrihealthwatch.com.ng"
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://afrihealthwatch.com.ng",
    siteName: "AfriHealth Watch",
    title: "AfriHealth Watch — Informing Africa. Advancing Health. Strengthening Advocacy.",
    description:
      "Credible health journalism, peer-reviewed policy briefs, public health campaigns, and community mobilisation across Nigeria and Africa.",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "AfriHealth Watch"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "AfriHealth Watch",
    description: "Informing Africa. Advancing Health. Strengthening Advocacy.",
    images: ["/brand/og-image.png"]
  },
  alternates: {
    canonical: "https://afrihealthwatch.com.ng",
    types: {
      "application/rss+xml": "https://afrihealthwatch.com.ng/rss.xml"
    }
  }
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const db = await readDatabase();
  const orgJsonLd = buildOrganizationJsonLd(db.siteConfig);

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-ivory text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
