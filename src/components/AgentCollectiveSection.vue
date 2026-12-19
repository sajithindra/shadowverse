<script setup lang="ts">
import { ref } from 'vue'
import { THEME } from '../utils/theme'

const physicalAgents = [
  { id: 'bmw', name: 'Biomedical Waste Agent', icon: 'delete_forever', domain: 'Flags medical waste put in the wrong bin', color: THEME.teal },
  { id: 'evidence', name: 'Digital Evidence Agent', icon: 'manage_search', domain: 'Answers queries like "Did someone trespass?"', color: THEME.indigo },
  { id: 'movements', name: 'Movements Agent', icon: 'directions_walk', domain: 'Tracks movement paths across rooms & zones', color: THEME.cyan },
  { id: 'attendance', name: 'Attendance Agent', icon: 'how_to_reg', domain: 'Verifies shift entry & exit without proxy swipes', color: THEME.blue },
  { id: 'drugroom', name: 'Drug Room Agent', icon: 'medication', domain: 'Watches pharmacy & narcotic cabinet access 24/7', color: THEME.teal },
  { id: 'vip', name: 'VIP Detection Agent', icon: 'workspace_premium', domain: 'Alerts staff the moment a VIP client arrives', color: THEME.cyan },
  { id: 'fraudster', name: 'Fraudster Detection Agent', icon: 'gpp_maybe', domain: 'Alerts leadership when a reported fraudster enters', color: THEME.rose },
  { id: 'theft', name: 'Theft Detection Agent', icon: 'shield', domain: 'Spots shoplifting & inventory pilferage live', color: THEME.rose },
  { id: 'tailgating', name: 'Tailgating Agent', icon: 'badge', domain: 'Catches two people entering on one ID swipe', color: THEME.rose },
  { id: 'trespass', name: 'Trespass Agent', icon: 'lock', domain: 'Detects after-hours or restricted zone entry', color: THEME.rose },
  { id: 'customer', name: 'Customer Behaviour Agent', icon: 'analytics', domain: 'Logs footfall, dwell zones & buyer interest', color: THEME.blue },
  { id: 'employee', name: 'Employee Behaviour Agent', icon: 'support_agent', domain: 'Tracks floor coverage & desk adherence', color: THEME.blue },
  { id: 'otsterile', name: 'OT Sterile Agent', icon: 'door_sliding', domain: 'Watches operation theatre PPE & door thresholds', color: THEME.teal },
  { id: 'fallalert', name: 'Fall Alert Agent', icon: 'personal_injury', domain: 'Detects unassisted ICU bed exits immediately', color: THEME.teal },
  { id: 'cleandesk', name: 'Clean Desk Agent', icon: 'phonelink_erase', domain: 'Spots phone cameras near sensitive screens', color: THEME.indigo },
  { id: 'audit', name: 'Compliance Audit Agent', icon: 'verified_user', domain: 'Counts violations & builds inspection reports', color: THEME.indigo },
  { id: 'dpdp', name: 'DPDP Compliance Agent', icon: 'privacy_tip', domain: 'Masks personal data & enforces DPDP consent', color: THEME.indigo },
  { id: 'pinkcode', name: 'Pink Code Agent', icon: 'child_care', domain: 'Triggers infant abduction & ward exit alerts', color: THEME.rose },
  { id: 'nicu', name: 'NICU Agent', icon: 'crib', domain: 'Monitors neonatal incubators & unit access 24/7', color: THEME.teal },
  { id: 'stockcount', name: 'Stock Count Agent', icon: 'inventory_2', domain: 'Counts shelf & warehouse stock automatically 24/7', color: THEME.cyan },
  { id: 'fence', name: 'Perimeter Fence Agent', icon: 'fence', domain: 'Detects boundary climbs & fence tampering live', color: THEME.cyan },
  { id: 'vehicle', name: 'Vehicle Tracker Agent', icon: 'directions_car', domain: 'Tracks vehicle entry, plates & bay dwell time', color: THEME.blue },
  { id: 'crowd', name: 'Crowd Detector Agent', icon: 'groups', domain: 'Flags dense queues, crowding & surge risks', color: THEME.amber },
  { id: 'customeragent', name: 'Customer Agent', icon: 'person_search', domain: 'Tracks customer visits, wait times & preferences', color: THEME.cyan },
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
  <section id="agent-collective" class="sv-section-alt">
    <div class="w-full space-y-8 md:space-y-10">
      <!-- Resident 24-Agent Collective -->
      <div class="space-y-6">
        <div class="space-y-2.5 max-w-4xl">
          <div class="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span class="uppercase font-bold text-accent flex items-center gap-2">
              <span class="material-symbols-outlined text-base text-accent">hub</span>
              RESIDENT PHYSICAL AI AGENTS (24 ACTIVE)
            </span>
            <span class="text-xs text-accent-teal font-bold flex items-center gap-1.5">
              <span class="sv-live-dot"></span>
              MULTI-SENSOR &amp; SOFTWARE BUS
            </span>
          </div>

          <h2 class="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-ink leading-[1.1]">
            NOT JUST VIDEO — AGENTS TALK TO HARDWARE &amp; OTHER SOFTWARE.
          </h2>

          <p class="text-sm sm:text-base text-ink-muted leading-relaxed">
            Every agent combines live <strong class="text-ink">video feeds</strong>, <strong class="text-ink">biometric login devices</strong>, <strong class="text-ink">fire &amp; IR alarm sensors</strong>, <strong class="text-ink">door/access hardware</strong>, and external software (<strong class="text-ink">HRMS, ERP, HMS, Billing</strong>) to make autonomous decisions on repetitive tasks humans miss.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border-subtle border border-border-subtle">
          <button
            v-for="ag in physicalAgents"
            :key="ag.id"
            type="button"
            @click="activeAgentId = ag.id"
            class="p-4 sm:p-5 font-mono flex items-start gap-3 transition-colors cursor-pointer text-left w-full"
            :class="activeAgentId === ag.id ? 'bg-surface-elevated text-ink ring-1 ring-inset' : 'bg-canvas text-ink hover:bg-surface-elevated'"
            :style="activeAgentId === ag.id ? { borderLeft: `3px solid ${ag.color}`, '--tw-ring-color': `${ag.color}55` } : {}"
          >
            <span
              class="material-symbols-outlined text-xl shrink-0 mt-0.5"
              :style="{ color: ag.color }"
            >{{ ag.icon }}</span>
            <div class="min-w-0 space-y-1">
              <div class="font-black uppercase text-xs sm:text-sm leading-snug" :style="activeAgentId === ag.id ? { color: ag.color } : {}">{{ ag.name }}</div>
              <div
                class="text-xs font-sans leading-relaxed"
                :class="activeAgentId === ag.id ? 'text-ink' : 'text-ink-muted'"
              >
                {{ ag.domain }}
              </div>
            </div>
          </button>
        </div>
      </div>

      <!-- Key Metrics Strip -->
      <div class="fluid-grid-sm w-full font-mono">
        <div class="industrial-card p-4 text-center border-t-2 border-t-accent bg-canvas">
          <div class="text-lg sm:text-2xl font-black text-accent uppercase tracking-tight">24 AGENTS</div>
          <div class="text-xs text-ink-muted font-bold uppercase tracking-wider mt-1">SINGLE-TASK AI FLEET</div>
        </div>
        <div class="industrial-card p-4 text-center border-t-2 border-t-accent-teal bg-canvas">
          <div class="text-lg sm:text-2xl font-black text-accent-teal tracking-tight">100% LOCAL</div>
          <div class="text-[10px] sm:text-[11px] text-ink-muted font-bold uppercase tracking-wider mt-1">ON-PREMISE MICRO CLOUD</div>
        </div>
        <div class="industrial-card p-4 text-center border-t-2 border-t-accent-blue bg-canvas">
          <div class="text-lg sm:text-2xl font-black text-accent-blue tracking-tight">&lt;80 MS</div>
          <div class="text-[10px] sm:text-[11px] text-ink-muted font-bold uppercase tracking-wider mt-1">INTER-AGENT CONSENSUS</div>
        </div>
        <div class="industrial-card p-4 text-center border-t-2 border-t-accent-indigo bg-canvas">
          <div class="text-lg sm:text-2xl font-black text-accent-indigo tracking-tight">NABH · DPDP</div>
          <div class="text-[10px] sm:text-[11px] text-ink-muted font-bold uppercase tracking-wider mt-1">CONTINUOUS ACCREDITATION</div>
        </div>
      </div>

      <!-- Universal Camera & Sensor Interoperability Strip -->
      <div class="p-3 sm:p-4 bg-canvas border border-border-subtle flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div class="font-mono text-xs text-ink-dim uppercase tracking-wider shrink-0 flex items-center gap-1.5">
          <span class="material-symbols-outlined text-sm text-accent">sensors</span>
          <strong class="text-ink">UNIVERSAL FIELD HARDWARE INTEROP:</strong>
        </div>
        <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
          <span
            v-for="brand in cameraBrands"
            :key="brand"
            class="px-2 py-0.5 bg-surface border border-border-subtle text-[10px]"
          >
            {{ brand }}
          </span>
          <span class="sv-badge sv-badge-cyan">
            BACNET · MODBUS · MQTT
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
