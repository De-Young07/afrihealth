# AFRIHEALTH WATCH — PRE-BUILD OFFICE-HOURS REVIEW: FOUNDER'S RESPONSE & PROJECT DECISIONS

- **Project:** AfriHealth Watch Website
- **Domain Name:** `afrihealthwatch.com.ng`
- **Official Contact Phone:** `+234 817 996 9112`
- **Project Stage:** Pre-Build / Discovery → Version 1 Build
- **Organisation Type:** Non-profit Health Journalism, Research and Advocacy Organisation
- **Geographic Focus:** Africa, starting with Nigeria
- **Recommended Development Strategy:** Phased, low-maintenance development

---

## 1. Project Vision and Strategic Direction

AfriHealth Watch is a non-profit organisation committed to improving public health across Africa through health journalism, research, advocacy, public health education, and community engagement.

The website is intended to become the organisation's central digital platform for publishing credible health information, reporting public health developments, sharing research, promoting advocacy campaigns, showcasing projects, and connecting healthcare stakeholders.

It should not be developed as just an organisational profile. It should serve as a health information and media platform that supports the organisation's daily activities.

Our long-term ambition is to establish AfriHealth Watch as a recognised African health media and advocacy organisation.

---

## 2. Responses to the Six Blocking Decisions

### D1. Geographic Data Model

**Decision:** Pan-African structure with Nigeria as the initial operational focus.

Although AfriHealth Watch will initially establish its activities in Nigeria, the website should be designed to accommodate expansion into other African countries.

The geographical structure should follow:

- Country
- State, Region, Province, County or District
- Local Chapter
- State/Regional Coordinator

For the first version, we will implement Nigerian states and their respective coordinators. However, the database and website structure should not be restricted to Nigerian states. Other African countries should be added without redesigning the entire platform.

**Requirement:** Use a flexible `Country → Administrative Region → Chapter` structure.

### D2. Donations and Legal Entity

**Decision:** Defer integrated online donations in Version 1.

The website should initially focus on organisational visibility, publishing, advocacy, research, and community engagement. We can include a partnership and support section where individuals and organisations can express interest in supporting our work.

A full donation system should be introduced in a later phase after confirming:

- Organisational registration and eligibility.
- Official beneficiary bank account.
- Payment processing arrangements.
- Supported currencies.
- Donation receipts and financial reporting.
- Applicable regulatory requirements.

When ready, we can integrate a trusted payment provider such as Paystack or Flutterwave, subject to eligibility and compliance checks.

**Requirement:** Do not launch a non-functional Donate button or collect payments without an approved process.

### D3. Staffing, Budget and Content Management

**Decision:** Start with a lean operational team.

The website should support the following initial roles:

1. **Executive Director** – Overall organisational oversight.
2. **Website Administrator** – Manages the website and user accounts.
3. **Editor** – Reviews and approves articles.
4. **Health Reporters/Writers** – Research and submit health stories.
5. **Research Team** – Prepares and submits research publications.
6. **State Coordinators** – Submit state activities and reports.
7. **Communications Team** – Manages campaigns, announcements and media content.

Some team members may initially perform multiple responsibilities. The website must allow authorised staff to manage content without requiring a developer for everyday publishing.

**Content requirements before launch (proposed launch targets, not claims about existing content):**

- Organisational introduction.
- Vision, mission and values.
- Leadership profiles.
- At least 5 quality health articles.
- At least 2 research or policy publications, if available.
- Project and activity information.
- Internship and volunteer information.
- Official contact details (`afrihealthwatch.com.ng`, `+234 817 996 9112`).

**Budget:** The development budget and recurring hosting/maintenance budget are yet to be approved. Separate estimates for initial development, hosting, domain, maintenance and third-party services should be documented.

### D4. Editorial Governance and Compliance

**Decision:** All public-facing content must undergo appropriate review before publication.

AfriHealth Watch will maintain editorial standards to protect the organisation's credibility.

**Proposed workflow:**

1. Reporter or team member submits content.
2. Editor reviews the submission.
3. Medical or subject-matter review is requested where necessary.
4. Authorised personnel approve publication.
5. Content is published on the website.

This process applies to health news, research publications, state reports, campaigns and official announcements.

**Additional requirements:**

- A clear editorial policy.
- Medical information disclaimer.
- Corrections and retraction policy.
- Privacy policy.
- Terms of use.
- Confidentiality and data protection procedures.
- Consent for internship and volunteer applications.
- Secure handling of personal information.

The website must comply with applicable Nigerian data protection requirements, including the Nigeria Data Protection Act (NDPA), and relevant laws in other countries as the organisation expands.

Sensitive investigative sources should not be handled through ordinary public contact forms.

### D5. Version 1 Scope and Technical Architecture

**Decision:** Phased development strategy — non-developer operable CMS for Version 1, avoiding unnecessary enterprise bloat.

**Version 1: Core Website**

1. Homepage.
2. About Us.
3. Health News and Articles.
4. Research and Publications.
5. Advocacy and Campaigns.
6. Projects and Activities.
7. Our Team (including initial Nigerian State Coordinators tagged under `Country → Region → Chapter`).
8. Get Involved (internship, volunteer, reporter, and partnership applications).
9. Contact Us (`+234 817 996 9112`, official email, partnership/media enquiries, support interest).
10. Administrative Dashboard.

**Core functionality:**

- Content publishing and management.
- Article submission and approval workflow (5-stage editorial & medical review).
- Internship and volunteer application forms with NDPA consent.
- Research document uploads & compressed downloads.
- Search functionality across articles, research, advocacy, and projects.
- Newsletter subscription.
- Social media integration & WhatsApp-friendly sharing.
- Basic website analytics.
- SEO optimisation (`afrihealthwatch.com.ng`).
- Mobile responsiveness & low-bandwidth optimisation.

**Version 2: Organisational Expansion (Deferred)**

- Full state and regional chapter management portal.
- Dedicated coordinator dashboards.
- Activity and performance reporting.
- Event registration and management.
- Advanced volunteer management.
- Integrated donation system (Paystack / Flutterwave).
- Multilingual publishing.
- Advanced research and data repository.

### D6. Content, Branding and Impact Metrics

**Decision:** Establish a consistent organisational identity and verified content library.

The website uses the official **AfriHealth Watch** name and branding, communicating:

- Healthcare and public health.
- Journalism and information integrity.
- Advocacy and accountability.
- African identity.
- Community development.

**Impact metrics rule:** Impact statistics on the homepage must only be published when verified (dynamically computed from verified published records or hidden/clearly labelled until baseline figures are confirmed).

Proposed indicators:
- Number of health articles published.
- Number of research reports released.
- Number of advocacy campaigns conducted.
- Number of states reached.
- Number of active volunteers and interns.
- Number of partnerships.
- Number of community engagement activities.

---

## 3. Responses to the Six Office-Hours Forcing Questions

- **Q1. Demand Reality:** Primary audiences are healthcare professionals, journalists, public health organisations, students/young professionals (internships/volunteering), policymakers/development partners, and members of the public seeking credible African health information. Actual readership will be validated via analytics and post-launch feedback.
- **Q2. Status Quo:** Centralises communication, publishing, reporting, and applications currently scattered across documents and manual communication channels.
- **Q3. Desperate Specificity:**
  - *Primary users:* General public/readers, healthcare professionals & public health practitioners, journalists & health writers.
  - *Secondary users:* Researchers/academics, NGOs/development partners, policymakers/government institutions.
  - *Internal users:* Executive leadership, editors & reporters, research personnel, state/regional coordinators, volunteers & interns.
- **Q4. Narrowest Wedge:** Homepage, About & Leadership, Health News & Articles, Research & Publications, Advocacy & Projects, Internship & Volunteer Applications, Contact & Partnership Enquiries, and a simple Administrative Dashboard.
- **Q5. Observation and Surprise:** Validate designs on mobile data and desktop with 5 representative users (1 healthcare professional, 1 health journalist, 1 public health researcher, 1 potential volunteer/intern, 1 state coordinator).
- **Q6. Future-Fit (3-Year Horizon):** Pan-African reporter and coordinator network, original health investigations and research, searchable African public health knowledge repository, institutional partnerships, evidence-based policy impact, and strong readership/newsletter community—without requiring a full rebuild.

---

## 4. Additional Development Requirements

- **A. Website Performance:** Fast loading on mobile devices and slower networks, optimised images, compressed downloadable documents, SEO-friendly pages.
- **B. Security:** Secure admin login, role-based permissions (7 roles), 2FA readiness, regular backups, SSL (`https://afrihealthwatch.com.ng`), spam/upload protection, secure storage of applicant PII.
- **C. Editorial Management:** Draft/review/medical-review/approve/publish states, author & clinical reviewer attribution, publication & update dates, categories/tags, transparent corrections & retractions log.
- **D. Ownership and Administration:** 100% ownership of `afrihealthwatch.com.ng`, hosting, admin accounts, content/documents, analytics, and email by AfriHealth Watch, with full data/content export capability.

---

## 5. Proposed 12-Month Success Indicators

| Indicator | Proposed 12-Month Target |
| :--- | :--- |
| Published health articles | 50+ |
| Research and policy publications | 6+ |
| Newsletter subscribers | 500+ |
| Website visitors | 5,000+ |
| Advocacy campaigns showcased | 4+ |
| Volunteer/intern applications | 100+ |
| Active organisational partnerships | 5+ |

---

## 6. Tagline

**AfriHealth Watch** — *Informing Africa. Advancing Health. Strengthening Advocacy.*
