<script setup lang="ts">
import { ref, watch, onMounted, defineAsyncComponent } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import HeaderNav from '../components/HeaderNav.vue'
import HeroSection from '../components/HeroSection.vue'
import HeroVideosSection from '../components/HeroVideosSection.vue'
import AgentCollectiveSection from '../components/AgentCollectiveSection.vue'
import UseCasesSection from '../components/UseCasesSection.vue'
import CoreSummarySection from '../components/CoreSummarySection.vue'
import ContactCtaSection from '../components/ContactCtaSection.vue'
import FooterSection from '../components/FooterSection.vue'
import IndustrialToast from '../components/IndustrialToast.vue'

// Lazy-loaded Modals
const PrivacyPolicyModal = defineAsyncComponent(() => import('../components/PrivacyPolicyModal.vue'))
const TermsModal = defineAsyncComponent(() => import('../components/TermsModal.vue'))
const DpdpPortalModal = defineAsyncComponent(() => import('../components/DpdpPortalModal.vue'))
const GoogleSignInModal = defineAsyncComponent(() => import('../components/GoogleSignInModal.vue'))
const ScalabilityModal = defineAsyncComponent(() => import('../components/ScalabilityModal.vue'))

const route = useRoute()
const router = useRouter()

// Modal Active States
const showSignInModal = ref(false)
const showPrivacyModal = ref(false)
const showTermsModal = ref(false)
const showDpdpPortalModal = ref(false)
const showScalabilityModal = ref(false)
const activeScalabilitySlide = ref(1)
const isPresentationAuthMode = ref(false)

function checkCctvRoute() {
  if (route.name === 'scalability' || route.path.startsWith('/scalability')) {
    const slideNum = parseInt(route.params.slide as string, 10)
    activeScalabilitySlide.value = isNaN(slideNum) || slideNum < 1 || slideNum > 6 ? 1 : slideNum
    showScalabilityModal.value = true
  } else {
    showScalabilityModal.value = false
  }
}

watch(
  [() => route.path],
  () => {
    checkCctvRoute()
  },
  { immediate: true }
)

function handleOpenScalability() {
  router.push('/scalability/1')
}

function handleOpenSiteSignIn() {
  isPresentationAuthMode.value = false
  showSignInModal.value = true
}

function handleCloseScalability() {
  showScalabilityModal.value = false
  if (route.name === 'scalability' || route.path.startsWith('/scalability')) {
    router.push('/')
  }
}

onMounted(() => {
  if (route.query.showLogin === 'true') {
    isPresentationAuthMode.value = false
    showSignInModal.value = true
  }
})
</script>

<template>
  <div class="min-h-screen bg-[#0A0A0C] text-[#F5F7FF] font-sans antialiased selection:bg-[#F5F7FF] selection:text-[#101012] overflow-x-hidden">
    <!-- Top Header App Bar -->
    <HeaderNav
      @openDpdpPortal="showDpdpPortalModal = true"
      @openSignIn="handleOpenSiteSignIn"
    />

    <!-- Hero Section -->
    <HeroSection />

    <!-- Surveillance Video Feeds -->
    <HeroVideosSection />

    <!-- Resident 24-Agent Collective, Compliance Scope & Hardware Interop -->
    <AgentCollectiveSection />

    <!-- Industry Use Cases: Enterprise Compliance & Hospital Accreditation -->
    <UseCasesSection />

    <!-- Two Flagship Products: ShadowWatch & ShadowHOps + ShadowVision AI -->
    <CoreSummarySection />

    <!-- Enterprise Deployment Call to Action -->
    <ContactCtaSection />

    <!-- Footer with Credits & Legal Links -->
    <FooterSection
      @openPrivacy="showPrivacyModal = true"
      @openTerms="showTermsModal = true"
      @openDpdpPortal="showDpdpPortalModal = true"
      @openScalability="handleOpenScalability"
    />

    <!-- Modals (Async Lazy Loaded) -->
    <GoogleSignInModal
      v-if="showSignInModal"
      :isPresentationOnly="isPresentationAuthMode"
      @close="showSignInModal = false"
    />

    <PrivacyPolicyModal
      v-if="showPrivacyModal"
      @close="showPrivacyModal = false"
      @openDpdpPortal="showDpdpPortalModal = true"
    />

    <TermsModal
      v-if="showTermsModal"
      @close="showTermsModal = false"
    />

    <DpdpPortalModal
      v-if="showDpdpPortalModal"
      @close="showDpdpPortalModal = false"
    />

    <ScalabilityModal
      v-if="showScalabilityModal"
      :initialSlide="activeScalabilitySlide"
      @close="handleCloseScalability"
    />

    <!-- Global Toast Notification Layer -->
    <IndustrialToast />
  </div>
</template>
