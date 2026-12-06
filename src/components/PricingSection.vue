<script setup lang="ts">
interface ProductPrice {
  name: string
  oneTime: string
  recurring: string
  details: string
}

const individualProducts: ProductPrice[] = [
  {
    name: 'ShadowWatch Essential',
    oneTime: '₹1,00,000',
    recurring: '₹0 / yr',
    details: 'Includes ShadowVerse setup, unlimited camera integration per server, and free remote management.',
  },
  {
    name: 'ShadowWatch Sovereign Compliance',
    oneTime: '₹5,00,000',
    recurring: '₹0 / yr',
    details: 'Includes ShadowVerse setup, Face Login, Logic Lock, audit trails & unlimited cameras per server.',
  },
  {
    name: 'ShadowWatch Connected Access',
    oneTime: '₹10,00,000',
    recurring: '₹0* / yr',
    details: 'Includes ShadowVerse setup + Biometrics, Door Locks & 1 Edge Server (*₹4L/srv if managed).',
  },
  {
    name: 'ShadowWatch Full Facility BMS',
    oneTime: '₹15,00,000',
    recurring: '₹0* / yr',
    details: 'Includes ShadowVerse setup + unlimited servers, PowerFence, Fire Alarms & BMS.',
  },
  {
    name: 'ShadowVerse (On-Premise Infrastructure)',
    oneTime: 'Included with ShadowWatch',
    recurring: '₹4,00,000 / srv / yr (managed)',
    details: 'Unlimited camera integration per server, free remote management, ₹7,000 per on-premise visit.',
  },
]
</script>

<template>
  <section id="pricing" class="py-16 md:py-24 px-4 sm:px-6 lg:px-10 border-b border-[#26262C] bg-[#101012] relative">
    <div class="w-full space-y-12">

      <!-- Section Header -->
      <div class="max-w-4xl space-y-2.5">
        <div class="section-tag">TRANSPARENT ON-PREMISE PRICING · FREE REMOTE SERVICE · ₹7,000 / ON-PREM VISIT</div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-[#F5F7FF] leading-[1.1]">
          FREE REMOTE SERVICE · ₹7,000 PER ON-PREMISE VISIT
        </h2>
        <p class="text-sm sm:text-base text-[#F5F7FF] leading-relaxed">
          Own your on-premise software outright with predictable annual infrastructure &amp; AI options — saving 95%+ over public cloud AI streaming. Remote service is free; on-premise visits are ₹7,000 per visit.
        </p>
      </div>

      <!-- Included Benefits Strip -->
      <div class="fluid-grid-sm font-mono">
        <div class="industrial-card p-4 bg-[#0A0A0C] space-y-1">
          <div class="flex items-center gap-2 text-xs font-black uppercase text-[#F5F7FF]">
            <span class="material-symbols-outlined text-base">videocam</span>
            <span>UNLIMITED CAMERAS / SERVER</span>
          </div>
          <p class="text-xs font-sans text-[#F5F7FF]">Connect unlimited cameras per server with zero per-camera connection tax.</p>
        </div>

        <div class="industrial-card p-4 bg-[#0A0A0C] space-y-1">
          <div class="flex items-center gap-2 text-xs font-black uppercase text-[#F5F7FF]">
            <span class="material-symbols-outlined text-base">cloud_done</span>
            <span>FREE REMOTE MANAGEMENT</span>
          </div>
          <p class="text-xs font-sans text-[#F5F7FF]">Remote monitoring, updates &amp; health checks are included at ₹0.</p>
        </div>

        <div class="industrial-card p-4 bg-[#0A0A0C] space-y-1">
          <div class="flex items-center gap-2 text-xs font-black uppercase text-[#F5F7FF]">
            <span class="material-symbols-outlined text-base">engineering</span>
            <span>₹7,000 / ON-PREM VISIT</span>
          </div>
          <p class="text-xs font-sans text-[#F5F7FF]">Pay only when an on-site engineering visit is requested.</p>
        </div>

        <div class="industrial-card p-4 bg-[#0A0A0C] space-y-1">
          <div class="flex items-center gap-2 text-xs font-black uppercase text-[#F5F7FF]">
            <span class="material-symbols-outlined text-base">dns</span>
            <span>SHADOWVERSE SETUP INCLUDED</span>
          </div>
          <p class="text-xs font-sans text-[#F5F7FF]">ShadowWatch pricing covers your on-premise ShadowVerse installation.</p>
        </div>
      </div>

      <!-- 2.1 Individual Product Prices -->
      <div class="space-y-4">
        <div class="font-mono text-xs font-bold uppercase tracking-wider text-[#F5F7FF] flex items-center gap-2">
          <span class="material-symbols-outlined text-base">receipt_long</span>
          <span>INDIVIDUAL PRODUCT PRICES</span>
        </div>

        <div class="industrial-card bg-[#0A0A0C] p-0">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse font-mono text-xs min-w-[680px]">
              <thead>
                <tr class="bg-[#101012] border-b border-[#26262C] text-[#F5F7FF] font-bold uppercase tracking-wider">
                  <th class="p-4">PRODUCT</th>
                  <th class="p-4">ONE-TIME FEE</th>
                  <th class="p-4">ANNUAL / MONTHLY FEE</th>
                  <th class="p-4">WHAT YOU GET</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#26262C]">
                <tr
                  v-for="item in individualProducts"
                  :key="item.name"
                  class="hover:bg-[#17171B] transition-colors"
                >
                  <td class="p-4 font-bold text-[#F5F7FF]">{{ item.name }}</td>
                  <td class="p-4 font-black text-[#F5F7FF] whitespace-nowrap">{{ item.oneTime }}</td>
                  <td class="p-4 font-bold text-[#F5F7FF] whitespace-nowrap">{{ item.recurring }}</td>
                  <td class="p-4 font-sans text-xs sm:text-sm text-[#F5F7FF]">{{ item.details }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 5-Year Client Cost Comparison -->
      <div class="industrial-card bg-[#0A0A0C] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="font-mono text-xs font-bold uppercase tracking-wider text-[#F5F7FF] flex items-center gap-2">
            <span class="material-symbols-outlined text-base">savings</span>
            <span>5-YEAR COST FOR 200 CAMERAS</span>
          </div>
          <p class="text-xs sm:text-sm text-[#F5F7FF] leading-relaxed">
            Public Cloud AI (AWS/GCP streaming + storage + fiber) costs <strong>₹47.91 Crore</strong> over 5 years and risks ₹250 Cr DPDP fines. Shadowverse (including client-owned servers) costs just <strong>₹1.58–₹2.14 Crore</strong>.
          </p>
        </div>
        <div class="shrink-0 font-mono text-left md:text-right border-t md:border-t-0 md:border-l border-[#26262C] pt-3 md:pt-0 md:pl-6">
          <div class="text-lg sm:text-2xl font-black text-[#F5F7FF]">SAVE ₹45.8–₹46.3 CR</div>
          <div class="text-xs font-bold text-[#F5F7FF] uppercase">95%+ LOWER 5-YEAR TCO</div>
        </div>
      </div>

    </div>
  </section>
</template>
