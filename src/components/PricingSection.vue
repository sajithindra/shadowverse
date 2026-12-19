<script setup lang="ts">
import { SHADOWWATCH_PRICING_ROWS } from '../data/shadowwatchPricing'

const pricingComparisonRows = SHADOWWATCH_PRICING_ROWS

function cellTone(val: string, isRecommendedCol = false) {
  if (val.startsWith('✓') || val === 'FREE LIFETIME') {
    return isRecommendedCol ? 'text-accent-teal font-bold' : 'text-accent-teal'
  }
  if (val.startsWith('✗')) return 'text-ink-muted'
  if (val.startsWith('Excluded') || val.startsWith('Separate Product')) return 'text-ink-muted italic'
  if (val === 'ShadowWatch Only') return 'text-accent font-bold'
  if (val === 'ShadowVerse + ShadowWatch') return isRecommendedCol ? 'text-accent-teal font-bold' : 'text-accent-teal font-bold'
  return isRecommendedCol ? 'text-ink font-bold' : 'text-ink'
}

const baselineIncludes = [
  'ShadowWatch is a 100% one-time perpetual fee — no renewals, no AMC, and no further software payments',
  'Plan 1 (₹1,00,000) includes ShadowWatch Only; Plans 2, 3, and 4 include ShadowVerse + ShadowWatch',
  'ShadowVision AI is a separate product priced at ₹4,00,000 per server',
  'Unlimited cameras per server — zero per-camera connection tax',
  '₹0 remote management, health monitoring & software updates for life',
  '₹7,000 flat service charge only when an optional in-person engineering visit is requested',
]
</script>

<template>
  <section id="pricing" class="sv-section-alt">
    <div class="w-full space-y-10">
      <!-- Header: Stated Once -->
      <div class="max-w-3xl space-y-2.5">
        <div class="section-tag">ON-PREMISE PRICING</div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-ink leading-[1.1]">
          OWN YOUR SOFTWARE. ZERO CLOUD TAX.
        </h2>
        <p class="text-sm sm:text-base text-ink-muted leading-relaxed">
          Predictable one-time licensing deployed on your own hardware — saving 95%+ over public cloud video AI.
        </p>
      </div>

      <!-- ShadowWatch Four-Tier Plan Comparison Matrix -->
      <div class="space-y-3">
        <div class="font-mono text-xs font-bold uppercase tracking-wider text-accent flex items-center gap-2">
          <span class="material-symbols-outlined text-base">receipt_long</span>
          <span>SHADOWWATCH FOUR-TIER PLAN COMPARISON MATRIX</span>
        </div>

        <div class="industrial-card p-0">
          <div class="sv-table-wrap border-0">
            <table class="sv-table min-w-[780px]">
              <thead>
                <tr class="align-top">
                  <th class="w-[26%]">PLATFORM CAPABILITY / FEATURE</th>
                  <th class="text-center">
                    <div>PLAN 1 · ESSENTIAL</div>
                    <div class="text-[10px] text-ink-muted mt-0.5">SHADOWWATCH ONLY</div>
                    <div class="text-accent font-black mt-0.5">(₹1,00,000)</div>
                  </th>
                  <th class="text-center bg-accent-teal/10 border-x border-accent-teal/30">
                    <div class="text-accent-teal">PLAN 2 ★ RECOMMENDED</div>
                    <div class="mt-0.5">SOVEREIGN COMPLIANCE</div>
                    <div class="text-[10px] text-accent-teal mt-0.5">SHADOWVERSE + SHADOWWATCH</div>
                    <div class="text-accent-teal font-black mt-0.5">(₹5,00,000)</div>
                  </th>
                  <th class="text-center">
                    <div>PLAN 3 · CONNECTED ACCESS</div>
                    <div class="text-[10px] text-accent-teal mt-0.5">SHADOWVERSE + SHADOWWATCH</div>
                    <div class="text-accent font-black mt-0.5">(₹10,00,000)</div>
                  </th>
                  <th class="text-center">
                    <div>PLAN 4 · FULL FACILITY BMS</div>
                    <div class="text-[10px] text-accent-teal mt-0.5">SHADOWVERSE + SHADOWWATCH</div>
                    <div class="text-accent font-black mt-0.5">(₹15,00,000)</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="row in pricingComparisonRows"
                  :key="row.feature"
                  :class="row.highlightRow ? 'bg-accent/5' : ''"
                >
                  <td class="align-top">
                    <div class="font-bold text-ink">{{ row.feature }}</div>
                    <div v-if="row.sublabel" class="font-sans text-xs text-ink-muted mt-0.5">
                      {{ row.sublabel }}
                    </div>
                  </td>
                  <td class="text-center align-middle" :class="cellTone(row.plan1)">
                    {{ row.plan1 }}
                  </td>
                  <td
                    class="text-center align-middle bg-accent-teal/5 border-x border-accent-teal/20"
                    :class="cellTone(row.plan2, true)"
                  >
                    {{ row.plan2 }}
                  </td>
                  <td class="text-center align-middle" :class="cellTone(row.plan3)">
                    {{ row.plan3 }}
                  </td>
                  <td class="text-center align-middle" :class="cellTone(row.plan4)">
                    {{ row.plan4 }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p class="text-xs text-ink-muted font-sans">
          * ShadowWatch is a 100% one-time perpetual software fee in INR (excl. 18% GST) — no further software payments required. Hardware is client-owned.
        </p>
      </div>

      <!-- Consolidated Support Terms + 5-Year TCO (No Duplication) -->
      <div class="fluid-grid items-stretch">
        <div class="industrial-card bg-canvas p-5 sm:p-6 space-y-3">
          <div class="font-mono text-xs font-bold uppercase tracking-wider text-accent flex items-center gap-2">
            <span class="material-symbols-outlined text-base">verified</span>
            <span>INCLUDED BASELINE &amp; SUPPORT TERMS</span>
          </div>
          <ul class="space-y-2 text-xs sm:text-sm text-ink-muted font-sans">
            <li v-for="point in baselineIncludes" :key="point" class="flex items-start gap-2">
              <span class="text-accent-teal font-mono font-bold shrink-0">✓</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>

        <div class="industrial-card bg-canvas p-5 sm:p-6 border-l-4 border-l-accent-teal flex flex-col justify-between gap-4">
          <div class="space-y-1.5">
            <div class="font-mono text-xs font-bold uppercase tracking-wider text-accent-teal flex items-center gap-2">
              <span class="material-symbols-outlined text-base">savings</span>
              <span>5-YEAR TCO FOR 200 CAMERAS</span>
            </div>
            <p class="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Public Cloud AI (AWS/GCP streaming, storage &amp; fiber) costs
              <strong class="text-accent-rose">₹47.91 Crore</strong> over 5 years. Shadowverse on client-owned servers costs
              <strong class="text-accent-teal">₹1.58–₹2.14 Crore</strong>.
            </p>
          </div>
          <div class="pt-3 border-t border-border-subtle flex items-baseline justify-between font-mono">
            <span class="text-lg sm:text-xl font-black text-accent-teal">SAVE ₹45.8–₹46.3 CR</span>
            <span class="sv-badge sv-badge-teal">95%+ LOWER TCO</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
