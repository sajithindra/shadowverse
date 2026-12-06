<script setup lang="ts">
</script>

<template>
  <section id="products-suite" class="py-16 md:py-24 px-4 sm:px-6 lg:px-10 border-b border-[#26262C] bg-[#101012] relative">
    <div class="w-full space-y-10 md:space-y-12">

      <!-- Section Header (Aligned Left to Match Command Axis) -->
      <div class="max-w-3xl space-y-2.5">
        <div class="section-tag">TWO CORE PLATFORMS</div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-[#F5F7FF] leading-[1.1]">
          TURN EVERY CAMERA INTO A PROFIT &amp; PROTECTION ENGINE
        </h2>
        <p class="text-sm sm:text-base text-[#F5F7FF] leading-relaxed">
          Ordinary cameras only record mistakes after money is lost. Shadowverse detects VIPs, fraudsters, theft, and compliance breaches in real time — protecting revenue and reputation automatically.
        </p>
      </div>

      <!-- Two Flagship Product Platforms Side by Side -->
      <div class="fluid-grid items-stretch">

        <!-- PLATFORM 01: SHADOWWATCH (ENTERPRISE) -->
        <div class="industrial-card p-6 md:p-8 bg-[#0A0A0C] flex flex-col justify-between space-y-6">
          <div class="space-y-5">
            <div class="flex items-center justify-between pb-3 border-b border-[#26262C]">
              <div class="flex items-center gap-2.5">
                <span class="w-9 h-9 bg-[#101012] border border-[#F5F7FF]/40 flex items-center justify-center">
                  <span class="material-symbols-outlined text-lg text-[#F5F7FF]">visibility</span>
                </span>
                <span class="font-mono text-xs font-bold text-[#F5F7FF] tracking-wider">FILE // 01</span>
              </div>
              <span class="text-xs font-mono text-[#F5F7FF] bg-[#101012] px-2.5 py-1 border border-[#26262C] font-bold">
                ENTERPRISE &amp; RETAIL
              </span>
            </div>

            <div>
              <h3 class="text-2xl font-black uppercase text-[#F5F7FF] tracking-tight">
                ShadowWatch
              </h3>
              <div class="text-xs font-mono text-[#F5F7FF] font-bold uppercase tracking-wider mt-1">
                Revenue Intelligence, VIP Detection &amp; Loss Prevention
              </div>
            </div>

            <p class="text-sm text-[#F5F7FF] leading-relaxed">
              Spot high-value VIPs the moment they walk in, stop theft and fraud before money leaves the building, and understand customer and employee behaviour across every floor.
            </p>

            <div class="divide-y divide-[#26262C] border-t border-b border-[#26262C] text-sm text-[#F5F7FF]">
              <div class="py-3.5 flex items-start gap-3">
                <span class="material-symbols-outlined text-lg text-[#F5F7FF] shrink-0 mt-0.5">workspace_premium</span>
                <div>
                  <strong class="block font-bold">VIP Customer Detection</strong>
                  <span class="text-xs text-[#F5F7FF] leading-relaxed">
                    Instantly alerts your team when a VIP or repeat high-value client arrives so you close more deals.
                  </span>
                </div>
              </div>

              <div class="py-3.5 flex items-start gap-3">
                <span class="material-symbols-outlined text-lg text-[#F5F7FF] shrink-0 mt-0.5">analytics</span>
                <div>
                  <strong class="block font-bold">Customer &amp; Employee Behaviour Analysis</strong>
                  <span class="text-xs text-[#F5F7FF] leading-relaxed">
                    Track footfall, dwell zones, and floor behaviour to improve conversions and team performance.
                  </span>
                </div>
              </div>

              <div class="py-3.5 flex items-start gap-3">
                <span class="material-symbols-outlined text-lg text-[#F5F7FF] shrink-0 mt-0.5">gpp_maybe</span>
                <div>
                  <strong class="block font-bold">Reported Fraudster Entry Notification</strong>
                  <span class="text-xs text-[#F5F7FF] leading-relaxed">
                    Immediately notifies management the moment a previously reported fraudster or blacklisted person enters your office.
                  </span>
                </div>
              </div>

              <div class="py-3.5 flex items-start gap-3">
                <span class="material-symbols-outlined text-lg text-[#F5F7FF] shrink-0 mt-0.5">shield</span>
                <div>
                  <strong class="block font-bold">Real-Time Theft &amp; Loss Prevention</strong>
                  <span class="text-xs text-[#F5F7FF] leading-relaxed">
                    Detects shoplifting, tailgating, and inventory theft immediately — stopping silent profit loss.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="pt-2">
            <router-link
              to="/shadowwatch"
              class="industrial-btn industrial-btn-primary w-full sm:w-auto py-3 px-5 text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              <span>EXPLORE SHADOWWATCH</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </router-link>
          </div>
        </div>

        <!-- PLATFORM 02: SHADOWHOPS (HEALTHCARE) -->
        <div class="industrial-card p-6 md:p-8 bg-[#0A0A0C] flex flex-col justify-between space-y-6">
          <div class="space-y-5">
            <div class="flex items-center justify-between pb-3 border-b border-[#26262C]">
              <div class="flex items-center gap-2.5">
                <span class="w-9 h-9 bg-[#101012] border border-[#F5F7FF]/40 flex items-center justify-center">
                  <span class="material-symbols-outlined text-lg text-[#F5F7FF]">local_hospital</span>
                </span>
                <span class="font-mono text-xs font-bold text-[#F5F7FF] tracking-wider">FILE // 02</span>
              </div>
              <span class="text-xs font-mono text-[#F5F7FF] bg-[#101012] px-2.5 py-1 border border-[#26262C] font-bold">
                HOSPITALS &amp; HEALTHCARE
              </span>
            </div>

            <div>
              <h3 class="text-2xl font-black uppercase text-[#F5F7FF] tracking-tight">
                ShadowHOps
              </h3>
              <div class="text-xs font-mono text-[#F5F7FF] font-bold uppercase tracking-wider mt-1">
                Real-Time Accreditation Compliance &amp; Fraud Protection
              </div>
            </div>

            <p class="text-sm text-[#F5F7FF] leading-relaxed">
              Keep your hospital accreditation protected 24/7 with automatic real-time compliance checks, instant fraudster entry alerts, and inspection-ready proof.
            </p>

            <div class="divide-y divide-[#26262C] border-t border-b border-[#26262C] text-sm text-[#F5F7FF]">
              <div class="py-3.5 flex items-start gap-3">
                <span class="material-symbols-outlined text-lg text-[#F5F7FF] shrink-0 mt-0.5">verified_user</span>
                <div>
                  <strong class="block font-bold">Real-Time Accreditation Compliance Check</strong>
                  <span class="text-xs text-[#F5F7FF] leading-relaxed">
                    Continuously verifies hospital safety and accreditation standards so you stay inspection-ready without manual paperwork.
                  </span>
                </div>
              </div>

              <div class="py-3.5 flex items-start gap-3">
                <span class="material-symbols-outlined text-lg text-[#F5F7FF] shrink-0 mt-0.5">gpp_maybe</span>
                <div>
                  <strong class="block font-bold">Reported Fraudster Entry Notification</strong>
                  <span class="text-xs text-[#F5F7FF] leading-relaxed">
                    Immediately notifies hospital security and management if a previously reported fraudster enters the premises.
                  </span>
                </div>
              </div>

              <div class="py-3.5 flex items-start gap-3">
                <span class="material-symbols-outlined text-lg text-[#F5F7FF] shrink-0 mt-0.5">door_sliding</span>
                <div>
                  <strong class="block font-bold">OT Sterile &amp; Bio-Waste Compliance</strong>
                  <span class="text-xs text-[#F5F7FF] leading-relaxed">
                    Flags sterile-zone breaches and unsafe waste disposal instantly to protect your hospital license.
                  </span>
                </div>
              </div>

              <div class="py-3.5 flex items-start gap-3">
                <span class="material-symbols-outlined text-lg text-[#F5F7FF] shrink-0 mt-0.5">personal_injury</span>
                <div>
                  <strong class="block font-bold">Patient Safety &amp; Legal Defense</strong>
                  <span class="text-xs text-[#F5F7FF] leading-relaxed">
                    Instant pre-fall alerts and tamper-proof video records protect patients and defend against costly claims.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="pt-2">
            <router-link
              to="/shadowhops"
              class="industrial-btn industrial-btn-primary w-full sm:w-auto py-3 px-5 text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              <span>EXPLORE SHADOWHOPS</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </router-link>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
