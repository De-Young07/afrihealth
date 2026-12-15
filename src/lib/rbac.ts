import { UserRole, WorkflowStage } from "./types";

export interface StaffSession {
  staffId: string;
  name: string;
  email: string;
  role: UserRole;
  twoFactorVerified: boolean;
  issuedAt: number;
}

export const ROLE_METADATA: Record<
  UserRole,
  {
    label: string;
    description: string;
    canCreateArticle: boolean;
    canCreateResearch: boolean;
    canCreateCampaign: boolean;
    canSubmitStateReport: boolean;
    canEditorReview: boolean;
    canApproveAndPublish: boolean;
    canManageApplications: boolean;
    canManageSettingsAndExport: boolean;
  }
> = {
  executive_director: {
    label: "Executive Director",
    description: "Overall organisational oversight, final publication sign-off, partnership review, and governance.",
    canCreateArticle: true,
    canCreateResearch: true,
    canCreateCampaign: true,
    canSubmitStateReport: true,
    canEditorReview: true,
    canApproveAndPublish: true,
    canManageApplications: true,
    canManageSettingsAndExport: true
  },
  website_admin: {
    label: "Website Administrator",
    description: "Manages website configuration, user roles, security audit logs, backups, and full data export.",
    canCreateArticle: true,
    canCreateResearch: true,
    canCreateCampaign: true,
    canSubmitStateReport: true,
    canEditorReview: true,
    canApproveAndPublish: true,
    canManageApplications: true,
    canManageSettingsAndExport: true
  },
  editor: {
    label: "Editor",
    description: "Reviews submissions, requests clinical/SME verification, approves & publishes stories, and logs corrections.",
    canCreateArticle: true,
    canCreateResearch: false,
    canCreateCampaign: false,
    canSubmitStateReport: false,
    canEditorReview: true,
    canApproveAndPublish: true,
    canManageApplications: false,
    canManageSettingsAndExport: false
  },
  health_reporter: {
    label: "Health Reporter / Writer",
    description: "Researches, drafts, and submits health journalism stories into the editorial review queue (cannot self-publish).",
    canCreateArticle: true,
    canCreateResearch: false,
    canCreateCampaign: false,
    canSubmitStateReport: false,
    canEditorReview: false,
    canApproveAndPublish: false,
    canManageApplications: false,
    canManageSettingsAndExport: false
  },
  research_team: {
    label: "Research Team",
    description: "Prepares and submits research reports, health surveys, and policy briefs for editorial and peer verification.",
    canCreateArticle: false,
    canCreateResearch: true,
    canCreateCampaign: false,
    canSubmitStateReport: false,
    canEditorReview: false,
    canApproveAndPublish: false,
    canManageApplications: false,
    canManageSettingsAndExport: false
  },
  state_coordinator: {
    label: "State Coordinator",
    description: "Submits state-level community health reports and chapter updates for central editorial review.",
    canCreateArticle: true,
    canCreateResearch: false,
    canCreateCampaign: false,
    canSubmitStateReport: true,
    canEditorReview: false,
    canApproveAndPublish: false,
    canManageApplications: false,
    canManageSettingsAndExport: false
  },
  communications_team: {
    label: "Communications Team",
    description: "Prepares advocacy campaign updates, press statements, and official announcements for approval.",
    canCreateArticle: true,
    canCreateResearch: false,
    canCreateCampaign: true,
    canSubmitStateReport: false,
    canEditorReview: false,
    canApproveAndPublish: false,
    canManageApplications: true,
    canManageSettingsAndExport: false
  }
};

export const WORKFLOW_STAGE_LABELS: Record<
  WorkflowStage,
  { label: string; stepNumber: number; badgeClass: string; description: string }
> = {
  draft: {
    label: "1. Draft",
    stepNumber: 1,
    badgeClass: "bg-ivory-subtle text-ink-muted border-border",
    description: "Working draft visible only to internal editorial team"
  },
  submitted: {
    label: "2. Submitted for Review",
    stepNumber: 2,
    badgeClass: "bg-ochre-light text-ink border-ochre/40",
    description: "Submitted by reporter/team member awaiting Editor assignment"
  },
  editor_review: {
    label: "3. Editor Review",
    stepNumber: 3,
    badgeClass: "bg-ochre-light text-ink border-ochre",
    description: "Under fact-checking, structural editing, and source verification"
  },
  medical_review: {
    label: "4. Medical / SME Review",
    stepNumber: 4,
    badgeClass: "bg-terracotta-light text-terracotta-dark border-terracotta/40",
    description: "Clinical or epidemiological accuracy verification requested"
  },
  approved: {
    label: "5. Approved for Publication",
    stepNumber: 5,
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-700/30",
    description: "Cleared all editorial & clinical checks; ready to publish"
  },
  published: {
    label: "Published Live",
    stepNumber: 6,
    badgeClass: "bg-emerald-900 text-ivory border-emerald-900",
    description: "Live on afrihealthwatch.com.ng"
  }
};

export function canTransitionWorkflow(role: UserRole, targetStage: WorkflowStage): boolean {
  const perms = ROLE_METADATA[role];
  if (targetStage === "draft" || targetStage === "submitted") {
    return true;
  }
  if (targetStage === "editor_review" || targetStage === "medical_review") {
    return perms.canEditorReview;
  }
  if (targetStage === "approved" || targetStage === "published") {
    return perms.canApproveAndPublish;
  }
  return false;
}
