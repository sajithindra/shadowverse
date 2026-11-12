<script setup lang="ts">
import { ref } from 'vue'
import { MAIL_HREF, WHATSAPP_HREF } from '../utils/contact'
import ProductConsolePreview from './ProductConsolePreview.vue'

// ── Physical AI Agent Collective Roster ──
const physicalAgents = [
  { id: 'vision', name: 'Vision AI', icon: 'visibility', domain: 'Optical Compliance & Surveillance', color: '#750d37' },
  { id: 'biometric', name: 'Biometric AI', icon: 'fingerprint', domain: 'Turnstiles & Identity Access', color: '#3d8b5e' },
  { id: 'dtwin', name: 'Digital Twin AI', icon: 'view_in_ar', domain: '3D Spatial Mapping & Vectors', color: '#4a7ebb' },
  { id: 'iot', name: 'IoT & Sensor AI', icon: 'sensors', domain: 'HVAC, Airflow & Telemetry', color: '#c49a3c' },
  { id: 'document', name: 'Document AI', icon: 'description', domain: 'Statutory Manifests & Records', color: '#750d37' },
  { id: 'audio', name: 'Audio AI', icon: 'hearing', domain: 'Acoustic Distress & Decibels', color: '#c44a4a' },
  { id: 'thermal', name: 'Thermal AI', icon: 'device_thermostat', domain: 'Infrared & Cold Chain', color: '#c49a3c' },
  { id: 'cyber', name: 'Cyber-Physical AI', icon: 'wifi_tethering_off', domain: 'Air-Gap RF & Rogue Beacons', color: '#4a7ebb' },
  { id: 'chemical', name: 'Bio-Chemical AI', icon: 'science', domain: 'VOC, Toxic Gas & Contamination', color: '#3d8b5e' },
  { id: 'automation', name: 'Automation AI', icon: 'smart_toy', domain: 'Emergency Interlocks & M2M', color: '#750d37' },
  { id: 'energy', name: 'Energy Grid AI', icon: 'bolt', domain: 'Power Quality & UPS Backup', color: '#c49a3c' },
  { id: 'ledger', name: 'Statutory Ledger AI', icon: 'verified_user', domain: 'WORM Cryptographic Audit', color: '#3d8b5e' },
]

const activeAgentId = ref('vision')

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
  <section class="pt-20 pb-12 sm:pt-26 md:pt-28 md:pb-20 px-4 md:px-12 lg:px-20 border-b border-[#1e1e20] bg-transparent relative overflow-hidden">
    <div class="max-w-7xl mx-auto relative z-10">
      <!-- 2-Column Hero Grid: Left Content, Right Live Multi-Agent Product Console -->
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <!-- Left: On-Premise Micro Cloud & Physical AI Agents -->
        <div class="lg:col-span-6 space-y-5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono text-xs font-bold text-[#3d8b5e] tracking-widest uppercase bg-[#3d8b5e]/10 border border-[#3d8b5e]/40 px-2.5 py-0.5 rounded-xs">
              ON-PREMISE MICRO CLOUD
            </span>
            <span class="font-mono text-[10px] text-[#88888c] uppercase tracking-wider">
              // AUTONOMOUS PHYSICAL AI AGENT COLLECTIVE
            </span>
          </div>

          <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black tracking-tight uppercase leading-[1.05] text-white">
            WHERE PHYSICAL AI AGENTS <span class="eye-blink-text inline-block" style="color: #750d37">LIVE</span> & ENFORCE COMPLIANCE.
          </h1>

          <p class="text-[#c8c8cc] text-sm sm:text-base leading-relaxed">
            Shadowverse is an on-premise micro cloud where specialized physical AI agents monitor real-world spaces, correlate multi-modal telemetry—video, audio, text, and sensors—talk peer-to-peer, make decisions, and act autonomously without human intervention.
          </p>

          <p class="text-xs sm:text-sm text-[#88888c] leading-relaxed border-l-2 border-[#750d37] pl-3 py-0.5">
            Built for <strong class="text-white">Enterprises</strong> to halt server room tailgating and physical data breaches (ISO 27001 / DPDP Act), and <strong class="text-white">Hospitals</strong> to eliminate OT sterile breaches and biomedical waste violations (NABH / Pollution Control Board).
          </p>

          <!-- Resident 12-Agent Collective Dock -->
          <div class="space-y-2 pt-1">
            <div class="flex items-center justify-between text-[11px] font-mono text-[#88888c]">
              <span class="uppercase font-bold text-white flex items-center gap-1.5">
                <span class="material-symbols-outlined text-xs text-[#3d8b5e]">hub</span>
                <span>RESIDENT PHYSICAL AI AGENTS (12 ACTIVE)</span>
              </span>
              <span class="text-[10px] text-[#3d8b5e]">PEER-TO-PEER AGENT BUS</span>
            </div>

            <div class="flex overflow-x-auto no-scrollbar gap-1.5 pb-1">
              <button
                v-for="ag in physicalAgents"
                :key="ag.id"
                @click="activeAgentId = ag.id"
                class="px-2.5 py-1.5 border font-mono text-xs rounded-xs flex items-center gap-1.5 shrink-0 transition-all cursor-pointer text-left"
                :class="activeAgentId === ag.id ? 'bg-[#750d37] text-white border-[#750d37] shadow-sm font-bold' : 'bg-[#0a0a0c] text-[#88888c] border-[#1e1e24] hover:text-white hover:border-[#27272a]'"
              >
                <span class="material-symbols-outlined text-sm" :style="{ color: activeAgentId === ag.id ? '#ffffff' : ag.color }">{{ ag.icon }}</span>
                <span class="whitespace-nowrap">{{ ag.name }}</span>
              </button>
            </div>

            <!-- Active Selected Agent Micro-Card -->
            <div class="p-2.5 bg-[#0a0a0c] border border-[#1e1e24] rounded-xs flex items-center justify-between gap-3 text-xs font-mono">
              <div class="flex items-center gap-2 truncate">
                <span class="w-2 h-2 rounded-full bg-[#3d8b5e] shrink-0 animate-pulse"></span>
                <span class="text-white font-bold uppercase truncate">{{ physicalAgents.find(a => a.id === activeAgentId)?.name }}:</span>
                <span class="text-[#a0a0a4] truncate">{{ physicalAgents.find(a => a.id === activeAgentId)?.domain }}</span>
              </div>
              <span class="text-[10px] text-[#3d8b5e] font-bold shrink-0 uppercase">AUTONOMOUS</span>
            </div>
          </div>

          <!-- Primary Actions -->
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <a
              :href="WHATSAPP_HREF"
              target="_blank"
              rel="noopener noreferrer"
              class="industrial-btn industrial-btn-primary !bg-[#3d8b5e] !border-[#3d8b5e] hover:!bg-[#2f6e4a] text-white py-3 px-5 text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
            >
              <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-1 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.8.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/>
              </svg>
              <span>WHATSAPP +91 89218 97800</span>
            </a>

            <a
              :href="MAIL_HREF"
              class="industrial-btn industrial-btn-outline border-[#750d37] hover:bg-[#750d37]/20 text-white py-3 px-5 text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
            >
              <svg class="w-4 h-4 shrink-0 text-[#9a1a4e]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14"/>
                <path d="M3 7l9 6 9-6"/>
              </svg>
              <span>EMAIL THE FOUNDER</span>
            </a>
          </div>

          <!-- Two Direct Product Jump Links -->
          <div class="pt-1 flex flex-wrap items-center gap-3 font-mono text-xs">
            <span class="text-[#88888c]">EXPLORE SOVEREIGN SUITES:</span>
            <router-link
              to="/shadowwatch"
              class="text-white hover:text-[#3d8b5e] border-b border-[#750d37] hover:border-[#3d8b5e] pb-0.5 font-bold transition-colors"
            >
              ShadowWatch (Enterprise) →
            </router-link>
            <span class="text-[#444448]">|</span>
            <router-link
              to="/shadowhops"
              class="text-white hover:text-[#3d8b5e] border-b border-[#3d8b5e] hover:border-white pb-0.5 font-bold transition-colors"
            >
              ShadowHOps (Healthcare) →
            </router-link>
          </div>
        </div>

        <!-- Right: Live Interactive Multi-Agent Product Console -->
        <div class="lg:col-span-6 w-full">
          <ProductConsolePreview />
        </div>
      </div>
    </div>

    <!-- Universal Camera & Sensor Interoperability Strip -->
    <div class="max-w-7xl mx-auto pt-8 md:pt-12 relative z-10">
      <div class="p-3 sm:p-4 bg-[#0a0a0c] border border-[#1e1e20] flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div class="font-mono text-xs text-[#88888c] uppercase tracking-wider shrink-0 flex items-center gap-1.5">
          <span class="material-symbols-outlined text-sm text-[#3d8b5e]">sensors</span>
          <strong class="text-white">UNIVERSAL FIELD HARDWARE INTEROP:</strong>
        </div>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-[#c8c8cc]">
          <span
            v-for="brand in cameraBrands"
            :key="brand"
            class="px-2 py-0.5 bg-[#111113] border border-[#1e1e20] text-[10px]"
          >
            {{ brand }}
          </span>
          <span class="px-2 py-0.5 bg-[#3d8b5e]/10 border border-[#3d8b5e]/40 text-[#3d8b5e] font-bold text-[10px]">
            BACNET · MODBUS · MQTT
          </span>
        </div>
      </div>
    </div>

    <!-- Key Metrics Strip: Sovereign Micro Cloud Core Stats -->
    <div class="max-w-7xl mx-auto pt-4 relative z-10">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 w-full font-mono">
        <div class="industrial-card p-3.5 sm:p-4 text-center border-t-2 border-t-[#3d8b5e] bg-[#0a0a0c]">
          <div class="text-lg sm:text-2xl font-black text-white uppercase tracking-tight">12 AGENTS</div>
          <div class="text-[10px] sm:text-[11px] text-[#3d8b5e] font-bold uppercase tracking-wider mt-1">PHYSICAL AI COLLECTIVE</div>
        </div>
        <div class="industrial-card p-3.5 sm:p-4 text-center border-t-2 border-t-[#3d8b5e] bg-[#0a0a0c]">
          <div class="text-lg sm:text-2xl font-black text-[#3d8b5e] tracking-tight">100% LOCAL</div>
          <div class="text-[10px] sm:text-[11px] text-white font-bold uppercase tracking-wider mt-1">ON-PREMISE MICRO CLOUD</div>
        </div>
        <div class="industrial-card p-3.5 sm:p-4 text-center border-t-2 border-t-[#4a7ebb] bg-[#0a0a0c]">
          <div class="text-lg sm:text-2xl font-black text-white tracking-tight">&lt;80 MS</div>
          <div class="text-[10px] sm:text-[11px] text-[#4a7ebb] font-bold uppercase tracking-wider mt-1">INTER-AGENT CONSENSUS</div>
        </div>
        <div class="industrial-card p-3.5 sm:p-4 text-center border-t-2 border-t-[#750d37] bg-[#0a0a0c]">
          <div class="text-lg sm:text-2xl font-black text-[#750d37] tracking-tight">NABH · DPDP</div>
          <div class="text-[10px] sm:text-[11px] text-white font-bold uppercase tracking-wider mt-1">CONTINUOUS ACCREDITATION</div>
        </div>
      </div>

      <!-- Pure Visual Scroll Indicator -->
      <div class="flex items-center justify-center pt-5 sm:pt-6">
        <a href="#products-suite" aria-label="Scroll to Products" class="flex flex-col items-center gap-1 cursor-pointer group">
          <span class="material-symbols-outlined text-sm text-[#88888c] group-hover:text-white transition-colors">keyboard_arrow_down</span>
        </a>
      </div>
    </div>
  </section>
</template>
