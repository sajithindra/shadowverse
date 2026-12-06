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
  <div class="min-h-screen bg-[#0A0A0C] text-[#F5F7FF] font-sans flex items-center justify-center p-4">
    <DpdpPortalModal @close="handleClose" />
    <IndustrialToast />
  </div>
</template>
