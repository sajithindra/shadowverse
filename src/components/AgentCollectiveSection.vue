<script setup lang="ts">
import { ref } from 'vue'

const physicalAgents = [
  { id: 'bmw', name: 'Biomedical Waste Agent', icon: 'delete_forever', domain: 'Flags medical waste put in the wrong bin', color: '#F5F7FF' },
  { id: 'evidence', name: 'Digital Evidence Agent', icon: 'manage_search', domain: 'Answers queries like "Did someone trespass?"', color: '#F5F7FF' },
  { id: 'movements', name: 'Movements Agent', icon: 'directions_walk', domain: 'Tracks movement paths across rooms & zones', color: '#F5F7FF' },
  { id: 'attendance', name: 'Attendance Agent', icon: 'how_to_reg', domain: 'Verifies shift entry & exit without proxy swipes', color: '#F5F7FF' },
  { id: 'drugroom', name: 'Drug Room Agent', icon: 'medication', domain: 'Watches pharmacy & narcotic cabinet access 24/7', color: '#F5F7FF' },
  { id: 'vip', name: 'VIP Detection Agent', icon: 'workspace_premium', domain: 'Alerts staff the moment a VIP client arrives', color: '#F5F7FF' },
  { id: 'fraudster', name: 'Fraudster Detection Agent', icon: 'gpp_maybe', domain: 'Alerts leadership when a reported fraudster enters', color: '#F5F7FF' },
  { id: 'theft', name: 'Theft Detection Agent', icon: 'shield', domain: 'Spots shoplifting & inventory pilferage live', color: '#F5F7FF' },
  { id: 'tailgating', name: 'Tailgating Agent', icon: 'badge', domain: 'Catches two people entering on one ID swipe', color: '#F5F7FF' },
  { id: 'trespass', name: 'Trespass Agent', icon: 'lock', domain: 'Detects after-hours or restricted zone entry', color: '#F5F7FF' },
  { id: 'customer', name: 'Customer Behaviour Agent', icon: 'analytics', domain: 'Logs footfall, dwell zones & buyer interest', color: '#F5F7FF' },
  { id: 'employee', name: 'Employee Behaviour Agent', icon: 'support_agent', domain: 'Tracks floor coverage & desk adherence', color: '#F5F7FF' },
  { id: 'otsterile', name: 'OT Sterile Agent', icon: 'door_sliding', domain: 'Watches operation theatre PPE & door thresholds', color: '#F5F7FF' },
  { id: 'fallalert', name: 'Fall Alert Agent', icon: 'personal_injury', domain: 'Detects unassisted ICU bed exits immediately', color: '#F5F7FF' },
  { id: 'cleandesk', name: 'Clean Desk Agent', icon: 'phonelink_erase', domain: 'Spots phone cameras near sensitive screens', color: '#F5F7FF' },
  { id: 'audit', name: 'Compliance Audit Agent', icon: 'verified_user', domain: 'Counts violations & builds inspection reports', color: '#F5F7FF' },
  { id: 'dpdp', name: 'DPDP Compliance Agent', icon: 'privacy_tip', domain: 'Masks personal data & enforces DPDP consent', color: '#F5F7FF' },
  { id: 'pinkcode', name: 'Pink Code Agent', icon: 'child_care', domain: 'Triggers infant abduction & ward exit alerts', color: '#F5F7FF' },
  { id: 'nicu', name: 'NICU Agent', icon: 'crib', domain: 'Monitors neonatal incubators & unit access 24/7', color: '#F5F7FF' },
  { id: 'stockcount', name: 'Stock Count Agent', icon: 'inventory_2', domain: 'Counts shelf & warehouse stock automatically 24/7', color: '#F5F7FF' },
  { id: 'fence', name: 'Perimeter Fence Agent', icon: 'fence', domain: 'Detects boundary climbs & fence tampering live', color: '#F5F7FF' },
  { id: 'vehicle', name: 'Vehicle Tracker Agent', icon: 'directions_car', domain: 'Tracks vehicle entry, plates & bay dwell time', color: '#F5F7FF' },
  { id: 'crowd', name: 'Crowd Detector Agent', icon: 'groups', domain: 'Flags dense queues, crowding & surge risks', color: '#F5F7FF' },
  { id: 'customeragent', name: 'Customer Agent', icon: 'person_search', domain: 'Tracks customer visits, wait times & preferences', color: '#F5F7FF' },
]

const activeAgentId = ref('bmw')

const cameraBrands = [
  'HIKVISION',
  'DAHUA',
  'CP PLUS',
  'AXIS',
  'HONEYWELL',
  'HANWHA',
  'BOSCH',
  'GENERIC ONVIF / RTSP',
]
</script>

<template>
  <section id="agent-collective" class="py-16 md:py-24 px-4 sm:px-6 lg:px-10 border-b border-[#26262C] bg-[#101012] relative">
    <div class="w-full space-y-8 md:space-y-10">
      <!-- Resident 24-Agent Collective -->
      <div class="space-y-6">
        <div class="space-y-2.5 max-w-4xl">
          <div class="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span class="uppercase font-bold text-[#F5F7FF] flex items-center gap-2">
              <span class="material-symbols-outlined text-base text-[#F5F7FF]">hub</span>
              RESIDENT PHYSICAL AI AGENTS (24 ACTIVE)
            </span>
            <span class="text-xs text-[#F5F7FF] font-bold flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-[#F5F7FF] animate-pulse"></span>
              MULTI-SENSOR &amp; SOFTWARE BUS
            </span>
          </div>

          <h2 class="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-[#F5F7FF] leading-[1.1]">
            NOT JUST VIDEO — AGENTS TALK TO HARDWARE &amp; OTHER SOFTWARE.
          </h2>

          <p class="text-sm sm:text-base text-[#F5F7FF] leading-relaxed">
            Every agent combines live <strong>video feeds</strong>, <strong>biometric login devices</strong>, <strong>fire &amp; IR alarm sensors</strong>, <strong>door/access hardware</strong>, and external software (<strong>HRMS, ERP, HMS, Billing</strong>) to make autonomous decisions on repetitive tasks humans miss.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-[#26262C] border border-[#26262C]">
          <button
            v-for="ag in physicalAgents"
            :key="ag.id"
            type="button"
            @click="activeAgentId = ag.id"
            class="p-4 sm:p-5 font-mono flex items-start gap-3 transition-colors cursor-pointer text-left w-full"
            :class="activeAgentId === ag.id ? 'bg-[#F5F7FF] text-[#101012]' : 'bg-[#0A0A0C] text-[#F5F7FF] hover:bg-[#17171B]'"
          >
            <span
              class="material-symbols-outlined text-xl shrink-0 mt-0.5"
              :style="{ color: activeAgentId === ag.id ? '#101012' : '#F5F7FF' }"
            >{{ ag.icon }}</span>
            <div class="min-w-0 space-y-1">
              <div class="font-black uppercase text-xs sm:text-sm leading-snug">{{ ag.name }}</div>
              <div
                class="text-xs font-sans leading-relaxed"
                :class="activeAgentId === ag.id ? 'text-[#101012]' : 'text-[#F5F7FF]'"
              >
                {{ ag.domain }}
              </div>
            </div>
          </button>
        </div>
      </div>

      <!-- Key Metrics Strip -->
      <div class="fluid-grid-sm w-full font-mono">
        <div class="industrial-card p-4 text-center border-t-2 border-t-[#F5F7FF] bg-[#0A0A0C]">
          <div class="text-lg sm:text-2xl font-black text-[#F5F7FF] uppercase tracking-tight">24 AGENTS</div>
          <div class="text-xs text-[#F5F7FF] font-bold uppercase tracking-wider mt-1">SINGLE-TASK AI FLEET</div>
        </div>
        <div class="industrial-card p-4 text-center border-t-2 border-t-[#F5F7FF] bg-[#0A0A0C]">
          <div class="text-lg sm:text-2xl font-black text-[#F5F7FF] tracking-tight">100% LOCAL</div>
          <div class="text-[10px] sm:text-[11px] text-white font-bold uppercase tracking-wider mt-1">ON-PREMISE MICRO CLOUD</div>
        </div>
        <div class="industrial-card p-4 text-center border-t-2 border-t-[#F5F7FF] bg-[#0A0A0C]">
          <div class="text-lg sm:text-2xl font-black text-white tracking-tight">&lt;80 MS</div>
          <div class="text-[10px] sm:text-[11px] text-[#F5F7FF] font-bold uppercase tracking-wider mt-1">INTER-AGENT CONSENSUS</div>
        </div>
        <div class="industrial-card p-4 text-center border-t-2 border-t-[#F5F7FF] bg-[#0A0A0C]">
          <div class="text-lg sm:text-2xl font-black text-[#F5F7FF] tracking-tight">NABH · DPDP</div>
          <div class="text-[10px] sm:text-[11px] text-white font-bold uppercase tracking-wider mt-1">CONTINUOUS ACCREDITATION</div>
        </div>
      </div>

      <!-- Universal Camera & Sensor Interoperability Strip -->
      <div class="p-3 sm:p-4 bg-[#0A0A0C] border border-[#26262C] flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div class="font-mono text-xs text-[#F5F7FF] uppercase tracking-wider shrink-0 flex items-center gap-1.5">
          <span class="material-symbols-outlined text-sm text-[#F5F7FF]">sensors</span>
          <strong class="text-white">UNIVERSAL FIELD HARDWARE INTEROP:</strong>
        </div>
        <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#F5F7FF]">
          <span
            v-for="brand in cameraBrands"
            :key="brand"
            class="px-2 py-0.5 bg-[#101012] border border-[#26262C] text-[10px]"
          >
            {{ brand }}
          </span>
          <span class="px-2 py-0.5 bg-[#F5F7FF]/10 border border-[#F5F7FF]/40 text-[#F5F7FF] font-bold text-[10px]">
            BACNET · MODBUS · MQTT
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
