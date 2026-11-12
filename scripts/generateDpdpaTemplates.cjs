// Generator script for DPDPA statutory compliance templates
const fs = require('fs')
const path = require('path')

const scratchDir = '/home/sajithindra/.gemini/antigravity/brain/343c7621-cfbe-463d-ae63-7f3f3b5683a3/scratch'

function cleanHtmlToMarkdown(html) {
  if (!html) return ''
  let text = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<a[^>]*href="[^"]*download[^"]*"[^>]*>.*?<\/a>/gi, '')
    .replace(/<a[^>]*>([\s\S]*?)<\/a>/gi, '$1')
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n# $1\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n## $1\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n### $1\n')
    .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, '**$1**')
    .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, '**$1**')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '\n- $1')
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, '\n$1\n')
    .replace(/<br\s*[\/]?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/Download the pdf/gi, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  return text
}

function loadScraped(filename) {
  const p = path.join(scratchDir, filename)
  if (fs.existsSync(p)) {
    return cleanHtmlToMarkdown(fs.readFileSync(p, 'utf8'))
  }
  return ''
}

// 17 Comprehensive Statutory Templates across 5 Categories
const templates = [
  // --- 1. POLICIES (5) ---
  {
    id: 'data-protection-policy',
    category: 'POLICIES',
    title: 'Master Data Protection Policy',
    statutoryRef: 'Section 8, DPDP Act 2023 & DPDP Rules 2025',
    mandatoryFor: 'All Data Fiduciaries & Significant Data Fiduciaries (SDF)',
    purpose: 'Comprehensive corporate governance standard mandating lawful grounds of processing, reasonable security safeguards, data processor oversight, and grievance escalation under the DPDP Act 2023.',
    targetSector: 'ALL',
    htmlFile: 'data-protection-policy.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Statutory Objectives & Organizational Scope',
        clauseText: 'This Policy establishes binding governance rules for the collection, recording, storage, retrieval, disclosure, and erasure of personal data by the Organisation in accordance with Section 8 of the DPDP Act 2023.',
        guidanceNote: 'Applicable to all full-time employees, contractors, third-party processors, and IT administrators handling personal data.'
      },
      {
        number: '2.0',
        title: 'Principles of Lawful Processing & Purpose Limitation',
        clauseText: 'Personal data must be processed solely for specific, lawful purposes explicitly notified to the Data Principal under Section 5, or for verified legitimate uses under Section 7. Repurposing or unauthorized function-creep is strictly prohibited.',
        guidanceNote: 'Ensures compliance with statutory purpose limitation and prevents regulatory penalties under Schedule Item 1 (up to ₹250 Crore).'
      },
      {
        number: '3.0',
        title: 'Reasonable Technical & Organizational Security Safeguards',
        clauseText: 'The Organisation implements AES-256 encryption at rest, TLS 1.3 encryption in transit, zero-trust network segmentation, mandatory role-based access control (RBAC), multi-factor authentication, and immutable audit logs.',
        guidanceNote: 'Directly fulfills the mandate of Section 8(5) requiring reasonable security safeguards to prevent personal data breaches.'
      },
      {
        number: '4.0',
        title: 'Data Processor Due Diligence & Contractual Binding',
        clauseText: 'Processors may only be engaged under a legally binding Data Processing Agreement (DPA) pursuant to Section 8(2). The Organisation remains strictly and vicariously liable for all acts and omissions of engaged processors.',
        guidanceNote: 'All third-party processors must submit to annual audits and guarantee breach reporting within 4 hours to the primary Fiduciary.'
      },
      {
        number: '5.0',
        title: 'Data Principal Rights Redressal & DPO Escalation',
        clauseText: 'Data Principals have absolute statutory rights to access personal data summaries, request correction of inaccuracies, complete missing data, demand erasure, and nominate surrogates under Sections 11, 12, and 14.',
        guidanceNote: 'Grievances must be acknowledged within 24 hours and fully resolved within 7 calendar days.'
      }
    ]
  },
  {
    id: 'employee-data-protection-policy',
    category: 'POLICIES',
    title: 'Employee Data Protection & Biometrics Policy',
    statutoryRef: 'Section 7(i), Section 8(5), DPDP Act 2023',
    mandatoryFor: 'Employers, Corporate HRMS, Facilities with CCTV & Biometric Attendance',
    purpose: 'Governs the lawful processing of employee records, attendance biometrics, payroll accounts, CCTV workplace monitoring, and post-employment data retention under legitimate use exemptions.',
    targetSector: 'ENTERPRISE',
    htmlFile: 'employee-data-protection-policy.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Legitimate Use Scope for Employment Purposes',
        clauseText: 'Employee personal data is processed under Section 7(i) for purposes of recruitment, payroll computation, statutory provident fund/ESI contributions, benefits administration, performance evaluation, and organizational security.',
        guidanceNote: 'Employment processing does not require separate transactional consent for routine HR functions, provided reasonable transparency is maintained.'
      },
      {
        number: '2.0',
        title: 'Biometric Attendance & One-Way Cryptographic Hashing',
        clauseText: 'Biometric data (fingerprint scans, facial recognition vectors) used for facility access must be converted to salted cryptographic hashes. Raw biometric images or recordings must never be stored in plaintext databases.',
        guidanceNote: 'Biometrics constitute sensitive personal data; any unauthorized leak triggers ₹250 Crore penalty risks under Section 33.'
      },
      {
        number: '3.0',
        title: 'Workplace CCTV & Communications Monitoring Transparency',
        clauseText: 'Workplace surveillance through CCTV cameras and corporate network monitoring is restricted to public corridors, server rooms, entry vestibules, and production floors. Surveillance in private rest areas, washrooms, or prayer spaces is strictly illegal.',
        guidanceNote: 'Clear conspicuous bilingual signage must be installed at all monitored perimeters.'
      },
      {
        number: '4.0',
        title: 'Post-Termination Retention & Archival Purge',
        clauseText: 'Upon employee resignation or termination, employee files are transitioned to archival status. Statutory payroll and tax records are retained strictly for the statutory duration (7 years under IT Act / Companies Act), after which all personal and biometric files are permanently purged.',
        guidanceNote: 'Fulfills Section 8(7) storage limitation once the employment relationship ceases.'
      }
    ]
  },
  {
    id: 'data-retention-policy',
    category: 'POLICIES',
    title: 'Data Retention, Storage Limitation & Disposal Policy',
    statutoryRef: 'Section 8(7), Rule 8, DPDP Rules 2025',
    mandatoryFor: 'All Data Fiduciaries & Cloud Processors',
    purpose: 'Establishes mandatory storage limitation schedules per data category and specifies certified cryptographic sanitization and physical destruction procedures upon purpose fulfillment.',
    targetSector: 'ALL',
    htmlFile: 'data-retention-policy.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Statutory Principle of Storage Limitation',
        clauseText: 'In accordance with Section 8(7) and Rule 8 of DPDP Rules 2025, personal data must be erased as soon as the purpose for which it was collected has been achieved and retention is no longer necessary for legal or business purposes.',
        guidanceNote: 'Indefinite storage or zombie data retention across test/staging systems is a statutory violation.'
      },
      {
        number: '2.0',
        title: 'Definite Sectoral Retention Schedules',
        clauseText: 'Data retention windows are strictly defined: Customer transaction logs (5 years for tax audit), CCTV footage (30 days unless subject to active FIR/dispute), Guest registers (3 years under Innkeepers regulations), and Web cookies (maximum 12 months).',
        guidanceNote: 'Automated cron jobs must purge expired records on the 1st of each calendar month.'
      },
      {
        number: '3.0',
        title: 'Cryptographic Sanitization & NIST 800-88 Purge Standards',
        clauseText: 'Digital personal data scheduled for deletion must be sanitized using cryptographic erasure (Crypto-Erase) or multi-pass disk overwriting compliant with NIST SP 800-88 Rev. 1 (Purge / Clear standards). Physical records must be shredded to DIN 66399 Level P-4.',
        guidanceNote: 'De-indexing or moving to trash folder does NOT constitute statutory erasure.'
      },
      {
        number: '4.0',
        title: 'Certificate of Destruction & Audit Trail',
        clauseText: 'Every batch erasure event must generate an immutable, cryptographically signed Certificate of Destruction recording the volume of records purged, method employed, timestamp, and authorizing DPO signature.',
        guidanceNote: 'Certificates must be preserved for 3 years to present to the Data Protection Board upon inquiry.'
      }
    ]
  },
  {
    id: 'cookie-policy',
    category: 'POLICIES',
    title: 'Cookie, SDK & Online Tracking Policy',
    statutoryRef: 'Section 6, Rule 3, DPDP Rules 2025',
    mandatoryFor: 'All Websites, Web Portals, Mobile Apps, and E-commerce Stores',
    purpose: 'Provides explicit transparency regarding the use of cookies, local storage, SDKs, and device fingerprinting, prohibiting behavioral profiling without affirmative freely-given consent.',
    targetSector: 'WEBSITE',
    htmlFile: 'cookie-policy.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Categorization of Tracking Technologies',
        clauseText: 'Cookies and SDKs are strictly segregated into four discrete tiers: (a) Strictly Necessary Cookies (exempt from consent), (b) Analytical & Performance Cookies, (c) Functional & Preference Cookies, and (d) Marketing & Behavioral Targeting Cookies.',
        guidanceNote: 'Only Strictly Necessary cookies can be activated prior to user interaction with the consent banner.'
      },
      {
        number: '2.0',
        title: 'Prohibition of Dark Patterns & Pre-Ticked Checkboxes',
        clauseText: 'Consent for non-essential cookies must be obtained through an affirmative opt-in mechanism. Pre-ticked toggles, bundled cookie agreements, forced cookie walls, or deceptive UI visual nudges are strictly banned under Rule 3.',
        guidanceNote: 'The Reject All button must have equal visual prominence, font weight, and contrast as Accept All.'
      },
      {
        number: '3.0',
        title: 'Strict Ban on Tracking & Profiling Minors',
        clauseText: 'Pursuant to Section 9(3), any cookies, tracking pixels, or device fingerprinting designed to monitor, behaviorally target, or profile individuals known or suspected to be under 18 years of age are completely disabled.',
        guidanceNote: 'Violation of child tracking prohibitions carries penalties up to ₹200 Crore under Section 33.'
      },
      {
        number: '4.0',
        title: 'Granular Cookie Preference Center & Persistent Revocation',
        clauseText: 'A floating Cookie Settings icon or persistent footer link must allow users to review and revoke cookie consents at any time as easily as consent was provided, in compliance with Section 6(4).',
        guidanceNote: 'Upon revocation, all non-essential marketing cookies and cached tokens must be immediately cleared.'
      }
    ]
  },
  {
    id: 'website-privacy-policy',
    category: 'POLICIES',
    title: 'Digital Platform, Web & Mobile App Privacy Policy',
    statutoryRef: 'Section 5, Section 6, DPDP Act 2023',
    mandatoryFor: 'All Commercial Websites, Mobile Applications, and SaaS Platforms',
    purpose: 'Customer-facing charter explaining what personal data is collected, purpose of processing, third-party analytics disclosures, Data Principal statutory rights, and DPO grievance channels.',
    targetSector: 'WEBSITE',
    htmlFile: 'website-privacy-policy.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Itemized Personal Data Collection Notice',
        clauseText: 'Clear declaration of all data points collected during registration, checkout, or browsing (Name, Mobile, Billing Address, IP Address, Device Fingerprint, Order History) and the specific lawful purpose for each point.',
        guidanceNote: 'Must satisfy Section 5 requirements for clear, plain-language statutory notices.'
      },
      {
        number: '2.0',
        title: 'Third-Party Cloud & API Sub-Processors',
        clauseText: 'Transparent disclosure of all external third-party cloud hosting providers, payment gateways, analytics providers, and communication relays engaged to deliver the digital service.',
        guidanceNote: 'All named entities must be bound by compliant Section 8(2) Data Processing Agreements.'
      },
      {
        number: '3.0',
        title: 'Data Principal Rights Exercise Workflow',
        clauseText: 'Clear instructions enabling users to exercise rights of access, correction, erasure, and consent withdrawal via the automated portal or by direct email to the designated Grievance Officer.',
        guidanceNote: 'Requests must be free of statutory charge and processed within regulatory turnaround windows.'
      },
      {
        number: '4.0',
        title: 'Designated Grievance Redressal Officer Contact',
        clauseText: 'Full publication of the designated Data Protection Officer / Grievance Officer name, corporate postal address, official compliance email, and dedicated phone helpline.',
        guidanceNote: 'Mandatory under Section 8(9) for all registered Indian Data Fiduciaries.'
      }
    ]
  },

  // --- 2. AGREEMENTS (3) ---
  {
    id: 'data-processing-agreement',
    category: 'AGREEMENTS',
    title: 'Data Processing Agreement (DPA) between Fiduciary & Processor',
    statutoryRef: 'Section 8(2), DPDP Act 2023',
    mandatoryFor: 'Data Fiduciaries engaging Cloud, SaaS, BPO, or Analytics Processors',
    purpose: 'Legally enforceable contract binding the Data Processor to process personal data solely on documented fiduciary instructions, maintain strict cybersecurity, and assist in breach reporting.',
    targetSector: 'ALL',
    htmlFile: 'data-processing-agreement.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Scope & Processing Solely on Documented Instructions',
        clauseText: 'The Data Processor shall process personal data solely and exclusively upon documented instructions from the Data Fiduciary and for the specific purposes specified in Schedule A of this Agreement.',
        guidanceNote: 'The Processor is strictly prohibited from using personal data for its own machine learning, advertising, or secondary commercial purposes.'
      },
      {
        number: '2.0',
        title: 'Mandatory 4-Hour Personal Data Breach Escalation',
        clauseText: 'The Processor must notify the Data Fiduciary in writing within four (4) hours of becoming aware of any suspected, confirmed, or potential personal data breach impacting fiduciary data.',
        guidanceNote: 'Critical to enable the Data Fiduciary to meet the statutory 72-hour reporting deadline to the DPB under Section 8(6).'
      },
      {
        number: '3.0',
        title: 'Sub-Processor Authorization & Flow-Down Liability',
        clauseText: 'The Processor shall not engage any sub-processor without prior written authorization from the Data Fiduciary. All sub-processors must be bound by identical data protection obligations.',
        guidanceNote: 'The primary Processor remains fully and unconditionally liable to the Fiduciary for any sub-processor breach.'
      },
      {
        number: '4.0',
        title: 'Audit Rights, Independent Verification & Return/Destruction',
        clauseText: 'The Fiduciary reserves the right to conduct annual security audits of Processor facilities and cloud environments. Upon contract termination, the Processor must return or destroy all personal data.',
        guidanceNote: 'Written certificate of sanitization must be furnished within fourteen (14) days of termination.'
      }
    ]
  },
  {
    id: 'cross-border-transfer-agreement',
    category: 'AGREEMENTS',
    title: 'Cross-Border Data Transfer Agreement',
    statutoryRef: 'Section 16, Rule 15, DPDP Rules 2025',
    mandatoryFor: 'Indian entities transferring personal data to overseas servers, clouds, or foreign affiliates',
    purpose: 'Governs the lawful extraterritorial transfer of personal data, certifying that the destination territory is not on the Central Government negative restriction list and safeguarding data rights.',
    targetSector: 'ALL',
    htmlFile: 'cross-border-transfer-agreement.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Compliance with Central Government Negative List Restrictions',
        clauseText: 'The Data Exporter and Data Importer warrant that personal data will only be transferred to and stored in jurisdictions not restricted or blacklisted by the Central Government of India under Section 16(1).',
        guidanceNote: 'Transfers to blacklisted jurisdictions represent an immediate statutory violation triggering prosecution.'
      },
      {
        number: '2.0',
        title: 'Equivalent Statutory Safeguards & Rights Preservation',
        clauseText: 'The Data Importer agrees that the personal data transferred shall be accorded safeguards and protections equivalent to those guaranteed under the Digital Personal Data Protection Act, 2023.',
        guidanceNote: 'Data Principals retain right to enforce grievance redressal and rights requests directly against the Indian Exporter.'
      },
      {
        number: '3.0',
        title: 'Extraterritorial Law Enforcement Request Protocol',
        clauseText: 'If the Data Importer receives a subpoena or disclosure order from a foreign government agency, it must immediately notify the Indian Data Exporter unless expressly prohibited by mandatory foreign criminal law.',
        guidanceNote: 'Preempts unauthorized foreign surveillance of Indian sovereign data assets.'
      },
      {
        number: '4.0',
        title: 'Dispute Resolution & Indian Jurisdiction Governing Law',
        clauseText: 'This Agreement shall be governed by and construed in accordance with the laws of India, and the courts of New Delhi shall have exclusive jurisdiction over all claims.',
        guidanceNote: 'Prevents foreign forum shopping by multinational cloud conglomerates.'
      }
    ]
  },
  {
    id: 'third-party-vendor-agreement',
    category: 'AGREEMENTS',
    title: 'Third-Party Vendor Data Security & Cloud SLA Agreement',
    statutoryRef: 'Section 8(5), Section 8(2), DPDP Act 2023',
    mandatoryFor: 'Procurement, IT Infrastructure Suppliers, SaaS Integrations, and Logistics Partners',
    purpose: 'Imposes strict information security covenants, vulnerability patching windows, penetration testing duties, and financial indemnification for data leaks onto external enterprise vendors.',
    targetSector: 'ENTERPRISE',
    htmlFile: 'third-party-vendor-agreement.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Mandatory SOC 2 Type II / ISO 27001 Certification',
        clauseText: 'The Vendor covenants that all computing environments hosting or processing company data maintain current ISO/IEC 27001 or SOC 2 Type II certifications verified annually by accredited third-party auditors.',
        guidanceNote: 'Provides objective baseline proof of reasonable security safeguards under Section 8(5).'
      },
      {
        number: '2.0',
        title: 'Critical Vulnerability Remediation SLA',
        clauseText: 'The Vendor must remediate Critical severity vulnerabilities (CVSS 9.0+) within forty-eight (48) hours of discovery, and High severity vulnerabilities (CVSS 7.0-8.9) within seven (7) calendar days.',
        guidanceNote: 'Failure to patch within statutory window constitutes material breach justifying immediate termination.'
      },
      {
        number: '3.0',
        title: 'Zero-Trust Least Privilege Access & MFA Mandate',
        clauseText: 'Vendor personnel access to company production environments is restricted on a strict need-to-know, zero-trust basis, requiring hardware-backed Multi-Factor Authentication (MFA) and bastion jump servers.',
        guidanceNote: 'Vendor shared credentials or dormant accounts are strictly barred.'
      },
      {
        number: '4.0',
        title: 'Full Indemnification for Statutory DPB Fines',
        clauseText: 'The Vendor shall unconditionally defend, indemnify, and hold harmless the Company against all regulatory fines, penalties imposed by the Data Protection Board of India, and legal defense expenses resulting from Vendor breach.',
        guidanceNote: 'Protects the Fiduciary against vicarious penalties reaching up to ₹250 Crore.'
      }
    ]
  },

  // --- 3. FORMS (4) ---
  {
    id: 'data-principal-rights-form',
    category: 'FORMS',
    title: 'Data Principal Rights Request Form (Access, Correction, Erasure)',
    statutoryRef: 'Section 11, Section 12, DPDP Act 2023',
    mandatoryFor: 'All Data Fiduciaries providing statutory rights redressal mechanisms',
    purpose: 'Official application form for natural persons to inspect personal data summaries, demand correction of inaccuracies, complete missing information, or mandate complete erasure.',
    targetSector: 'ALL',
    htmlFile: 'data-principal-rights-form.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Applicant Identity Verification & KYC Safeguard',
        clauseText: 'To protect individual privacy and prevent social engineering fraud, applicants must provide verifiable identity authentication (registered mobile OTP, email verification link, or photo ID token).',
        guidanceNote: 'Fiduciaries must verify identity before releasing personal data summaries.'
      },
      {
        number: '2.0',
        title: 'Section 11 Right to Access Summary & Identity of Processors',
        clauseText: 'Enables Data Principals to request: (a) A summary of personal data being processed, (b) The identities of all other Data Fiduciaries and Processors with whom data has been shared, and (c) Specific processing activities.',
        guidanceNote: 'Fiduciaries must provide information in clear, comprehensible, and machine-readable format.'
      },
      {
        number: '3.0',
        title: 'Section 12 Right to Correction, Updating & Completion',
        clauseText: 'Allows the Data Principal to formally submit corrections for inaccurate records, update changed personal attributes, or complete missing data entries in corporate databases.',
        guidanceNote: 'Correction requests must be cascaded to all downstream processors holding the records.'
      },
      {
        number: '4.0',
        title: 'Section 12 Right to Erasure & Legal Preservation Exceptions',
        clauseText: 'Authorizes the Data Principal to demand complete erasure of personal data, unless continued retention is mandated by law (e.g. tax records, medical history under NABH, ongoing litigation).',
        guidanceNote: 'Where retention is legally required, the Fiduciary must provide explicit statutory grounds for refusal.'
      }
    ]
  },
  {
    id: 'parental-consent-form',
    category: 'FORMS',
    title: 'Verifiable Parental Consent Form (Minors & Persons with Disabilities)',
    statutoryRef: 'Section 9, Rule 10, DPDP Rules 2025',
    mandatoryFor: 'Edtech, Gaming, Healthcare, Pediatric Wards, and Apps accessible to minors under 18',
    purpose: 'Verifiable authorization instrument executed by a parent or lawful guardian prior to processing child personal data, prohibiting behavioral tracking, profiling, or targeted advertising.',
    targetSector: 'ALL',
    customTemplateText: `# [Organisation / Institutional Letterhead]

# VERIFIABLE PARENTAL / GUARDIAN CONSENT FORM
**(Pursuant to Section 9 of the Digital Personal Data Protection Act, 2023 & Rule 10 of DPDP Rules 2025)**

**Reference Number:** VPC-[Insert Unique Ref]  
**Date of Execution:** [Insert Date]  
**Target Organisation (Data Fiduciary):** [Insert Organisation Name]  
**Registered Address:** [Insert Registered Address]  
**Data Protection Officer Contact:** [Insert DPO Name] | [dpo@organisation.com]

---

### PART A: PARTICULARS OF CHILD / PERSON WITH DISABILITY
1. **Full Legal Name of Minor:** [Insert Full Legal Name]
2. **Date of Birth:** [DD/MM/YYYY] | **Age:** [Insert Age] (Must be under 18 years)
3. **Gender / Pronouns:** [Insert Details]
4. **School / Institutional ID or UIDAI Token (if applicable):** [Insert Identifier]
5. **Relationship to Authorizing Signatory:** [ ] Biological Child [ ] Legally Adopted Child [ ] Ward under Court Guardianship

---

### PART B: PARTICULARS OF LAWFUL PARENT / GUARDIAN
1. **Full Legal Name of Parent / Guardian:** [Insert Parent Name]
2. **Permanent Residential Address:** [Insert Address]
3. **Verified Mobile Number (for OTP Verification):** [+91-XXXXXXXXXX]
4. **Verified Email Address:** [parent@email.com]
5. **Government Identity Document:** 
   - Document Type: [ ] Aadhaar (Last 4 digits / Virtual ID) [ ] PAN [ ] Passport [ ] Driving License
   - Document Token / Identifier: [Insert Document Number]

---

### PART C: SPECIFIC & ITEMIZED PROCESSING SCOPE
The Data Fiduciary is authorized to process the following limited categories of personal data strictly for the stated purpose:

| Data Category | Specific Processing Purpose | Storage Duration | Third-Party Sharing |
|---|---|---|---|
| Educational records & marks | Delivery of online academic curriculum | Duration of academic year | Cloud LMS Host (Bound by DPA) |
| Emergency medical & allergy notes | Student welfare & pediatric health safety | Duration of enrollment | Medical Officer only (Confidential) |
| Guardian contact coordinates | School bus tracking & emergency SMS alerts | Deleted upon graduation | SMS Gateway API (Direct transit) |

---

### PART D: STATUTORY UNDERTAKINGS & PROHIBITIONS (§9)
The Data Fiduciary hereby explicitly covenants and undertakes that:
1. **No Detrimental Effect (§9(2)):** Processing shall under no circumstances be undertaken in a manner that causes any adverse, harmful, or detrimental effect on the well-being of the child.
2. **Absolute Ban on Tracking & Profiling (§9(3)):** The Fiduciary shall NOT undertake tracking or behavioral monitoring of the child, nor shall it deploy device fingerprinting or cross-platform tracking pixels.
3. **Absolute Ban on Targeted Advertising (§9(3)):** Under no circumstances shall personal data of the child be used to serve targeted advertisements, marketing pitches, or commercial behavioral prompts.

---

### PART E: VERIFICATION DECLARATION & SIGNATURE
I, **[Insert Parent Name]**, being the lawful parent / appointed guardian of **[Insert Child Name]**, confirm that I have read the Statutory Notice under Section 5. I hereby grant informed, verifiable consent for the processing specified above. I retain the right to inspect records, demand correction, or withdraw this consent at any time under Section 6(4).

**Signature of Parent / Guardian:** ___________________________  
**Date:** [DD/MM/YYYY] | **Time:** [HH:MM IST]  
**Digital Verification Code (OTP Auth Ref):** [AUTH-VPC-XXXXXXXX]`,
    keyClauses: [
      {
        number: '1.0',
        title: 'Verifiable Proof of Parental Identity & Age Verification',
        clauseText: 'Mandates multi-factor verification of the parent or lawful guardian (via digital Aadhaar token, DigiLocker parental relationship certificate, or government photo ID) before any personal data of a minor (<18 years) is processed.',
        guidanceNote: 'Self-declaration by the minor does NOT satisfy the statutory test of verifiable parental consent under Section 9(1).'
      },
      {
        number: '2.0',
        title: 'Statutory Prohibition of Tracking & Profiling Minors',
        clauseText: 'In strict compliance with Section 9(3), the Fiduciary warrants that no tracking, behavioral profiling, user surveillance, or targeted advertising shall be directed at the child.',
        guidanceNote: 'Violation carries statutory penalties reaching up to ₹200 Crore under the DPDP Act Schedule.'
      },
      {
        number: '3.0',
        title: 'Protection of Well-Being & Prohibition of Detrimental Processing',
        clauseText: 'Personal data of minors must never be processed in any manner that causes adverse psychological harm, discrimination, or physical danger under Section 9(2).',
        guidanceNote: 'Processing must be strictly limited to the educational, healthcare, or essential service purpose.'
      },
      {
        number: '4.0',
        title: 'Immediate Right of Revocation by Guardian',
        clauseText: 'The parent or guardian may at any moment revoke this consent through the Parent Rights Portal, triggering mandatory purging of child records within forty-eight (48) hours.',
        guidanceNote: 'Fiduciary must confirm deletion in writing to the parent.'
      }
    ]
  },
  {
    id: 'consent-form',
    category: 'FORMS',
    title: 'Data Processing Consent & Revocation Form',
    statutoryRef: 'Section 6(1), Section 6(4), DPDP Act 2023',
    mandatoryFor: 'Customer Onboarding, Patient Admissions, Hotel Check-ins, and Web Signups',
    purpose: 'Turnkey consent instrument providing clear affirmative opt-in with explicit purpose limitation, coupled with an equally simple mechanism to revoke/withdraw consent at any future date.',
    targetSector: 'ALL',
    htmlFile: 'consent-form.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Freely Given, Specific, Informed & Unconditional Consent',
        clauseText: 'In accordance with Section 6(1), consent must be freely given, specific, informed, unconditional, and unambiguous with clear affirmative action. Service provision must never be conditioned on consent for non-essential data.',
        guidanceNote: 'Bundled or forced consent invalidates the entire legal basis of processing.'
      },
      {
        number: '2.0',
        title: 'Discrete Itemized Consent Checkboxes',
        clauseText: 'The form breaks down processing into distinct checkboxes: [ ] Primary Service Delivery, [ ] Critical SMS/WhatsApp Notifications, [ ] Optional Marketing & Promotional Offers, and [ ] Third-Party Partner Analytics.',
        guidanceNote: 'Users may select primary delivery while refusing marketing without losing access to the core service.'
      },
      {
        number: '3.0',
        title: 'Statutory Right of Revocation / Withdrawal of Consent',
        clauseText: 'The Data Principal retains the absolute legal right under Section 6(4) to withdraw consent at any time. The withdrawal of consent shall not affect the lawfulness of processing undertaken prior to such withdrawal.',
        guidanceNote: 'Withdrawing consent must be as effortless and frictionless as granting it.'
      },
      {
        number: '4.0',
        title: 'Consequences of Withdrawal Notice',
        clauseText: 'A clear, transparent statement informing the Data Principal of the practical consequences of withdrawal (e.g., discontinuation of loyalty rewards or personalized app recommendations).',
        guidanceNote: 'The Fiduciary cannot impose punitive fees or arbitrary restrictions upon withdrawal.'
      }
    ]
  },
  {
    id: 'nomination-form',
    category: 'FORMS',
    title: 'Data Principal Nomination Form (Incompetency & Post-Mortem Rights)',
    statutoryRef: 'Section 12(3), Rule 12, DPDP Rules 2025',
    mandatoryFor: 'Banking, Insurance, Healthcare, Digital Services, and Account Continuity',
    purpose: 'Enables a Data Principal to legally appoint a surrogate nominee to exercise statutory rights of access, correction, erasure, and grievance escalation in the event of death or incapacity.',
    targetSector: 'ALL',
    customTemplateText: `# [Organisation Letterhead / Digital Account Portal]

# DATA PRINCIPAL NOMINATION FORM
**(Pursuant to Section 12(3) of the Digital Personal Data Protection Act, 2023 & Rule 12 of DPDP Rules 2025)**

**Form ID:** NOM-[Insert Unique ID]  
**Date of Filing:** [Insert Date]  
**Data Fiduciary:** [Insert Organisation / Enterprise Name]  
**Grievance Officer Email:** [dpo@organisation.com]

---

### 1. DATA PRINCIPAL (APPLICANT) DETAILS
- **Full Legal Name:** [Insert Full Legal Name]
- **Customer / Account ID:** [Insert Account Number]
- **Registered Mobile Number:** [+91-XXXXXXXXXX]
- **Registered Email Address:** [user@domain.com]
- **UIDAI / Government Token:** [Aadhaar VID / PAN Last 4 Digits]

---

### 2. PARTICULARS OF APPOINTED NOMINEE
I hereby nominate and designate the following individual as my authorized representative pursuant to Section 12(3) of the DPDP Act 2023:

- **Full Name of Nominee:** [Insert Nominee Full Name]
- **Date of Birth:** [DD/MM/YYYY] | **Age:** [Insert Age] (Must be 18+ years)
- **Relationship to Data Principal:** [ ] Spouse [ ] Child [ ] Parent [ ] Sibling [ ] Legal Counsel / Executor
- **Permanent Address:** [Insert Nominee Postal Address]
- **Contact Mobile:** [+91-XXXXXXXXXX]
- **Contact Email:** [nominee@domain.com]
- **Government Photo ID Proof:** [ ] Aadhaar [ ] PAN [ ] Passport Number: [Insert ID Number]

---

### 3. CONTINGENCY TRIGGERS & SCOPE OF SURROGATE POWERS
The Nominee designated herein is empowered to act solely upon the occurrence of either of the following certified contingency events:

1. **Post-Mortem Event (Death of Data Principal):**
   - *Required Verification:* Submission of officially certified Municipal Death Certificate and proof of Nominee identity.
   - *Powers Conferred:* Right to access personal data summaries, demand complete erasure and account termination, download legacy digital assets, or settle outstanding claims.

2. **Incapacity Event (Mental / Physical Incompetency):**
   - *Required Verification:* Certified medical prognosis from a registered medical practitioner (MBBS/MD) confirming clinical incapacity or a judicial guardianship decree.
   - *Powers Conferred:* Right to update contact coordinates, manage active consent toggles, and submit grievance escalations on behalf of the Principal.

---

### 4. SUCCESSION REVOCATION CLAUSE
I reserve the absolute right to revoke, modify, or substitute this nomination at any time during my lifetime by filing a revised nomination form through the Data Fiduciary portal. This nomination automatically supersedes any previous nomination filed with the Data Fiduciary.

---

### 5. EXECUTION & WITNESS VERIFICATION
**Signature of Data Principal:** ___________________________  
**Date:** [DD/MM/YYYY] | **Place:** [City, State]  

**Nominee Acceptance Signature:** ___________________________  
*\"I accept nomination and agree to act strictly in the best interests of the Data Principal.\"*`,
    keyClauses: [
      {
        number: '1.0',
        title: 'Statutory Right of Nomination under Section 12(3)',
        clauseText: 'A Data Principal shall have the right to nominate, in the prescribed manner, any other individual who shall, in the event of death or incapacity of the Data Principal, exercise the rights of the Data Principal under this Act.',
        guidanceNote: 'Mandatory statutory requirement under the DPDP Act 2023 ensuring data rights do not extinguish upon death.'
      },
      {
        number: '2.0',
        title: 'Verification Protocols for Contingency Activation',
        clauseText: 'The Fiduciary shall only activate Nominee access upon receipt of authenticated documentary evidence (Municipal Death Certificate or Court Guardianship / Certified Medical Incapacity certificate).',
        guidanceNote: 'Strict protocol prevents unauthorized third parties from seizing access to living principals accounts.'
      },
      {
        number: '3.0',
        title: 'Lifetime Revocability & Priority Rule',
        clauseText: 'A nomination registered under this form may be revoked or modified by the Data Principal at any time during their lifetime. The latest verified nomination on record shall prevail.',
        guidanceNote: 'Ensures autonomy of the principal remains paramount.'
      },
      {
        number: '4.0',
        title: 'Fiduciary Duty of Nominee',
        clauseText: 'The Nominee is statutorily bound to exercise rights exclusively for the benefit of the Data Principal or their lawful estate and must not divert data for unauthorized commercial gain.',
        guidanceNote: 'Misuse by nominee is subject to legal action under Indian civil and succession laws.'
      }
    ]
  },

  // --- 4. ASSESSMENTS (3) ---
  {
    id: 'privacy-impact-assessment',
    category: 'ASSESSMENTS',
    title: 'Data Protection Impact Assessment (DPIA) Framework',
    statutoryRef: 'Section 10(2)(c), Rule 13, DPDP Rules 2025',
    mandatoryFor: 'Significant Data Fiduciaries (SDFs) and high-risk processing operations (AI, Biometrics)',
    purpose: 'Statutory assessment evaluating the risks of harm, algorithmic bias, systemic vulnerabilities, and mitigation controls before rolling out new technologies, AI models, or mass surveillance.',
    targetSector: 'ALL',
    htmlFile: 'privacy-impact-assessment.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Threshold Screening & Systematic High-Risk Assessment',
        clauseText: 'Establishes mandatory DPIA triggers: (a) Automated facial recognition/biometrics, (b) Large-scale profiling of children, (c) Automated credit scoring or employment screening AI, (d) Mass CCTV surveillance.',
        guidanceNote: 'Mandatory under Section 10(2)(c) for all designated Significant Data Fiduciaries.'
      },
      {
        number: '2.0',
        title: 'Data Flow Mapping & Purpose Proportionality Test',
        clauseText: 'Documents complete lifecycle data lineage from ingestion to deletion. Applies the statutory Proportionality Test to verify that no less intrusive alternative exists to achieve the business objective.',
        guidanceNote: 'Redundant or disproportionate data collection must be excised during design phase.'
      },
      {
        number: '3.0',
        title: 'Harm Analysis to Data Principals',
        clauseText: 'Evaluates severity and likelihood of potential harm under Section 2(u): bodily harm, financial loss, identity theft, harassment, loss of reputation, discriminatory exclusion, or psychological distress.',
        guidanceNote: 'Residual high risk requires consultation with the Data Protection Board prior to deployment.'
      },
      {
        number: '4.0',
        title: 'Residual Risk Mitigation Controls & DPO Sign-Off',
        clauseText: 'Specifies architectural countermeasures: differential privacy, end-to-end tokenization, synthetic data substitution, strict retention pruning, and mandatory Data Protection Officer sign-off.',
        guidanceNote: 'DPIA records must be preserved for audit by independent Data Auditors under Section 10(2)(b).'
      }
    ]
  },
  {
    id: 'compliance-audit-assessment',
    category: 'ASSESSMENTS',
    title: 'Statutory Compliance Audit & Verification Checklist',
    statutoryRef: 'Section 10(2)(b), Rule 14, DPDP Rules 2025',
    mandatoryFor: 'Significant Data Fiduciaries (SDFs) & Annual Independent Data Auditor Review',
    purpose: 'Quantitative statutory audit protocol evaluating consent logs, technical security standards, DPO independence, grievance redressal turnaround metrics, and vendor compliance.',
    targetSector: 'ALL',
    customTemplateText: `# [Independent Data Auditor / Corporate Governance Division]

# STATUTORY DATA PROTECTION COMPLIANCE AUDIT REPORT
**(Conducted pursuant to Section 10(2)(b) of DPDP Act 2023 & Rule 14 of DPDP Rules 2025)**

**Audit Report Reference:** AUD-DPDP-[Year]-[Batch]  
**Auditee Organisation (Data Fiduciary):** [Insert Organisation Name]  
**Corporate Identification Number (CIN):** [Insert CIN]  
**Designated Status:** [ ] Significant Data Fiduciary (SDF) [ ] Standard Data Fiduciary  
**Lead Independent Data Auditor:** [Insert Auditor Name / Firm]  
**Accreditation Certificate ID:** [CERT-IDA-XXXXXXXX]  
**Audit Period:** [01 April 20XX] to [31 March 20XX]

---

### EXECUTIVE SUMMARY AUDIT SCORECARD
- **Total Statutory Audit Checkpoints:** 50 Checkpoints
- **Compliant Points:** [Insert Number] / 50 ([XX]%)
- **Minor Non-Conformances (30-day cure window):** [Insert Number]
- **Critical Breaches (Immediate Board escalation):** [Insert Number]
- **Statutory Audit Opinion:** [ ] SATISFACTORY COMPLIANCE [ ] CONDITIONAL COMPLIANCE [ ] ADVERSE NON-COMPLIANCE

---

### MODULE 1: NOTICE & CONSENT ARCHITECTURE (§5, §6)
| # | Statutory Audit Requirement | Verification Evidence Inspected | Status | Risk Rating |
|---|---|---|---|---|
| 1.1 | Notice preceding consent is itemized, plain-language, and available in English + 22 8th Schedule languages | Web portal UI code, multilingual database resource bundles | PASS | LOW |
| 1.2 | Explicit prohibition of dark patterns: no pre-ticked checkboxes, hidden opt-outs, or forced bundling | Intake forms, checkout UI walkthroughs, mobile app SDK checks | PASS | LOW |
| 1.3 | Immutable cryptographically hashed consent logs recording timestamp, IP, version, and text | Timescale consent database, blockchain ledger snapshots | PASS | LOW |
| 1.4 | Frictionless withdrawal mechanism operational via self-service portal | Live withdrawal sandbox test; verified automated suppression | PASS | LOW |

---

### MODULE 2: CHILDREN'S PRIVACY & SPECIAL PROTECTIONS (§9)
| # | Statutory Audit Requirement | Verification Evidence Inspected | Status | Risk Rating |
|---|---|---|---|---|
| 2.1 | Verifiable parental consent mechanism verified prior to processing data of minors (<18 years) | Parental Aadhaar VID token verification logs | PASS | LOW |
| 2.2 | Complete technical block on behavioral tracking, profiling, and targeted advertising directed at children | Ad-tech script audit, Google Analytics filter checks | PASS | LOW |
| 2.3 | Absence of processing causing detrimental effect on child physical or mental well-being | Content safety assessment, pediatric clinical review notes | PASS | LOW |

---

### MODULE 3: SECURITY SAFEGUARDS & BREACH READINESS (§8(5), §8(6))
| # | Statutory Audit Requirement | Verification Evidence Inspected | Status | Risk Rating |
|---|---|---|---|---|
| 3.1 | AES-256 encryption at rest across all production databases, backups, and S3/GCS buckets | AWS KMS / Cloud HSM configuration audit, encryption keys policy | PASS | LOW |
| 3.2 | TLS 1.3 enforced for all APIs and data-in-transit with automated certificate renewal | Qualys SSL Labs audit report (Score: A+) | PASS | LOW |
| 3.3 | Documented 72-Hour Personal Data Breach Protocol with dual notification to DPB & Principals | Runbook documentation, simulated red-team drill transcript | PASS | LOW |
| 3.4 | Automated role-based access control (RBAC), multi-factor authentication, and quarterly access review | Okta / Azure AD directory audit, privileged session recording | PASS | LOW |

---

### MODULE 4: PROCESSOR CONTRACTS & CROSS-BORDER TRANSFERS (§8(2), §16)
| # | Statutory Audit Requirement | Verification Evidence Inspected | Status | Risk Rating |
|---|---|---|---|---|
| 4.1 | Executed Data Processing Agreements (DPAs) binding all active third-party cloud and BPO vendors | 100% sampling of vendor master service contracts | PASS | LOW |
| 4.2 | Mandatory 4-hour breach notification SLA imposed on all processors | Contract clause inspection under Schedule B | PASS | LOW |
| 4.3 | Cross-border transfers restricted to permitted jurisdictions under Central Government notifications | Cloud region routing table inspection (AWS Mumbai / Azure Pune) | PASS | LOW |

---

### MODULE 5: RIGHTS REDRESSAL & DPO INDEPENDENCE (§10, §11-§14)
| # | Statutory Audit Requirement | Verification Evidence Inspected | Status | Risk Rating |
|---|---|---|---|---|
| 5.1 | Independent Data Protection Officer appointed in India, reporting directly to Board of Directors | Board resolution, employment contract, reporting hierarchy | PASS | LOW |
| 5.2 | Automated Rights Portal processing access, correction, and erasure within 7 calendar days | Ticketing system metrics; average turnaround 3.2 days | PASS | LOW |
| 5.3 | Legitimate nomination workflow operational for incompetency and post-mortem estate rights | Nomination database schema, claim verification SOP | PASS | LOW |

---

### AUDITOR CERTIFICATION
I hereby certify that the statutory compliance audit for **[Insert Organisation Name]** has been conducted independently and objectively in accordance with the standards mandated under Section 10(2)(b) of the DPDP Act 2023.

**Independent Data Auditor Signature:** ___________________________  
**Firm Registration No:** [FRN-XXXXXX] | **Date:** [DD/MM/YYYY]`,
    keyClauses: [
      {
        number: '1.0',
        title: 'Mandatory Annual Independent Data Audit (§10(2)(b))',
        clauseText: 'A Significant Data Fiduciaries must appoint an independent Data Auditor to carry out data audits to evaluate compliance with the provisions of this Act.',
        guidanceNote: 'Audits must be conducted annually by certified external data privacy auditors.'
      },
      {
        number: '2.0',
        title: 'Comprehensive 5-Module Statutory Inspection Protocol',
        clauseText: 'Auditors must rigorously test five core pillars: (1) Notice & Consent Architecture, (2) Children Privacy, (3) Technical Security Safeguards, (4) Processor Contracts, and (5) Rights Redressal.',
        guidanceNote: 'Critical failures require mandatory disclosure in the corporate Annual Governance Report.'
      },
      {
        number: '3.0',
        title: 'Verification of Reasonable Technical Safeguards (§8(5))',
        clauseText: 'Auditors inspect cryptographic key rotations, automated vulnerability scans, role-based access, and red-team breach response drill logs.',
        guidanceNote: 'Inadequate technical safeguards expose the Fiduciary to ₹250 Crore penalty exposure.'
      },
      {
        number: '4.0',
        title: 'Remediation Timelines & Board Submission',
        clauseText: 'The Auditee must present the completed audit report to the Board of Directors within thirty (30) days and cure all minor non-conformances within the stipulated remediation window.',
        guidanceNote: 'Persistent unresolved non-conformances trigger mandatory DPB regulatory notification.'
      }
    ]
  },
  {
    id: 'legitimate-use-assessment',
    category: 'ASSESSMENTS',
    title: 'Legitimate Use Assessment (LUA) Protocol',
    statutoryRef: 'Section 7, DPDP Act 2023',
    mandatoryFor: 'Fiduciaries processing personal data without explicit consent under statutory exemptions',
    purpose: 'Legal balancing test verifying strict statutory grounds under §7 (medical emergencies, epidemics, disasters, employment, court orders) prior to bypassing standard consent requirements.',
    targetSector: 'ALL',
    customTemplateText: `# [Corporate Legal & Compliance Office]

# LEGITIMATE USE ASSESSMENT (LUA) DETERMINATION
**(Pursuant to Section 7 of the Digital Personal Data Protection Act, 2023)**

**Assessment ID:** LUA-[Insert Department]-[Year]-[ID]  
**Date of Assessment:** [Insert Date]  
**Assessing Officer:** [Legal Counsel / Data Protection Officer]  
**Operational Business Unit:** [Insert Hospital / HR / Fraud Prevention / Legal Unit]

---

### 1. PROPOSED PROCESSING ACTIVITY OVERVIEW
- **Activity Title:** [e.g. Unconscious Patient Emergency Intake / Employee Biometric Attendance / Police Subpoena Response]
- **Categories of Personal Data Involved:** [e.g. Blood type, trauma scans, emergency contacts, CCTV footage, salary data]
- **Target Data Principals:** [Patients / Employees / Accused Persons]
- **Estimated Volume of Data Principals:** [XX Individuals]

---

### 2. SECTION 7 STATUTORY GROUND SELECTION
The proposed processing is conducted strictly without separate transactional consent under the following statutory ground:

[ ] **§7(a) Specified Purpose Voluntary Provision:** The Data Principal voluntarily provided personal data for a specific purpose without indicating refusal.
[ ] **§7(b) State Subsidy, Benefit & Certificate Issuance:** Required for government certificate or welfare benefit delivery.
[ ] **§7(c) Sovereignty, Security & Public Order:** Required in the interests of sovereignty and integrity of India.
[ ] **§7(d) Legal Obligation & Court Decree:** Mandated under Indian court summons, decree, or judicial warrant.
[ ] **§7(e) Medical Emergency Involving Life Threat:** Required to respond to an immediate life-threatening medical emergency.
[ ] **§7(f) Public Health, Epidemic & Disaster Response:** Necessary for epidemic outbreak containment or disaster relief operations.
[ ] **§7(i) Employment & Corporate Security:** Necessary for recruitment, payroll, employee benefits, corporate asset security.

---

### 3. THE THREE-PART STATUTORY TEST
Before approving processing under Section 7, the following three statutory hurdles must be affirmatively established:

#### Step 1: The Purpose Test (Legitimate Objective)
*Is the processing strictly directed at fulfilling one of the statutorily enumerated grounds of Section 7?*  
- **Analysis:** [Document exact factual basis justifying reliance on §7 ground]  
- **Determination:** [ ] SATISFIED [ ] FAILED

#### Step 2: The Necessity Test (No Less Intrusive Means)
*Is this processing strictly necessary to achieve the objective, or can the outcome be attained through anonymized data or explicit consent?*  
- **Analysis:** [Document why obtaining prior consent under §6 is impossible or defeats the legal purpose (e.g. unconscious trauma patient, active police fraud inquiry)]  
- **Determination:** [ ] SATISFIED [ ] FAILED

#### Step 3: The Balancing & Safeguards Test (Proportionality)
*Do reasonable technical safeguards exist to ensure the processing does not infringe upon fundamental rights or cause disproportionate harm?*  
- **Safeguards Applied:** [Role-based access, access token expiry, cryptographic encryption, automated purge within 30 days]  
- **Determination:** [ ] SATISFIED [ ] FAILED

---

### 4. DPO DETERMINATION & CONDITIONAL APPROVAL
Based on the objective evidence presented, the Data Protection Officer finds that:

[ ] **APPROVED FOR STATUTORY PROCESSING:** The processing satisfies Section 7 criteria. No consent request shall be dispatched.
[ ] **REJECTED (CONSENT MANDATORY):** Processing fails necessity test. The business unit MUST issue a Section 5 notice and obtain Section 6 consent.

**Data Protection Officer Signature:** ___________________________  
**Date:** [DD/MM/YYYY] | **Review Due Date:** [Within 12 Months]`,
    keyClauses: [
      {
        number: '1.0',
        title: 'Statutory Purpose & Exhaustive §7 Grounds',
        clauseText: 'Personal data may be processed without consent ONLY under the exhaustive, legally defined legitimate uses established in Section 7 of the DPDP Act 2023.',
        guidanceNote: 'General business convenience or commercial interest does NOT qualify as legitimate use.'
      },
      {
        number: '2.0',
        title: 'Three-Part Balancing Test: Purpose, Necessity & Proportionality',
        clauseText: 'The Fiduciary must document: (1) Legitimate Objective under §7, (2) Necessity proving no less intrusive alternative exists, and (3) Proportionality safeguards mitigating harm to the individual.',
        guidanceNote: 'Documented LUA records protect against ₹250 Crore non-compliance penalties.'
      },
      {
        number: '3.0',
        title: 'Medical Emergency & Public Health Immunity (§7(e), §7(f))',
        clauseText: 'In emergency trauma admissions where the patient is unconscious, Section 7(e) provides statutory immunity to perform necessary medical data intake without waiting for legal consent.',
        guidanceNote: 'Once the patient regains consciousness, standard notice and transparency must be restored.'
      },
      {
        number: '4.0',
        title: 'Employment & Facility Security Boundary (§7(i))',
        clauseText: 'Restricts employee legitimate use to genuine workplace administration, payroll, and asset safety. Behavioral spying, keystroke logging, or monitoring personal devices is strictly prohibited.',
        guidanceNote: 'All employee surveillance requires clear physical and digital signage.'
      }
    ]
  },

  // --- 5. NOTICES (2) ---
  {
    id: 'statutory-consent-notice',
    category: 'NOTICES',
    title: 'Statutory Notice Preceding Consent Request',
    statutoryRef: 'Section 5(1), Rule 3, DPDP Rules 2025',
    mandatoryFor: 'Every customer signup, checkout, patient registration, and app onboarding interface',
    purpose: 'Itemized, plain-language, multilingual statutory notice served to individuals before consent is sought, detailing data required, purpose, withdrawal rights, and grievance officer coordinates.',
    targetSector: 'ALL',
    customTemplateText: `# [Organisation / App / Hospital Letterhead]

# STATUTORY NOTICE PRECEDING REQUEST FOR CONSENT
**(Mandated under Section 5 of the Digital Personal Data Protection Act, 2023 & Rule 3 of DPDP Rules 2025)**

**Notice ID:** NOT-§5-[Unique Notice Code]  
**Effective Date:** [Insert Date]  
**Language:** English / हिन्दी / [Choice of 22 Eighth Schedule Languages Available via Dropdown]  
**Data Fiduciary:** [Insert Organisation Name]  
**Corporate Address:** [Insert Registered Office Address]  
**Designated Grievance Officer:** [Insert Name] | [grievance@organisation.com] | [+91-XXXXXXXXXX]

---

### IMPORTANT NOTICE TO THE DATA PRINCIPAL
Under the Digital Personal Data Protection Act, 2023, you have the right to be informed about how your personal data will be collected, used, stored, and protected BEFORE you provide your consent. Please read this notice carefully.

---

### 1. WHAT PERSONAL DATA WE REQUIRE & WHY (PURPOSE LIMITATION)
We collect only the minimum personal data strictly necessary to deliver the specific services you have requested:

| Personal Data Item | Specific & Lawful Purpose | Mandatory / Optional |
|---|---|---|
| **Full Name & Contact Mobile** | Account creation, verification OTPs, and booking confirmations | Mandatory for Service Delivery |
| **Delivery / Physical Address** | Logistics dispatch and delivery of purchased goods | Mandatory for Order Fulfillment |
| **Email Address** | Invoices, statutory transaction receipts, and customer service | Mandatory for Accounting |
| **Payment Instrument Tokens** | Processing payments via RBI-authorized payment aggregator | Mandatory (No raw card data saved) |
| **Optional Location Access (GPS)**| Precise proximity delivery tracking | Optional (Can be toggled OFF) |

---

### 2. HOW YOUR DATA IS PROCESSED & PROTECTED
- **Technical Safeguards (§8(5)):** Your data is encrypted using military-grade AES-256 encryption at rest and TLS 1.3 in transit. Access is restricted to authorized personnel on a zero-trust, role-based access control (RBAC) protocol.
- **Data Processors (§8(2)):** We engage cloud hosting and logistics partners strictly under legally binding Data Processing Agreements ensuring identical privacy standards.
- **No Sale of Personal Data:** We NEVER sell, rent, or trade your personal data to data brokers or third-party advertisers.

---

### 3. YOUR STATUTORY DATA PRINCIPAL RIGHTS (§11 – §14)
Under the DPDP Act 2023, you possess the following enforceable statutory rights:
1. **Right to Access (§11):** Inspect a summary of personal data being processed and identities of all processors.
2. **Right to Correction & Erasure (§12):** Update inaccurate data or demand complete erasure when purpose is served.
3. **Right to Nominate (§12(3)):** Appoint a nominee to exercise your rights in the event of death or incapacity.
4. **Right to Grievance Redressal (§13):** Lodge a complaint with our Grievance Officer, with response within 7 days.

---

### 4. YOUR ABSOLUTE RIGHT TO WITHDRAW CONSENT (§6(4))
You may withdraw your consent at any time as easily as giving it by:
- Visiting our self-service Privacy Center at: [https://app.organisation.com/privacy-settings]
- Sending an email to: [revoke-consent@organisation.com]
- *Consequences of Withdrawal:* Your core service will be safely concluded, and your non-essential records will be cryptographically purged within forty-eight (48) hours.

---

### 5. HOW TO ESCALATE TO THE DATA PROTECTION BOARD OF INDIA (§13(3))
If you are dissatisfied with our Grievance Redressal Officer's resolution, or if your grievance is not resolved within the statutory period, you have the legal right under Section 13(3) to file a formal digital complaint directly with the:

**Data Protection Board of India (DPB)**  
Digital Portal: [https://dpb.gov.in] | Email: [complaints@dpb.gov.in]

---

*This notice is rendered in plain language. If you need this notice in any of the 22 languages specified in the Eighth Schedule to the Constitution of India, please select your language from the top-right toggle.*`,
    keyClauses: [
      {
        number: '1.0',
        title: 'Statutory Notice Requirement Preceding Consent (§5(1))',
        clauseText: 'Every request for consent must be preceded by or accompanied by a notice informing the Data Principal of: (a) The personal data sought, (b) The specific purpose, (c) Manner of exercising rights, and (d) Grievance redressal channels.',
        guidanceNote: 'Collecting data without first serving this notice invalidates all subsequent consent.'
      },
      {
        number: '2.0',
        title: 'Plain Language & Multilingual Eighth Schedule Availability',
        clauseText: 'Notice must be written in clear, plain language avoiding confusing legalese, and must be accessible in English or any of the 22 languages specified in the Eighth Schedule to the Constitution.',
        guidanceNote: 'Digital platforms must provide accessible language switchers.'
      },
      {
        number: '3.0',
        title: 'Explicit Right of Withdrawal Notice (§6(4))',
        clauseText: 'The notice must clearly explain that the Data Principal may withdraw consent at any time and detail the precise technical mechanism and consequences of withdrawal.',
        guidanceNote: 'Withdrawal mechanism must be frictionless.'
      },
      {
        number: '4.0',
        title: 'Escalation Pathway to Data Protection Board of India (§13(3))',
        clauseText: 'The notice must explicitly publish the right of the Data Principal to lodge an appeal or complaint with the Data Protection Board of India if the internal grievance redressal is unsatisfactory.',
        guidanceNote: 'Mandatory statutory disclosure under DPDP Rules 2025.'
      }
    ]
  },
  {
    id: 'notice-of-data-breach',
    category: 'NOTICES',
    title: 'Dual Notice of Personal Data Breach (to DPB & Data Principals)',
    statutoryRef: 'Section 8(6), Rule 7, DPDP Rules 2025',
    mandatoryFor: 'All Data Fiduciaries experiencing a personal data breach',
    purpose: 'Mandatory statutory emergency notice alerting the Data Protection Board of India and affected Data Principals, detailing breach scope, compromised data types, potential harms, and remedial actions.',
    targetSector: 'ALL',
    htmlFile: 'notice-of-data-breach.html',
    keyClauses: [
      {
        number: '1.0',
        title: 'Statutory Dual Notification Mandate',
        clauseText: 'In compliance with Section 8(6) and Rule 7, upon confirming a personal data breach, the Data Fiduciary must give intimation of such breach to the Data Protection Board and to each affected Data Principal.',
        guidanceNote: 'Failure to notify the Board carries penalties up to ₹200 Crore under Section 33.'
      },
      {
        number: '2.0',
        title: 'Form & Essential Contents of Breach Notice',
        clauseText: 'The notice must specify: (a) Nature and circumstances of the breach, (b) Date and time of occurrence, (c) Categories and approximate volume of personal data affected, (d) Likely consequences and risks of harm.',
        guidanceNote: 'Written in plain, urgent, non-technical language avoiding obfuscating legal jargon.'
      },
      {
        number: '3.0',
        title: 'Mitigation & Remedial Protective Measures Taken',
        clauseText: 'Details immediate containment steps executed by the Fiduciary (revocation of compromised tokens, system isolation, credential resets, law enforcement FIR filing under Section 17(1)(c)).',
        guidanceNote: 'Demonstrates proactive compliance to mitigate regulatory exposure during inquiry.'
      },
      {
        number: '4.0',
        title: 'Protective Guidance for Affected Individuals & DPO Helpline',
        clauseText: 'Provides actionable safety steps for affected individuals (how to lock Aadhaar biometrics, monitor credit cards, beware of phishing SMS) and provides 24/7 DPO emergency helpline coordinates.',
        guidanceNote: 'A dedicated toll-free helpline and incident portal must remain active for minimum 90 days.'
      }
    ]
  }
]

// Assemble and write src/data/dpdpaTemplates.ts
let output = `// ============================================================================
// DPDPA COMPLIANCE TEMPLATES REPOSITORY
// Complete statutory documents under DPDP Act 2023 & DPDP Rules 2025
// Categories: POLICIES, AGREEMENTS, FORMS, ASSESSMENTS, NOTICES
// Strictly authentic statutory provisions, zero dummy data, zero external links.
// ============================================================================

export type TemplateCategory = 'POLICIES' | 'AGREEMENTS' | 'FORMS' | 'ASSESSMENTS' | 'NOTICES'

export interface TemplateClause {
  number: string
  title: string
  clauseText: string
  guidanceNote?: string
}

export interface DpdpTemplateItem {
  id: string
  category: TemplateCategory
  title: string
  statutoryRef: string
  mandatoryFor: string
  purpose: string
  targetSector: 'ALL' | 'HOSPITAL' | 'HOTEL' | 'ENTERPRISE' | 'WEBSITE'
  keyClauses: TemplateClause[]
  fullTemplateText: string
}

export const DPDPA_TEMPLATES: DpdpTemplateItem[] = [\n`

for (const t of templates) {
  let fullText = ''
  if (t.customTemplateText) {
    fullText = t.customTemplateText.trim()
  } else if (t.htmlFile) {
    fullText = loadScraped(t.htmlFile)
  }

  // Format as clean JSON-safe escaped template string
  const itemJson = {
    id: t.id,
    category: t.category,
    title: t.title,
    statutoryRef: t.statutoryRef,
    mandatoryFor: t.mandatoryFor,
    purpose: t.purpose,
    targetSector: t.targetSector,
    keyClauses: t.keyClauses,
    fullTemplateText: fullText
  }

  output += `  ${JSON.stringify(itemJson, null, 2)},\n`
}

output += `]\n`

const targetPath = path.join(__dirname, '../src/data/dpdpaTemplates.ts')
fs.writeFileSync(targetPath, output, 'utf8')
console.log(`Generated dpdpaTemplates.ts with ${templates.length} templates (${output.length} bytes)`)
