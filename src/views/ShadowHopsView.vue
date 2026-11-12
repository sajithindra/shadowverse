<script setup lang="ts">
import { ref, computed, defineAsyncComponent } from 'vue'
import { useRouter } from 'vue-router'
import HeaderNav from '../components/HeaderNav.vue'
import FooterSection from '../components/FooterSection.vue'
import IndustrialToast from '../components/IndustrialToast.vue'
import ContactBar from '../components/ContactBar.vue'
import { useToast } from '../composables/useToast'
import { isValidEmail, isValidPhone, isValidName } from '../utils/validators'

// Async Modals matching project standard
const PrivacyPolicyModal = defineAsyncComponent(
  () => import('../components/PrivacyPolicyModal.vue'),
)
const TermsModal = defineAsyncComponent(() => import('../components/TermsModal.vue'))
const DpdpPortalModal = defineAsyncComponent(() => import('../components/DpdpPortalModal.vue'))
const GoogleSignInModal = defineAsyncComponent(() => import('../components/GoogleSignInModal.vue'))
const ScalabilityModal = defineAsyncComponent(() => import('../components/ScalabilityModal.vue'))

const router = useRouter()
const { showToast } = useToast()

// Modal States
const showSignInModal = ref(false)
const showPrivacyModal = ref(false)
const showTermsModal = ref(false)
const showDpdpPortalModal = ref(false)
const showScalabilityModal = ref(false)

// ── HOSPITAL AUDIT & INQUIRY FORM STATE ──
const formHospitalName = ref('')
const formContactName = ref('')
const formEmail = ref('')
const formPhone = ref('')
const formBedCount = ref('101-300')
const formAccreditationTargets = ref<string[]>(['NABH 5th Edition'])
const formSpecialtyNotes = ref('')
const formErrors = ref<Record<string, string>>({})
const formSubmitted = ref(false)

const availableAccreditations = [
  'NABH 5th Edition',
  'JCI 7th Edition',
  'Bio-Medical Waste Rules',
  'AERB Radiation Safety',
  'Code Violet Staff Safety',
  'DPDP Healthcare Privacy',
]

function toggleAccreditation(target: string) {
  const idx = formAccreditationTargets.value.indexOf(target)
  if (idx >= 0) {
    if (formAccreditationTargets.value.length > 1) {
      formAccreditationTargets.value.splice(idx, 1)
    }
  } else {
    formAccreditationTargets.value.push(target)
  }
}

function submitAuditRequest() {
  formErrors.value = {}

  if (!formHospitalName.value || formHospitalName.value.trim().length < 3) {
    formErrors.value.hospitalName =
      'Please enter a valid hospital or clinical institution name (at least 3 characters)'
  }

  if (!isValidName(formContactName.value)) {
    formErrors.value.contactName =
      'Please enter a valid quality director or administrative contact name'
  }

  if (!formEmail.value.trim()) {
    formErrors.value.email = 'Official hospital email is required'
  } else if (!isValidEmail(formEmail.value.trim())) {
    formErrors.value.email = 'Please provide a valid official email address'
  }

  if (!formPhone.value.trim()) {
    formErrors.value.phone = 'Direct telephone / mobile number is required'
  } else if (!isValidPhone(formPhone.value.trim())) {
    formErrors.value.phone = 'Please provide a valid phone number (10–15 digits)'
  }

  if (formAccreditationTargets.value.length === 0) {
    formErrors.value.accreditations =
      'Please select at least one accreditation or compliance target'
  }

  if (Object.keys(formErrors.value).length > 0) {
    showToast({
      title: 'VALIDATION ERROR',
      message: 'Please resolve errors in the hospital assessment request form.',
      type: 'ALERT',
    })
    return
  }

  formSubmitted.value = true
  showToast({
    title: 'HOSPITAL AUDIT LOGGED',
    message: 'ShadowHOps clinical deployment parameters recorded. Clinical audit team assigned.',
    type: 'SUCCESS',
  })
}

function resetAuditForm() {
  formSubmitted.value = false
  formHospitalName.value = ''
  formContactName.value = ''
  formEmail.value = ''
  formPhone.value = ''
  formBedCount.value = '101-300'
  formAccreditationTargets.value = ['NABH 5th Edition']
  formSpecialtyNotes.value = ''
  formErrors.value = {}
}

// ── ACCREDITATIONS & REGULATORY MANDATES (REAL STANDARDS) ──
interface HealthcareAccreditationItem {
  id: string
  code: string
  title: string
  authority: string
  statutoryRef: string
  accent: string
  icon: string
  summary: string
  provisions: string[]
}

const healthcareAccreditations: HealthcareAccreditationItem[] = [
  {
    id: 'nabh-5th-edition',
    code: 'NABH-5TH-ED',
    title: 'NABH 5th Edition Hospital Standards (Quality Council of India)',
    authority: 'National Accreditation Board for Hospitals & Healthcare Providers',
    statutoryRef: 'Chapters: PS (Patient Safety), HIC (Infection Control), FMS (Facility Safety)',
    accent: '#3d8b5e',
    icon: 'health_and_safety',
    summary:
      'Transforms intermittent manual NABH accreditation checks into continuous 24/7 vision telemetry. Eliminates pre-assessment panic, automates objective evidence gathering, and continuously verifies hospital infection control protocols.',
    provisions: [
      'PS 4: Continuous automated bed-rail and unassisted patient fall prevention alerts',
      'HIC 2: WHO 5-Moments hand hygiene compliance audits outside high-risk ICU airlocks',
      'FMS 4: Real-time obstruction detection for fire egress, stretcher paths, and oxygen manifolds',
      'Automated Chapter-wise Objective Evidence Dossiers exportable with one click',
    ],
  },
  {
    id: 'jci-7th-edition',
    code: 'JCI-7TH-ED',
    title: 'Joint Commission International (JCI) 7th Edition Standards',
    authority: 'Joint Commission Resources · International Patient Safety Goals (IPSG)',
    statutoryRef:
      'IPSG 1 (Patient Identification/Wander), IPSG 5 (HAI Reduction), IPSG 6 (Fall Reduction)',
    accent: '#4a7ebb',
    icon: 'verified',
    summary:
      'Enforces rigorous International Patient Safety Goals across intensive care, step-down wards, and surgical suites. Validates clinical workflow adherence in real time without burdening nursing personnel with administrative logging.',
    provisions: [
      'IPSG 6: Instant pose-estimation fall detection (<0.8s) triggering nurse station visual strobes',
      'IPSG 5: Continuous tracking of alcohol-based hand rub usage across shifts and wards',
      'IPSG 1: Virtual boundary tripwires preventing pediatric/infant wander and memory care exit',
      'PCI (Prevention & Control of Infection): Sterile gown and PPE verification at OT boundary',
    ],
  },
  {
    id: 'bmw-rules-2016',
    code: 'BMW-RULES-2016',
    title: 'Bio-Medical Waste Management Rules, 2016 & Amendments',
    authority: 'Ministry of Environment, Forest and Climate Change (MoEFCC) & CPCB',
    statutoryRef:
      'Bio-Medical Waste Management Rules 2016, Schedules I & II (Segregation Mandates)',
    accent: '#c49a3c',
    icon: 'delete_forever',
    summary:
      'Computer vision audits 4-color waste segregation (Yellow, Red, White, Blue) at nursing stations, surgical prep rooms, and central waste holding bays. Prevents dangerous mixing of infectious anatomical waste with recyclables.',
    provisions: [
      'Real-time color classification flags missegregation before bins are sealed',
      'Visual identification of uncapped needle and sharp hazards outside puncture-proof boxes',
      'Staging room storage time tracker ensures bio-medical waste is cleared within 48 hours',
      'Daily automated hospital waste compliance logbook for state pollution control boards',
    ],
  },
  {
    id: 'aerb-radiation-safety',
    code: 'AERB-RF-MED',
    title: 'AERB Radiation Safety Code for Medical Diagnostic X-Ray & Cath Labs',
    authority: 'Atomic Energy Regulatory Board (AERB), Government of India',
    statutoryRef: 'AERB/RF-MED/SC-3 Safety Code for Diagnostic X-ray Installations',
    accent: '#750d37',
    icon: 'warning',
    summary:
      'Guarantees radiation safety compliance inside fluoroscopy suites, cardiac catheterization labs, and CT scan rooms. Verifies that medical and technician staff wear protective lead aprons and thyroid collars before radiation exposure.',
    provisions: [
      'Computer vision validates lead apron and thyroid shield PPE on all personnel inside zone',
      'Entrance warning red-lamp visual status audit interlocked with door access sensors',
      'Restricted radiation corridor tripwires prevent unshielded patient attendants entering',
      'Audit log of exposure room occupancy for AERB e-LORA statutory compliance returns',
    ],
  },
  {
    id: 'dpdp-healthcare-privacy',
    code: 'DPDP-ACT-2023',
    title: 'DPDP Act 2023 Sovereign Healthcare Data & Patient Privacy Shield',
    authority: 'Data Protection Board of India · National Medical Commission (NMC)',
    statutoryRef: 'DPDP Act 2023 Sec 8(5), Sec 9 & NMC Code of Medical Ethics Regulations',
    accent: '#3d8b5e',
    icon: 'privacy_tip',
    summary:
      'Preserves patient privacy while maintaining operational intelligence. Runs 100% on-premise inside the hospital intranet, automatically redacting patient faces, bedside physiological vitals monitors, and medical records from video feeds.',
    provisions: [
      'Dynamic AI privacy masking automatically blurs patient faces and examination curtains',
      'Bedside ECG/vitals monitors and physical case-sheets automatically redacted in footage',
      'Zero video data egress to public cloud; protected health information remains on-premise',
      'Immutable cryptographic access ledger recording every medical audit review',
    ],
  },
  {
    id: 'code-violet-protection',
    code: 'MEDICARE-PROT-ACT',
    title: 'Hospital Staff Safety & Code Violet (Healthcare Personnel Protection)',
    authority: 'State Medicare Service Persons Protection Acts & Supreme Court Directives',
    statutoryRef:
      'State Protection of Medicare Persons Acts & National Emergency Hospital Security SOP',
    accent: '#c44a4a',
    icon: 'shield_with_heart',
    summary:
      'Protects doctors, nursing officers, and healthcare workers against physical aggression and mob violence. Real-time vision AI detects aggressive posture, rapid gathering, and physical assaults at Emergency triage and casualty desks.',
    provisions: [
      'Rapid pose analysis detects aggressive lunges, shoving, and weapons at triage desks',
      'Surge density tracking alerts hospital security when crowd exceeds safe consultation limits',
      'Instant Code Violet emergency broadcast to hospital marshals and local police station',
      'BSA Section 63 SHA-256 evidence package created automatically for legal prosecution',
    ],
  },
]

// ── CLINICAL OPERATIONS MATRIX TABS & CARDS ──
type ClinicalTab =
  | 'ALL'
  | 'PATIENT_SAFETY'
  | 'INFECTION_CONTROL'
  | 'RESTRICTED_ZONES'
  | 'WASTE_RADIATION'
  | 'STAFF_PROTECTION'
const activeClinicalTab = ref<ClinicalTab>('ALL')

interface ClinicalOpsCard {
  id: string
  category:
    | 'PATIENT_SAFETY'
    | 'INFECTION_CONTROL'
    | 'RESTRICTED_ZONES'
    | 'WASTE_RADIATION'
    | 'STAFF_PROTECTION'
  categoryLabel: string
  title: string
  subtitle: string
  accent: string
  icon: string
  badge: string
  latency: string
  specs: { label: string; value: string }[]
  description: string
  workflow: string[]
}

const clinicalOpsList: ClinicalOpsCard[] = [
  {
    id: 'icu-bed-fall-detection',
    category: 'PATIENT_SAFETY',
    categoryLabel: '// PATIENT SAFETY & ICU',
    title: 'Sub-Second Pose-Estimation Patient Fall & Bed Egress Detection',
    subtitle: 'Real-time alert when high-fall-risk patients attempt unassisted rising or slip',
    accent: '#750d37',
    icon: 'accessible',
    badge: 'NABH PS 4 · JCI IPSG 6',
    latency: '< 0.8 SECONDS',
    specs: [
      { label: 'Detection Trigger', value: 'Bed-rail breach, unassisted sitting, floor collapse' },
      { label: 'Privacy Defense', value: 'Dynamic skeleton pose estimation with facial blurring' },
      { label: 'Ward Scope', value: 'ICU, Step-down, Geriatric, Orthopedic & Neuro wards' },
      { label: 'Alert Dispatch', value: 'Nurse station LED strobe, paging console & PA chime' },
    ],
    description:
      'Patient falls represent one of the leading preventable sentinel events in hospitals. ShadowHOps analyzes human skeletal pose vectors in real time to detect when a patient attempts to climb over bed rails or loses footing, triggering immediate intervention before an injury occurs.',
    workflow: [
      'Pose keypoint tracking monitors body angle relative to bed surface without capturing sensitive imagery',
      'Pre-fall warning triggers as patient limbs cross bed perimeter, giving nurses 10-15s lead time',
      'Instant chime and camera spotlight at central nursing workstation upon floor contact',
    ],
  },
  {
    id: 'hand-hygiene-audit',
    category: 'INFECTION_CONTROL',
    categoryLabel: '// HOSPITAL INFECTION CONTROL',
    title: 'WHO 5-Moments Hand Sanitization & Hygiene Compliance Engine',
    subtitle: 'Automated shift-wise compliance monitoring at ICU airlocks and ward portals',
    accent: '#3d8b5e',
    icon: 'clean_hands',
    badge: 'NABH HIC 2 · WHO GUIDELINES',
    latency: '< 1.2 SECONDS',
    specs: [
      { label: 'Target Action', value: 'Dispenser approach, 20s hand-rub duration, glove change' },
      { label: 'Audited Zones', value: 'ICU entries, NICU ante-rooms, isolation airlocks' },
      { label: 'Reporting Metric', value: 'Shift compliance % (Day, Evening, Night) per ward' },
      {
        label: 'Clinical Value',
        value: 'Reduces Healthcare-Associated Infections (HAI) by up to 44%',
      },
    ],
    description:
      'Manual hand hygiene audits suffer from observer bias (Hawthorne effect) and represent only 0.1% of actual events. ShadowHOps provides 24/7 objective tracking of sanitizer dispenser interactions, delivering indisputable data for infection control committees.',
    workflow: [
      'Camera detects staff entering ante-room and tracks dwell time at sanitizer station',
      'Validates minimum friction motion duration recommended by WHO hand hygiene guidelines',
      'Compiles shift scorecards identifying wards requiring reinforcement training',
    ],
  },
  {
    id: 'ot-sterile-corridor',
    category: 'INFECTION_CONTROL',
    categoryLabel: '// SURGICAL SUITE COMPLIANCE',
    title: 'Operation Theatre (OT) Sterile Corridor & PPE Barrier Verification',
    subtitle: 'Automated verification of scrubs, masks, hair caps, and shoe covers before entry',
    accent: '#4a7ebb',
    icon: 'masks',
    badge: 'NABH HIC 4 · SURGICAL SAFETY',
    latency: '< 0.5 SECONDS',
    specs: [
      { label: 'Apparel Checked', value: 'Surgical mask, hair cap, scrubs, dedicated OT footwear' },
      {
        label: 'Access Boundary',
        value: 'Transition line from semi-restricted to restricted zone',
      },
      { label: 'Interlock Option', value: 'Magnetic door interlock hold until apparel confirmed' },
      {
        label: 'Surgical Safety',
        value: 'Prevents exogenous bacterial contamination in sterile field',
      },
    ],
    description:
      'Ensures no surgeon, technician, or assistant breaches the sterile surgical perimeter without mandatory protective apparel. Real-time vision models identify missing masks, loose hair, or street shoes at the scrub wash line.',
    workflow: [
      'Dual-angle overhead vision analyzes personnel crossing the red boundary line into OT corridor',
      'Visual red boundary lamp flashes if mask or hair cover is absent',
      'Generates weekly OT cleanliness and compliance logs for the surgical quality audit committee',
    ],
  },
  {
    id: 'infant-security-nicu',
    category: 'RESTRICTED_ZONES',
    categoryLabel: '// PEDIATRIC & MATERNITY SAFETY',
    title: 'NICU Infant Security & Pediatric Anti-Abduction Perimeter Shield',
    subtitle: 'Intelligent boundary tracking preventing unauthorized removal of newborns',
    accent: '#c49a3c',
    icon: 'baby_changing_station',
    badge: 'JCI IPSG 1 · SENTINEL PREVENTION',
    latency: '< 0.4 SECONDS',
    specs: [
      {
        label: 'Monitored Action',
        value: 'Bassinet movement, non-badged infant carrying, door breach',
      },
      { label: 'Protected Units', value: 'Neonatal ICU (NICU), Post-natal ward, Pediatric unit' },
      { label: 'Security Link', value: 'Auto-lockdown of ward egress doors & elevator recalls' },
      { label: 'Verification', value: 'Mother-infant and authorized nurse pair matching' },
    ],
    description:
      'Newborn and infant abduction is an irreparable catastrophic hospital risk. ShadowHOps creates an impenetrable virtual geofence around maternity and pediatric wards, detecting when an infant is transported by non-authorized individuals.',
    workflow: [
      'Perimeter camera identifies any infant bassinet or carried baby nearing exit doors',
      'Cross-checks with authorized nurse uniforms and credential badges',
      'Immediate high-priority lockdown signal triggers ward door magnetic latches and alarms',
    ],
  },
  {
    id: 'biowaste-segregation-vision',
    category: 'WASTE_RADIATION',
    categoryLabel: '// BIO-MEDICAL WASTE RULES',
    title: '4-Color Bio-Medical Waste Bag Segregation & Spill Detection',
    subtitle: 'Automated inspection of Yellow, Red, White, and Blue container compliance',
    accent: '#c49a3c',
    icon: 'recycling',
    badge: 'CPCB BMW RULES 2016',
    latency: '< 1.5 SECONDS',
    specs: [
      {
        label: 'Color Bins',
        value: 'Yellow (Anatomical), Red (Plastics), White (Sharps), Blue (Glass)',
      },
      {
        label: 'Inspection Points',
        value: 'Nurse station dirty utility, OT scrub bays, central waste yard',
      },
      { label: 'Spill Detection', value: 'Fluid spillage & dropped biohazard bag anomaly alerts' },
      {
        label: 'Statutory Proof',
        value: 'Audit-ready daily waste compliance log for SPCB inspectors',
      },
    ],
    description:
      'Under the Bio-Medical Waste Management Rules 2016, mixing anatomical waste with recyclables carries criminal liability and severe fines. ShadowHOps monitors waste disposal points to verify that waste bags match the appropriate color-coded bin.',
    workflow: [
      'Detects open waste deposit action and verifies waste category against bin color tag',
      'Flags exposed needle sharps left outside puncture-proof white containers',
      'Tracks staging room clearance times to guarantee disposal within statutory 48-hour limit',
    ],
  },
  {
    id: 'aerb-radiation-interlock',
    category: 'WASTE_RADIATION',
    categoryLabel: '// RADIATION SAFETY & AERB',
    title: 'Cath Lab & Fluoroscopy Lead Apron PPE & Radiation Area Interlock',
    subtitle: 'Ensures clinical team wears 0.5mm Pb equivalent shields before beam activation',
    accent: '#750d37',
    icon: 'personal_injury',
    badge: 'AERB/RF-MED/SC-3 SAFETY CODE',
    latency: '< 0.6 SECONDS',
    specs: [
      { label: 'Equipment Monitored', value: 'Lead apron, thyroid shield, lead glass boundary' },
      { label: 'Active Suites', value: 'Cath Lab, Interventional Radiology, CT Scan, Fluoroscopy' },
      {
        label: 'Access Control',
        value: 'Warning sign audit & interlock with room control console',
      },
      { label: 'Safety Goal', value: 'ALARA (As Low As Reasonably Achievable) radiation dosage' },
    ],
    description:
      'Prevents radiation exposure accidents among catheterization lab nurses, cardiologists, and radiographers. Detects whether all present personnel have donned protective lead gear before diagnostic beams can be initiated.',
    workflow: [
      'Camera in preparation anteroom scans staff entering fluoroscopy zone for lead apron contour',
      'Alerts console technician if unshielded personnel or attendants remain in radiation field',
      'Provides verifiable inspection logs for AERB periodic medical facility safety renewals',
    ],
  },
  {
    id: 'code-violet-assault-alert',
    category: 'STAFF_PROTECTION',
    categoryLabel: '// HEALTHCARE WORKER SAFETY',
    title: 'Emergency & Triage Code Violet Staff Assault & Violence Alert',
    subtitle: 'Computer vision pose & crowd surge analysis flagging physical aggression instantly',
    accent: '#c44a4a',
    icon: 'local_hospital',
    badge: 'MEDICARE PROTECTION ACT',
    latency: '< 0.5 SECONDS',
    specs: [
      {
        label: 'Behavioral Triggers',
        value: 'Raised fists, aggressive shoving, desk climbing, mob surge',
      },
      {
        label: 'Priority Areas',
        value: 'Casualty triage, ICU waiting reception, billing counters',
      },
      {
        label: 'Dispatch Protocol',
        value: 'Hospital quick-response security team & emergency marshals',
      },
      {
        label: 'Forensic Proof',
        value: 'Court-admissible BSA Section 63 cryptographic video bundle',
      },
    ],
    description:
      'Violence against healthcare workers has reached critical levels in casualty and intensive care units. ShadowHOps provides automated sentinel protection, detecting physical aggression and verbal confrontation posturing before violence escalates.',
    workflow: [
      'Continuous skeletal motion tracking detects sudden violent kinetic gestures near doctors',
      'Crowd density counter flags rapid gathering of agitated attendants exceeding 4 persons',
      'Dispatches silent security strobe while auto-buffering tamper-evident video evidence for police',
    ],
  },
  {
    id: 'emergency-bay-clearance',
    category: 'STAFF_PROTECTION',
    categoryLabel: '// CRITICAL CARE PASSAGE',
    title: 'Code Blue & Ambulance Bay Unobstructed Passage Clearance',
    subtitle: 'Real-time obstacle detection keeping casualty ramps and transfer corridors clear',
    accent: '#3d8b5e',
    icon: 'emergency',
    badge: 'NABH FMS 4 · CRITICAL CARE',
    latency: '< 2.0 SECONDS',
    specs: [
      {
        label: 'Monitored Assets',
        value: 'Ambulance docking bays, Code Blue elevators, ramp corridors',
      },
      { label: 'Obstacle Types', value: 'Abandoned stretchers, parked private cars, cargo boxes' },
      {
        label: 'Clearance SLA',
        value: '< 90 seconds from obstruction detection to facility dispatch',
      },
      {
        label: 'Clinical Impact',
        value: 'Eliminates transfer delays during cardiac arrest resuscitation',
      },
    ],
    description:
      'During cardiac arrest and trauma emergencies, every second counts. ShadowHOps ensures that emergency access driveways, resuscitation transfer ramps, and dedicated Code Blue elevator vestibules remain 100% unobstructed 24/7.',
    workflow: [
      'Exterior dome cameras monitor ambulance bays for unauthorized parked vehicles',
      'Corridor vision alerts nursing supervisor if idle wheelchair or bed blocks ramp',
      'Generates daily facility safety reports proving fire and life safety corridor readiness',
    ],
  },
]

const filteredClinicalOps = computed(() => {
  if (activeClinicalTab.value === 'ALL') return clinicalOpsList
  return clinicalOpsList.filter((item) => item.category === activeClinicalTab.value)
})

// ── REAL-TIME HOSPITAL INCIDENT & TELEMETRY STREAM ──
interface ClinicalIncident {
  id: string
  code: string
  title: string
  severity: 'CRITICAL' | 'MAJOR' | 'COMPLIANT'
  severityColor: string
  timestamp: string
  locus: string
  camera: string
  clinicalRule: string
  automatedAction: string
  statutoryStatus: string
}

const realtimeClinicalIncidents: ClinicalIncident[] = [
  {
    id: 'HOP-INC-001',
    code: 'UNASSISTED_BED_EGRESS',
    title: 'High-Fall-Risk Patient Bed Rail Breach & Unassisted Egress',
    severity: 'CRITICAL',
    severityColor: '#c44a4a',
    timestamp: '20:14:02 IST',
    locus: 'Ward 4B — Geriatric Step-down Bed #412',
    camera: 'CAM-H-18 [ICU Low-Light Sensor]',
    clinicalRule: 'NABH PS 4 / JCI IPSG 6 (Fall Harm Reduction)',
    automatedAction:
      'Bedside visual strobe illuminated; Central Nurse Station paging tone dispatched',
    statutoryStatus: 'Sealed to Clinical Quality Safety Register #2026-10-08',
  },
  {
    id: 'HOP-INC-002',
    code: 'HYGIENE_MISSED_AIRLOCK',
    title: 'Staff Entry to Medical ICU Airlock Without Sanitizer Rub',
    severity: 'MAJOR',
    severityColor: '#c49a3c',
    timestamp: '20:09:44 IST',
    locus: 'Medical ICU Ante-Room Entry — Dispenser Bay A',
    camera: 'CAM-H-07 [Axis 4K Ante-Room Dome]',
    clinicalRule: 'NABH HIC 2 / WHO 5-Moments Moment 1',
    automatedAction: 'Ante-room prompt chime activated; Event added to shift infection audit log',
    statutoryStatus: 'Recorded in Monthly HIC Committee Compliance Report',
  },
  {
    id: 'HOP-INC-003',
    code: 'BMW_MISSEGREGATION',
    title: 'Plastic Infusion Set Deposited in Yellow Anatomical Liner',
    severity: 'MAJOR',
    severityColor: '#c49a3c',
    timestamp: '20:01:18 IST',
    locus: 'Surgical ICU Dirty Utility Room #02',
    camera: 'CAM-H-23 [Wide-Angle Utility Sensor]',
    clinicalRule: 'Bio-Medical Waste Management Rules 2016 Sch. I',
    automatedAction: 'Duty nursing officer alerted on terminal; Segregation flag logged',
    statutoryStatus: 'Appended to Hospital Pollution Control Board Daily Ledger',
  },
  {
    id: 'HOP-INC-004',
    code: 'CODE_VIOLET_SURGE',
    title: 'Hostile Stance & Rapid Crowd Surge at Casualty Triage Desk',
    severity: 'CRITICAL',
    severityColor: '#c44a4a',
    timestamp: '19:48:30 IST',
    locus: 'Emergency Department — Consultation Bay #01',
    camera: 'CAM-H-02 [Hikvision 4K Triage Fixed]',
    clinicalRule: 'State Medicare Persons Protection Act / Code Violet SOP',
    automatedAction: 'Hospital Quick-Response security team paged; Tamper-evident video locked',
    statutoryStatus: 'BSA Sec 63 SHA-256 Forensic Evidence Container Generated',
  },
  {
    id: 'HOP-INC-005',
    code: 'OT_STERILE_PPE_BREACH',
    title: 'Personnel Entering OT Clean Corridor Without Hair Mask Cover',
    severity: 'MAJOR',
    severityColor: '#c49a3c',
    timestamp: '19:35:12 IST',
    locus: 'Main Operation Theatre Suite — Corridor Red Line',
    camera: 'CAM-H-11 [Surgical Suite Air-Curtain Sensor]',
    clinicalRule: 'NABH HIC 4 (Surgical Asepsis & Zoning)',
    automatedAction: 'Entrance corridor red caution lamp flashed; Scrub supervisor notified',
    statutoryStatus: 'Logged to Daily Surgical Quality & Asepsis Audit',
  },
  {
    id: 'HOP-INC-006',
    code: 'AMBULANCE_BAY_CLEAR',
    title: 'Continuous Unobstructed Egress Verified at Emergency Dock',
    severity: 'COMPLIANT',
    severityColor: '#3d8b5e',
    timestamp: '19:20:00 IST',
    locus: 'Trauma Center — Ambulance Ingress Bay 1 & 2',
    camera: 'CAM-H-01 [Exterior 4K Weatherproof Dome]',
    clinicalRule: 'NABH FMS 4 (Life Safety & Egress Passage)',
    automatedAction: 'Status Normal — 100% clear passage maintained across last 4 hours',
    statutoryStatus: 'Passed Continuous Facility Safety Benchmark',
  },
]

// ── HOSPITAL SIZING & CAPACITY BENCHMARK TABLE ──
const hospitalSizingTable = [
  {
    tier: 'Community Hospital',
    beds: '50 – 100 Beds',
    cams: '30 – 60 Feeds',
    gpuNode: '1× RTX 4070 (12GB Edge Server)',
    domains: 'ICU Fall Detection · Waste Segregation · Casualty Protection',
  },
  {
    tier: 'Mid-size Multispecialty',
    beds: '101 – 300 Beds',
    cams: '80 – 160 Feeds',
    gpuNode: '1× NVIDIA L4 (24GB Rackmount)',
    domains: 'Full NABH 5th Ed. Scope · WHO Hand Hygiene · OT Sterile Zone',
  },
  {
    tier: 'Tertiary Care Center',
    beds: '301 – 600 Beds',
    cams: '200 – 400 Feeds',
    gpuNode: '2× NVIDIA L4 (48GB Cluster)',
    domains: 'NABH + JCI 7th Ed. · AERB Radiation · NICU Anti-Abduction',
  },
  {
    tier: 'Quaternary / Medical College',
    beds: '600+ Beds',
    cams: '500 – 1,200+ Feeds',
    gpuNode: '1× NVIDIA L40S / A100 Cluster',
    domains: 'Full Institutional Accreditation · 24/7 Forensic Evidence Dossiers',
  },
]

function handleOpenScalability() {
  router.push('/scalability/1')
}

function handleOpenSiteSignIn() {
  showSignInModal.value = true
}
</script>

<template>
  <div
    class="min-h-screen bg-[#0a0a0c] text-[#f0f0f4] font-sans antialiased selection:bg-[#750d37] selection:text-white flex flex-col overflow-x-hidden"
  >
    <!-- Top Global App Bar -->
    <HeaderNav @openDpdpPortal="showDpdpPortalModal = true" @openSignIn="handleOpenSiteSignIn" />

    <!-- Main Content Area -->
    <main class="flex-1 pt-18 md:pt-24 pb-28 xl:pb-16">
      <!-- HERO & CLINICAL ACCREDITATION EXECUTIVE HEADER -->
      <section
        class="py-8 sm:py-12 md:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#1e1e20] bg-gradient-to-b from-[#111113] via-[#0a0a0c] to-[#0a0a0c] relative"
      >
        <div class="max-w-7xl mx-auto space-y-6">
          <!-- Breadcrumb Navigation & Sovereignty Tag -->
          <div
            class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono"
          >
            <div class="flex items-center gap-2 text-[#88888c] flex-wrap">
              <router-link
                to="/"
                class="hover:text-white transition-colors flex items-center gap-1"
              >
                <span class="material-symbols-outlined text-sm">home</span>
                <span>SHADOWVERSE</span>
              </router-link>
              <span>/</span>
              <span class="text-[#3d8b5e] font-bold">SHADOWHOPS</span>
              <span>/</span>
              <span class="text-[#c8c8cc]">HEALTHCARE OPS & ACCREDITATION</span>
            </div>

            <div class="flex items-center gap-2">
              <span
                class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#3d8b5e]/15 border border-[#3d8b5e] text-[#3d8b5e] text-[10px] font-bold tracking-widest uppercase"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-[#3d8b5e] animate-pulse"></span>
                <span>100% ON-PREMISE HOSPITAL CLUSTER</span>
              </span>
              <span
                class="inline-flex items-center px-2 py-1 bg-[#161619] border border-[#26262a] text-[#c8c8cc] text-[10px] font-bold uppercase tracking-wider hidden sm:inline-flex"
              >
                NABH 5TH ED. READY
              </span>
            </div>
          </div>

          <!-- Title & Executive Mission -->
          <div class="space-y-4 max-w-5xl">
            <div
              class="inline-flex items-center gap-2 px-3 py-1 bg-[#750d37]/20 border border-[#750d37] text-xs font-mono text-[#9a1a4e] font-bold uppercase tracking-wider"
            >
              <span class="material-symbols-outlined text-sm">local_hospital</span>
              <span>SHADOWHOPS // SOVEREIGN HEALTHCARE INTELLIGENCE</span>
            </div>

            <h1
              class="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase leading-[1.1]"
            >
              AUTONOMOUS HEALTHCARE OPS, <br class="hidden sm:inline" />
              <span
                class="text-transparent bg-clip-text bg-gradient-to-r from-[#3d8b5e] via-[#4a7ebb] to-white"
              >
                ACCREDITATION & CLINICAL SAFETY
              </span>
            </h1>

            <p
              class="text-sm sm:text-base md:text-lg text-[#c8c8cc] font-sans leading-relaxed max-w-4xl"
            >
              Turn existing hospital cameras into a continuous, 24/7 autonomous clinical compliance
              grid. ShadowHOps enforces
              <strong class="text-white font-semibold">NABH 5th Edition</strong> and
              <strong class="text-white font-semibold">JCI standards</strong>, delivers
              <strong class="text-[#3d8b5e] font-semibold">sub-second ICU fall detection</strong>,
              tracks hand hygiene infection control, protects healthcare staff under
              <strong class="text-white font-semibold">Code Violet</strong>, and shields patient
              privacy under the <strong class="text-white font-semibold">DPDP Act 2023</strong>—100%
              on-premise with zero cloud video transmission.
            </p>
          </div>

          <!-- High-Impact Clinical Telemetry KPIs -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-4">
            <div class="industrial-card p-4 sm:p-5">
              <div class="text-[10px] font-mono text-[#88888c] uppercase tracking-wider">
                // DATA SOVEREIGNTY
              </div>
              <div class="text-xl sm:text-2xl md:text-3xl font-black text-white mt-1">100%</div>
              <div class="text-xs text-[#3d8b5e] font-mono font-bold mt-0.5">
                LOCAL ON-PREMISE PHI
              </div>
              <div class="text-[11px] text-[#88888c] mt-1 font-sans">
                Zero outbound video cloud egress; full DPDP Sec 9 & HIPAA compliance.
              </div>
            </div>

            <div class="industrial-card p-4 sm:p-5">
              <div class="text-[10px] font-mono text-[#88888c] uppercase tracking-wider">
                // PATIENT SAFETY SLA
              </div>
              <div class="text-xl sm:text-2xl md:text-3xl font-black text-white mt-1">
                &lt; 0.8s
              </div>
              <div class="text-xs text-[#750d37] font-mono font-bold mt-0.5">
                ICU FALL POSE ALERT
              </div>
              <div class="text-[11px] text-[#88888c] mt-1 font-sans">
                Real-time skeleton keypoints detect bed egress before floor impact.
              </div>
            </div>

            <div class="industrial-card p-4 sm:p-5">
              <div class="text-[10px] font-mono text-[#88888c] uppercase tracking-wider">
                // INFECTION CONTROL
              </div>
              <div class="text-xl sm:text-2xl md:text-3xl font-black text-white mt-1">24×7</div>
              <div class="text-xs text-[#4a7ebb] font-mono font-bold mt-0.5">
                WHO 5-MOMENTS AUDIT
              </div>
              <div class="text-[11px] text-[#88888c] mt-1 font-sans">
                Objective dispenser compliance tracking across nursing shifts.
              </div>
            </div>

            <div class="industrial-card p-4 sm:p-5">
              <div class="text-[10px] font-mono text-[#88888c] uppercase tracking-wider">
                // STATUTORY AUDIT PROOF
              </div>
              <div class="text-xl sm:text-2xl md:text-3xl font-black text-white mt-1">SHA-256</div>
              <div class="text-xs text-[#c49a3c] font-mono font-bold mt-0.5">
                BSA SEC 63 EVIDENCE
              </div>
              <div class="text-[11px] text-[#88888c] mt-1 font-sans">
                Cryptographically sealed audit packages ready for accreditation inspectors.
              </div>
            </div>
          </div>

          <!-- Quick Action Buttons -->
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#hospital-audit-form"
              class="industrial-btn industrial-btn-primary min-h-[44px] text-xs font-bold shadow-lg"
            >
              REQUEST HOSPITAL READINESS AUDIT
            </a>
            <a
              href="#accreditations"
              class="industrial-btn industrial-btn-outline min-h-[44px] text-xs font-bold border-[#3d8b5e] text-white hover:bg-[#3d8b5e]/20"
            >
              INSPECT ACCREDITATION FRAMEWORKS
            </a>
            <a
              href="#clinical-stream"
              class="industrial-btn industrial-btn-outline min-h-[44px] text-xs font-bold border-[#1e1e20] text-[#c8c8cc] hover:text-white"
            >
              VIEW LIVE CLINICAL LOGS
            </a>
          </div>
        </div>
      </section>

      <!-- SECTION 1: ACCREDITATION & STATUTORY COMPLIANCE FRAMEWORKS -->
      <section
        id="accreditations"
        class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#1e1e20] bg-[#0a0a0c]"
      >
        <div class="max-w-7xl mx-auto space-y-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="space-y-2 max-w-3xl">
              <div class="text-xs font-mono text-[#3d8b5e] font-bold uppercase tracking-widest">
                // STATUTORY & CLINICAL QUALITY GOVERNANCE
              </div>
              <h2
                class="text-2xl sm:text-3xl md:text-4xl font-black text-white uppercase tracking-tight"
              >
                HOSPITAL ACCREDITATIONS & REGULATORY MANDATES
              </h2>
              <p class="text-sm text-[#c8c8cc] font-sans">
                ShadowHOps continuously matches camera telemetry against specific clauses from the
                National Accreditation Board for Hospitals, Joint Commission International, Ministry
                of Environment, AERB, and Data Protection Board of India.
              </p>
            </div>
            <div class="text-xs font-mono text-[#88888c] shrink-0">
              6 CORE REGULATORY ANCHORS ACTIVE
            </div>
          </div>

          <!-- Accreditations Cards Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div
              v-for="item in healthcareAccreditations"
              :key="item.id"
              class="industrial-card p-5 sm:p-6 flex flex-col justify-between"
            >
              <div class="space-y-4">
                <!-- Top Code and Badge -->
                <div class="flex items-center justify-between gap-2">
                  <span
                    class="px-2 py-0.5 font-mono text-[10px] font-bold border uppercase"
                    :style="{
                      color: item.accent,
                      borderColor: item.accent,
                      backgroundColor: `${item.accent}15`,
                    }"
                  >
                    {{ item.code }}
                  </span>
                  <span class="material-symbols-outlined text-xl" :style="{ color: item.accent }">
                    {{ item.icon }}
                  </span>
                </div>

                <!-- Title & Authority -->
                <div>
                  <h3 class="text-base sm:text-lg font-bold text-white leading-snug">
                    {{ item.title }}
                  </h3>
                  <div class="text-xs text-[#88888c] font-mono mt-1">
                    {{ item.authority }}
                  </div>
                  <div
                    class="text-[11px] font-mono font-semibold text-[#a0a0a4] mt-1 pb-2 border-b border-[#1e1e20]"
                  >
                    {{ item.statutoryRef }}
                  </div>
                </div>

                <!-- Summary Description -->
                <p class="text-xs sm:text-sm text-[#c8c8cc] font-sans leading-relaxed">
                  {{ item.summary }}
                </p>

                <!-- Key Provisions Checklist -->
                <div class="space-y-2 pt-2">
                  <div class="text-[10px] font-mono text-[#88888c] uppercase tracking-wider">
                    // MANDATED SURVEILLANCE DELIVERABLES:
                  </div>
                  <ul class="space-y-1.5 text-xs text-[#f0f0f4]">
                    <li
                      v-for="(prov, pIdx) in item.provisions"
                      :key="pIdx"
                      class="flex items-start gap-2"
                    >
                      <span
                        class="material-symbols-outlined text-xs mt-0.5 shrink-0"
                        :style="{ color: item.accent }"
                      >
                        check_circle
                      </span>
                      <span class="leading-tight">{{ prov }}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- Bottom Status Pill -->
              <div
                class="pt-5 mt-5 border-t border-[#1e1e20] flex items-center justify-between text-[10px] font-mono text-[#88888c]"
              >
                <span>OBJECTIVE EVIDENCE: VERIFIED</span>
                <span class="text-white font-bold">100% AUDIT READY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 2: CLINICAL OPERATIONS MATRIX -->
      <section
        id="clinical-matrix"
        class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#1e1e20] bg-[#111113]"
      >
        <div class="max-w-7xl mx-auto space-y-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="space-y-2 max-w-3xl">
              <div class="text-xs font-mono text-[#4a7ebb] font-bold uppercase tracking-widest">
                // SPECIALIZED VISION CAPABILITIES
              </div>
              <h2
                class="text-2xl sm:text-3xl md:text-4xl font-black text-white uppercase tracking-tight"
              >
                HEALTHCARE OPERATIONS & CLINICAL SURVEILLANCE MATRIX
              </h2>
              <p class="text-sm text-[#c8c8cc] font-sans">
                Each domain runs autonomous computer vision inference directly on RTSP/ONVIF streams
                from your existing hospital cameras.
              </p>
            </div>

            <div class="text-xs font-mono text-[#88888c]">
              SHOWING {{ filteredClinicalOps.length }} OF {{ clinicalOpsList.length }} DOMAINS
            </div>
          </div>

          <!-- Mobile Friendly Horizontal Scrollable Tab Bar -->
          <div
            class="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-[#1e1e20]"
          >
            <button
              @click="activeClinicalTab = 'ALL'"
              class="px-3.5 py-2 min-h-[42px] font-mono text-xs font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer border"
              :class="
                activeClinicalTab === 'ALL'
                  ? 'bg-[#3d8b5e] text-white border-[#3d8b5e]'
                  : 'bg-[#161619] text-[#a0a0a4] border-[#26262a] hover:text-white'
              "
            >
              ALL DOMAINS ({{ clinicalOpsList.length }})
            </button>
            <button
              @click="activeClinicalTab = 'PATIENT_SAFETY'"
              class="px-3.5 py-2 min-h-[42px] font-mono text-xs font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer border"
              :class="
                activeClinicalTab === 'PATIENT_SAFETY'
                  ? 'bg-[#750d37] text-white border-[#750d37]'
                  : 'bg-[#161619] text-[#a0a0a4] border-[#26262a] hover:text-white'
              "
            >
              PATIENT SAFETY & FALLS
            </button>
            <button
              @click="activeClinicalTab = 'INFECTION_CONTROL'"
              class="px-3.5 py-2 min-h-[42px] font-mono text-xs font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer border"
              :class="
                activeClinicalTab === 'INFECTION_CONTROL'
                  ? 'bg-[#3d8b5e] text-white border-[#3d8b5e]'
                  : 'bg-[#161619] text-[#a0a0a4] border-[#26262a] hover:text-white'
              "
            >
              INFECTION CONTROL & OT
            </button>
            <button
              @click="activeClinicalTab = 'RESTRICTED_ZONES'"
              class="px-3.5 py-2 min-h-[42px] font-mono text-xs font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer border"
              :class="
                activeClinicalTab === 'RESTRICTED_ZONES'
                  ? 'bg-[#c49a3c] text-white border-[#c49a3c]'
                  : 'bg-[#161619] text-[#a0a0a4] border-[#26262a] hover:text-white'
              "
            >
              NICU & MATERNITY WANDER
            </button>
            <button
              @click="activeClinicalTab = 'WASTE_RADIATION'"
              class="px-3.5 py-2 min-h-[42px] font-mono text-xs font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer border"
              :class="
                activeClinicalTab === 'WASTE_RADIATION'
                  ? 'bg-[#4a7ebb] text-white border-[#4a7ebb]'
                  : 'bg-[#161619] text-[#a0a0a4] border-[#26262a] hover:text-white'
              "
            >
              BIO-WASTE & RADIATION
            </button>
            <button
              @click="activeClinicalTab = 'STAFF_PROTECTION'"
              class="px-3.5 py-2 min-h-[42px] font-mono text-xs font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer border"
              :class="
                activeClinicalTab === 'STAFF_PROTECTION'
                  ? 'bg-[#c44a4a] text-white border-[#c44a4a]'
                  : 'bg-[#161619] text-[#a0a0a4] border-[#26262a] hover:text-white'
              "
            >
              STAFF SAFETY & CODE VIOLET
            </button>
          </div>

          <!-- Cards Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              v-for="card in filteredClinicalOps"
              :key="card.id"
              class="industrial-card p-5 sm:p-7 flex flex-col justify-between"
            >
              <div class="space-y-4">
                <!-- Top Category & Badges -->
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-lg" :style="{ color: card.accent }">
                      {{ card.icon }}
                    </span>
                    <span class="font-mono text-[11px] font-bold text-[#88888c]">
                      {{ card.categoryLabel }}
                    </span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span
                      class="px-2 py-0.5 bg-[#161619] border border-[#26262a] font-mono text-[10px] text-white font-bold"
                    >
                      LATENCY: {{ card.latency }}
                    </span>
                    <span
                      class="px-2 py-0.5 font-mono text-[10px] font-bold border"
                      :style="{
                        color: card.accent,
                        borderColor: card.accent,
                        backgroundColor: `${card.accent}15`,
                      }"
                    >
                      {{ card.badge }}
                    </span>
                  </div>
                </div>

                <!-- Title & Subtitle -->
                <div>
                  <h3 class="text-lg sm:text-xl font-bold text-white leading-snug">
                    {{ card.title }}
                  </h3>
                  <p class="text-xs text-[#a0a0a4] font-mono mt-1">
                    {{ card.subtitle }}
                  </p>
                </div>

                <!-- Description -->
                <p class="text-xs sm:text-sm text-[#c8c8cc] font-sans leading-relaxed">
                  {{ card.description }}
                </p>

                <!-- Technical Specs Table -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  <div
                    v-for="(spec, sIdx) in card.specs"
                    :key="sIdx"
                    class="p-2.5 bg-[#161619] border border-[#26262a]"
                  >
                    <div class="text-[9px] font-mono text-[#88888c] uppercase">
                      {{ spec.label }}
                    </div>
                    <div class="text-xs font-mono font-semibold text-white mt-0.5">
                      {{ spec.value }}
                    </div>
                  </div>
                </div>

                <!-- Operational Action Workflow -->
                <div class="space-y-1.5 pt-2">
                  <div class="text-[10px] font-mono text-[#88888c] uppercase tracking-wider">
                    // CLINICAL RESPONSE WORKFLOW:
                  </div>
                  <div class="space-y-1 text-xs text-[#e8e8ea]">
                    <div
                      v-for="(step, stIdx) in card.workflow"
                      :key="stIdx"
                      class="flex items-start gap-2"
                    >
                      <span class="font-mono text-[10px] font-bold text-[#3d8b5e]"
                        >0{{ stIdx + 1 }}.</span
                      >
                      <span class="leading-normal">{{ step }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Card Footer -->
              <div
                class="pt-5 mt-5 border-t border-[#1e1e20] flex items-center justify-between text-xs font-mono"
              >
                <span class="text-[#88888c]">ACTIVE SENSOR INTERLOCK</span>
                <span class="text-[#3d8b5e] font-bold flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full bg-[#3d8b5e] animate-ping"></span>
                  OPERATIONAL
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 3: REAL-TIME HOSPITAL CLINICAL INCIDENT STREAM -->
      <section
        id="clinical-stream"
        class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#1e1e20] bg-[#0a0a0c]"
      >
        <div class="max-w-7xl mx-auto space-y-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="space-y-2 max-w-3xl">
              <div class="text-xs font-mono text-[#750d37] font-bold uppercase tracking-widest">
                // ACTIVE HOSPITAL TELEMETRY STREAM
              </div>
              <h2
                class="text-2xl sm:text-3xl md:text-4xl font-black text-white uppercase tracking-tight"
              >
                LIVE CLINICAL INCIDENT & EVIDENCE AUDIT FEED
              </h2>
              <p class="text-sm text-[#c8c8cc] font-sans">
                Real-time simulated telemetry showing how ShadowHOps captures clinical occurrences,
                links them to statutory clauses, dispatches immediate local alerts, and seals video
                containers with cryptographic SHA-256 evidence hashes.
              </p>
            </div>

            <div
              class="inline-flex items-center gap-2 px-3 py-1.5 bg-[#111113] border border-[#1e1e20] font-mono text-xs text-[#3d8b5e]"
            >
              <span class="w-2 h-2 rounded-full bg-[#3d8b5e] animate-pulse"></span>
              <span>LIVE WARD TELEMETRY: ACTIVE</span>
            </div>
          </div>

          <!-- Incidents Feed Table / Responsive Cards -->
          <div class="space-y-3">
            <div
              v-for="inc in realtimeClinicalIncidents"
              :key="inc.id"
              class="p-4 sm:p-5 bg-[#111113] border border-[#1e1e20] hover:border-[#3a3a40] transition-colors"
            >
              <div
                class="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-[#1e1e20]"
              >
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-mono text-xs font-bold text-white">{{ inc.id }}</span>
                  <span
                    class="px-2 py-0.5 font-mono text-[9px] font-bold uppercase"
                    :style="{
                      color: inc.severityColor,
                      backgroundColor: `${inc.severityColor}20`,
                      border: `1px solid ${inc.severityColor}`,
                    }"
                  >
                    {{ inc.severity }}
                  </span>
                  <span class="font-mono text-xs text-[#88888c]">{{ inc.code }}</span>
                </div>

                <div class="flex items-center gap-3 text-xs font-mono text-[#88888c]">
                  <span class="flex items-center gap-1">
                    <span class="material-symbols-outlined text-sm">videocam</span>
                    <span>{{ inc.camera }}</span>
                  </span>
                  <span>·</span>
                  <span class="text-white">{{ inc.timestamp }}</span>
                </div>
              </div>

              <div class="pt-3 grid grid-cols-1 md:grid-cols-12 gap-3">
                <div class="md:col-span-6 space-y-1">
                  <div class="text-sm font-bold text-white leading-snug">
                    {{ inc.title }}
                  </div>
                  <div class="text-xs text-[#a0a0a4] font-mono flex items-center gap-1.5">
                    <span class="material-symbols-outlined text-sm text-[#750d37]">pin_drop</span>
                    <span>{{ inc.locus }}</span>
                  </div>
                  <div class="text-xs text-[#3d8b5e] font-mono pt-1">
                    STANDARD: {{ inc.clinicalRule }}
                  </div>
                </div>

                <div class="md:col-span-6 space-y-2">
                  <div class="p-2.5 bg-[#161619] border border-[#26262a] text-xs font-mono">
                    <div class="text-[9px] text-[#88888c] uppercase">
                      // AUTOMATED ACTION DISPATCHED:
                    </div>
                    <div class="text-white mt-0.5">{{ inc.automatedAction }}</div>
                  </div>
                  <div
                    class="flex items-center justify-between text-[10px] font-mono text-[#88888c]"
                  >
                    <span class="text-[#c49a3c]">BSA SEC 63 EVIDENCE SEAL</span>
                    <span class="text-[#f0f0f4]">{{ inc.statutoryStatus }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 4: HARDWARE COMPATIBILITY & SIZING GUIDE -->
      <section
        id="hardware-topology"
        class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#1e1e20] bg-[#111113]"
      >
        <div class="max-w-7xl mx-auto space-y-8">
          <div class="space-y-2 max-w-3xl">
            <div class="text-xs font-mono text-[#c49a3c] font-bold uppercase tracking-widest">
              // ZERO HARDWARE RIP & REPLACE
            </div>
            <h2
              class="text-2xl sm:text-3xl md:text-4xl font-black text-white uppercase tracking-tight"
            >
              CONNECTS TO YOUR EXISTING HOSPITAL CAMERAS
            </h2>
            <p class="text-sm text-[#c8c8cc] font-sans">
              Hospitals do not need to replace cameras or rewire wards. ShadowHOps connects to
              existing IP cameras (Hikvision, Dahua, Axis, CP Plus, Pelco, Honeywell) via standard
              ONVIF and RTSP streams, powered by local edge GPU nodes in your server room.
            </p>
          </div>

          <!-- Topology Feature Grid -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div class="industrial-card p-5 sm:p-6 space-y-3">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-2xl text-[#3d8b5e]">lan</span>
                <span class="font-mono text-sm font-bold text-white">ISOLATED CCTV VLAN</span>
              </div>
              <p class="text-xs text-[#c8c8cc] leading-relaxed">
                Hospital cameras remain air-gapped on a dedicated surveillance VLAN with zero direct
                internet access, eliminating IoT firmware backdoors and external intrusion risks.
              </p>
            </div>

            <div class="industrial-card p-5 sm:p-6 space-y-3">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-2xl text-[#4a7ebb]">dns</span>
                <span class="font-mono text-sm font-bold text-white">ON-PREMISE EDGE SERVERS</span>
              </div>
              <p class="text-xs text-[#c8c8cc] leading-relaxed">
                All computer vision tensor inferences (YOLOv8 pose estimation, classification, and
                event detection) run directly on local GPU VRAM inside the hospital data center.
              </p>
            </div>

            <div class="industrial-card p-5 sm:p-6 space-y-3">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-2xl text-[#750d37]">privacy_tip</span>
                <span class="font-mono text-sm font-bold text-white"
                  >AUTOMATED PRIVACY REDACTION</span
                >
              </div>
              <p class="text-xs text-[#c8c8cc] leading-relaxed">
                Patients and medical charts are protected in real time. Dynamic privacy masking
                blurs patient faces and bedside vitals monitors before footage is ever displayed on
                screens.
              </p>
            </div>
          </div>

          <!-- Sizing Guide Table -->
          <div class="space-y-3 pt-4">
            <div class="text-xs font-mono text-[#88888c] uppercase tracking-wider">
              // HOSPITAL CAPACITY & DEPLOYMENT SIZING TIERS:
            </div>
            <div class="overflow-x-auto border border-[#1e1e20]">
              <table class="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr class="bg-[#161619] border-b border-[#1e1e20] text-[#88888c]">
                    <th class="p-3">HOSPITAL TIER</th>
                    <th class="p-3">BED STRENGTH</th>
                    <th class="p-3">CAMERA STREAMS</th>
                    <th class="p-3">RECOMMENDED GPU NODE</th>
                    <th class="p-3">KEY CLINICAL DOMAINS</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#1e1e20] bg-[#111113]">
                  <tr
                    v-for="(row, rIdx) in hospitalSizingTable"
                    :key="rIdx"
                    class="hover:bg-[#161619] transition-colors"
                  >
                    <td class="p-3 font-bold text-white">{{ row.tier }}</td>
                    <td class="p-3 text-[#3d8b5e] font-semibold">{{ row.beds }}</td>
                    <td class="p-3 text-[#c8c8cc]">{{ row.cams }}</td>
                    <td class="p-3 text-[#4a7ebb]">{{ row.gpuNode }}</td>
                    <td class="p-3 text-[#a0a0a4] font-sans text-xs">{{ row.domains }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 5: HOSPITAL READINESS ASSESSMENT & AUDIT FORM -->
      <section
        id="hospital-audit-form"
        class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 bg-[#0a0a0c]"
      >
        <div class="max-w-4xl mx-auto space-y-8">
          <div class="space-y-3 text-center">
            <div
              class="inline-flex items-center gap-1.5 px-3 py-1 bg-[#3d8b5e]/15 border border-[#3d8b5e] text-xs font-mono text-[#3d8b5e] font-bold uppercase tracking-wider"
            >
              <span class="material-symbols-outlined text-sm">assignment_turned_in</span>
              <span>ACCREDITATION READINESS ASSESSMENT</span>
            </div>
            <h2
              class="text-2xl sm:text-3xl md:text-4xl font-black text-white uppercase tracking-tight"
            >
              REQUEST A CLINICAL PILOT & ACCREDITATION AUDIT
            </h2>
            <p class="text-sm text-[#c8c8cc] font-sans max-w-2xl mx-auto">
              Schedule a technical walk-through with our healthcare systems engineers. We will
              analyze your hospital floorplans, calculate GPU capacity requirements, and provide a
              complimentary gap-readiness assessment for NABH or JCI certification.
            </p>
          </div>

          <!-- Form Card -->
          <div class="industrial-card p-6 sm:p-8 md:p-10 border border-[#1e1e20] bg-[#111113]">
            <!-- Success State Panel -->
            <div v-if="formSubmitted" class="space-y-6 text-center py-6">
              <div
                class="w-16 h-16 mx-auto rounded-full bg-[#3d8b5e]/20 border border-[#3d8b5e] flex items-center justify-center"
              >
                <span class="material-symbols-outlined text-3xl text-[#3d8b5e]">verified</span>
              </div>

              <div class="space-y-2">
                <h3 class="text-xl sm:text-2xl font-bold text-white uppercase tracking-tight">
                  AUDIT REQUEST RECORDED
                </h3>
                <p class="text-sm text-[#c8c8cc] font-sans max-w-lg mx-auto">
                  Thank you, <strong class="text-white">{{ formContactName }}</strong
                  >. Our healthcare solutions team will contact
                  <strong class="text-white">{{ formHospitalName }}</strong> at
                  <strong class="text-[#4a7ebb]">{{ formEmail }}</strong> within 24 business hours
                  to arrange the on-premise gap assessment.
                </p>
              </div>

              <div
                class="p-4 bg-[#161619] border border-[#26262a] max-w-md mx-auto text-left font-mono text-xs space-y-1.5"
              >
                <div class="text-[#88888c]">// RECORD SUMMARY:</div>
                <div class="text-white">Hospital: {{ formHospitalName }}</div>
                <div class="text-white">Bed Capacity: {{ formBedCount }} Beds</div>
                <div class="text-[#3d8b5e]">
                  Target Accreditations: {{ formAccreditationTargets.join(', ') }}
                </div>
              </div>

              <button
                @click="resetAuditForm"
                class="industrial-btn industrial-btn-primary min-h-[44px] text-xs font-bold"
              >
                SUBMIT ANOTHER HOSPITAL INQUIRY
              </button>
            </div>

            <!-- Active Input Form -->
            <form v-else @submit.prevent="submitAuditRequest" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                <!-- Hospital / Institution Name -->
                <div class="space-y-1.5">
                  <label class="block font-mono text-xs font-bold text-[#c8c8cc] uppercase">
                    HOSPITAL / HEALTHCARE INSTITUTION <span class="text-[#750d37]">*</span>
                  </label>
                  <input
                    v-model="formHospitalName"
                    type="text"
                    placeholder="e.g. Apollo Super Specialty Hospital"
                    class="w-full px-3.5 py-2.5 min-h-[44px] bg-[#161619] border border-[#26262a] focus:border-[#3d8b5e] focus:outline-none text-white font-mono text-xs placeholder:text-[#55555a]"
                    :class="{ '!border-[#c44a4a]': formErrors.hospitalName }"
                  />
                  <p v-if="formErrors.hospitalName" class="text-[11px] text-[#c44a4a] font-mono">
                    {{ formErrors.hospitalName }}
                  </p>
                </div>

                <!-- Contact Person Name -->
                <div class="space-y-1.5">
                  <label class="block font-mono text-xs font-bold text-[#c8c8cc] uppercase">
                    QUALITY DIRECTOR / ADMINISTRATIVE CONTACT <span class="text-[#750d37]">*</span>
                  </label>
                  <input
                    v-model="formContactName"
                    type="text"
                    placeholder="e.g. Dr. Rajesh Nambiar"
                    class="w-full px-3.5 py-2.5 min-h-[44px] bg-[#161619] border border-[#26262a] focus:border-[#3d8b5e] focus:outline-none text-white font-mono text-xs placeholder:text-[#55555a]"
                    :class="{ '!border-[#c44a4a]': formErrors.contactName }"
                  />
                  <p v-if="formErrors.contactName" class="text-[11px] text-[#c44a4a] font-mono">
                    {{ formErrors.contactName }}
                  </p>
                </div>

                <!-- Official Hospital Email -->
                <div class="space-y-1.5">
                  <label class="block font-mono text-xs font-bold text-[#c8c8cc] uppercase">
                    OFFICIAL INSTITUTIONAL EMAIL <span class="text-[#750d37]">*</span>
                  </label>
                  <input
                    v-model="formEmail"
                    type="email"
                    placeholder="director.quality@hospital.org"
                    class="w-full px-3.5 py-2.5 min-h-[44px] bg-[#161619] border border-[#26262a] focus:border-[#3d8b5e] focus:outline-none text-white font-mono text-xs placeholder:text-[#55555a]"
                    :class="{ '!border-[#c44a4a]': formErrors.email }"
                  />
                  <p v-if="formErrors.email" class="text-[11px] text-[#c44a4a] font-mono">
                    {{ formErrors.email }}
                  </p>
                </div>

                <!-- Direct Telephone / Phone -->
                <div class="space-y-1.5">
                  <label class="block font-mono text-xs font-bold text-[#c8c8cc] uppercase">
                    DIRECT CONTACT PHONE <span class="text-[#750d37]">*</span>
                  </label>
                  <input
                    v-model="formPhone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    class="w-full px-3.5 py-2.5 min-h-[44px] bg-[#161619] border border-[#26262a] focus:border-[#3d8b5e] focus:outline-none text-white font-mono text-xs placeholder:text-[#55555a]"
                    :class="{ '!border-[#c44a4a]': formErrors.phone }"
                  />
                  <p v-if="formErrors.phone" class="text-[11px] text-[#c44a4a] font-mono">
                    {{ formErrors.phone }}
                  </p>
                </div>
              </div>

              <!-- Hospital Bed Strength Tier -->
              <div class="space-y-2">
                <label class="block font-mono text-xs font-bold text-[#c8c8cc] uppercase">
                  CURRENT OPERATIONAL BED CAPACITY <span class="text-[#750d37]">*</span>
                </label>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <button
                    type="button"
                    @click="formBedCount = '50-100'"
                    class="p-2.5 min-h-[42px] font-mono text-xs font-bold text-center border transition-colors cursor-pointer"
                    :class="
                      formBedCount === '50-100'
                        ? 'bg-[#3d8b5e] text-white border-[#3d8b5e]'
                        : 'bg-[#161619] text-[#a0a0a4] border-[#26262a] hover:text-white'
                    "
                  >
                    50 – 100 BEDS
                  </button>
                  <button
                    type="button"
                    @click="formBedCount = '101-300'"
                    class="p-2.5 min-h-[42px] font-mono text-xs font-bold text-center border transition-colors cursor-pointer"
                    :class="
                      formBedCount === '101-300'
                        ? 'bg-[#3d8b5e] text-white border-[#3d8b5e]'
                        : 'bg-[#161619] text-[#a0a0a4] border-[#26262a] hover:text-white'
                    "
                  >
                    101 – 300 BEDS
                  </button>
                  <button
                    type="button"
                    @click="formBedCount = '301-600'"
                    class="p-2.5 min-h-[42px] font-mono text-xs font-bold text-center border transition-colors cursor-pointer"
                    :class="
                      formBedCount === '301-600'
                        ? 'bg-[#3d8b5e] text-white border-[#3d8b5e]'
                        : 'bg-[#161619] text-[#a0a0a4] border-[#26262a] hover:text-white'
                    "
                  >
                    301 – 600 BEDS
                  </button>
                  <button
                    type="button"
                    @click="formBedCount = '600+'"
                    class="p-2.5 min-h-[42px] font-mono text-xs font-bold text-center border transition-colors cursor-pointer"
                    :class="
                      formBedCount === '600+'
                        ? 'bg-[#3d8b5e] text-white border-[#3d8b5e]'
                        : 'bg-[#161619] text-[#a0a0a4] border-[#26262a] hover:text-white'
                    "
                  >
                    600+ BEDS (TERTIARY)
                  </button>
                </div>
              </div>

              <!-- Target Accreditations & Mandates (Multi-Select Pills) -->
              <div class="space-y-2">
                <label class="block font-mono text-xs font-bold text-[#c8c8cc] uppercase">
                  TARGET ACCREDITATIONS & MANDATES (SELECT ALL THAT APPLY)
                  <span class="text-[#750d37]">*</span>
                </label>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="target in availableAccreditations"
                    :key="target"
                    type="button"
                    @click="toggleAccreditation(target)"
                    class="px-3 py-2 min-h-[38px] font-mono text-xs font-bold border transition-colors cursor-pointer flex items-center gap-1.5"
                    :class="
                      formAccreditationTargets.includes(target)
                        ? 'bg-[#750d37] text-white border-[#750d37]'
                        : 'bg-[#161619] text-[#a0a0a4] border-[#26262a] hover:text-white'
                    "
                  >
                    <span class="material-symbols-outlined text-xs">
                      {{
                        formAccreditationTargets.includes(target)
                          ? 'check_box'
                          : 'check_box_outline_blank'
                      }}
                    </span>
                    <span>{{ target }}</span>
                  </button>
                </div>
                <p v-if="formErrors.accreditations" class="text-[11px] text-[#c44a4a] font-mono">
                  {{ formErrors.accreditations }}
                </p>
              </div>

              <!-- Clinical Notes & Priorities -->
              <div class="space-y-1.5">
                <label class="block font-mono text-xs font-bold text-[#c8c8cc] uppercase">
                  SPECIFIC CLINICAL PRIORITIES OR WARD CHALLENGES (OPTIONAL)
                </label>
                <textarea
                  v-model="formSpecialtyNotes"
                  rows="3"
                  placeholder="e.g. Focus on Neuro ICU fall reduction, OT gowning protocol compliance, and emergency triage staff safety..."
                  class="w-full px-3.5 py-2.5 bg-[#161619] border border-[#26262a] focus:border-[#3d8b5e] focus:outline-none text-white font-mono text-xs placeholder:text-[#55555a]"
                ></textarea>
              </div>

              <!-- Submit Button & Disclaimer -->
              <div class="space-y-3 pt-2">
                <button
                  type="submit"
                  class="industrial-btn industrial-btn-primary w-full py-3.5 min-h-[48px] text-xs font-bold tracking-widest shadow-xl cursor-pointer"
                >
                  DISPATCH ACCREDITATION AUDIT INQUIRY
                </button>
                <div class="flex items-center justify-between text-[10px] font-mono text-[#88888c]">
                  <span>🔒 100% CONFIDENTIAL CLINICAL ENQUIRY</span>
                  <span>ZERO OUTBOUND CLOUD TELEMETRY</span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>

    <!-- Global Industrial Toast Notification Host -->
    <IndustrialToast />

    <!-- Bottom Contact Bar -->
    <ContactBar />

    <!-- Global App Footer -->
    <FooterSection
      @openPrivacy="showPrivacyModal = true"
      @openTerms="showTermsModal = true"
      @openDpdpPortal="showDpdpPortalModal = true"
      @openScalability="handleOpenScalability"
    />

    <!-- Async Modals matching project standard -->
    <PrivacyPolicyModal
      v-if="showPrivacyModal"
      @close="showPrivacyModal = false"
      @openDpdpPortal="showDpdpPortalModal = true"
    />
    <TermsModal
      v-if="showTermsModal"
      @close="showTermsModal = false"
      @openDpdpPortal="showDpdpPortalModal = true"
    />
    <DpdpPortalModal
      v-if="showDpdpPortalModal"
      @close="showDpdpPortalModal = false"
    />
    <GoogleSignInModal
      v-if="showSignInModal"
      @close="showSignInModal = false"
    />
    <ScalabilityModal
      v-if="showScalabilityModal"
      :initialSlide="1"
      @close="showScalabilityModal = false"
    />
  </div>
</template>
