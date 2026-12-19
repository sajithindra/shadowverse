<script setup lang="ts">
import { defineAsyncComponent, ref } from 'vue'
import { useRouter } from 'vue-router'
import ContactBar from '../components/ContactBar.vue'
import FooterSection from '../components/FooterSection.vue'
import HeaderNav from '../components/HeaderNav.vue'
import IndustrialToast from '../components/IndustrialToast.vue'

const PrivacyPolicyModal = defineAsyncComponent(() => import('../components/PrivacyPolicyModal.vue'))
const TermsModal = defineAsyncComponent(() => import('../components/TermsModal.vue'))
const DpdpPortalModal = defineAsyncComponent(() => import('../components/DpdpPortalModal.vue'))
const GoogleSignInModal = defineAsyncComponent(() => import('../components/GoogleSignInModal.vue'))
const ScalabilityModal = defineAsyncComponent(() => import('../components/ScalabilityModal.vue'))

const router = useRouter()

const showSignInModal = ref(false)
const showPrivacyModal = ref(false)
const showTermsModal = ref(false)
const showDpdpPortalModal = ref(false)
const showScalabilityModal = ref(false)

interface DecisionStage {
  step: string
  title: string
  icon: string
  accent: string
  description: string
}

const decisionLoop: DecisionStage[] = [
  {
    step: '01',
    title: 'OBSERVE',
    icon: 'visibility',
    accent: '#38BDF8',
    description:
      'Continuously reads live RTSP camera feeds on your local GPU — tracking people, PPE, vehicles, restricted zones, and equipment state in real time.',
  },
  {
    step: '02',
    title: 'REASON',
    icon: 'psychology',
    accent: '#A5B4FC',
    description:
      'Evaluates context, time schedules, role permissions, and multi-camera timelines to separate genuine threats or safety violations from false alarms.',
  },
  {
    step: '03',
    title: 'DECIDE',
    icon: 'alt_route',
    accent: '#E5B869',
    description:
      'Autonomously selects the right operational response based on your policy — without waiting for a human operator to notice a screen.',
  },
  {
    step: '04',
    title: 'ACT',
    icon: 'bolt',
    accent: '#2DD4BF',
    description:
      'Executes actions automatically: triggers alarms or door interlocks, logs tamper-evident evidence, notifies supervisors, and updates ERP/HIS/BMS systems.',
  },
]

interface AutonomousCapability {
  title: string
  category: string
  icon: string
  accent: string
  autonomousAction: string
  summary: string
}

const autonomousCapabilities: AutonomousCapability[] = [
  {
    title: 'PPE & Workplace Safety Enforcement',
    category: 'INDUSTRIAL SAFETY',
    icon: 'engineering',
    accent: '#E5B869',
    autonomousAction: 'Halts entry / alerts floor supervisor in < 1 sec',
    summary:
      'Detects missing helmets, vests, gloves, or unsafe proximity to active machinery and triggers immediate local alerts or gate interlocks.',
  },
  {
    title: 'Intrusion & Perimeter Lockdown',
    category: 'PHYSICAL SECURITY',
    icon: 'shield_lock',
    accent: '#FB7185',
    autonomousAction: 'Locks doors, spotlights feed & dispatches guard',
    summary:
      'Identifies unauthorized after-hours entry, tailgating, or perimeter breaches and autonomously secures access zones while alerting security.',
  },
  {
    title: 'Theft, Shrinkage & Loitering Prevention',
    category: 'RETAIL & WAREHOUSE',
    icon: 'inventory_2',
    accent: '#38BDF8',
    autonomousAction: 'Flags POS/bay event & seals SHA-256 clip',
    summary:
      'Correlates loading bay, stockroom, and checkout activity to catch pilferage or suspicious tampering and preserves court-ready clips.',
  },
  {
    title: 'SOP, Queue & Operations Automation',
    category: 'AUTONOMOUS WORKFLOWS',
    icon: 'smart_toy',
    accent: '#2DD4BF',
    autonomousAction: 'Pushes webhook/API ticket to ERP, HIS or BMS',
    summary:
      'Monitors bottlenecks, blocked fire exits, unattended spills, or fall emergencies and automatically creates action tickets for the right team.',
  },
]

interface AdvantageItem {
  title: string
  metric: string
  detail: string
  accent: string
}

const advantages: AdvantageItem[] = [
  {
    title: 'Autonomous Action, Not Passive Recording',
    metric: 'ZERO HUMAN DELAY',
    detail:
      'Traditional CCTV only records crimes or accidents so you can watch them later. ShadowVision AI agents make decisions and act the moment an event begins.',
    accent: '#A5B4FC',
  },
  {
    title: '24/7 Vigilance With Zero Operator Fatigue',
    metric: '100% UPTIME',
    detail:
      'Human guards miss critical events after 20 minutes of watching camera walls. AI agents inspect every frame across every camera simultaneously, day and night.',
    accent: '#38BDF8',
  },
  {
    title: '100% On-Premise & DPDP Act 2023 Sovereign',
    metric: 'ZERO CLOUD EGRESS',
    detail:
      'All inference, decision-making, and video processing stay inside your building on your own GPU or Edge Data Center — zero external cloud uploads or bandwidth bills.',
    accent: '#2DD4BF',
  },
  {
    title: 'Works With Any Existing RTSP Camera',
    metric: 'NO HARDWARE LOCK-IN',
    detail:
      'Pairs natively with ShadowWatch DPU and your existing IP cameras, NVRs, and access controllers — no need to rip and replace your camera infrastructure.',
    accent: '#E5B869',
  },
]

function handleOpenScalability() {
  router.push('/scalability/1')
}
</script>

<template>
  <div class="sv-page flex flex-col">
    <HeaderNav
      @openDpdpPortal="showDpdpPortalModal = true"
      @openSignIn="showSignInModal = true"
    />

    <main id="main-content" class="flex-1 pt-18 md:pt-24 pb-28 xl:pb-16">
      <!-- HERO SECTION -->
      <section class="py-10 sm:py-14 md:py-20 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#26262C] bg-gradient-to-b from-[#101012] via-[#0A0A0C] to-[#0A0A0C]">
        <div class="w-full space-y-6">
          <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
            <router-link to="/" class="text-[#8992AA] hover:text-white transition-colors">HOME</router-link>
            <span class="text-[#8992AA]">/</span>
            <span class="text-[#A5B4FC] font-bold">SHADOWVISION AI</span>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-1 bg-[#A5B4FC]/15 border border-[#A5B4FC]/50 text-[#A5B4FC] font-mono text-xs font-bold uppercase tracking-wider">
              AUTONOMOUS VISION AI AGENTS
            </span>
            <span class="px-2.5 py-1 bg-[#2DD4BF]/15 border border-[#2DD4BF]/50 text-[#2DD4BF] font-mono text-xs font-bold uppercase tracking-wider">
              100% ON-PREMISE · ZERO CLOUD
            </span>
          </div>

          <div class="space-y-3 max-w-4xl">
            <h1 class="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white tracking-tight leading-[1.08]">
              SHADOWVISION AI — AUTONOMOUS VISION AGENTS THAT ACT FOR YOU
            </h1>
            <p class="text-sm sm:text-base md:text-lg text-[#D1D7E8] leading-relaxed max-w-3xl">
              Stop paying people to stare at camera walls—or finding out about theft and safety failures hours too late.
              ShadowVision AI deploys <strong class="text-white">autonomous decision-making Vision AI agents</strong> on your local server or Edge Data Center to watch every feed, decide what matters, and execute real-world actions automatically.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#shadowvision-pricing"
              class="inline-flex items-center gap-2 px-5 py-3 bg-[#A5B4FC] hover:bg-white text-[#0A0A0C] font-mono text-xs sm:text-sm font-black uppercase transition-colors"
            >
              <span class="material-symbols-outlined text-base">payments</span>
              <span>VIEW PRICING (₹7,000/CAM · ₹10L/EDC)</span>
            </a>
            <router-link
              to="/shadowwatch"
              class="inline-flex items-center gap-2 px-5 py-3 bg-[#101012] hover:bg-[#17171B] text-white border border-[#26262C] font-mono text-xs sm:text-sm font-bold uppercase transition-colors"
            >
              <span class="material-symbols-outlined text-base text-[#38BDF8]">visibility</span>
              <span>EXPLORE SHADOWWATCH DPU</span>
            </router-link>
          </div>
        </div>
      </section>

      <!-- HOW AUTONOMOUS DECISION-MAKING WORKS -->
      <section class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#26262C] bg-[#0A0A0C]">
        <div class="w-full space-y-6">
          <div class="max-w-3xl space-y-1.5">
            <div class="section-tag text-xs font-bold text-[#38BDF8] font-mono">// AUTONOMOUS DECISION LOOP</div>
            <h2 class="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
              HOW SHADOWVISION AI AGENTS MAKE DECISIONS
            </h2>
            <p class="text-sm sm:text-base text-[#B8C0D9] leading-relaxed">
              Unlike passive object detectors that only draw boxes, ShadowVision AI runs a closed-loop autonomous agent pipeline on your local GPU.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              v-for="stage in decisionLoop"
              :key="stage.step"
              class="industrial-card p-5 bg-[#101012] border border-[#26262C] space-y-3"
            >
              <div class="flex items-center justify-between">
                <span class="font-mono text-xs font-black px-2 py-0.5 border" :style="{ color: stage.accent, borderColor: `${stage.accent}55` }">
                  STEP {{ stage.step }}
                </span>
                <span class="material-symbols-outlined text-2xl" :style="{ color: stage.accent }">{{ stage.icon }}</span>
              </div>
              <h3 class="font-mono text-base font-black text-white uppercase">{{ stage.title }}</h3>
              <p class="text-sm text-[#D1D7E8] leading-relaxed">{{ stage.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- WHAT THE AGENTS DO FOR YOU -->
      <section class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#26262C] bg-[#101012]">
        <div class="w-full space-y-6">
          <div class="max-w-3xl space-y-1.5">
            <div class="section-tag text-xs font-bold text-[#2DD4BF] font-mono">// AUTONOMOUS CAPABILITIES</div>
            <h2 class="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
              WHAT SHADOWVISION AI DOES FOR YOU AUTOMATICALLY
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div
              v-for="cap in autonomousCapabilities"
              :key="cap.title"
              class="industrial-card p-5 sm:p-6 bg-[#0A0A0C] border border-[#26262C] space-y-3"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-xs font-bold uppercase" :style="{ color: cap.accent }">{{ cap.category }}</span>
                <span class="material-symbols-outlined text-xl" :style="{ color: cap.accent }">{{ cap.icon }}</span>
              </div>
              <h3 class="text-lg font-black text-white uppercase">{{ cap.title }}</h3>
              <p class="text-sm text-[#D1D7E8] leading-relaxed">{{ cap.summary }}</p>
              <div class="pt-2 border-t border-[#26262C] font-mono text-xs flex items-center gap-2" :style="{ color: cap.accent }">
                <span class="material-symbols-outlined text-sm">bolt</span>
                <span>AUTONOMOUS ACTION: {{ cap.autonomousAction }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ADVANTAGES -->
      <section class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#26262C] bg-[#0A0A0C]">
        <div class="w-full space-y-6">
          <div class="max-w-3xl space-y-1.5">
            <div class="section-tag text-xs font-bold text-[#E5B869] font-mono">// WHY SHADOWVISION AI</div>
            <h2 class="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
              KEY ADVANTAGES OVER TRADITIONAL CCTV & CLOUD AI
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div
              v-for="adv in advantages"
              :key="adv.title"
              class="industrial-card p-5 sm:p-6 bg-[#101012] border border-[#26262C] space-y-2.5"
            >
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-base sm:text-lg font-black text-white">{{ adv.title }}</h3>
                <span class="font-mono text-[11px] font-bold px-2 py-0.5 border shrink-0" :style="{ color: adv.accent, borderColor: `${adv.accent}55` }">
                  {{ adv.metric }}
                </span>
              </div>
              <p class="text-sm text-[#D1D7E8] leading-relaxed">{{ adv.detail }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- PRICING -->
      <section id="shadowvision-pricing" class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#26262C] bg-[#101012]">
        <div class="w-full space-y-6">
          <div class="max-w-3xl space-y-1.5">
            <div class="section-tag text-xs font-bold text-[#A5B4FC] font-mono">// SIMPLE ANNUAL PRICING</div>
            <h2 class="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
              SHADOWVISION AI PRICING
            </h2>
            <p class="text-sm sm:text-base text-[#B8C0D9] leading-relaxed">
              Choose per-camera pricing for small industries, or flat per-EDC licensing for large multi-camera facilities. Prices exclude 18% GST.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <!-- Small Industries Plan -->
            <div class="industrial-card p-6 sm:p-8 bg-[#0A0A0C] border border-[#38BDF8]/50 flex flex-col justify-between gap-6">
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <span class="font-mono text-xs font-bold uppercase text-[#38BDF8]">SMALL INDUSTRIES PLAN</span>
                  <span class="px-2.5 py-0.5 bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#38BDF8] font-mono text-[11px] font-bold uppercase">
                    PER CAMERA
                  </span>
                </div>
                <div>
                  <div class="font-mono text-3xl sm:text-4xl font-black text-white">
                    ₹7,000 <span class="text-sm font-normal text-[#8992AA]">/ camera / annum</span>
                  </div>
                  <p class="text-sm text-[#D1D7E8] mt-2 leading-relaxed">
                    Designed for small factories, workshops, retail stores, warehouses, and clinics automating specific high-risk cameras.
                  </p>
                </div>
                <ul class="space-y-2.5 text-sm text-[#D1D7E8] pt-2 border-t border-[#26262C]">
                  <li class="flex items-start gap-2">
                    <span class="text-[#38BDF8] font-bold">✓</span>
                    <span>Pay only for the cameras running autonomous Vision AI agents</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <span class="text-[#38BDF8] font-bold">✓</span>
                    <span>Safety PPE, intrusion, theft &amp; restricted-zone decision agents</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <span class="text-[#38BDF8] font-bold">✓</span>
                    <span>100% on-premise execution — zero per-frame cloud API fees</span>
                  </li>
                </ul>
              </div>
              <router-link
                to="/pricing"
                class="w-full py-3 px-4 bg-[#38BDF8] hover:bg-white text-[#0A0A0C] font-mono text-xs font-black uppercase text-center transition-colors"
              >
                COMPARE WITH SHADOWWATCH PLANS
              </router-link>
            </div>

            <!-- Enterprise EDC Plan -->
            <div class="industrial-card p-6 sm:p-8 bg-[#0A0A0C] border-2 border-[#2DD4BF] flex flex-col justify-between gap-6">
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <span class="font-mono text-xs font-bold uppercase text-[#2DD4BF]">ENTERPRISE EDC PLAN</span>
                  <span class="px-2.5 py-0.5 bg-[#2DD4BF]/15 border border-[#2DD4BF]/40 text-[#2DD4BF] font-mono text-[11px] font-bold uppercase">
                    PER EDGE DATA CENTER
                  </span>
                </div>
                <div>
                  <div class="font-mono text-3xl sm:text-4xl font-black text-white">
                    ₹10,00,000 <span class="text-sm font-normal text-[#8992AA]">/ EDC / annum</span>
                  </div>
                  <p class="text-sm text-[#D1D7E8] mt-2 leading-relaxed">
                    Built for large manufacturing plants, hospitals, logistics hubs, and campuses running autonomous agents across an entire Edge Data Center.
                  </p>
                </div>
                <ul class="space-y-2.5 text-sm text-[#D1D7E8] pt-2 border-t border-[#26262C]">
                  <li class="flex items-start gap-2">
                    <span class="text-[#2DD4BF] font-bold">✓</span>
                    <span>Flat annual fee per Edge Data Center (bounded only by your GPU hardware)</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <span class="text-[#2DD4BF] font-bold">✓</span>
                    <span>Full autonomous decision-making + door/alarm/BMS/ERP webhook actions</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <span class="text-[#2DD4BF] font-bold">✓</span>
                    <span>DPDP Act 2023 sovereign local processing &amp; priority engineering support</span>
                  </li>
                </ul>
              </div>
              <router-link
                to="/shadowwatch"
                class="w-full py-3 px-4 bg-[#2DD4BF] hover:bg-white text-[#0A0A0C] font-mono text-xs font-black uppercase text-center transition-colors"
              >
                PAIR WITH SHADOWWATCH DPU
              </router-link>
            </div>
          </div>
        </div>
      </section>
    </main>

    <ContactBar />

    <FooterSection
      @openPrivacy="showPrivacyModal = true"
      @openTerms="showTermsModal = true"
      @openDpdpPortal="showDpdpPortalModal = true"
      @openScalability="handleOpenScalability"
    />

    <GoogleSignInModal v-if="showSignInModal" @close="showSignInModal = false" />
    <PrivacyPolicyModal v-if="showPrivacyModal" @close="showPrivacyModal = false" />
    <TermsModal v-if="showTermsModal" @close="showTermsModal = false" />
    <DpdpPortalModal v-if="showDpdpPortalModal" @close="showDpdpPortalModal = false" />
    <ScalabilityModal v-if="showScalabilityModal" :initialSlide="1" @close="showScalabilityModal = false" />
    <IndustrialToast />
  </div>
</template>
