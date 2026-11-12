<script setup lang="ts">
import { ref, computed, watch, defineAsyncComponent, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import HeaderNav from '../components/HeaderNav.vue'
import FooterSection from '../components/FooterSection.vue'
import ContactBar from '../components/ContactBar.vue'
import IndustrialToast from '../components/IndustrialToast.vue'
import { useToast } from '../composables/useToast'
import {
  DPDPA_METADATA,
  DPDPA_CHAPTERS,
  DPDPA_SECTIONS,
  DPDPA_PENALTIES,
  SECTORS,
  SECTOR_ENTITIES,
  SECTOR_DATA_SCOPE,
  SECTOR_JOURNEY_STEPS,
  SECTOR_INCIDENT_CHECKLIST,
  SECTOR_INCIDENT_SCENARIOS,
  ENFORCEMENT_PIPELINE,
  SECTOR_COMPLIANCE_ROADMAP,
  SECTOR_72H_BREACH_PLAN,
  type SectorType,
  type SectorMeta,
  type DpdpaSection,
  type SectorEntity,
  type DataScopeItem,
  type SectorJourneyStep,
  type EnforcementStage,
  type ComplianceStageItem,
  type BreachTimelinePhase,
} from '../data/dpdpaData'
import { DPDP_RULES_2025, type DpdpRuleItem } from '../data/dpdpaRules'
import { DPDPA_FAQS, type DpdpFaqItem } from '../data/dpdpaFaqs'
import { DPDPA_TEMPLATES, type DpdpTemplateItem, type TemplateCategory } from '../data/dpdpaTemplates'
import {
  DPDPA_PERSONAL_DATA_EXAMPLES,
  DPDPA_CATEGORY_META,
  type PersonalDataExample,
  type PersonalDataCategory,
} from '../data/dpdpaPersonalDataExamples'

// Modals
const GoogleSignInModal = defineAsyncComponent(() => import('../components/GoogleSignInModal.vue'))
const PrivacyPolicyModal = defineAsyncComponent(() => import('../components/PrivacyPolicyModal.vue'))
const TermsModal = defineAsyncComponent(() => import('../components/TermsModal.vue'))
const DpdpPortalModal = defineAsyncComponent(() => import('../components/DpdpPortalModal.vue'))
const ScalabilityModal = defineAsyncComponent(() => import('../components/ScalabilityModal.vue'))

const router = useRouter()
const { showSuccess } = useToast()

// Modal Visibility State
const showSignInModal = ref(false)
const showPrivacyModal = ref(false)
const showTermsModal = ref(false)
const showDpdpPortalModal = ref(false)
const showScalabilityModal = ref(false)

// Master View Mode
type ViewTab = 'MASTERCLASS' | 'TEMPLATES' | 'INCIDENTS' | 'PENALTIES' | 'STATUTE'
const activeTab = ref<ViewTab>('MASTERCLASS')

// ── SECTOR SWITCHER (HOSPITAL / HOTEL / ENTERPRISE / WEBSITE) ──
const selectedSector = ref<SectorType>('HOSPITAL')
const currentSectorMeta = computed<SectorMeta>(() => {
  return (SECTORS.find((s) => s.id === selectedSector.value) || SECTORS[0]) as SectorMeta
})

// ── 1. ENTITY SELECTOR ──
const selectedEntityId = ref<string>('principal')
const currentEntities = computed<SectorEntity[]>(() => {
  return SECTOR_ENTITIES[selectedSector.value]
})
const currentEntity = computed<SectorEntity>(() => {
  return (currentEntities.value.find((e) => e.id === selectedEntityId.value) || currentEntities.value[0]) as SectorEntity
})

// ── 2. DATA SCOPE SANDBOX ──
const selectedScopeFilter = ref<'ALL' | 'COVERED' | 'EXEMPTED' | 'EXCLUDED'>('ALL')
const currentScopeItems = computed<DataScopeItem[]>(() => {
  return SECTOR_DATA_SCOPE[selectedSector.value]
})
const selectedScopeItem = ref<DataScopeItem>(currentScopeItems.value[0] as DataScopeItem)

watch(selectedSector, (newSec) => {
  selectedScopeItem.value = (SECTOR_DATA_SCOPE[newSec][0] || currentScopeItems.value[0]) as DataScopeItem
  activeJourneyIndex.value = 0
  activeComplianceStageIndex.value = 0
  activeBreachWindowIndex.value = 0
})

const filteredScopeItems = computed(() => {
  if (selectedScopeFilter.value === 'ALL') return currentScopeItems.value
  return currentScopeItems.value.filter((item) => item.category === selectedScopeFilter.value)
})

// ── 3. FIVE-STEP JOURNEY STEPPER ──
const activeJourneyIndex = ref(0)
const currentJourneySteps = computed<SectorJourneyStep[]>(() => {
  return SECTOR_JOURNEY_STEPS[selectedSector.value]
})
const currentJourneyStep = computed<SectorJourneyStep>(() => {
  return (currentJourneySteps.value[activeJourneyIndex.value] || currentJourneySteps.value[0]) as SectorJourneyStep
})

function nextJourneyStep() {
  if (activeJourneyIndex.value < currentJourneySteps.value.length - 1) {
    activeJourneyIndex.value++
  } else {
    activeJourneyIndex.value = 0
  }
}

function prevJourneyStep() {
  if (activeJourneyIndex.value > 0) {
    activeJourneyIndex.value--
  } else {
    activeJourneyIndex.value = currentJourneySteps.value.length - 1
  }
}

// ── 3B. COMPLIANCE IMPLEMENTATION ROADMAP ──
const activeComplianceStageIndex = ref(0)
const currentComplianceStages = computed<ComplianceStageItem[]>(() => {
  return SECTOR_COMPLIANCE_ROADMAP[selectedSector.value]
})
const currentComplianceStage = computed<ComplianceStageItem>(() => {
  return (currentComplianceStages.value[activeComplianceStageIndex.value] || currentComplianceStages.value[0]) as ComplianceStageItem
})

function nextComplianceStage() {
  if (activeComplianceStageIndex.value < currentComplianceStages.value.length - 1) {
    activeComplianceStageIndex.value++
  } else {
    activeComplianceStageIndex.value = 0
  }
}

function prevComplianceStage() {
  if (activeComplianceStageIndex.value > 0) {
    activeComplianceStageIndex.value--
  } else {
    activeComplianceStageIndex.value = currentComplianceStages.value.length - 1
  }
}

// ── 4. INCIDENT REPORTING STATE ──
const activeBreachType = ref<'CONFIDENTIALITY' | 'INTEGRITY' | 'AVAILABILITY' | 'VIDEO'>('CONFIDENTIALITY')
const currentIncidentScenarios = computed(() => {
  return SECTOR_INCIDENT_SCENARIOS[selectedSector.value]
})
const currentIncidentChecklist = computed(() => {
  return SECTOR_INCIDENT_CHECKLIST[selectedSector.value]
})

// ── 4B. 72-HOUR BREACH REPORTING PLAN ──
const activeBreachWindowIndex = ref(0)
const currentBreachPlan = computed<BreachTimelinePhase[]>(() => {
  return SECTOR_72H_BREACH_PLAN[selectedSector.value]
})
const currentBreachPhase = computed<BreachTimelinePhase>(() => {
  return (currentBreachPlan.value[activeBreachWindowIndex.value] || currentBreachPlan.value[0]) as BreachTimelinePhase
})

function nextBreachPhase() {
  if (activeBreachWindowIndex.value < currentBreachPlan.value.length - 1) {
    activeBreachWindowIndex.value++
  } else {
    activeBreachWindowIndex.value = 0
  }
}

function prevBreachPhase() {
  if (activeBreachWindowIndex.value > 0) {
    activeBreachWindowIndex.value--
  } else {
    activeBreachWindowIndex.value = currentBreachPlan.value.length - 1
  }
}

const activeEnforcementStageIndex = ref(0)
const currentEnforcementStage = computed<EnforcementStage>(() => {
  return (ENFORCEMENT_PIPELINE[activeEnforcementStageIndex.value] || ENFORCEMENT_PIPELINE[0]) as EnforcementStage
})

// ── 5. STATUTORY BROWSER & SEARCH ──
const searchQuery = ref('')
const selectedChapterNum = ref<number | null>(null)
const expandedSections = ref<Record<number, boolean>>({})
const searchInputRef = ref<HTMLInputElement | null>(null)

function toggleSection(num: number) {
  expandedSections.value[num] = !expandedSections.value[num]
}

function clearStatuteFilters() {
  searchQuery.value = ''
  selectedChapterNum.value = null
  searchInputRef.value?.focus()
}

function handleGlobalKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    if (activeModalTemplate.value) {
      activeModalTemplate.value = null
      return
    }
    if (activeModalPersonalData.value) {
      activeModalPersonalData.value = null
      return
    }
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    activeTab.value = 'STATUTE'
    setTimeout(() => {
      searchInputRef.value?.focus()
    }, 50)
  }
}

const filteredSections = computed<DpdpaSection[]>(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return DPDPA_SECTIONS.filter((sec) => {
    const matchesChapter = selectedChapterNum.value === null || sec.chapterNum === selectedChapterNum.value
    if (!matchesChapter) return false

    if (!query) return true

    const matchNum = sec.num.toString() === query || `section ${sec.num}`.includes(query)
    const matchTitle = sec.title.toLowerCase().includes(query)
    const matchSummary = sec.statutorySummary.toLowerCase().includes(query)
    const matchContext = sec.hospitalContext.toLowerCase().includes(query)
    const matchCat = sec.category.toLowerCase().includes(query)
    const matchStatute = sec.statutoryText?.toLowerCase().includes(query)

    return matchNum || matchTitle || matchSummary || matchContext || matchCat || matchStatute
  })
})

function copyCitation(sec: DpdpaSection) {
  const text = `Section ${sec.num}: ${sec.title} — ${DPDPA_METADATA.actName} (${sec.gazetteRef})`
  navigator.clipboard.writeText(text).then(() => {
    showSuccess(`Citation for Section ${sec.num} copied to clipboard!`, 'CITATION COPIED')
  })
}

function copyVerbatimText(sec: DpdpaSection) {
  navigator.clipboard.writeText(sec.statutoryText).then(() => {
    showSuccess(`Verbatim statutory text for Section ${sec.num} copied to clipboard!`, 'STATUTE COPIED')
  })
}

// ── 5B. STATUTE / RULES / FAQS / TEMPLATES SUB-VIEW ──
type StatuteSubView = 'SECTIONS' | 'RULES' | 'FAQS' | 'TEMPLATES'
const statuteSubView = ref<StatuteSubView>('SECTIONS')

// ── 5C. DPDP RULES 2025 STATE ──
const searchRuleQuery = ref('')
const expandedRules = ref<Record<number, boolean>>({})

function toggleRule(num: number) {
  expandedRules.value[num] = !expandedRules.value[num]
}

const filteredRules = computed<DpdpRuleItem[]>(() => {
  const query = searchRuleQuery.value.trim().toLowerCase()
  if (!query) return DPDP_RULES_2025
  return DPDP_RULES_2025.filter((r) => {
    return (
      r.ruleNum.toString() === query ||
      `rule ${r.ruleNum}`.includes(query) ||
      r.title.toLowerCase().includes(query) ||
      r.statutorySection.toLowerCase().includes(query) ||
      r.ruleText.toLowerCase().includes(query)
    )
  })
})

function copyRuleText(rule: DpdpRuleItem) {
  navigator.clipboard.writeText(`DPDP Rule ${rule.ruleNum}: ${rule.title} (${rule.statutorySection})\n\n${rule.ruleText}`).then(() => {
    showSuccess(`Rule ${rule.ruleNum} text copied to clipboard!`, 'RULE COPIED')
  })
}

// ── 5D. FAQS STATE ──
const selectedFaqCategory = ref<string>('ALL')
const searchFaqQuery = ref('')
const expandedFaqs = ref<Record<number, boolean>>({})

function toggleFaq(id: number) {
  expandedFaqs.value[id] = !expandedFaqs.value[id]
}

const faqCategories = computed(() => {
  const cats = new Set(DPDPA_FAQS.map((f) => f.category))
  return ['ALL', ...Array.from(cats)]
})

const filteredFaqs = computed<DpdpFaqItem[]>(() => {
  const cat = selectedFaqCategory.value
  const query = searchFaqQuery.value.trim().toLowerCase()
  return DPDPA_FAQS.filter((f) => {
    const matchCat = cat === 'ALL' || f.category === cat
    if (!matchCat) return false
    if (!query) return true
    return (
      f.question.toLowerCase().includes(query) ||
      f.answer.toLowerCase().includes(query) ||
      f.category.toLowerCase().includes(query)
    )
  })
})

function copyFaq(faq: DpdpFaqItem) {
  navigator.clipboard.writeText(`Q: ${faq.question}\n\nA: ${faq.answer}`).then(() => {
    showSuccess(`FAQ #${faq.id} copied to clipboard!`, 'FAQ COPIED')
  })
}

// ── 5E. COMPLIANCE TEMPLATES STATE & METHODS ──
const selectedTemplateCategory = ref<string>('ALL')
const searchTemplateQuery = ref('')
const expandedTemplateClauses = ref<Record<string, boolean>>({})
const activeModalTemplate = ref<DpdpTemplateItem | null>(null)
const copiedTemplateId = ref<string | null>(null)

const templateCategoryTabs: { id: string; label: string; count: number }[] = [
  { id: 'ALL', label: 'ALL TEMPLATES', count: 17 },
  { id: 'POLICIES', label: 'POLICIES', count: 5 },
  { id: 'AGREEMENTS', label: 'AGREEMENTS', count: 3 },
  { id: 'FORMS', label: 'FORMS', count: 4 },
  { id: 'ASSESSMENTS', label: 'ASSESSMENTS', count: 3 },
  { id: 'NOTICES', label: 'NOTICES', count: 2 },
]

function getCategoryColor(cat: TemplateCategory) {
  switch (cat) {
    case 'POLICIES':
      return { badge: 'bg-[#4a7ebb]/15 border-[#4a7ebb] text-[#4a7ebb]', border: 'border-[#4a7ebb]', text: 'text-[#4a7ebb]' }
    case 'AGREEMENTS':
      return { badge: 'bg-[#8b5cf6]/15 border-[#8b5cf6] text-[#8b5cf6]', border: 'border-[#8b5cf6]', text: 'text-[#8b5cf6]' }
    case 'FORMS':
      return { badge: 'bg-[#3d8b5e]/15 border-[#3d8b5e] text-[#3d8b5e]', border: 'border-[#3d8b5e]', text: 'text-[#3d8b5e]' }
    case 'ASSESSMENTS':
      return { badge: 'bg-[#c49a3c]/15 border-[#c49a3c] text-[#c49a3c]', border: 'border-[#c49a3c]', text: 'text-[#c49a3c]' }
    case 'NOTICES':
      return { badge: 'bg-[#c44a4a]/15 border-[#c44a4a] text-[#c44a4a]', border: 'border-[#c44a4a]', text: 'text-[#c44a4a]' }
    default:
      return { badge: 'bg-[#750d37]/15 border-[#750d37] text-[#750d37]', border: 'border-[#750d37]', text: 'text-[#750d37]' }
  }
}

const filteredTemplates = computed<DpdpTemplateItem[]>(() => {
  const cat = selectedTemplateCategory.value
  const query = searchTemplateQuery.value.trim().toLowerCase()
  return DPDPA_TEMPLATES.filter((t) => {
    const matchCat = cat === 'ALL' || t.category === cat
    if (!matchCat) return false
    if (!query) return true
    return (
      t.title.toLowerCase().includes(query) ||
      t.statutoryRef.toLowerCase().includes(query) ||
      t.purpose.toLowerCase().includes(query) ||
      t.mandatoryFor.toLowerCase().includes(query) ||
      t.targetSector.toLowerCase().includes(query) ||
      t.keyClauses.some((c) => c.title.toLowerCase().includes(query) || c.clauseText.toLowerCase().includes(query))
    )
  })
})

function toggleTemplateClauses(id: string) {
  expandedTemplateClauses.value[id] = !expandedTemplateClauses.value[id]
}

function copyTemplateText(template: DpdpTemplateItem) {
  navigator.clipboard.writeText(template.fullTemplateText).then(() => {
    copiedTemplateId.value = template.id
    showSuccess(`Template "${template.title}" copied to clipboard!`, 'TEMPLATE COPIED')
    setTimeout(() => {
      if (copiedTemplateId.value === template.id) {
        copiedTemplateId.value = null
      }
    }, 2500)
  })
}

function openTemplateViewer(template: DpdpTemplateItem) {
  activeModalTemplate.value = template
}

function closeTemplateViewer() {
  activeModalTemplate.value = null
}

function downloadTemplateDoc(template: DpdpTemplateItem) {
  const blob = new Blob([template.fullTemplateText], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${template.id}.md`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  showSuccess(`Downloaded ${template.id}.md`, 'DOWNLOAD STARTED')
}

// ── 5F. PERSONAL DATA EXAMPLES DIRECTORY STATE & METHODS ──
const personalDataSearchQuery = ref('')
const selectedPersonalDataCategory = ref<PersonalDataCategory | 'ALL'>('ALL')
const selectedPersonalDataStatus = ref<'ALL' | 'YES' | 'NO'>('ALL')
const activeModalPersonalData = ref<PersonalDataExample | null>(null)

interface PersonalDataCategoryTab {
  id: PersonalDataCategory | 'ALL'
  label: string
  icon: string
  count: number
}

const personalDataCategoryList = computed<PersonalDataCategoryTab[]>(() => {
  const cats: (PersonalDataCategory | 'ALL')[] = [
    'ALL',
    'DIRECT_ID',
    'GOVT_KYC',
    'BIOMETRIC',
    'HEALTH',
    'FINANCIAL',
    'DIGITAL',
    'BEHAVIORAL',
    'EMPLOYMENT',
    'CHILDREN',
    'EXCLUDED_DATA',
  ]
  return cats.map((catKey) => {
    if (catKey === 'ALL') {
      return {
        id: 'ALL',
        label: 'ALL CATEGORIES',
        icon: 'dataset',
        count: DPDPA_PERSONAL_DATA_EXAMPLES.length,
      }
    }
    const meta = DPDPA_CATEGORY_META[catKey]
    const count = DPDPA_PERSONAL_DATA_EXAMPLES.filter((item) => item.category === catKey).length
    return {
      id: catKey,
      label: meta.label,
      icon: meta.icon,
      count,
    }
  })
})

const filteredPersonalDataExamples = computed<PersonalDataExample[]>(() => {
  const query = personalDataSearchQuery.value.trim().toLowerCase()
  const cat = selectedPersonalDataCategory.value
  const status = selectedPersonalDataStatus.value

  return DPDPA_PERSONAL_DATA_EXAMPLES.filter((item) => {
    if (cat !== 'ALL' && item.category !== cat) return false
    if (status !== 'ALL' && item.isPersonalData !== status) return false
    if (!query) return true

    return (
      item.dataPoint.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query) ||
      item.statutoryRef.toLowerCase().includes(query) ||
      item.legalBasis.toLowerCase().includes(query) ||
      item.realWorldScenario.toLowerCase().includes(query) ||
      item.complianceRule.toLowerCase().includes(query) ||
      item.identifiabilityReason.toLowerCase().includes(query)
    )
  })
})

function copyPersonalDataNote(item: PersonalDataExample) {
  const note = `[DPDP Act 2023 - Data Point Legal Analysis]\nData Point: ${item.dataPoint}\nStatus: ${item.statusBadge} (${item.statutoryRef})\nRisk Level: ${item.riskLevel}\nIdentifiability: ${item.identifiabilityReason}\nReal-World Context: ${item.realWorldScenario}\nMandatory Rule: ${item.complianceRule}`
  navigator.clipboard.writeText(note).then(() => {
    showSuccess(`Compliance note for "${item.dataPoint}" copied!`, 'NOTE COPIED')
  })
}

function clearPersonalDataFilters() {
  personalDataSearchQuery.value = ''
  selectedPersonalDataCategory.value = 'ALL'
  selectedPersonalDataStatus.value = 'ALL'
}

function scrollToPersonalDataDirectory() {
  activeTab.value = 'MASTERCLASS'
  setTimeout(() => {
    const el = document.getElementById('personal-data-directory')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, 100)
}

function scrollToTab() {
  const navEl = document.querySelector('nav[aria-label="DPDPA Hub Modes"]')
  if (navEl) {
    navEl.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
  window.addEventListener('keydown', handleGlobalKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleGlobalKeydown)
})
</script>

<template>
  <div class="min-h-screen bg-[#0a0a0c] text-[#e8e8ea] font-sans selection:bg-[#750d37] selection:text-white flex flex-col overflow-x-hidden w-full max-w-full">
    <!-- Top Global Appbar -->
    <HeaderNav
      @open-sign-in="showSignInModal = true"
      @open-dpdp-portal="router.push('/dpdp-portal')"
    />

    <!-- Main Container with Header Offset -->
    <main class="flex-1 max-w-7xl mx-auto w-full px-3.5 sm:px-6 lg:px-8 pt-20 sm:pt-24 md:pt-28 pb-16 space-y-6 sm:space-y-8 md:space-y-10">
      
      <!-- HERO HEADER: THE DPDPA 2023 SOVEREIGN HUB -->
      <section class="industrial-card p-4.5 sm:p-6 md:p-10 border-[#750d37] bg-gradient-to-b from-[#161619] to-[#0a0a0c] relative overflow-hidden">
        <div class="absolute top-0 right-0 w-80 h-80 bg-[#750d37]/10 blur-[100px] pointer-events-none -z-0"></div>
        <div class="absolute bottom-0 left-1/3 w-64 h-64 bg-[#3d8b5e]/10 blur-[90px] pointer-events-none -z-0"></div>

        <div class="relative z-10 space-y-5">
          <!-- Sovereign Badge Line -->
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-1 bg-[#750d37]/20 border border-[#750d37] text-white font-mono text-[10px] md:text-xs font-bold tracking-widest uppercase">
              GAZETTE OF INDIA · NO. 25
            </span>
            <span class="px-2.5 py-1 bg-[#3d8b5e]/15 border border-[#3d8b5e] text-[#3d8b5e] font-mono text-[10px] md:text-xs font-bold tracking-widest uppercase">
              ACT NO. 22 OF 2023 · ASSENT 11 AUG 2023
            </span>
            <span class="px-2.5 py-1 bg-[#4a7ebb]/15 border border-[#4a7ebb] text-[#4a7ebb] font-mono text-[10px] md:text-xs font-bold tracking-widest uppercase">
              4 SECTORS · 9 CHAPTERS · 44 SECTIONS · 1 SCHEDULE
            </span>
          </div>

          <!-- Main Title -->
          <div class="space-y-2">
            <h1 class="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight leading-tight break-words">
              DIGITAL PERSONAL DATA PROTECTION ACT, 2023
            </h1>
            <p class="text-xs sm:text-sm md:text-base text-[#c8c8cc] max-w-4xl leading-relaxed">
              India’s comprehensive legal charter for digital privacy and processing governance. Explore how the Act works in practice across 
              <span class="text-white font-bold">Hospitals</span>, 
              <span class="text-white font-bold">Hotels</span>, 
              <span class="text-white font-bold">Enterprises</span>, and 
              <span class="text-white font-bold">E-Commerce Websites</span> — from customer consent and biometric CCTV security to mandatory data breach reporting, DPB digital inquiries, and statutory penalties.
            </p>
          </div>

          <!-- Fast-Track Visual Launchpad Portals -->
          <div class="pt-2 space-y-2">
            <div class="font-mono text-[11px] text-[#3d8b5e] font-bold uppercase tracking-wider flex items-center gap-1.5">
              <span class="material-symbols-outlined text-sm">explore</span>
              <span>// WHAT DO YOU NEED TO DO? CHOOSE YOUR PATH:</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <!-- Portal 1: Industry Playbooks -->
              <button
                @click="activeTab = 'MASTERCLASS'; scrollToTab()"
                class="industrial-card p-4 bg-[#111113] border-[#750d37] hover:bg-[#161619] transition-all text-left flex flex-col justify-between group cursor-pointer space-y-2 rounded-xs"
              >
                <div class="flex items-center justify-between">
                  <span class="material-symbols-outlined text-2xl text-[#750d37]">domain</span>
                  <span class="px-2 py-0.5 bg-[#750d37]/20 border border-[#750d37] text-white font-mono text-[9px] font-bold uppercase">4 SECTORS</span>
                </div>
                <div>
                  <div class="text-[10px] font-mono text-[#88888c] uppercase font-bold">STEP-BY-STEP GUIDES</div>
                  <div class="text-sm font-bold text-white group-hover:text-[#750d37] transition-colors">1. INDUSTRY PLAYBOOKS</div>
                  <div class="text-[11px] text-[#c8c8cc] mt-0.5">Hospital, Hotel, Enterprise & Website roadmaps.</div>
                </div>
              </button>

              <!-- Portal 2: 17 Compliance Templates -->
              <button
                @click="activeTab = 'TEMPLATES'; scrollToTab()"
                class="industrial-card p-4 bg-[#111113] border-[#3d8b5e] hover:bg-[#161619] transition-all text-left flex flex-col justify-between group cursor-pointer space-y-2 rounded-xs"
              >
                <div class="flex items-center justify-between">
                  <span class="material-symbols-outlined text-2xl text-[#3d8b5e]">description</span>
                  <span class="px-2 py-0.5 bg-[#3d8b5e]/20 border border-[#3d8b5e] text-[#3d8b5e] font-mono text-[9px] font-bold uppercase">17 DOCUMENTS</span>
                </div>
                <div>
                  <div class="text-[10px] font-mono text-[#88888c] uppercase font-bold">READY TO COPY & FILL</div>
                  <div class="text-sm font-bold text-white group-hover:text-[#3d8b5e] transition-colors">2. COMPLIANCE TEMPLATES</div>
                  <div class="text-[11px] text-[#c8c8cc] mt-0.5">Policies, DPA contracts, rights forms & notices.</div>
                </div>
              </button>

              <!-- Portal 3: 72H Breach Protocol -->
              <button
                @click="activeTab = 'INCIDENTS'; scrollToTab()"
                class="industrial-card p-4 bg-[#111113] border-[#c44a4a] hover:bg-[#161619] transition-all text-left flex flex-col justify-between group cursor-pointer space-y-2 rounded-xs"
              >
                <div class="flex items-center justify-between">
                  <span class="material-symbols-outlined text-2xl text-[#c44a4a]">timer</span>
                  <span class="px-2 py-0.5 bg-[#c44a4a]/20 border border-[#c44a4a] text-[#c44a4a] font-mono text-[9px] font-bold uppercase">72H SCENARIO</span>
                </div>
                <div>
                  <div class="text-[10px] font-mono text-[#88888c] uppercase font-bold">EMERGENCY PROTOCOL</div>
                  <div class="text-sm font-bold text-white group-hover:text-[#c44a4a] transition-colors">3. 72H BREACH ACTION</div>
                  <div class="text-[11px] text-[#c8c8cc] mt-0.5">Dual breach notice timeline & containment steps.</div>
                </div>
              </button>

              <!-- Portal 4: Penalties & Statute -->
              <button
                @click="activeTab = 'PENALTIES'; scrollToTab()"
                class="industrial-card p-4 bg-[#111113] border-[#4a7ebb] hover:bg-[#161619] transition-all text-left flex flex-col justify-between group cursor-pointer space-y-2 rounded-xs"
              >
                <div class="flex items-center justify-between">
                  <span class="material-symbols-outlined text-2xl text-[#4a7ebb]">gavel</span>
                  <span class="px-2 py-0.5 bg-[#4a7ebb]/20 border border-[#4a7ebb] text-[#4a7ebb] font-mono text-[9px] font-bold uppercase">MAX ₹250 CR</span>
                </div>
                <div>
                  <div class="text-[10px] font-mono text-[#88888c] uppercase font-bold">LEGAL SCHEDULE</div>
                  <div class="text-sm font-bold text-white group-hover:text-[#4a7ebb] transition-colors">4. PENALTIES & THE LAW</div>
                  <div class="text-[11px] text-[#c8c8cc] mt-0.5">Statutory penalties, 44 sections & 23 rules.</div>
                </div>
              </button>
            </div>

            <!-- Grievance Portal Link & Personal Data Directory Launcher -->
            <div class="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
              <button
                @click="router.push('/dpdp-portal')"
                class="text-[#3d8b5e] hover:text-[#56ab79] flex items-center gap-1.5 cursor-pointer transition-colors text-left"
              >
                <span class="material-symbols-outlined text-sm shrink-0">support_agent</span>
                <span class="leading-relaxed">LOOKING TO EXERCISE RIGHTS? OPEN DATA PRINCIPAL GRIEVANCE PORTAL →</span>
              </button>

              <button
                @click="scrollToPersonalDataDirectory()"
                class="text-[#4a7ebb] hover:text-[#70a1dd] flex items-center gap-1.5 cursor-pointer transition-colors text-left"
              >
                <span class="material-symbols-outlined text-sm shrink-0">manage_search</span>
                <span class="leading-relaxed">CHECK WHAT DATA QUALIFIES: 50+ REAL EXAMPLES DIRECTORY →</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- NAVIGATION TABS: SLEEK EXECUTIVE SEGMENTED DOCK -->
      <nav class="p-1 sm:p-1.5 bg-[#0a0a0c] border border-[#1e1e24] rounded-lg shadow-inner overflow-hidden" aria-label="DPDPA Hub Modes">
        <div class="flex overflow-x-auto no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-1.5">
          <button
            @click="activeTab = 'MASTERCLASS'"
            class="group shrink-0 min-w-[170px] sm:min-w-0 flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-md font-sans text-xs transition-all duration-150 cursor-pointer border text-left"
            :class="activeTab === 'MASTERCLASS' ? 'bg-[#750d37] text-white border-[#8e1445] shadow-sm font-bold' : 'bg-[#111114] text-[#9ca3af] hover:text-white hover:bg-[#16161a] border-[#1e1e24] font-medium'"
          >
            <span class="material-symbols-outlined text-base shrink-0 transition-transform group-hover:scale-105" :class="activeTab === 'MASTERCLASS' ? 'text-white' : 'text-[#88888c]'">domain</span>
            <span class="truncate font-mono text-[11px] font-bold tracking-tight">1. INTERACTIVE MASTERCLASS</span>
          </button>

          <button
            @click="activeTab = 'INCIDENTS'"
            class="group shrink-0 min-w-[170px] sm:min-w-0 flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-md font-sans text-xs transition-all duration-150 cursor-pointer border text-left"
            :class="activeTab === 'INCIDENTS' ? 'bg-[#750d37] text-white border-[#8e1445] shadow-sm font-bold' : 'bg-[#111114] text-[#9ca3af] hover:text-white hover:bg-[#16161a] border-[#1e1e24] font-medium'"
          >
            <span class="material-symbols-outlined text-base shrink-0 transition-transform group-hover:scale-105" :class="activeTab === 'INCIDENTS' ? 'text-white' : 'text-[#88888c]'">notification_important</span>
            <span class="truncate font-mono text-[11px] font-bold tracking-tight">2. INCIDENT & ENFORCEMENT</span>
          </button>

          <button
            @click="activeTab = 'PENALTIES'"
            class="group shrink-0 min-w-[170px] sm:min-w-0 flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-md font-sans text-xs transition-all duration-150 cursor-pointer border text-left"
            :class="activeTab === 'PENALTIES' ? 'bg-[#750d37] text-white border-[#8e1445] shadow-sm font-bold' : 'bg-[#111114] text-[#9ca3af] hover:text-white hover:bg-[#16161a] border-[#1e1e24] font-medium'"
          >
            <span class="material-symbols-outlined text-base shrink-0 transition-transform group-hover:scale-105" :class="activeTab === 'PENALTIES' ? 'text-white' : 'text-[#88888c]'">gavel</span>
            <span class="truncate font-mono text-[11px] font-bold tracking-tight">3. PENALTIES & THE SCHEDULE</span>
          </button>

          <button
            @click="activeTab = 'STATUTE'"
            class="group shrink-0 min-w-[170px] sm:min-w-0 flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-md font-sans text-xs transition-all duration-150 cursor-pointer border text-left"
            :class="activeTab === 'STATUTE' ? 'bg-[#750d37] text-white border-[#8e1445] shadow-sm font-bold' : 'bg-[#111114] text-[#9ca3af] hover:text-white hover:bg-[#16161a] border-[#1e1e24] font-medium'"
          >
            <span class="material-symbols-outlined text-base shrink-0 transition-transform group-hover:scale-105" :class="activeTab === 'STATUTE' ? 'text-white' : 'text-[#88888c]'">library_books</span>
            <span class="truncate font-mono text-[11px] font-bold tracking-tight">4. ALL 44 SECTIONS (STATUTE)</span>
          </button>

          <button
            @click="activeTab = 'TEMPLATES'"
            class="group shrink-0 min-w-[170px] sm:min-w-0 flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-md font-sans text-xs transition-all duration-150 cursor-pointer border text-left"
            :class="activeTab === 'TEMPLATES' ? 'bg-[#750d37] text-white border-[#8e1445] shadow-sm font-bold' : 'bg-[#111114] text-[#9ca3af] hover:text-white hover:bg-[#16161a] border-[#1e1e24] font-medium'"
          >
            <span class="material-symbols-outlined text-base shrink-0 transition-transform group-hover:scale-105" :class="activeTab === 'TEMPLATES' ? 'text-white' : 'text-[#88888c]'">description</span>
            <span class="truncate font-mono text-[11px] font-bold tracking-tight">5. COMPLIANCE TEMPLATES (17)</span>
          </button>
        </div>
      </nav>

      <!-- ═══════════════════════════════════════════════════════════════ -->
      <!-- GLOBAL SECTOR SWITCHER (SHOWN ON MASTERCLASS & INCIDENTS)      -->
      <!-- ═══════════════════════════════════════════════════════════════ -->
      <section v-if="activeTab === 'MASTERCLASS' || activeTab === 'INCIDENTS'" class="industrial-card p-3.5 sm:p-5 md:p-6 bg-[#111113] border-[#750d37] space-y-3.5 sm:space-y-4">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-2 border-b border-[#1e1e20]">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#3d8b5e]">domain</span>
            <span class="font-mono text-xs text-[#3d8b5e] font-bold uppercase tracking-wider">// SELECT REAL-WORLD SECTOR LENS:</span>
          </div>
          <span class="font-mono text-[10px] text-[#88888c] uppercase">
            CLICK TO SWITCH ENTITIES, WORKFLOWS & INCIDENT SCENARIOS
          </span>
        </div>

        <!-- 4 Sector Buttons -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 font-mono text-xs">
          <button
            v-for="sec in SECTORS"
            :key="sec.id"
            @click="selectedSector = sec.id"
            class="p-2.5 sm:p-3.5 border text-left cursor-pointer transition-all flex flex-col justify-between gap-2 hover:translate-y-[-1px] rounded-xs"
            :class="selectedSector === sec.id ? 'bg-[#750d37] text-white font-bold shadow-xl border-l-4' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#a0a0a4] hover:text-white hover:border-[#750d37]'"
            :style="selectedSector === sec.id ? { borderColor: sec.accentColor } : {}"
          >
            <div class="flex items-center justify-between">
              <span class="material-symbols-outlined text-lg sm:text-xl">{{ sec.icon }}</span>
              <span v-if="selectedSector === sec.id" class="material-symbols-outlined text-xs">check_circle</span>
            </div>
            <div>
              <p class="font-bold text-xs uppercase leading-tight text-white">{{ sec.label }}</p>
              <p class="text-[9px] sm:text-[10px] opacity-80 mt-1 leading-snug line-clamp-2">{{ sec.subLabel }}</p>
            </div>
          </button>
        </div>

        <!-- Sector Active Banner -->
        <div class="p-3 bg-[#0a0a0c] border border-[#27272a] flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="w-2.5 h-2.5 rounded-full animate-pulse shrink-0" :style="{ backgroundColor: currentSectorMeta.accentColor }"></span>
            <span class="font-bold text-white uppercase">{{ currentSectorMeta.fiduciaryName }} (Data Fiduciary)</span>
            <span class="text-[#88888c]">· Principal: <strong class="text-[#e8e8ea]">{{ currentSectorMeta.principalName }}</strong></span>
          </div>
          <p class="text-[11px] text-[#a0a0a4] italic md:text-right">{{ currentSectorMeta.tagline }}</p>
        </div>
      </section>

      <!-- ═══════════════════════════════════════════════════════════════ -->
      <!-- TAB 1: INTERACTIVE SECTOR MASTERCLASS                          -->
      <!-- ═══════════════════════════════════════════════════════════════ -->
      <div v-if="activeTab === 'MASTERCLASS'" class="space-y-6 sm:space-y-8 md:space-y-10">
        
        <!-- SECTION 1A: THE SECTOR ECOSYSTEM & ROLE ARCHITECTURE -->
        <div class="industrial-card p-4 sm:p-6 md:p-8 bg-[#111113] border-[#1e1e20] space-y-5 sm:space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#1e1e20]">
            <div>
              <div class="font-mono text-xs text-[#3d8b5e] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">hub</span>
                <span>// STEP 01: STATUTORY ROLES & ACTORS IN {{ currentSectorMeta.id }}</span>
              </div>
              <h2 class="text-xl md:text-2xl font-black uppercase text-white mt-1">
                WHO IS WHO IN {{ currentSectorMeta.fiduciaryName.toUpperCase() }}?
              </h2>
            </div>
            <span class="text-[10px] font-mono px-2 py-1 bg-[#3d8b5e]/15 border border-[#3d8b5e] text-[#3d8b5e] font-bold uppercase">
              INTERACTIVE ROLE MATRIX
            </span>
          </div>

          <!-- Entity Grid Buttons -->
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 font-mono text-xs">
            <button
              v-for="entity in currentEntities"
              :key="entity.id"
              @click="selectedEntityId = entity.id"
              class="p-2.5 sm:p-3 border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 min-h-[78px] sm:min-h-[82px] hover:border-[#750d37] rounded-xs"
              :class="selectedEntityId === entity.id ? 'bg-[#750d37] border-[#750d37] text-white shadow-lg ring-1 ring-white/20' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#a0a0a4] hover:text-white'"
            >
              <div class="flex items-center justify-between">
                <span class="material-symbols-outlined text-base sm:text-lg">{{ entity.icon }}</span>
                <span v-if="selectedEntityId === entity.id" class="material-symbols-outlined text-xs">check_circle</span>
              </div>
              <div>
                <p class="font-bold text-[10px] sm:text-[11px] leading-snug text-white line-clamp-2">{{ entity.sectorPersona }}</p>
                <p class="text-[9px] opacity-80 mt-0.5 truncate">{{ entity.statutoryRole.split('(')[0] }}</p>
              </div>
            </button>
          </div>

          <!-- Entity Detailed Card -->
          <div class="industrial-card p-4 sm:p-5 md:p-6 bg-[#0a0a0c] border-[#27272a] space-y-4">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-[#1e1e20]">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded bg-[#750d37]/20 border border-[#750d37] flex items-center justify-center text-white shrink-0">
                  <span class="material-symbols-outlined text-xl">{{ currentEntity.icon }}</span>
                </div>
                <div>
                  <h3 class="text-base md:text-lg font-black text-white uppercase">{{ currentEntity.sectorPersona }}</h3>
                  <p class="text-xs font-mono text-[#3d8b5e] font-bold">{{ currentEntity.statutoryRole }}</p>
                </div>
              </div>
              <span class="text-xs font-mono text-[#88888c] bg-[#161619] px-3 py-1 border border-[#27272a] self-start md:self-auto">
                LEGAL STATUS: RECOGNIZED UNDER ACT NO. 22 OF 2023
              </span>
            </div>

            <!-- Statutory Definition -->
            <div class="p-3 bg-[#161619] border-l-4 border-[#750d37] text-xs text-[#e8e8ea] leading-relaxed">
              <strong class="text-white font-mono uppercase tracking-wider block text-[10px] mb-1">Statutory Definition:</strong>
              {{ currentEntity.statutoryDefinition }}
            </div>

            <!-- Rights & Duties Split with Distinct Card Badges -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 pt-2">
              <div class="p-4 bg-[#0e1611] border border-[#3d8b5e]/40 rounded-xs space-y-3">
                <h4 class="font-mono text-xs text-[#3d8b5e] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-sm">verified</span>
                  <span>ENFORCEABLE LEGAL RIGHTS</span>
                </h4>
                <ul class="space-y-2 text-xs text-[#d8e2dc]">
                  <li v-for="(right, idx) in currentEntity.sectorRights" :key="idx" class="flex items-start gap-2">
                    <span class="text-[#3d8b5e] font-bold shrink-0">✓</span>
                    <span class="leading-relaxed">{{ right }}</span>
                  </li>
                </ul>
              </div>

              <div class="p-4 bg-[#180e12] border border-[#c44a4a]/40 rounded-xs space-y-3">
                <h4 class="font-mono text-xs text-[#c44a4a] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-sm">assignment_late</span>
                  <span>MANDATORY STATUTORY DUTIES</span>
                </h4>
                <ul class="space-y-2 text-xs text-[#e5d4d6]">
                  <li v-for="(duty, idx) in currentEntity.sectorDuties" :key="idx" class="flex items-start gap-2">
                    <span class="text-[#c44a4a] font-bold shrink-0">!</span>
                    <span class="leading-relaxed">{{ duty }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- SECTION 1B: DATA SCOPE SANDBOX (WHAT IS COVERED VS EXCLUDED) -->
        <div class="industrial-card p-4 sm:p-6 md:p-8 bg-[#111113] border-[#1e1e20] space-y-5 sm:space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#1e1e20]">
            <div>
              <div class="font-mono text-xs text-[#4a7ebb] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">filter_alt</span>
                <span>// STEP 02: WHAT DATA COMES UNDER DPDPA IN {{ currentSectorMeta.id }}?</span>
              </div>
              <h2 class="text-xl md:text-2xl font-black uppercase text-white mt-1">
                {{ currentSectorMeta.id }} DATA SCOPE & EXEMPTIONS SANDBOX
              </h2>
            </div>

            <!-- Filter Buttons -->
            <div class="flex flex-wrap items-center gap-1 bg-[#0a0a0c] p-1 border border-[#1e1e20] font-mono text-[10px] no-scrollbar">
              <button
                v-for="flt in (['ALL', 'COVERED', 'EXEMPTED', 'EXCLUDED'] as const)"
                :key="flt"
                @click="selectedScopeFilter = flt"
                class="px-2.5 py-1 uppercase font-bold cursor-pointer transition-colors whitespace-nowrap"
                :class="selectedScopeFilter === flt ? 'bg-[#750d37] text-white' : 'text-[#88888c] hover:text-white'"
              >
                {{ flt }}
              </button>
            </div>
          </div>

          <!-- Visual Traffic Light Legend -->
          <div class="flex flex-wrap items-center gap-2.5 sm:gap-3 p-3 bg-[#0a0a0c] border border-[#1e1e20] text-[10px] sm:text-[11px] font-mono rounded-xs">
            <span class="text-[#88888c] uppercase font-bold flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">traffic</span>
              <span>VISUAL GUIDE:</span>
            </span>
            <span class="flex items-center gap-1.5 text-[#3d8b5e]">
              <span class="w-2.5 h-2.5 rounded-full bg-[#3d8b5e] inline-block shrink-0"></span>
              <strong>COVERED:</strong> Personal data requiring notice & consent (§6)
            </span>
            <span class="flex items-center gap-1.5 text-[#4a7ebb]">
              <span class="w-2.5 h-2.5 rounded-full bg-[#4a7ebb] inline-block shrink-0"></span>
              <strong>EXEMPTED:</strong> Legitimate use (emergency trauma / payroll §7)
            </span>
            <span class="flex items-center gap-1.5 text-[#c44a4a]">
              <span class="w-2.5 h-2.5 rounded-full bg-[#c44a4a] inline-block shrink-0"></span>
              <strong>EXCLUDED:</strong> Outside DPDP Act (offline non-digitized §3)
            </span>
          </div>

          <!-- Scope Cards Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            <div
              v-for="item in filteredScopeItems"
              :key="item.id"
              @click="selectedScopeItem = item"
              class="industrial-card p-4 border transition-all cursor-pointer flex flex-col justify-between gap-3 hover:translate-y-[-2px] hover:border-[#750d37]"
              :class="selectedScopeItem.id === item.id ? 'border-[#3d8b5e] bg-[#161619] shadow-md ring-1 ring-[#3d8b5e]' : 'border-[#1e1e20] bg-[#0a0a0c]'"
            >
              <div class="space-y-2">
                <div class="flex items-center justify-between font-mono text-[10px]">
                  <span
                    class="px-2 py-0.5 font-bold uppercase rounded-xs"
                    :class="{
                      'bg-[#3d8b5e]/20 text-[#3d8b5e] border border-[#3d8b5e]/40': item.category === 'COVERED',
                      'bg-[#4a7ebb]/20 text-[#4a7ebb] border border-[#4a7ebb]/40': item.category === 'EXEMPTED',
                      'bg-[#c44a4a]/20 text-[#c44a4a] border border-[#c44a4a]/40': item.category === 'EXCLUDED',
                    }"
                  >
                    {{ item.category }}
                  </span>
                  <span class="text-[#88888c]">{{ item.sectionRef }}</span>
                </div>
                <h4 class="font-bold text-white text-sm leading-snug">{{ item.name }}</h4>
                <p class="text-xs text-[#a0a0a4] leading-relaxed line-clamp-3">{{ item.scenario }}</p>
              </div>

              <div class="pt-2 border-t border-[#1e1e20] flex items-center justify-between text-[11px] font-mono text-[#3d8b5e]">
                <span>VIEW REASONING</span>
                <span class="material-symbols-outlined text-xs">arrow_forward</span>
              </div>
            </div>
          </div>

          <!-- Selected Scope Item Explanation Box -->
          <div class="industrial-card p-4 sm:p-5 bg-[#0a0a0c] border-[#3d8b5e] space-y-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-[#3d8b5e]">rule</span>
                <span class="font-bold text-white uppercase text-sm md:text-base">{{ selectedScopeItem.name }}</span>
              </div>
              <span class="font-mono text-xs px-2 py-0.5 bg-[#3d8b5e]/20 text-[#3d8b5e] border border-[#3d8b5e] font-bold">
                STATUTE CITATION: {{ selectedScopeItem.sectionRef }}
              </span>
            </div>

            <div class="grid md:grid-cols-2 gap-4 text-xs pt-1">
              <div class="p-3 bg-[#111113] border border-[#1e1e20] space-y-1">
                <span class="text-[10px] font-mono text-[#88888c] uppercase tracking-wider block">{{ currentSectorMeta.label }} Context:</span>
                <p class="text-[#e8e8ea] leading-relaxed">{{ selectedScopeItem.scenario }}</p>
              </div>
              <div class="p-3 bg-[#111113] border border-[#1e1e20] space-y-1">
                <span class="text-[10px] font-mono text-[#3d8b5e] uppercase tracking-wider block">Legal Analysis & Rule:</span>
                <p class="text-[#c8c8cc] leading-relaxed">{{ selectedScopeItem.explanation }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- SECTION 1B-2: EXHAUSTIVE PERSONAL DATA DIRECTORY & STATUTORY CHECKER (50+ EXAMPLES) -->
        <div id="personal-data-directory" class="industrial-card p-4 sm:p-6 md:p-8 bg-[#111113] border-[#4a7ebb] space-y-5 sm:space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#1e1e20]">
            <div>
              <div class="font-mono text-xs text-[#4a7ebb] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">manage_search</span>
                <span>// ALL-INDIA STATUTORY DIRECTORY · SECTION 2(t) & SECTION 3</span>
              </div>
              <h2 class="text-xl md:text-2xl font-black uppercase text-white mt-1">
                WHAT QUALIFIES AS PERSONAL DATA UNDER THE DPDP ACT?
              </h2>
              <p class="text-xs text-[#a0a0a4] mt-1 max-w-3xl leading-relaxed">
                Exhaustive real-world dictionary of 50+ digital data points across 10 statutory categories with direct legal citations, identifiability criteria, and mandatory fiduciary compliance rules.
              </p>
            </div>

            <div class="flex items-center gap-2">
              <span class="text-[10px] font-mono px-2 py-1 bg-[#4a7ebb]/15 border border-[#4a7ebb] text-[#4a7ebb] font-bold uppercase whitespace-nowrap">
                50+ EXAMPLES CATALOG
              </span>
            </div>
          </div>

          <!-- Statutory Three-Tier Traffic Light Legend -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3 p-3 sm:p-3.5 bg-[#0a0a0c] border border-[#1e1e20] text-xs font-mono rounded-xs">
            <div class="flex items-start gap-2 text-[#3d8b5e]">
              <span class="w-2.5 h-2.5 rounded-full bg-[#3d8b5e] inline-block shrink-0 mt-0.5"></span>
              <div>
                <strong class="text-white block text-[11px]">YES: PERSONAL DATA (§2(t))</strong>
                <span class="text-[#88888c] text-[10px] leading-snug">Identifies an individual directly or in relation. Notice & Consent mandatory.</span>
              </div>
            </div>
            <div class="flex items-start gap-2 text-[#c084fc]">
              <span class="w-2.5 h-2.5 rounded-full bg-[#8b5cf6] inline-block shrink-0 mt-0.5"></span>
              <div>
                <strong class="text-white block text-[11px]">SPECIAL CHILD REGIME (§9)</strong>
                <span class="text-[#88888c] text-[10px] leading-snug">Minors &lt;18: Verifiable parental consent + total ban on tracking and targeted ads.</span>
              </div>
            </div>
            <div class="flex items-start gap-2 text-[#a1a1aa]">
              <span class="w-2.5 h-2.5 rounded-full bg-[#71717a] inline-block shrink-0 mt-0.5"></span>
              <div>
                <strong class="text-white block text-[11px]">EXCLUDED / ANONYMOUS (§3(c))</strong>
                <span class="text-[#88888c] text-[10px] leading-snug">Irreversible anonymization, corporate entities (CIN), or personal/domestic use.</span>
              </div>
            </div>
          </div>

          <!-- Search & Filter Controls -->
          <div class="space-y-3">
            <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <!-- Search Input Bar -->
              <div class="relative flex-1">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#88888c] text-lg">search</span>
                <input
                  v-model="personalDataSearchQuery"
                  type="text"
                  placeholder="Search 50+ data points (e.g. Aadhaar, CCTV, IP Address, Biometrics, Child Marks, Salary, Cookies)..."
                  class="w-full bg-[#0a0a0c] border border-[#27272a] focus:border-[#4a7ebb] pl-10 pr-9 py-2 text-xs text-white placeholder-[#66666a] font-mono outline-hidden transition-colors rounded-xs"
                />
                <button
                  v-if="personalDataSearchQuery"
                  @click="personalDataSearchQuery = ''"
                  class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#88888c] hover:text-white text-xs cursor-pointer"
                  title="Clear search"
                >
                  ✕
                </button>
              </div>

              <!-- Status Filter Dropdown / Buttons -->
              <div class="flex items-center gap-1.5 font-mono text-[11px] self-start md:self-auto shrink-0 overflow-x-auto no-scrollbar">
                <span class="text-[#88888c] uppercase font-bold text-[10px] mr-1 hidden sm:inline">STATUS:</span>
                <button
                  v-for="st in (['ALL', 'YES', 'NO'] as const)"
                  :key="st"
                  @click="selectedPersonalDataStatus = st"
                  class="px-2.5 py-1.5 uppercase font-bold transition-all cursor-pointer rounded-xs border text-[10px] shrink-0"
                  :class="selectedPersonalDataStatus === st ? 'bg-[#4a7ebb] text-white border-[#4a7ebb]' : 'bg-[#0a0a0c] text-[#88888c] border-[#1e1e20] hover:text-white'"
                >
                  {{ st === 'ALL' ? 'ALL STATUS' : st === 'YES' ? 'YES: COVERED' : 'EXCLUDED' }}
                </button>
              </div>
            </div>

            <!-- Category Pills Bar -->
            <div class="flex items-center gap-1.5 overflow-x-auto pb-1.5 no-scrollbar font-mono text-[10px] w-full">
              <button
                v-for="cat in personalDataCategoryList"
                :key="cat.id"
                @click="selectedPersonalDataCategory = cat.id"
                class="px-3 py-1.5 uppercase font-bold whitespace-nowrap transition-all cursor-pointer rounded-xs border flex items-center gap-1.5 shrink-0"
                :class="selectedPersonalDataCategory === cat.id ? 'bg-[#750d37] text-white border-[#750d37] shadow-sm' : 'bg-[#0a0a0c] text-[#88888c] border-[#1e1e20] hover:text-white hover:border-[#27272a]'"
              >
                <span class="material-symbols-outlined text-xs">{{ cat.icon }}</span>
                <span>{{ cat.label }}</span>
                <span class="px-1 py-0.2 rounded-xs text-[9px]" :class="selectedPersonalDataCategory === cat.id ? 'bg-white/20 text-white' : 'bg-[#1e1e20] text-[#71717a]'">
                  {{ cat.count }}
                </span>
              </button>
            </div>
          </div>

          <!-- Results Summary Bar -->
          <div class="flex items-center justify-between text-[11px] font-mono text-[#88888c] pt-1 border-t border-[#1e1e20]">
            <div>
              <span>SHOWING </span>
              <strong class="text-white">{{ filteredPersonalDataExamples.length }}</strong>
              <span> OF </span>
              <strong class="text-white">{{ DPDPA_PERSONAL_DATA_EXAMPLES.length }}</strong>
              <span> STATUTORY DATA POINTS</span>
            </div>
            <button
              v-if="personalDataSearchQuery || selectedPersonalDataCategory !== 'ALL' || selectedPersonalDataStatus !== 'ALL'"
              @click="clearPersonalDataFilters"
              class="text-[#4a7ebb] hover:text-[#70a1dd] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span class="material-symbols-outlined text-xs">restart_alt</span>
              <span>RESET ALL FILTERS</span>
            </button>
          </div>

          <!-- Data Points Cards Grid -->
          <div v-if="filteredPersonalDataExamples.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
            <div
              v-for="item in filteredPersonalDataExamples"
              :key="item.id"
              class="industrial-card p-3.5 sm:p-4.5 bg-[#0a0a0c] border border-[#1e1e24] flex flex-col justify-between gap-3.5 hover:border-[#4a7ebb] hover:translate-y-[-1px] transition-all rounded-xs group"
            >
              <div class="space-y-2.5">
                <!-- Card Header -->
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-1.5 font-mono text-[10px] text-[#88888c] truncate">
                    <span class="material-symbols-outlined text-sm text-[#4a7ebb] shrink-0">{{ item.categoryIcon }}</span>
                    <span class="truncate font-bold uppercase">{{ item.categoryLabel }}</span>
                  </div>
                  <span
                    class="px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider rounded-xs shrink-0"
                    :class="{
                      'bg-[#3d8b5e]/20 text-[#3d8b5e] border border-[#3d8b5e]/40': item.isPersonalData === 'YES' && item.category !== 'CHILDREN',
                      'bg-[#8b5cf6]/20 text-[#c084fc] border border-[#8b5cf6]/40': item.category === 'CHILDREN',
                      'bg-[#71717a]/20 text-[#a1a1aa] border border-[#71717a]/40': item.isPersonalData === 'NO',
                    }"
                  >
                    {{ item.statusBadge }}
                  </span>
                </div>

                <!-- Data Point Title -->
                <div>
                  <h4 class="font-bold text-white text-sm leading-snug group-hover:text-[#4a7ebb] transition-colors">
                    {{ item.dataPoint }}
                  </h4>
                  <div class="flex items-center gap-2 mt-1 font-mono text-[10px]">
                    <span class="text-[#4a7ebb] font-bold">{{ item.statutoryRef }}</span>
                    <span class="text-[#88888c]">·</span>
                    <span
                      class="font-bold uppercase"
                      :class="{
                        'text-[#c44a4a]': item.riskLevel === 'CRITICAL',
                        'text-[#c49a3c]': item.riskLevel === 'HIGH',
                        'text-[#4a7ebb]': item.riskLevel === 'MEDIUM',
                        'text-[#88888c]': item.riskLevel === 'EXEMPT',
                      }"
                    >
                      {{ item.riskLevel }} RISK
                    </span>
                  </div>
                </div>

                <!-- Real-World Scenario Inset -->
                <div class="p-2.5 bg-[#121215] border border-[#1e1e24] text-xs text-[#c8c8cc] rounded-xs space-y-1">
                  <span class="font-mono text-[9px] uppercase text-[#88888c] font-bold block">REAL-WORLD CONTEXT:</span>
                  <p class="leading-relaxed line-clamp-2 text-[#d4d4d8]">{{ item.realWorldScenario }}</p>
                </div>

                <!-- Compliance Rule Inset -->
                <div class="p-2.5 bg-[#180e12] border border-[#750d37]/40 text-xs rounded-xs space-y-1">
                  <span class="font-mono text-[9px] uppercase text-[#750d37] font-bold block">STATUTORY MANDATE:</span>
                  <p class="leading-relaxed line-clamp-2 text-[#fca5a5]">{{ item.complianceRule }}</p>
                </div>
              </div>

              <!-- Card Action Buttons -->
              <div class="pt-2 border-t border-[#1e1e24] flex items-center justify-between gap-2 text-xs">
                <button
                  @click="activeModalPersonalData = item"
                  class="text-[#4a7ebb] hover:text-[#70a1dd] font-mono text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>FULL ANALYSIS</span>
                  <span class="material-symbols-outlined text-xs">arrow_forward</span>
                </button>

                <button
                  @click="copyPersonalDataNote(item)"
                  class="text-[#88888c] hover:text-white p-1 hover:bg-[#161619] rounded-xs cursor-pointer transition-colors"
                  title="Copy Legal Citation Note"
                >
                  <span class="material-symbols-outlined text-sm">content_copy</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-else class="p-8 text-center bg-[#0a0a0c] border border-[#1e1e20] rounded-xs space-y-2">
            <span class="material-symbols-outlined text-3xl text-[#88888c]">search_off</span>
            <p class="text-white font-mono text-xs font-bold uppercase">NO MATCHING DATA POINTS FOUND</p>
            <p class="text-[#88888c] text-xs">Try searching for keywords like "Aadhaar", "CCTV", "Salary", or "Phone".</p>
            <button
              @click="clearPersonalDataFilters"
              class="mt-2 px-3 py-1 bg-[#161619] border border-[#27272a] text-[#4a7ebb] font-mono text-xs cursor-pointer hover:bg-[#202024]"
            >
              CLEAR SEARCH FILTERS
            </button>
          </div>
        </div>

        <!-- SECTION 1C: USER JOURNEY (STEPPER) -->
        <div class="industrial-card p-4 sm:p-6 md:p-8 bg-[#111113] border-[#1e1e20] space-y-5 sm:space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#1e1e20]">
            <div>
              <div class="font-mono text-xs text-[#750d37] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">timeline</span>
                <span>// STEP 03: THE COMPLETE {{ currentSectorMeta.id }} DATA LIFECYCLE</span>
              </div>
              <h2 class="text-xl md:text-2xl font-black uppercase text-white mt-1">
                FIVE-STAGE DATA LIFECYCLE FOR {{ currentSectorMeta.principalName.toUpperCase() }}
              </h2>
            </div>
            
            <!-- Step Navigation Controls -->
            <div class="flex items-center gap-2">
              <button
                @click="prevJourneyStep"
                class="p-2 border border-[#1e1e20] bg-[#0a0a0c] text-white hover:border-[#750d37] cursor-pointer"
                aria-label="Previous Journey Step"
              >
                <span class="material-symbols-outlined text-sm">arrow_back</span>
              </button>
              <span class="font-mono text-xs text-[#88888c]">
                STEP {{ currentJourneyStep.step }} OF {{ currentJourneySteps.length }}
              </span>
              <button
                @click="nextJourneyStep"
                class="p-2 border border-[#1e1e20] bg-[#0a0a0c] text-white hover:border-[#750d37] cursor-pointer"
                aria-label="Next Journey Step"
              >
                <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>

          <!-- Step Progress Tabs -->
          <div class="flex overflow-x-auto no-scrollbar sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-2 font-mono text-xs pb-1 sm:pb-0">
            <button
              v-for="(step, idx) in currentJourneySteps"
              :key="step.step"
              @click="activeJourneyIndex = idx"
              class="p-2.5 sm:p-3 border text-left cursor-pointer transition-all flex flex-col justify-between gap-1.5 min-h-[66px] rounded-xs shrink-0 min-w-[140px] sm:min-w-0 sm:shrink"
              :class="activeJourneyIndex === idx ? 'bg-[#750d37] border-[#750d37] text-white font-bold shadow-lg ring-1 ring-white/20' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#a0a0a4] hover:text-white hover:border-[#750d37]'"
            >
              <div class="flex items-center justify-between">
                <span class="w-5 h-5 rounded-xs flex items-center justify-center text-[10px] font-bold shrink-0" :class="activeJourneyIndex === idx ? 'bg-white text-black' : 'bg-[#1e1e20] text-white border border-[#27272a]'">
                  0{{ step.step }}
                </span>
                <span class="text-[9px] opacity-75 uppercase truncate">{{ step.phaseName }}</span>
              </div>
              <span class="truncate font-bold text-xs text-white">{{ step.title }}</span>
            </button>
          </div>

          <!-- Active Journey Step Display -->
          <div class="industrial-card p-4 sm:p-6 bg-[#0a0a0c] border-[#750d37] space-y-4 sm:space-y-5">
            <div class="flex items-center justify-between flex-wrap gap-3 pb-3 border-b border-[#1e1e20]">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xs bg-[#750d37]/20 border border-[#750d37] flex items-center justify-center text-white shrink-0">
                  <span class="material-symbols-outlined text-xl">{{ currentJourneyStep.icon }}</span>
                </div>
                <div>
                  <h3 class="text-base sm:text-lg font-black text-white uppercase">{{ currentJourneyStep.title }}</h3>
                  <p class="text-xs font-mono text-[#88888c]">Touchpoint: {{ currentJourneyStep.phaseName }} · Statutory Basis: {{ currentJourneyStep.sectionRef }}</p>
                </div>
              </div>
              <span class="px-2.5 py-1 bg-[#750d37]/20 border border-[#750d37] text-white font-mono text-xs font-bold uppercase">
                ACTIVE PHASE: 0{{ currentJourneyStep.step }} / 05
              </span>
            </div>

            <!-- 3-Way Comparative Box -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 pt-1 text-xs">
              <!-- Principal Action -->
              <div class="p-3.5 sm:p-4 bg-[#0e1611] border border-[#3d8b5e]/40 rounded-xs space-y-2">
                <div class="flex items-center gap-1.5 text-[#3d8b5e] font-mono font-bold uppercase tracking-wider text-[11px]">
                  <span class="material-symbols-outlined text-sm">person</span>
                  <span>{{ currentSectorMeta.principalName }} (Principal)</span>
                </div>
                <p class="text-[#e8e8ea] leading-relaxed">{{ currentJourneyStep.principalAction }}</p>
              </div>

              <!-- Fiduciary Obligation -->
              <div class="p-3.5 sm:p-4 bg-[#180e12] border border-[#c44a4a]/40 rounded-xs space-y-2">
                <div class="flex items-center gap-1.5 text-[#c44a4a] font-mono font-bold uppercase tracking-wider text-[11px]">
                  <span class="material-symbols-outlined text-sm">domain</span>
                  <span>{{ currentSectorMeta.fiduciaryName }} (Fiduciary)</span>
                </div>
                <p class="text-[#e8e8ea] leading-relaxed">{{ currentJourneyStep.fiduciaryObligation }}</p>
              </div>

              <!-- Legal Statutory Takeaway -->
              <div class="p-3.5 sm:p-4 bg-[#0f141c] border border-[#4a7ebb]/50 rounded-xs space-y-2">
                <div class="flex items-center gap-1.5 text-[#4a7ebb] font-mono font-bold uppercase tracking-wider text-[11px]">
                  <span class="material-symbols-outlined text-sm">gavel</span>
                  <span>Legal Statutory Takeaway</span>
                </div>
                <p class="text-[#e8e8ea] leading-relaxed">{{ currentJourneyStep.legalTakeaway }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- SECTION 1D: DPDP COMPLIANCE IMPLEMENTATION ROADMAP (6-STAGE ACTION PLAN) -->
        <div class="industrial-card p-4 sm:p-6 md:p-8 bg-[#111113] border-[#1e1e20] space-y-5 sm:space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#1e1e20]">
            <div>
              <div class="font-mono text-xs text-[#3d8b5e] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">rocket_launch</span>
                <span>// STEP 04: {{ currentSectorMeta.id }} DPDP COMPLIANCE IMPLEMENTATION ROADMAP</span>
              </div>
              <h2 class="text-xl md:text-2xl font-black uppercase text-white mt-1">
                6-STAGE IMPLEMENTATION & AUDIT ACTION PLAN
              </h2>
            </div>

            <!-- Stage Navigation Controls -->
            <div class="flex items-center gap-2">
              <button
                @click="prevComplianceStage"
                class="p-2 border border-[#1e1e20] bg-[#0a0a0c] text-white hover:border-[#750d37] cursor-pointer"
                aria-label="Previous Compliance Stage"
              >
                <span class="material-symbols-outlined text-sm">arrow_back</span>
              </button>
              <span class="font-mono text-xs text-[#88888c]">
                STAGE {{ currentComplianceStage.stageNumber }} OF 6
              </span>
              <button
                @click="nextComplianceStage"
                class="p-2 border border-[#1e1e20] bg-[#0a0a0c] text-white hover:border-[#750d37] cursor-pointer"
                aria-label="Next Compliance Stage"
              >
                <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>

          <!-- Stage Progress Tabs -->
          <div class="flex overflow-x-auto no-scrollbar sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-2 font-mono text-xs pb-1 sm:pb-0">
            <button
              v-for="(stg, idx) in currentComplianceStages"
              :key="stg.stageNumber"
              @click="activeComplianceStageIndex = idx"
              class="p-2 sm:p-2.5 border text-left cursor-pointer transition-all flex flex-col justify-between gap-1.5 min-h-[74px] rounded-xs shrink-0 min-w-[130px] sm:min-w-0 sm:shrink"
              :class="activeComplianceStageIndex === idx ? 'bg-[#750d37] border-[#750d37] text-white font-bold shadow-lg ring-1 ring-white/20' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#88888c] hover:text-white hover:border-[#750d37]'"
            >
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-bold">STAGE 0{{ stg.stageNumber }}</span>
                <span class="text-[9px] opacity-75 font-mono">{{ stg.timeframe }}</span>
              </div>
              <span class="truncate text-[11px] font-bold text-white">{{ stg.stageTitle }}</span>
            </button>
          </div>

          <!-- Active Stage Card -->
          <div class="industrial-card p-4 sm:p-6 bg-[#0a0a0c] border-[#750d37] space-y-4 sm:space-y-5">
            <div class="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-[#1e1e20]">
              <div>
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 bg-[#3d8b5e]/20 border border-[#3d8b5e] text-[#3d8b5e] font-mono text-[10px] font-bold uppercase">
                    TIMEFRAME: {{ currentComplianceStage.timeframe }}
                  </span>
                  <span class="px-2 py-0.5 bg-[#161619] border border-[#27272a] text-[#88888c] font-mono text-[10px]">
                    STATUTORY BASIS: {{ currentComplianceStage.statutoryRef }}
                  </span>
                </div>
                <h3 class="text-base sm:text-lg font-black text-white uppercase mt-1.5">
                  {{ currentComplianceStage.stageNumber }}. {{ currentComplianceStage.stageTitle }}
                </h3>
              </div>
              <div class="p-2.5 bg-[#750d37]/15 border border-[#750d37] text-right max-w-sm">
                <span class="text-[10px] font-mono text-[#c44a4a] font-bold uppercase block">PENAL RISK MITIGATED:</span>
                <span class="text-xs text-[#e8e8ea] leading-tight block">{{ currentComplianceStage.riskAvoided }}</span>
              </div>
            </div>

            <p class="text-xs md:text-sm text-[#e8e8ea] leading-relaxed bg-[#111113] p-3 border-l-2 border-[#750d37]">
              {{ currentComplianceStage.summary }}
            </p>

            <!-- 3-Column Plan Breakdown -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 pt-1 text-xs">
              <!-- Key Actions -->
              <div class="p-3.5 sm:p-4 bg-[#0e1611] border border-[#3d8b5e]/40 rounded-xs space-y-3">
                <h4 class="font-mono text-xs text-[#3d8b5e] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-sm">task_alt</span>
                  <span>MANDATORY KEY ACTIONS</span>
                </h4>
                <ul class="space-y-2 text-[#d8e2dc]">
                  <li v-for="(act, aIdx) in currentComplianceStage.keyActions" :key="aIdx" class="flex items-start gap-2">
                    <span class="text-[#3d8b5e] font-bold shrink-0">▸</span>
                    <span class="leading-relaxed">{{ act }}</span>
                  </li>
                </ul>
              </div>

              <!-- Deliverables -->
              <div class="p-3.5 sm:p-4 bg-[#0f141c] border border-[#4a7ebb]/40 rounded-xs space-y-3">
                <h4 class="font-mono text-xs text-[#4a7ebb] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-sm">folder_special</span>
                  <span>COMPLIANCE DELIVERABLES</span>
                </h4>
                <ul class="space-y-2 text-[#dbe7f5]">
                  <li v-for="(del, dIdx) in currentComplianceStage.deliverables" :key="dIdx" class="flex items-start gap-2">
                    <span class="text-[#4a7ebb] font-bold shrink-0">■</span>
                    <span class="text-white font-medium leading-relaxed">{{ del }}</span>
                  </li>
                </ul>
              </div>

              <!-- Audit Checklist -->
              <div class="p-4 bg-[#14120c] border border-[#c49a3c]/50 rounded-xs space-y-3">
                <h4 class="font-mono text-xs text-[#c49a3c] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-sm">fact_check</span>
                  <span>STATUTORY AUDIT VERIFICATION</span>
                </h4>
                <ul class="space-y-2 text-[#e8e8ea]">
                  <li v-for="(chk, cIdx) in currentComplianceStage.auditChecklist" :key="cIdx" class="flex items-start gap-2">
                    <span class="text-[#c49a3c] font-mono font-bold shrink-0 text-xs mt-0.5">[?]</span>
                    <span class="text-[#e8e8ea] leading-relaxed font-sans font-medium">{{ chk }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════ -->
      <!-- TAB 2: COMPLIANCE TEMPLATES EXPLORER (TOP-LEVEL TAB)           -->
      <!-- ═══════════════════════════════════════════════════════════════ -->
      <div v-if="activeTab === 'TEMPLATES'" class="space-y-6">
        <!-- Templates Header Card -->
        <div class="industrial-card p-4 sm:p-6 bg-[#111113] border-[#750d37] space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-[#750d37] text-lg">folder_special</span>
              <span class="font-mono text-xs text-[#750d37] font-bold tracking-widest uppercase">
                STATUTORY COMPLIANCE TEMPLATES & REPOSITORY
              </span>
            </div>
            <span class="px-2.5 py-1 bg-[#3d8b5e]/15 border border-[#3d8b5e] text-[#3d8b5e] font-mono text-[10px] font-bold uppercase tracking-widest">
              17 STATUTORY DOCUMENTS
            </span>
          </div>
          <h3 class="text-lg md:text-xl font-black text-white uppercase">
            DPDP ACT 2023 & RULES 2025 COMPLIANCE TEMPLATES
          </h3>
          <p class="text-xs text-[#c8c8cc] leading-relaxed max-w-4xl">
            Turnkey statutory templates covering corporate policies, processor contracts, data principal rights forms, impact assessments, and breach notifications. Inspect individual legal clauses or view the complete turnkey text ready to copy.
          </p>

          <!-- Category Filter Tabs -->
          <div class="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pt-2 border-t border-[#1e1e20]">
            <button
              v-for="catTab in templateCategoryTabs"
              :key="catTab.id"
              @click="selectedTemplateCategory = catTab.id"
              class="px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer rounded-xs flex items-center gap-1.5 shrink-0"
              :class="selectedTemplateCategory === catTab.id ? 'bg-[#750d37] text-white shadow-md' : 'bg-[#0a0a0c] text-[#88888c] hover:text-white border border-[#1e1e20]'"
            >
              <span>{{ catTab.label }}</span>
              <span class="text-[10px] opacity-75 font-mono">({{ catTab.count }})</span>
            </button>
          </div>
        </div>

        <!-- Search & Filter Controls -->
        <div class="industrial-card p-3.5 sm:p-4 bg-[#111113] border-[#1e1e20] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div class="relative flex-1">
            <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#88888c] text-sm">search</span>
            <input
              v-model="searchTemplateQuery"
              type="text"
              placeholder="Search templates by title, section (e.g. §8, §9, §11, §16), sector, or clause..."
              class="w-full pl-9 pr-10 py-2 bg-[#0a0a0c] border border-[#27272a] text-white text-xs font-mono placeholder:text-[#88888c] focus:outline-none focus:border-[#750d37] rounded-xs"
            />
            <button
              v-if="searchTemplateQuery"
              @click="searchTemplateQuery = ''"
              class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#88888c] hover:text-white text-xs cursor-pointer font-mono"
            >
              CLEAR
            </button>
          </div>
          <div class="font-mono text-xs text-[#88888c] shrink-0 text-right">
            SHOWING <span class="text-white font-bold">{{ filteredTemplates.length }}</span> OF 17 TEMPLATES
          </div>
        </div>

        <!-- Template Cards Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          <div
            v-for="tpl in filteredTemplates"
            :key="tpl.id"
            class="industrial-card p-4 sm:p-5 bg-[#111113] border-[#1e1e20] hover:border-[#750d37] transition-all flex flex-col justify-between space-y-4"
          >
            <div class="space-y-3">
              <!-- Badges Row -->
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5 font-mono text-[10px] font-bold">
                  <span
                    class="px-2 py-0.5 border uppercase tracking-wider rounded-xs"
                    :class="getCategoryColor(tpl.category).badge"
                  >
                    {{ tpl.category }}
                  </span>
                  <span class="px-2 py-0.5 bg-[#0a0a0c] border border-[#1e1e20] text-[#c8c8cc] uppercase">
                    {{ tpl.statutoryRef }}
                  </span>
                </div>
                <span class="px-2 py-0.5 bg-[#161619] border border-[#27272a] text-[#88888c] font-mono text-[10px] uppercase font-bold">
                  SECTOR: {{ tpl.targetSector }}
                </span>
              </div>

              <!-- Title & Purpose -->
              <div>
                <h4 class="text-base font-bold text-white leading-snug">
                  {{ tpl.title }}
                </h4>
                <p class="text-xs text-[#a0a0a4] mt-1.5 leading-relaxed">
                  {{ tpl.purpose }}
                </p>
              </div>

              <!-- Mandatory For -->
              <div class="p-2.5 bg-[#0a0a0c] border border-[#1e1e20] rounded-xs font-mono text-[11px] space-y-1">
                <div class="text-[10px] text-[#750d37] font-bold tracking-wider uppercase">
                  STATUTORY APPLICABILITY
                </div>
                <div class="text-[#c8c8cc] leading-relaxed">
                  {{ tpl.mandatoryFor }}
                </div>
              </div>

              <!-- Key Clauses Preview (Collapsible Accordion) -->
              <div v-if="tpl.keyClauses && tpl.keyClauses.length > 0" class="pt-1">
                <button
                  @click="toggleTemplateClauses(tpl.id)"
                  class="w-full flex items-center justify-between p-2 bg-[#161619] border border-[#27272a] text-left font-mono text-xs text-[#c8c8cc] hover:text-white transition-colors cursor-pointer rounded-xs"
                >
                  <span class="flex items-center gap-1.5 font-bold">
                    <span class="material-symbols-outlined text-xs text-[#750d37]">gavel</span>
                    <span>KEY STATUTORY CLAUSES ({{ tpl.keyClauses.length }})</span>
                  </span>
                  <span class="material-symbols-outlined text-sm">
                    {{ expandedTemplateClauses[tpl.id] ? 'expand_less' : 'expand_more' }}
                  </span>
                </button>

                <div
                  v-if="expandedTemplateClauses[tpl.id]"
                  class="mt-2 space-y-2 p-3 bg-[#0a0a0c] border border-[#1e1e20] rounded-xs text-xs"
                >
                  <div
                    v-for="clause in tpl.keyClauses"
                    :key="clause.number"
                    class="border-b border-[#161619] pb-2 last:border-b-0 last:pb-0 space-y-1"
                  >
                    <div class="font-mono text-[11px] text-[#e8e8ea] font-bold flex items-center gap-1.5">
                      <span class="text-[#750d37]">{{ clause.number }}</span>
                      <span>{{ clause.title }}</span>
                    </div>
                    <p class="text-[11px] text-[#a0a0a4] leading-relaxed">
                      {{ clause.clauseText }}
                    </p>
                    <div v-if="clause.guidanceNote" class="font-mono text-[10px] text-[#3d8b5e]">
                      ✓ {{ clause.guidanceNote }}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Bar -->
            <div class="pt-3 border-t border-[#1e1e20] flex flex-wrap items-center justify-between gap-2">
              <button
                @click="openTemplateViewer(tpl)"
                class="industrial-btn industrial-btn-primary px-3 py-2 text-xs font-bold cursor-pointer flex items-center gap-1.5"
              >
                <span class="material-symbols-outlined text-sm">visibility</span>
                <span>VIEW FULL TEMPLATE</span>
              </button>

              <div class="flex items-center gap-1.5">
                <button
                  @click="copyTemplateText(tpl)"
                  class="industrial-btn industrial-btn-outline px-3 py-2 text-xs font-bold cursor-pointer flex items-center gap-1.5"
                  :class="copiedTemplateId === tpl.id ? '!border-[#3d8b5e] !text-[#3d8b5e]' : ''"
                >
                  <span class="material-symbols-outlined text-sm">
                    {{ copiedTemplateId === tpl.id ? 'check' : 'content_copy' }}
                  </span>
                  <span>{{ copiedTemplateId === tpl.id ? 'COPIED' : 'COPY TEXT' }}</span>
                </button>

                <button
                  @click="downloadTemplateDoc(tpl)"
                  class="p-2 bg-[#0a0a0c] border border-[#27272a] hover:border-[#750d37] text-[#a0a0a4] hover:text-white transition-colors cursor-pointer rounded-xs"
                  title="Download template as Markdown (.md)"
                >
                  <span class="material-symbols-outlined text-sm">download</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="filteredTemplates.length === 0" class="industrial-card p-12 text-center text-[#88888c] font-mono text-xs space-y-3">
          <span class="material-symbols-outlined text-4xl text-[#750d37]">search_off</span>
          <p>NO COMPLIANCE TEMPLATES MATCHING "{{ searchTemplateQuery }}".</p>
          <button
            @click="searchTemplateQuery = ''; selectedTemplateCategory = 'ALL'"
            class="industrial-btn industrial-btn-outline px-4 py-2 text-xs font-bold cursor-pointer"
          >
            RESET SEARCH FILTERS
          </button>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════ -->
      <!-- TAB 3: INCIDENT REPORTING & ENFORCEMENT PIPELINE               -->
      <!-- ═══════════════════════════════════════════════════════════════ -->
      <div v-if="activeTab === 'INCIDENTS'" class="space-y-6 sm:space-y-8 md:space-y-10">
        
        <!-- SECTION 2A: WHAT TRIGGERS AN INCIDENT REPORT? -->
        <div class="industrial-card p-4 sm:p-6 md:p-8 bg-[#111113] border-[#1e1e20] space-y-5 sm:space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#1e1e20]">
            <div>
              <div class="font-mono text-xs text-[#c44a4a] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">warning</span>
                <span>// STEP 01: REPORTABLE BREACH TRIGGERS IN {{ currentSectorMeta.id }} (§2(u))</span>
              </div>
              <h2 class="text-xl md:text-2xl font-black uppercase text-white mt-1">
                BREACH SCENARIOS IN {{ currentSectorMeta.fiduciaryName.toUpperCase() }}
              </h2>
            </div>
            <span class="text-xs font-mono px-2.5 py-1 bg-[#c44a4a]/15 border border-[#c44a4a] text-[#c44a4a] font-bold uppercase">
              MANDATORY DUAL NOTICE
            </span>
          </div>

          <!-- Breach Triggers Selector -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 font-mono text-xs">
            <button
              @click="activeBreachType = 'CONFIDENTIALITY'"
              class="p-2.5 sm:p-3 border text-left cursor-pointer transition-all min-h-[64px] rounded-xs flex flex-col justify-between"
              :class="activeBreachType === 'CONFIDENTIALITY' ? 'bg-[#750d37] border-[#750d37] text-white shadow-lg ring-1 ring-white/20' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#a0a0a4] hover:text-white hover:border-[#750d37]'"
            >
              <div class="font-bold uppercase text-[11px] flex items-center justify-between">
                <span>1. Confidentiality Leak</span>
                <span class="material-symbols-outlined text-sm text-[#c44a4a]">lock_open_right</span>
              </div>
              <div class="text-[9px] opacity-80 mt-1">Unauthorized Exposure</div>
            </button>

            <button
              @click="activeBreachType = 'INTEGRITY'"
              class="p-2.5 sm:p-3 border text-left cursor-pointer transition-all min-h-[64px] rounded-xs flex flex-col justify-between"
              :class="activeBreachType === 'INTEGRITY' ? 'bg-[#750d37] border-[#750d37] text-white shadow-lg ring-1 ring-white/20' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#a0a0a4] hover:text-white hover:border-[#750d37]'"
            >
              <div class="font-bold uppercase text-[11px] flex items-center justify-between">
                <span>2. Integrity Tampering</span>
                <span class="material-symbols-outlined text-sm text-[#c44a4a]">edit_off</span>
              </div>
              <div class="text-[9px] opacity-80 mt-1">Falsified Data</div>
            </button>

            <button
              @click="activeBreachType = 'AVAILABILITY'"
              class="p-2.5 sm:p-3 border text-left cursor-pointer transition-all min-h-[64px] rounded-xs flex flex-col justify-between"
              :class="activeBreachType === 'AVAILABILITY' ? 'bg-[#750d37] border-[#750d37] text-white shadow-lg ring-1 ring-white/20' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#a0a0a4] hover:text-white hover:border-[#750d37]'"
            >
              <div class="font-bold uppercase text-[11px] flex items-center justify-between">
                <span>3. Availability Lock</span>
                <span class="material-symbols-outlined text-sm text-[#c44a4a]">phonelink_erase</span>
              </div>
              <div class="text-[9px] opacity-80 mt-1">Ransomware Lockout</div>
            </button>

            <button
              @click="activeBreachType = 'VIDEO'"
              class="p-2.5 sm:p-3 border text-left cursor-pointer transition-all min-h-[64px] rounded-xs flex flex-col justify-between"
              :class="activeBreachType === 'VIDEO' ? 'bg-[#750d37] border-[#750d37] text-white shadow-lg ring-1 ring-white/20' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#a0a0a4] hover:text-white hover:border-[#750d37]'"
            >
              <div class="font-bold uppercase text-[11px] flex items-center justify-between">
                <span>4. Video / Tracking Leak</span>
                <span class="material-symbols-outlined text-sm text-[#c44a4a]">videocam_off</span>
              </div>
              <div class="text-[9px] opacity-80 mt-1">Surveillance Exfiltration</div>
            </button>
          </div>

          <!-- Selected Breach Scenario Box -->
          <div class="industrial-card p-4 sm:p-5 bg-[#0a0a0c] border-[#c44a4a] space-y-3">
            <div v-if="activeBreachType === 'CONFIDENTIALITY'" class="space-y-2 text-xs">
              <h3 class="font-bold text-white uppercase text-sm flex items-center gap-2">
                <span class="material-symbols-outlined text-[#c44a4a]">lock_open_right</span>
                <span>CONFIDENTIALITY BREACH: {{ currentIncidentScenarios.confidentiality.title }}</span>
              </h3>
              <p class="text-[#c8c8cc] leading-relaxed">
                {{ currentIncidentScenarios.confidentiality.scenario }}
                <span class="text-white font-bold block mt-1">Statutory Mandate:</span> Under Section 8(6), {{ currentSectorMeta.fiduciaryName }} must immediately issue dual intimation to the Data Protection Board and all affected individuals.
              </p>
            </div>

            <div v-else-if="activeBreachType === 'INTEGRITY'" class="space-y-2 text-xs">
              <h3 class="font-bold text-white uppercase text-sm flex items-center gap-2">
                <span class="material-symbols-outlined text-[#c44a4a]">edit_off</span>
                <span>INTEGRITY COMPROMISE: {{ currentIncidentScenarios.integrity.title }}</span>
              </h3>
              <p class="text-[#c8c8cc] leading-relaxed">
                {{ currentIncidentScenarios.integrity.scenario }}
                <span class="text-white font-bold block mt-1">Statutory Mandate:</span> Poses severe operational risk under Section 2(u). DPB can issue immediate binding mitigation orders under Section 27(1)(a).
              </p>
            </div>

            <div v-else-if="activeBreachType === 'AVAILABILITY'" class="space-y-2 text-xs">
              <h3 class="font-bold text-white uppercase text-sm flex items-center gap-2">
                <span class="material-symbols-outlined text-[#c44a4a]">phonelink_erase</span>
                <span>AVAILABILITY LOSS: {{ currentIncidentScenarios.availability.title }}</span>
              </h3>
              <p class="text-[#c8c8cc] leading-relaxed">
                {{ currentIncidentScenarios.availability.scenario }}
                <span class="text-white font-bold block mt-1">Statutory Mandate:</span> Concealing ransomware or paying ransoms in secret violates Section 8(6), attracting maximum penalties up to ₹200 Crore.
              </p>
            </div>

            <div v-else class="space-y-2 text-xs">
              <h3 class="font-bold text-white uppercase text-sm flex items-center gap-2">
                <span class="material-symbols-outlined text-[#c44a4a]">videocam_off</span>
                <span>SURVEILLANCE & TRACKING BREACH: {{ currentIncidentScenarios.videoOrTracking.title }}</span>
              </h3>
              <p class="text-[#c8c8cc] leading-relaxed">
                {{ currentIncidentScenarios.videoOrTracking.scenario }}
                <span class="text-white font-bold block mt-1">Statutory Mandate:</span> Failure to implement reasonable security safeguards on IP cameras or background tracking algorithms triggers penalties up to ₹250 Crore under Section 8(5).
              </p>
            </div>
          </div>
        </div>

        <!-- SECTION 2B: MANDATORY INCIDENT REPORT CHECKLIST -->
        <div class="industrial-card p-4 sm:p-6 md:p-8 bg-[#111113] border-[#1e1e20] space-y-5 sm:space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#1e1e20]">
            <div>
              <div class="font-mono text-xs text-[#3d8b5e] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">checklist</span>
                <span>// STEP 02: MANDATORY INCIDENT REPORT CONTENTS (§8(6)) FOR {{ currentSectorMeta.id }}</span>
              </div>
              <h2 class="text-xl md:text-2xl font-black uppercase text-white mt-1">
                REQUIRED REPORT FIELDS FOR {{ currentSectorMeta.fiduciaryName.toUpperCase() }}
              </h2>
            </div>
            <span class="text-xs font-mono px-2.5 py-1 bg-[#3d8b5e]/15 border border-[#3d8b5e] text-[#3d8b5e] font-bold uppercase">
              STATUTORY COMPLIANCE
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <div
              v-for="(item, idx) in currentIncidentChecklist"
              :key="idx"
              class="industrial-card p-3.5 sm:p-4 bg-[#0a0a0c] border-[#1e1e20] space-y-3"
            >
              <div class="flex items-center justify-between font-mono text-[10px]">
                <span class="text-[#3d8b5e] font-bold">{{ item.statutoryBasis }}</span>
                <span class="text-[#88888c]">FIELD 0{{ idx + 1 }}</span>
              </div>
              <h4 class="font-bold text-white text-sm">{{ item.fieldName }}</h4>
              <p class="text-xs text-[#e8e8ea] leading-relaxed bg-[#161619] p-2.5 border-l-2 border-[#3d8b5e]">
                {{ item.sectorDetail }}
              </p>
              <p class="text-[11px] text-[#88888c] leading-normal">
                <span class="text-white font-semibold">Statutory Purpose:</span> {{ item.whyRequired }}
              </p>
            </div>
          </div>
        </div>

        <!-- SECTION 2C: 72-HOUR BREACH REPORTING COUNTDOWN & ACTION PLAN SIMULATOR -->
        <div class="industrial-card p-4 sm:p-6 md:p-8 bg-[#111113] border-[#1e1e20] space-y-5 sm:space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#1e1e20]">
            <div>
              <div class="font-mono text-xs text-[#c44a4a] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">timer</span>
                <span>// STEP 03: 72-HOUR STATUTORY BREACH REPORTING COUNTDOWN & ACTION PLAN (§8(6))</span>
              </div>
              <h2 class="text-xl md:text-2xl font-black uppercase text-white mt-1">
                {{ currentSectorMeta.id }} EMERGENCY BREACH ESCALATION TIMELINE
              </h2>
            </div>

            <!-- Scrubber Navigation Controls -->
            <div class="flex items-center gap-2">
              <button
                @click="prevBreachPhase"
                class="p-2 border border-[#1e1e20] bg-[#0a0a0c] text-white hover:border-[#750d37] cursor-pointer"
                aria-label="Previous Breach Window"
              >
                <span class="material-symbols-outlined text-sm">arrow_back</span>
              </button>
              <span class="font-mono text-xs text-[#88888c]">
                WINDOW {{ activeBreachWindowIndex + 1 }} OF 5
              </span>
              <button
                @click="nextBreachPhase"
                class="p-2 border border-[#1e1e20] bg-[#0a0a0c] text-white hover:border-[#750d37] cursor-pointer"
                aria-label="Next Breach Window"
              >
                <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>

          <!-- Visual Timeline Progress Bar -->
          <div class="p-3 bg-[#0a0a0c] border border-[#1e1e20] rounded-xs">
            <div class="flex items-center justify-between font-mono text-[10px] text-[#88888c] mb-2 px-1">
              <span class="text-[#c44a4a] font-bold">T+00h: DISCOVERY</span>
              <span>T+06h: CONTAIN</span>
              <span class="text-[#3d8b5e] font-bold">T+24h: DUAL NOTICE</span>
              <span>T+48h: ADVISORY</span>
              <span class="text-[#4a7ebb] font-bold">T+72h+: DOSSIER</span>
            </div>
            <div class="relative w-full h-2 bg-[#161619] rounded-full overflow-hidden">
              <div
                class="absolute left-0 top-0 h-full bg-gradient-to-r from-[#c44a4a] via-[#c49a3c] to-[#3d8b5e] transition-all duration-300 rounded-full"
                :style="{ width: `${((activeBreachWindowIndex + 1) / currentBreachPlan.length) * 100}%` }"
              ></div>
            </div>
          </div>

          <!-- Timeline Scrubber Bar -->
          <div class="flex overflow-x-auto no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-2 font-mono text-xs pb-1 sm:pb-0">
            <button
              v-for="(phase, pIdx) in currentBreachPlan"
              :key="phase.phaseId"
              @click="activeBreachWindowIndex = pIdx"
              class="p-2.5 sm:p-3 border text-left cursor-pointer transition-all flex flex-col justify-between gap-1.5 min-h-[76px] rounded-xs shrink-0 min-w-[130px] sm:min-w-0 sm:shrink"
              :class="activeBreachWindowIndex === pIdx ? 'bg-[#750d37] border-[#750d37] text-white font-bold shadow-lg ring-1 ring-white/20' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#88888c] hover:text-white hover:border-[#750d37]'"
            >
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold">{{ phase.timeRange.split(' ')[0] }}</span>
                <span
                  class="text-[8px] px-1.5 py-0.5 rounded font-mono font-bold"
                  :class="phase.priorityLevel === 'IMMEDIATE' ? 'bg-[#c44a4a] text-white' : phase.priorityLevel === 'CRITICAL' ? 'bg-[#c44a4a]/80 text-white' : phase.priorityLevel === 'MANDATORY' ? 'bg-[#3d8b5e] text-white' : 'bg-[#4a7ebb] text-white'"
                >
                  {{ phase.priorityLevel }}
                </span>
              </div>
              <span class="truncate text-[10px] font-bold text-white">{{ phase.phaseTitle }}</span>
            </button>
          </div>

          <!-- Active Timeline Window Detail Card -->
          <div class="industrial-card p-4 sm:p-6 bg-[#0a0a0c] border-[#c44a4a] space-y-4 sm:space-y-5">
            <div class="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-[#1e1e20]">
              <div>
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-0.5 bg-[#c44a4a]/20 border border-[#c44a4a] text-[#c44a4a] font-mono text-[10px] font-bold uppercase">
                    WINDOW: {{ currentBreachPhase.timeRange }}
                  </span>
                  <span class="px-2 py-0.5 bg-[#161619] border border-[#27272a] text-[#e8e8ea] font-mono text-[10px]">
                    STATUTORY DEADLINE: {{ currentBreachPhase.statutoryDeadline }}
                  </span>
                </div>
                <h3 class="text-base sm:text-lg font-black text-white uppercase mt-1.5">
                  {{ currentBreachPhase.phaseTitle }}
                </h3>
                <p class="text-xs font-mono text-[#88888c] mt-0.5">
                  <span class="text-white font-semibold">Lead Responder:</span> {{ currentBreachPhase.leadResponder }}
                </p>
              </div>

              <!-- Penal Risk Warning Box -->
              <div class="p-2.5 bg-[#c44a4a]/15 border border-[#c44a4a] text-right max-w-sm">
                <span class="text-[10px] font-mono text-[#c44a4a] font-bold uppercase block">STATUTORY PENALTY EXPOSURE IF MISSED:</span>
                <span class="text-xs text-[#e8e8ea] leading-tight block font-mono">{{ currentBreachPhase.penalRiskIfMissed }}</span>
              </div>
            </div>

            <!-- 3-Column Incident Response Grid -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 pt-1 text-xs">
              <!-- Action Items -->
              <div class="p-3.5 sm:p-4 bg-[#180e12] border border-[#c44a4a]/40 rounded-xs space-y-3">
                <h4 class="font-mono text-xs text-[#c44a4a] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-sm">crisis_alert</span>
                  <span>MANDATORY EMERGENCY ACTIONS</span>
                </h4>
                <ul class="space-y-2 text-[#e5d4d6]">
                  <li v-for="(act, actIdx) in currentBreachPhase.actionItems" :key="actIdx" class="flex items-start gap-2">
                    <span class="text-[#c44a4a] font-bold shrink-0">!</span>
                    <span class="leading-relaxed">{{ act }}</span>
                  </li>
                </ul>
              </div>

              <!-- Reporting Requirements -->
              <div class="p-3.5 sm:p-4 bg-[#0e1611] border border-[#3d8b5e]/40 rounded-xs space-y-3">
                <h4 class="font-mono text-xs text-[#3d8b5e] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-sm">mark_email_read</span>
                  <span>STATUTORY DUAL NOTICE REQUIREMENTS</span>
                </h4>
                <p class="text-[#e8e8ea] leading-relaxed bg-[#111113] p-3 border-l-2 border-[#3d8b5e]">
                  {{ currentBreachPhase.reportingRequirements }}
                </p>
                <div class="text-[11px] font-mono text-[#88888c]">
                  Mandated under DPDPA Section 8(6) & CERT-In Cyber Security Directions.
                </div>
              </div>

              <!-- Forensic Evidence Preservation -->
              <div class="p-3.5 sm:p-4 bg-[#0f141c] border border-[#4a7ebb]/40 rounded-xs space-y-3">
                <h4 class="font-mono text-xs text-[#4a7ebb] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-sm">fingerprint</span>
                  <span>FORENSIC EVIDENCE & LOG PRESERVATION</span>
                </h4>
                <p class="text-[#dbe7f5] leading-relaxed">
                  {{ currentBreachPhase.evidencePreservation }}
                </p>
                <div class="p-2 bg-[#0a0a0c] border border-[#1e1e20] font-mono text-[10px] text-[#88888c]">
                  Chain of custody must be cryptographically hashed (SHA-256) for Board verification (§28).
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- SECTION 2D: HOW LEGAL ACTION IS TAKEN (ENFORCEMENT PIPELINE) -->
        <div class="industrial-card p-4 sm:p-6 md:p-8 bg-[#111113] border-[#1e1e20] space-y-5 sm:space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#1e1e20]">
            <div>
              <div class="font-mono text-xs text-[#4a7ebb] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">balance</span>
                <span>// STEP 04: HOW ACTION IS TAKEN BY THE BOARD & COURTS</span>
              </div>
              <h2 class="text-xl md:text-2xl font-black uppercase text-white mt-1">
                THE 7-STAGE LEGAL ENFORCEMENT & ADJUDICATION PIPELINE
              </h2>
            </div>
            <span class="text-xs font-mono px-2.5 py-1 bg-[#4a7ebb]/15 border border-[#4a7ebb] text-[#4a7ebb] font-bold uppercase">
              SECTIONS 27 – 37
            </span>
          </div>

          <!-- Stage Stepper Pills -->
          <div class="flex overflow-x-auto no-scrollbar sm:grid sm:grid-cols-4 lg:grid-cols-7 gap-1.5 font-mono text-xs pb-1 sm:pb-0">
            <button
              v-for="(stg, idx) in ENFORCEMENT_PIPELINE"
              :key="stg.stage"
              @click="activeEnforcementStageIndex = idx"
              class="p-2 sm:p-2.5 border text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-1 min-h-[58px] rounded-xs shrink-0 min-w-[95px] sm:min-w-0 sm:shrink"
              :class="activeEnforcementStageIndex === idx ? 'bg-[#750d37] border-[#750d37] text-white font-bold shadow-md ring-1 ring-white/20' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#88888c] hover:text-white hover:border-[#750d37]'"
            >
              <span class="text-[10px]">STAGE {{ stg.stage }}</span>
              <span class="truncate text-[9px] uppercase font-bold">{{ stg.title.split(' ')[0] }}</span>
            </button>
          </div>

          <!-- Active Stage Card -->
          <div class="industrial-card p-4 sm:p-6 bg-[#0a0a0c] border-[#4a7ebb] space-y-4">
            <div class="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-[#1e1e20]">
              <div>
                <span class="text-xs font-mono text-[#4a7ebb] font-bold uppercase">STAGE {{ currentEnforcementStage.stage }} OF 7</span>
                <h3 class="text-base sm:text-lg font-black text-white uppercase mt-0.5">{{ currentEnforcementStage.title }}</h3>
              </div>
              <span class="px-2.5 py-1 bg-[#4a7ebb]/20 border border-[#4a7ebb] text-white font-mono text-xs font-bold uppercase">
                STATUTORY BASIS: {{ currentEnforcementStage.statutorySection }}
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 text-xs pt-1">
              <div class="p-3.5 sm:p-4 bg-[#180e12] border border-[#c44a4a]/40 rounded-xs space-y-2">
                <span class="text-[10px] font-mono text-[#c44a4a] font-bold uppercase block">1. Legal Trigger Event:</span>
                <p class="text-[#e8e8ea] leading-relaxed">{{ currentEnforcementStage.trigger }}</p>
              </div>

              <div class="p-3.5 sm:p-4 bg-[#0f141c] border border-[#4a7ebb]/40 rounded-xs space-y-2">
                <span class="text-[10px] font-mono text-[#4a7ebb] font-bold uppercase block">2. Board & Tribunal Procedure:</span>
                <p class="text-[#e8e8ea] leading-relaxed">{{ currentEnforcementStage.procedure }}</p>
              </div>

              <div class="p-3.5 sm:p-4 bg-[#0e1611] border border-[#3d8b5e]/40 rounded-xs space-y-2">
                <span class="text-[10px] font-mono text-[#3d8b5e] font-bold uppercase block">3. Outcome for {{ currentSectorMeta.id }}:</span>
                <p class="text-[#d8e2dc] leading-relaxed">{{ currentEnforcementStage.sectorOutcome }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════ -->
      <!-- TAB 3: PENALTIES & THE SCHEDULE                                -->
      <!-- ═══════════════════════════════════════════════════════════════ -->
      <div v-if="activeTab === 'PENALTIES'" class="space-y-6 sm:space-y-8">
        <div class="industrial-card p-4 sm:p-6 md:p-8 bg-[#111113] border-[#1e1e20] space-y-5 sm:space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#1e1e20]">
            <div>
              <div class="font-mono text-xs text-[#c44a4a] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">monetization_on</span>
                <span>// THE SCHEDULE [SECTION 33(1)] · {{ currentSectorMeta.id }} PERSPECTIVE</span>
              </div>
              <h2 class="text-xl md:text-2xl font-black uppercase text-white mt-1">
                STATUTORY PENALTIES & FINANCIAL REPERCUSSIONS
              </h2>
            </div>
            <span class="text-xs font-mono px-2.5 py-1 bg-[#c44a4a]/20 border border-[#c44a4a] text-white font-bold uppercase">
              MAX: ₹250 CRORE PER BREACH
            </span>
          </div>

          <p class="text-xs md:text-sm text-[#c8c8cc] leading-relaxed">
            All monetary penalties are determined based on the nature, gravity, duration, repetitive character, and mitigation efforts taken by the entity (§33(2)). All realised sums are credited directly to the <span class="text-white font-bold">Consolidated Fund of India (§34)</span>.
          </p>

          <!-- Penalties Table Cards with Current Sector Scenario -->
          <div class="space-y-3 sm:space-y-4">
            <div
              v-for="penalty in DPDPA_PENALTIES"
              :key="penalty.slNo"
              class="industrial-card p-3.5 sm:p-5 bg-[#0a0a0c] border-[#1e1e20] hover:border-[#750d37] transition-all space-y-3"
            >
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#1e1e20]">
                <div class="flex items-center gap-2">
                  <span class="font-mono text-xs text-[#750d37] font-bold">ITEM #0{{ penalty.slNo }}</span>
                  <span class="text-xs font-mono text-[#88888c]">· {{ penalty.sectionRef }}</span>
                </div>
                <div class="flex items-center gap-2">
                  <span
                    class="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded-xs"
                    :class="{
                      'bg-[#c44a4a]/20 text-[#c44a4a] border border-[#c44a4a]': penalty.severityLevel === 'CRITICAL',
                      'bg-[#750d37]/20 text-[#750d37] border border-[#750d37]': penalty.severityLevel === 'HIGH',
                      'bg-[#4a7ebb]/20 text-[#4a7ebb] border border-[#4a7ebb]': penalty.severityLevel === 'MODERATE',
                      'bg-[#3d8b5e]/20 text-[#3d8b5e] border border-[#3d8b5e]': penalty.severityLevel === 'STANDARD',
                    }"
                  >
                    {{ penalty.severityLevel }}
                  </span>
                  <span class="font-mono text-sm md:text-base font-black text-[#ff7b7b] bg-[#1a0e10] px-3.5 py-1 border border-[#c44a4a]/60 rounded-xs shadow-sm">
                    {{ penalty.maxPenalty }}
                  </span>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 text-xs">
                <div class="space-y-1">
                  <span class="font-mono text-[10px] text-[#88888c] uppercase tracking-wider block">Statutory Violation Description:</span>
                  <p class="text-white font-medium leading-relaxed">{{ penalty.breachDescription }}</p>
                </div>
                <div class="p-3 bg-[#111113] border border-[#1e1e20] space-y-1">
                  <span class="font-mono text-[10px] text-[#3d8b5e] uppercase tracking-wider block">{{ currentSectorMeta.label }} Real-World Scenario:</span>
                  <p class="text-[#c8c8cc] leading-relaxed">{{ penalty.sectorScenarios[selectedSector] }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- The Nuclear Repercussion: Section 37 Blocking Order -->
          <div class="industrial-card p-4.5 sm:p-6 bg-gradient-to-r from-[#2a0e14] via-[#1a0e10] to-[#0a0a0c] border-2 border-[#c44a4a] relative overflow-hidden space-y-3 shadow-xl rounded-xs">
            <div class="absolute -right-10 -bottom-10 w-44 h-44 bg-[#c44a4a]/10 rounded-full blur-2xl pointer-events-none"></div>
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex items-center gap-2.5 text-white">
                <span class="material-symbols-outlined text-2xl text-[#c44a4a] animate-pulse">block</span>
                <h3 class="text-base md:text-lg font-black uppercase tracking-tight">THE NUCLEAR REPERCUSSION: SECTION 37 PLATFORM BLOCKING</h3>
              </div>
              <span class="px-2.5 py-1 bg-[#c44a4a] text-white font-mono text-[10px] font-bold uppercase tracking-wider rounded-xs">
                FULL DIGITAL BLACKOUT REMEDY
              </span>
            </div>
            <p class="text-xs md:text-sm text-[#e8e8ea] leading-relaxed">
              If an entity incurs monetary penalties under the Act in <span class="text-white font-bold bg-[#c44a4a]/30 px-1.5 py-0.5 border border-[#c44a4a]/40">two or more instances</span> and continues habitual non-compliance, the Central Government—upon reference from the Board—can order telecom and internet intermediaries to <span class="text-white font-bold underline decoration-[#c44a4a] decoration-2">block public access</span> to the entity’s website, digital portal, or mobile app across India.
            </p>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════ -->
      <!-- TAB 4: COMPLETE STATUTORY EXPLORER & LEGAL REPOSITORY          -->
      <!-- ═══════════════════════════════════════════════════════════════ -->
      <div v-if="activeTab === 'STATUTE'" class="space-y-6">
        
        <!-- Mode Sub-Switcher: 44 Sections (Act) vs 23 DPDP Rules 2025 vs 36 FAQs -->
        <div class="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 p-1.5 bg-[#111113] border border-[#1e1e20] rounded-xs font-mono text-xs">
          <button
            @click="statuteSubView = 'SECTIONS'"
            class="px-3.5 sm:px-4 py-2 sm:py-2.5 font-bold cursor-pointer transition-all flex items-center gap-2 rounded-xs whitespace-nowrap shrink-0"
            :class="statuteSubView === 'SECTIONS' ? 'bg-[#750d37] text-white shadow-lg ring-1 ring-white/20' : 'text-[#88888c] hover:text-white hover:bg-[#161619]'"
          >
            <span class="material-symbols-outlined text-sm">menu_book</span>
            <span>ALL 44 SECTIONS (THE ACT)</span>
          </button>

          <button
            @click="statuteSubView = 'RULES'"
            class="px-3.5 sm:px-4 py-2 sm:py-2.5 font-bold cursor-pointer transition-all flex items-center gap-2 rounded-xs whitespace-nowrap shrink-0"
            :class="statuteSubView === 'RULES' ? 'bg-[#750d37] text-white shadow-lg ring-1 ring-white/20' : 'text-[#88888c] hover:text-white hover:bg-[#161619]'"
          >
            <span class="material-symbols-outlined text-sm">policy</span>
            <span>23 DPDP RULES 2025</span>
          </button>

          <button
            @click="statuteSubView = 'FAQS'"
            class="px-3.5 sm:px-4 py-2 sm:py-2.5 font-bold cursor-pointer transition-all flex items-center gap-2 rounded-xs whitespace-nowrap shrink-0"
            :class="statuteSubView === 'FAQS' ? 'bg-[#750d37] text-white shadow-lg ring-1 ring-white/20' : 'text-[#88888c] hover:text-white hover:bg-[#161619]'"
          >
            <span class="material-symbols-outlined text-sm">help_outline</span>
            <span>COMPLIANCE FAQs (36)</span>
          </button>

          <button
            @click="statuteSubView = 'TEMPLATES'"
            class="px-3.5 sm:px-4 py-2 sm:py-2.5 font-bold cursor-pointer transition-all flex items-center gap-2 rounded-xs whitespace-nowrap shrink-0"
            :class="statuteSubView === 'TEMPLATES' ? 'bg-[#750d37] text-white shadow-lg ring-1 ring-white/20' : 'text-[#88888c] hover:text-white hover:bg-[#161619]'"
          >
            <span class="material-symbols-outlined text-sm">description</span>
            <span>COMPLIANCE TEMPLATES (17)</span>
          </button>
        </div>

        <!-- 44 SECTIONS VIEW -->
        <div v-if="statuteSubView === 'SECTIONS'" class="space-y-6">
          <!-- Search & Filter Controls -->
          <div class="industrial-card p-4 sm:p-5 bg-[#111113] border-[#1e1e20] space-y-4">
            <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <!-- Search Bar -->
              <div class="relative flex-1">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#88888c] text-sm">search</span>
                <input
                  ref="searchInputRef"
                  v-model="searchQuery"
                  type="text"
                  placeholder="Search by section number, keyword (e.g. consent, children, CCTV, penalty, hotel, employment)..."
                  class="w-full pl-9 pr-20 py-2.5 bg-[#0a0a0c] border border-[#27272a] text-white text-xs font-mono placeholder:text-[#88888c] focus:outline-none focus:border-[#750d37] rounded-xs"
                />
                <div class="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  <button
                    v-if="searchQuery"
                    @click="searchQuery = ''"
                    class="p-1 text-[#88888c] hover:text-white cursor-pointer"
                    title="Clear text"
                  >
                    <span class="material-symbols-outlined text-xs">close</span>
                  </button>
                  <kbd class="hidden sm:inline-block px-1.5 py-0.5 bg-[#161619] border border-[#27272a] text-[10px] font-mono text-[#88888c] rounded-xs">
                    Ctrl+K
                  </kbd>
                </div>
              </div>

              <!-- Clear Filter Button -->
              <button
                v-if="searchQuery || selectedChapterNum !== null"
                @click="clearStatuteFilters"
                class="px-3 py-2 text-xs font-mono text-[#88888c] hover:text-white border border-[#27272a] bg-[#0a0a0c] cursor-pointer rounded-xs shrink-0"
              >
                RESET FILTERS
              </button>
            </div>

            <div class="flex items-center justify-between text-[11px] font-mono text-[#88888c] pt-1 border-t border-[#1e1e20]">
              <span>FILTER BY CHAPTER:</span>
              <span class="text-[#3d8b5e] font-bold">SHOWING {{ filteredSections.length }} OF {{ DPDPA_SECTIONS.length }} SECTIONS</span>
            </div>

            <!-- Chapter Filter Pills -->
            <div class="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pb-1 text-[11px] font-mono">
              <button
                @click="selectedChapterNum = null"
                class="px-3 py-1 uppercase font-bold cursor-pointer whitespace-nowrap transition-colors rounded-xs shrink-0"
                :class="selectedChapterNum === null ? 'bg-[#750d37] text-white' : 'bg-[#0a0a0c] border border-[#1e1e20] text-[#88888c] hover:text-white'"
              >
                ALL CHAPTERS (44)
              </button>

              <button
                v-for="chap in DPDPA_CHAPTERS"
                :key="chap.num"
                @click="selectedChapterNum = chap.num"
                class="px-2.5 py-1 uppercase font-bold cursor-pointer whitespace-nowrap transition-colors rounded-xs shrink-0"
                :class="selectedChapterNum === chap.num ? 'bg-[#750d37] text-white' : 'bg-[#0a0a0c] border border-[#1e1e20] text-[#88888c] hover:text-white'"
              >
                CH {{ chap.num }}
              </button>
            </div>
          </div>

          <!-- Section List Results -->
          <div class="space-y-3">
            <div
              v-for="sec in filteredSections"
              :key="sec.num"
              class="industrial-card p-4 md:p-5 bg-[#0a0a0c] border-[#1e1e20] hover:border-[#750d37] transition-all space-y-4"
            >
              <!-- Card Header -->
              <div class="flex items-start justify-between gap-3">
                <div class="space-y-1">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="px-2 py-0.5 bg-[#750d37]/20 border border-[#750d37] text-white font-mono text-[10px] font-bold">
                      SECTION {{ sec.num }}
                    </span>
                    <span class="px-2 py-0.5 bg-[#161619] border border-[#27272a] text-[#88888c] font-mono text-[10px]">
                      CHAPTER {{ sec.chapterNum }}
                    </span>
                    <span class="px-2 py-0.5 bg-[#3d8b5e]/15 border border-[#3d8b5e]/40 text-[#3d8b5e] font-mono text-[10px]">
                      {{ sec.category }}
                    </span>
                  </div>
                  <h3 class="text-base font-black text-white uppercase">{{ sec.title }}</h3>
                </div>

                <!-- Quick Citation & Expand Controls -->
                <div class="flex items-center gap-2 shrink-0">
                  <button
                    @click="copyCitation(sec)"
                    class="p-1.5 bg-[#111113] border border-[#1e1e20] text-[#88888c] hover:text-white cursor-pointer rounded-xs"
                    title="Copy Citation"
                  >
                    <span class="material-symbols-outlined text-sm">content_copy</span>
                  </button>
                  <button
                    @click="toggleSection(sec.num)"
                    class="px-2.5 py-1.5 bg-[#111113] border border-[#1e1e20] text-[#4a7ebb] hover:text-white hover:border-[#4a7ebb] cursor-pointer rounded-xs text-xs font-mono font-bold flex items-center gap-1 transition-colors"
                    :title="expandedSections[sec.num] ? 'Collapse full text' : 'Read full statutory text'"
                  >
                    <span>{{ expandedSections[sec.num] ? 'COLLAPSE' : 'FULL STATUTE' }}</span>
                    <span class="material-symbols-outlined text-xs">{{ expandedSections[sec.num] ? 'expand_less' : 'expand_more' }}</span>
                  </button>
                </div>
              </div>

              <!-- Statutory Summary -->
              <div class="text-xs text-[#c8c8cc] leading-relaxed">
                <strong class="text-white font-mono uppercase text-[10px] block mb-0.5">Statutory Provision Summary:</strong>
                {{ sec.statutorySummary }}
              </div>

              <!-- Industry Context -->
              <div class="p-3 bg-[#111113] border-l-2 border-[#3d8b5e] text-xs text-[#e8e8ea] leading-relaxed">
                <strong class="text-[#3d8b5e] font-mono uppercase text-[10px] block mb-0.5">Real-World Industry Application:</strong>
                {{ sec.hospitalContext }}
              </div>

              <!-- EXPANDED IN-APP STATUTE VIEWER (AUTHENTIC VERBATIM DATA) -->
              <div v-if="expandedSections[sec.num]" class="space-y-4 pt-2 border-t border-[#1e1e20]">
                
                <!-- Full Verbatim Statutory Text -->
                <div class="p-4 bg-[#08080a] border border-[#27272a] rounded-xs space-y-2">
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <span class="font-mono text-[10px] text-[#3d8b5e] font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <span class="material-symbols-outlined text-xs">gavel</span>
                      <span>AUTHENTIC VERBATIM STATUTORY PROVISIONS (§{{ sec.num }})</span>
                    </span>
                    <button
                      @click="copyVerbatimText(sec)"
                      class="text-[10px] font-mono text-[#88888c] hover:text-white flex items-center gap-1 cursor-pointer bg-[#111113] px-2 py-0.5 border border-[#1e1e20] rounded-xs"
                    >
                      <span class="material-symbols-outlined text-xs">content_copy</span>
                      <span>COPY VERBATIM TEXT</span>
                    </button>
                  </div>
                  <div class="font-mono text-xs text-[#e8e8ea] leading-relaxed whitespace-pre-line bg-[#0a0a0c] p-3.5 border border-[#1e1e20] max-h-96 overflow-y-auto selection:bg-[#750d37] rounded-xs">
                    {{ sec.statutoryText }}
                  </div>
                </div>

                <!-- Official Statutory Illustrations (if present) -->
                <div v-if="sec.illustrations && sec.illustrations.length > 0" class="p-4 bg-[#14120c] border border-[#c49a3c]/50 rounded-xs space-y-2">
                  <span class="font-mono text-[10px] text-[#c49a3c] font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <span class="material-symbols-outlined text-xs">lightbulb</span>
                    <span>OFFICIAL STATUTORY ILLUSTRATIONS (GAZETTE NO. 25)</span>
                  </span>
                  <div class="space-y-2 text-xs">
                    <div
                      v-for="(ill, illIdx) in sec.illustrations"
                      :key="illIdx"
                      class="p-3 bg-[#0a0a0c] border border-[#c49a3c]/30 text-[#e8e8ea] leading-relaxed rounded-xs"
                    >
                      <span class="text-[#c49a3c] font-bold font-mono mr-1.5">Illustration {{ illIdx + 1 }}:</span>
                      {{ ill }}
                    </div>
                  </div>
                </div>

                <!-- Legal Interpretation & Core Principles (if present) -->
                <div v-if="sec.executiveSummary || (sec.keyPrinciples && sec.keyPrinciples.length > 0)" class="p-4 bg-[#0f141c] border border-[#4a7ebb]/40 rounded-xs space-y-2.5 text-xs">
                  <span class="font-mono text-[10px] text-[#4a7ebb] font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <span class="material-symbols-outlined text-xs">balance</span>
                    <span>LEGAL INTERPRETATION & CORE PRINCIPLES</span>
                  </span>
                  <p v-if="sec.executiveSummary" class="text-[#c8c8cc] leading-relaxed">
                    {{ sec.executiveSummary }}
                  </p>
                  <ul v-if="sec.keyPrinciples && sec.keyPrinciples.length > 0" class="space-y-1.5 pt-1 text-[#e8e8ea]">
                    <li v-for="(pr, pIdx) in sec.keyPrinciples" :key="pIdx" class="flex items-start gap-2">
                      <span class="text-[#4a7ebb] font-bold shrink-0">▸</span>
                      <span class="leading-relaxed">{{ pr }}</span>
                    </li>
                  </ul>
                  <div v-if="sec.applicableRules && sec.applicableRules.length > 0" class="pt-2 border-t border-[#1e1e20] flex flex-wrap items-center gap-2 text-[10px] font-mono">
                    <span class="text-[#88888c]">APPLICABLE DPDP RULES:</span>
                    <span v-for="(rule, rIdx) in sec.applicableRules" :key="rIdx" class="px-2 py-0.5 bg-[#161619] border border-[#27272a] text-[#4a7ebb] rounded-xs">
                      {{ rule }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Card Footer -->
              <div class="flex items-center justify-between pt-1 text-[10px] font-mono text-[#88888c]">
                <span>Official Gazette: {{ sec.gazetteRef }}</span>
                <button
                  @click="toggleSection(sec.num)"
                  class="text-[#3d8b5e] hover:text-white cursor-pointer flex items-center gap-1 transition-colors"
                >
                  <span>{{ expandedSections[sec.num] ? '▲ Collapse Verbatim Text' : '▼ Read Verbatim Clauses (' + (sec.statutoryText ? sec.statutoryText.length : 0) + ' chars)' }}</span>
                </button>
              </div>
            </div>

            <div v-if="filteredSections.length === 0" class="industrial-card p-12 text-center text-[#88888c] font-mono text-xs">
              NO SECTIONS MATCHING "{{ searchQuery }}". PLEASE TRY ANOTHER TERM.
            </div>
          </div>
        </div>

        <!-- 23 DPDP RULES 2025 VIEW -->
        <div v-else-if="statuteSubView === 'RULES'" class="space-y-6">
          <!-- Search Rules -->
          <div class="industrial-card p-5 bg-[#111113] border-[#1e1e20] space-y-4">
            <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div class="relative flex-1">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#88888c] text-sm">search</span>
                <input
                  v-model="searchRuleQuery"
                  type="text"
                  placeholder="Search across 23 DPDP Rules 2025 (e.g. notice, consent manager, security, breach, children, audit, digital office)..."
                  class="w-full pl-9 pr-12 py-2.5 bg-[#0a0a0c] border border-[#27272a] text-white text-xs font-mono placeholder:text-[#88888c] focus:outline-none focus:border-[#750d37] rounded-xs"
                />
                <button
                  v-if="searchRuleQuery"
                  @click="searchRuleQuery = ''"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-[#88888c] hover:text-white cursor-pointer"
                  title="Clear rule search"
                >
                  <span class="material-symbols-outlined text-xs">close</span>
                </button>
              </div>

              <div class="flex items-center gap-2 shrink-0">
                <span class="text-xs font-mono text-[#3d8b5e] font-bold">
                  SHOWING {{ filteredRules.length }} OF {{ DPDP_RULES_2025.length }} RULES
                </span>
                <button
                  v-if="searchRuleQuery"
                  @click="searchRuleQuery = ''"
                  class="px-3 py-2 text-xs font-mono text-[#88888c] hover:text-white border border-[#27272a] bg-[#0a0a0c] cursor-pointer rounded-xs"
                >
                  RESET
                </button>
              </div>
            </div>
          </div>

          <!-- Rules Cards List -->
          <div class="space-y-3">
            <div
              v-for="rule in filteredRules"
              :key="rule.ruleNum"
              class="industrial-card p-4 md:p-5 bg-[#0a0a0c] border-[#1e1e20] hover:border-[#750d37] transition-all space-y-3"
            >
              <div class="flex items-start justify-between gap-3">
                <div class="space-y-1">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="px-2 py-0.5 bg-[#750d37]/20 border border-[#750d37] text-white font-mono text-[10px] font-bold">
                      RULE {{ rule.ruleNum }}
                    </span>
                    <span class="px-2 py-0.5 bg-[#161619] border border-[#27272a] text-[#4a7ebb] font-mono text-[10px]">
                      STATUTORY MANDATE: {{ rule.statutorySection }}
                    </span>
                    <span class="px-2 py-0.5 bg-[#3d8b5e]/15 border border-[#3d8b5e]/40 text-[#3d8b5e] font-mono text-[10px]">
                      DPDP RULES 2025
                    </span>
                  </div>
                  <h3 class="text-base font-black text-white uppercase">{{ rule.title }}</h3>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                  <button
                    @click="copyRuleText(rule)"
                    class="p-1.5 bg-[#111113] border border-[#1e1e20] text-[#88888c] hover:text-white cursor-pointer rounded-xs"
                    title="Copy Rule Text"
                  >
                    <span class="material-symbols-outlined text-sm">content_copy</span>
                  </button>
                  <button
                    @click="toggleRule(rule.ruleNum)"
                    class="px-2.5 py-1.5 bg-[#111113] border border-[#1e1e20] text-[#4a7ebb] hover:text-white hover:border-[#4a7ebb] cursor-pointer rounded-xs text-xs font-mono font-bold flex items-center gap-1 transition-colors"
                  >
                    <span>{{ expandedRules[rule.ruleNum] ? 'COLLAPSE' : 'FULL RULE' }}</span>
                    <span class="material-symbols-outlined text-xs">{{ expandedRules[rule.ruleNum] ? 'expand_less' : 'expand_more' }}</span>
                  </button>
                </div>
              </div>

              <!-- Rule Text Preview or Full -->
              <div class="p-3.5 bg-[#08080a] border border-[#1e1e20] rounded-xs space-y-2">
                <div
                  class="font-mono text-xs text-[#e8e8ea] leading-relaxed whitespace-pre-line selection:bg-[#750d37]"
                  :class="expandedRules[rule.ruleNum] ? 'max-h-none' : 'line-clamp-3'"
                >
                  {{ rule.ruleText }}
                </div>
              </div>

              <div class="flex items-center justify-between pt-1 text-[10px] font-mono text-[#88888c]">
                <span>Notified under Act No. 22 of 2023</span>
                <button
                  @click="toggleRule(rule.ruleNum)"
                  class="text-[#3d8b5e] hover:text-white cursor-pointer flex items-center gap-1 transition-colors"
                >
                  <span>{{ expandedRules[rule.ruleNum] ? '▲ Collapse Rule Text' : '▼ Read Full Rule Provisions (' + rule.ruleText.length + ' chars)' }}</span>
                </button>
              </div>
            </div>

            <div v-if="filteredRules.length === 0" class="industrial-card p-12 text-center text-[#88888c] font-mono text-xs">
              NO DPDP RULES MATCHING "{{ searchRuleQuery }}". PLEASE TRY ANOTHER TERM.
            </div>
          </div>
        </div>

        <!-- 36 AUTHORITATIVE FAQs VIEW -->
        <div v-else-if="statuteSubView === 'FAQS'" class="space-y-6">
          <!-- Search & Category Filters -->
          <div class="industrial-card p-5 bg-[#111113] border-[#1e1e20] space-y-4">
            <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div class="relative flex-1">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#88888c] text-sm">search</span>
                <input
                  v-model="searchFaqQuery"
                  type="text"
                  placeholder="Search across 36 authoritative legal and compliance FAQs (e.g. consent, breach, penalty, child, DPO, auditor)..."
                  class="w-full pl-9 pr-12 py-2.5 bg-[#0a0a0c] border border-[#27272a] text-white text-xs font-mono placeholder:text-[#88888c] focus:outline-none focus:border-[#750d37] rounded-xs"
                />
                <button
                  v-if="searchFaqQuery"
                  @click="searchFaqQuery = ''"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-[#88888c] hover:text-white cursor-pointer"
                  title="Clear FAQ search"
                >
                  <span class="material-symbols-outlined text-xs">close</span>
                </button>
              </div>

              <div class="flex items-center gap-2 shrink-0">
                <span class="text-xs font-mono text-[#3d8b5e] font-bold">
                  SHOWING {{ filteredFaqs.length }} OF {{ DPDPA_FAQS.length }} FAQs
                </span>
                <button
                  v-if="searchFaqQuery || selectedFaqCategory !== 'ALL'"
                  @click="searchFaqQuery = ''; selectedFaqCategory = 'ALL'"
                  class="px-3 py-2 text-xs font-mono text-[#88888c] hover:text-white border border-[#27272a] bg-[#0a0a0c] cursor-pointer rounded-xs"
                >
                  RESET
                </button>
              </div>
            </div>

            <!-- Category Pills -->
            <div class="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pb-1 text-[11px] font-mono">
              <button
                v-for="cat in faqCategories"
                :key="cat"
                @click="selectedFaqCategory = cat"
                class="px-3 py-1 uppercase font-bold cursor-pointer whitespace-nowrap transition-colors rounded-xs shrink-0"
                :class="selectedFaqCategory === cat ? 'bg-[#750d37] text-white' : 'bg-[#0a0a0c] border border-[#1e1e20] text-[#88888c] hover:text-white'"
              >
                {{ cat }}
              </button>
            </div>
          </div>

          <!-- FAQ Cards List -->
          <div class="space-y-3">
            <div
              v-for="faq in filteredFaqs"
              :key="faq.id"
              class="industrial-card p-4 md:p-5 bg-[#0a0a0c] border-[#1e1e20] hover:border-[#750d37] transition-all space-y-3 cursor-pointer"
              @click="toggleFaq(faq.id)"
            >
              <div class="flex items-start justify-between gap-3">
                <div class="space-y-1.5">
                  <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 bg-[#750d37]/20 border border-[#750d37] text-white font-mono text-[10px] font-bold">
                      Q #{{ faq.id }}
                    </span>
                    <span class="px-2 py-0.5 bg-[#161619] border border-[#27272a] text-[#4a7ebb] font-mono text-[10px]">
                      {{ faq.category }}
                    </span>
                  </div>
                  <h3 class="text-sm md:text-base font-bold text-white leading-snug">
                    {{ faq.question }}
                  </h3>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                  <button
                    @click.stop="copyFaq(faq)"
                    class="p-1.5 bg-[#111113] border border-[#1e1e20] text-[#88888c] hover:text-white cursor-pointer rounded-xs"
                    title="Copy FAQ Q&A"
                  >
                    <span class="material-symbols-outlined text-sm">content_copy</span>
                  </button>
                  <span class="material-symbols-outlined text-sm text-[#4a7ebb]">
                    {{ expandedFaqs[faq.id] ? 'expand_less' : 'expand_more' }}
                  </span>
                </div>
              </div>

              <!-- Answer Container -->
              <div
                v-if="expandedFaqs[faq.id]"
                class="p-4 bg-[#111113] border-l-2 border-[#3d8b5e] text-xs text-[#e8e8ea] leading-relaxed whitespace-pre-line rounded-xs space-y-2"
              >
                {{ faq.answer }}
              </div>
            </div>

            <div v-if="filteredFaqs.length === 0" class="industrial-card p-12 text-center text-[#88888c] font-mono text-xs">
              NO FAQs MATCHING "{{ searchFaqQuery }}". PLEASE TRY ANOTHER TERM.
            </div>
          </div>
        </div>

        <!-- ═══════════════════════════════════════════════════════════════ -->
        <!-- 17 COMPLIANCE TEMPLATES VIEW (POLICIES, AGREEMENTS, FORMS, ETC) -->
        <!-- ═══════════════════════════════════════════════════════════════ -->
        <div v-else-if="statuteSubView === 'TEMPLATES'" class="space-y-6">
          <!-- Templates Header Card -->
          <div class="industrial-card p-4 sm:p-6 bg-[#111113] border-[#750d37] space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-[#750d37] text-lg">folder_special</span>
                <span class="font-mono text-xs text-[#750d37] font-bold tracking-widest uppercase">
                  STATUTORY COMPLIANCE TEMPLATES & REPOSITORY
                </span>
              </div>
              <span class="px-2.5 py-1 bg-[#3d8b5e]/15 border border-[#3d8b5e] text-[#3d8b5e] font-mono text-[10px] font-bold uppercase tracking-widest">
                17 STATUTORY DOCUMENTS
              </span>
            </div>
            <h3 class="text-lg md:text-xl font-black text-white uppercase">
              DPDP ACT 2023 & RULES 2025 COMPLIANCE TEMPLATES
            </h3>
            <p class="text-xs text-[#c8c8cc] leading-relaxed max-w-4xl">
              Turnkey statutory templates covering corporate policies, processor contracts, data principal rights forms, impact assessments, and breach notifications. Inspect individual legal clauses or view the complete turnkey text ready to copy.
            </p>

            <!-- Category Filter Tabs -->
            <div class="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pt-2 border-t border-[#1e1e20]">
              <button
                v-for="catTab in templateCategoryTabs"
                :key="catTab.id"
                @click="selectedTemplateCategory = catTab.id"
                class="px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer rounded-xs flex items-center gap-1.5 shrink-0"
                :class="selectedTemplateCategory === catTab.id ? 'bg-[#750d37] text-white shadow-md' : 'bg-[#0a0a0c] text-[#88888c] hover:text-white border border-[#1e1e20]'"
              >
                <span>{{ catTab.label }}</span>
                <span class="text-[10px] opacity-75 font-mono">({{ catTab.count }})</span>
              </button>
            </div>
          </div>

          <!-- Search & Filter Controls -->
          <div class="industrial-card p-3.5 sm:p-4 bg-[#111113] border-[#1e1e20] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div class="relative flex-1">
              <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#88888c] text-sm">search</span>
              <input
                v-model="searchTemplateQuery"
                type="text"
                placeholder="Search templates by title, section (e.g. §8, §9, §11, §16), sector, or clause..."
                class="w-full pl-9 pr-10 py-2 bg-[#0a0a0c] border border-[#27272a] text-white text-xs font-mono placeholder:text-[#88888c] focus:outline-none focus:border-[#750d37] rounded-xs"
              />
              <button
                v-if="searchTemplateQuery"
                @click="searchTemplateQuery = ''"
                class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#88888c] hover:text-white text-xs cursor-pointer font-mono"
              >
                CLEAR
              </button>
            </div>
            <div class="font-mono text-xs text-[#88888c] shrink-0 text-right">
              SHOWING <span class="text-white font-bold">{{ filteredTemplates.length }}</span> OF 17 TEMPLATES
            </div>
          </div>

          <!-- Template Cards Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
            <div
              v-for="tpl in filteredTemplates"
              :key="tpl.id"
              class="industrial-card p-4 sm:p-5 bg-[#111113] border-[#1e1e20] hover:border-[#750d37] transition-all flex flex-col justify-between space-y-4"
            >
              <div class="space-y-3">
                <!-- Badges Row -->
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-1.5 font-mono text-[10px] font-bold">
                    <span
                      class="px-2 py-0.5 border uppercase tracking-wider rounded-xs"
                      :class="getCategoryColor(tpl.category).badge"
                    >
                      {{ tpl.category }}
                    </span>
                    <span class="px-2 py-0.5 bg-[#0a0a0c] border border-[#1e1e20] text-[#c8c8cc] uppercase">
                      {{ tpl.statutoryRef }}
                    </span>
                  </div>
                  <span class="px-2 py-0.5 bg-[#161619] border border-[#27272a] text-[#88888c] font-mono text-[10px] uppercase font-bold">
                    SECTOR: {{ tpl.targetSector }}
                  </span>
                </div>

                <!-- Title & Purpose -->
                <div>
                  <h4 class="text-base font-bold text-white leading-snug">
                    {{ tpl.title }}
                  </h4>
                  <p class="text-xs text-[#a0a0a4] mt-1.5 leading-relaxed">
                    {{ tpl.purpose }}
                  </p>
                </div>

                <!-- Mandatory For -->
                <div class="p-2.5 bg-[#0a0a0c] border border-[#1e1e20] rounded-xs font-mono text-[11px] space-y-1">
                  <div class="text-[10px] text-[#750d37] font-bold tracking-wider uppercase">
                    STATUTORY APPLICABILITY
                  </div>
                  <div class="text-[#c8c8cc] leading-relaxed">
                    {{ tpl.mandatoryFor }}
                  </div>
                </div>

                <!-- Key Clauses Preview (Collapsible Accordion) -->
                <div v-if="tpl.keyClauses && tpl.keyClauses.length > 0" class="pt-1">
                  <button
                    @click="toggleTemplateClauses(tpl.id)"
                    class="w-full flex items-center justify-between p-2 bg-[#161619] border border-[#27272a] text-left font-mono text-xs text-[#c8c8cc] hover:text-white transition-colors cursor-pointer rounded-xs"
                  >
                    <span class="flex items-center gap-1.5 font-bold">
                      <span class="material-symbols-outlined text-xs text-[#750d37]">gavel</span>
                      <span>KEY STATUTORY CLAUSES ({{ tpl.keyClauses.length }})</span>
                    </span>
                    <span class="material-symbols-outlined text-sm">
                      {{ expandedTemplateClauses[tpl.id] ? 'expand_less' : 'expand_more' }}
                    </span>
                  </button>

                  <div
                    v-if="expandedTemplateClauses[tpl.id]"
                    class="mt-2 space-y-2 p-3 bg-[#0a0a0c] border border-[#1e1e20] rounded-xs text-xs"
                  >
                    <div
                      v-for="clause in tpl.keyClauses"
                      :key="clause.number"
                      class="border-b border-[#161619] pb-2 last:border-b-0 last:pb-0 space-y-1"
                    >
                      <div class="font-mono text-[11px] text-[#e8e8ea] font-bold flex items-center gap-1.5">
                        <span class="text-[#750d37]">{{ clause.number }}</span>
                        <span>{{ clause.title }}</span>
                      </div>
                      <p class="text-[11px] text-[#a0a0a4] leading-relaxed">
                        {{ clause.clauseText }}
                      </p>
                      <div v-if="clause.guidanceNote" class="font-mono text-[10px] text-[#3d8b5e]">
                        ✓ {{ clause.guidanceNote }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Action Bar -->
              <div class="pt-3 border-t border-[#1e1e20] flex flex-wrap items-center justify-between gap-2">
                <button
                  @click="openTemplateViewer(tpl)"
                  class="industrial-btn industrial-btn-primary px-3 py-2 text-xs font-bold cursor-pointer flex items-center gap-1.5"
                >
                  <span class="material-symbols-outlined text-sm">visibility</span>
                  <span>VIEW FULL TEMPLATE</span>
                </button>

                <div class="flex items-center gap-1.5">
                  <button
                    @click="copyTemplateText(tpl)"
                    class="industrial-btn industrial-btn-outline px-3 py-2 text-xs font-bold cursor-pointer flex items-center gap-1.5"
                    :class="copiedTemplateId === tpl.id ? '!border-[#3d8b5e] !text-[#3d8b5e]' : ''"
                  >
                    <span class="material-symbols-outlined text-sm">
                      {{ copiedTemplateId === tpl.id ? 'check' : 'content_copy' }}
                    </span>
                    <span>{{ copiedTemplateId === tpl.id ? 'COPIED' : 'COPY TEXT' }}</span>
                  </button>

                  <button
                    @click="downloadTemplateDoc(tpl)"
                    class="p-2 bg-[#0a0a0c] border border-[#27272a] hover:border-[#750d37] text-[#a0a0a4] hover:text-white transition-colors cursor-pointer rounded-xs"
                    title="Download template as Markdown (.md)"
                  >
                    <span class="material-symbols-outlined text-sm">download</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-if="filteredTemplates.length === 0" class="industrial-card p-12 text-center text-[#88888c] font-mono text-xs space-y-3">
            <span class="material-symbols-outlined text-4xl text-[#750d37]">search_off</span>
            <p>NO COMPLIANCE TEMPLATES MATCHING "{{ searchTemplateQuery }}".</p>
            <button
              @click="searchTemplateQuery = ''; selectedTemplateCategory = 'ALL'"
              class="industrial-btn industrial-btn-outline px-4 py-2 text-xs font-bold cursor-pointer"
            >
              RESET SEARCH FILTERS
            </button>
          </div>
        </div>
      </div>

      <!-- BOTTOM BANNER: ENTERPRISE SURVEILLANCE & NABH COMPLIANCE -->
      <section class="industrial-card p-4.5 sm:p-6 md:p-8 bg-gradient-to-r from-[#111113] to-[#161619] border-[#3d8b5e] flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#3d8b5e]">security</span>
            <span class="font-mono text-xs text-[#3d8b5e] font-bold uppercase">NEED CCTV PRIVACY & CROSS-SECTOR SURVEILLANCE AI?</span>
          </div>
          <h3 class="text-lg md:text-xl font-black text-white uppercase">SHADOWVERSE: SOVEREIGN CCTV VISION AI & DPDPA GOVERNANCE</h3>
          <p class="text-xs text-[#c8c8cc] max-w-2xl leading-relaxed">
            Deploy on-premise biometric redaction, restricted zone breach alerts, employee attendance verification, and customer privacy shields across existing camera hardware. Zero public cloud dependencies.
          </p>
        </div>

        <button
          @click="router.push('/shadowwatch')"
          class="industrial-btn industrial-btn-primary px-6 py-3 font-bold text-xs uppercase tracking-wider shrink-0"
        >
          EXPLORE SHADOWWATCH
        </button>
      </section>
    </main>

    <!-- Global Contact Bar & Footer -->
    <ContactBar />
    <FooterSection
      @open-privacy="showPrivacyModal = true"
      @open-terms="showTermsModal = true"
      @open-dpdp-portal="router.push('/dpdp-portal')"
    />

    <!-- Toast Notifications -->
    <IndustrialToast />

    <!-- Async Modals -->
    <GoogleSignInModal v-if="showSignInModal" @close="showSignInModal = false" />
    <PrivacyPolicyModal v-if="showPrivacyModal" @close="showPrivacyModal = false" />
    <TermsModal v-if="showTermsModal" @close="showTermsModal = false" />
    <DpdpPortalModal v-if="showDpdpPortalModal" @close="showDpdpPortalModal = false" />
    <ScalabilityModal v-if="showScalabilityModal" @close="showScalabilityModal = false" />

    <!-- Full Template Viewer Modal -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="activeModalTemplate"
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xs"
        @click.self="closeTemplateViewer"
      >
        <div class="industrial-card w-full max-w-4xl max-h-[90vh] bg-[#0a0a0c] border-2 border-[#750d37] shadow-2xl flex flex-col overflow-hidden rounded-xs">
          <!-- Modal Header -->
          <div class="p-4 sm:p-5 bg-[#111113] border-b border-[#1e1e20] flex items-center justify-between gap-4 shrink-0">
            <div class="space-y-1 min-w-0">
              <div class="flex items-center gap-2 font-mono text-[10px] font-bold">
                <span
                  class="px-2 py-0.5 border uppercase tracking-wider rounded-xs"
                  :class="getCategoryColor(activeModalTemplate.category).badge"
                >
                  {{ activeModalTemplate.category }}
                </span>
                <span class="text-[#88888c] truncate">
                  {{ activeModalTemplate.statutoryRef }}
                </span>
              </div>
              <h3 class="text-sm sm:text-base font-black text-white uppercase truncate">
                {{ activeModalTemplate.title }}
              </h3>
            </div>

            <!-- Modal Action Buttons -->
            <div class="flex items-center gap-2 shrink-0">
              <button
                @click="copyTemplateText(activeModalTemplate)"
                class="industrial-btn industrial-btn-primary px-3 py-1.5 text-xs font-bold cursor-pointer flex items-center gap-1.5"
              >
                <span class="material-symbols-outlined text-sm">content_copy</span>
                <span class="hidden sm:inline">COPY TEMPLATE</span>
              </button>

              <button
                @click="downloadTemplateDoc(activeModalTemplate)"
                class="industrial-btn industrial-btn-outline px-3 py-1.5 text-xs font-bold cursor-pointer flex items-center gap-1.5"
              >
                <span class="material-symbols-outlined text-sm">download</span>
                <span class="hidden sm:inline">DOWNLOAD</span>
              </button>

              <button
                @click="closeTemplateViewer"
                class="p-1.5 text-[#88888c] hover:text-white hover:bg-[#161619] transition-colors cursor-pointer rounded-xs"
                title="Close Viewer (Esc)"
              >
                <span class="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
          </div>

          <!-- Modal Document Text Content -->
          <div class="p-5 sm:p-8 overflow-y-auto flex-1 font-mono text-xs sm:text-[13px] text-[#f0f0f4] leading-relaxed whitespace-pre-wrap selection:bg-[#750d37] selection:text-white bg-[#0a0a0c]">
            {{ activeModalTemplate.fullTemplateText }}
          </div>

          <!-- Modal Footer -->
          <div class="p-3 bg-[#111113] border-t border-[#1e1e20] flex items-center justify-between text-[11px] font-mono text-[#88888c] shrink-0">
            <span>PRESS ESC TO CLOSE</span>
            <span>READY TO FILL & CUSTOMIZE FOR YOUR ENTITY</span>
          </div>
        </div>
      </div>
    </transition>

    <!-- Personal Data Detail Modal -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="activeModalPersonalData"
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xs"
        @click.self="activeModalPersonalData = null"
      >
        <div class="industrial-card w-full max-w-2xl max-h-[90vh] bg-[#0a0a0c] border-2 border-[#4a7ebb] shadow-2xl flex flex-col overflow-hidden rounded-xs">
          <!-- Modal Header -->
          <div class="p-4 sm:p-5 bg-[#111113] border-b border-[#1e1e20] flex items-center justify-between gap-4 shrink-0">
            <div class="space-y-1 min-w-0">
              <div class="flex items-center gap-2 font-mono text-[10px] font-bold">
                <span class="px-2 py-0.5 border uppercase tracking-wider rounded-xs bg-[#4a7ebb]/15 border-[#4a7ebb] text-[#4a7ebb]">
                  {{ activeModalPersonalData.categoryLabel }}
                </span>
                <span
                  class="px-2 py-0.5 border uppercase tracking-wider rounded-xs font-bold"
                  :class="{
                    'bg-[#3d8b5e]/20 text-[#3d8b5e] border-[#3d8b5e]/40': activeModalPersonalData.isPersonalData === 'YES' && activeModalPersonalData.category !== 'CHILDREN',
                    'bg-[#8b5cf6]/20 text-[#c084fc] border-[#8b5cf6]/40': activeModalPersonalData.category === 'CHILDREN',
                    'bg-[#71717a]/20 text-[#a1a1aa] border-[#71717a]/40': activeModalPersonalData.isPersonalData === 'NO',
                  }"
                >
                  {{ activeModalPersonalData.statusBadge }}
                </span>
              </div>
              <h3 class="text-base sm:text-lg font-black text-white uppercase truncate">
                {{ activeModalPersonalData.dataPoint }}
              </h3>
            </div>

            <div class="flex items-center gap-2 shrink-0">
              <button
                @click="copyPersonalDataNote(activeModalPersonalData)"
                class="industrial-btn industrial-btn-primary px-3 py-1.5 text-xs font-bold cursor-pointer flex items-center gap-1.5"
              >
                <span class="material-symbols-outlined text-sm">content_copy</span>
                <span class="hidden sm:inline">COPY NOTE</span>
              </button>
              <button
                @click="activeModalPersonalData = null"
                class="p-1.5 text-[#88888c] hover:text-white hover:bg-[#161619] transition-colors cursor-pointer rounded-xs"
                title="Close (Esc)"
              >
                <span class="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
          </div>

          <!-- Content Body -->
          <div class="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4 text-xs">
            <!-- Statutory Provision & Risk Level -->
            <div class="grid grid-cols-2 gap-3">
              <div class="p-3 bg-[#111113] border border-[#1e1e20] rounded-xs">
                <span class="text-[10px] font-mono text-[#88888c] uppercase font-bold block mb-1">STATUTORY CITATION:</span>
                <span class="font-mono text-xs font-bold text-white">{{ activeModalPersonalData.statutoryRef }}</span>
              </div>
              <div class="p-3 bg-[#111113] border border-[#1e1e20] rounded-xs">
                <span class="text-[10px] font-mono text-[#88888c] uppercase font-bold block mb-1">RISK LEVEL:</span>
                <span
                  class="font-mono text-xs font-bold uppercase"
                  :class="{
                    'text-[#c44a4a]': activeModalPersonalData.riskLevel === 'CRITICAL',
                    'text-[#c49a3c]': activeModalPersonalData.riskLevel === 'HIGH',
                    'text-[#4a7ebb]': activeModalPersonalData.riskLevel === 'MEDIUM',
                    'text-[#88888c]': activeModalPersonalData.riskLevel === 'EXEMPT',
                  }"
                >
                  {{ activeModalPersonalData.riskLevel }} RISK
                </span>
              </div>
            </div>

            <!-- Legal Basis -->
            <div class="p-3.5 bg-[#161619] border-l-4 border-[#4a7ebb] space-y-1">
              <span class="text-[10px] font-mono uppercase text-[#4a7ebb] font-bold block">STATUTORY LEGAL BASIS:</span>
              <p class="text-white leading-relaxed">{{ activeModalPersonalData.legalBasis }}</p>
            </div>

            <!-- Identifiability Reason -->
            <div class="p-3.5 bg-[#111113] border border-[#1e1e20] space-y-1">
              <span class="text-[10px] font-mono uppercase text-[#3d8b5e] font-bold block">WHY IT IDENTIFIES AN INDIVIDUAL:</span>
              <p class="text-[#e8e8ea] leading-relaxed">{{ activeModalPersonalData.identifiabilityReason }}</p>
            </div>

            <!-- Real-World Scenario -->
            <div class="p-3.5 bg-[#111113] border border-[#1e1e20] space-y-1">
              <span class="text-[10px] font-mono uppercase text-[#88888c] font-bold block">REAL-WORLD BUSINESS CONTEXT:</span>
              <p class="text-[#c8c8cc] leading-relaxed">{{ activeModalPersonalData.realWorldScenario }}</p>
            </div>

            <!-- Compliance Rule -->
            <div class="p-3.5 bg-[#180e12] border border-[#750d37]/50 space-y-1">
              <span class="text-[10px] font-mono uppercase text-[#750d37] font-bold block">MANDATORY FIDUCIARY COMPLIANCE RULE:</span>
              <p class="text-[#fca5a5] leading-relaxed">{{ activeModalPersonalData.complianceRule }}</p>
            </div>
          </div>

          <!-- Modal Footer -->
          <div class="p-3 bg-[#111113] border-t border-[#1e1e20] flex items-center justify-between text-[11px] font-mono text-[#88888c] shrink-0">
            <span>PRESS ESC TO CLOSE</span>
            <span class="text-white/80">ACT NO. 22 OF 2023 · SECTION 2(t) & SECTION 3</span>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>
