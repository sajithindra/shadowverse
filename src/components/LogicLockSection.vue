<script setup lang="ts">
import { WHATSAPP_HREF } from '../utils/contact'

interface AgentAction {
  id: string
  icon: string
  title: string
  domain: string
  participatingAgents: string[]
  trigger: string
  actuation: string
  complianceImpact: string
  accent: string
}

const interventions: AgentAction[] = [
  {
    id: 'server-lockdown',
    icon: 'lock',
    title: 'Server Room Containment Vestibule Lockdown',
    domain: 'ENTERPRISE · TIER-III SERVER VAULTS',
    participatingAgents: ['Vision AI', 'Biometric AI', 'IoT Agent'],
    trigger: '2 bodies passing through a 1-badge turnstile event (anti-tailgating breach) into restricted core server vault.',
    actuation: 'Instantly trips electromagnetic exit interlocks to trap intruder in vestibule; auto-blackouts all active console displays within 68ms.',
    complianceImpact: 'ISO 27001 Annex A.11 · SOC 2 Type II · DPDP Act §8(5) (Prevents ₹250 Cr Fine)',
    accent: '#750d37',
  },
  {
    id: 'ot-isolation',
    icon: 'door_sliding',
    title: 'OT Surgical Field Hermetic Door Isolation',
    domain: 'HOSPITAL · ULTRA-CLEAN OPERATING THEATRE',
    participatingAgents: ['Vision AI', 'IoT Airflow Agent', 'Automation AI'],
    trigger: 'Pressure differential drops below +5 Pa or unscrubbed orderly in street footwear breaches red threshold line.',
    actuation: 'Commands motorized hermetic OT doors to lock shut immediately; triggers red sterile-breach beacon at scrub bay to halt airborne microbial entry.',
    complianceImpact: 'NABH Standard HIC.4 · Surgical Site Infection (SSI) Prevention · Sepsis Defense',
    accent: '#3d8b5e',
  },
  {
    id: 'bmw-manifest',
    icon: 'delete_forever',
    title: 'Statutory Bio-Medical Waste (BMW) Violation Manifest',
    domain: 'HOSPITAL · INFECTION CONTROL & CLINICAL CORRIDORS',
    participatingAgents: ['Vision AI', 'Document AI', 'Statutory Ledger'],
    trigger: 'Unshielded surgical scalpel or infected gauze discarded into non-puncture-proof general waste bin.',
    actuation: 'Document AI auto-generates statutory Pollution Control Board incident report with exact video timestamp; alerts infection control director.',
    complianceImpact: 'Bio-Medical Waste Rules 2016 · SPCB License Protection · Environment Protection Act',
    accent: '#c49a3c',
  },
  {
    id: 'icu-fall',
    icon: 'personal_injury',
    title: 'ICU Pre-Fall Bedside Beacon & Staff Rerouting',
    domain: 'HOSPITAL · HIGH-DEPENDENCY & RECOVERY UNITS',
    participatingAgents: ['Vision AI', 'Dtwin Agent', 'Audio AI'],
    trigger: 'High-fall-risk patient unassisted bed egress (legs swinging over lowered bedrail) while duty nursing station is vacant.',
    actuation: 'Fires bedside visual strobe and dispatches high-priority video snapshot to the nearest doctor in the corridor (mapped via 3D Digital Twin).',
    complianceImpact: 'NABH 5th Ed Sentinel Event (COP.9 & PRE.2) · Zero Malpractice Negligence FIRs',
    accent: '#4a7ebb',
  },
  {
    id: 'clean-desk',
    icon: 'phonelink_erase',
    title: 'ODC Mobile Device & Screen Snooping Lockout',
    domain: 'ENTERPRISE · OFFSHORE DEVELOPMENT & TRADING',
    participatingAgents: ['Vision AI', 'Cyber-Physical RF Agent', 'IoT Agent'],
    trigger: 'Unauthorized smartphone camera lens detected on clean desk or rogue 915MHz RF beacon transmitting in air-gapped zone.',
    actuation: 'Isolates workstation Ethernet switch port, turns monitor display to black, and alerts floor compliance supervisor within 75ms.',
    complianceImpact: 'Client Master Services Agreement (MSA) · Banking NDA · PCI-DSS 4.0 Physical Controls',
    accent: '#750d37',
  },
  {
    id: 'statutory-ledger',
    icon: 'verified_user',
    title: 'Tamper-Proof Statutory Audit Ledger (WORM)',
    domain: 'ENTERPRISE & HEALTHCARE · CONTINUOUS ACCREDITATION',
    participatingAgents: ['Statutory Ledger Agent (SHA-256)'],
    trigger: 'Any multi-agent intervention, airlock pressure breach, door interlock trip, or hazardous waste violation.',
    actuation: 'Cryptographically hashes incident frames into local Write-Once-Read-Many (WORM) storage with hardware timestamp and consensus proof.',
    complianceImpact: 'Undeniable Evidence for Statutory Inspections · NABH Quality Audits · CERT-In Submissions',
    accent: '#3d8b5e',
  },
]
</script>

<template>
  <section
    id="logiclock"
    class="py-12 md:py-20 px-4 md:px-12 lg:px-20 border-t border-[#1e1e20] bg-[#111113] relative overflow-hidden"
  >
    <div class="max-w-7xl mx-auto space-y-10">
      <!-- Section Header: Autonomous Action & The Agent Bus -->
      <div class="flex flex-col items-start max-w-4xl space-y-3">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-[#3d8b5e] animate-pulse"></span>
          <span class="font-mono text-xs text-[#3d8b5e] uppercase tracking-widest font-bold">
            // THE PHYSICAL AGENT BUS: M2M SENSORY ACTION
          </span>
        </div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.1] text-white">
          HOW PHYSICAL AI AGENTS CONVERT TELEMETRY<br />
          <span style="color: #750d37">INTO AUTONOMOUS INTERVENTIONS.</span>
        </h2>
        <p class="text-[#c8c8cc] text-sm sm:text-base leading-relaxed">
          No human guards staring at 60 video screens. No manual paper logs filled out days after an accident. Resident physical AI agents ingest multi-modal telemetry (video, audio, text, sensors), talk peer-to-peer over the on-premise agent bus, reach consensus, and execute physical interlocks and statutory records in milliseconds.
        </p>
      </div>

      <!-- 6 Concrete Intervention Cards (3x2 Grid) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="item in interventions"
          :key="item.id"
          class="industrial-card bg-[#0a0a0c] p-5 border-t-2 flex flex-col justify-between space-y-4 hover:border-[#27272a] transition-all"
          :style="{ borderTopColor: item.accent }"
        >
          <div class="space-y-3.5">
            <!-- Header Badges -->
            <div class="flex items-center justify-between gap-2">
              <span
                class="w-8 h-8 shrink-0 flex items-center justify-center border rounded-xs"
                :style="{ backgroundColor: `${item.accent}18`, borderColor: `${item.accent}60` }"
              >
                <span class="material-symbols-outlined text-base" :style="{ color: item.accent }">{{ item.icon }}</span>
              </span>
              <span
                class="text-[9px] font-mono px-2 py-0.5 border font-bold uppercase truncate"
                :style="{ color: item.accent, borderColor: `${item.accent}40`, backgroundColor: `${item.accent}10` }"
              >
                {{ item.domain }}
              </span>
            </div>

            <!-- Title & Participating Agents -->
            <div>
              <h3 class="text-white font-black text-sm tracking-tight leading-snug">{{ item.title }}</h3>
              <div class="flex flex-wrap items-center gap-1.5 mt-2">
                <span class="text-[9px] font-mono text-[#88888c] uppercase">Agents:</span>
                <span
                  v-for="ag in item.participatingAgents"
                  :key="ag"
                  class="text-[9px] font-mono px-1.5 py-0.2 bg-[#161619] border border-[#27272a] text-[#e8e8ea] rounded-xs"
                >
                  {{ ag }}
                </span>
              </div>
            </div>

            <!-- Trigger Condition -->
            <div class="p-2.5 bg-[#121215] border border-[#1e1e24] text-xs space-y-1 rounded-xs">
              <span class="font-mono text-[9px] uppercase text-[#c44a4a] font-bold block flex items-center gap-1">
                <span class="w-1.5 h-1.5 rounded-full bg-[#c44a4a]"></span>
                <span>PHYSICAL TRIGGER:</span>
              </span>
              <p class="text-[#c8c8cc] text-[11px] leading-relaxed">{{ item.trigger }}</p>
            </div>

            <!-- Autonomous Actuation -->
            <div class="p-2.5 bg-[#0e1611] border border-[#3d8b5e]/40 text-xs space-y-1 rounded-xs">
              <span class="font-mono text-[9px] uppercase text-[#3d8b5e] font-bold block flex items-center gap-1">
                <span class="w-1.5 h-1.5 rounded-full bg-[#3d8b5e]"></span>
                <span>AUTONOMOUS INTERVENTION:</span>
              </span>
              <p class="text-[#d8e2dc] text-[11px] leading-relaxed">{{ item.actuation }}</p>
            </div>
          </div>

          <!-- Compliance & Accreditation Impact -->
          <div class="pt-2.5 border-t border-[#1e1e24] font-mono text-[10px] text-[#88888c] flex items-center justify-between">
            <span class="text-[#3d8b5e] font-bold truncate">STATUTORY DEFENSE:</span>
            <span class="text-white truncate font-semibold ml-1">{{ item.complianceImpact }}</span>
          </div>
        </div>
      </div>

      <!-- Field Hardware Protocol Strip -->
      <div class="p-4 bg-[#0a0a0c] border border-[#1e1e20] flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono">
        <div class="text-[#c8c8cc] flex flex-wrap items-center gap-2">
          <strong class="text-white uppercase flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm text-[#4a7ebb]">settings_input_component</span>
            <span>HARDWARE ACTUATOR PROTOCOLS:</span>
          </strong>
          <span class="text-[#88888c]">BACnet/IP · Modbus TCP · Dry Contacts · MQTT · Wiegand · OSID · ONVIF Profile S/G/T</span>
        </div>
        <a
          :href="WHATSAPP_HREF"
          target="_blank"
          rel="noopener noreferrer"
          class="text-[#3d8b5e] hover:text-white font-bold transition-colors shrink-0 flex items-center gap-1"
        >
          <span>DEPLOY AGENT BUS</span>
          <span class="material-symbols-outlined text-sm">arrow_forward</span>
        </a>
      </div>
    </div>
  </section>
</template>
