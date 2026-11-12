import { FULL_STATUTE_BY_SECTION } from './dpdpaFullStatute'
// Digital Personal Data Protection Act, 2023 (DPDPA) Multi-Sector Master Module
// Sourced from Official Gazette of India (Act No. 22 of 2023)

export type SectorType = 'HOSPITAL' | 'HOTEL' | 'ENTERPRISE' | 'WEBSITE'

export interface SectorMeta {
  id: SectorType
  label: string
  subLabel: string
  fiduciaryName: string
  principalName: string
  processorName: string
  icon: string
  accentColor: string
  tagline: string
}

export interface DpdpaChapter {
  num: number
  roman: string
  title: string
  sections: number[]
  description: string
}

export interface DpdpaSection {
  num: number
  chapterNum: number
  title: string
  statutorySummary: string
  hospitalContext: string
  category: 'PRELIMINARY' | 'CONSENT & NOTICE' | 'FIDUCIARY DUTIES' | 'CHILD SAFETY' | 'PRINCIPAL RIGHTS' | 'EXEMPTIONS' | 'DPB GOVERNANCE' | 'INQUIRY & POWERS' | 'APPEALS & ADR' | 'PENALTIES' | 'MISCELLANEOUS'
  gazetteRef: string
  statutoryText: string
  illustrations: string[]
  executiveSummary?: string
  keyPrinciples?: string[]
  complianceChecklist?: string[]
  applicableRules?: string[]
}

export interface DpdpaPenalty {
  slNo: number
  sectionRef: string
  breachDescription: string
  maxPenalty: string
  severityLevel: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'STANDARD'
  sectorScenarios: Record<SectorType, string>
}

export interface SectorEntity {
  id: string
  statutoryRole: string
  sectorPersona: string
  icon: string
  color: string
  statutoryDefinition: string
  sectorDuties: string[]
  sectorRights: string[]
}

export interface DataScopeItem {
  id: string
  name: string
  category: 'COVERED' | 'EXEMPTED' | 'EXCLUDED'
  sectionRef: string
  scenario: string
  explanation: string
}

export interface SectorJourneyStep {
  step: number
  title: string
  sectionRef: string
  phaseName: string
  icon: string
  principalAction: string
  fiduciaryObligation: string
  legalTakeaway: string
}

export interface IncidentReportField {
  fieldName: string
  statutoryBasis: string
  sectorDetail: string
  whyRequired: string
}

export interface EnforcementStage {
  stage: number
  title: string
  statutorySection: string
  trigger: string
  procedure: string
  sectorOutcome: string
  accentColor: string
}

export interface ComplianceStageItem {
  stageNumber: number
  stageTitle: string
  timeframe: string
  statutoryRef: string
  summary: string
  keyActions: string[]
  deliverables: string[]
  auditChecklist: string[]
  riskAvoided: string
}

export interface BreachTimelinePhase {
  phaseId: string
  timeRange: string
  hourStart: number
  hourEnd: number
  phaseTitle: string
  statutoryDeadline: string
  priorityLevel: 'IMMEDIATE' | 'CRITICAL' | 'HIGH' | 'MANDATORY' | 'ONGOING'
  leadResponder: string
  actionItems: string[]
  reportingRequirements: string
  evidencePreservation: string
  penalRiskIfMissed: string
}

export const DPDPA_METADATA = {
  actName: 'The Digital Personal Data Protection Act, 2023',
  actNo: 'Act No. 22 of 2023',
  assentDate: '11th August, 2023',
    totalChapters: 9,
  totalSections: 44,
  maxPenaltyCrore: 250,
}

export const SECTORS: SectorMeta[] = [
  {
    id: 'HOSPITAL',
    label: '1. HOSPITAL',
    subLabel: 'Healthcare & Patient Safety',
    fiduciaryName: 'City Hospital (Apex Healthcare)',
    principalName: 'Patient / Lawful Guardian',
    processorName: 'Cloud Pathology Lab & Vision AI CCTV',
    icon: 'local_hospital',
    accentColor: '#3d8b5e',
    tagline: 'Patient health records, ICU trauma consent exceptions, pediatric protection, and hospital CCTV privacy.',
  },
  {
    id: 'HOTEL',
    label: '2. HOTEL',
    subLabel: 'Hospitality, Keycards & Guests',
    fiduciaryName: 'Grand Palace Hotel & Resorts',
    principalName: 'Hotel Guest / Tourist',
    processorName: 'Cloud PMS & Keycard / Lobby CCTV Contractor',
    icon: 'hotel',
    accentColor: '#c49a3c',
    tagline: 'Guest passport check-in, keycard logs, pool & lobby surveillance, Wi-Fi device data, and checkout erasure.',
  },
  {
    id: 'ENTERPRISE',
    label: '3. ENTERPRISE',
    subLabel: 'Workplace, Biometrics & HRMS',
    fiduciaryName: 'Nexus Technologies & Manufacturing',
    principalName: 'Employee / Factory Worker / Candidate',
    processorName: 'Cloud HRMS (Darwinbox) & Server Room CCTV',
    icon: 'corporate_fare',
    accentColor: '#4a7ebb',
    tagline: 'Facial recognition attendance, salary data, corporate espionage safeguards, and resignation erasure.',
  },
  {
    id: 'WEBSITE',
    label: '4. WEBSITE',
    subLabel: 'E-Commerce, Cookies & Apps',
    fiduciaryName: 'KartX Online Marketplace Ltd',
    principalName: 'Online Shopper / App User',
    processorName: 'Payment Gateway (Stripe/Razorpay) & Couriers',
    icon: 'shopping_cart',
    accentColor: '#750d37',
    tagline: 'Tracking cookies, delivery addresses, order fulfillment exemptions, account deletion, and platform blocking.',
  },
]

export const DPDPA_CHAPTERS: DpdpaChapter[] = [
  {
    num: 1,
    roman: 'CHAPTER I',
    title: 'PRELIMINARY',
    sections: [1, 2, 3],
    description: 'Short title, commencement, 28 core definitions (§2), territorial and digital application scope (§3).',
  },
  {
    num: 2,
    roman: 'CHAPTER II',
    title: 'OBLIGATIONS OF DATA FIDUCIARY',
    sections: [4, 5, 6, 7, 8, 9, 10],
    description: 'Grounds for processing, clear notices, valid consent, legitimate uses, security safeguards, child protection, and Significant Data Fiduciaries.',
  },
  {
    num: 3,
    roman: 'CHAPTER III',
    title: 'RIGHTS AND DUTIES OF DATA PRINCIPAL',
    sections: [11, 12, 13, 14, 15],
    description: 'Right to access info, correction and erasure, grievance redressal, right to nominate, and lawful duties of citizens.',
  },
  {
    num: 4,
    roman: 'CHAPTER IV',
    title: 'SPECIAL PROVISIONS',
    sections: [16, 17],
    description: 'Cross-border data transfer restrictions (§16) and statutory exemptions for courts, law enforcement, and emergencies (§17).',
  },
  {
    num: 5,
    roman: 'CHAPTER V',
    title: 'DATA PROTECTION BOARD OF INDIA',
    sections: [18, 19, 20, 21, 22, 23, 24, 25, 26],
    description: 'Establishment of the Board (DPB), qualifications, appointments, terms, vacancies, digital proceedings, and Chairperson powers.',
  },
  {
    num: 6,
    roman: 'CHAPTER VI',
    title: 'POWERS, FUNCTIONS AND PROCEDURE OF BOARD',
    sections: [27, 28],
    description: 'Powers to inquire into breaches, issue urgent mitigation directions, digital-by-design hearings, and Civil Court powers under CPC 1908.',
  },
  {
    num: 7,
    roman: 'CHAPTER VII',
    title: 'APPEAL AND ALTERNATE DISPUTE RESOLUTION',
    sections: [29, 30, 31, 32],
    description: 'Appeals to TDSAT within 60 days, orders executable as civil decrees, mediation (§31), and voluntary undertakings (§32).',
  },
  {
    num: 8,
    roman: 'CHAPTER VIII',
    title: 'PENALTIES AND ADJUDICATION',
    sections: [33, 34],
    description: 'Determining factors for monetary fines and crediting all penalties to the Consolidated Fund of India.',
  },
  {
    num: 9,
    roman: 'CHAPTER IX',
    title: 'MISCELLANEOUS',
    sections: [35, 36, 37, 38, 39, 40, 41, 42, 43, 44],
    description: 'Good faith immunity, power to call info, power to block access for repeat offenders (§37), bar of civil court jurisdiction, rule-making, and IT Act/RTI amendments.',
  },
]

// ── 1. ENTITY ROLES PER SECTOR ──
export const SECTOR_ENTITIES: Record<SectorType, SectorEntity[]> = {
  HOSPITAL: [
    {
      id: 'principal',
      statutoryRole: 'Data Principal (§2(j))',
      sectorPersona: 'The Patient (or Parent/Guardian)',
      icon: 'personal_injury',
      color: '#3d8b5e',
      statutoryDefinition: 'The individual to whom the personal data relates; includes parents of a child or lawful guardian of a person with disability.',
      sectorDuties: [
        'Provide authentic ID at admission; do not impersonate another patient (§15(b))',
        'Do not suppress medical history or forge insurance cards (§15(c))',
        'Do not lodge frivolous complaints against doctors or nurses (§15(d))',
      ],
      sectorRights: [
        'Right to access summary of diagnostic data and labs shared with (§11)',
        'Right to correct mistaken diagnosis entries or erase outdated records (§12)',
        'Right to nominate family member in case of illness, coma, or death (§14)',
        'Right to have hospital DPO address grievances within statutory timeline (§13)',
      ],
    },
    {
      id: 'fiduciary',
      statutoryRole: 'Data Fiduciary (§2(i))',
      sectorPersona: 'City Hospital (The Healthcare Enterprise)',
      icon: 'local_hospital',
      color: '#750d37',
      statutoryDefinition: 'Any entity who alone or with others determines the purpose and means of processing personal data.',
      sectorDuties: [
        'Present clear itemized notice before obtaining patient consent (§5)',
        'Ensure encrypted security safeguards for patient databases and CCTV feeds (§8(5))',
        'Mandatory dual reporting of data breaches to DPB and affected patients (§8(6))',
        'Erase medical data when treatment is done unless law mandates retention (§8(7))',
      ],
      sectorRights: [
        'Process data without prior consent during emergency trauma care (§7(f))',
        'Retain clinical audit records required by medical council regulations (§8(7))',
        'Submit voluntary undertaking to cure security vulnerabilities (§32)',
      ],
    },
    {
      id: 'processor',
      statutoryRole: 'Data Processor (§2(k))',
      sectorPersona: 'Cloud Pathology Lab & Vision AI CCTV',
      icon: 'biotech',
      color: '#4a7ebb',
      statutoryDefinition: 'Any person who processes personal data on behalf of a Data Fiduciary.',
      sectorDuties: [
        'Process MRI scans and camera streams strictly under valid contract with City Hospital (§8(2))',
        'Erase diagnostic cache or video clips immediately upon hospital instruction (§8(7)(b))',
        'Assist hospital in investigating security breaches and forensic analysis',
      ],
      sectorRights: ['Receive explicit instructions and lawful processing boundaries from City Hospital'],
    },
    {
      id: 'consent-manager',
      statutoryRole: 'Consent Manager (§2(g))',
      sectorPersona: 'ABDM Health Portal / Digital Health Wallet',
      icon: 'lock_open',
      color: '#3d8b5e',
      statutoryDefinition: 'Interoperable platform registered with the Board to give, manage, and withdraw consent.',
      sectorDuties: [
        'Allow patient to revoke record sharing with outside clinics in real-time (§6(4))',
        'Be strictly accountable to the patient and registered with DPB (§6(8), §6(9))',
      ],
      sectorRights: ['Verify patient authenticity and maintain encrypted consent logs'],
    },
    {
      id: 'board',
      statutoryRole: 'Data Protection Board of India (§18, §27)',
      sectorPersona: 'National Privacy Regulator (DPB Digital Office)',
      icon: 'gavel',
      color: '#c44a4a',
      statutoryDefinition: 'Autonomous statutory body established by Central Government to inquire into breaches and impose penalties.',
      sectorDuties: [
        'Operate as an independent, paperless "Digital Office" (§28(1))',
        'Issue urgent mitigation directives when hospital patient data is exposed (§27(1)(a))',
        'Adjudicate penalties up to ₹250 Crore for cybersecurity negligence (§33)',
      ],
      sectorRights: ['Civil Court powers to summon hospital directors and inspect databases (§28(7))'],
    },
    {
      id: 'tribunal',
      statutoryRole: 'Appellate Tribunal (§2(a), §29)',
      sectorPersona: 'TDSAT (Telecom Disputes Settlement & Appellate Tribunal)',
      icon: 'account_balance',
      color: '#88888c',
      statutoryDefinition: 'Appellate authority to hear appeals against DPB orders.',
      sectorDuties: ['Hear appeals filed by hospital or patients within 60 days of DPB order (§29(2))'],
      sectorRights: ['Orders executable with the full legal authority of a civil court decree (§30)'],
    },
  ],

  HOTEL: [
    {
      id: 'principal',
      statutoryRole: 'Data Principal (§2(j))',
      sectorPersona: 'The Hotel Guest / Tourist',
      icon: 'luggage',
      color: '#c49a3c',
      statutoryDefinition: 'The individual staying at or booking the hotel, whose passport, payment, and room history are recorded.',
      sectorDuties: [
        'Provide genuine ID (Passport / Aadhaar) at reception check-in (§15(e))',
        'Do not impersonate another guest or use stolen credit card details (§15(b))',
        'Do not register false complaints to extort complimentary stays (§15(d))',
      ],
      sectorRights: [
        'Right to receive itemized notice explaining why ID is collected (§5)',
        'Right to request deletion of ID scans and billing cards after checkout (§12)',
        'Right to nominate a family member to manage loyalty points upon death (§14)',
        'Right to grievance redressal with the Hotel DPO for unconsented marketing (§13)',
      ],
    },
    {
      id: 'fiduciary',
      statutoryRole: 'Data Fiduciary (§2(i))',
      sectorPersona: 'Grand Palace Hotel & Resorts',
      icon: 'hotel',
      color: '#750d37',
      statutoryDefinition: 'The hotel enterprise that determines why guest data is collected (lodging, security, billing).',
      sectorDuties: [
        'Provide notice in English or regional languages; no auto-checked spa marketing (§5)',
        'Ensure encrypted storage of keycard logs, guest folios, and CCTV camera feeds (§8(5))',
        'Mandatory reporting to DPB and guests if guest database or room logs are breached (§8(6))',
        'Delete guest ID copies once statutory tax/police retention periods expire (§8(7))',
      ],
      sectorRights: [
        'Process guest data without consent if a guest suffers a pool drowning medical emergency (§7(f))',
        'Share guest Form C details with Foreigners Regional Registration Office under law (§17(1)(b))',
      ],
    },
    {
      id: 'processor',
      statutoryRole: 'Data Processor (§2(k))',
      sectorPersona: 'Cloud PMS & Keycard Access Vendor',
      icon: 'vpn_key',
      color: '#4a7ebb',
      statutoryDefinition: 'The third-party software provider handling room keycard encoding and billing on hotel’s behalf.',
      sectorDuties: [
        'Operate strictly under contract; do not sell guest travel habits to third parties (§8(2))',
        'Wipe room access timestamps and digital keycard caches upon contract termination',
      ],
      sectorRights: ['Receive verified room booking directives from Grand Palace Hotel'],
    },
    {
      id: 'consent-manager',
      statutoryRole: 'Consent Manager (§2(g))',
      sectorPersona: 'Travel & Identity Digital Locker',
      icon: 'wallet',
      color: '#3d8b5e',
      statutoryDefinition: 'Registered interoperable app allowing guests to grant, review, or revoke travel profile sharing.',
      sectorDuties: ['Enable guest to revoke hotel access to passport copies with one tap (§6(4))'],
      sectorRights: ['Verify guest cryptographic identity credentials'],
    },
    {
      id: 'board',
      statutoryRole: 'Data Protection Board of India (§18, §27)',
      sectorPersona: 'National Privacy Regulator (DPB)',
      icon: 'gavel',
      color: '#c44a4a',
      statutoryDefinition: 'Statutory body inquiring into hotel guest database leaks and CCTV privacy violations.',
      sectorDuties: ['Investigate leaks of VIP guest room records, passport scans, and poolside surveillance'],
      sectorRights: ['Summon hotel General Manager and inspect server logs under CPC 1908 (§28(7))'],
    },
    {
      id: 'tribunal',
      statutoryRole: 'Appellate Tribunal (§2(a), §29)',
      sectorPersona: 'TDSAT Appellate Tribunal',
      icon: 'account_balance',
      color: '#88888c',
      statutoryDefinition: 'Appellate court hearing appeals from hotel management against DPB penalty orders.',
      sectorDuties: ['Review hotel penalty appeals within 60 days (§29)'],
      sectorRights: ['Issue binding decrees enforceable against hotel corporate properties (§30)'],
    },
  ],

  ENTERPRISE: [
    {
      id: 'principal',
      statutoryRole: 'Data Principal (§2(j))',
      sectorPersona: 'Employee / Factory Worker / Job Applicant',
      icon: 'badge',
      color: '#4a7ebb',
      statutoryDefinition: 'The individual working for or applying to the enterprise, whose biometrics, salary, and CCTV movements are processed.',
      sectorDuties: [
        'Furnish authentic academic and PAN credentials during recruitment (§15(e))',
        'Do not impersonate another worker or badge-swap at biometric gates (§15(b))',
        'Do not file malicious complaints to retaliate against performance reviews (§15(d))',
      ],
      sectorRights: [
        'Right to know what employee data is shared with payroll processors and insurers (§11)',
        'Right to correct mistaken bank account or tax PAN numbers in HRMS (§12)',
        'Right to nominate dependents for Provident Fund and gratuity death benefits (§14)',
        'Right to internal grievance redressal with company Data Protection Officer (§13)',
      ],
    },
    {
      id: 'fiduciary',
      statutoryRole: 'Data Fiduciary (§2(i))',
      sectorPersona: 'Nexus Technologies & Manufacturing',
      icon: 'corporate_fare',
      color: '#750d37',
      statutoryDefinition: 'The corporate employer determining purpose and means of workplace data processing.',
      sectorDuties: [
        'Present onboarding privacy notice explaining HRMS tracking and payroll processing (§5)',
        'Implement bank-grade encryption for biometric fingerprint and facial templates (§8(5))',
        'Notify DPB and employees immediately if HRMS or payroll servers are breached (§8(6))',
        'Erase biometric records of departed workers once labour law audit periods close (§8(7))',
      ],
      sectorRights: [
        'Legitimate Use Exemption (§7(i)): Monitor network logs to prevent corporate espionage and IP theft without needing separate consent',
        'Process emergency data during workplace chemical or boiler room accidents (§7(h))',
      ],
    },
    {
      id: 'processor',
      statutoryRole: 'Data Processor (§2(k))',
      sectorPersona: 'Cloud HRMS (Darwinbox) & Server Room CCTV',
      icon: 'cloud_sync',
      color: '#4a7ebb',
      statutoryDefinition: 'Cloud vendors processing employee payroll and facility camera video streams under contract.',
      sectorDuties: [
        'Process salary and attendance data strictly under corporate contract (§8(2))',
        'Erase employee logs and footage immediately upon corporate retention expiry',
      ],
      sectorRights: ['Rely on employer authorization for employee data uploads'],
    },
    {
      id: 'consent-manager',
      statutoryRole: 'Consent Manager (§2(g))',
      sectorPersona: 'National Digital Credentials Locker',
      icon: 'badge',
      color: '#3d8b5e',
      statutoryDefinition: 'Interoperable platform where employees manage verified degree and background check records.',
      sectorDuties: ['Allow employees to grant temporary access to background check agencies'],
      sectorRights: ['Authenticate cryptographic employment verification tokens'],
    },
    {
      id: 'board',
      statutoryRole: 'Data Protection Board of India (§18, §27)',
      sectorPersona: 'National Privacy Regulator (DPB)',
      icon: 'gavel',
      color: '#c44a4a',
      statutoryDefinition: 'Statutory body investigating enterprise worker data leaks and facial recognition abuse.',
      sectorDuties: ['Inquire into unauthorized sale of employee records and workplace surveillance leaks'],
      sectorRights: ['Subpoena enterprise HR servers and interrogate executives under oath (§28(7))'],
    },
    {
      id: 'tribunal',
      statutoryRole: 'Appellate Tribunal (§2(a), §29)',
      sectorPersona: 'TDSAT Appellate Tribunal',
      icon: 'account_balance',
      color: '#88888c',
      statutoryDefinition: 'Appellate authority deciding appeals against DPB rulings on corporate data governance.',
      sectorDuties: ['Hear appeals from enterprise management within 60 days (§29)'],
      sectorRights: ['Execute civil judgments directly attaching company bank accounts (§30)'],
    },
  ],

  WEBSITE: [
    {
      id: 'principal',
      statutoryRole: 'Data Principal (§2(j))',
      sectorPersona: 'Online Shopper / Mobile App User',
      icon: 'shopping_bag',
      color: '#750d37',
      statutoryDefinition: 'The individual shopping on the website or using the app, whose phone, address, and browsing habits are captured.',
      sectorDuties: [
        'Provide genuine delivery address and contact info; do not impersonate others (§15(b))',
        'Do not create fake bot accounts to defraud merchant coupon algorithms (§15(e))',
        'Do not register false chargeback grievances to extort refunds (§15(d))',
      ],
      sectorRights: [
        'Right to clean, transparent cookie/privacy notice without deceptive dark patterns (§5)',
        'Right to withdraw consent from promotional marketing SMS with a single click (§6(4))',
        'Right to permanently delete user account and browsing history ("Right to Forget" - §12)',
        'Right to nominate family heir to inherit store credits and digital wallet balances (§14)',
      ],
    },
    {
      id: 'fiduciary',
      statutoryRole: 'Data Fiduciary (§2(i))',
      sectorPersona: 'KartX Online Marketplace Ltd',
      icon: 'storefront',
      color: '#750d37',
      statutoryDefinition: 'The e-commerce enterprise operating the web platform and determining user data processing.',
      sectorDuties: [
        'Obtain free, unambiguous affirmative consent; no auto-checked subscription boxes (§6(1))',
        'Never track, profile, or serve targeted behavioral ads to children under 18 (§9(3))',
        'Deploy strict database encryption to prevent SQL injection and credential leaks (§8(5))',
        'Intimate both the Board and all affected shoppers immediately upon a data breach (§8(6))',
      ],
      sectorRights: [
        'Fulfill already placed & paid orders even if user withdraws consent post-payment (§6(5) statutory illustration)',
        'Investigate credit card payment fraud and counterfeit goods under law (§17(1)(f))',
      ],
    },
    {
      id: 'processor',
      statutoryRole: 'Data Processor (§2(k))',
      sectorPersona: 'Payment Gateway (Razorpay) & Delivery Fleet',
      icon: 'payments',
      color: '#4a7ebb',
      statutoryDefinition: 'Third-party gateways and courier fleets processing transactions and shipments on KartX’s behalf.',
      sectorDuties: [
        'Process shipping addresses strictly to deliver parcels under binding contract (§8(2))',
        'Erase customer delivery tokens once parcel return/refund windows lapse',
      ],
      sectorRights: ['Receive validated merchant order instructions'],
    },
    {
      id: 'consent-manager',
      statutoryRole: 'Consent Manager (§2(g))',
      sectorPersona: 'Consumer Privacy Dashboard',
      icon: 'tune',
      color: '#3d8b5e',
      statutoryDefinition: 'Interoperable platform where online consumers manage cookie and ad tracking preferences.',
      sectorDuties: ['Provide one-click revocation of third-party advertising tracking (§6(4))'],
      sectorRights: ['Store tamper-proof consumer consent tokens'],
    },
    {
      id: 'board',
      statutoryRole: 'Data Protection Board of India (§18, §27)',
      sectorPersona: 'National Privacy Regulator (DPB)',
      icon: 'gavel',
      color: '#c44a4a',
      statutoryDefinition: 'Regulatory authority investigating e-commerce leaks, dark patterns, and illegal ad tracking.',
      sectorDuties: ['Inquire into mass customer address leaks and predatory children tracking apps'],
      sectorRights: ['Recommend blocking of e-commerce web domain for repeat violations (§37)'],
    },
    {
      id: 'tribunal',
      statutoryRole: 'Appellate Tribunal (§2(a), §29)',
      sectorPersona: 'TDSAT Appellate Tribunal',
      icon: 'account_balance',
      color: '#88888c',
      statutoryDefinition: 'Appellate tribunal reviewing DPB penalty orders against digital platforms.',
      sectorDuties: ['Review appeals filed by e-commerce operators within 60 days (§29)'],
      sectorRights: ['Orders executable as formal civil decrees against platform assets (§30)'],
    },
  ],
}

// ── 2. DATA SCOPE SANDBOX PER SECTOR ──
export const SECTOR_DATA_SCOPE: Record<SectorType, DataScopeItem[]> = {
  HOSPITAL: [
    {
      id: 'ehr',
      name: 'Digital Health Records & Lab Reports',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(i)',
      scenario: 'Blood tests, MRI scans, diagnosis logs, and doctor prescriptions stored in the hospital EHR database.',
      explanation: 'Digital personal data that identifies a living patient. Full consent, notice, and technical security safeguards apply.',
    },
    {
      id: 'cctv',
      name: 'Hospital Corridor & Ward CCTV Feeds',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(i)',
      scenario: 'CCTV surveillance cameras installed in hospital reception, corridors, billing desk, and emergency rooms.',
      explanation: 'Captures identifiable faces and movements. Must have prominent notice boards, restricted access, and reasonable retention limits.',
    },
    {
      id: 'paper-forms',
      name: 'Paper Admission Forms Digitised Later',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(ii)',
      scenario: 'Patient fills out a handwritten physical admission form which staff later scans or types into the computer.',
      explanation: 'Non-digital personal data that is digitised subsequently is explicitly covered under DPDPA 2023.',
    },
    {
      id: 'emergency-icu',
      name: 'Unconscious Trauma Patient in ICU',
      category: 'EXEMPTED',
      sectionRef: 'Section 7(f)',
      scenario: 'An accident victim is brought into ICU unconscious. Doctors immediately check blood group and medical history without prior consent.',
      explanation: 'Legitimate Use Exemption: Life-saving emergency treatment does not require prior consent. Consent can be updated post-stabilization.',
    },
    {
      id: 'epidemic',
      name: 'Mandatory Epidemic / Disease Outbreak Notice',
      category: 'EXEMPTED',
      sectionRef: 'Section 7(g)',
      scenario: 'Hospital reports a cluster of Dengue or COVID cases with patient addresses to the State Health Department.',
      explanation: 'Public Health Exemption: Disease outbreak control and epidemic prevention allow processing without individual consent.',
    },
    {
      id: 'police-court',
      name: 'Police Investigation of Pharmacy Theft',
      category: 'EXEMPTED',
      sectionRef: 'Section 17(1)(c)',
      scenario: 'Police investigate narcotic medication theft and legally requisition CCTV footage of the pharmacy counter.',
      explanation: 'Law Enforcement Exemption: Processing for prevention, detection, or investigation of offences is exempt from consent chapters.',
    },
    {
      id: 'visitor-diary',
      name: 'Patient Attendant Personal Paper Notes',
      category: 'EXCLUDED',
      sectionRef: 'Section 3(c)(i)',
      scenario: 'A family member writes down medicines and doctor advice in their personal pocket diary for home care.',
      explanation: 'Purely Personal / Domestic Purpose: Personal data processed by an individual for household or personal reasons is excluded.',
    },
    {
      id: 'public-vlog',
      name: 'Doctor Public Health Educational Video',
      category: 'EXCLUDED',
      sectionRef: 'Section 3(c)(ii)',
      scenario: 'Hospital chief cardiologist posts an educational video on diet tips on public YouTube channel.',
      explanation: 'Publicly Available Data: Data made publicly available by the individual without confidentiality restriction is not restricted.',
    },
  ],

  HOTEL: [
    {
      id: 'guest-id',
      name: 'Passport & Aadhaar Copies Scanned at Reception',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(ii)',
      scenario: 'Reception desk scans guest passport or Aadhaar card into the hotel Property Management System (PMS).',
      explanation: 'Non-digital identity proof that is digitised subsequently is covered. Hotel must secure files and delete them post-audit retention.',
    },
    {
      id: 'keycard-logs',
      name: 'Electronic Keycard Door Entry Timestamps',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(i)',
      scenario: 'Digital door lock system records every timestamp when a guest swipes their RFID keycard into room 402.',
      explanation: 'Digital personal data linked to an identifiable guest. Access must be restricted and protected against unauthorized surveillance.',
    },
    {
      id: 'lobby-cctv',
      name: 'Hotel Lobby, Elevator & Pool CCTV Cameras',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(i)',
      scenario: 'Security cameras monitoring the lobby entrance, reception counter, elevators, and outdoor swimming pool.',
      explanation: 'Video surveillance in public hotel zones is covered personal data. Requires clear signage and strict role-based access.',
    },
    {
      id: 'pool-medical',
      name: 'Guest Medical Collapse in Swimming Pool',
      category: 'EXEMPTED',
      sectionRef: 'Section 7(f)',
      scenario: 'A hotel guest suffers a heart attack in the pool. Lifeguards and hotel doctor access guest health history to resuscitate.',
      explanation: 'Legitimate Use: Processing for responding to a medical emergency involving a threat to life is fully exempt from consent.',
    },
    {
      id: 'police-form-c',
      name: 'Foreign Tourist Form C Submission to FRRO',
      category: 'EXEMPTED',
      sectionRef: 'Section 17(1)(b)',
      scenario: 'Hotel transmits foreign tourist passport details to immigration authorities as required under the Foreigners Act.',
      explanation: 'Statutory Obligation Exemption: Fulfilling mandatory legal reporting to State instrumentalities is exempt from consent chapters.',
    },
    {
      id: 'luggage-theft',
      name: 'Police Investigation of Luggage Theft in Lobby',
      category: 'EXEMPTED',
      sectionRef: 'Section 17(1)(c)',
      scenario: 'Police requisition 4 hours of lobby CCTV footage to identify a thief who stole a tourist suitcase.',
      explanation: 'Crime Investigation Exemption: Sharing surveillance recordings for investigation of offences does not require guest consent.',
    },
    {
      id: 'guest-selfie',
      name: 'Guest Personal Vacation Photos on Phone',
      category: 'EXCLUDED',
      sectionRef: 'Section 3(c)(i)',
      scenario: 'A tourist takes family pictures in the hotel garden and saves them to their private smartphone gallery.',
      explanation: 'Purely Personal / Domestic Purpose: Personal data processed by individuals for personal reasons is excluded from DPDPA.',
    },
    {
      id: 'tripadvisor',
      name: 'Public Review Posted by Guest on Google Maps',
      category: 'EXCLUDED',
      sectionRef: 'Section 3(c)(ii)',
      scenario: 'A guest writes a detailed public review with photos of the hotel suite on Google Maps and TripAdvisor.',
      explanation: 'Publicly Available Data: Data made publicly available by the Data Principal themselves is not subject to DPDPA restrictions.',
    },
  ],

  ENTERPRISE: [
    {
      id: 'biometric-attend',
      name: 'Fingerprint & Facial Biometric Attendance Logs',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(i)',
      scenario: 'Employees clock in daily using facial recognition terminals installed at the factory turnstiles.',
      explanation: 'Biometric personal data. Enterprise must encrypt biometric templates and secure storage under Section 8(5).',
    },
    {
      id: 'salary-bank',
      name: 'Employee Salary Slips, Tax PAN & Bank Accounts',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(i)',
      scenario: 'Payroll database containing bank account numbers, monthly compensation, and income tax declarations.',
      explanation: 'Highly sensitive financial personal data. Requires strict role-based access and breach intimation protocols.',
    },
    {
      id: 'shopfloor-cctv',
      name: 'Manufacturing Line & Server Room Security CCTV',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(i)',
      scenario: 'High-definition cameras monitoring assembly line productivity and restricted server room access doors.',
      explanation: 'Identifies workers and contractors. Requires employee notice, privacy safeguards, and retention schedules.',
    },
    {
      id: 'trade-secret',
      name: 'Monitoring Email Logs to Prevent IP / Code Theft',
      category: 'EXEMPTED',
      sectionRef: 'Section 7(i)',
      scenario: 'Company security monitors outgoing attachments of a resigning engineer to prevent theft of proprietary source code.',
      explanation: 'Employment Legitimate Use: Section 7(i) permits processing for safeguarding employer from loss, corporate espionage, and IP theft without consent.',
    },
    {
      id: 'gas-leak',
      name: 'Industrial Chemical Leak Emergency Evacuation',
      category: 'EXEMPTED',
      sectionRef: 'Section 7(h)',
      scenario: 'A factory boiler leaks gas. Enterprise security pulls badge location logs to locate 8 trapped workers.',
      explanation: 'Disaster & Safety Exemption: Taking measures to ensure individual safety during disaster does not require prior consent.',
    },
    {
      id: 'labour-court',
      name: 'Submitting Attendance Logs in Labour Tribunal',
      category: 'EXEMPTED',
      sectionRef: 'Section 17(1)(b)',
      scenario: 'Enterprise submits biometric shift logs to a labour tribunal adjudicating an overtime dispute.',
      explanation: 'Judicial Function Exemption: Processing necessary for performance of judicial or quasi-judicial functions is exempt.',
    },
    {
      id: 'personal-chat',
      name: 'Employee Personal WhatsApp Messages during Lunch',
      category: 'EXCLUDED',
      sectionRef: 'Section 3(c)(i)',
      scenario: 'An employee chats with their family on their personal smartphone while on lunch break.',
      explanation: 'Purely Personal / Domestic Purpose: Personal messages on private devices are excluded from the Act.',
    },
    {
      id: 'public-linkedin',
      name: 'Employee Public LinkedIn Profile & Portfolio',
      category: 'EXCLUDED',
      sectionRef: 'Section 3(c)(ii)',
      scenario: 'Software engineer lists their employment history and projects publicly on LinkedIn and GitHub.',
      explanation: 'Publicly Available Data: Data published willingly to the public internet by the individual is outside DPDPA.',
    },
  ],

  WEBSITE: [
    {
      id: 'shipping-address',
      name: 'Customer Shipping Address & Phone Number',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(i)',
      scenario: 'Shopper enters home address and mobile number to receive an e-commerce parcel delivery.',
      explanation: 'Digital personal data. Platform must provide itemized notice, encrypt database, and restrict courier access.',
    },
    {
      id: 'cookies-device',
      name: 'Tracking Cookies, IP Addresses & Device Fingerprints',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(i)',
      scenario: 'Website drops tracking cookies to record browsing history and device screen resolution across sessions.',
      explanation: 'Digital data enabling identification of an individual. Requires affirmative opt-in consent; no pre-checked boxes.',
    },
    {
      id: 'payment-card',
      name: 'Saved Credit Card Tokens & Billing Metadata',
      category: 'COVERED',
      sectionRef: 'Section 3(a)(i)',
      scenario: 'E-commerce wallet stores encrypted tokenized card details for quick 1-click checkout.',
      explanation: 'Financial personal data requiring bank-grade PCI-DSS and Section 8(5) technical safeguards.',
    },
    {
      id: 'order-fulfillment',
      name: 'Delivering an Order After User Withdraws Consent',
      category: 'EXEMPTED',
      sectionRef: 'Section 6(5)',
      scenario: 'Shopper buys a laptop, pays for it, and then immediately deletes their account. Store still processes address to deliver the paid laptop.',
      explanation: 'Statutory Illustration: Section 6(5) expressly clarifies withdrawal of consent does not stop processing for already paid & ordered goods.',
    },
    {
      id: 'chargeback-fraud',
      name: 'Investigating Stolen Credit Card Chargeback Fraud',
      category: 'EXEMPTED',
      sectionRef: 'Section 17(1)(f)',
      scenario: 'Bank flags a fraudulent transaction; marketplace shares buyer IP address with cyber cell to trace fraudster.',
      explanation: 'Financial Institution Default Exemption: Processing for detecting loan or payment fraud is exempt under Section 17.',
    },
    {
      id: 'cybercrime-notice',
      name: 'Complying with Cyber Crime Police 91 CrPC Notice',
      category: 'EXEMPTED',
      sectionRef: 'Section 17(1)(c)',
      scenario: 'Law enforcement serves legal notice requiring order details of an account linked to drug trafficking.',
      explanation: 'Offences Investigation Exemption: Sharing data with law enforcement for criminal prosecution does not need user consent.',
    },
    {
      id: 'offline-wishlist',
      name: 'Shopper Personal Wishlist in Offline Notepad',
      category: 'EXCLUDED',
      sectionRef: 'Section 3(c)(i)',
      scenario: 'A consumer types products they plan to buy next month into an offline text file on their personal laptop.',
      explanation: 'Purely Personal / Domestic Purpose: Personal notes kept offline for private reference are excluded.',
    },
    {
      id: 'public-review',
      name: 'Customer Public Product Review on Store Page',
      category: 'EXCLUDED',
      sectionRef: 'Section 3(c)(ii)',
      scenario: 'A customer writes a 5-star review with their photo praising a pair of running shoes on the public website.',
      explanation: 'Publicly Available Data: Material published publicly by the Data Principal without confidentiality restriction is excluded.',
    },
  ],
}

// ── 3. FIVE-STEP USER JOURNEY PER SECTOR ──
export const SECTOR_JOURNEY_STEPS: Record<SectorType, SectorJourneyStep[]> = {
  HOSPITAL: [
    {
      step: 1,
      title: 'Admission & Clear Notice',
      sectionRef: 'Section 5 & 6',
      phaseName: 'Reception & Registration',
      icon: 'touch_app',
      principalAction: 'Patient arrives at reception, reviews notice on a tablet in their chosen language (e.g. Hindi or English), and provides affirmative consent.',
      fiduciaryObligation: 'Hospital must provide itemized notice of data collected, purpose, withdrawal rights, and DPO grievance contacts. No pre-ticked checkboxes.',
      legalTakeaway: 'Consent must be free, specific, informed, unconditional, and unambiguous with clear affirmative action (§6(1)).',
    },
    {
      step: 2,
      title: 'Pediatric Care & Child Safety',
      sectionRef: 'Section 9',
      phaseName: 'Pediatric OPD',
      icon: 'child_care',
      principalAction: 'Mother brings her 7-year-old child for asthma treatment. Mother provides verifiable parental consent as the lawful guardian.',
      fiduciaryObligation: 'Hospital cannot track, profile, or deliver targeted advertising to the child patient. Data must be handled with heightened safety.',
      legalTakeaway: 'Verifiable consent of parent/guardian is mandatory for minors under 18 years; behavioral monitoring is strictly banned (§9(1)-(3)).',
    },
    {
      step: 3,
      title: 'Diagnostics & Cloud AI CCTV',
      sectionRef: 'Section 8(2) & 8(5)',
      phaseName: 'Laboratory & Radiology',
      icon: 'biotech',
      principalAction: 'Patient undergoes blood tests and MRI scans. Security cameras monitor the sterile pharmacy and corridor entryways.',
      fiduciaryObligation: 'Hospital engages external cloud lab and CCTV AI strictly under contract (§8(2)) and deploys encrypted storage and role-based access (§8(5)).',
      legalTakeaway: 'The hospital remains 100% legally liable for actions of its data processors (§8(1)).',
    },
    {
      step: 4,
      title: 'Rights to Access, Correct & Erase',
      sectionRef: 'Section 11 & 12',
      phaseName: 'Discharge & Post-Care',
      icon: 'rule',
      principalAction: 'Discharged patient logs into patient portal, notices an incorrect insurance ID, corrects it, and asks which outside labs received their records.',
      fiduciaryObligation: 'Hospital must provide a summary of processing activities and partners shared with, update the erroneous data, and erase obsolete caches.',
      legalTakeaway: 'Right to access (§11) and right to correction & erasure (§12) are enforceable statutory rights.',
    },
    {
      step: 5,
      title: 'Nomination & Incapacity Planning',
      sectionRef: 'Section 14',
      phaseName: 'Emergency Surgery Consent',
      icon: 'family_restroom',
      principalAction: 'Before undergoing major surgery, patient formally nominates their spouse in the hospital portal to exercise data rights.',
      fiduciaryObligation: 'Hospital must respect the nominee designation in the event of the patient’s death or medical incapacity (coma, cognitive decline).',
      legalTakeaway: 'Data Principal has the statutory right to nominate any individual to act on their behalf during incapacity or upon death (§14).',
    },
  ],

  HOTEL: [
    {
      step: 1,
      title: 'Online Reservation & Privacy Notice',
      sectionRef: 'Section 5 & 6',
      phaseName: 'Direct Booking Engine',
      icon: 'hotel',
      principalAction: 'Guest books a suite on the hotel website. Reviews plain language notice explaining room billing and identity verification.',
      fiduciaryObligation: 'Grand Palace Hotel cannot pre-tick marketing checkboxes for luxury spa emails or third-party car rental marketing.',
      legalTakeaway: 'Every consent request must be presented in clear, plain language with transparent purpose limitations (§5(1), §6(1)).',
    },
    {
      step: 2,
      title: 'Family Check-in & Minor Pool Club',
      sectionRef: 'Section 9',
      phaseName: 'Front Desk & Kids Club',
      icon: 'child_friendly',
      principalAction: 'Parents check in with their 8-year-old child and enroll them in the resort kids’ pool activity club.',
      fiduciaryObligation: 'Hotel must obtain verifiable parental consent. Strictly barred from profiling children or selling kids’ activity data to advertisers.',
      legalTakeaway: 'Processing personal data of children requires verifiable parental consent; tracking and targeted ads are prohibited (§9(1)-(3)).',
    },
    {
      step: 3,
      title: 'Keycard Access & Lobby CCTV Security',
      sectionRef: 'Section 8(2) & 8(5)',
      phaseName: 'Lobby & Corridor Elevator',
      icon: 'vpn_key',
      principalAction: 'Guest uses RFID keycard to access room and walks past lobby surveillance cameras monitoring building security.',
      fiduciaryObligation: 'Hotel contracts third-party keycard server vendor under strict contract (§8(2)) and encrypts video streams to prevent voyeur leaks.',
      legalTakeaway: 'Data Fiduciary must implement reasonable security safeguards and contracts with processors (§8(2), §8(5)).',
    },
    {
      step: 4,
      title: 'Checkout & Deletion of ID Scans',
      sectionRef: 'Section 11 & 12',
      phaseName: 'Departure & Settlement',
      icon: 'delete_sweep',
      principalAction: 'Guest settles billing, checks out, and submits an erasure request for scanned passport copies and credit card tokens.',
      fiduciaryObligation: 'Hotel must erase temporary ID scans once mandatory statutory tax and police reporting periods expire (§8(7)).',
      legalTakeaway: 'Right to erasure must be honored as soon as the specified purpose is no longer served (§8(7), §12(3)).',
    },
    {
      step: 5,
      title: 'Loyalty Rewards Points Nomination',
      sectionRef: 'Section 14',
      phaseName: 'Hotel Rewards Portal',
      icon: 'loyalty',
      principalAction: 'Frequent guest with 250,000 hotel loyalty points designates their daughter as the nominee in the hotel app.',
      fiduciaryObligation: 'Hotel must transfer or allow the nominee to exercise rewards rights in the event of the guest’s death or physical infirmity.',
      legalTakeaway: 'Data Principal has the statutory right to nominate any individual to exercise rights upon death or incapacity (§14).',
    },
  ],

  ENTERPRISE: [
    {
      step: 1,
      title: 'Job Offer & Onboarding Privacy Notice',
      sectionRef: 'Section 5 & 6',
      phaseName: 'HR Recruitment Onboarding',
      icon: 'assignment_ind',
      principalAction: 'Candidate accepts job offer and reviews detailed notice regarding background checks, salary accounts, and health insurance.',
      fiduciaryObligation: 'Enterprise must provide notice in plain language itemizing what data will be processed and shared with benefits providers.',
      legalTakeaway: 'Notice must precede consent and specify purpose, rights, and DPO contact information (§5).',
    },
    {
      step: 2,
      title: 'Biometric Attendance & Turnstile Gates',
      sectionRef: 'Section 8(5)',
      phaseName: 'Factory & Office Turnstiles',
      icon: 'fingerprint',
      principalAction: 'Worker clocks in each morning using facial recognition turnstiles at the manufacturing plant entrance.',
      fiduciaryObligation: 'Enterprise must store biometric templates in encrypted, salted format and protect against database exfiltration.',
      legalTakeaway: 'Failure to maintain reasonable security safeguards to prevent personal data breach attracts fines up to ₹250 Crore (§8(5)).',
    },
    {
      step: 3,
      title: 'Trade Secrets & Espionage Prevention',
      sectionRef: 'Section 7(i)',
      phaseName: 'IT & Source Code Repositories',
      icon: 'security',
      principalAction: 'Software architect accesses proprietary algorithms; company IT logs code downloads and external device connections.',
      fiduciaryObligation: 'Enterprise processes access logs under Section 7(i) legitimate use without needing individual employee consent.',
      legalTakeaway: 'Section 7(i) allows employers to process data to safeguard against corporate espionage, trade secret theft, and loss without consent.',
    },
    {
      step: 4,
      title: 'Resignation & Biometric Data Erasure',
      sectionRef: 'Section 8(7) & 12',
      phaseName: 'Exit Interview & Full-and-Final',
      icon: 'person_remove',
      principalAction: 'Departing employee completes exit clearance and requests deletion of their facial biometric templates and performance reviews.',
      fiduciaryObligation: 'Enterprise must purge biometric profiles from all turnstiles and servers once statutory employment dispute limitation expires.',
      legalTakeaway: 'Data Fiduciary must cause data processors to erase data when retention is no longer necessary under law (§8(7)).',
    },
    {
      step: 5,
      title: 'Gratuity & Provident Fund Nomination',
      sectionRef: 'Section 14',
      phaseName: 'Employee Benefits Portal',
      icon: 'volunteer_activism',
      principalAction: 'Employee designates their spouse as the nominee for corporate insurance, stock options, and digital records.',
      fiduciaryObligation: 'Enterprise must recognize the nominee to receive records and settle dues in case of the employee’s unfortunate death.',
      legalTakeaway: 'Statutory right of nomination protects family members in the event of death or incapacity of the Data Principal (§14).',
    },
  ],

  WEBSITE: [
    {
      step: 1,
      title: 'Landing Page & Transparent Cookie Banner',
      sectionRef: 'Section 5 & 6',
      phaseName: 'Browsing Homepage',
      icon: 'cookie',
      principalAction: 'Shopper visits KartX website, sees clean banner explaining functional vs advertising cookies, and chooses preferences.',
      fiduciaryObligation: 'KartX must not use dark patterns or pre-ticked checkboxes; withdrawing cookie consent must be as easy as granting it.',
      legalTakeaway: 'Consent must be free, specific, informed, and unambiguous with clear affirmative action; withdrawable with equal ease (§6(1), §6(4)).',
    },
    {
      step: 2,
      title: 'Under-18 Child Privacy Safeguards',
      sectionRef: 'Section 9',
      phaseName: 'Kids & Toy Section',
      icon: 'toys',
      principalAction: 'A 14-year-old student browses school supplies and gaming consoles on the e-commerce mobile app.',
      fiduciaryObligation: 'KartX is strictly forbidden from tracking the child’s browsing behavior or serving targeted video game ads to minors.',
      legalTakeaway: 'Data Fiduciaries shall not undertake tracking or behavioral monitoring of children or targeted advertising directed at children (§9(3)).',
    },
    {
      step: 3,
      title: 'Checkout & Logistics Courier Contracts',
      sectionRef: 'Section 8(2)',
      phaseName: 'Order Fulfillment',
      icon: 'local_shipping',
      principalAction: 'Shopper places order for a laptop. Delivery fleet courier receives name and shipping address to deliver box.',
      fiduciaryObligation: 'KartX engages delivery courier strictly under contract; courier cannot sell customer phone numbers to telemarketers.',
      legalTakeaway: 'A Data Fiduciary may involve a Data Processor only under a valid, legally binding contract (§8(2)).',
    },
    {
      step: 4,
      title: 'Account Closure & Right to be Forgotten',
      sectionRef: 'Section 12',
      phaseName: 'Account Settings',
      icon: 'person_off',
      principalAction: 'Customer closes shopping account, requesting complete erasure of delivery addresses, search history, and card tokens.',
      fiduciaryObligation: 'KartX must erase all marketing profiles and search logs, retaining only tax invoices required by GST laws.',
      legalTakeaway: 'Data Principal has the right to erasure of personal data unless retention is necessary for compliance with tax/statutory law (§12(3)).',
    },
    {
      step: 5,
      title: 'Store Wallet & Digital Assets Nomination',
      sectionRef: 'Section 14',
      phaseName: 'Digital Wallet Dashboard',
      icon: 'account_balance_wallet',
      principalAction: 'Shopper with ₹50,000 in store wallet credits designates their brother as nominee in the e-commerce app.',
      fiduciaryObligation: 'KartX must permit the nominee to access and transfer wallet balances upon the shopper’s death or incapacitation.',
      legalTakeaway: 'Right to nominate ensures seamless succession of digital accounts and monetary credits upon death (§14).',
    },
  ],
}

// ── 4. INCIDENT REPORTING CHECKLIST PER SECTOR ──
export const SECTOR_INCIDENT_CHECKLIST: Record<SectorType, IncidentReportField[]> = {
  HOSPITAL: [
    {
      fieldName: '1. Root Cause & Attack Vector',
      statutoryBasis: 'Section 8(6) & Section 2(u)',
      sectorDetail: 'Specify if leak was phishing, unpatched CCTV DVR vulnerability, or rogue staff export.',
      whyRequired: 'Allows DPB to gauge if basic security safeguards were neglected under Section 8(5).',
    },
    {
      fieldName: '2. Sensitivity of Health Data Compromised',
      statutoryBasis: 'Section 33(2)(b)',
      sectorDetail: 'Patient names, blood groups, HIV/oncology diagnoses, surgical video clips, Aadhaar numbers.',
      whyRequired: 'Determines severity multiplier when assessing statutory penalties.',
    },
    {
      fieldName: '3. Volume & Count of Impacted Patients',
      statutoryBasis: 'Section 33(2)(a)',
      sectorDetail: 'Exact or estimated count: e.g. 12,400 active inpatients and 45,000 historic OPD records.',
      whyRequired: 'Directly influences penalty proportionality and public notification mandates.',
    },
    {
      fieldName: '4. Immediate Mitigation Actions Taken',
      statutoryBasis: 'Section 33(2)(e)',
      sectorDetail: 'Servers isolated within 45 mins, credentials revoked, forensic firm deployed, patches applied.',
      whyRequired: 'Demonstrating prompt proactive mitigation reduces penalty amounts under Section 33(2)(e).',
    },
    {
      fieldName: '5. Patient Protective Advisory & Safety Steps',
      statutoryBasis: 'Section 8(6)',
      sectorDetail: 'Reset portal passwords, beware of scam hospital callers asking for OTPs.',
      whyRequired: 'Ensures patients can shield themselves from secondary fraud or blackmail.',
    },
    {
      fieldName: '6. Hospital DPO Direct Contact Information',
      statutoryBasis: 'Section 8(9)',
      sectorDetail: 'Name, email, and 24/7 dedicated helpline of the Hospital Data Protection Officer.',
      whyRequired: 'Provides an accountable human point of contact for patient grievances.',
    },
  ],

  HOTEL: [
    {
      fieldName: '1. Root Cause & Breach Vector',
      statutoryBasis: 'Section 8(6) & Section 2(u)',
      sectorDetail: 'Specify if breach was hotel Wi-Fi rogue hotspot, cloud PMS credential stuffing, or keycard server exploit.',
      whyRequired: 'Establishes whether hotel failed reasonable security safeguards under Section 8(5).',
    },
    {
      fieldName: '2. Sensitivity of Guest Data Leaked',
      statutoryBasis: 'Section 33(2)(b)',
      sectorDetail: 'Passport scans, credit card folios, VIP room allocations, poolside surveillance video footage.',
      whyRequired: 'Exposes guests to financial fraud, extortion, and severe reputational harm.',
    },
    {
      fieldName: '3. Number of Impacted Guests',
      statutoryBasis: 'Section 33(2)(a)',
      sectorDetail: 'Count of domestic and international tourists affected (e.g. 8,200 guest profiles).',
      whyRequired: 'Drives statutory penalty calculation and cross-border regulatory reporting.',
    },
    {
      fieldName: '4. Containment & Remedial Actions',
      statutoryBasis: 'Section 33(2)(e)',
      sectorDetail: 'PMS database taken offline, compromised keycard encoders reset, network segmented.',
      whyRequired: 'Mitigation speed directly reduces statutory fine tiers under Section 33(2).',
    },
    {
      fieldName: '5. Safety Advisory to Guests',
      statutoryBasis: 'Section 8(6)',
      sectorDetail: 'Advise guests to freeze credit cards, monitor travel accounts, and report phishing.',
      whyRequired: 'Protects tourists against secondary financial exploitation.',
    },
    {
      fieldName: '6. Hotel DPO Direct Contact Details',
      statutoryBasis: 'Section 8(9)',
      sectorDetail: 'Direct email, phone, and concierge desk location of the Hotel Data Protection Officer.',
      whyRequired: 'Enables guests to seek assistance and file immediate redressal claims.',
    },
  ],

  ENTERPRISE: [
    {
      fieldName: '1. Root Cause & Cyber Vector',
      statutoryBasis: 'Section 8(6) & Section 2(u)',
      sectorDetail: 'Insider administrator exfiltration, ransomware on corporate ERP, or exposed S3 bucket.',
      whyRequired: 'Distinguishes between sophisticated cyber warfare and basic enterprise IT negligence.',
    },
    {
      fieldName: '2. Categories of Corporate Data Leaked',
      statutoryBasis: 'Section 33(2)(b)',
      sectorDetail: 'Employee biometric face templates, bank accounts, salary structures, performance appraisals, trade secrets.',
      whyRequired: 'Biometric leakage is irreparable and constitutes critical severity.',
    },
    {
      fieldName: '3. Total Workforce Impact Count',
      statutoryBasis: 'Section 33(2)(a)',
      sectorDetail: 'Number of active employees, factory contract workers, and former alumni affected.',
      whyRequired: 'Determines scale and scope of regulatory investigation.',
    },
    {
      fieldName: '4. Immediate Enterprise Containment',
      statutoryBasis: 'Section 33(2)(e)',
      sectorDetail: 'Enterprise Active Directory reset, biometric turnstiles switched to manual badges, forensic image preserved.',
      whyRequired: 'Demonstrates corporate responsibility to mitigate employee harm.',
    },
    {
      fieldName: '5. Protective Advisory for Workers',
      statutoryBasis: 'Section 8(6)',
      sectorDetail: 'Instructions to lock Aadhaar biometric via UIDAI portal, change corporate SSO passwords.',
      whyRequired: 'Prevents identity theft and unauthorized bank account withdrawals.',
    },
    {
      fieldName: '6. Corporate DPO Helpline & Office',
      statutoryBasis: 'Section 8(9)',
      sectorDetail: 'Enterprise Data Protection Officer email, employee ombudsman portal, and internal extension.',
      whyRequired: 'Ensures workforce has a confidential channel to report suspected identity misuse.',
    },
  ],

  WEBSITE: [
    {
      fieldName: '1. Root Cause & Web Exploit Vector',
      statutoryBasis: 'Section 8(6) & Section 2(u)',
      sectorDetail: 'SQL injection on checkout page, cross-site scripting (XSS), or breached cloud storage bucket.',
      whyRequired: 'Proves whether web application firewall and OWASP security standards were ignored.',
    },
    {
      fieldName: '2. Sensitivity of Customer Data Leaked',
      statutoryBasis: 'Section 33(2)(b)',
      sectorDetail: 'Customer phone numbers, home delivery addresses, purchase histories, saved credit card tokens.',
      whyRequired: 'High risk of physical harassment, targeted scams, and financial extortion.',
    },
    {
      fieldName: '3. Scale & Number of Users Impacted',
      statutoryBasis: 'Section 33(2)(a)',
      sectorDetail: 'Exact count of user accounts exfiltrated (e.g. 500,000 shopper records).',
      whyRequired: 'Mega-breaches trigger maximum deterrent fines under Section 33.',
    },
    {
      fieldName: '4. Technical Mitigation Implemented',
      statutoryBasis: 'Section 33(2)(e)',
      sectorDetail: 'Vulnerable checkout API patched, exposed database shut down, customer sessions invalidated.',
      whyRequired: 'Reduces fine severity by proving immediate technical rectification.',
    },
    {
      fieldName: '5. Direct Advisory to Consumers',
      statutoryBasis: 'Section 8(6)',
      sectorDetail: 'In-app alert and email warning shoppers to reset passwords and beware of fake delivery SMS.',
      whyRequired: 'Direct statutory mandate under Section 8(6) to empower user self-defense.',
    },
    {
      fieldName: '6. E-Commerce DPO Grievance Portal',
      statutoryBasis: 'Section 8(9)',
      sectorDetail: 'Grievance officer email, registered address, and automated ticket tracking portal.',
      whyRequired: 'Mandatory single point of contact for customer privacy complaints.',
    },
  ],
}

// ── 5. SECTOR-SPECIFIC INCIDENT TRIGGERS ──
export const SECTOR_INCIDENT_SCENARIOS: Record<
  SectorType,
  {
    confidentiality: { title: string; scenario: string }
    integrity: { title: string; scenario: string }
    availability: { title: string; scenario: string }
    videoOrTracking: { title: string; scenario: string }
  }
> = {
  HOSPITAL: {
    confidentiality: {
      title: 'Patient Oncology & HIV Diagnoses Leaked',
      scenario: 'Staff member mistakenly emails an unencrypted spreadsheet containing 1,500 cancer patient records to a marketing agency.',
    },
    integrity: {
      title: 'Blood Types & Medication Allergies Tampered',
      scenario: 'A rogue actor or system bug modifies blood groups of 40 ICU surgery patients in the central electronic health records database.',
    },
    availability: {
      title: 'Ransomware Locks ICU Monitoring & Surgical Telemetry',
      scenario: 'Ransomware encrypts hospital servers, blocking doctor access to ventilator telemetry and surgical records during emergency hours.',
    },
    videoOrTracking: {
      title: 'Hospital Ward & Corridor CCTV Feeds Leaked Online',
      scenario: 'Default passwords on hospital IP cameras allow attackers to intercept and stream psychiatric ward video feeds to public forums.',
    },
  },

  HOTEL: {
    confidentiality: {
      title: 'VIP Guest Passport Scans Dumped on Dark Web',
      scenario: 'Hackers breach Grand Palace Hotel’s property management database, leaking 20,000 scanned tourist passports and room numbers.',
    },
    integrity: {
      title: 'Dietary Allergies Altered in Banquet Kitchen System',
      scenario: 'Malicious insider edits peanut and gluten allergy notes for 50 banquet attendees, leading to severe medical reactions.',
    },
    availability: {
      title: 'Ransomware Locks Digital Keycard Encoders at Peak Check-in',
      scenario: 'Ransomware disables the hotel’s keycard encoding servers, locking 1,200 arriving holiday guests out of their hotel rooms.',
    },
    videoOrTracking: {
      title: 'Poolside & Spa Corridor CCTV Streams Intercepted',
      scenario: 'Unsecured surveillance cameras in the resort pool and wellness corridors are accessed by unauthorized third parties.',
    },
  },

  ENTERPRISE: {
    confidentiality: {
      title: 'Rogue Admin Exfiltrates 50,000 Employee Bank Details',
      scenario: 'Disgruntled HR administrator downloads employee salary slips, tax PANs, and performance appraisals to an external flash drive.',
    },
    integrity: {
      title: 'Machinery Safety Sign-off Logs Falsified in ERP',
      scenario: 'Unauthorized credentials are used to modify heavy press maintenance logs, hiding defective safety sensors on the shopfloor.',
    },
    availability: {
      title: 'Ransomware Shuts Down Corporate Payroll on Payday',
      scenario: 'Ransomware knocks out enterprise HRMS servers 2 days before monthly payroll disbursement, affecting 30,000 factory workers.',
    },
    videoOrTracking: {
      title: 'Facial Biometric Attendance Stream Exported Without Consent',
      scenario: 'Enterprise biometric attendance vendor shares raw facial recognition templates with a third-party marketing partner.',
    },
  },

  WEBSITE: {
    confidentiality: {
      title: 'SQL Injection Exposes 500,000 Customer Shipping Addresses',
      scenario: 'Attackers exploit an unpatched vulnerability in KartX checkout portal, dumping customer phone numbers and home addresses online.',
    },
    integrity: {
      title: 'Customer Delivery Addresses Swapped in Transit',
      scenario: 'Cross-site scripting exploit alters delivery destinations for 10,000 high-value electronic orders to unauthorized addresses.',
    },
    availability: {
      title: 'DDoS & Ransomware Shuts Down Checkout Gateway During Festival Sale',
      scenario: 'Massive cyber attack crashes the shopping cart and order database during the year’s highest volume festive sale.',
    },
    videoOrTracking: {
      title: 'Mobile App Secretly Tracks User GPS Location in Background',
      scenario: 'Shopping app collects background geolocation data without user consent and serves targeted ads to minors under 18.',
    },
  },
}

// ── 6. SECTOR-SPECIFIC PENALTY EXAMPLES ──
export const DPDPA_PENALTIES: DpdpaPenalty[] = [
  {
    slNo: 1,
    sectionRef: 'Section 8(5)',
    breachDescription: 'Breach in observing obligation of Data Fiduciary to take reasonable security safeguards to prevent personal data breach.',
    maxPenalty: '₹250 Crore',
    severityLevel: 'CRITICAL',
    sectorScenarios: {
      HOSPITAL: 'Hospital stores unencrypted patient diagnostic scans on open AWS S3 bucket, leading to massive data leak.',
      HOTEL: 'Hotel Wi-Fi router uses default admin passwords, allowing hackers to harvest guest credit card numbers and passport scans.',
      ENTERPRISE: 'Enterprise stores 50,000 employee facial biometric templates in plaintext on an unpatched server.',
      WEBSITE: 'E-commerce platform neglects basic SQL injection flaws, allowing attackers to dump 1,000,000 customer delivery profiles.',
    },
  },
  {
    slNo: 2,
    sectionRef: 'Section 8(6)',
    breachDescription: 'Breach in observing obligation to give the Board or affected Data Principal notice of a personal data breach.',
    maxPenalty: '₹200 Crore',
    severityLevel: 'HIGH',
    sectorScenarios: {
      HOSPITAL: 'Hospital IT suffers ransomware compromising 10,000 patient files, but management conceals it from patients and DPB for months.',
      HOTEL: 'Hotel management discovers passport database exfiltration but pays ransom secretly and conceals breach from guests.',
      ENTERPRISE: 'Company leadership learns of employee payroll database theft but hides it from employees to protect company stock price.',
      WEBSITE: 'Marketplace suffers credential dump of 500,000 accounts and covers it up rather than issuing dual notice under §8(6).',
    },
  },
  {
    slNo: 3,
    sectionRef: 'Section 9',
    breachDescription: 'Breach in observance of additional obligations in relation to children.',
    maxPenalty: '₹200 Crore',
    severityLevel: 'HIGH',
    sectorScenarios: {
      HOSPITAL: 'Hospital app tracks pediatric patients without verifiable parental consent or serves targeted pharmaceutical ads to kids.',
      HOTEL: 'Resort mobile app tracks children’s real-time locations across theme park to serve targeted toy advertisements.',
      ENTERPRISE: 'Recruitment portal for student apprentices under 18 collects biometric data without verifiable parental consent.',
      WEBSITE: 'E-commerce app builds behavioral ad profiles on minors under 18 and serves predatory gaming advertisements.',
    },
  },
  {
    slNo: 4,
    sectionRef: 'Section 10',
    breachDescription: 'Breach in observance of additional obligations of Significant Data Fiduciary (SDF).',
    maxPenalty: '₹150 Crore',
    severityLevel: 'HIGH',
    sectorScenarios: {
      HOSPITAL: 'Large hospital chain designated as Significant Data Fiduciary fails to appoint an India-based DPO or conduct DPIAs.',
      HOTEL: 'Global hotel chain designated as SDF fails to conduct periodic independent data audits or DPIAs.',
      ENTERPRISE: 'Major industrial tech conglomerate fails to appoint an independent data auditor or maintain DPIA records.',
      WEBSITE: 'Mega e-commerce platform processing millions of transactions fails to deploy an India-based DPO or conduct privacy audits.',
    },
  },
  {
    slNo: 5,
    sectionRef: 'Section 15',
    breachDescription: 'Breach in observance of the duties of Data Principal.',
    maxPenalty: '₹10,000',
    severityLevel: 'STANDARD',
    sectorScenarios: {
      HOSPITAL: 'Patient intentionally uses a forged identity document to register or files demonstrably fabricated claims against a doctor.',
      HOTEL: 'Guest registers under a fake passport and skips payment or files fraudulent chargeback claims.',
      ENTERPRISE: 'Job applicant presents forged university degrees and fabricated employment credentials.',
      WEBSITE: 'User creates hundreds of fake bot accounts using stolen phone numbers to defraud seller discount vouchers.',
    },
  },
  {
    slNo: 6,
    sectionRef: 'Section 32',
    breachDescription: 'Breach of any term of voluntary undertaking accepted by the Board.',
    maxPenalty: 'Up to underlying breach fine (e.g. ₹250 Cr)',
    severityLevel: 'CRITICAL',
    sectorScenarios: {
      HOSPITAL: 'Hospital signed written undertaking to install enterprise firewalls and compensate affected patients, but defaulted.',
      HOTEL: 'Hotel committed to purge unconsented guest facial scans within 30 days but continued storing them on keycard servers.',
      ENTERPRISE: 'Company agreed to delete biometric records of departed workers but failed to execute the technical purge.',
      WEBSITE: 'Marketplace signed binding undertaking to remove deceptive checkout dark patterns but kept running hidden fees.',
    },
  },
  {
    slNo: 7,
    sectionRef: 'Residual Provision',
    breachDescription: 'Breach of any other provision of this Act or rules made thereunder.',
    maxPenalty: '₹50 Crore',
    severityLevel: 'MODERATE',
    sectorScenarios: {
      HOSPITAL: 'Hospital fails to provide notice in 8th Schedule regional languages (§5(3)) or refuses patient record erasure without cause.',
      HOTEL: 'Hotel refuses guest requests to correct misspelled billing folios or ignores regional language notice mandates.',
      ENTERPRISE: 'Company fails to maintain grievance redressal records or delays responding to worker access requests beyond deadlines.',
      WEBSITE: 'E-commerce platform fails to provide easily accessible consent withdrawal buttons comparable to opt-in.',
    },
  },
]

export const ENFORCEMENT_PIPELINE: EnforcementStage[] = [
  {
    stage: 1,
    title: 'Breach Occurs & Dual Notice Triggered',
    statutorySection: 'Section 8(6) & Section 2(u)',
    trigger: 'IT detects ransomware or unauthorized exfiltration of personal records.',
    procedure: 'Entity must immediately intimate both the Data Protection Board of India and every impacted individual with the incident report details.',
    sectorOutcome: 'Transparency avoids the ₹200 Crore maximum fine for concealing breaches (§8(6)).',
    accentColor: '#c44a4a',
  },
  {
    stage: 2,
    title: 'DPB Emergency Remedial Directives',
    statutorySection: 'Section 27(1)(a)',
    trigger: 'DPB receives intimation or individual complaint.',
    procedure: 'DPB reviews report and immediately orders emergency containment (e.g. halt compromised API, seal server logs, notify secondary victims).',
    sectorOutcome: 'Entity is legally bound to comply with DPB directions immediately (§27(2)).',
    accentColor: '#750d37',
  },
  {
    stage: 3,
    title: 'Digital Office Inquiry & Civil Powers',
    statutorySection: 'Section 28(1), (5), (7)',
    trigger: 'DPB establishes sufficient grounds to proceed with formal inquiry.',
    procedure: 'Operating as a paperless Digital Office, DPB exercises Civil Court powers (CPC 1908): summons executive under oath, orders server data discovery.',
    sectorOutcome: 'Entity leadership must present evidence, audit trails, and security architectures.',
    accentColor: '#4a7ebb',
  },
  {
    stage: 4,
    title: 'Voluntary Undertaking or Mediation',
    statutorySection: 'Section 31 & Section 32',
    trigger: 'Entity admits security flaw and seeks swift remediation before penalty order.',
    procedure: 'Entity submits a legally binding written undertaking to overhaul cyber defenses, compensate victims, and publish audit results.',
    sectorOutcome: 'Acceptance by DPB creates a legal bar on further inquiry proceedings (§32(4)).',
    accentColor: '#3d8b5e',
  },
  {
    stage: 5,
    title: 'Monetary Penalty Adjudication',
    statutorySection: 'Section 33 & The Schedule',
    trigger: 'Inquiry concludes entity committed significant negligence.',
    procedure: 'DPB evaluates gravity, duration, repetition, and mitigation actions, then issues monetary penalty up to ₹250 Crore credited to Consolidated Fund of India.',
    sectorOutcome: 'Fines are enforceable against corporate assets.',
    accentColor: '#c44a4a',
  },
  {
    stage: 6,
    title: 'Appeal to Appellate Tribunal (TDSAT)',
    statutorySection: 'Section 29 & Section 30',
    trigger: 'Entity or aggrieved individual challenges DPB decision.',
    procedure: 'Appeal filed with TDSAT within 60 days. Tribunal reviews merits and issues order within 6 months. Order is executable as a Civil Court decree.',
    sectorOutcome: 'TDSAT order can confirm, reduce, or overturn DPB findings.',
    accentColor: '#4a7ebb',
  },
  {
    stage: 7,
    title: 'Nuclear Repercussion: Platform Blocking',
    statutorySection: 'Section 37',
    trigger: 'Entity platform is penalized on 2 or more occasions and continues habitual violation.',
    procedure: 'DPB refers matter to Central Government. Govt gives opportunity to be heard and orders ISPs/telecoms to block public access to the platform.',
    sectorOutcome: 'Website or digital app is shut down from public internet.',
    accentColor: '#750d37',
  },
]

const BASE_DPDPA_SECTIONS: Omit<DpdpaSection, 'statutoryText' | 'illustrations' | 'executiveSummary' | 'keyPrinciples' | 'complianceChecklist' | 'applicableRules'>[] = [
  // CHAPTER I
  {
    num: 1,
    chapterNum: 1,
    title: 'Short Title and Commencement',
    statutorySummary: 'Enacts the Digital Personal Data Protection Act, 2023. Takes effect on dates appointed by the Central Government via Official Gazette notifications.',
    hospitalContext: 'All organizations (hospitals, hotels, enterprises, websites) must align digital systems as provisions are notified.',
    category: 'PRELIMINARY',
    gazetteRef: 'Page 1, Gazette No. 25',
  },
  {
    num: 2,
    chapterNum: 1,
    title: 'Definitions (28 Statutory Terms)',
    statutorySummary: 'Defines 28 core terms: Data Principal, Data Fiduciary, Data Processor, personal data, breach, consent manager, automated processing, child, and gain/loss.',
    hospitalContext: 'Classifies customers/patients/workers as Principals, operating companies as Fiduciaries, and cloud tech as Processors.',
    category: 'PRELIMINARY',
    gazetteRef: 'Pages 2-3, Gazette No. 25',
  },
  {
    num: 3,
    chapterNum: 1,
    title: 'Application of Act',
    statutorySummary: 'Applies to processing of digital personal data in India (collected digitally or digitised subsequently) and extraterritorially if offering goods/services to Indians. Excludes personal/domestic data and public data.',
    hospitalContext: 'Covers databases, customer records, and CCTV streams. Excludes private household diaries.',
    category: 'PRELIMINARY',
    gazetteRef: 'Pages 3-4, Gazette No. 25',
  },
  // CHAPTER II
  {
    num: 4,
    chapterNum: 2,
    title: 'Grounds for Processing Personal Data',
    statutorySummary: 'Personal data may be processed only for lawful purposes with consent of the Data Principal or for certain legitimate uses.',
    hospitalContext: 'Processing must be grounded in explicit consent or legitimate uses like employment or life emergencies.',
    category: 'CONSENT & NOTICE',
    gazetteRef: 'Page 4, Gazette No. 25',
  },
  {
    num: 5,
    chapterNum: 2,
    title: 'Notice',
    statutorySummary: 'Every consent request must be preceded or accompanied by a notice explaining what data is collected, purpose, withdrawal rights, and grievance contacts. Must be available in English and 8th Schedule languages.',
    hospitalContext: 'Admission desk, hotel check-in tablet, job offer letter, or website cookie banner must provide transparent notice.',
    category: 'CONSENT & NOTICE',
    gazetteRef: 'Pages 4-5, Gazette No. 25',
  },
  {
    num: 6,
    chapterNum: 2,
    title: 'Consent & Withdrawal',
    statutorySummary: 'Consent must be free, specific, informed, unconditional, and unambiguous with clear affirmative action. Can be withdrawn with equal ease.',
    hospitalContext: 'Users must check active boxes (no pre-ticks) and have one-click options to withdraw consent anytime.',
    category: 'CONSENT & NOTICE',
    gazetteRef: 'Pages 5-6, Gazette No. 25',
  },
  {
    num: 7,
    chapterNum: 2,
    title: 'Certain Legitimate Uses',
    statutorySummary: 'Permits processing without explicit consent for specified situations: voluntary provision, state subsidies, medical emergencies, disasters, and employment purposes (§7(i)).',
    hospitalContext: 'Unconscious ICU trauma victim, corporate espionage prevention, or public disaster safety.',
    category: 'CONSENT & NOTICE',
    gazetteRef: 'Pages 6-7, Gazette No. 25',
  },
  {
    num: 8,
    chapterNum: 2,
    title: 'General Obligations of Data Fiduciary',
    statutorySummary: 'Fiduciary is responsible for processor compliance, must ensure data accuracy, implement technical/organizational safeguards, notify breaches, and establish grievance redressal.',
    hospitalContext: 'Organizations must sign binding contracts with cloud vendors, encrypt databases, and notify breaches under §8(6).',
    category: 'FIDUCIARY DUTIES',
    gazetteRef: 'Pages 7-8, Gazette No. 25',
  },
  {
    num: 9,
    chapterNum: 2,
    title: 'Processing of Personal Data of Children',
    statutorySummary: 'Mandatory verifiable consent of parent/lawful guardian before processing children’s data. Prohibits tracking, behavioral monitoring, or targeted ads directed at children.',
    hospitalContext: 'Pediatric clinics, hotel kids clubs, and e-commerce toy sections cannot track minors or run targeted ads.',
    category: 'CHILD SAFETY',
    gazetteRef: 'Page 8, Gazette No. 25',
  },
  {
    num: 10,
    chapterNum: 2,
    title: 'Additional Obligations of Significant Data Fiduciary',
    statutorySummary: 'Notified Significant Data Fiduciaries must appoint an India-based DPO, engage independent data auditors, and perform periodic Data Protection Impact Assessments (DPIA).',
    hospitalContext: 'Large hospital networks, hotel chains, and major tech platforms must deploy dedicated compliance teams.',
    category: 'FIDUCIARY DUTIES',
    gazetteRef: 'Pages 8-9, Gazette No. 25',
  },
  // CHAPTER III
  {
    num: 11,
    chapterNum: 3,
    title: 'Right to Access Information About Personal Data',
    statutorySummary: 'Data Principal has the right to obtain a summary of personal data processed, processing activities, and identities of all other fiduciaries/processors shared with.',
    hospitalContext: 'Patients, guests, workers, or shoppers can request a full summary of who received their data.',
    category: 'PRINCIPAL RIGHTS',
    gazetteRef: 'Pages 9-10, Gazette No. 25',
  },
  {
    num: 12,
    chapterNum: 3,
    title: 'Right to Correction and Erasure',
    statutorySummary: 'Data Principal has the right to correct inaccurate/misleading data, complete incomplete data, update details, and request erasure unless retention required by law.',
    hospitalContext: 'Correcting address errors and deleting temporary records after hospital discharge, hotel checkout, or account closure.',
    category: 'PRINCIPAL RIGHTS',
    gazetteRef: 'Page 10, Gazette No. 25',
  },
  {
    num: 13,
    chapterNum: 3,
    title: 'Right of Grievance Redressal',
    statutorySummary: 'Fiduciary must provide readily available grievance redressal. Principal must exhaust internal remedy before approaching the DPB.',
    hospitalContext: 'Companies must publish DPO contact details and resolve privacy tickets within designated timelines.',
    category: 'PRINCIPAL RIGHTS',
    gazetteRef: 'Page 10, Gazette No. 25',
  },
  {
    num: 14,
    chapterNum: 3,
    title: 'Right to Nominate',
    statutorySummary: 'Data Principal has the right to nominate an individual to exercise data rights in the event of death or incapacity (unsoundness of mind or infirmity of body).',
    hospitalContext: 'Allows family members to manage medical history, hotel rewards, PF gratuity, or digital wallet credits upon death.',
    category: 'PRINCIPAL RIGHTS',
    gazetteRef: 'Page 10, Gazette No. 25',
  },
  {
    num: 15,
    chapterNum: 3,
    title: 'Duties of Data Principal',
    statutorySummary: 'Principals must comply with laws, not impersonate others, not suppress material info for official IDs, not file false/frivolous complaints, and furnish authentic info.',
    hospitalContext: 'Individuals cannot register under forged identity documents or file malicious false claims.',
    category: 'PRINCIPAL RIGHTS',
    gazetteRef: 'Page 10, Gazette No. 25',
  },
  // CHAPTER IV
  {
    num: 16,
    chapterNum: 4,
    title: 'Processing of Personal Data Outside India',
    statutorySummary: 'Central Government may notify restricted countries (blacklisting) where data transfer is banned. Does not override stricter sectoral localization laws.',
    hospitalContext: 'Enterprises cannot host sensitive customer data in blacklisted foreign jurisdictions.',
    category: 'EXEMPTIONS',
    gazetteRef: 'Page 11, Gazette No. 25',
  },
  {
    num: 17,
    chapterNum: 4,
    title: 'Exemptions',
    statutorySummary: 'Exempts processing for legal claims, court functions, criminal investigation, foreign data contracts, mergers/demergers, loan defaults, state security, and research.',
    hospitalContext: 'Providing CCTV footage or transaction records to police investigating a crime is exempt from consent.',
    category: 'EXEMPTIONS',
    gazetteRef: 'Pages 11-12, Gazette No. 25',
  },
  // CHAPTER V
  {
    num: 18,
    chapterNum: 5,
    title: 'Establishment of Data Protection Board of India',
    statutorySummary: 'Central Government establishes the DPB as a corporate body with perpetual succession, common seal, and power to sue/be sued.',
    hospitalContext: 'The overarching statutory body regulating health tech, hospitality, industry, and e-commerce privacy.',
    category: 'DPB GOVERNANCE',
    gazetteRef: 'Page 12, Gazette No. 25',
  },
  {
    num: 19,
    chapterNum: 5,
    title: 'Composition and Qualifications of Board',
    statutorySummary: 'Board consists of Chairperson and Members with expertise in data governance, law, consumer protection, or tech. At least one legal expert required.',
    hospitalContext: 'Ensures cybersecurity disputes are judged by qualified techno-legal experts.',
    category: 'DPB GOVERNANCE',
    gazetteRef: 'Page 12, Gazette No. 25',
  },
  {
    num: 20,
    chapterNum: 5,
    title: 'Salary, Allowances and Term of Office',
    statutorySummary: 'Members hold office for 2 years and are eligible for re-appointment; terms of service cannot be varied to their disadvantage.',
    hospitalContext: 'Guarantees regulatory independence and stability when auditing large enterprise corporations.',
    category: 'DPB GOVERNANCE',
    gazetteRef: 'Page 12, Gazette No. 25',
  },
  {
    num: 21,
    chapterNum: 5,
    title: 'Disqualifications of Chairperson and Members',
    statutorySummary: 'Disqualifications include insolvency, moral turpitude conviction, physical/mental incapacity, prejudicial financial conflict, or abuse of office.',
    hospitalContext: 'Prevents DPB board members with financial conflicts in private companies from adjudicating breaches.',
    category: 'DPB GOVERNANCE',
    gazetteRef: 'Page 13, Gazette No. 25',
  },
  {
    num: 22,
    chapterNum: 5,
    title: 'Resignation and Filling of Vacancy',
    statutorySummary: 'Provides 3-month resignation notice procedure. Imposes 1-year cooling-off period on taking employment with entities investigated by the member.',
    hospitalContext: 'DPB members cannot take lucrative advisory jobs with investigated corporations for 1 year.',
    category: 'DPB GOVERNANCE',
    gazetteRef: 'Page 13, Gazette No. 25',
  },
  {
    num: 23,
    chapterNum: 5,
    title: 'Proceedings of Board',
    statutorySummary: 'Board transacts business including by digital means. Vacancy or procedural irregularity does not invalidate proceedings.',
    hospitalContext: 'Enables paperless hearings and video conferencing for corporate inquiries nationwide.',
    category: 'DPB GOVERNANCE',
    gazetteRef: 'Page 13, Gazette No. 25',
  },
  {
    num: 24,
    chapterNum: 5,
    title: 'Officers and Employees of Board',
    statutorySummary: 'Board appoints officers and staff with previous Central Government approval on prescribed terms.',
    hospitalContext: 'Empowers digital forensic officers to inspect cloud databases and server logs.',
    category: 'DPB GOVERNANCE',
    gazetteRef: 'Page 13, Gazette No. 25',
  },
  {
    num: 25,
    chapterNum: 5,
    title: 'Members and Officers to be Public Servants',
    statutorySummary: 'Board members and staff are deemed public servants within the meaning of Section 21 of the Indian Penal Code (IPC 1860).',
    hospitalContext: 'Bribing or intimidating a DPB investigator carries severe criminal penalties.',
    category: 'DPB GOVERNANCE',
    gazetteRef: 'Page 13, Gazette No. 25',
  },
  {
    num: 26,
    chapterNum: 5,
    title: 'Powers of Chairperson',
    statutorySummary: 'General superintendence, administrative direction, authority to scrutinize intimations, and allocate proceedings among members.',
    hospitalContext: 'Chairperson assigns major corporate cyber breaches to specialized sector benches.',
    category: 'DPB GOVERNANCE',
    gazetteRef: 'Page 14, Gazette No. 25',
  },
  // CHAPTER VI
  {
    num: 27,
    chapterNum: 6,
    title: 'Powers and Functions of Board',
    statutorySummary: 'Powers to direct urgent remedial measures upon breach intimation, inquire into breaches, investigate complaints, and impose monetary penalties.',
    hospitalContext: 'DPB can issue emergency injunctions commanding companies to isolate breached server clusters within hours.',
    category: 'INQUIRY & POWERS',
    gazetteRef: 'Page 14, Gazette No. 25',
  },
  {
    num: 28,
    chapterNum: 6,
    title: 'Procedure to be Followed by Board',
    statutorySummary: 'Functions as a digital office by design. Natural justice inquiry. Vested with Civil Court powers under CPC 1908: summoning, oath examination, document discovery.',
    hospitalContext: 'DPB can subpoena cloud logs, examine company CEOs under oath, and issue interim orders.',
    category: 'INQUIRY & POWERS',
    gazetteRef: 'Pages 14-15, Gazette No. 25',
  },
  // CHAPTER VII
  {
    num: 29,
    chapterNum: 7,
    title: 'Appeal to Appellate Tribunal',
    statutorySummary: 'Aggrieved person may appeal Board orders to TDSAT within 60 days. Tribunal endeavours to dispose of appeals within 6 months.',
    hospitalContext: 'Corporations fined by DPB can appeal to TDSAT to stay the penalty while challenging technical findings.',
    category: 'APPEALS & ADR',
    gazetteRef: 'Pages 15-16, Gazette No. 25',
  },
  {
    num: 30,
    chapterNum: 7,
    title: 'Orders Passed by Appellate Tribunal to be Executable as Decree',
    statutorySummary: 'TDSAT orders are executable as a decree of a civil court. Can be transmitted to local civil court having jurisdiction for execution.',
    hospitalContext: 'Financial compensation or penalty orders can be enforced by court attachments.',
    category: 'APPEALS & ADR',
    gazetteRef: 'Page 16, Gazette No. 25',
  },
  {
    num: 31,
    chapterNum: 7,
    title: 'Alternate Dispute Resolution',
    statutorySummary: 'Board may direct parties to attempt resolution of complaint through mediation by mutual agreement.',
    hospitalContext: 'Consumer disputes over unconsented data sharing can be resolved via accredited mediation.',
    category: 'APPEALS & ADR',
    gazetteRef: 'Page 16, Gazette No. 25',
  },
  {
    num: 32,
    chapterNum: 7,
    title: 'Voluntary Undertaking',
    statutorySummary: 'Board may accept a voluntary undertaking to take action or refrain from action. Acceptance constitutes a bar on proceedings; breach of terms revives penalties.',
    hospitalContext: 'Company signs undertaking to overhaul encryption and compensate users, halting inquiry.',
    category: 'APPEALS & ADR',
    gazetteRef: 'Page 16, Gazette No. 25',
  },
  // CHAPTER VIII
  {
    num: 33,
    chapterNum: 8,
    title: 'Penalties',
    statutorySummary: 'Board may impose monetary penalties up to Schedule caps based on breach nature, gravity, duration, data sensitivity, mitigation efforts, and proportionate deterrence.',
    hospitalContext: 'Companies that neglect basic cyber hygiene face penalties up to ₹250 Crore per breach.',
    category: 'PENALTIES',
    gazetteRef: 'Pages 16-17, Gazette No. 25',
  },
  {
    num: 34,
    chapterNum: 8,
    title: 'Crediting Sums Realised to Consolidated Fund of India',
    statutorySummary: 'All penalties collected by the Board are credited directly to the Consolidated Fund of India.',
    hospitalContext: 'Penalties flow into the national public treasury, not the regulatory board budget.',
    category: 'PENALTIES',
    gazetteRef: 'Page 17, Gazette No. 25',
  },
  // CHAPTER IX
  {
    num: 35,
    chapterNum: 9,
    title: 'Protection of Action Taken in Good Faith',
    statutorySummary: 'Immunizes Central Government, Board, Chairperson, and officers from legal suits or prosecution for actions done in good faith under the Act.',
    hospitalContext: 'Protects DPB regulators from nuisance lawsuits by disgruntled corporations.',
    category: 'MISCELLANEOUS',
    gazetteRef: 'Page 17, Gazette No. 25',
  },
  {
    num: 36,
    chapterNum: 9,
    title: 'Power to Call for Information',
    statutorySummary: 'Central Government may require the Board, Data Fiduciary, or intermediary to furnish any information called for.',
    hospitalContext: 'Enables the Ministry to assess industry-wide data compliance standards.',
    category: 'MISCELLANEOUS',
    gazetteRef: 'Page 17, Gazette No. 25',
  },
  {
    num: 37,
    chapterNum: 9,
    title: 'Power of Central Government to Issue Directions (Blocking Access)',
    statutorySummary: 'Upon Board reference of 2+ penalty instances, Central Government can order intermediaries to block public access to the computer resource/app of the repeat offender.',
    hospitalContext: 'Government can order telecom operators to block websites or mobile apps of habitual privacy violators.',
    category: 'MISCELLANEOUS',
    gazetteRef: 'Page 17, Gazette No. 25',
  },
  {
    num: 38,
    chapterNum: 9,
    title: 'Consistency with Other Laws',
    statutorySummary: 'DPDPA provisions are in addition to other laws; in event of conflict, DPDPA prevails to the extent of such conflict.',
    hospitalContext: 'DPDPA data privacy mandates override conflicting legacy corporate rules.',
    category: 'MISCELLANEOUS',
    gazetteRef: 'Page 18, Gazette No. 25',
  },
  {
    num: 39,
    chapterNum: 9,
    title: 'Bar of Jurisdiction',
    statutorySummary: 'No civil court has jurisdiction over matters empowered to the Board. No injunction can be granted against Board actions.',
    hospitalContext: 'Corporations cannot obtain local civil court injunctions against ongoing DPB inquiries.',
    category: 'MISCELLANEOUS',
    gazetteRef: 'Page 18, Gazette No. 25',
  },
  {
    num: 40,
    chapterNum: 9,
    title: 'Power to Make Rules',
    statutorySummary: 'Empowers Central Government to make rules for notice details, breach intimation forms, verifiable parental consent, DPIAs, and DPB procedures.',
    hospitalContext: 'Enables the government to issue detailed rules for incident forms and registration.',
    category: 'MISCELLANEOUS',
    gazetteRef: 'Pages 18-19, Gazette No. 25',
  },
  {
    num: 41,
    chapterNum: 9,
    title: 'Laying of Rules and Notifications',
    statutorySummary: 'Every rule and notification must be laid before each House of Parliament for 30 days while in session for scrutiny/modification.',
    hospitalContext: 'Ensures privacy rules remain subject to parliamentary scrutiny.',
    category: 'MISCELLANEOUS',
    gazetteRef: 'Page 19, Gazette No. 25',
  },
  {
    num: 42,
    chapterNum: 9,
    title: 'Power to Amend Schedule',
    statutorySummary: 'Central Government may amend the Penalty Schedule by notification, but cannot increase any penalty to more than twice what was originally enacted.',
    hospitalContext: 'Central Govt can adjust statutory penalty limits in future, capped at 2x original amount.',
    category: 'MISCELLANEOUS',
    gazetteRef: 'Page 19, Gazette No. 25',
  },
  {
    num: 43,
    chapterNum: 9,
    title: 'Power to Remove Difficulties',
    statutorySummary: 'Central Government may make transitional orders not inconsistent with the Act within 3 years of commencement.',
    hospitalContext: 'Aids phased compliance transition for legacy database systems.',
    category: 'MISCELLANEOUS',
    gazetteRef: 'Page 19, Gazette No. 25',
  },
  {
    num: 44,
    chapterNum: 9,
    title: 'Amendments to Certain Acts',
    statutorySummary: 'Amends TRAI Act 1997 to designate TDSAT as appellate authority; amends IT Act 2000 (omits Section 43A); amends RTI Act 2005 (restricts disclosure of personal information under Sec 8(1)(j)).',
    hospitalContext: 'Overhauls legacy IT Act Section 43A and protects citizens from unlawful public disclosures.',
    category: 'MISCELLANEOUS',
    gazetteRef: 'Pages 19-20, Gazette No. 25',
  },
]

// ═══════════════════════════════════════════════════════════════════════════
// SECTOR COMPLIANCE IMPLEMENTATION ROADMAP (6-STAGE ACTION PLAN)
// ═══════════════════════════════════════════════════════════════════════════
export const SECTOR_COMPLIANCE_ROADMAP: Record<SectorType, ComplianceStageItem[]> = {
  HOSPITAL: [
    {
      stageNumber: 1,
      stageTitle: 'Health Data Mapping & Legitimate Use Classification',
      timeframe: 'Month 1 – 2',
      statutoryRef: 'Section 3 & Section 7(c)(d)',
      summary: 'Conduct comprehensive electronic and physical data discovery across EHR, PACS radiology imaging, LIMS pathology, billing desks, and ICU monitoring telemetry.',
      keyActions: [
        'Classify patient data intake into Emergency Medical Care (§7(c)-(d), exempt from prior consent) vs. Elective Outpatient Consultations (§6, requiring explicit consent).',
        'Audit all physical OP/IP admission forms, paper case sheets, and legacy archive microfilms earmarked for digitization.',
        'Map internal data flows between emergency triage, pathology labs, pharmacy dispensaries, and health insurance TPA processing desks.',
      ],
      deliverables: [
        'Hospital Personal Data Inventory & RoPA (Record of Processing Activities)',
        'Legal Basis Matrix distinguishing §7 Medical Emergencies vs §6 Consented Care',
        'Data Flow Diagrams spanning Hospital Information System (HIS) to Cloud Archives',
      ],
      auditChecklist: [
        'Are biometric patient scans (fingerprints/face ID) strictly voluntary and decoupled from emergency care admission?',
        'Are VIP patient medical files restricted with granular role-based permissions rather than open ward access?',
      ],
      riskAvoided: 'Prevents unlawful processing of non-emergency health data under §8(1) with exposure up to ₹50 Crore.',
    },
    {
      stageNumber: 2,
      stageTitle: 'Multilingual Notice & Informed Consent Overhaul',
      timeframe: 'Month 2 – 3',
      statutoryRef: 'Section 5 & Section 6',
      summary: 'Replace bundled admission waivers with unbundled, itemized consent notices available in English and Eighth Schedule languages across registration desks and apps.',
      keyActions: [
        'Redesign patient registration paper forms and mobile patient portal consent modals to present itemized opt-ins.',
        'Decouple consent for core medical care from hospital promotional SMS newsletters, pharmaceutical research registries, and marketing surveys.',
        'Deploy 22 official Eighth Schedule language translations on patient self-service check-in kiosks and bedside tablets.',
      ],
      deliverables: [
        'Standardized DPDPA-Compliant Hospital Notice Template (§5)',
        'Bilingual/Multilingual Consent Collection UI on Patient App and Kiosks',
        'Consent Audit Trail Database logging timestamp, language, and specific purposes approved',
      ],
      auditChecklist: [
        'Can a patient withdraw consent for wellness promotional updates without interrupting their ongoing chronic medication refills?',
        'Does the consent notice explicitly disclose the contact details of the Hospital Data Protection Officer?',
      ],
      riskAvoided: 'Eliminates invalid bundled consent fines under Section 6(1) and invalid notices under Section 5(1).',
    },
    {
      stageNumber: 3,
      stageTitle: 'Pediatric Privacy & Minor Guardian Safeguards',
      timeframe: 'Month 3 – 4',
      statutoryRef: 'Section 9(1), (2), (3)',
      summary: 'Implement robust verifiable parental/guardian consent protocols across pediatric wards, neonatal ICUs, and adolescent psychiatric care.',
      keyActions: [
        'Deploy guardian verification mechanism linking minor hospital MRNs (Medical Record Numbers) with verified parent Aadhaar/Govt ID.',
        'Enforce hard architectural bans on algorithmic profiling, pediatric targeted advertising, and marketing of baby formulas or junior health supplements.',
        'Audit adolescent psychotherapy and counseling records to guarantee strict confidential handling in accordance with Mental Healthcare Act and DPDPA §9.',
      ],
      deliverables: [
        'Verifiable Parental Consent (VPC) Workflow for Pediatric Admissions',
        'Minor Patient Data Protection Standard Operating Procedure (SOP)',
        'Zero-Profiling Certification across Pediatric Patient Portals and App Telemetry',
      ],
      auditChecklist: [
        'Are child immunization records strictly isolated from commercial pharmaceutical promotional vendors?',
        'Is parental identity re-verified before releasing pediatric discharge summaries to third parties?',
      ],
      riskAvoided: 'Avoids top-tier statutory penalty of up to ₹200 Crore under Section 33 for breach of minor data protections (§9).',
    },
    {
      stageNumber: 4,
      stageTitle: 'Diagnostic Cloud Vendor Contracts & Technical Safeguards',
      timeframe: 'Month 4 – 5',
      statutoryRef: 'Section 8(2), Section 8(5) & Section 8(7)',
      summary: 'Execute strict Data Processing Agreements (DPAs) with diagnostic cloud vendors, tele-radiology contractors, and enforce end-to-end encryption.',
      keyActions: [
        'Amend all existing vendor contracts (LIMS cloud, PACS radiology SaaS, transcription partners) with statutory DPDPA indemnity and audit clauses under §8(2).',
        'Implement AES-256 encryption at rest for PACS DICOM medical imaging and TLS 1.3 for telemetry transmissions.',
        'Institute automated data retention and shredding schedules: automatically purge inactive telemetry logs and purge records upon expiration of statutory NABH/MCI retention periods.',
      ],
      deliverables: [
        'Executed DPDPA-Compliant Data Processor Agreements (DPA) across all 3rd-party vendors',
        'End-to-End Encryption & Key Management Architecture for Medical Records',
        'Automated Retention & Destruction Policy (§8(7)) aligned with Medical Council Regulations',
      ],
      auditChecklist: [
        'Do third-party diagnostic labs operate under valid contractual limits preventing secondary commercial monetization of lab specimens/results?',
        'Is multi-factor authentication (MFA) strictly enforced for all doctors accessing the EHR from personal mobile devices?',
      ],
      riskAvoided: 'Guards against catastrophic failure to implement reasonable security safeguards, subject to up to ₹250 Crore penalty (§8(5)).',
    },
    {
      stageNumber: 5,
      stageTitle: 'Patient Rights (DSAR) Portal & DPO Appointment',
      timeframe: 'Month 5 – 6',
      statutoryRef: 'Section 10, Section 11, 12, 13 & 14',
      summary: 'Establish dedicated Patient Privacy Portal enabling patients to exercise rights to access, correction, erasure, grievance redressal, and nomination.',
      keyActions: [
        'Appoint experienced Healthcare Data Protection Officer (DPO) based in India reporting directly to the Board of Directors (§10).',
        'Launch self-service Patient Rights Portal where patients can request medical record summaries (§11) and update contact details (§12).',
        'Implement Nominee Registration Workflow allowing patients to nominate a next of kin to exercise privacy rights in event of death or incapacity (§14).',
      ],
      deliverables: [
        'Patient DSAR (Data Subject Access Request) Ticketing and Fulfillment Engine',
        'Statutory DPO Designation Letter and Public Notice on Hospital Website',
        'Patient Nominee Registration Desk Protocol for Intensive Care Admissions',
      ],
      auditChecklist: [
        'Are patient grievance tickets acknowledged within 48 hours and resolved within statutory guidelines before escalation to DPB?',
        'Does the erasure workflow correctly protect statutory medical records required by law while purging marketing and non-essential logs?',
      ],
      riskAvoided: 'Prevents non-compliance penalties up to ₹50 Crore for failing to provide grievance redressal or fulfill Principal rights.',
    },
    {
      stageNumber: 6,
      stageTitle: '72-Hour Breach Simulation, DPIA & Continuous Audit',
      timeframe: 'Month 6 Ongoing',
      statutoryRef: 'Section 8(6), Section 10(2) & Section 27',
      summary: 'Operationalize real-time incident response playbooks, conduct annual Data Protection Impact Assessments (DPIA), and train all medical staff.',
      keyActions: [
        'Execute quarterly Red Team tabletop breach exercises simulating hospital ransomware, EHR exfiltration, and unauthorized VIP chart access.',
        'Conduct independent external Data Protection Impact Assessments (DPIA) on newly deployed AI clinical decision support models (§10(2)(c)).',
        'Mandate interactive privacy and cyber hygiene training for all resident doctors, nursing staff, phlebotomists, and billing executives.',
      ],
      deliverables: [
        '72-Hour Breach Response Escalation Runbook with DPB and Patient Notification Templates',
        'Annual Independent Data Audit & DPIA Comprehensive Report',
        'Hospital-Wide DPDPA Staff Certification and Training Completion Logs',
      ],
      auditChecklist: [
        'Is the emergency breach communication bridge tested to notify the Data Protection Board within statutory deadlines?',
        'Are all audit logs for medical record access immutable, timestamped, and monitored with automated anomaly detection?',
      ],
      riskAvoided: 'Safeguards the hospital against maximum financial penalties (₹250 Cr) and severe reputational damage.',
    },
  ],

  HOTEL: [
    {
      stageNumber: 1,
      stageTitle: 'Guest Data Inventory & Statutory Exemption Scoping',
      timeframe: 'Month 1 – 2',
      statutoryRef: 'Section 3 & Section 17(1)(b)',
      summary: 'Map all guest data touchpoints across Property Management Systems (PMS), online booking engines, valet records, dining POS, and room keycard door access logs.',
      keyActions: [
        'Distinguish mandatory foreigner immigration reporting (Form C under Foreigners Act, exempt under §17) from discretionary guest profiling.',
        'Audit physical guest registration cards (GRCs) collected at reception desk and establish secure digital intake procedures.',
        'Map data sharing with third-party travel aggregators (OTAs like Booking.com, MakeMyTrip) and local tour operators.',
      ],
      deliverables: [
        'Hospitality Personal Data Ecosystem Map and RoPA Register',
        'Immigration & Law Enforcement Compliance Boundary Guide (Form C vs DPDPA)',
        'Physical Guest Registration Card Transition Plan to Encrypted Digital Tablets',
      ],
      auditChecklist: [
        'Are passport copies collected for foreign guests stored in segregated, access-controlled directories rather than open front-desk servers?',
        'Are guest dining preferences and spa medical disclosures isolated from general marketing mailing lists?',
      ],
      riskAvoided: 'Prevents unlawful collection and retention of guest biometric or identity records beyond statutory necessities.',
    },
    {
      stageNumber: 2,
      stageTitle: 'Check-In Notice & Guest Consent Architecture',
      timeframe: 'Month 2 – 3',
      statutoryRef: 'Section 5 & Section 6',
      summary: 'Revamp digital check-in web flows, lobby tablets, and hotel guest Wi-Fi captive portals with granular, unbundled consent notices.',
      keyActions: [
        'Decouple consent for hotel room reservation fulfillment from enrollment in the hotel group’s global loyalty and points marketing program.',
        'Provide clear, plain language notices in English and regional Indian languages at the front desk and on mobile digital keys.',
        'Present guests with explicit, opt-in toggles for promotional SMS/WhatsApp alerts, third-party concierge bookings, and spa promotions.',
      ],
      deliverables: [
        'Lobby Tablet Digital Check-In Consent Interface with Multilingual Selector',
        'Unbundled Wi-Fi Captive Portal Consent Flow',
        'Centralized Guest Preference & Consent Registry linked with PMS Profile',
      ],
      auditChecklist: [
        'Can a guest complete check-in without being forced to opt-in to marketing communications?',
        'Is the withdrawal of marketing consent instant across all chain properties and call centers?',
      ],
      riskAvoided: 'Avoids invalid consent and dark pattern penalties under Section 6 with liability up to ₹50 Crore.',
    },
    {
      stageNumber: 3,
      stageTitle: 'Child Guest Protection & Family Resort Safeguards',
      timeframe: 'Month 3 – 4',
      statutoryRef: 'Section 9(1), (2), (3)',
      summary: 'Implement parental verification protocols for child guests participating in kids clubs, swimming academies, and family adventure activities.',
      keyActions: [
        'Require verifiable parental consent before enrolling minor guests in hotel-run kids activities, creches, or summer camps.',
        'Strictly prohibit behavioral tracking of minors across hotel smart TVs, in-room internet consoles, or resort Wi-Fi networks.',
        'Ban targeted advertising or promotional offers directing sugary treats, toys, or gaming upsells directly to children.',
      ],
      deliverables: [
        'Parental Consent Verification Protocol for Hotel Kids Clubs and Water Parks',
        'Minor Wi-Fi Profile Safety Filter eliminating behavioral ad tracking',
        'Resort Youth Entertainment DPDPA Compliance Guidelines',
      ],
      auditChecklist: [
        'Are photos of children taken during resort recreation activities strictly prohibited from hotel social media marketing without express signed parental consent?',
        'Are child profiles deleted from hotel entertainment databases immediately following checkout?',
      ],
      riskAvoided: 'Protects the hospitality brand against the ₹200 Crore statutory fine for violation of Section 9 minor protections.',
    },
    {
      stageNumber: 4,
      stageTitle: 'Vendor DPA Overhaul & Guest Data Security Standards',
      timeframe: 'Month 4 – 5',
      statutoryRef: 'Section 8(2), Section 8(5) & Section 8(7)',
      summary: 'Enforce stringent security safeguards and DPDPA contracts across channel managers, payment gateways, valet vendors, and cloud PMS SaaS.',
      keyActions: [
        'Execute updated Data Processor Agreements with cloud PMS providers (Opera/Oracle), payment gateways, and guest concierge apps (§8(2)).',
        'Tokenize and encrypt credit card data (PCI-DSS) and encrypt guest stay folios and room keycard access logs with AES-256.',
        'Automate guest Wi-Fi log shredding after 30 days and establish automated deletion of expired credit card tokens post-settlement.',
      ],
      deliverables: [
        'Executed Hospitality Vendor DPA Portfolio',
        'Guest Folio Encryption & Key Management Architecture',
        'Automated Wi-Fi and Keycard Access Log Deletion Engine (§8(7))',
      ],
      auditChecklist: [
        'Are valet parking logs containing guest vehicle license plates, mobile numbers, and timestamps encrypted and purged periodically?',
        'Do third-party spa and fitness wellness concessionaires operate under strict contractual data boundaries?',
      ],
      riskAvoided: 'Prevents security breach fines up to ₹250 Crore under Section 8(5) resulting from exposed PMS databases or Wi-Fi eavesdropping.',
    },
    {
      stageNumber: 5,
      stageTitle: 'Guest Privacy Rights Portal & Nominee Facilities',
      timeframe: 'Month 5 – 6',
      statutoryRef: 'Section 10, Section 11, 12, 13 & 14',
      summary: 'Launch Guest Self-Service Privacy Portal for downloading stay history, correcting inaccurate contact details, loyalty erasure, and point nomination.',
      keyActions: [
        'Designate a certified Hospitality Data Protection Officer (DPO) based in India with direct escalation paths to the Managing Director.',
        'Deploy 1-click DSAR portal on the hotel website allowing guests to access their stay history, invoices, and active profile attributes.',
        'Implement loyalty point nominee transfer workflow under §14 allowing points inheritance in the event of guest demise.',
      ],
      deliverables: [
        'Guest Privacy & DSAR Request Web Portal',
        'Hotel DPO Appointment Documentation & Public Grievance Desk',
        'Loyalty Program Nominee Rights Transfer Policy (§14)',
      ],
      auditChecklist: [
        'Can a former guest permanently delete their marketing folio while the hotel retains legally mandated tax invoices in cold archive?',
        'Is the DPO email and grievance redressal helpline visibly published in guest room digital compendiums?',
      ],
      riskAvoided: 'Mitigates statutory penalty exposure of up to ₹50 Crore for failure to honor guest rights or provide grievance redressal.',
    },
    {
      stageNumber: 6,
      stageTitle: '72-Hour Breach Playbook & Annual Security Audits',
      timeframe: 'Month 6 Ongoing',
      statutoryRef: 'Section 8(6), Section 10(2) & Section 27',
      summary: 'Train front-desk staff, night auditors, and IT teams on 72-hour breach containment, and conduct annual penetration testing of PMS networks.',
      keyActions: [
        'Establish 24/7 Incident Response Playbook for keycard cloning, PMS ransomware, and guest database leaks with rapid notification mechanisms.',
        'Conduct bi-annual penetration testing on hotel Wi-Fi captive portals, smart room IoT devices, and online reservation API endpoints.',
        'Deliver interactive data privacy training to front-desk agents, concierges, call-center operators, and banquet managers.',
      ],
      deliverables: [
        '72-Hour Hospitality Incident Response Protocol with DPB/Guest Notification Templates',
        'Independent Third-Party PMS Penetration Testing Report',
        'Hotel Staff Annual Privacy Compliance Certification Records',
      ],
      auditChecklist: [
        'Is there a rapid containment switch to isolate the hotel property network from the central corporate cloud in case of local breach?',
        'Are VIP guest itinerary leaks classified as critical severity incidents requiring immediate DPO escalation?',
      ],
      riskAvoided: 'Protects guest trust and averts catastrophic ₹250 Crore regulatory fines and brand devaluation.',
    },
  ],

  ENTERPRISE: [
    {
      stageNumber: 1,
      stageTitle: 'Enterprise Data Discovery, Flow Mapping & RoPA',
      timeframe: 'Month 1 – 2',
      statutoryRef: 'Section 3 & Section 7(i)',
      summary: 'Deploy automated discovery tools across multi-tenant cloud databases, HRMS systems, enterprise CRMs, communication channels, and internal APIs.',
      keyActions: [
        'Segregate internal employee data processed under Section 7(i) (employment purposes) from customer personal data processed under contracts.',
        'Catalog all microservices, data lakes, analytics pipelines, and third-party SaaS tools ingesting personal identifiers.',
        'Generate an immutable, living Record of Processing Activities (RoPA) reflecting data categories, storage locations, and legal bases.',
      ],
      deliverables: [
        'Enterprise-Wide RoPA (Record of Processing Activities) Register',
        'Employee Data vs Customer Data Legal Classification Manifesto',
        'Microservices Data Lineage & Ingestion Map',
      ],
      auditChecklist: [
        'Are developer test and staging environments completely sanitized of live production customer personal data?',
        'Is internal employee monitoring software (keystroke loggers, screen captures) transparently notified to employees under employment policies?',
      ],
      riskAvoided: 'Eliminates legal exposure for unauthorized processing and establishes mandatory baseline documentation for regulatory audits.',
    },
    {
      stageNumber: 2,
      stageTitle: 'Notice Architecture & Granular Consent Engine',
      timeframe: 'Month 2 – 3',
      statutoryRef: 'Section 5 & Section 6',
      summary: 'Architect centralized Consent Management Platform (CMP) with clear, unbundled notices integrated into enterprise customer onboarding and portals.',
      keyActions: [
        'Redesign customer signup, partner portals, and web forms with transparent, purpose-specific notices in English and regional languages.',
        'Implement programmatic consent lifecycle APIs enabling microservices to query consent status before initiating data processing.',
        'Provide self-service privacy preference dashboards allowing enterprise users to review, modify, and revoke discretionary consents anytime.',
      ],
      deliverables: [
        'Enterprise Consent Management Platform (CMP) Microservice',
        'DPDPA Section 5 Notice Templates for SaaS Customer Onboarding',
        'Consent Withdrawal & Downstream Propagation Architecture',
      ],
      auditChecklist: [
        'Does the revocation of consent immediately signal downstream marketing, analytics, and CRM microservices to cease processing?',
        'Are pre-ticked checkboxes or deceptive UX patterns completely eradicated from customer registration funnels?',
      ],
      riskAvoided: 'Prevents non-compliant consent processing penalties up to ₹50 Crore under Section 6.',
    },
    {
      stageNumber: 3,
      stageTitle: 'Minor Safeguards & Age Gate Infrastructure',
      timeframe: 'Month 3 – 4',
      statutoryRef: 'Section 9(1), (2), (3)',
      summary: 'Incorporate age-verification checkpoints across public portals, developer academies, and enterprise applications accessible to younger users.',
      keyActions: [
        'Embed age verification gates on public developer education portals, internship recruitment platforms, and community forums.',
        'Block all user tracking telemetry, product usage analytics, and behavioral profiling for accounts registered to users under 18 years of age.',
        'Enforce strict ban on targeted promotional offers or automated retargeting advertising campaigns directed towards minor users.',
      ],
      deliverables: [
        'Enterprise Age Verification & Minor Detection Middleware',
        'Child Data Protection Architecture Specification',
        'Telemetry Stripping Gateway for Identified Minor Accounts',
      ],
      auditChecklist: [
        'Are minor user logs completely scrubbed of advertising and analytics identifiers before being fed to data science pipelines?',
        'Is verifiable parental consent validated via digital token or OTP before allowing minor participation in developer hackathons?',
      ],
      riskAvoided: 'Guards against catastrophic statutory penalties up to ₹200 Crore under Section 33 for breach of minor privacy provisions.',
    },
    {
      stageNumber: 4,
      stageTitle: 'Sub-Processor DPA Governance & Zero-Trust Security',
      timeframe: 'Month 4 – 5',
      statutoryRef: 'Section 8(2), Section 8(5) & Section 8(7)',
      summary: 'Execute comprehensive Section 8(2) DPAs with all cloud providers, SaaS vendors, and enforce zero-trust access controls with data erasure pipelines.',
      keyActions: [
        'Review and upgrade master services agreements and DPAs with AWS, Azure, Google Cloud, Salesforce, and third-party IT contractors.',
        'Implement Zero-Trust Network Architecture, mandatory MFA, role-based access control (RBAC), and AES-256 encryption at rest and in transit.',
        'Build automated data lifecycle deletion workers that permanently purge or anonymize customer data upon contractual termination (§8(7)).',
      ],
      deliverables: [
        'Centralized Vendor Risk Management & DPA Repository',
        'Zero-Trust Security Implementation & Encryption Benchmark Report',
        'Automated Tenant Data Retention & Destruction Engine (§8(7))',
      ],
      auditChecklist: [
        'Do sub-processors have contractual obligations to report data breaches to the enterprise within 12 hours of discovery?',
        'Are database backup snapshots automatically scrubbed or expired in alignment with the primary data retention policy?',
      ],
      riskAvoided: 'Mitigates the maximum statutory fine of up to ₹250 Crore for failing to maintain reasonable security safeguards under Section 8(5).',
    },
    {
      stageNumber: 5,
      stageTitle: 'DSAR Automation Engine & DPO Governance Office',
      timeframe: 'Month 5 – 6',
      statutoryRef: 'Section 10, Section 11, 12, 13 & 14',
      summary: 'Deploy automated Data Subject Access Request (DSAR) fulfillment pipelines and institutionalize an independent Data Protection Officer (DPO) Office.',
      keyActions: [
        'Formally appoint a senior Indian-resident Data Protection Officer (DPO) reporting directly to the Board of Directors (§10).',
        'Deploy automated DSAR portal enabling users to trigger automated data exports (JSON/CSV), submit correction requests, and demand erasure.',
        'Build grievance escalation management ticketing with strict SLA tracking to guarantee statutory dispute resolution before DPB involvement.',
      ],
      deliverables: [
        'End-to-End Automated DSAR Fulfillment Pipeline',
        'Board-Approved DPO Charter & Public Grievance Redressal Channel',
        'Data Principal Nominee Management Interface (§14)',
      ],
      auditChecklist: [
        'Can the enterprise fulfill an erasure request across primary relational databases, read replicas, and cold backups within statutory timelines?',
        'Is the DPO contact information prominently published on the corporate website, customer portals, and mobile app headers?',
      ],
      riskAvoided: 'Averts statutory penalties up to ₹50 Crore for failing to honor citizen privacy rights or maintain grievance mechanisms.',
    },
    {
      stageNumber: 6,
      stageTitle: '72-Hour Breach Orchestration, DPIA & Continuous Audit',
      timeframe: 'Month 6 Ongoing',
      statutoryRef: 'Section 8(6), Section 10(2) & Section 27',
      summary: 'Embed automated Security Information and Event Management (SIEM) breach triggers, conduct annual DPIAs, and run cross-functional tabletop simulations.',
      keyActions: [
        'Configure SIEM/SOAR automated playbooks to detect data leaks, initiate automated containment, and prepare draft DPB breach reports within 72 hours.',
        'Perform mandatory Data Protection Impact Assessments (DPIA) prior to deploying new AI/ML models, biometric tools, or core system migrations.',
        'Execute mandatory bi-annual privacy engineering and secure coding certifications for all software engineers, DevOps, and product managers.',
      ],
      deliverables: [
        'SOAR-Integrated 72-Hour Incident Response Playbook with Dual-Notice Automation',
        'Independent DPIA Audit Certification for Enterprise AI Systems',
        'Corporate-Wide Annual DPDPA Compliance & Cyber Training Record',
      ],
      auditChecklist: [
        'Has the emergency breach response team successfully conducted an unannounced breach simulation within the past 6 months?',
        'Are database query audit logs cryptographically sealed and preserved in write-once-read-many (WORM) storage for regulatory scrutiny?',
      ],
      riskAvoided: 'Prevents enterprise-ending financial penalties (up to ₹250 Cr) and government platform blocking orders under Section 37.',
    },
  ],

  WEBSITE: [
    {
      stageNumber: 1,
      stageTitle: 'Cookie, Tracker & Data Ingestion Audit',
      timeframe: 'Month 1 – 2',
      statutoryRef: 'Section 3 & Section 7',
      summary: 'Audit all third-party tracking pixels, marketing SDKs, session replay tools, and checkout forms across web, mobile web, and native mobile apps.',
      keyActions: [
        'Scan all web properties to identify tracking tags (Meta Pixel, Google Analytics, Hotjar, TikTok SDK) and classify them by business purpose.',
        'Differentiate necessary transactional data for order delivery and GST invoicing (legitimate use under §7) from discretionary marketing tracking.',
        'Map data sharing with third-party courier delivery partners, payment gateways, customer support chatbots, and affiliate networks.',
      ],
      deliverables: [
        'E-Commerce Personal Data & Tracking Tag RoPA Inventory',
        'Third-Party SDK Risk & Data Leakage Assessment Report',
        'Transactional vs Behavioral Marketing Data Separation Architecture',
      ],
      auditChecklist: [
        'Are third-party marketing tags strictly blocked from firing before the visitor interacts with the consent banner?',
        'Are customer phone numbers and delivery addresses tokenized before being shared with last-mile delivery drivers?',
      ],
      riskAvoided: 'Prevents illicit covert data collection penalties under Section 3 and Section 8(1).',
    },
    {
      stageNumber: 2,
      stageTitle: 'Zero-Dark-Pattern Cookie Banner & Notice Overhaul',
      timeframe: 'Month 2 – 3',
      statutoryRef: 'Section 5 & Section 6',
      summary: 'Implement a clear, friction-free Cookie & Tracking Consent Banner with equal prominence for Accept and Reject, available in 22 languages.',
      keyActions: [
        'Eliminate all deceptive dark patterns (no hidden reject buttons, no pre-ticked checkboxes, no infinite consent confirmation loops).',
        'Deploy clear, plain-language notices detailing what personal data is collected, specific purposes, and third parties receiving data.',
        'Provide localized consent banners in English and Eighth Schedule Indian languages based on user browser preference or geolocation.',
      ],
      deliverables: [
        'DPDPA-Compliant Cookie Consent Banner with Equal Accept/Reject Buttons',
        'Multilingual Privacy Notice Suite in 22 Scheduled Indian Languages',
        'Granular User Marketing Preference Center in Account Settings',
      ],
      auditChecklist: [
        'Does the website remain fully functional and navigable even if a visitor chooses to reject all marketing and tracking cookies?',
        'Is consent renewal required after a reasonable period without annoying users with repeated prompts on every page refresh?',
      ],
      riskAvoided: 'Eliminates fines up to ₹50 Crore for invalid notices (§5) and coerced or misleading consent mechanisms (§6).',
    },
    {
      stageNumber: 3,
      stageTitle: 'Minor Safeguards, Age Verification & Ad Ban',
      timeframe: 'Month 3 – 4',
      statutoryRef: 'Section 9(1), (2), (3)',
      summary: 'Enforce age gates during user account registration and strictly ban behavioral profiling, personalized ads, and addictive loops for minors.',
      keyActions: [
        'Incorporate mandatory age-verification prompt during customer registration and checkout funnels.',
        'Implement verifiable parental consent for users under 18 purchasing digital goods, gaming credits, or subscription services.',
        'Hardcode strict algorithmic bans preventing personalized product recommendations, retargeting ads, or push notification nudge engines on minor accounts.',
      ],
      deliverables: [
        'E-Commerce Age Verification Gateway & Minor Identification Architecture',
        'Zero-Profiling Enforcement Filter for Consumer Recommendation Engines',
        'Parental Consent Verification Integration for Digital Minor Purchases',
      ],
      auditChecklist: [
        'Are minor accounts completely excluded from dynamic pricing algorithms and time-limited countdown pressure tactics?',
        'Does the recommendation engine serve only age-appropriate, non-personalized product catalogs to verified minor profiles?',
      ],
      riskAvoided: 'Protects the consumer platform from the ₹200 Crore statutory fine under Section 33 for violation of Section 9 minor protections.',
    },
    {
      stageNumber: 4,
      stageTitle: 'Processor Contracts, Payment Security & Data Hygiene',
      timeframe: 'Month 4 – 5',
      statutoryRef: 'Section 8(2), Section 8(5) & Section 8(7)',
      summary: 'Execute Section 8(2) DPAs with courier logistics, payment gateways, and enforce automated database purging of guest checkout folios.',
      keyActions: [
        'Execute binding DPDPA contracts with logistics aggregators (Delhivery, BlueDart), SMS providers, and payment processors under §8(2).',
        'Enforce PCI-DSS tokenization, TLS 1.3 across all endpoints, and database-level AES-256 encryption for user address books.',
        'Deploy automated cleanup cronjobs to purge inactive guest checkout carts and temporary search history logs after 180 days (§8(7)).',
      ],
      deliverables: [
        'Executed DPDPA Vendor Agreements across Logistics and Payment Gateways',
        'E-Commerce Data-at-Rest & In-Transit Encryption Architecture',
        'Automated Inactive Customer Account & Log Purging Engine (§8(7))',
      ],
      auditChecklist: [
        'Are temporary customer session tokens, search histories, and abandoned carts automatically purged in accordance with retention limits?',
        'Do customer support call-center vendors have strict read-only, masked access to customer phone numbers and payment records?',
      ],
      riskAvoided: 'Guards against catastrophic data leaks, preventing maximum statutory penalties of up to ₹250 Crore under Section 8(5).',
    },
    {
      stageNumber: 5,
      stageTitle: 'Customer Privacy Dashboard & DPO Grievance Desk',
      timeframe: 'Month 5 – 6',
      statutoryRef: 'Section 10, Section 11, 12, 13 & 14',
      summary: 'Build intuitive "My Privacy & Data" self-service portal enabling 1-click data exports, profile deletion, and direct DPO dispute resolution.',
      keyActions: [
        'Appoint dedicated Indian-resident Data Protection Officer (DPO) and publish contact details, email, and postal address in website footer.',
        'Deploy "My Privacy Center" in account settings allowing consumers to download full purchase histories and address data in JSON/PDF.',
        'Implement 1-click Account Deletion workflow that automatically notifies delivery partners and marketing vendors to expunge customer data.',
      ],
      deliverables: [
        'Customer Self-Service Privacy & Data Rights Center',
        'Automated 1-Click Account Deletion & Downstream Erasure Orchestrator',
        'Published DPO Contact Card and 24/7 Consumer Grievance Ticketing Desk',
      ],
      auditChecklist: [
        'Can a user request account erasure without being subjected to complex retention surveys or confusing multi-step exit mazes?',
        'Are customer privacy grievance tickets resolved within statutory timeframes and tracked with auditable resolution timestamps?',
      ],
      riskAvoided: 'Averts statutory penalties up to ₹50 Crore for failing to provide grievance redressal or honor customer erasure rights.',
    },
    {
      stageNumber: 6,
      stageTitle: '72-Hour Breach Playbook, Bot Defense & Continuous Audit',
      timeframe: 'Month 6 Ongoing',
      statutoryRef: 'Section 8(6), Section 10(2), Section 33 & Section 37',
      summary: 'Implement automated credential-stuffing alarms, 72-hour breach notification playbooks, and semi-annual third-party penetration audits.',
      keyActions: [
        'Deploy Web Application Firewall (WAF) bot defenses to prevent credential stuffing, database scraping, and API token hijacking.',
        'Operationalize 72-hour breach incident response playbook with automated dual-notice dispatch to the DPB and affected consumers.',
        'Conduct bi-annual independent privacy audits and penetration tests covering web, mobile apps, and cloud microservices.',
      ],
      deliverables: [
        'Automated 72-Hour Breach Escalation & Consumer Notification Protocol',
        'Third-Party Penetration Test & Vulnerability Remediation Report',
        'Quarterly Employee Privacy Engineering Training & Code Review SOP',
      ],
      auditChecklist: [
        'Is the emergency breach dispatch system configured to notify affected consumers via SMS and email without delay?',
        'Does the website maintain an immutable security event log to support forensic investigations in compliance with DPB requirements?',
      ],
      riskAvoided: 'Prevents catastrophic ₹250 Crore breach penalties and shields the website from permanent blocking orders under Section 37.',
    },
  ],
}

// ═══════════════════════════════════════════════════════════════════════════
// 72-HOUR BREACH REPORTING ACTION PLAN & TIMELINE SIMULATOR
// ═══════════════════════════════════════════════════════════════════════════
export const SECTOR_72H_BREACH_PLAN: Record<SectorType, BreachTimelinePhase[]> = {
  HOSPITAL: [
    {
      phaseId: 'H-P1',
      timeRange: '00:00 – 06:00 Hours',
      hourStart: 0,
      hourEnd: 6,
      phaseTitle: 'Breach Discovery, Emergency Quarantine & 6-Hour CERT-In Notice',
      statutoryDeadline: 'Hour 06:00 (CERT-In Mandate) & Internal DPDPA Incident Triage',
      priorityLevel: 'IMMEDIATE',
      leadResponder: 'Chief Information Security Officer (CISO) & Hospital Incident Commander',
      actionItems: [
        'Isolate compromised EHR databases, PACS radiology servers, or medical telemetry VLANs from external internet connections.',
        'Activate offline emergency paper chart protocol for ICU, Operation Theatres, and Emergency Triage to prevent interruption of patient care.',
        'File mandatory 6-hour cybersecurity incident intimation with CERT-In under IT Directions 2022.',
        'Brief the Hospital Data Protection Officer (DPO), Medical Superintendent, and Board Legal Counsel.',
      ],
      reportingRequirements: 'Preliminary cyber incident declaration to CERT-In (incident type, affected hospital IP ranges, emergency containment measures).',
      evidencePreservation: 'Capture RAM dumps, freeze firewall logs, preserve network packet captures, and isolate attacker-compromised VM disk images for forensics.',
      penalRiskIfMissed: 'Failure to contain active breach risks total data loss and immediate liability under Section 8(5) (up to ₹250 Crore).',
    },
    {
      phaseId: 'H-P2',
      timeRange: '06:00 – 24:00 Hours',
      hourStart: 6,
      hourEnd: 24,
      phaseTitle: 'Forensic Triage, Scope Assessment & DPB Contact',
      statutoryDeadline: 'Hour 24:00 (Forensic Scoping & Board Advisory)',
      priorityLevel: 'CRITICAL',
      leadResponder: 'Hospital DPO & External Digital Forensics Incident Response (DFIR) Firm',
      actionItems: [
        'Quantify volume of compromised patient records: calculate number of exposed MRNs, lab diagnoses, genomic data, and billing records.',
        'Assess specific patient harm: determine if HIV/oncology diagnoses, psychiatric evaluations, or VIP health records were exfiltrated or tampered.',
        'Verify if diagnostic lab cloud processor or third-party tele-radiology provider was the breach origin under Section 8(2).',
        'Establish secure, encrypted communications channel with the Data Protection Board of India (DPB).',
      ],
      reportingRequirements: 'Initial incident briefing to DPB liaison officer with preliminary breach classification and patient risk evaluation.',
      evidencePreservation: 'Compute SHA-256 cryptographic hashes of all forensic log files and maintain continuous chain of custody.',
      penalRiskIfMissed: 'Delays in scoping expose hospital to enhanced penalty assessment under Section 33(2) for lack of diligence.',
    },
    {
      phaseId: 'H-P3',
      timeRange: '24:00 – 48:00 Hours',
      hourStart: 24,
      hourEnd: 48,
      phaseTitle: 'Preliminary Intimation to Data Protection Board (§8(6))',
      statutoryDeadline: 'Hour 48:00 (Statutory Intimation to the Board)',
      priorityLevel: 'MANDATORY',
      leadResponder: 'Hospital Data Protection Officer (DPO) & Legal Counsel',
      actionItems: [
        'Formally submit DPDPA Section 8(6) Breach Intimation to the Data Protection Board of India in prescribed digital format.',
        'Detail the nature of the breach (ransomware, unauthorized exfiltration, accidental cloud storage exposure).',
        'Specify the estimated number of affected patients (Data Principals), categories of medical data exposed, and technical safeguards in place.',
        'Submit list of remedial actions executed to date (patching vulnerabilities, rotating cryptographic keys, deploying EDR agents).',
      ],
      reportingRequirements: 'Official Form 8(6) DPB filing: Hospital registration number, DPO contact, incident timeline, exfiltrated data categories, mitigation status.',
      evidencePreservation: 'Archive submitted regulatory filing with certified digital signature and delivery confirmation receipts.',
      penalRiskIfMissed: 'Failure to notify Board attracts direct statutory penalty up to ₹200 Crore under Item 2 of The Schedule.',
    },
    {
      phaseId: 'H-P4',
      timeRange: '48:00 – 72:00 Hours',
      hourStart: 48,
      hourEnd: 72,
      phaseTitle: 'Direct Notice to Affected Patients & Comprehensive DPB Report',
      statutoryDeadline: 'Hour 72:00 (Dual Notice Completion Mandate)',
      priorityLevel: 'HIGH',
      leadResponder: 'Hospital DPO, Medical Superintendent & Patient Communications Team',
      actionItems: [
        'Dispatch individualized breach notices to every affected patient via registered SMS, email, and secure patient portal alerts (§8(6)).',
        'Provide actionable patient guidance: warn of phishing calls impersonating hospital billing, recommend credit monitoring if financial data was leaked.',
        'Set up dedicated 24/7 Patient Breach Helpline staffed by privacy-trained counselors to handle patient queries and concerns.',
        'Submit comprehensive final forensic investigation report to the Data Protection Board.',
      ],
      reportingRequirements: 'Dual notification complete: Public notice on hospital website homepage + individual SMS/Email notices to all affected patients.',
      evidencePreservation: 'Log delivery receipts for all outgoing patient SMS/email notifications with timestamps to prove statutory compliance.',
      penalRiskIfMissed: 'Failure to notify affected Data Principals violates Section 8(6) and triggers penalties up to ₹200 Crore.',
    },
    {
      phaseId: 'H-P5',
      timeRange: 'Post-72 Hours',
      hourStart: 72,
      hourEnd: 168,
      phaseTitle: 'Voluntary Undertaking, Board Inquiries & Long-Term Remediation',
      statutoryDeadline: 'Day 4 to Day 30 (Statutory Inquiry & Undertaking)',
      priorityLevel: 'ONGOING',
      leadResponder: 'Hospital Board of Directors, Legal Counsel & External Privacy Auditor',
      actionItems: [
        'Submit Section 32 Voluntary Undertaking to the Data Protection Board pledging specific remediation actions and infrastructure overhauls.',
        'Cooperate with DPB inquiry summons, document production notices, and technical inspections under Section 27 and Section 28.',
        'Enforce contractual indemnity claims against responsible third-party medical software processors under Section 8(2).',
        'Commission an end-to-end independent Data Protection Impact Assessment (DPIA) and third-party penetration audit across all clinical systems.',
      ],
      reportingRequirements: 'Periodic compliance milestone updates to DPB pursuant to Section 32 Voluntary Undertaking commitments.',
      evidencePreservation: 'Retain all incident logs, vendor correspondence, and remedial code commit histories for a minimum of 5 years.',
      penalRiskIfMissed: 'Breach of terms of Voluntary Undertaking triggers full statutory penalties (up to ₹250 Cr) and personal director liability.',
    },
  ],

  HOTEL: [
    {
      phaseId: 'HT-P1',
      timeRange: '00:00 – 06:00 Hours',
      hourStart: 0,
      hourEnd: 6,
      phaseTitle: 'PMS Isolation, Door-Lock Containment & 6-Hour CERT-In Alert',
      statutoryDeadline: 'Hour 06:00 (CERT-In Mandatory Reporting)',
      priorityLevel: 'IMMEDIATE',
      leadResponder: 'Hotel IT Director, Chief Engineer & Security Chief',
      actionItems: [
        'Sever compromised Property Management System (PMS) and keycard door-lock controllers from central cloud infrastructure.',
        'Switch front desk to secure manual offline check-in protocol to ensure uninterrupted guest hospitality and safety.',
        'File mandatory 6-hour cybersecurity incident notification with CERT-In detailing hotel network compromise.',
        'Brief Hotel General Manager, Regional Corporate DPO, and Legal Counsel.',
      ],
      reportingRequirements: 'Initial incident filing to CERT-In (attack vector, compromised hotel IP addresses, containment status).',
      evidencePreservation: 'Clone compromised PMS database disks, preserve keycard server audit trails, and archive network firewall logs.',
      penalRiskIfMissed: 'Uncontained breach exposes guest room security and triggers Section 8(5) penalties up to ₹250 Crore.',
    },
    {
      phaseId: 'HT-P2',
      timeRange: '06:00 – 24:00 Hours',
      hourStart: 6,
      hourEnd: 24,
      phaseTitle: 'Guest Data Forensic Triage & Sensitive Folio Scoping',
      statutoryDeadline: 'Hour 24:00 (Risk Assessment & DPB Channel Open)',
      priorityLevel: 'CRITICAL',
      leadResponder: 'Hospitality DPO & Third-Party Incident Forensics Specialists',
      actionItems: [
        'Determine exact extent of compromised guest records: calculate leaked guest names, passport scans, credit card tokens, and stay histories.',
        'Identify if high-profile VIP guest folios, government delegations, or diplomatic itineraries were accessed or exfiltrated.',
        'Ascertain whether third-party Online Travel Agent (OTA) API or payment gateway was the breach ingress point.',
        'Initiate formal communication channel with the Data Protection Board of India (DPB).',
      ],
      reportingRequirements: 'Preliminary incident brief to DPB detailing potential guest harm, passport data exposure, and credit card token involvement.',
      evidencePreservation: 'Secure cryptographic hashes of PMS database dumps and export tamper-proof access logs.',
      penalRiskIfMissed: 'Inadequate risk assessment leads to aggravated regulatory penalties under Section 33(2).',
    },
    {
      phaseId: 'HT-P3',
      timeRange: '24:00 – 48:00 Hours',
      hourStart: 24,
      hourEnd: 48,
      phaseTitle: 'Formal Breach Intimation to Data Protection Board (§8(6))',
      statutoryDeadline: 'Hour 48:00 (Statutory Board Notification)',
      priorityLevel: 'MANDATORY',
      leadResponder: 'Hotel Group Data Protection Officer & Corporate Legal Head',
      actionItems: [
        'Submit formal Section 8(6) Breach Notification to the DPB specifying breach nature, technical safeguards bypassed, and guest count.',
        'Outline immediate containment measures taken (resetting all master keycard algorithms, rotating PMS database encryption keys).',
        'Detail processor accountability if the breach originated from a third-party valet, spa, or Wi-Fi vendor under Section 8(2).',
        'Draft transparent, non-technical guest advisory communications in English and Hindi.',
      ],
      reportingRequirements: 'Formal Form 8(6) DPB filing: Hotel chain registration, DPO contact details, compromised guest count, remediation timeline.',
      evidencePreservation: 'Preserve digitally signed submission receipts and regulatory transmission logs.',
      penalRiskIfMissed: 'Failure to notify DPB incurs statutory penalty of up to ₹200 Crore under Section 33(1).',
    },
    {
      phaseId: 'HT-P4',
      timeRange: '48:00 – 72:00 Hours',
      hourStart: 48,
      hourEnd: 72,
      phaseTitle: 'Direct Guest Breach Notification & Public Transparency',
      statutoryDeadline: 'Hour 72:00 (Dual Notice Execution)',
      priorityLevel: 'HIGH',
      leadResponder: 'Hotel DPO, Guest Relations Director & Corporate PR Head',
      actionItems: [
        'Transmit personalized breach notifications to all impacted guests via email and SMS detailing what data elements were compromised.',
        'Advise guests on defensive actions: immediately report compromised credit cards to issuing banks, monitor loyalty accounts, reset passwords.',
        'Activate dedicated 24/7 Guest Privacy Helpline and publish FAQ advisory on hotel chain official website.',
        'Deliver finalized comprehensive forensic investigation report to the Data Protection Board.',
      ],
      reportingRequirements: 'Notice delivered to every impacted Data Principal + Public transparency advisory banner on hotel booking portals.',
      evidencePreservation: 'Log verified delivery receipts for all guest SMS and email transmissions.',
      penalRiskIfMissed: 'Failure to inform affected guests triggers up to ₹200 Crore fine for violation of Section 8(6).',
    },
    {
      phaseId: 'HT-P5',
      timeRange: 'Post-72 Hours',
      hourStart: 72,
      hourEnd: 168,
      phaseTitle: 'Section 32 Voluntary Undertaking, Audit & Legal Settlement',
      statutoryDeadline: 'Day 4 to Day 30 (Regulatory Resolution)',
      priorityLevel: 'ONGOING',
      leadResponder: 'Board of Directors, General Counsel & Independent Cyber Auditors',
      actionItems: [
        'Submit formal Section 32 Voluntary Undertaking to DPB specifying architectural security upgrades and staff re-training programs.',
        'Participate in DPB inquiry hearings under Section 27 and present evidence of comprehensive mitigation efforts.',
        'Enforce contractual liability and financial indemnity recovery against third-party PMS or Wi-Fi vendors (§8(2)).',
        'Conduct full-scale penetration testing of all hotel IoT systems, smart TVs, and property Wi-Fi infrastructures.',
      ],
      reportingRequirements: 'Monthly compliance audit reports submitted to DPB pursuant to accepted Section 32 Undertaking.',
      evidencePreservation: 'Secure all incident artifacts, remediation patch logs, and guest communications for 5 years.',
      penalRiskIfMissed: 'Defaulting on Voluntary Undertaking leads to maximum statutory fines and potential revocation of hotel operating permits.',
    },
  ],

  ENTERPRISE: [
    {
      phaseId: 'ENT-P1',
      timeRange: '00:00 – 06:00 Hours',
      hourStart: 0,
      hourEnd: 6,
      phaseTitle: 'SOC Anomaly Detection, Blast-Radius Containment & CERT-In Filing',
      statutoryDeadline: 'Hour 06:00 (Mandatory CERT-In 6-Hour Alert)',
      priorityLevel: 'IMMEDIATE',
      leadResponder: 'Head of SOC, Cloud Security Architect & CISO',
      actionItems: [
        'Revoke compromised API tokens, service accounts, and session keys identified by SIEM/SOAR automated alarms.',
        'Isolate compromised cloud Kubernetes clusters, multi-tenant databases, or microservices to prevent lateral network movement.',
        'Submit mandatory 6-hour cybersecurity incident notification to CERT-In under Cyber Security Directions 2022.',
        'Convene Enterprise Incident Response Team including DPO, VP Engineering, and Chief Legal Officer.',
      ],
      reportingRequirements: 'CERT-In emergency incident notice (affected IP CIDR blocks, cloud provider ARN, incident classification).',
      evidencePreservation: 'Preserve cloud VPC flow logs, Kubernetes audit logs, container memory dumps, and immutable cloud audit trails.',
      penalRiskIfMissed: 'Failure to contain cloud exfiltration risks total tenant data compromise and ₹250 Crore penalty (§8(5)).',
    },
    {
      phaseId: 'ENT-P2',
      timeRange: '06:00 – 24:00 Hours',
      hourStart: 6,
      hourEnd: 24,
      phaseTitle: 'Multi-Tenant Forensics, Customer Scoping & DPB Notification Prep',
      statutoryDeadline: 'Hour 24:00 (Blast-Radius & Customer Scoping)',
      priorityLevel: 'CRITICAL',
      leadResponder: 'Enterprise DPO & External Forensics Advisory Firm',
      actionItems: [
        'Determine cross-tenant exposure: verify whether multi-tenant isolation barriers held or if attacker achieved cross-tenant data exfiltration.',
        'Calculate exact tally of impacted Data Principals (B2B client employees, platform end-users, internal staff).',
        'Evaluate sensitivity of exposed data assets: proprietary source code, hashed passwords, financial records, PII.',
        'Open official communication channel with the Data Protection Board of India (DPB).',
      ],
      reportingRequirements: 'Preliminary breach advisory to DPB liaison desk detailing compromised cloud regions, tenant count, and mitigation status.',
      evidencePreservation: 'Generate SHA-256 cryptographic hashes for all exfiltrated data query logs and database replica snapshots.',
      penalRiskIfMissed: 'Inaccurate tenant scoping amplifies penalty multiplier under Section 33(2) for failure to demonstrate diligence.',
    },
    {
      phaseId: 'ENT-P3',
      timeRange: '24:00 – 48:00 Hours',
      hourStart: 24,
      hourEnd: 48,
      phaseTitle: 'Statutory DPB Notification (§8(6)) & B2B Customer Briefings',
      statutoryDeadline: 'Hour 48:00 (DPB Formal Filing & B2B Client Alert)',
      priorityLevel: 'MANDATORY',
      leadResponder: 'Enterprise DPO, Chief Legal Officer & VP Customer Success',
      actionItems: [
        'Transmit formal digital Breach Intimation under Section 8(6) to the Data Protection Board of India.',
        'Provide comprehensive technical incident details: vector of entry (e.g. zero-day vulnerability, credential stuffing), affected database schemas, and mitigations.',
        'Deliver contractual security breach notifications to enterprise B2B customers whose tenant environments were impacted.',
        'Deploy emergency patches, enforce global password resets, and rotate all enterprise signing keys.',
      ],
      reportingRequirements: 'Official Form 8(6) DPB filing: Corporate CIN, DPO contact, affected tenant metrics, security patch commits, forensic findings.',
      evidencePreservation: 'Archive submitted regulatory documents and customer notification delivery receipts.',
      penalRiskIfMissed: 'Failure to notify DPB incurs statutory penalty of up to ₹200 Crore under Item 2 of The Schedule.',
    },
    {
      phaseId: 'ENT-P4',
      timeRange: '48:00 – 72:00 Hours',
      hourStart: 48,
      hourEnd: 72,
      phaseTitle: 'Direct End-User Notification & Public Security Advisory',
      statutoryDeadline: 'Hour 72:00 (Dual Notice Completion)',
      priorityLevel: 'HIGH',
      leadResponder: 'Enterprise DPO, Corporate Communications & Security Engineering',
      actionItems: [
        'Dispatch individualized breach notices to all impacted Data Principals via verified email and in-app administrative banners (§8(6)).',
        'Provide actionable security instructions: enforce immediate MFA reactivation, revoke third-party OAuth app permissions, and reset API tokens.',
        'Publish transparent Security Advisory on company Trust & Security portal detailing root cause and remediations.',
        'Submit completed, signed forensic root-cause analysis (RCA) report to the Data Protection Board.',
      ],
      reportingRequirements: 'Direct notification delivered to all affected individual users + public Security Advisory published on official status page.',
      evidencePreservation: 'Maintain cryptographic delivery logs of all outgoing email and in-app notification dispatches.',
      penalRiskIfMissed: 'Failure to inform affected Data Principals violates Section 8(6) with statutory liability up to ₹200 Crore.',
    },
    {
      phaseId: 'ENT-P5',
      timeRange: 'Post-72 Hours',
      hourStart: 72,
      hourEnd: 168,
      phaseTitle: 'Voluntary Undertaking §32, DPB Inquiry Defense & Architecture Overhaul',
      statutoryDeadline: 'Day 4 to Day 30 (Statutory Resolution & Audit)',
      priorityLevel: 'ONGOING',
      leadResponder: 'CEO, Board Audit Committee, General Counsel & External Privacy Auditors',
      actionItems: [
        'Submit binding Section 32 Voluntary Undertaking to DPB committing to zero-trust architecture rollout and third-party code audits.',
        'Represent enterprise during DPB hearings and inquiry proceedings under Section 27 and Section 28.',
        'Initiate contractual indemnity actions against responsible sub-processors under Section 8(2) Data Processing Agreements.',
        'Conduct enterprise-wide Data Protection Impact Assessment (DPIA) and re-certify ISO 27701 and SOC 2 Type II compliance.',
      ],
      reportingRequirements: 'Quarterly compliance progression updates submitted to DPB pursuant to accepted Section 32 Voluntary Undertaking.',
      evidencePreservation: 'Retain all incident response logs, forensic artifacts, and customer communications in WORM storage for 7 years.',
      penalRiskIfMissed: 'Non-compliance with DPB orders risks maximum penalties (₹250 Cr) and government blocking orders under Section 37.',
    },
  ],

  WEBSITE: [
    {
      phaseId: 'WEB-P1',
      timeRange: '00:00 – 06:00 Hours',
      hourStart: 0,
      hourEnd: 6,
      phaseTitle: 'Database Isolation, API Credential Revocation & CERT-In Notice',
      statutoryDeadline: 'Hour 06:00 (CERT-In 6-Hour Emergency Alert)',
      priorityLevel: 'IMMEDIATE',
      leadResponder: 'Site Reliability Engineering (SRE) Lead, Head of AppSec & CISO',
      actionItems: [
        'Block malicious IP ranges and rogue API keys executing automated customer credential-stuffing or database exfiltration.',
        'Isolate compromised web servers, customer database read replicas, and payment callback endpoints behind emergency WAF rules.',
        'Submit mandatory 6-hour cybersecurity incident intimation to CERT-In in compliance with statutory directions.',
        'Alert Website Data Protection Officer (DPO), Legal Counsel, and Executive Leadership.',
      ],
      reportingRequirements: 'Emergency incident filing to CERT-In (attack vector, affected domain URLs, preliminary IP threat intelligence).',
      evidencePreservation: 'Capture web server access logs, WAF telemetry, database query histories, and CDN edge cache snapshots.',
      penalRiskIfMissed: 'Failure to stop active data scraping violates Section 8(5), triggering fines up to ₹250 Crore.',
    },
    {
      phaseId: 'WEB-P2',
      timeRange: '06:00 – 24:00 Hours',
      hourStart: 6,
      hourEnd: 24,
      phaseTitle: 'Customer Account Scoping, PII Exfiltration Audit & DPB Contact',
      statutoryDeadline: 'Hour 24:00 (Customer Risk Scoping & DPB Channel)',
      priorityLevel: 'CRITICAL',
      leadResponder: 'Website DPO & Independent Cyber Forensics Firm',
      actionItems: [
        'Audit database transaction logs to determine the exact number of leaked customer accounts, delivery addresses, and saved phone numbers.',
        'Determine whether payment card tokens, UPI IDs, or account passwords were exposed in plaintext or hashed formats.',
        'Investigate whether third-party marketing tracking pixels or checkout SDKs were leveraged as the initial breach vector.',
        'Establish direct communication line with the Data Protection Board of India (DPB).',
      ],
      reportingRequirements: 'Preliminary incident report to DPB detailing potential consumer financial harm, credential leakage, and mitigation steps taken.',
      evidencePreservation: 'Generate cryptographic hash manifests of database query logs and compromised consumer record exports.',
      penalRiskIfMissed: 'Underestimating breach scope exposes platform to aggravated penalties under Section 33(2).',
    },
    {
      phaseId: 'WEB-P3',
      timeRange: '24:00 – 48:00 Hours',
      hourStart: 24,
      hourEnd: 48,
      phaseTitle: 'Formal Breach Intimation to Data Protection Board (§8(6))',
      statutoryDeadline: 'Hour 48:00 (Statutory Board Notification)',
      priorityLevel: 'MANDATORY',
      leadResponder: 'Website DPO & General Legal Counsel',
      actionItems: [
        'Submit formal DPDPA Section 8(6) Breach Notification to the DPB detailing breach nature, exfiltration vector, and customer impact metrics.',
        'Document technical security measures implemented (enforcing global password resets, rotating database cryptographic salts, deploying CAPTCHA).',
        'Review processor liability for logistics delivery partners or external customer support call centers implicated in the leak under Section 8(2).',
        'Prepare consumer breach advisory in plain, accessible language in English and official regional Indian languages.',
      ],
      reportingRequirements: 'Official Form 8(6) DPB filing: Website entity registration, DPO contact details, affected consumer count, remediation milestones.',
      evidencePreservation: 'Archive timestamped regulatory submission receipts and cryptographically verified digital signatures.',
      penalRiskIfMissed: 'Failure to notify the Board carries penalties up to ₹200 Crore under Section 33(1).',
    },
    {
      phaseId: 'WEB-P4',
      timeRange: '48:00 – 72:00 Hours',
      hourStart: 48,
      hourEnd: 72,
      phaseTitle: 'Direct Consumer Notification & Transparent Security Advisory',
      statutoryDeadline: 'Hour 72:00 (Dual Notice Execution Mandate)',
      priorityLevel: 'HIGH',
      leadResponder: 'Website DPO, Customer Care VP & Communications Lead',
      actionItems: [
        'Dispatch direct breach notifications to every affected consumer via registered SMS and email detailing compromised data fields (§8(6)).',
        'Provide clear consumer guidance: enforce password reset upon next login, warn against phishing calls claiming to be delivery agents.',
        'Publish prominent Security Notice banner on website homepage and mobile app launch screen.',
        'Submit finalized comprehensive forensic investigation report and root-cause analysis (RCA) to the Data Protection Board.',
      ],
      reportingRequirements: 'Direct consumer notification completed via SMS/Email + transparent public advisory published on website.',
      evidencePreservation: 'Export and preserve carrier delivery receipts for all outgoing consumer notification dispatches.',
      penalRiskIfMissed: 'Failure to inform affected consumers triggers up to ₹200 Crore fine for breach of Section 8(6).',
    },
    {
      phaseId: 'WEB-P5',
      timeRange: 'Post-72 Hours',
      hourStart: 72,
      hourEnd: 168,
      phaseTitle: 'Section 32 Voluntary Undertaking, DPB Inquiries & Security Hardening',
      statutoryDeadline: 'Day 4 to Day 30 (Statutory Resolution & Audit)',
      priorityLevel: 'ONGOING',
      leadResponder: 'Board of Directors, General Counsel & External Cyber Audit Firm',
      actionItems: [
        'Submit Section 32 Voluntary Undertaking to DPB specifying bot mitigation investments, automated data purging, and staff privacy training.',
        'Represent platform during DPB inquiry proceedings and technical audits under Section 27 and Section 28.',
        'Pursue contractual indemnification from responsible third-party software vendors or logistics aggregators under Section 8(2).',
        'Conduct rigorous penetration testing and data hygiene audit to ensure complete deletion of orphan customer data (§8(7)).',
      ],
      reportingRequirements: 'Periodic compliance milestone reports submitted to DPB pursuant to accepted Section 32 Undertaking.',
      evidencePreservation: 'Retain all incident logs, forensic reports, and consumer dispute records for a minimum of 5 years.',
      penalRiskIfMissed: 'Breach of Voluntary Undertaking or recurring negligence risks ₹250 Crore fine and platform blocking order under Section 37.',
    },
  ],
}



export const DPDPA_SECTIONS: DpdpaSection[] = BASE_DPDPA_SECTIONS.map((sec) => {
  const full = FULL_STATUTE_BY_SECTION[sec.num]
  return {
    ...sec,
    statutoryText: full?.statutoryText || sec.statutorySummary,
    illustrations: full?.illustrations || [],
    executiveSummary: full?.executiveSummary || '',
    keyPrinciples: full?.keyPrinciples || [],
    complianceChecklist: full?.complianceChecklist || [],
    applicableRules: full?.applicableRules || [],
  }
})
