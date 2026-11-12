// Authentic 36 DPDPA & Rules FAQs scraped from official repository
export interface DpdpFaqItem {
  id: number
  category: string
  question: string
  answer: string
}

export const DPDPA_FAQS: DpdpFaqItem[] = [
  {
    "id": 1,
    "category": "BASICS",
    "question": "What is the Digital Personal Data Protection Act (DPDPA), 2023?",
    "answer": "The Digital Personal Data Protection Act, 2023 is India's comprehensive data protection legislation that governs the processing of digital personal data. It establishes a legal framework for data collection, storage, and processing while empowering individuals with rights over their personal data.\nKey Features:\n• Applies to digital personal data processed within India\n• Has extra-territorial application for processing related to offering goods/services to Indian individuals\n• Establishes the Data Protection Board of India for enforcement\n• Prescribes penalties up to ₹250 crore for non-compliance\n📅 Key Date: Passed by Parliament on August 11, 2023, with Presidential assent on the same day."
  },
  {
    "id": 2,
    "category": "BASICS",
    "question": "When did the DPDP Rules 2025 come into effect?",
    "answer": "The DPDP Rules 2025 were officially notified on January 3, 2025, providing detailed implementation guidelines for the DPDPA 2023.\nThe Rules cover:\n• Format and manner of giving notice\n• Consent Manager registration and obligations\n• Security safeguards requirements\n• Breach notification procedures\n• Data Principal rights exercise process\n• Cross-border transfer conditions\n• Board functioning and procedures"
  },
  {
    "id": 3,
    "category": "BASICS",
    "question": "What is \"Personal Data\" under DPDPA?",
    "answer": "Under Section 2(t), \"Personal Data\" means any data about an individual who is identifiable by or in relation to such data.\nExamples include:\n• Name, Aadhaar number, PAN, passport\n• Email address, phone number, address\n• Biometric data (fingerprints, facial recognition)\n• Financial data (bank accounts, transactions)\n• Health records and medical history\n• Online identifiers (IP address, device ID)\n💡 Note: Unlike GDPR, DPDPA does not have a separate category for \"sensitive personal data\" - all personal data is treated similarly."
  },
  {
    "id": 4,
    "category": "BASICS",
    "question": "Who is a Data Fiduciary?",
    "answer": "A Data Fiduciary (Section 2(i)) is any person who alone or in conjunction with other persons determines the purpose and means of processing of personal data.\nIn simple terms: If your organization decides WHY and HOW personal data is collected and used, you are a Data Fiduciary.\n🏢 Example: An e-commerce company collecting customer data for order fulfillment is a Data Fiduciary. The cloud provider hosting that data is a Data Processor."
  },
  {
    "id": 5,
    "category": "BASICS",
    "question": "Who is a Data Principal?",
    "answer": "A Data Principal (Section 2(j)) is the individual to whom the personal data relates. Simply put: If it's YOUR data, YOU are the Data Principal.\nSpecial provisions:\n• For children (under 18): Parent/lawful guardian acts as Data Principal\n• For persons with disabilities with lawful guardian: The guardian acts as Data Principal"
  },
  {
    "id": 6,
    "category": "BASICS",
    "question": "What is a Data Processor?",
    "answer": "A Data Processor (Section 2(k)) is any person who processes personal data on behalf of a Data Fiduciary.\nKey differences from Data Fiduciary:\n• Follows instructions from Data Fiduciary\n• Does not determine purpose or means of processing\n• Has contractual liability, not direct DPDPA liability\n🔧 Examples: Cloud service providers, payroll processing companies, CRM service providers, data analytics vendors."
  },
  {
    "id": 7,
    "category": "BASICS",
    "question": "What does \"Processing\" of personal data mean?",
    "answer": "Under Section 2(x), \"Processing\" means any automated operation on digital personal data, including:\n• Collection and recording\n• Organisation and structuring\n• Storage and adaptation\n• Retrieval and use\n• Sharing and disclosure\n• Restriction and erasure\n⚠️ Important: Even viewing personal data on a screen constitutes \"processing\" - the definition is extremely broad."
  },
  {
    "id": 8,
    "category": "CONSENT",
    "question": "What are the requirements for valid consent under DPDPA?",
    "answer": "Under Section 4, valid consent must be:\n• Free: Given voluntarily without coercion\n• Specific: Related to a particular purpose\n• Informed: Data Principal understands what they're consenting to\n• Unconditional: Cannot be bundled with unrelated services\n• Unambiguous: Clear affirmative action required\n❌ Invalid: Pre-ticked checkboxes, buried consent in T&C, forced bundling with unrelated services."
  },
  {
    "id": 9,
    "category": "CONSENT",
    "question": "What must be included in a Notice to Data Principal?",
    "answer": "Under Section 6 and Rule 3, Notice must include:\n• Personal data being collected\n• Purpose of processing\n• How to exercise Data Principal rights\n• How to make complaints to Data Protection Board\nLanguage Requirements: Must be in English AND any of the 22 Scheduled languages as chosen by Data Principal."
  },
  {
    "id": 10,
    "category": "CONSENT",
    "question": "Can consent be withdrawn? How?",
    "answer": "Yes! Under Section 4(6)-(7):\n• Data Principal may withdraw consent at any time\n• Withdrawal must be as easy as giving consent\n• Data Fiduciary must provide clear withdrawal mechanism\n• Upon withdrawal, processing must stop and data erased (unless legally required to retain)\n✅ Good Practice: One-click unsubscribe, easily accessible settings, clear instructions, no penalties for withdrawal."
  },
  {
    "id": 11,
    "category": "CONSENT",
    "question": "What are \"Legitimate Uses\" where consent is NOT required?",
    "answer": "Section 5 provides Legitimate Uses without explicit consent:\n• Voluntary provision: Data Principal provides for specified purpose\n• State functions: Subsidies, benefits, services, certificates, licenses\n• Legal obligations: Compliance with judgments or laws\n• Medical emergencies: Threat to life/health\n• Employment: Recruitment, verification, performance (with safeguards)\n• Public interest: Mergers, acquisitions, restructuring"
  },
  {
    "id": 12,
    "category": "CONSENT",
    "question": "What is a Consent Manager?",
    "answer": "A Consent Manager (Section 14) is a registered entity that enables Data Principals to:\n• Give consent to multiple Data Fiduciaries through one platform\n• Manage, modify, or withdraw consent easily\n• Track and maintain records of all consents\nRequirements (Rule 4): Must be registered with Data Protection Board, interoperable, no conflict of interest, maintain technical safeguards.\n💡 Unique to India: Similar to Account Aggregators in financial services - no direct GDPR equivalent."
  },
  {
    "id": 13,
    "category": "RIGHTS",
    "question": "What rights do Data Principals have under DPDPA?",
    "answer": "Under Section 11, Data Principals have:\n• Right to Access: Know what data is being processed\n• Right to Correction: Correct inaccurate data\n• Right to Erasure: Request deletion of data\n• Right to Grievance Redressal: Complain to Data Fiduciary\n• Right to Nominate: Designate someone to act on their behalf (Section 12)\n⚠️ Note: Unlike GDPR, DPDPA does NOT include right to data portability."
  },
  {
    "id": 14,
    "category": "RIGHTS",
    "question": "How long does a Data Fiduciary have to respond to a data access request?",
    "answer": "Under Rule 14, Data Fiduciaries must respond within 7 days of receiving a valid request.\nThe response must include:\n• Summary of personal data processed\n• Processing purposes\n• Categories of data shared with third parties"
  },
  {
    "id": 15,
    "category": "RIGHTS",
    "question": "What are the duties of Data Principals?",
    "answer": "Under Section 13, Data Principals must:\n• Provide authentic information when exercising rights\n• Not file false or frivolous complaints\n• Not impersonate another person while providing data\n• Not suppress material information\n⚠️ Penalty: Up to ₹10,000 for false complaints or frivolous applications."
  },
  {
    "id": 16,
    "category": "PENALTIES",
    "question": "What are the penalties for non-compliance under DPDPA?",
    "answer": "Under Section 33 and The Schedule:\n• ₹250 Crore: Failure to take reasonable security safeguards leading to data breach\n• ₹200 Crore: Failure to notify Board and Data Principal of breach\n• ₹150 Crore: Non-compliance with children's data provisions\n• ₹50 Crore: Other violations (per instance)\n• ₹10,000: False complaints by Data Principals\n💡 Key Point: These are maximum caps - actual penalty depends on nature, gravity, and circumstances of breach."
  },
  {
    "id": 17,
    "category": "PENALTIES",
    "question": "What factors are considered when imposing penalties?",
    "answer": "The Board considers:\n• Nature, gravity, and duration of breach\n• Type of personal data affected\n• Repetitive nature of breach\n• Number of Data Principals affected\n• Actions taken to mitigate effects\n• Whether intentional or negligent\n• Compliance history of the entity"
  },
  {
    "id": 18,
    "category": "PENALTIES",
    "question": "Is there criminal liability under DPDPA?",
    "answer": "No. Unlike earlier drafts (2019), DPDPA 2023 does NOT prescribe criminal penalties.\nConsequences are:\n• Monetary penalties only\n• Directions from Data Protection Board\n• Possible blocking of services in extreme cases\n📌 Note: This was a significant change from earlier drafts which included imprisonment provisions."
  },
  {
    "id": 19,
    "category": "SDF & DPIA",
    "question": "What is a Significant Data Fiduciary (SDF)?",
    "answer": "A Significant Data Fiduciary is a Data Fiduciary notified by the Central Government based on:\n• Volume and sensitivity of personal data processed\n• Risk of harm to Data Principals\n• Potential impact on sovereignty, public order, security\n• Use of new technologies for processing"
  },
  {
    "id": 20,
    "category": "SDF & DPIA",
    "question": "What additional obligations apply to SDFs?",
    "answer": "Under Section 10 and Rule 13, SDFs must:\n• Appoint a DPO: Based in India, point of contact for Board\n• Appoint Independent Data Auditor: Evaluate compliance\n• Conduct DPIA: Before high-risk processing\n• Periodic Audits: Regular compliance reviews\n• Maintain records: For 7 years\n• Publish DPO contact: Business contact information"
  },
  {
    "id": 21,
    "category": "SDF & DPIA",
    "question": "What is a Data Protection Impact Assessment (DPIA)?",
    "answer": "A DPIA is an assessment conducted before processing activities that may pose significant risk. It should assess:\n• Nature, scope, context of processing\n• Risks to Data Principal rights\n• Mitigation measures\n• Proportionality and necessity\n✅ Tip: Document DPIAs thoroughly - they're evidence of compliance and due diligence."
  },
  {
    "id": 22,
    "category": "CHILDREN",
    "question": "How does DPDPA define a \"child\"?",
    "answer": "Under Section 2(f), a \"Child\" means an individual who has not completed eighteen years of age.\n🔄 GDPR Comparison: GDPR defines child as under 16 (with flexibility down to 13). India's uniform 18-year threshold is more conservative."
  },
  {
    "id": 23,
    "category": "CHILDREN",
    "question": "What special protections exist for children's data?",
    "answer": "Under Section 9:\n• Verifiable parental consent: Must obtain before processing\n• No behavioral monitoring: Tracking children is prohibited\n• No targeted advertising: Cannot target ads at children\n• No harmful processing: Processing likely to cause detrimental effect on child's well-being is prohibited\n⚠️ Penalty: Up to ₹150 Crore for non-compliance with children's data provisions."
  },
  {
    "id": 24,
    "category": "CHILDREN",
    "question": "Are there exemptions for children's data processing?",
    "answer": "Yes, Rule 12 provides exemptions from verifiable consent for:\n• Healthcare services for children\n• Educational institutions\n• Child safety and protection services\n• Other classes as notified by Government"
  },
  {
    "id": 25,
    "category": "BREACH",
    "question": "What are the data breach notification requirements?",
    "answer": "Under Section 8(6) and Rule 7:\nWho to notify:\n• Data Protection Board of India\n• Affected Data Principals\nTimeline: Within 72 hours of becoming aware of breach\nContents: Nature of breach, data affected, consequences, remediation measures, DPO contact\n⚠️ Penalty: Up to ₹200 Crore for failure to notify breach."
  },
  {
    "id": 26,
    "category": "BREACH",
    "question": "What security safeguards are required?",
    "answer": "Under Section 8(4) and Rule 6, Data Fiduciaries must implement reasonable security safeguards:\nTechnical Measures:\n• Encryption of data at rest and in transit\n• Access controls and authentication\n• Regular security testing\n• Incident detection systems\nOrganizational Measures:\n• Security policies and procedures\n• Employee training\n• Vendor management\n• Incident response plans"
  },
  {
    "id": 27,
    "category": "BREACH",
    "question": "Can personal data be transferred outside India?",
    "answer": "Yes, with conditions. Under Section 16 and Rule 15:\n• Default: Transfer permitted to all countries\n• Negative list: Government may notify restricted countries\n• Restricted countries: Transfer prohibited unless specific approval\n🔄 GDPR Comparison: DPDPA takes permissive approach with blacklist; GDPR takes restrictive approach with whitelist (adequacy decisions)."
  },
  {
    "id": 28,
    "category": "BREACH",
    "question": "What is data localization under DPDPA?",
    "answer": "DPDPA does NOT mandate blanket data localization. However:\n• Government may notify countries where transfer is restricted\n• Sectoral regulations (RBI, SEBI) may require localization for specific data types\n• Critical personal data localization may be prescribed separately"
  },
  {
    "id": 29,
    "category": "DPB BOARD",
    "question": "What is the Data Protection Board of India (DPBI)?",
    "answer": "The DPBI is the regulatory body established under Section 18 to enforce DPDPA.\nKey Features:\n• Digital by design - functions as \"digital office\"\n• Composed of Chairperson and Members\n• Independent in exercising powers\nPowers:\n• Receive and handle complaints\n• Conduct inquiries\n• Impose penalties up to ₹250 crore\n• Issue directions to Data Fiduciaries\n• Register Consent Managers"
  },
  {
    "id": 30,
    "category": "DPB BOARD",
    "question": "How can Board orders be appealed?",
    "answer": "Under Section 29:\n• Appeals lie to Telecom Disputes Settlement and Appellate Tribunal (TDSAT)\n• Must file within 60 days (extendable by 60 days)\n• TDSAT may confirm, modify, or set aside Board's order\n• Further appeal to Supreme Court on questions of law only"
  },
  {
    "id": 31,
    "category": "DPB BOARD",
    "question": "What exemptions are available under DPDPA?",
    "answer": "Under Section 17, exemptions include processing for:\n• National security: Sovereignty, integrity, security of India\n• Public order: Prevention of offenses\n• Legal proceedings: Enforcement of legal rights/claims\n• Research/archiving: Statistical, research purposes (with safeguards)\n• Startups: Notified startups may get relaxations"
  },
  {
    "id": 32,
    "category": "COMPLIANCE",
    "question": "Is personal data for personal use exempt?",
    "answer": "Yes! Under Section 3, DPDPA does NOT apply to:\n• Personal data processed by individuals for personal or domestic purposes\n• Personal data made publicly available by Data Principal\n• Data required by law to be made public\n📱 Example: Your personal phone contacts or family photos are not covered by DPDPA."
  },
  {
    "id": 33,
    "category": "COMPLIANCE",
    "question": "How should companies update their privacy policies for DPDPA?",
    "answer": "Privacy policies should be updated to include:\n• Clear statement of data collected and purposes\n• Data Principal rights under DPDPA\n• Consent withdrawal mechanism\n• Grievance redressal process\n• DPO contact information (if SDF)\n• Data retention periods\n• Cross-border transfer information\n• Complaint mechanism to Data Protection Board"
  },
  {
    "id": 34,
    "category": "COMPLIANCE",
    "question": "What records should organizations maintain for DPDPA compliance?",
    "answer": "Organizations should maintain:\n• Consent records: When, how, what consent was obtained\n• Data inventory: What personal data is processed and why\n• Data Principal requests: Access, correction, erasure requests\n• Breach records: Incidents and response actions\n• Vendor contracts: Data processing agreements\n• Training records: Employee awareness programs\n• DPIA records: For SDFs\n• Audit reports: Internal and external compliance reviews\n⏰ Retention: SDFs must maintain records for 7 years per Rule 13."
  },
  {
    "id": 35,
    "category": "COMPLIANCE",
    "question": "How does DPDPA apply to employee data?",
    "answer": "Under Section 5(b) and Rule 22, employee data processing is a Legitimate Use for:\n• Recruitment and onboarding\n• Attendance verification\n• Performance assessment\n• Salary processing\n• Termination procedures\nHR Best Practices:\n• Update employment contracts with data provisions\n• Provide employee privacy notices\n• Train HR staff on data handling\n• Secure personnel files\n• Define retention periods"
  },
  {
    "id": 36,
    "category": "COMPLIANCE",
    "question": "What is the relationship between DPDPA and IT Act 2000?",
    "answer": "DPDPA supplements IT Act. Key interactions:\n• Section 43A (IT Act): Compensation provisions amended\n• Section 72A (IT Act): Breach of confidentiality provisions continue\n• IT Rules 2011 (SPDI): Effectively superseded by DPDPA\n• Section 69A (Blocking): Continues independently\n💡 Key Point: Section 38 establishes DPDPA supplements and doesn't derogate from other laws unless explicitly stated."
  }
];
