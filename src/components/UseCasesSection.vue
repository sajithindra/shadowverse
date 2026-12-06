<script setup lang="ts">
const useCases = [
  {
    code: 'USE CASE // 01',
    icon: 'security',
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
  <section id="use-cases" class="py-16 md:py-24 px-4 sm:px-6 lg:px-10 border-b border-[#26262C] bg-[#101012] relative">
    <div class="w-full space-y-10 md:space-y-12">
      <!-- Section Header -->
      <div class="max-w-3xl space-y-2.5">
        <div class="section-tag">USE CASES</div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-[#F5F7FF] leading-[1.1]">
          COMPLIANCE &amp; ACCREDITATION ON AUTOPILOT
        </h2>
        <p class="text-sm sm:text-base text-[#F5F7FF] leading-relaxed">
          Two core ways organizations deploy Shadowverse — automating statutory compliance for enterprises and continuous accreditation readiness for hospitals.
        </p>
      </div>

      <!-- Two Big Use Case Dossier Cards -->
      <div class="fluid-grid items-stretch">
        <div
          v-for="uc in useCases"
          :key="uc.code"
          class="industrial-card bg-[#0A0A0C] p-6 sm:p-8 flex flex-col justify-between space-y-6"
        >
          <div class="space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#26262C]">
              <div class="flex items-center gap-2.5">
                <span class="w-9 h-9 bg-[#101012] border border-[#F5F7FF]/40 flex items-center justify-center">
                  <span class="material-symbols-outlined text-lg text-[#F5F7FF]">{{ uc.icon }}</span>
                </span>
                <span class="font-mono text-xs font-bold text-[#F5F7FF] tracking-wider">{{ uc.code }}</span>
              </div>
              <span class="font-mono text-xs px-2.5 py-1 bg-[#101012] border border-[#26262C] text-[#F5F7FF] font-bold">
                {{ uc.badge }}
              </span>
            </div>

            <div class="space-y-2">
              <h3 class="text-xl sm:text-2xl font-black uppercase text-[#F5F7FF] tracking-tight">
                {{ uc.title }}
              </h3>
              <p class="text-sm sm:text-base text-[#F5F7FF] leading-relaxed">
                {{ uc.summary }}
              </p>
            </div>

            <div class="divide-y divide-[#26262C] border-t border-b border-[#26262C]">
              <div
                v-for="pt in uc.points"
                :key="pt.label"
                class="py-3.5 flex items-start gap-3"
              >
                <span class="material-symbols-outlined text-lg text-[#F5F7FF] shrink-0 mt-0.5">{{ pt.icon }}</span>
                <div>
                  <strong class="block text-sm font-bold text-[#F5F7FF]">{{ pt.label }}</strong>
                  <span class="text-xs text-[#F5F7FF] leading-relaxed">{{ pt.detail }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
