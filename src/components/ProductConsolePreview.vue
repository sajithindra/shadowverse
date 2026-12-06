<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

interface MultiAgentScenario {
  id: string
  tabName: string
  subLabel: string
  videoUrl: string
  threatTitle: string
  complianceTag: string
  threatDescription: string
  resolutionTime: string
  resolutionBadge: string
  accentColor: string
  boundingTag: string
  boundingCoords: { top: string; left: string; width: string; height: string }
  targetProduct: { name: string; path: string }
  agentBusSteps: {
    agent: string
    icon: string
    color: string
    action: string
    detail: string
  }[]
}

const scenarios: MultiAgentScenario[] = [
  {
    id: 'enterprise-breach',
    tabName: 'ENTERPRISE: SERVER ROOM TAILGATING',
    subLabel: 'PHYSICAL DATA THEFT',
    videoUrl: '/videos/sample1.mp4',
    threatTitle: 'UNAUTHORIZED SERVER VAULT ENTRY & DATA EXFILTRATION',
    complianceTag: 'ISO 27001 ANNEX A.11 · SOC 2 · DPDP ACT §8(5) (₹250 CR EXPOSURE)',
    threatDescription: 'Individual tailgates behind authorized engineer through biometric turnstile into restricted Tier-III server vault.',
    resolutionTime: '68ms',
    resolutionBadge: 'CONTAINED IN 68MS // ZERO HUMAN LATENCY',
    accentColor: '#F5F7FF',
    boundingTag: 'INTRUDER // UNVERIFIED TAILGATER',
    boundingCoords: { top: '22%', left: '38%', width: '28%', height: '56%' },
    targetProduct: { name: 'EXPLORE SHADOWWATCH', path: '/shadowwatch' },
    agentBusSteps: [
      {
        agent: 'Vision AI Agent',
        icon: 'visibility',
        color: '#F5F7FF',
        action: 'TAILGATING DETECTED',
        detail: '2 bodies passing on 1 badge tap at Server Vault Door 02',
      },
      {
        agent: 'Biometric AI Agent',
        icon: 'fingerprint',
        color: '#F5F7FF',
        action: 'ACCESS DENIED',
        detail: 'Facial recognition mismatch: Person 02 has NO Server Vault clearance',
      },
      {
        agent: 'Digital Twin AI Agent',
        icon: 'view_in_ar',
        color: '#F5F7FF',
        action: 'SPATIAL VECTOR MAPPED',
        detail: 'Target triangulated between Data Racks 04 and 08 [Sector 3]',
      },
      {
        agent: 'IoT & Automation Agent',
        icon: 'lock',
        color: '#F5F7FF',
        action: 'CONTAINMENT INTERLOCK',
        detail: 'Electromagnetic vestibule doors locked; active terminal displays blackout',
      },
      {
        agent: 'Statutory Ledger Agent',
        icon: 'verified_user',
        color: '#F5F7FF',
        action: 'EVIDENCE SEALED',
        detail: 'Cryptographic SHA-256 forensic log written for ISO 27001 / DPDP audit',
      },
    ],
  },
  {
    id: 'hospital-breach',
    tabName: 'HOSPITAL: OT STERILE & SHARPS BREACH',
    subLabel: 'SURGICAL SEPSIS & BMW HAZARD',
    videoUrl: '/videos/hero_cctv_feed.mp4',
    threatTitle: 'OPERATION THEATRE CONTAMINATION & BIO-MEDICAL WASTE VIOLATION',
    complianceTag: 'NABH HIC.4 · BIO-MEDICAL WASTE RULES 2016 · SPCB LICENSE SUSPENSION',
    threatDescription: 'Unscrubbed orderly enters OT sterile corridor in street footwear; contaminated scalpel discarded into general waste bin.',
    resolutionTime: '54ms',
    resolutionBadge: 'SEPSIS & SPCB RISK HALTED IN 54MS',
    accentColor: '#F5F7FF',
    boundingTag: 'STERILE VIOLATION // NON-STERILE PPE & SHARP HAZARD',
    boundingCoords: { top: '26%', left: '28%', width: '36%', height: '52%' },
    targetProduct: { name: 'EXPLORE SHADOWHOPS', path: '/shadowhops' },
    agentBusSteps: [
      {
        agent: 'Vision AI Agent',
        icon: 'visibility',
        color: '#F5F7FF',
        action: 'CROSS-CONTAMINATION',
        detail: 'Non-sterile street footwear crossed red OT line + sharp in yellow bin',
      },
      {
        agent: 'IoT & Airflow Agent',
        icon: 'sensors',
        color: '#F5F7FF',
        action: 'AIRLOCK PRESSURE COLLAPSE',
        detail: 'OT pressure gradient dropped to +2 Pa (NABH Statutory Min: +5 Pa)',
      },
      {
        agent: 'Biometric AI Agent',
        icon: 'fingerprint',
        color: '#F5F7FF',
        action: 'UNAUTHORIZED CREDENTIAL',
        detail: 'Non-surgical personnel detected in Ultra-Clean surgical airlock',
      },
      {
        agent: 'Digital Twin AI Agent',
        icon: 'view_in_ar',
        color: '#F5F7FF',
        action: 'CONTAMINATION PLUME',
        detail: 'Airborne bio-particulate vector mapped entering Surgical Bay 03',
      },
      {
        agent: 'Automation & Document AI',
        icon: 'smart_toy',
        color: '#F5F7FF',
        action: 'SURGICAL ISOLATION',
        detail: 'Motorized OT doors locked to isolate field; SPCB waste manifest logged',
      },
    ],
  },
]

const activeIndex = ref(0)
const currentScenario = computed(() => scenarios[activeIndex.value] ?? scenarios[0]!)
const activeStepIndex = ref(0)
let stepTimer: ReturnType<typeof setInterval> | null = null

function cycleStep() {
  activeStepIndex.value = (activeStepIndex.value + 1) % currentScenario.value.agentBusSteps.length
}

onMounted(() => {
  stepTimer = setInterval(cycleStep, 2200)
})

onBeforeUnmount(() => {
  if (stepTimer) clearInterval(stepTimer)
})

function selectScenario(idx: number) {
  activeIndex.value = idx
  activeStepIndex.value = 0
}
</script>

<template>
  <div class="industrial-card bg-[#0A0A0C] border border-[#26262C] shadow-2xl overflow-hidden flex flex-col">
    <!-- Top Bar: Two Relatable Enterprise & Hospital Headaches -->
    <div class="bg-[#101012] border-b border-[#26262C] p-2 sm:p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
        <button
          v-for="(sc, idx) in scenarios"
          :key="sc.id"
          type="button"
          @click="selectScenario(idx)"
          class="px-2.5 py-1.5 text-[11px] font-mono font-bold tracking-wider transition-all cursor-pointer border rounded-xs shrink-0 flex items-center gap-1.5"
          :class="activeIndex === idx ? 'bg-[#F5F7FF] border-[#F5F7FF] text-[#101012] shadow-sm' : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF] hover:text-white'"
        >
          <span class="w-1.5 h-1.5 rounded-full" :style="{ backgroundColor: activeIndex === idx ? '#F5F7FF' : sc.accentColor }"></span>
          <span>{{ sc.tabName }}</span>
        </button>
      </div>

      <div class="flex items-center gap-2 font-mono text-[10px] text-[#F5F7FF] shrink-0 self-end sm:self-auto">
        <span class="w-2 h-2 rounded-full bg-[#F5F7FF] animate-pulse"></span>
        <span class="text-white font-bold">AUTONOMOUS AGENT BUS</span>
      </div>
    </div>

    <!-- Threat Header & Regulatory Context -->
    <div class="px-3 py-2 bg-[#0A0A0C] border-b border-[#26262C] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs font-mono">
      <div class="truncate">
        <span class="text-[#F5F7FF] font-bold block sm:inline mr-2">THREAT: {{ currentScenario.threatTitle }}</span>
      </div>
      <span class="text-[9px] text-[#F5F7FF] bg-[#17171B] px-2 py-0.5 border border-[#34343C] rounded-xs shrink-0 truncate">
        {{ currentScenario.complianceTag }}
      </span>
    </div>

    <!-- Main Live Video Surface with Simulated Bounding Box HUD -->
    <div class="relative bg-[#0A0A0C] aspect-16/9 flex flex-col justify-between p-3 sm:p-4 overflow-hidden select-none">
      <!-- Real Video Stream -->
      <video
        :key="currentScenario.videoUrl"
        autoplay
        muted
        loop
        playsinline
        class="absolute inset-0 w-full h-full object-cover"
      >
        <source :src="currentScenario.videoUrl" type="video/mp4" />
      </video>

      <!-- Video Vignette & Scanline Overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/85 via-transparent to-[#0A0A0C]/60 pointer-events-none"></div>

      <!-- Real-Time Target Bounding Box Overlay -->
      <div
        class="absolute border-2 pointer-events-none transition-all duration-300 flex flex-col justify-between p-1"
        :style="{
          borderColor: currentScenario.accentColor,
          top: currentScenario.boundingCoords.top,
          left: currentScenario.boundingCoords.left,
          width: currentScenario.boundingCoords.width,
          height: currentScenario.boundingCoords.height,
          backgroundColor: `${currentScenario.accentColor}15`
        }"
      >
        <div class="bg-[#0A0A0C]/90 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white border flex items-center justify-between gap-1 w-fit" :style="{ borderColor: currentScenario.accentColor }">
          <span class="w-1.5 h-1.5 rounded-full animate-ping" :style="{ backgroundColor: currentScenario.accentColor }"></span>
          <span>{{ currentScenario.boundingTag }}</span>
        </div>
        <div class="self-end bg-[#0A0A0C]/90 px-1 font-mono text-[8px] text-[#F5F7FF] border border-[#34343C]">
          LOCK: CONTINUOUS INFERENCE
        </div>
      </div>

      <!-- Top Overlay: Live Telemetry -->
      <div class="relative z-10 flex items-start justify-between gap-2 text-white font-mono text-xs">
        <div class="bg-[#0A0A0C]/85 px-2.5 py-1.5 border border-[#26262C] space-y-0.5 backdrop-blur-xs">
          <div class="font-bold flex items-center gap-1.5 text-xs text-white">
            <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: currentScenario.accentColor }"></span>
            <span>{{ currentScenario.subLabel }}</span>
          </div>
          <div class="text-[10px] text-[#F5F7FF]">{{ currentScenario.threatDescription }}</div>
        </div>

        <div class="bg-[#0A0A0C]/85 px-2.5 py-1.5 border border-[#26262C] text-right backdrop-blur-xs">
          <div class="text-[#F5F7FF] font-bold text-xs">100% ON-PREMISE</div>
          <div class="text-[10px] text-[#F5F7FF]">AIR-GAPPED MICRO CLOUD</div>
        </div>
      </div>

      <!-- Bottom Bar on Video: Real-time Multi-Agent Consensus Banner -->
      <div class="relative z-10 flex items-center justify-between text-[11px] font-mono text-white bg-[#0A0A0C]/90 p-2 border border-[#26262C] backdrop-blur-xs">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-[#F5F7FF] animate-pulse"></span>
          <span class="font-bold text-[10px] sm:text-xs">{{ currentScenario.resolutionBadge }}</span>
        </div>
        <div class="text-[10px] text-[#F5F7FF] font-bold">ZERO CLOUD EGRESS</div>
      </div>
    </div>

    <!-- Live Inter-Agent Consensus Dialogue Stepper -->
    <div class="p-3 bg-[#0A0A0C] border-t border-[#26262C] space-y-2">
      <div class="flex items-center justify-between font-mono text-[10px]">
        <span class="text-[#F5F7FF] uppercase font-bold flex items-center gap-1">
          <span class="material-symbols-outlined text-xs text-[#F5F7FF]">timeline</span>
          <span>LIVE AGENT MESSAGE BUS (M2M COLLABORATION):</span>
        </span>
        <span class="text-[#F5F7FF] font-bold">
          STEP 0{{ activeStepIndex + 1 }} / 0{{ currentScenario.agentBusSteps.length }}
        </span>
      </div>

      <!-- 5-Step Agent Message Stream -->
      <div class="grid grid-cols-1 sm:grid-cols-5 gap-1.5 font-mono text-xs">
        <div
          v-for="(st, sIdx) in currentScenario.agentBusSteps"
          :key="sIdx"
          @click="activeStepIndex = sIdx"
          class="p-2 border rounded-xs transition-all cursor-pointer flex flex-col justify-between gap-1"
          :class="activeStepIndex === sIdx ? 'bg-[#17171B] border-l-4 text-white shadow-md' : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF] hover:text-white'"
          :style="activeStepIndex === sIdx ? { borderLeftColor: st.color, borderColor: '#34343C' } : {}"
        >
          <div class="flex items-center justify-between text-[10px]">
            <span class="font-bold truncate" :style="{ color: st.color }">{{ st.agent.replace(' Agent', '') }}</span>
            <span class="material-symbols-outlined text-xs" :style="{ color: st.color }">{{ st.icon }}</span>
          </div>
          <div class="text-[10px] font-bold text-white uppercase truncate">{{ st.action }}</div>
          <p class="text-[9px] text-[#F5F7FF] leading-tight line-clamp-2">{{ st.detail }}</p>
        </div>
      </div>
    </div>

    <!-- Footer Action Bar -->
    <div class="p-2.5 sm:p-3 bg-[#101012] border-t border-[#26262C] flex items-center justify-between text-xs font-mono">
      <span class="text-[#F5F7FF] text-[11px]">
        NO HUMAN GUARDS IN THE LOOP · ZERO CLOUD LATENCY
      </span>
      <router-link
        :to="currentScenario.targetProduct.path"
        class="text-white hover:text-[#F5F7FF] font-bold flex items-center gap-1 transition-colors text-xs"
      >
        <span>{{ currentScenario.targetProduct.name }}</span>
        <span class="material-symbols-outlined text-sm">arrow_forward</span>
      </router-link>
    </div>
  </div>
</template>
