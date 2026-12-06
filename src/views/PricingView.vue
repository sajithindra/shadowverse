<script setup lang="ts">
import { ref, defineAsyncComponent } from 'vue'
import HeaderNav from '../components/HeaderNav.vue'
import PricingSection from '../components/PricingSection.vue'
import ContactCtaSection from '../components/ContactCtaSection.vue'
import FooterSection from '../components/FooterSection.vue'

const GoogleSignInModal = defineAsyncComponent(() => import('../components/GoogleSignInModal.vue'))
const PrivacyPolicyModal = defineAsyncComponent(() => import('../components/PrivacyPolicyModal.vue'))
const TermsModal = defineAsyncComponent(() => import('../components/TermsModal.vue'))
const DpdpPortalModal = defineAsyncComponent(() => import('../components/DpdpPortalModal.vue'))

const showSignInModal = ref(false)
const showPrivacyModal = ref(false)
const showTermsModal = ref(false)
const showDpdpPortalModal = ref(false)
</script>

<template>
  <div class="min-h-screen bg-[#0A0A0C] text-[#F5F7FF] font-sans antialiased flex flex-col">
    <HeaderNav
      @openDpdpPortal="showDpdpPortalModal = true"
      @openSignIn="showSignInModal = true"
    />

    <main class="flex-1 pt-16 md:pt-20">
      <PricingSection />
      <ContactCtaSection />
    </main>

    <FooterSection
      @openPrivacy="showPrivacyModal = true"
      @openTerms="showTermsModal = true"
      @openDpdpPortal="showDpdpPortalModal = true"
    />

    <GoogleSignInModal
      v-if="showSignInModal"
      :isPresentationOnly="false"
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
  </div>
</template>
