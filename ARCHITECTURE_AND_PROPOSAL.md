# AfriHealth Watch — Architecture, Design, Security & Cost Proposal (Version 1)

- **Organisation:** AfriHealth Watch (*Informing Africa. Advancing Health. Strengthening Advocacy.*)
- **Primary Domain:** `https://afrihealthwatch.com.ng`
- **Official Telephone / WhatsApp:** `+234 817 996 9112`
- **Reference Documents:** `conceptnote.md`, `founders-decisions.md`, `md/01`–`md/05`

---

## 1. Proposed Website Architecture & Information Hierarchy

Version 1 delivers a fast, low-bandwidth, mobile-first public health journalism, research, and advocacy platform paired with a non-developer **Editorial & Organisational CMS (`/admin`)** enforcing all six Founder Decisions (`D1–D6`).

```mermaid
flowchart TD
    Visitor["Public Readers, Health Workers, Journalists & Policymakers"] --> PublicWeb["Public Web Platform (afrihealthwatch.com.ng)"]
    PublicWeb --> Home["/ Homepage (Lead Investigation, Policy Ticker, Verified Metrics)"]
    PublicWeb --> About["/about (Mission, History, Governance, Org Structure)"]
    PublicWeb --> News["/news & /news/[slug] (6 Editorial Categories, Clinical Review Badge, Corrections Log)"]
    PublicWeb --> Research["/research & /research/[slug] (HTML-First Policy Briefs + Lightweight Downloads)"]
    PublicWeb --> Advocacy["/advocacy & /advocacy/[slug] (Policy Campaigns, Statements, Outcomes)"]
    PublicWeb --> Projects["/projects (Community Interventions Tagged Country -> Region -> Chapter)"]
    PublicWeb --> Team["/team (Executive Leadership, Editorial Leads & Nigerian State Coordinators)"]
    PublicWeb --> GetInvolved["/get-involved (Intern, Volunteer, Reporter & Partner Intake + NDPA Consent)"]
    PublicWeb --> Contact["/contact (+234 817 996 9112, Enquiries & Whistleblower Safety Notice)"]
    PublicWeb --> Governance["/editorial-policy · /privacy-policy · /terms"]

    Staff["7 Internal Roles (ED, Web Admin, Editor, Reporter, Research, State Coord, Comms)"] --> AdminCMS["/admin Non-Developer Editorial CMS"]
    AdminCMS --> Workflow["5-Stage Gate: Draft -> Submitted -> Editor Review -> Medical Review -> Approved -> Published"]
    AdminCMS --> Export["1-Click Full JSON / CSV Ownership Export & Backup"]
```

### Geographic Data Model (`D1` Pan-African Ready)
Every chapter, coordinator, and community programme uses a 4-tier hierarchy:
`Country (ISO code, e.g., NG)` → `Administrative Region (State / Province / County, e.g., FCT Abuja, Lagos, Kano)` → `Chapter` → `Coordinator`.
Adding Ghana, Kenya, Rwanda, or South Africa in Version 2 requires zero schema changes.

---

## 2. Wireframes & Visual Design Direction

- **Editorial Gravitas:** Designed as an authoritative African public health journal and investigative newsroom (*The Lancet Global Health* × *Bhekisisa* sensibility), avoiding generic corporate templates.
- **Color System:**
  - **Archival Ivory Canvas:** `#FAF8F5` and `#F2EDE4` (reduces eye strain for long-form health investigations and policy briefs).
  - **Deep Forest Emerald:** `#0B3B2E` (public health credibility, medical trust, African vitality).
  - **Editorial Terracotta Accent:** `#C2542D` (breaking public health alerts, policy briefs, Pan-African warmth).
  - **Charcoal Ink:** `#121816` (WCAG AAA contrast on ivory backgrounds).
- **Typography:** High-contrast editorial serif (`Newsreader` / `Georgia` fallback) for headlines and pull-quotes; crisp humanist sans (`Plus Jakarta Sans` / system sans fallback) for UI and body legibility; tabular monospace for datelines, report codes, reading time, and verified indicators.
- **Mobile & Low-Bandwidth First:**
  - Initial HTML payload `< 100 KB`, SVG data visualisations instead of heavy raster banners, HTML-first executive summaries for every research report before downloading, and one-tap **WhatsApp**, X, LinkedIn, and copy-link sharing.

---

## 3. Recommended Technology Stack

- **Delivered Application Stack (In-Repo Build):**
  - **Framework:** Next.js (App Router, Server Components, Route Handlers) + TypeScript + Tailwind CSS.
  - **Built-in Non-Developer CMS (`/admin`):** Role-based authentication supporting all 7 organisational roles, 5-stage editorial & clinical approval workflow, correction notices, intake review, analytics overview, and 1-click JSON/CSV export.
  - **Persistence:** Zero-config file-backed JSON datastore (`data/afrihealthwatch-db.json`) for instant local & single-node operation, structured with clean repository interfaces ready to swap directly onto managed PostgreSQL (Supabase / Neon) or Headless WordPress REST API as traffic scales.

---

## 4. Phased Development & Rollout Timeline

| Phase | Duration | Deliverables |
| :--- | :--- | :--- |
| **Phase 1: Core Platform & CMS (v1 — Current)** | Weeks 1–2 | 10 core pages, 7-role Admin CMS, 5-stage editorial/medical workflow, NDPA-compliant forms, SEO (`afrihealthwatch.com.ng`), initial 6 articles & 3 research briefs. |
| **Phase 2: 5-User Field Validation & Content Lock** | Week 3 | Mobile-data usability test with 1 clinician, 1 journalist, 1 researcher, 1 intern applicant, and 1 state coordinator (`Q5`); DNS & SSL cutover. |
| **Phase 3: Version 2 Expansion (Post-Validation)** | Months 4–9 | Dedicated State/Regional Coordinator portals, event registration, Paystack/Flutterwave donation integration (post-compliance), multilingual publishing (English/French/Hausa/Yoruba/Igbo). |

---

## 5. Itemised Hosting, Domain & Maintenance Cost Estimates (NGN / USD)

All accounts are registered 100% in **AfriHealth Watch's** name (`Section 4D`).

| Item | Type | Estimated Cost (NGN) | Estimated Cost (USD) | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Domain (`afrihealthwatch.com.ng`)** | Annual OpEx | ₦12,000 – ₦18,000 / yr | ~\$8 – \$12 / yr | NiRA `.com.ng` registrar renewal + DNSSEC |
| **Cloudflare DNS, CDN & WAF** | Annual OpEx | ₦0 (Free Tier) | \$0 | Edge caching across Lagos/Abuja/Johannesburg PoPs + DDoS protection |
| **Application Hosting + Managed Postgres (Vercel Hobby/Pro or Railway + Supabase)** | Annual OpEx | ₦0 – ₦380,000 / yr | \$0 – \$240 / yr | Free tier comfortably serves first 10,000+ monthly readers; Pro tier optional |
| **Official Email (`@afrihealthwatch.com.ng`)** | Annual OpEx | ₦25,000 – ₦110,000 / yr | \$15 – \$72 / yr | Zoho Mail Non-Profit / Lite or Google Workspace for Nonprofits (\$0 eligible) |
| **Newsletter Service (MailerLite / Brevo)** | Annual OpEx | ₦0 (up to 1,000 subs) | \$0 | Covers full 12-month target of 500+ subscribers at zero cost |

---

## 6. Hosting, Domain (`afrihealthwatch.com.ng`), Security & Backup Arrangements

1. **SSL & Transport Security:** Full TLS 1.3 (`https://afrihealthwatch.com.ng`), HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and strict referrer policy.
2. **Role-Based Access Control (7 Roles):** Signed HTTP-only session cookies with role-enforced permissions (`Executive Director`, `Website Administrator`, `Editor`, `Health Reporter/Writer`, `Research Team`, `State Coordinator`, `Communications Team`) and 2FA verification support.
3. **NDPA & PII Protection:** Explicit Nigeria Data Protection Act (NDPA) consent on all volunteer, internship, and contact submissions; honeypot anti-spam validation; strict file-size/type constraints; whistleblower warning against submitting sensitive source tips via public forms.
4. **Backups & Full Data Portability:** 1-click full JSON & CSV export inside `/admin` plus automated daily off-site snapshot backups with 30-day retention.
