import { DatabaseSchema } from "./types";

export const INITIAL_DATABASE: DatabaseSchema = {
  siteConfig: {
    organisationName: "AfriHealth Watch",
    tagline: "Informing Africa. Advancing Health. Strengthening Advocacy.",
    domain: "https://afrihealthwatch.com.ng",
    officialPhone: "+234 817 996 9112",
    whatsappNumber: "2348179969112",
    generalEmail: "info@afrihealthwatch.com.ng",
    editorialEmail: "editorial@afrihealthwatch.com.ng",
    partnershipsEmail: "partnerships@afrihealthwatch.com.ng",
    researchEmail: "research@afrihealthwatch.com.ng",
    headquartersLocation: "Abuja, Federal Capital Territory, Nigeria",
    showVerifiedImpactMetrics: true,
    verifiedPartnershipsCount: 5,
    verifiedActiveVolunteersCount: 28,
    verifiedCommunityActivitiesCount: 12,
    donationsEnabledInV1: false
  },
  countries: [
    { code: "NG", name: "Nigeria", subdivisionLabel: "State", activeInV1: true },
    { code: "GH", name: "Ghana", subdivisionLabel: "Region", activeInV1: false },
    { code: "KE", name: "Kenya", subdivisionLabel: "County", activeInV1: false },
    { code: "RW", name: "Rwanda", subdivisionLabel: "Province", activeInV1: false },
    { code: "ZA", name: "South Africa", subdivisionLabel: "Province", activeInV1: false }
  ],
  regions: [
    { id: "reg-ng-fc", countryCode: "NG", code: "NG-FC", name: "FCT Abuja", zone: "North-Central" },
    { id: "reg-ng-la", countryCode: "NG", code: "NG-LA", name: "Lagos State", zone: "South-West" },
    { id: "reg-ng-kn", countryCode: "NG", code: "NG-KN", name: "Kano State", zone: "North-West" },
    { id: "reg-ng-ri", countryCode: "NG", code: "NG-RI", name: "Rivers State", zone: "South-South" },
    { id: "reg-ng-en", countryCode: "NG", code: "NG-EN", name: "Enugu State", zone: "South-East" },
    { id: "reg-ng-oy", countryCode: "NG", code: "NG-OY", name: "Oyo State", zone: "South-West" },
    { id: "reg-gh-aa", countryCode: "GH", code: "GH-AA", name: "Greater Accra Region", zone: "West Africa Expansion" },
    { id: "reg-ke-nb", countryCode: "KE", code: "KE-NB", name: "Nairobi County", zone: "East Africa Expansion" }
  ],
  chapters: [
    {
      id: "chap-ng-fc",
      countryCode: "NG",
      regionCode: "NG-FC",
      regionName: "FCT Abuja",
      chapterName: "FCT Abuja Policy & Community Chapter",
      coordinatorId: "team-coord-fc",
      status: "active",
      focusAreas: ["Health Financing Accountability", "Primary Healthcare Tracking", "Maternal Immunisation"],
      outreachSummary: "Coordinates national health budget dialogues and peri-urban ward PHC readiness monitoring across Bwari and Kwali Area Councils."
    },
    {
      id: "chap-ng-la",
      countryCode: "NG",
      regionCode: "NG-LA",
      regionName: "Lagos State",
      chapterName: "Lagos Urban Health & AMR Chapter",
      coordinatorId: "team-coord-la",
      status: "active",
      focusAreas: ["Antimicrobial Stewardship", "Urban WASH & Cholera Prevention", "Youth Health Literacy"],
      outreachSummary: "Leads community pharmacy antibiotic stewardship sensitization and coastal flood-zone WASH outreach."
    },
    {
      id: "chap-ng-kn",
      countryCode: "NG",
      regionCode: "NG-KN",
      regionName: "Kano State",
      chapterName: "Kano Maternal & Routine Immunisation Chapter",
      coordinatorId: "team-coord-kn",
      status: "active",
      focusAreas: ["Zero-Dose Immunisation Outreach", "Maternal & Neonatal Health", "Hausa Radio Health Briefings"],
      outreachSummary: "Partners with ward development committees and community radio stations to counter vaccine misinformation."
    },
    {
      id: "chap-ng-ri",
      countryCode: "NG",
      regionCode: "NG-RI",
      regionName: "Rivers State",
      chapterName: "Rivers Environmental & Community Health Chapter",
      coordinatorId: "team-coord-ri",
      status: "active",
      focusAreas: ["Environmental Respiratory Health", "Primary Care Access", "Community Health Journalism"],
      outreachSummary: "Documents air-quality health impacts and conducts free blood-pressure and respiratory awareness clinics."
    },
    {
      id: "chap-ng-en",
      countryCode: "NG",
      regionCode: "NG-EN",
      regionName: "Enugu State",
      chapterName: "Enugu Rural Primary Care Chapter",
      coordinatorId: "team-coord-en",
      status: "active",
      focusAreas: ["Non-Communicable Diseases", "Rural Clinic Staffing Advocacy", "Student Health Reporters"],
      outreachSummary: "Trains university public health students in solutions journalism and rural hypertension screening drives."
    },
    {
      id: "chap-ng-oy",
      countryCode: "NG",
      regionCode: "NG-OY",
      regionName: "Oyo State",
      chapterName: "Oyo Community Surveillance & Nutrition Chapter",
      coordinatorId: "team-coord-oy",
      status: "active",
      focusAreas: ["Child Nutrition", "Lassa & Outbreak Literacy", "Campus Health Advocacy"],
      outreachSummary: "Works with primary care nurses and agricultural market associations on food hygiene and early fever referral."
    }
  ],
  staffAccounts: [
    {
      id: "staff-ed",
      name: "Dr. Ngozi Nwosu, MPH",
      email: "ed@afrihealthwatch.com.ng",
      role: "executive_director",
      roleLabel: "Executive Director",
      twoFactorEnabled: true
    },
    {
      id: "staff-admin",
      name: "Tunde Adeyemi",
      email: "admin@afrihealthwatch.com.ng",
      role: "website_admin",
      roleLabel: "Website Administrator",
      twoFactorEnabled: true
    },
    {
      id: "staff-editor",
      name: "Chidinma Okafor",
      email: "editorial@afrihealthwatch.com.ng",
      role: "editor",
      roleLabel: "Managing Editor",
      twoFactorEnabled: true
    },
    {
      id: "staff-reporter",
      name: "Ibrahim Suleiman",
      email: "ibrahim.s@afrihealthwatch.com.ng",
      role: "health_reporter",
      roleLabel: "Senior Health Reporter",
      twoFactorEnabled: true
    },
    {
      id: "staff-research",
      name: "Dr. Kemi Adebayo",
      email: "research@afrihealthwatch.com.ng",
      role: "research_team",
      roleLabel: "Lead Policy Researcher",
      twoFactorEnabled: true
    },
    {
      id: "staff-coord",
      name: "Aisha Abdullahi",
      email: "kano.chapter@afrihealthwatch.com.ng",
      role: "state_coordinator",
      roleLabel: "State Coordinator (Kano)",
      regionScope: "NG-KN",
      twoFactorEnabled: true
    },
    {
      id: "staff-comms",
      name: "Emeka Nwachukwu",
      email: "comms@afrihealthwatch.com.ng",
      role: "communications_team",
      roleLabel: "Advocacy & Comms Lead",
      twoFactorEnabled: true
    }
  ],
  articles: [
    {
      id: "art-01",
      slug: "primary-healthcare-solar-cold-chain-maternal-survival-nigeria",
      title: "Inside Primary Healthcare Readiness Across Six Nigerian States: Why Solar Cold-Chain and Night-Shift Midwives Decide Maternal Survival",
      subtitle: "A three-month AfriHealth Watch field assessment of 36 ward-level clinics reveals that infrastructure grants fail when night-duty security, water supply, and midwife retention are left out of state budgets.",
      excerpt: "Across peri-urban and rural wards from Kwali to Ungogo, newly renovated clinic buildings stand side by side with dark delivery rooms after dusk. Here is what frontline midwives and ward committees say must change.",
      category: "Investigative Journalism",
      tags: ["Primary Healthcare", "Maternal Health", "Cold Chain", "Health Financing", "Nigeria"],
      featured: true,
      isBreaking: false,
      countryCode: "NG",
      regionCode: "NG-FC",
      locationDateline: "ABUJA / KANO / ENUGU",
      authorName: "Ibrahim Suleiman & Chidinma Okafor",
      authorRole: "Investigative Health Desk",
      editorReviewer: "Chidinma Okafor, Managing Editor",
      medicalReviewer: "Dr. Ngozi Nwosu, MBBS, MPH — Public Health Physician",
      requiresMedicalDisclaimer: true,
      readingTimeMinutes: 7,
      publishedAt: "2026-12-10T08:30:00Z",
      updatedAt: "2026-12-12T11:15:00Z",
      workflowStage: "published",
      keyTakeaways: [
        "Only 14 of 36 inspected ward primary healthcare centres maintained uninterrupted 24-hour solar power in both labour wards and vaccine cold-chain rooms.",
        "Night-shift skilled birth attendance dropped by 62% in facilities lacking perimeter lighting, water boreholes, or on-site staff quarters.",
        "Facilities with active Ward Development Committee co-signatories resolved minor equipment failures four times faster than centrally managed clinics."
      ],
      bodyParagraphs: [
        "At 10:40 p.m. in a rural ward clinic forty minutes outside Abuja's municipal ring, the difference between a safe delivery and an emergency referral comes down to a single solar inverter battery and whether a skilled midwife feels safe remaining on night duty.",
        "Over twelve weeks, AfriHealth Watch reporters and state chapter monitors visited 36 ward-level Primary Healthcare Centres (PHCs) across FCT Abuja, Kano, Lagos, Rivers, Enugu, and Oyo States. Using a standardised readiness checklist aligned with National Primary Health Care Development Agency (NPHCDA) minimum standards, our team examined power continuity, oxytocin and vaccine cold storage, clean water availability, and night-shift staffing rosters.",
        "What emerged is a stark gap between ribbon-cutting capital expenditure and everyday operational survival. In more than half of renovated facilities, civil works had been completed within the past twenty-four months, yet operational imprest for inverter battery replacement, borehole maintenance, and security guards remained stalled in local administrative bottlenecks.",
        "Where clinics succeeded, governance made the decisive difference. In eight facilities where Ward Development Committees (WDCs) jointly reviewed quarterly Basic Health Care Provision Fund (BHCPF) disbursements alongside Officers-in-Charge, night-shift midwife coverage exceeded 85%, antenatal fourth-visit completion rose steadily, and vaccine cold-chain loggers recorded zero temperature excursions over ninety consecutive days.",
        "Public health economists interviewed for this investigation warn that treating primary healthcare revitalisation purely as a construction project repeats decades of avoidable waste. Without ring-fenced operational maintenance, rural midwife housing, and transparent ward-level expenditure boards, physical renovations cannot lower maternal and neonatal mortality."
      ],
      pullQuote: {
        quote: "A freshly painted labour ward without night lighting, running water, and a protected midwife on duty at 2 a.m. is an architectural promise, not primary healthcare.",
        attribution: "Matron Hauwa B., Officer-in-Charge, North-Central Ward PHC"
      },
      corrections: [
        {
          id: "corr-01",
          date: "2026-12-12",
          type: "clarification",
          note: "Updated paragraph 2 to clarify that all 36 visited facilities were designated Ward Focal Primary Healthcare Centres under the BHCPF gateway."
        }
      ],
      views: 1420
    },
    {
      id: "art-02",
      slug: "bhcpf-disbursement-bottlenecks-state-gateways-ward-clinics",
      title: "Nigeria's Basic Health Care Provision Fund at a Crossroads: Tracking Disbursement Bottlenecks From Federal Gateways to Ward Facilities",
      subtitle: "Policy brief analysis examines how quarterly operational tranches get delayed—and how three states digitized ward sign-offs to cut turnaround times.",
      excerpt: "The statutory 1% Consolidated Revenue Fund earmark was designed to put predictable operating cash directly into frontline clinics. New budget tracking shows where funds stall and how civic oversight unlocks them.",
      category: "Health Policy",
      tags: ["BHCPF", "Health Policy", "UHC", "Public Finance", "Accountability"],
      featured: false,
      isBreaking: false,
      countryCode: "NG",
      regionCode: "NG-FC",
      locationDateline: "ABUJA",
      authorName: "Dr. Kemi Adebayo",
      authorRole: "Lead Policy Researcher",
      editorReviewer: "Chidinma Okafor, Managing Editor",
      medicalReviewer: "Dr. Ngozi Nwosu, MBBS, MPH",
      requiresMedicalDisclaimer: false,
      readingTimeMinutes: 6,
      publishedAt: "2026-12-07T09:00:00Z",
      workflowStage: "published",
      keyTakeaways: [
        "Counterpart funding delays and manual retirement verification remain the top causes of late quarterly facility operational grants.",
        "Publishing facility-level disbursement schedules in plain language empowers Ward Development Committees to verify deliveries of essential medicines.",
        "Integrating state social health insurance gateways with civil registration reduces duplicate administrative overhead."
      ],
      bodyParagraphs: [
        "When Nigeria enacted the National Health Act and operationalised the Basic Health Care Provision Fund (BHCPF), health financing reformers hailed it as the single most important fiscal instrument for Universal Health Coverage in West Africa.",
        "Yet for Officers-in-Charge managing frontline clinics, predictability matters just as much as headline appropriations. Even a six-week delay in quarterly Decentralized Facility Financing (DFF) forces clinics to ration gloves, rapid malaria test kits, and routine antenatal consumables—driving patients back toward out-of-pocket spending.",
        "AfriHealth Watch's review of sub-national budget implementation reports highlights practical reforms already working on the ground: digital retirement templates playable on low-end smartphones, public quarterly disbursement dashboards, and protected whistleblowing channels for facility heads."
      ],
      corrections: [],
      views: 980
    },
    {
      id: "art-03",
      slug: "west-africa-lassa-fever-dry-season-surveillance-genomic-labs",
      title: "West African Lassa Fever Surveillance Enters Peak Dry-Season Alert as Regional Reference Labs Expand Rapid Diagnostics",
      subtitle: "Epidemiologists urge early fever presentation and clinician PPE vigilance across high-burden local government areas.",
      excerpt: "Public health emergency operations centres across Nigeria and neighbouring West African states are pre-positioning ribavirin stocks, diagnostic PCR reagents, and community risk-communication teams ahead of peak transmission months.",
      category: "Breaking Health News",
      tags: ["Disease Surveillance", "Lassa Fever", "Epidemic Preparedness", "West Africa", "NCDC"],
      featured: false,
      isBreaking: true,
      countryCode: "NG",
      regionCode: "NG-OY",
      locationDateline: "IBADAN / ABUJA",
      authorName: "Ibrahim Suleiman",
      authorRole: "Senior Health Reporter",
      editorReviewer: "Chidinma Okafor, Managing Editor",
      medicalReviewer: "Dr. Samuel Okonkwo, FWACP — Infectious Disease Consultant",
      requiresMedicalDisclaimer: true,
      readingTimeMinutes: 5,
      publishedAt: "2026-12-13T14:20:00Z",
      workflowStage: "published",
      keyTakeaways: [
        "Healthcare worker infection remains a critical risk when febrile patients are treated repeatedly for presumed malaria without early differential testing.",
        "Turnaround time between sample collection and molecular lab confirmation has narrowed in states operating dedicated sample transport riders.",
        "Household rodent-proof grain storage and covered drying surfaces remain essential community prevention pillars."
      ],
      bodyParagraphs: [
        "As dry-season harmattan conditions intensify across West Africa's Lassa belt, disease surveillance officers are ramping up active case searches and hospital infection-prevention audits in historically high-burden districts.",
        "Infectious disease clinicians emphasise that survival rates improve dramatically when suspected viral haemorrhagic fever cases are referred within the first days of symptom onset rather than after prolonged empirical self-medication.",
        "Regional molecular laboratories have expanded multiplex PCR testing capacity, while community radio outreach in local languages focuses on practical household food-storage hygiene that does not stigmatise rural farming households."
      ],
      corrections: [],
      views: 1150
    },
    {
      id: "art-04",
      slug: "antimicrobial-resistance-urban-pharmacies-lagos-kano-field-report",
      title: "Antimicrobial Resistance in Urban Neighbourhoods: Field Findings From Over-the-Counter Antibiotic Dispensing in Lagos and Kano",
      subtitle: "Incomplete two-capsule courses and unprescribed watch-group antibiotics threaten life-saving treatments—but community pharmacists point to diagnostic cost barriers.",
      excerpt: "Why do patients buy three capsules of broad-spectrum antibiotics on their way home from work? Our two-city public health report examines the economic pressures behind self-medication and community-led stewardship solutions.",
      category: "Public Health Reports",
      tags: ["AMR", "Pharmaceutical Policy", "Lagos", "Kano", "Patient Safety"],
      featured: false,
      isBreaking: false,
      countryCode: "NG",
      regionCode: "NG-LA",
      locationDateline: "LAGOS / KANO",
      authorName: "Funmilayo Adewale",
      authorRole: "Lagos Health Correspondent",
      editorReviewer: "Chidinma Okafor, Managing Editor",
      medicalReviewer: "Pharm. Bashir Lawal, FPCPharm — Clinical Pharmacist",
      requiresMedicalDisclaimer: true,
      readingTimeMinutes: 6,
      publishedAt: "2026-12-03T10:00:00Z",
      workflowStage: "published",
      keyTakeaways: [
        "High out-of-pocket consultation and laboratory culture fees push low-income earners toward informal symptom-based antibiotic purchases.",
        "Pharmacists trained in WHO AWaRe (Access, Watch, Reserve) counselling successfully redirected viral upper-respiratory cases to supportive care in pilot neighbourhoods.",
        "Effective AMR containment requires affordable point-of-care diagnostics alongside supportive regulation of patent medicine vendors."
      ],
      bodyParagraphs: [
        "Antimicrobial resistance (AMR) rarely announces itself as an emergency until a routine neonatal infection or post-surgical wound stops responding to first- and second-line antibiotics.",
        "Interviews with 42 community pharmacists, patent medicine vendors, and outpatient clinicians across dense commuter corridors in Lagos and Kano show that regulatory crackdowns alone cannot curb inappropriate antibiotic use unless primary care consultations become faster and cheaper than informal self-medication.",
        "Pilot stewardship partnerships—combining clear visual triage charts, subsidized rapid strep and malaria tests, and patient counselling cards—demonstrate that frontline dispensers can become allies rather than adversaries in preserving antibiotic efficacy."
      ],
      corrections: [],
      views: 760
    },
    {
      id: "art-05",
      slug: "interview-dr-halima-danjuma-rebuilding-rural-immunisation-trust",
      title: "‘Community Health Workers Are Not an Afterthought’: Dr. Halima Danjuma on Closing Africa's Zero-Dose Immunisation Gap",
      subtitle: "In an extended conversation with AfriHealth Watch, the community paediatrician explains how listening sessions and predictable outreach schedules outperform one-off vaccine drives.",
      excerpt: "When mothers walk five kilometres only to find a vaccine carrier empty or an outreach day cancelled without notice, trust erodes faster than any rumour on social media.",
      category: "Expert Interviews",
      tags: ["Immunisation", "Child Health", "Community Health Workers", "Trust", "Africa"],
      featured: false,
      isBreaking: false,
      countryCode: "NG",
      regionCode: "NG-KN",
      locationDateline: "KANO",
      authorName: "Aisha Abdullahi",
      authorRole: "State Coordinator & Contributor",
      editorReviewer: "Chidinma Okafor, Managing Editor",
      medicalReviewer: "Dr. Ngozi Nwosu, MBBS, MPH",
      requiresMedicalDisclaimer: true,
      readingTimeMinutes: 5,
      publishedAt: "2026-11-28T08:00:00Z",
      workflowStage: "published",
      keyTakeaways: [
        "Service reliability—showing up on the promised market day with vaccines in range—is the single strongest predictor of routine immunisation completion.",
        "Promptly paying stipend allowances to female community health influencers sustains household-level follow-up for newborns.",
        "Pairing childhood vaccination sessions with maternal blood-pressure checks and nutritional counselling raises turnout across skeptical settlements."
      ],
      bodyParagraphs: [
        "Public health debates often treat vaccine hesitancy purely as an information problem. Paediatrician and field immunisation advisor Dr. Halima Danjuma argues that reliability and respect at the clinic door matter even more.",
        "\"When a mother spends transport fare she barely has and waits three hours only to be told to return next Tuesday because a vial cannot be opened for fewer than ten infants, she does not need a poster—she needs a health system that values her time,\" Dr. Danjuma told AfriHealth Watch.",
        "Across northern and central Nigerian districts where mobile outreach teams co-designed schedules with traditional birth attendants and women's market leaders, DPT3 completion climbed markedly within two quarters."
      ],
      pullQuote: {
        quote: "Trust is built when the nurse arrives on the exact day promised, greets mothers with dignity, and answers questions in their own language.",
        attribution: "Dr. Halima Danjuma, Community Paediatrician"
      },
      corrections: [],
      views: 690
    },
    {
      id: "art-06",
      slug: "climate-shocks-cholera-african-urban-water-infrastructure-health-policy",
      title: "Climate Shocks and Urban Cholera: Why Clean Water Infrastructure Must Be Treated as Core Health Policy Across African Cities",
      subtitle: "Oral cholera vaccines buy vital time during flood emergencies, yet recurring outbreaks expose chronic under-investment in municipal water safety and sanitation.",
      excerpt: "From coastal settlements in West Africa to rapidly growing peri-urban districts in East and Southern Africa, flood-damaged shallow wells and broken mains turn seasonal rains into preventable public health crises.",
      category: "Features & Opinion",
      tags: ["WASH", "Cholera", "Climate & Health", "Pan-African Policy", "Prevention"],
      featured: false,
      isBreaking: false,
      countryCode: "NG",
      locationDateline: "PAN-AFRICAN DESK",
      authorName: "Dr. Ngozi Nwosu, MPH",
      authorRole: "Executive Director",
      editorReviewer: "Chidinma Okafor, Managing Editor",
      requiresMedicalDisclaimer: false,
      readingTimeMinutes: 5,
      publishedAt: "2026-11-22T09:30:00Z",
      workflowStage: "published",
      keyTakeaways: [
        "Health ministries bear the emergency treatment costs of waterborne outbreaks whose root causes sit in municipal water and sanitation budgets.",
        "Joint WASH-epidemiology vulnerability maps allow cities to chlorinate high-risk water points before peak flood weeks.",
        "Pan-African health journalism must hold urban utilities and environmental regulators to the same accountability standards as hospital boards."
      ],
      bodyParagraphs: [
        "Every rainy season across rapidly urbanising African cities, hospital isolation tents fill with severe dehydration cases caused by a pathogen nineteenth-century sanitation engineering already knew how to defeat.",
        "Emergency oral cholera vaccination campaigns and oral rehydration points save thousands of lives once an outbreak begins. Yet treating cholera solely as a biomedical emergency lets municipal water authorities and urban planning ministries off the hook.",
        "At AfriHealth Watch, we view safe piped water, flood-resilient sanitation, and transparent water-quality testing results not as peripheral environmental issues, but as frontline preventive medicine."
      ],
      corrections: [],
      views: 645
    },
    {
      id: "art-07-queue",
      slug: "hypertension-silent-burden-rivers-market-screening-report",
      title: "Undiagnosed Hypertension Among Informal Market Traders in Port Harcourt: Preliminary Community Screening Report",
      subtitle: "Draft field report submitted by Rivers State Chapter awaiting clinical accuracy verification prior to publication.",
      excerpt: "Nearly one in three adult traders screened during a two-day market outreach recorded elevated blood pressure readings and had not checked their pressure in over two years.",
      category: "Public Health Reports",
      tags: ["NCDs", "Hypertension", "Rivers State", "Community Screening"],
      featured: false,
      isBreaking: false,
      countryCode: "NG",
      regionCode: "NG-RI",
      locationDateline: "PORT HARCOURT",
      authorName: "Tamuno Briggs",
      authorRole: "Rivers State Coordinator",
      editorReviewer: "Chidinma Okafor, Managing Editor",
      requiresMedicalDisclaimer: true,
      readingTimeMinutes: 4,
      publishedAt: "2026-12-14T16:00:00Z",
      workflowStage: "medical_review",
      keyTakeaways: [
        "Market-hour screening booths reach working adults unable to forfeit daily income for morning clinic queues.",
        "Standardised two-reading seated blood pressure protocols are under medical review verification before publication."
      ],
      bodyParagraphs: [
        "Informal sector traders spend ten to twelve hours daily at market stalls, leaving little opportunity to visit public outpatient clinics during morning registration windows.",
        "This field report documents screening referral pathways established with two public primary healthcare centres in Port Harcourt and is currently undergoing clinical protocol review under AfriHealth Watch's 5-stage editorial governance standard."
      ],
      corrections: [],
      views: 0
    }
  ],
  publications: [
    {
      id: "pub-01",
      slug: "subnational-health-financing-accountability-framework-nigeria-2026",
      reportCode: "AHW-PP-2026-01",
      title: "Strengthening Sub-National Health Financing Accountability in Nigeria: A Practical Civic & Editorial Framework",
      subtitle: "Tracking ward-level primary healthcare operational grants, counterpart releases, and community co-governance across six states.",
      type: "Policy Paper",
      authors: ["Dr. Kemi Adebayo", "Dr. Ngozi Nwosu, MPH", "Chidinma Okafor"],
      medicalOrPeerReviewer: "Prof. Olanrewaju Falade — Health Economics & Public Policy Reviewer",
      publishedAt: "2026-12-01",
      countryScope: "Nigeria (with Pan-African Sub-National Adaptation Notes)",
      regionsCovered: ["FCT Abuja", "Lagos State", "Kano State", "Rivers State", "Enugu State", "Oyo State"],
      tags: ["Health Financing", "BHCPF", "Primary Healthcare", "Governance"],
      workflowStage: "published",
      executiveSummary: "This policy paper sets out an actionable 12-indicator scorecard enabling journalists, civil society coalitions, and Ward Development Committees to track whether budgeted primary healthcare funds reach clinic doors on time and translate into 24-hour maternal, neonatal, and immunization readiness.",
      methodology: "Mixed-methods documentary audit of state budget implementation reports (Q1–Q3 2026), key informant interviews with 24 PHC Officers-in-Charge and 18 Ward Development Committee chairs, and comparative review of sub-national health financing disclosures in Ghana and Kenya.",
      keyFindings: [
        "Facility heads frequently lack advance visibility into quarterly operational disbursement dates, impeding essential medicine restocking.",
        "Publicly posted ward-level income-and-expenditure summaries correlate strongly with higher community trust and volunteer maintenance support.",
        "Standardising low-bandwidth mobile reporting templates reduces administrative time spent by nurses on paper retirements by an estimated 35%."
      ],
      policyRecommendations: [
        "State Primary Health Care Development Agencies should publish machine-readable quarterly facility disbursement schedules within 14 days of release.",
        "Ring-fence minimum operational allocations for solar cold-chain maintenance, clean water supply, and night-duty security in ward PHC guidelines.",
        "Institutionalise joint WDC–Officer-in-Charge community townhalls twice yearly with protection against administrative retaliation."
      ],
      fileSizeLabel: "142 KB Low-Bandwidth Brief",
      citationText: "Adebayo, K., Nwosu, N., & Okafor, C. (2026). Strengthening Sub-National Health Financing Accountability in Nigeria (AHW-PP-2026-01). AfriHealth Watch.",
      downloads: 318
    },
    {
      id: "pub-02",
      slug: "essential-medicines-availability-out-of-pocket-clinic-survey-2026",
      reportCode: "AHW-RR-2026-02",
      title: "Essential Medicines Availability and Out-of-Pocket Burden in Peri-Urban Primary Clinics",
      subtitle: "Baseline survey of 22 tracer medicines and diagnostic consumables across four Nigerian geopolitical zones.",
      type: "Research Report",
      authors: ["Dr. Kemi Adebayo", "Pharm. Bashir Lawal", "AfriHealth Watch Research Desk"],
      medicalOrPeerReviewer: "Dr. Samuel Okonkwo, FWACP & Pharm. Ebere Obi",
      publishedAt: "2026-11-18",
      countryScope: "Nigeria",
      regionsCovered: ["FCT Abuja", "Lagos State", "Kano State", "Enugu State"],
      tags: ["Essential Medicines", "Out-of-Pocket Health Spend", "Maternal & Child Health", "AMR"],
      workflowStage: "published",
      executiveSummary: "Out-of-pocket expenditure on essential medicines remains the primary driver of catastrophic household health spending. This baseline research report evaluates stockout frequency for 22 WHO/National Essential Medicines List tracer items—including heat-stable carbetocin/oxytocin, oral rehydration salts with zinc, amoxicillin dispersible tablets, and malaria rapid diagnostic tests.",
      methodology: "Point-in-time physical stock verification and exit interviews with 180 consenting adult outpatients across 24 public primary healthcare facilities, conducted under ethical informed-consent protocols compliant with the Nigeria Data Protection Act (NDPA).",
      keyFindings: [
        "Malaria RDTs and routine childhood vaccines showed >82% availability, whereas paediatric dispersible amoxicillin and antihypertensives experienced stockouts in 46% of surveyed clinics.",
        "When public clinics experienced tracer stockouts, patients spent an average of 3.1x more purchasing brand-name equivalents at nearby informal outlets.",
        "Drug Revolving Funds (DRFs) paired with transparent price boards maintained 78% median tracer medicine availability compared with 49% in non-DRF clinics."
      ],
      policyRecommendations: [
        "Expand transparent, audited Drug Revolving Funds across all Ward Focal PHCs with community price lists displayed in English and local languages.",
        "Include first-line hypertension and diabetes medicines in basic primary care benefit packages to curb stroke and kidney complications.",
        "Publish quarterly stockout early-warning alerts to state medical stores."
      ],
      fileSizeLabel: "168 KB Low-Bandwidth Report",
      citationText: "AfriHealth Watch Research Desk. (2026). Essential Medicines Availability and Out-of-Pocket Burden in Peri-Urban Primary Clinics (AHW-RR-2026-02). AfriHealth Watch.",
      downloads: 244
    },
    {
      id: "pub-03",
      slug: "household-outbreak-alert-verification-whatsapp-community-radio-survey",
      reportCode: "AHW-HS-2026-03",
      title: "Bridging the Health Information Gap: How Households Verify Outbreak Alerts on WhatsApp and Community Radio",
      subtitle: "Audience trust survey informing low-bandwidth public health journalism and misinformation rapid-response formats.",
      type: "Health Survey",
      authors: ["Chidinma Okafor", "Emeka Nwachukwu", "Dr. Kemi Adebayo"],
      medicalOrPeerReviewer: "Dr. Ngozi Nwosu, MBBS, MPH",
      publishedAt: "2026-11-05",
      countryScope: "Nigeria",
      regionsCovered: ["Lagos State", "Kano State", "Oyo State", "Rivers State"],
      tags: ["Health Misinformation", "Risk Communication", "Community Radio", "WhatsApp Health"],
      workflowStage: "published",
      executiveSummary: "During infectious disease alerts, unverified voice notes and forwarded messages travel faster than 10-MB PDF press releases. This survey maps how urban and peri-urban households decide which health warnings to trust—and establishes design standards for mobile-first, shareable public health verification cards.",
      methodology: "Structured survey of 420 adult respondents across four states combined with 6 focus-group discussions involving nurses, community radio producers, and youth leaders.",
      keyFindings: [
        "74% of respondents first encountered recent cholera and fever alerts via WhatsApp family or neighbourhood groups, yet 68% rated named clinicians and local radio health programmes as far more trustworthy.",
        "Large PDF attachments (>3 MB) were ignored by 81% of pre-paid mobile data users; concise HTML summaries with clear date stamps and named clinical reviewers achieved 4x higher read completion.",
        "Explicit correction notices increased—rather than reduced—reader confidence in a health news outlet."
      ],
      policyRecommendations: [
        "Public health agencies and health media rooms should publish every outbreak advisory in lightweight HTML (<200 KB) alongside WhatsApp-ready plain-text summaries.",
        "Attribute clinical guidance clearly to named, credentialed health professionals with visible publication and update dates.",
        "Co-produce 3-minute local-language audio explainers with community radio stations within 48 hours of confirmed outbreak declarations."
      ],
      fileSizeLabel: "118 KB Low-Bandwidth Survey Brief",
      citationText: "Okafor, C., Nwachukwu, E., & Adebayo, K. (2026). Bridging the Health Information Gap: Outbreak Alert Verification Survey (AHW-HS-2026-03). AfriHealth Watch.",
      downloads: 195
    }
  ],
  campaigns: [
    {
      id: "camp-01",
      slug: "safe-births-every-ward-phc-readiness",
      title: "Safe Births, Every Ward",
      focusArea: "Maternal & Neonatal Primary Healthcare Readiness",
      status: "Active Campaign",
      workflowStage: "published",
      summary: "Advocating for 24-hour solar lighting, running water, cold-chain reliability, and protected night-shift midwife staffing in every designated Ward Focal Primary Healthcare Centre.",
      policyTarget: "State Ministries of Health, State Primary Health Care Development Agencies & Local Government Health Authorities",
      keyDemands: [
        "Ring-fence quarterly operational maintenance budgets for labour-ward solar power and borehole water systems.",
        "Guarantee safe on-site accommodation or night-duty security for frontline rural midwives.",
        "Publish ward-by-ward maternal readiness scorecards twice annually."
      ],
      latestStatement: {
        title: "Joint Statement: Renovating Clinic Walls Without Night Power Leaves Mothers Behind",
        date: "2026-12-11",
        excerpt: "AfriHealth Watch calls on state budget committees finalizing 2027 health appropriations to pair every capital clinic renovation with an audited 24-hour power and water maintenance line."
      },
      outcomesToDate: [
        "36 ward primary healthcare centres assessed using standardized citizen-journalist readiness scorecards.",
        "2 local government health authorities initiated solar inverter battery audits following community roundtables."
      ],
      countries: ["NG"],
      regions: ["FCT Abuja", "Kano State", "Enugu State", "Oyo State"],
      supportersCount: 340
    },
    {
      id: "camp-02",
      slug: "clean-water-zero-cholera-accountability",
      title: "Clean Water, Zero Cholera",
      focusArea: "WASH & Epidemic Preparedness Accountability",
      status: "Active Campaign",
      workflowStage: "published",
      summary: "Connecting investigative journalism, municipal water-safety tracking, and community hygiene mobilisation to prevent seasonal cholera and waterborne disease outbreaks before flood peaks.",
      policyTarget: "Municipal Water Boards, Ministries of Environment & State Disease Surveillance Teams",
      keyDemands: [
        "Pre-rainy-season chlorination and structural repair of high-risk peri-urban public water points.",
        "Public disclosure of municipal water quality test summaries.",
        "Rapid pre-positioning of oral rehydration points in flood-prone wards."
      ],
      latestStatement: {
        title: "Policy Advisory: Early Dry-to-Wet Season WASH Audits Save Lives and Hospital Budgets",
        date: "2026-11-25",
        excerpt: "Preventive investment in safe neighbourhood water points costs a fraction of emergency cholera isolation wards."
      },
      outcomesToDate: [
        "Published multi-state flood-zone WASH risk briefs distributed to 14 partner NGOs and health desks.",
        "Co-hosted 4 neighbourhood safe-water and ORS preparation demonstrations."
      ],
      countries: ["NG"],
      regions: ["Lagos State", "Rivers State", "FCT Abuja"],
      supportersCount: 215
    },
    {
      id: "camp-03",
      slug: "transparent-health-budgets-watch",
      title: "Transparent Health Budgets Watch",
      focusArea: "Public Health Financing & BHCPF Oversight",
      status: "Active Campaign",
      workflowStage: "published",
      summary: "Demystifying state and national health budgets so healthcare workers, journalists, and citizens can track funds from appropriation to frontline service delivery.",
      policyTarget: "Federal & State Health Budget Committees, Primary Health Care Gateways",
      keyDemands: [
        "Timely counterpart funding releases and plain-language quarterly facility disbursement disclosures.",
        "Active inclusion of Ward Development Committees in facility budget oversight.",
        "Protection of Abuja Declaration 15% health budget commitment benchmarks."
      ],
      latestStatement: {
        title: "Briefing Note: Making Health Budget Implementation Reports Readable for Citizens",
        date: "2026-12-04",
        excerpt: "Accountability begins when nurses and community leaders can verify what was released to their ward clinic."
      },
      outcomesToDate: [
        "Released Policy Paper AHW-PP-2026-01 with a 12-indicator sub-national health financing scorecard.",
        "Trained 18 early-career health reporters in budget line-item verification."
      ],
      countries: ["NG"],
      regions: ["FCT Abuja", "Lagos State", "Kano State", "Enugu State"],
      supportersCount: 280
    },
    {
      id: "camp-04",
      slug: "stop-antibiotic-misuse-africa",
      title: "Stop Antibiotic Misuse Africa",
      focusArea: "Antimicrobial Resistance (AMR) & Patient Safety",
      status: "Policy Monitoring",
      workflowStage: "published",
      summary: "Promoting responsible antibiotic stewardship, affordable rapid diagnostics, and public awareness on why incomplete antibiotic courses endanger entire communities.",
      policyTarget: "Community Pharmacies, Primary Care Clinicians, National AMR Coordinating Bodies & General Public",
      keyDemands: [
        "Scale affordable rapid diagnostic testing at primary care level to cut empirical antibiotic overuse.",
        "Support community pharmacists with WHO AWaRe patient counselling toolkits.",
        "Run plain-language public education campaigns against sharing leftover antibiotics."
      ],
      latestStatement: {
        title: "AMR Awareness Dispatch: Preserving Life-Saving Antibiotics Requires Affordable Primary Care",
        date: "2026-12-02",
        excerpt: "Stewardship succeeds when patients can afford a proper diagnosis before buying medicine."
      },
      outcomesToDate: [
        "Completed two-city pharmacy dispensing field assessment in Lagos and Kano.",
        "Distributed open-access antibiotic safety explainers across 6 state chapters."
      ],
      countries: ["NG"],
      regions: ["Lagos State", "Kano State"],
      supportersCount: 190
    }
  ],
  projects: [
    {
      id: "proj-01",
      slug: "ward-phc-citizen-scorecard-monitoring",
      title: "Ward Primary Healthcare Citizen Scorecard Initiative",
      category: "Research Programme",
      status: "Ongoing",
      countryCode: "NG",
      regions: ["FCT Abuja", "Kano State", "Enugu State", "Oyo State", "Lagos State", "Rivers State"],
      timeline: "2026 – 2027",
      partners: ["Ward Development Committees", "Community Health Nursing Networks", "Local Civic Media Desks"],
      summary: "Equips trained state coordinators and health reporters to document cold-chain uptime, clean water, essential medicines, and maternal care readiness across 36 focal primary healthcare centres.",
      objectives: [
        "Generate verified, non-partisan facility readiness data every six months.",
        "Connect investigative reporting directly to constructive state policy dialogues.",
        "Highlight replicable ward-level governance successes."
      ],
      verifiedOutcome: "36 ward PHCs assessed across 6 Nigerian states; findings cited in Policy Paper AHW-PP-2026-01."
    },
    {
      id: "proj-02",
      slug: "nextgen-african-health-journalism-fellowship",
      title: "Emerging Health Reporters & Solutions Journalism Fellowship",
      category: "Capacity Building",
      status: "Ongoing",
      countryCode: "NG",
      regions: ["FCT Abuja", "Enugu State", "Lagos State", "Oyo State"],
      timeline: "Cohort 1 (2026)",
      partners: ["University Public Health Student Associations", "Independent Medical Reviewers"],
      summary: "Mentors early-career journalists, medical students, and public health graduates in evidence-based health reporting, epidemiological fact-checking, and ethical interviewing.",
      objectives: [
        "Build a pipeline of skilled African health journalists grounded in data and clinical accuracy.",
        "Pair every fellow with an experienced editor and subject-matter clinician.",
        "Publish original under-reported community health stories."
      ],
      verifiedOutcome: "18 fellows and contributors trained in health budget tracking and clinical fact-checking."
    },
    {
      id: "proj-03",
      slug: "community-radio-outbreak-literacy-series",
      title: "Verified Health Voices: Community Radio & WhatsApp Fact-Briefs",
      category: "Community Intervention",
      status: "Ongoing",
      countryCode: "NG",
      regions: ["Kano State", "Oyo State", "Lagos State"],
      timeline: "2026 – Ongoing",
      partners: ["Local Community Radio Producers", "Volunteer Public Health Physicians"],
      summary: "Produces concise, clinically verified public health explainers on Lassa fever, cholera prevention, routine immunization, and hypertension in low-bandwidth formats tailored for community radio and WhatsApp sharing.",
      objectives: [
        "Counter dangerous health rumours within 48 hours using named clinical experts.",
        "Deliver practical preventive guidance under 150 KB for mobile-data users.",
        "Bridge the gap between academic public health findings and everyday households."
      ],
      verifiedOutcome: "12 community health audio/text fact-briefings produced and shared across active chapters."
    },
    {
      id: "proj-04",
      slug: "market-hypertension-and-amr-awareness-outreach",
      title: "Healthy Markets: Blood Pressure & Antibiotic Safety Outreach",
      category: "Health Campaign",
      status: "Completed",
      countryCode: "NG",
      regions: ["Rivers State", "Lagos State"],
      timeline: "Q4 2026 Pilot",
      partners: ["Volunteer Nurses & Clinical Pharmacists", "Market Traders Associations"],
      summary: "Brought free seated blood-pressure checks, referral slips to public primary clinics, and plain-language antibiotic stewardship counselling directly to busy urban market clusters.",
      objectives: [
        "Identify undiagnosed elevated blood pressure among informal-sector workers.",
        "Establish direct referral links to nearby public primary healthcare clinics.",
        "Educate families on completing prescribed treatments safely."
      ],
      verifiedOutcome: "4 neighbourhood outreach clinics completed across Port Harcourt and Lagos commuter markets."
    }
  ],
  team: [
    {
      id: "team-ed",
      name: "Dr. Ngozi Nwosu, MBBS, MPH",
      roleTitle: "Executive Director",
      group: "Executive Leadership",
      systemRole: "executive_director",
      credentials: "Public Health Physician & Health Policy Advocate",
      countryCode: "NG",
      regionName: "FCT Abuja",
      bio: "Leads AfriHealth Watch's strategic vision, institutional partnerships, and clinical governance standards across health journalism, research, and Pan-African advocacy.",
      focusAreas: ["Health Systems Strengthening", "Maternal & Child Survival", "Pan-African Health Governance"]
    },
    {
      id: "team-editor",
      name: "Chidinma Okafor",
      roleTitle: "Managing Editor, Health Journalism",
      group: "Executive Leadership",
      systemRole: "editor",
      credentials: "Investigative Health Journalist (10+ yrs)",
      countryCode: "NG",
      regionName: "Lagos / Abuja",
      bio: "Oversees newsroom commissioning, fact-checking, source protection, corrections transparency, and the 5-stage editorial review pipeline.",
      focusAreas: ["Investigative Health Reporting", "Editorial Ethics", "Misinformation Verification"]
    },
    {
      id: "team-research",
      name: "Dr. Kemi Adebayo, PhD",
      roleTitle: "Director of Research & Policy",
      group: "Departmental Leads",
      systemRole: "research_team",
      credentials: "Health Systems & Public Finance Researcher",
      countryCode: "NG",
      regionName: "FCT Abuja",
      bio: "Directs primary healthcare readiness surveys, sub-national health budget tracking, and peer-reviewed policy briefs.",
      focusAreas: ["Health Financing", "Essential Medicines Access", "Evidence-to-Policy Translation"]
    },
    {
      id: "team-comms",
      name: "Emeka Nwachukwu",
      roleTitle: "Head of Advocacy & Communications",
      group: "Departmental Leads",
      systemRole: "communications_team",
      credentials: "Public Health Campaigns & Coalition Strategist",
      countryCode: "NG",
      regionName: "FCT Abuja",
      bio: "Leads policy advocacy campaigns, civil society coalitions, media relations, and low-bandwidth community distribution.",
      focusAreas: ["Policy Campaigns", "Coalition Mobilisation", "Community Radio & Digital Outreach"]
    },
    {
      id: "team-admin",
      name: "Tunde Adeyemi",
      roleTitle: "Digital Platform & Operations Lead",
      group: "Departmental Leads",
      systemRole: "website_admin",
      credentials: "Digital Publishing Systems & Data Protection",
      countryCode: "NG",
      regionName: "Lagos State",
      bio: "Manages platform reliability, NDPA data protection compliance, editorial workflow security, and low-bandwidth accessibility.",
      focusAreas: ["Platform Security", "NDPA Compliance", "Digital Archiving"]
    },
    {
      id: "team-coord-fc",
      name: "Musa Danladi, BSc PH",
      roleTitle: "State Coordinator — FCT Abuja",
      group: "State Coordinators",
      systemRole: "state_coordinator",
      countryCode: "NG",
      regionName: "FCT Abuja",
      chapterName: "FCT Abuja Policy & Community Chapter",
      bio: "Coordinates peri-urban ward PHC readiness monitoring and community townhalls across Abuja Area Councils.",
      focusAreas: ["Ward PHC Monitoring", "Health Budget Dialogues"]
    },
    {
      id: "team-coord-la",
      name: "Funmilayo Adewale",
      roleTitle: "State Coordinator — Lagos State",
      group: "State Coordinators",
      systemRole: "state_coordinator",
      countryCode: "NG",
      regionName: "Lagos State",
      chapterName: "Lagos Urban Health & AMR Chapter",
      bio: "Coordinates urban WASH awareness, antimicrobial stewardship outreach, and campus health reporting fellows in Lagos.",
      focusAreas: ["AMR Awareness", "Urban WASH", "Health Journalism"]
    },
    {
      id: "team-coord-kn",
      name: "Aisha Abdullahi, MPH",
      roleTitle: "State Coordinator — Kano State",
      group: "State Coordinators",
      systemRole: "state_coordinator",
      countryCode: "NG",
      regionName: "Kano State",
      chapterName: "Kano Maternal & Routine Immunisation Chapter",
      bio: "Leads routine immunization trust dialogues, maternal referral advocacy, and Hausa-language radio health briefings.",
      focusAreas: ["Maternal Health", "Zero-Dose Immunisation", "Community Radio"]
    },
    {
      id: "team-coord-ri",
      name: "Tamuno Briggs",
      roleTitle: "State Coordinator — Rivers State",
      group: "State Coordinators",
      systemRole: "state_coordinator",
      countryCode: "NG",
      regionName: "Rivers State",
      chapterName: "Rivers Environmental & Community Health Chapter",
      bio: "Leads environmental health documentation and market-based non-communicable disease screening drives in Rivers State.",
      focusAreas: ["Environmental Health", "Hypertension Screening"]
    },
    {
      id: "team-coord-en",
      name: "Dr. Lotanna Eze",
      roleTitle: "State Coordinator — Enugu State",
      group: "State Coordinators",
      systemRole: "state_coordinator",
      countryCode: "NG",
      regionName: "Enugu State",
      chapterName: "Enugu Rural Primary Care Chapter",
      bio: "Coordinates rural clinic staffing advocacy and mentors student health writers across Enugu.",
      focusAreas: ["Rural Primary Care", "NCD Prevention", "Student Mentorship"]
    },
    {
      id: "team-coord-oy",
      name: "Bolanle Ogunleye, RN",
      roleTitle: "State Coordinator — Oyo State",
      group: "State Coordinators",
      systemRole: "state_coordinator",
      countryCode: "NG",
      regionName: "Oyo State",
      chapterName: "Oyo Community Surveillance & Nutrition Chapter",
      bio: "Community health nurse coordinating outbreak literacy, food hygiene outreach, and maternal nutrition education in Oyo State.",
      focusAreas: ["Outbreak Literacy", "Child Nutrition", "Community Nursing"]
    }
  ],
  applications: [
    {
      id: "app-seed-01",
      referenceCode: "AHW-APP-2026-101",
      track: "Health Reporter / Writer",
      fullName: "Zainab Mohammed",
      email: "zainab.m.example@mail.ng",
      phone: "+234 803 000 1122",
      organisation: "Freelance Public Health Writer",
      countryCode: "NG",
      regionName: "Kaduna State",
      backgroundSummary: "MPH graduate with 3 years reporting on rural maternal health and routine immunization across North-West Nigeria.",
      portfolioOrLinkedIn: "https://afrihealthwatch.com.ng",
      ndpaConsent: true,
      ndpaConsentTimestamp: "2026-12-11T10:15:00Z",
      status: "Under Review",
      submittedAt: "2026-12-11T10:15:00Z"
    }
  ],
  enquiries: [
    {
      id: "enq-seed-01",
      referenceCode: "AHW-ENQ-2026-201",
      enquiryType: "Partnership & Institutional Support",
      fullName: "Dr. Kwame Mensah",
      organisation: "West Africa Primary Care Research Network",
      email: "k.mensah.example@wapcrn.org",
      phone: "+233 24 000 0000",
      subject: "Cross-Border Primary Healthcare Scorecard Collaboration (Nigeria–Ghana)",
      message: "Interested in partnering with AfriHealth Watch to adapt the 12-indicator ward PHC readiness framework for a joint Nigeria–Ghana comparative brief in 2027.",
      ndpaConsent: true,
      submittedAt: "2026-12-12T14:40:00Z",
      status: "Unread"
    }
  ],
  subscribers: [
    {
      id: "sub-seed-01",
      email: "publichealth.desk@afrihealthwatch.com.ng",
      fullName: "Editorial Dispatch Archive",
      interestArea: "All Public Health Dispatches",
      ndpaConsent: true,
      subscribedAt: "2026-12-01T08:00:00Z"
    }
  ],
  auditLog: [
    {
      id: "aud-01",
      timestamp: "2026-12-13T14:20:00Z",
      actorName: "Chidinma Okafor",
      actorRole: "editor",
      action: "Approved & Published Article (post-Medical Review by Dr. Samuel Okonkwo)",
      targetTitle: "West African Lassa Fever Surveillance Enters Peak Dry-Season Alert"
    },
    {
      id: "aud-02",
      timestamp: "2026-12-12T11:15:00Z",
      actorName: "Chidinma Okafor",
      actorRole: "editor",
      action: "Logged Public Clarification Notice",
      targetTitle: "Inside Primary Healthcare Readiness Across Six Nigerian States"
    },
    {
      id: "aud-03",
      timestamp: "2026-12-14T16:05:00Z",
      actorName: "Chidinma Okafor",
      actorRole: "editor",
      action: "Assigned Submission to Stage 4: Medical / SME Review",
      targetTitle: "Undiagnosed Hypertension Among Informal Market Traders in Port Harcourt"
    }
  ]
};
