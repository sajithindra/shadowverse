<script setup lang="ts">
const emit = defineEmits(['openPrivacy', 'openTerms', 'openDpdpPortal', 'openScalability'])
</script>

<template>
  <footer
    class="relative border-t border-[#26262C] bg-[#0A0A0C] font-mono text-xs text-[#F5F7FF] overflow-hidden select-none"
  >
    <!-- Top 2px Sovereign Brand Accent Line -->
    <div class="h-[2px] w-full bg-gradient-to-r from-[#38BDF8] via-[#A5B4FC] to-[#2DD4BF] opacity-80"></div>

    <div class="w-full px-4 sm:px-6 lg:px-10 py-10 md:py-14 space-y-10">
      <!-- Main 4-Column Industrial Grid -->
      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-10 pb-8 border-b border-[#26262C]"
      >
        <!-- COL 1: Brand & Sovereign Identity (lg:col-span-4) -->
        <div class="lg:col-span-4 space-y-4">
          <div class="flex items-center gap-2.5">
            <span
              class="font-black tracking-[4px] text-lg md:text-xl text-white uppercase leading-none"
            >
              SHADOWVERSE
            </span>
            <span
              class="px-2 py-0.5 bg-[#38BDF8]/10 border border-[#38BDF8]/40 text-[10px] text-[#38BDF8] font-bold uppercase tracking-wider"
            >
              SOVEREIGN CLOUD
            </span>
          </div>

          <p class="text-xs text-[#B8C0D9] leading-relaxed font-sans">
            Shadowverse is the Sovereign Private AI Cloud powering ShadowWatch (12,000+ camera
            management) and ShadowVision AI (autonomous action agents) — 100% on-premise, zero
            public cloud dependency.
          </p>

          <!-- Live Status Telemetry Pill -->
          <div
            class="inline-flex items-center gap-2 px-3 py-1.5 bg-[#101012] border border-[#26262C] text-[10px] font-bold text-[#2DD4BF]"
          >
            <span class="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse"></span>
            <span>SYSTEM STATUS: 100% PRIVATE LOCAL SERVER ACTIVE</span>
          </div>
        </div>

        <!-- COL 2: Ecosystem Navigation (lg:col-span-3) -->
        <div class="lg:col-span-3 space-y-3">
          <div
            class="text-xs text-[#8992AA] font-bold uppercase tracking-widest pb-1 border-b border-[#26262C]"
          >
            // ECOSYSTEM NAVIGATION
          </div>
          <ul class="space-y-0.5 text-xs font-semibold">
            <li>
              <a
                href="/#problem"
                class="text-[#B8C0D9] hover:text-white transition-colors flex items-center gap-1.5 py-1.5 -my-0.5"
              >
                <span class="text-[#38BDF8] font-bold">01.</span>
                <span>PROBLEM & BLINDSPOTS</span>
              </a>
            </li>
            <li>
              <a
                href="/#facts"
                class="text-[#B8C0D9] hover:text-white transition-colors flex items-center gap-1.5 py-1.5 -my-0.5"
              >
                <span class="text-[#38BDF8] font-bold">02.</span>
                <span>HUMAN VS VISION AI</span>
              </a>
            </li>
            <li>
              <a
                href="/#architecture"
                class="text-[#B8C0D9] hover:text-white transition-colors flex items-center gap-1.5 py-1.5 -my-0.5"
              >
                <span class="text-[#38BDF8] font-bold">03.</span>
                <span>4-LAYER ECOSYSTEM</span>
              </a>
            </li>
            <li>
              <router-link
                to="/shadowwatch"
                class="text-[#B8C0D9] hover:text-white transition-colors flex items-center gap-1.5 py-1.5 -my-0.5"
              >
                <span class="text-[#38BDF8] font-bold">04.</span>
                <span>SHADOWWATCH PLATFORM</span>
              </router-link>
            </li>
            <li>
              <router-link
                to="/shadowhops"
                class="text-[#B8C0D9] hover:text-white transition-colors flex items-center gap-1.5 py-1.5 -my-0.5"
              >
                <span class="text-[#2DD4BF] font-bold">05.</span>
                <span>SHADOWHOPS (HEALTHCARE OPS)</span>
              </router-link>
            </li>
            <li>
              <a
                href="/#logiclock"
                class="text-[#B8C0D9] hover:text-white transition-colors flex items-center gap-1.5 py-1.5 -my-0.5"
              >
                <span class="text-[#60A5FA] font-bold">06.</span>
                <span>INTEGRATIONS</span>
              </a>
            </li>
            <li>
              <a
                href="/#scenarios"
                class="text-[#B8C0D9] hover:text-white transition-colors flex items-center gap-1.5 py-1.5 -my-0.5"
              >
                <span class="text-[#A5B4FC] font-bold">07.</span>
                <span>SHADOWVISION AI AGENTS</span>
              </a>
            </li>
            <li>
              <a
                href="/scalability/1"
                @click.prevent="emit('openScalability')"
                class="text-[#B8C0D9] hover:text-white transition-colors flex items-center gap-1.5 font-bold py-1.5 -my-0.5"
              >
                <span class="text-[#38BDF8] font-bold">08.</span>
                <span>SCALABILITY</span>
              </a>
            </li>
          </ul>
        </div>

        <!-- COL 3: Statutory Framework & Legal (lg:col-span-3) -->
        <div class="lg:col-span-3 space-y-3">
          <div
            class="text-xs text-[#8992AA] font-bold uppercase tracking-widest pb-1 border-b border-[#26262C]"
          >
            // COMPLIANCE & PRESENTATIONS
          </div>
          <div class="space-y-2.5 text-xs">
            <a
              href="/scalability/1"
              @click.prevent="emit('openScalability')"
              class="w-full text-left p-2.5 bg-[#38BDF8]/10 border border-[#38BDF8]/40 text-white hover:bg-[#38BDF8]/20 transition-[background-color,border-color] duration-200 ease-out block font-mono text-[11px] cursor-pointer shadow-md"
            >
              <div class="font-black text-[#38BDF8] uppercase flex items-center gap-1.5">
                <span class="material-symbols-outlined text-base text-[#38BDF8]">visibility</span>
                <span>SCALABILITY</span>
              </div>
              <div class="text-[9px] text-[#B8C0D9] mt-0.5 font-sans">
                SIX STATIONS · TOPOLOGY TO COST
              </div>
            </a>

            <button
              @click="emit('openPrivacy')"
              class="w-full text-left p-2 bg-[#101012] border border-[#26262C] hover:border-[#38BDF8]/60 text-[#F5F7FF] hover:text-white transition-[border-color,color] duration-200 ease-out block font-mono text-[11px] cursor-pointer"
            >
              <div class="font-bold text-white uppercase">PRIVACY POLICY</div>
              <div class="text-[9px] text-[#8992AA] mt-0.5">DPDP ACT 2023 (ACT 22 OF 2023)</div>
            </button>

            <button
              @click="emit('openTerms')"
              class="w-full text-left p-2 bg-[#101012] border border-[#26262C] hover:border-[#38BDF8]/60 text-[#F5F7FF] hover:text-white transition-[border-color,color] duration-200 ease-out block font-mono text-[11px] cursor-pointer"
            >
              <div class="font-bold text-white uppercase">TERMS & CONDITIONS</div>
              <div class="text-[9px] text-[#8992AA] mt-0.5">OPERATOR SYSTEM LICENSE</div>
            </button>

            <router-link
              to="/dpdp"
              class="w-full text-left p-2 bg-[#A5B4FC]/10 border border-[#A5B4FC]/40 text-white hover:bg-[#A5B4FC]/20 transition-[background-color,border-color] duration-200 ease-out block font-mono text-[11px] cursor-pointer"
            >
              <div class="font-bold text-white uppercase flex items-center justify-between">
                <span>DPDP ACT 2023 HUB</span>
                <span class="text-[9px] text-[#A5B4FC]">STATUTE</span>
              </div>
              <div class="text-[9px] text-[#B8C0D9] mt-0.5">STATUTE & HOSPITAL GUIDE (44 SEC)</div>
            </router-link>

            <button
              @click="emit('openDpdpPortal')"
              class="w-full text-left p-2 bg-[#2DD4BF]/10 border border-[#2DD4BF]/40 text-white hover:bg-[#2DD4BF]/20 transition-[background-color,border-color] duration-200 ease-out block font-mono text-[11px] cursor-pointer"
            >
              <div class="font-bold text-[#2DD4BF] uppercase">DATA PROTECTION PORTAL</div>
              <div class="text-[9px] text-[#B8C0D9] mt-0.5">DATA PRINCIPAL RIGHTS HANDLER</div>
            </button>
          </div>
        </div>

        <!-- COL 4: Direct Support & Contact (lg:col-span-2) -->
        <div class="lg:col-span-2 space-y-3">
          <div
            class="text-xs text-[#8992AA] font-bold uppercase tracking-widest pb-1 border-b border-[#26262C]"
          >
            // CONTACT
          </div>
          <div class="space-y-2 text-xs">
            <div>
              <span class="text-[9px] text-[#8992AA] block uppercase">WHATSAPP:</span>
              <a
                href="https://wa.me/918921897800"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[#2DD4BF] hover:text-white font-bold transition-colors block text-[11px] truncate py-1.5"
              >
                +91 89218 97800
              </a>
            </div>
            <div>
              <span class="text-[9px] text-[#8992AA] block uppercase">EMAIL:</span>
              <a
                href="mailto:founder@shadowverse.in"
                class="text-[#38BDF8] hover:text-white font-bold transition-colors block text-[11px] truncate py-1.5"
              >
                founder@shadowverse.in
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Credits & Copyright Row -->
      <div
        class="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8992AA] font-mono pt-2"
      >
        <div class="text-center sm:text-left text-[11px]">
          © 2026 <strong class="text-white font-bold">SHADOWVERSE CLOUD</strong>. ALL RIGHTS
          RESERVED.
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 text-[11px]">
          <span class="px-2.5 py-1 bg-[#101012] border border-[#26262C]">
            IMAGINED BY <strong class="text-white font-black">SAJITHINDRA</strong>
          </span>
          <span class="px-2.5 py-1 bg-[#101012] border border-[#26262C]">
            PROGRAMMED BY <strong class="text-[#F5F7FF] font-black">SURVMONX LLP</strong>
          </span>
        </div>
      </div>
    </div>
  </footer>
</template>
