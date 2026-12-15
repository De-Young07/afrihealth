export type UserRole =
  | "executive_director"
  | "website_admin"
  | "editor"
  | "health_reporter"
  | "research_team"
  | "state_coordinator"
  | "communications_team";

export type WorkflowStage =
  | "draft"
  | "submitted"
  | "editor_review"
  | "medical_review"
  | "approved"
  | "published";

export type ArticleCategory =
  | "Breaking Health News"
  | "Investigative Journalism"
  | "Health Policy"
  | "Public Health Reports"
  | "Expert Interviews"
  | "Features & Opinion";

export type PublicationType =
  | "Research Report"
  | "Policy Paper"
  | "Health Survey"
  | "Research Article"
  | "Policy Brief";

export interface CorrectionEntry {
  id: string;
  date: string;
  type: "correction" | "clarification" | "update";
  note: string;
}

export interface GeoCountry {
  code: string; // ISO-2 e.g. "NG", "GH", "KE"
  name: string;
  subdivisionLabel: "State" | "Region" | "Province" | "County" | "District";
  activeInV1: boolean;
}

export interface GeoRegion {
  id: string;
  countryCode: string;
  code: string; // e.g. "NG-FC", "NG-LA"
  name: string;
  zone?: string; // e.g. "North-Central", "South-West"
}

export interface GeoChapter {
  id: string;
  countryCode: string;
  regionCode: string;
  regionName: string;
  chapterName: string;
  coordinatorId: string;
  status: "active" | "forming" | "planned";
  focusAreas: string[];
  outreachSummary: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: ArticleCategory;
  tags: string[];
  featured?: boolean;
  isBreaking?: boolean;
  countryCode: string;
  regionCode?: string;
  locationDateline: string;
  authorName: string;
  authorRole: string;
  editorReviewer?: string;
  medicalReviewer?: string;
  requiresMedicalDisclaimer: boolean;
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt?: string;
  workflowStage: WorkflowStage;
  keyTakeaways: string[];
  bodyParagraphs: string[];
  pullQuote?: {
    quote: string;
    attribution: string;
  };
  corrections: CorrectionEntry[];
  views: number;
}

export interface ResearchPublication {
  id: string;
  slug: string;
  reportCode: string; // e.g. "AHW-PP-2026-01"
  title: string;
  subtitle: string;
  type: PublicationType;
  authors: string[];
  medicalOrPeerReviewer: string;
  publishedAt: string;
  countryScope: string;
  regionsCovered: string[];
  tags: string[];
  workflowStage: WorkflowStage;
  executiveSummary: string;
  methodology: string;
  keyFindings: string[];
  policyRecommendations: string[];
  fileSizeLabel: string; // Low-bandwidth indicator e.g. "148 KB Summary Brief"
  citationText: string;
  downloads: number;
}

export interface AdvocacyCampaign {
  id: string;
  slug: string;
  title: string;
  focusArea: string;
  status: "Active Campaign" | "Policy Monitoring" | "Completed Milestone";
  workflowStage: WorkflowStage;
  summary: string;
  policyTarget: string;
  keyDemands: string[];
  latestStatement: {
    title: string;
    date: string;
    excerpt: string;
  };
  outcomesToDate: string[];
  countries: string[];
  regions: string[];
  supportersCount: number;
}

export interface ProgrammeProject {
  id: string;
  slug: string;
  title: string;
  category: "Community Intervention" | "Health Campaign" | "Research Programme" | "Capacity Building";
  status: "Ongoing" | "Completed";
  countryCode: string;
  regions: string[];
  timeline: string;
  partners: string[];
  summary: string;
  objectives: string[];
  verifiedOutcome: string;
}

export interface TeamMember {
  id: string;
  name: string;
  roleTitle: string;
  group: "Executive Leadership" | "Departmental Leads" | "State Coordinators";
  systemRole?: UserRole;
  credentials?: string;
  countryCode: string;
  regionName?: string;
  chapterName?: string;
  bio: string;
  focusAreas: string[];
}

export type ApplicationTrack =
  | "Internship Position"
  | "Volunteer"
  | "Health Reporter / Writer"
  | "State Chapter Participation"
  | "Institutional Partnership & Support";

export interface InvolvementApplication {
  id: string;
  referenceCode: string;
  track: ApplicationTrack;
  fullName: string;
  email: string;
  phone: string;
  organisation?: string;
  countryCode: string;
  regionName: string;
  backgroundSummary: string;
  portfolioOrLinkedIn?: string;
  ndpaConsent: boolean;
  ndpaConsentTimestamp: string;
  status: "New" | "Under Review" | "Shortlisted" | "Archived";
  submittedAt: string;
}

export interface ContactEnquiry {
  id: string;
  referenceCode: string;
  enquiryType:
    | "General Enquiry"
    | "Media & Press Enquiry"
    | "Partnership & Institutional Support"
    | "Research Collaboration"
    | "Editorial Correction Request";
  fullName: string;
  organisation?: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  ndpaConsent: boolean;
  submittedAt: string;
  status: "Unread" | "Responded" | "Archived";
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  fullName?: string;
  interestArea: "All Public Health Dispatches" | "Investigative Journalism" | "Research & Policy Briefs" | "Advocacy & Opportunities";
  ndpaConsent: boolean;
  subscribedAt: string;
}

export interface StaffAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  regionScope?: string;
  twoFactorEnabled: boolean;
}

export interface SiteConfiguration {
  organisationName: string;
  tagline: string;
  domain: string;
  officialPhone: string;
  whatsappNumber: string;
  generalEmail: string;
  editorialEmail: string;
  partnershipsEmail: string;
  researchEmail: string;
  headquartersLocation: string;
  showVerifiedImpactMetrics: boolean;
  verifiedPartnershipsCount: number;
  verifiedActiveVolunteersCount: number;
  verifiedCommunityActivitiesCount: number;
  donationsEnabledInV1: false;
}

export interface DatabaseSchema {
  siteConfig: SiteConfiguration;
  countries: GeoCountry[];
  regions: GeoRegion[];
  chapters: GeoChapter[];
  staffAccounts: StaffAccount[];
  articles: Article[];
  publications: ResearchPublication[];
  campaigns: AdvocacyCampaign[];
  projects: ProgrammeProject[];
  team: TeamMember[];
  applications: InvolvementApplication[];
  enquiries: ContactEnquiry[];
  subscribers: NewsletterSubscriber[];
  auditLog: Array<{
    id: string;
    timestamp: string;
    actorName: string;
    actorRole: UserRole;
    action: string;
    targetTitle: string;
  }>;
}
