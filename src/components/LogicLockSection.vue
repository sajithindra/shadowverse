<script setup lang="ts">
import { WHATSAPP_HREF } from '../utils/contact'

interface AgentAction {
  id: string
  icon: string
  accent: string
  title: string
  domain: string
  trigger: string
  actuation: string
  complianceImpact: string
}

const interventions: AgentAction[] = [
  {
    id: 'server-lockdown',
    icon: 'lock',
    accent: '#FB7185',
    title: 'Server Room Vestibule Lockdown',
    domain: 'ENTERPRISE · SERVER VAULTS',
    trigger: '2 bodies detected on a 1-badge turnstile entry.',
    actuation: 'Locks vestibule interlocks and blacks out console displays in 68ms.',
    complianceImpact: 'ISO 27001 · SOC 2 · DPDP Act §8(5)',
  },
  {
    id: 'ot-isolation',
    icon: 'door_sliding',
    accent: '#2DD4BF',
    title: 'OT Hermetic Door Isolation',
    domain: 'HOSPITAL · OPERATING THEATRE',
    trigger: 'Pressure drops below +5 Pa or unscrubbed entry detected.',
    actuation: 'Seals motorized OT doors and triggers sterile-breach beacon.',
    complianceImpact: 'NABH HIC.4 · SSI Prevention',
  },
  {
    id: 'bmw-manifest',
    icon: 'delete_forever',
    accent: '#2DD4BF',
    title: 'Bio-Medical Waste Manifest',
    domain: 'HOSPITAL · CLINICAL CORRIDORS',
    trigger: 'Sharps or infected waste discarded into general bin.',
    actuation: 'Logs timestamped Pollution Control Board manifest and alerts director.',
    complianceImpact: 'BMW Rules 2016 · SPCB Compliance',
  },
  {
    id: 'icu-fall',
    icon: 'personal_injury',
    accent: '#38BDF8',
    title: 'ICU Pre-Fall Staff Rerouting',
    domain: 'HOSPITAL · CRITICAL CARE',
    trigger: 'Unassisted bed egress detected while station is vacant.',
    actuation: 'Fires bedside strobe and dispatches snapshot to nearest staff.',
    complianceImpact: 'NABH COP.9 & PRE.2',
  },
  {
    id: 'clean-desk',
    icon: 'phonelink_erase',
    accent: '#60A5FA',
    title: 'Clean Desk & RF Lockout',
    domain: 'ENTERPRISE · ODC & TRADING',
    trigger: 'Unauthorized phone camera or rogue RF beacon detected.',
    actuation: 'Isolates switch port, blanks monitor, and alerts supervisor in 75ms.',
    complianceImpact: 'PCI-DSS 4.0 · Banking NDA',
  },
  {
    id: 'statutory-ledger',
    icon: 'verified_user',
    accent: '#A5B4FC',
    title: 'Tamper-Proof WORM Audit Ledger',
    domain: 'ENTERPRISE & HEALTHCARE',
    trigger: 'Any physical interlock trip or statutory violation.',
    actuation: 'Hashes frames into local Write-Once-Read-Many storage with timestamp.',
    complianceImpact: 'NABH Audits · CERT-In Evidence',
  },
]
</script>

<template>
  <section
    id="logiclock"
    class="py-16 md:py-24 px-4 sm:px-6 lg:px-10 border-t border-[#26262C] bg-[#101012] relative overflow-hidden"
  >
    <div class="w-full space-y-6 md:space-y-8">
      <!-- Section Header -->
      <div class="flex flex-col items-start max-w-4xl space-y-2.5">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse"></span>
          <span class="font-mono text-xs text-[#38BDF8] uppercase tracking-widest font-bold">
            // THE PHYSICAL AGENT BUS
          </span>
        </div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.1] text-[#F5F7FF]">
          HOW PHYSICAL AI AGENTS CONVERT TELEMETRY<br />
          INTO AUTONOMOUS INTERVENTIONS.
        </h2>
        <p class="text-[#B8C0D9] text-sm sm:text-base leading-relaxed">
          Resident physical AI agents correlate video, audio, and sensor telemetry on-premise to execute physical interlocks and statutory records in milliseconds.
        </p>
      </div>

      <!-- 6 Clean Intervention Dossier Cards -->
      <div class="fluid-grid">
        <div
          v-for="item in interventions"
          :key="item.id"
          class="industrial-card bg-[#0A0A0C] p-4 sm:p-5 flex flex-col justify-between space-y-3"
        >
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-[#26262C]">
              <span class="w-9 h-9 shrink-0 flex items-center justify-center border bg-[#101012]" :style="{ borderColor: `${item.accent}55` }">
                <span class="material-symbols-outlined text-lg" :style="{ color: item.accent }">{{ item.icon }}</span>
              </span>
              <span class="text-xs font-mono px-2.5 py-1 border border-[#26262C] bg-[#101012] font-bold uppercase truncate" :style="{ color: item.accent }">
                {{ item.domain }}
              </span>
            </div>

            <h3 class="text-[#F5F7FF] font-black text-base sm:text-lg tracking-tight leading-snug">
              {{ item.title }}
            </h3>

            <div class="space-y-2.5 text-sm leading-relaxed text-[#B8C0D9]">
              <p>
                <span class="font-mono text-xs font-bold uppercase tracking-wider text-[#F5F7FF]">TRIGGER:</span>
                {{ item.trigger }}
              </p>
              <p>
                <span class="font-mono text-xs font-bold uppercase tracking-wider text-[#F5F7FF]">ACTION:</span>
                {{ item.actuation }}
              </p>
            </div>
          </div>

          <div class="pt-3 border-t border-[#26262C] font-mono text-xs font-bold" :style="{ color: item.accent }">
            {{ item.complianceImpact }}
          </div>
        </div>
      </div>

      <!-- Field Hardware Protocol Strip -->
      <div class="p-4 sm:p-5 bg-[#0A0A0C] border border-[#26262C] flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono">
        <div class="text-[#B8C0D9] flex flex-wrap items-center gap-2">
          <strong class="uppercase flex items-center gap-1.5 text-[#F5F7FF]">
            <span class="material-symbols-outlined text-sm text-[#38BDF8]">settings_input_component</span>
            <span>ACTUATOR PROTOCOLS:</span>
          </strong>
          <span>BACnet/IP · Modbus TCP · Dry Contacts · MQTT · Wiegand · ONVIF</span>
        </div>
        <a
          :href="WHATSAPP_HREF"
          target="_blank"
          rel="noopener noreferrer"
          class="text-[#F5F7FF] hover:underline font-bold shrink-0 flex items-center gap-1"
        >
          <span>DEPLOY AGENT BUS</span>
          <span class="material-symbols-outlined text-sm">arrow_forward</span>
        </a>
      </div>
    </div>
  </section>
</template>
