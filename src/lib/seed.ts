import { DatabaseSchema } from "./types";

export const INITIAL_DATABASE: DatabaseSchema = {
  siteConfig: {
    organisationName: "AfriHealth Watch",
    tagline: "Informing Africa. Advancing Health. Strengthening Advocacy.",
    missionSummary:
      "AfriHealth Watch connects healthcare professionals, journalists, researchers, policymakers, and citizens around verified public health information, starting in Nigeria and structured for Pan-African collaboration.",
    domain: "https://afrihealthwatch.com.ng",
    officialPhone: "+234 817 996 9112",
    whatsappNumber: "2348179969112",
    generalEmail: "info@afrihealthwatch.com.ng",
    editorialEmail: "editorial@afrihealthwatch.com.ng",
    partnershipsEmail: "partnerships@afrihealthwatch.com.ng",
    researchEmail: "research@afrihealthwatch.com.ng",
    headquartersLocation: "Nigeria · Pan-African Network",
    twitterUrl: "https://x.com/AfriHealthWatch",
    instagramUrl: "https://instagram.com/AfriHealthWatch",
    facebookUrl: "https://facebook.com/AfriHealthWatch",
    linkedinUrl: "https://linkedin.com/company/afrihealth-watch",
    // Strictly disabled until baseline figures are formally verified (D6)
    showVerifiedImpactMetrics: false,
    verifiedPartnershipsCount: 0,
    verifiedActiveVolunteersCount: 0,
    verifiedCommunityActivitiesCount: 0,
    donationsEnabledInV1: false
  },
  autonomy: {
    enabled: true,
    autoSurveillanceDrafts: true,
    autoIndexNowPing: true,
    slaReviewHours: 48,
    alerts: []
  },
  countries: [
    { code: "NG", name: "Nigeria", subdivisionLabel: "State", activeInV1: true },
    { code: "GH", name: "Ghana", subdivisionLabel: "Region", activeInV1: false },
    { code: "KE", name: "Kenya", subdivisionLabel: "County", activeInV1: false },
    { code: "RW", name: "Rwanda", subdivisionLabel: "Province", activeInV1: false },
    { code: "ZA", name: "South Africa", subdivisionLabel: "Province", activeInV1: false }
  ],
  regions: [
    { id: "reg-ng-fc", countryCode: "NG", code: "NG-FC", name: "Federal Capital Territory", zone: "North-Central" },
    { id: "reg-ng-la", countryCode: "NG", code: "NG-LA", name: "Lagos State", zone: "South-West" },
    { id: "reg-ng-kn", countryCode: "NG", code: "NG-KN", name: "Kano State", zone: "North-West" },
    { id: "reg-ng-ri", countryCode: "NG", code: "NG-RI", name: "Rivers State", zone: "South-South" },
    { id: "reg-ng-en", countryCode: "NG", code: "NG-EN", name: "Enugu State", zone: "South-East" },
    { id: "reg-ng-oy", countryCode: "NG", code: "NG-OY", name: "Oyo State", zone: "South-West" }
  ],
  chapters: [
    {
      id: "chap-ng-nc",
      countryCode: "NG",
      regionCode: "NG-FC",
      regionName: "North-Central Zone (FCT)",
      chapterName: "Health Policy & Primary Care Desk",
      coordinatorId: "desk-chapters",
      status: "forming",
      focusAreas: ["Health Financing Policy", "Primary Healthcare Readiness"],
      outreachSummary: "Coordinating policy tracking, health budget literacy, and community engagement across North-Central Nigeria."
    },
    {
      id: "chap-ng-sw",
      countryCode: "NG",
      regionCode: "NG-LA",
      regionName: "South-West Zone",
      chapterName: "Urban Health & AMR Awareness Desk",
      coordinatorId: "desk-chapters",
      status: "forming",
      focusAreas: ["Antimicrobial Stewardship", "WASH & Epidemic Literacy"],
      outreachSummary: "Supporting public health reporting, youth volunteer mobilization, and preventive health education."
    },
    {
      id: "chap-ng-nw",
      countryCode: "NG",
      regionCode: "NG-KN",
      regionName: "North-West Zone",
      chapterName: "Maternal & Routine Immunisation Desk",
      coordinatorId: "desk-chapters",
      status: "forming",
      focusAreas: ["Maternal & Child Health", "Immunisation Awareness"],
      outreachSummary: "Building local-language health communication partnerships and community outreach networks."
    }
  ],
  staffAccounts: [
    {
      id: "staff-ed",
      name: "Office of the Executive Director",
      email: "ed@afrihealthwatch.com.ng",
      role: "executive_director",
      roleLabel: "Executive Director",
      twoFactorEnabled: true
    },
    {
      id: "staff-admin",
      name: "Website Administration Desk",
      email: "admin@afrihealthwatch.com.ng",
      role: "website_admin",
      roleLabel: "Website Administrator",
      twoFactorEnabled: true
    },
    {
      id: "staff-editor",
      name: "Editorial Review Desk",
      email: "editorial@afrihealthwatch.com.ng",
      role: "editor",
      roleLabel: "Editor",
      twoFactorEnabled: true
    },
    {
      id: "staff-reporter",
      name: "Health Reporting Desk",
      email: "newsroom@afrihealthwatch.com.ng",
      role: "health_reporter",
      roleLabel: "Health Reporter / Writer",
      twoFactorEnabled: true
    },
    {
      id: "staff-research",
      name: "Research & Policy Desk",
      email: "research@afrihealthwatch.com.ng",
      role: "research_team",
      roleLabel: "Research Team",
      twoFactorEnabled: true
    },
    {
      id: "staff-coord",
      name: "State Coordination Desk",
      email: "chapters@afrihealthwatch.com.ng",
      role: "state_coordinator",
      roleLabel: "State Coordinator",
      regionScope: "NG",
      twoFactorEnabled: true
    },
    {
      id: "staff-comms",
      name: "Communications & Advocacy Desk",
      email: "comms@afrihealthwatch.com.ng",
      role: "communications_team",
      roleLabel: "Communications Team",
      twoFactorEnabled: true
    }
  ],
  articles: [
    {
      id: "art-01",
      slug: "primary-healthcare-operational-readiness-maternal-survival-nigeria",
      title: "Why Continuous Power, Clean Water, and Midwife Retention Decide Primary Healthcare Outcomes",
      subtitle: "Renovating ward clinic buildings is only the starting line. Sustained maternal and neonatal survival depends on predictable facility operating funds, cold-chain uptime, and safe night-shift staffing.",
      excerpt: "Across Nigeria and wider sub-Saharan Africa, physical clinic upgrades often outpace operational budgets for solar power maintenance, water systems, and frontline health worker welfare.",
      category: "Investigative Journalism",
      tags: ["Primary Healthcare", "Maternal Health", "Health Systems", "Nigeria"],
      featured: true,
      isBreaking: false,
      countryCode: "NG",
      locationDateline: "NIGERIA · HEALTH SYSTEMS",
      authorName: "AfriHealth Watch Editorial Desk",
      authorRole: "Health Systems & Policy Reporting",
      editorReviewer: "AfriHealth Watch Editorial Board",
      medicalReviewer: "Public Health Clinical Review Panel",
      requiresMedicalDisclaimer: true,
      readingTimeMinutes: 6,
      publishedAt: "2026-12-10T08:30:00Z",
      workflowStage: "published",
      keyTakeaways: [
        "Capital renovation of primary healthcare facilities must be paired with ring-fenced recurring budgets for power, clean water, and cold-chain maintenance.",
        "Round-the-clock skilled birth attendance depends on safe staff accommodation, perimeter lighting, and reliable consumable supply chains.",
        "Active community oversight through Ward Development Committees strengthens transparency in how operational grants are utilized."
      ],
      bodyParagraphs: [
        "When an expectant mother arrives at a primary healthcare centre after nightfall, the difference between safe delivery and an emergency referral rarely rests on fresh paint or newly commissioned signage. It rests on whether the delivery room has dependable lighting, clean running water, functional cold storage for essential uterotonics, and a skilled midwife on duty.",
        "Across African health systems, primary healthcare revitalization frequently emphasizes visible civil construction while underfunding everyday operational survival. Inverter batteries degrade, boreholes require servicing, and frontline clinics face recurring bottlenecks when operational imprest is delayed.",
        "Health systems evidence consistently points to three practical levers that turn physical infrastructure into life-saving care: predictable direct facility financing, dignified working and housing conditions for rural nurses and midwives, and transparent ward-level governance where community representatives review facility priorities alongside clinic heads.",
        "Tracking whether public investments translate into functional 24-hour primary care sits at the core of AfriHealth Watch's editorial mandate. Accountable health systems are measured not by buildings commissioned, but by uninterrupted care at the community door."
      ],
      pullQuote: {
        quote: "A newly renovated delivery room without night lighting, running water, and a supported midwife on duty is an architectural promise, not primary healthcare.",
        attribution: "AfriHealth Watch Health Systems Analysis"
      },
      corrections: [],
      views: 0
    },
    {
      id: "art-02",
      slug: "tracking-basic-health-care-provision-fund-accountability",
      title: "Understanding Nigeria's Basic Health Care Provision Fund: From Statutory Earmark to Ward Clinic Delivery",
      subtitle: "An accessible policy explainer on how primary healthcare gateways work and why timely sub-national disclosures matter for universal health coverage.",
      excerpt: "Nigeria's National Health Act created a landmark statutory mechanism for financing frontline primary care and vulnerable-group coverage. Transparent tracking at state and ward levels remains essential to its promise.",
      category: "Health Policy",
      tags: ["BHCPF", "Health Financing", "UHC", "Health Policy"],
      featured: false,
      isBreaking: false,
      countryCode: "NG",
      locationDateline: "HEALTH POLICY DESK",
      authorName: "AfriHealth Watch Policy Desk",
      authorRole: "Health Financing & Governance",
      editorReviewer: "AfriHealth Watch Editorial Board",
      requiresMedicalDisclaimer: false,
      readingTimeMinutes: 5,
      publishedAt: "2026-12-08T09:00:00Z",
      workflowStage: "published",
      keyTakeaways: [
        "Predictable quarterly operational releases enable frontline clinics to maintain essential diagnostics and routine consumables without charging informal fees.",
        "Plain-language publication of sub-national health budget execution empowers journalists and civic groups to verify service readiness.",
        "Aligning state social health insurance schemes with primary care quality standards protects households from catastrophic out-of-pocket spending."
      ],
      bodyParagraphs: [
        "Enacted under the National Health Act, the Basic Health Care Provision Fund (BHCPF) was designed to address one of Nigerian public health's oldest structural weaknesses: the absence of predictable operating cash at the primary healthcare facility level.",
        "For clinic officers-in-charge, timely disbursement is just as important as headline budget allocations. Delays in operational tranches can force facilities to ration basic infection-prevention supplies or diagnostic test kits, pushing families back toward costly out-of-pocket expenditure.",
        "Making health budget implementation readable to citizens, health workers, and local accountability groups bridges the gap between national policy intent and measurable community health outcomes."
      ],
      corrections: [],
      views: 0
    },
    {
      id: "art-03",
      slug: "dry-season-lassa-fever-preparedness-early-referral-west-africa",
      title: "Dry-Season Lassa Fever Preparedness: Why Early Febrile Testing and Infection Prevention Protect Communities and Clinicians",
      subtitle: "Public health brief on seasonal viral haemorrhagic fever vigilance, differential diagnosis beyond presumed malaria, and practical household prevention.",
      excerpt: "As dry-season transmission risk rises across endemic West African zones, early presentation at accredited facilities and consistent standard precautions remain the strongest defences.",
      category: "Breaking Health News",
      tags: ["Disease Surveillance", "Lassa Fever", "Epidemic Preparedness", "West Africa"],
      featured: false,
      isBreaking: true,
      countryCode: "NG",
      locationDateline: "PUBLIC HEALTH SURVEILLANCE",
      authorName: "AfriHealth Watch Surveillance Desk",
      authorRole: "Epidemic Preparedness Reporting",
      editorReviewer: "AfriHealth Watch Editorial Board",
      medicalReviewer: "Public Health Clinical Review Panel",
      requiresMedicalDisclaimer: true,
      readingTimeMinutes: 5,
      publishedAt: "2026-12-13T10:00:00Z",
      workflowStage: "published",
      keyTakeaways: [
        "Persistent fever unresponsive to confirmed malaria treatment warrants prompt clinical evaluation rather than repeated empirical self-medication.",
        "Consistent standard infection prevention and control (IPC) precautions protect frontline healthcare workers before a definitive diagnosis is known.",
        "Rodent-proof food storage and clear, stigma-free local-language risk communication support household prevention."
      ],
      bodyParagraphs: [
        "Each dry season across West Africa's endemic belt, public health surveillance teams heighten vigilance for Lassa fever alongside other acute febrile illnesses.",
        "Clinical guidance consistently underscores that outcomes improve markedly when patients with persistent fever seek evaluation early at designated health facilities rather than cycling through prolonged self-medication. Equally critical is ensuring every primary and secondary clinic has uninterrupted access to gloves, masks, hand-hygiene supplies, and clear sample-referral pathways.",
        "Effective risk communication pairs clinical accuracy with practical respect for rural and peri-urban households, focusing on safe grain storage, clean food preparation, and timely care-seeking."
      ],
      corrections: [],
      views: 0
    },
    {
      id: "art-04",
      slug: "antimicrobial-resistance-stewardship-affordable-diagnostics-africa",
      title: "Confronting Antimicrobial Resistance Requires Affordable Diagnostics Alongside Responsible Dispensing",
      subtitle: "Why curbing inappropriate antibiotic use in African cities depends on lowering the cost barrier to accurate primary care diagnosis.",
      excerpt: "Incomplete antibiotic courses and unprescribed broad-spectrum antimicrobials threaten life-saving treatments, yet stewardship succeeds best when primary care testing is accessible and affordable.",
      category: "Public Health Reports",
      tags: ["AMR", "Essential Medicines", "Patient Safety", "Primary Care"],
      featured: false,
      isBreaking: false,
      countryCode: "NG",
      locationDateline: "PUBLIC HEALTH REPORTS",
      authorName: "AfriHealth Watch Editorial Desk",
      authorRole: "Pharmaceutical & Patient Safety Desk",
      editorReviewer: "AfriHealth Watch Editorial Board",
      medicalReviewer: "Public Health Clinical Review Panel",
      requiresMedicalDisclaimer: true,
      readingTimeMinutes: 5,
      publishedAt: "2026-12-04T10:00:00Z",
      workflowStage: "published",
      keyTakeaways: [
        "Out-of-pocket consultation and laboratory costs often push low-income patients toward symptom-based self-medication.",
        "Expanding rapid point-of-care diagnostics at primary healthcare centres helps clinicians distinguish bacterial infections from viral illnesses.",
        "Engaging community pharmacists with WHO AWaRe patient-counselling guidance turns frontline dispensers into stewardship allies."
      ],
      bodyParagraphs: [
        "Antimicrobial resistance (AMR) is often called a silent pandemic because its consequences appear gradually—when a neonatal bloodstream infection, typhoid case, or post-surgical wound no longer responds to affordable first-line medicines.",
        "In many African urban and peri-urban neighbourhoods, informal purchase of incomplete antibiotic doses reflects economic pressure as much as awareness gaps. When clinic queues are long and diagnostic tests are expensive, households gravitate toward the fastest available relief.",
        "Sustainable AMR containment therefore combines public education against sharing or stopping prescribed courses early with accessible primary care diagnostics and constructive training for community dispensers."
      ],
      corrections: [],
      views: 0
    },
    {
      id: "art-05",
      slug: "closing-routine-immunisation-gaps-through-reliable-community-outreach",
      title: "Closing Africa's Zero-Dose Immunisation Gap Starts With Predictable Clinic Outreach and Community Trust",
      subtitle: "When mobile vaccination schedules run reliably and frontline health workers are supported on time, household uptake rises sustainably.",
      excerpt: "Public health practitioners point out that vaccine confidence is shaped not only by information, but by whether clinics keep promised outreach schedules and treat caregivers with dignity.",
      category: "Features & Opinion",
      tags: ["Immunisation", "Child Health", "Community Health", "Africa"],
      featured: false,
      isBreaking: false,
      countryCode: "NG",
      locationDateline: "PAN-AFRICAN DESK",
      authorName: "AfriHealth Watch Editorial Desk",
      authorRole: "Community Health & Prevention",
      editorReviewer: "AfriHealth Watch Editorial Board",
      medicalReviewer: "Public Health Clinical Review Panel",
      requiresMedicalDisclaimer: true,
      readingTimeMinutes: 4,
      publishedAt: "2026-11-28T08:00:00Z",
      workflowStage: "published",
      keyTakeaways: [
        "Reliable outreach scheduling and unbroken vaccine cold-chain logistics prevent caregiver frustration after long journeys.",
        "Integrating childhood immunisation visits with maternal wellness checks increases value for families.",
        "Local-language dialogue through trusted community leaders and radio programmes counters health rumours effectively."
      ],
      bodyParagraphs: [
        "Debates around routine childhood immunisation frequently treat low coverage purely as an information deficit. Yet for mothers walking long distances or paying scarce transport fare to reach a rural health post, service reliability is the foundation of trust.",
        "When outreach sessions hold on the exact day announced, vaccines remain potent within cold-chain range, and community health workers are compensated predictably, follow-through across multi-dose schedules strengthens.",
        "Sustaining immunisation gains across African communities requires pairing empathetic risk communication with dependable last-mile logistics."
      ],
      corrections: [],
      views: 0
    }
  ],
  publications: [
    {
      id: "pub-01",
      slug: "subnational-primary-healthcare-accountability-brief",
      reportCode: "AHW-PB-2026-01",
      title: "Sub-National Primary Healthcare Accountability: Core Indicators for Civic & Journalism Tracking",
      subtitle: "A practical framework for evaluating facility operational readiness, water and power continuity, and budget transparency.",
      type: "Policy Brief",
      authors: ["AfriHealth Watch Research & Policy Desk"],
      medicalOrPeerReviewer: "AfriHealth Watch Policy & Clinical Review Panel",
      publishedAt: "2026-12-01",
      countryScope: "Nigeria & Pan-African Adaptation",
      regionsCovered: ["National & State Primary Healthcare Systems"],
      tags: ["Health Financing", "Primary Healthcare", "Accountability"],
      workflowStage: "published",
      executiveSummary: "This policy brief outlines a concise, non-partisan indicator framework to help health journalists, researchers, and community health committees assess whether budgeted primary healthcare resources translate into functional 24-hour maternal, child, and preventive services.",
      methodology: "Synthesis of national primary healthcare minimum service standards, public health financing accountability literature, and open budget disclosure benchmarks.",
      keyFindings: [
        "Tracking physical renovation alone obscures operational gaps in power continuity, safe water, and night-duty clinical staffing.",
        "Plain-language facility disbursement disclosures improve coordination between clinic heads and community governance committees.",
        "Low-bandwidth digital reporting formats expand civic participation in sub-national health policy dialogues."
      ],
      policyRecommendations: [
        "Publish timely, accessible quarterly summaries of operational releases to primary healthcare facilities.",
        "Ring-fence routine maintenance lines for vaccine cold-chain, clean water supply, and delivery-room lighting.",
        "Strengthen constructive feedback channels between Ward Development Committees and local health authorities."
      ],
      fileSizeLabel: "Low-Bandwidth Text Brief",
      citationText: "AfriHealth Watch Research & Policy Desk. (2026). Sub-National Primary Healthcare Accountability: Core Indicators for Civic & Journalism Tracking (AHW-PB-2026-01). AfriHealth Watch.",
      downloads: 0
    },
    {
      id: "pub-02",
      slug: "low-bandwidth-public-health-communication-standards",
      reportCode: "AHW-PB-2026-02",
      title: "Designing Public Health Risk Communication for Mobile-First African Audiences",
      subtitle: "Editorial and formatting standards for delivering verified outbreak and prevention guidance across low-bandwidth networks.",
      type: "Policy Paper",
      authors: ["AfriHealth Watch Editorial & Research Desks"],
      medicalOrPeerReviewer: "AfriHealth Watch Policy & Clinical Review Panel",
      publishedAt: "2026-11-20",
      countryScope: "Pan-African",
      regionsCovered: ["Mobile-First & Peri-Urban Communities"],
      tags: ["Health Communication", "Misinformation", "Mobile Accessibility"],
      workflowStage: "published",
      executiveSummary: "During public health emergencies, multi-megabyte PDF advisories rarely reach prepaid mobile-data users as fast as unverified forwarded messages. This paper sets out HTML-first, clearly dated, clinically attributed publishing standards for African health media and advocacy institutions.",
      methodology: "Review of digital risk-communication best practices, mobile web performance constraints on 3G networks, and editorial transparency standards.",
      keyFindings: [
        "Lightweight HTML summaries (<200 KB) with clear publication timestamps dramatically lower data barriers compared with large PDF-only releases.",
        "Visible clinical review attribution and transparent correction logs reinforce institutional credibility.",
        "Pairing concise shareable text dispatches with local-language community radio outreach widens equitable access."
      ],
      policyRecommendations: [
        "Publish all public health advisories and policy briefs in fast-loading HTML alongside compact offline downloads.",
        "Include explicit publication dates, update logs, and medical disclaimers on all public health guidance.",
        "Collaborate with local radio and community health educators to translate verified briefs into major regional languages."
      ],
      fileSizeLabel: "Low-Bandwidth Text Brief",
      citationText: "AfriHealth Watch Editorial & Research Desks. (2026). Designing Public Health Risk Communication for Mobile-First African Audiences (AHW-PB-2026-02). AfriHealth Watch.",
      downloads: 0
    }
  ],
  campaigns: [
    {
      id: "camp-01",
      slug: "functional-primary-healthcare-advocacy",
      title: "Functional Primary Healthcare Watch",
      focusArea: "Maternal, Neonatal & Primary Care Readiness",
      status: "Active Campaign",
      workflowStage: "published",
      summary: "Advocating for reliable power, clean water, essential medicine availability, and supported frontline staffing across primary healthcare facilities.",
      policyTarget: " Ministries of Health, Primary Health Care Agencies & Sub-National Budget Committees",
      keyDemands: [
        "Pair capital clinic renovations with dedicated operational maintenance for solar power and clean water.",
        "Prioritise frontline nurse, midwife, and community health worker welfare and retention.",
        "Expand public transparency around primary healthcare operational funding."
      ],
      latestStatement: {
        title: "Advocacy Note: Primary Healthcare Readiness Must Be Measured Around the Clock",
        date: "2026-12-11",
        excerpt: "Sustainable reductions in maternal and child mortality depend on clinics that remain lit, stocked, and staffed day and night."
      },
      outcomesToDate: [
        "Published open-access primary healthcare accountability indicator brief (AHW-PB-2026-01).",
        "Opened collaborative intake for health reporters, clinicians, and community monitors."
      ],
      countries: ["NG"],
      regions: ["National & State Chapters"],
      supportersCount: 0
    },
    {
      id: "camp-02",
      slug: "clean-water-and-epidemic-preparedness",
      title: "Safe Water & Outbreak Preparedness",
      focusArea: "WASH & Preventable Waterborne Disease Control",
      status: "Active Campaign",
      workflowStage: "published",
      summary: "Highlighting safe municipal and community water infrastructure, sanitation, and early risk communication as core preventive health policy.",
      policyTarget: "Public Health Agencies, Water & Sanitation Authorities, and Community Stakeholders",
      keyDemands: [
        "Prioritise preventive water-point safety and sanitation maintenance ahead of seasonal flood peaks.",
        "Deliver low-bandwidth, plain-language outbreak prevention guidance for families.",
        "Strengthen rapid primary-care hydration and referral readiness."
      ],
      latestStatement: {
        title: "Policy Brief: Safe Water Infrastructure Is Frontline Preventive Medicine",
        date: "2026-11-26",
        excerpt: "Preventive investment in safe neighbourhood water and sanitation averts recurring emergency hospitalisations."
      },
      outcomesToDate: [
        "Established mobile-first outbreak literacy publishing standards (AHW-PB-2026-02)."
      ],
      countries: ["NG"],
      regions: ["Urban & Peri-Urban Communities"],
      supportersCount: 0
    },
    {
      id: "camp-03",
      slug: "responsible-antimicrobial-stewardship",
      title: "Preserve Life-Saving Medicines (AMR Awareness)",
      focusArea: "Antimicrobial Stewardship & Patient Safety",
      status: "Policy Monitoring",
      workflowStage: "published",
      summary: "Promoting public understanding of antimicrobial resistance, completion of prescribed treatments, and affordable primary care diagnostics.",
      policyTarget: "Healthcare Practitioners, Community Dispensers, Health Policymakers & General Public",
      keyDemands: [
        "Improve access to affordable rapid diagnostics at primary care level.",
        "Support frontline pharmacists and clinicians with practical patient-counselling resources.",
        "Advance public health education against self-medication and incomplete antibiotic courses."
      ],
      latestStatement: {
        title: "Public Health Advisory: Protecting Antibiotic Effectiveness for Future Generations",
        date: "2026-12-04",
        excerpt: "Every preserved first-line antibiotic protects newborns, mothers, and surgical patients across Africa."
      },
      outcomesToDate: [
        "Published public health explainer series on AMR and diagnostic affordability."
      ],
      countries: ["NG"],
      regions: ["Pan-African Public Education"],
      supportersCount: 0
    }
  ],
  projects: [
    {
      id: "proj-01",
      slug: "primary-healthcare-accountability-reporting",
      title: "Primary Healthcare Accountability & Solutions Reporting",
      category: "Research Programme",
      status: "Ongoing",
      countryCode: "NG",
      regions: ["Nigeria (Initial Focus)"],
      timeline: "2026 – 2027",
      partners: ["Public Health Practitioners", "Contributing Health Journalists"],
      summary: "Combines evidence-based journalism and structured policy analysis to highlight both systemic bottlenecks and replicable successes in primary healthcare delivery.",
      objectives: [
        "Produce well-researched, clinically reviewed stories on frontline health service delivery.",
        "Translate complex health financing policies into accessible public briefs.",
        "Connect community realities to constructive policy dialogue."
      ],
      verifiedOutcome: "Editorial & policy indicator framework established for Version 1 launch."
    },
    {
      id: "proj-02",
      slug: "emerging-health-writers-and-volunteers-network",
      title: "Health Journalism & Public Health Volunteer Network",
      category: "Capacity Building",
      status: "Ongoing",
      countryCode: "NG",
      regions: ["Pan-African Intake (Starting in Nigeria)"],
      timeline: "Open Intake",
      partners: ["University Students", "Early-Career Health Writers", "Medical & Public Health Volunteers"],
      summary: "Provides structured opportunities for interns, volunteers, and contributing writers to collaborate on verified health reporting, research summaries, and community health awareness.",
      objectives: [
        "Mentor emerging African voices in ethical, fact-checked health communication.",
        "Pair student and early-career contributors with editorial and subject-matter review.",
        "Build state-by-state community health engagement capacity."
      ],
      verifiedOutcome: "Online application and NDPA-compliant onboarding intake active on afrihealthwatch.com.ng."
    },
    {
      id: "proj-03",
      slug: "verified-mobile-health-briefings",
      title: "Mobile-First Public Health Fact Briefings",
      category: "Community Intervention",
      status: "Ongoing",
      countryCode: "NG",
      regions: ["Digital & Community Distribution"],
      timeline: "Ongoing",
      partners: ["Editorial Desk", "Clinical Review Contributors"],
      summary: "Delivers concise, fast-loading preventive health explainers formatted for easy reading and WhatsApp sharing on low-bandwidth mobile connections.",
      objectives: [
        "Counter health misinformation with dated, clinically reviewed guidance.",
        "Keep public health briefs accessible under strict mobile data budgets.",
        "Support community health educators with clear reference material."
      ],
      verifiedOutcome: "Low-bandwidth HTML-first publication pipeline live."
    }
  ],
  team: [
    {
      id: "desk-ed",
      name: "Office of the Executive Director",
      roleTitle: "Executive Leadership & Institutional Oversight",
      group: "Executive Leadership",
      systemRole: "executive_director",
      credentials: "Strategic Governance & Partnerships",
      countryCode: "NG",
      regionName: "Nigeria · Pan-African Mandate",
      bio: "Provides overall strategic direction, institutional governance, partnership approvals, and public accountability oversight for AfriHealth Watch.",
      focusAreas: ["Organisational Strategy", "Institutional Partnerships", "Governance"]
    },
    {
      id: "desk-editorial",
      name: "Editorial & Investigations Desk",
      roleTitle: "Newsroom Commissioning & Fact-Checking",
      group: "Executive Leadership",
      systemRole: "editor",
      credentials: "5-Stage Editorial & Clinical Verification Gate",
      countryCode: "NG",
      regionName: "Central Newsroom",
      bio: "Manages story commissioning, source verification, clinical peer-review coordination, publication approvals, and transparent corrections.",
      focusAreas: ["Health Journalism", "Editorial Standards", "Public Interest Reporting"]
    },
    {
      id: "desk-research",
      name: "Research & Health Policy Desk",
      roleTitle: "Policy Analysis & Open-Access Publications",
      group: "Departmental Leads",
      systemRole: "research_team",
      credentials: "Evidence Synthesis & Policy Briefs",
      countryCode: "NG",
      regionName: "Research Hub",
      bio: "Develops health policy briefs, primary healthcare accountability frameworks, and low-bandwidth public health research publications.",
      focusAreas: ["Health Policy", "Health Financing", "Evidence Translation"]
    },
    {
      id: "desk-comms",
      name: "Advocacy & Communications Desk",
      roleTitle: "Campaigns, Coalitions & Public Engagement",
      group: "Departmental Leads",
      systemRole: "communications_team",
      credentials: "Public Health Campaigns & Media Relations",
      countryCode: "NG",
      regionName: "Communications Hub",
      bio: "Coordinates public health advocacy campaigns, press statements, newsletter dispatches, and volunteer/partner intake.",
      focusAreas: ["Policy Advocacy", "Public Health Literacy", "Stakeholder Engagement"]
    },
    {
      id: "desk-ops",
      name: "Digital Platform & Compliance Desk",
      roleTitle: "Platform Administration & Data Protection",
      group: "Departmental Leads",
      systemRole: "website_admin",
      credentials: "Security, NDPA Compliance & Archiving",
      countryCode: "NG",
      regionName: "Platform Operations",
      bio: "Maintains website reliability, role-based access security, Nigeria Data Protection Act (NDPA) compliance, and organisational data portability.",
      focusAreas: ["Platform Security", "NDPA Data Protection", "Low-Bandwidth Access"]
    },
    {
      id: "desk-chapters",
      name: "State & Regional Coordination Network",
      roleTitle: "Country → Region → Chapter Mobilisation",
      group: "State Coordinators",
      systemRole: "state_coordinator",
      countryCode: "NG",
      regionName: "Nigerian States (Initial Operational Focus)",
      chapterName: "Regional & State Chapter Network",
      bio: "Coordinates state-level community health reporting, local volunteer participation, and grassroots health education across Nigeria, structured for expansion into additional African countries.",
      focusAreas: ["State Chapter Mobilisation", "Community Outreach", "Local Health Reporting"]
    }
  ],
  applications: [],
  enquiries: [],
  subscribers: [],
  auditLog: []
};
