<script setup lang="ts">
import { THEME } from '../utils/theme'

const useCases = [
  {
    code: 'USE CASE // 01',
    icon: 'security',
    accent: THEME.cyan,
    title: 'ENTERPRISE COMPLIANCE',
    badge: 'DPDP · ISO 27001 · SOC 2',
    summary:
      'Built for Enterprises to automate physical security audits and continuous statutory compliance across server rooms, offices, and branches.',
    points: [
      { icon: 'gavel', label: 'DPDP Act, 2023 (India)', detail: 'Physical security safeguards, data masking & consent enforcement under Section 8(5).' },
      { icon: 'security', label: 'ISO/IEC 27001 (Annex A.11)', detail: 'Physical & environmental security controls, anti-tailgating & entry audit trails.' },
      { icon: 'verified_user', label: 'SOC 2 Type II', detail: 'Automated physical access monitoring, visitor logs & restricted zone verification.' },
      { icon: 'credit_card', label: 'PCI-DSS 4.0', detail: 'Clean desk policy enforcement, phone camera detection & secure workspace controls.' },
      { icon: 'account_balance', label: 'RBI / SEBI Physical & BFSI Norms', detail: 'Server vault access control, treasury monitoring & branch compliance logs.' },
      { icon: 'local_fire_department', label: 'Fire & Industrial Safety Compliance', detail: 'Fire & IR alarm sensor integration, exit clearance & PPE enforcement.' },
    ],
  },
  {
    code: 'USE CASE // 02',
    icon: 'local_hospital',
    accent: THEME.teal,
    title: 'HOSPITAL ACCREDITATION',
    badge: 'NABH · JCI · NABL · PCB',
    summary:
      'Built for Hospitals to maintain inspection-ready accreditation standards across operation theatres, ICUs, pharmacies, and labs in real time.',
    points: [
      { icon: 'local_hospital', label: 'NABH 5th Edition', detail: 'Infection control (HIC.4), pre-fall sentinel alerts (COP.9) & patient safety readiness.' },
      { icon: 'workspace_premium', label: 'JCI (Joint Commission International)', detail: 'Global sterile zone governance, Pink Code alerts & continuous facility safety proof.' },
      { icon: 'delete_forever', label: 'Pollution Control Board (SPCB / CPCB)', detail: 'Bio-Medical Waste Management Rules, 2016 segregation & monthly violation manifests.' },
      { icon: 'biotech', label: 'NABL', detail: 'Clinical laboratory access monitoring & specimen cold-chain compliance.' },
      { icon: 'medication', label: 'Narcotics & Drug Room Standards', detail: 'Controlled pharmacy vault access tracking & tampering prevention 24/7.' },
      { icon: 'local_fire_department', label: 'Hospital Fire & Life Safety (NOC)', detail: 'NICU/ICU emergency readiness, fire sensor correlation & exit verification.' },
    ],
  },
]
</script>

<template>
  <section id="use-cases" class="sv-section-alt">
    <div class="w-full space-y-10 md:space-y-12">
      <!-- Section Header -->
      <div class="max-w-3xl space-y-2.5">
        <div class="section-tag">USE CASES</div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-ink leading-[1.1]">
          COMPLIANCE &amp; ACCREDITATION ON AUTOPILOT
        </h2>
        <p class="text-sm sm:text-base text-ink-muted leading-relaxed">
          Two core ways organizations deploy Shadowverse — automating statutory compliance for enterprises and continuous accreditation readiness for hospitals.
        </p>
      </div>

      <!-- Two Big Use Case Dossier Cards -->
      <div class="fluid-grid items-stretch">
        <div
          v-for="uc in useCases"
          :key="uc.code"
          class="industrial-card bg-canvas p-6 sm:p-8 flex flex-col justify-between space-y-6"
        >
          <div class="space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border-subtle">
              <div class="flex items-center gap-2.5">
                <span class="w-9 h-9 bg-surface border flex items-center justify-center" :style="{ borderColor: `${uc.accent}55` }">
                  <span class="material-symbols-outlined text-lg" :style="{ color: uc.accent }">{{ uc.icon }}</span>
                </span>
                <span class="font-mono text-xs font-bold tracking-wider" :style="{ color: uc.accent }">{{ uc.code }}</span>
              </div>
              <span class="sv-badge text-xs">
                {{ uc.badge }}
              </span>
            </div>

            <div class="space-y-2">
              <h3 class="text-xl sm:text-2xl font-black uppercase text-ink tracking-tight">
                {{ uc.title }}
              </h3>
              <p class="text-sm sm:text-base text-ink-muted leading-relaxed">
                {{ uc.summary }}
              </p>
            </div>

            <div class="divide-y divide-border-subtle border-t border-b border-border-subtle">
              <div
                v-for="pt in uc.points"
                :key="pt.label"
                class="py-3.5 flex items-start gap-3"
              >
                <span class="material-symbols-outlined text-lg shrink-0 mt-0.5" :style="{ color: uc.accent }">{{ pt.icon }}</span>
                <div>
                  <strong class="block text-sm font-bold text-ink">{{ pt.label }}</strong>
                  <span class="text-xs text-ink-muted leading-relaxed">{{ pt.detail }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
