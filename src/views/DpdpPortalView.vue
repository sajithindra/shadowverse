<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import { useRouter } from 'vue-router'
import IndustrialToast from '../components/IndustrialToast.vue'

const DpdpPortalModal = defineAsyncComponent(() => import('../components/DpdpPortalModal.vue'))

const router = useRouter()

function handleClose() {
  router.push('/')
}
</script>

<template>
  <main id="main-content" class="sv-page flex items-center justify-center p-4">
    <DpdpPortalModal @close="handleClose" />
    <IndustrialToast />
  </main>
</template>
