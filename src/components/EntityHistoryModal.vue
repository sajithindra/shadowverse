<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import type { LeadAuditLog } from '../stores/leadStore'
import HistoryTimeline from './HistoryTimeline.vue'

defineProps<{
  title: string
  subtitle?: string
  entries: LeadAuditLog[]
}>()

const emit = defineEmits(['close'])

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2.5 sm:p-4 select-none animate-fade-in overflow-y-auto"
    @click.self="emit('close')"
    role="dialog"
    aria-modal="true"
    aria-labelledby="entity-history-title"
  >
    <div class="industrial-card max-w-2xl w-full border-[#F5F7FF]/60 space-y-4 my-auto max-h-[90vh] flex flex-col p-3.5 sm:p-6 overflow-hidden font-mono text-xs sm:text-sm relative shadow-[0_20px_50px_rgba(0,0,0,0.9)] bg-[#101012]">
      <div class="absolute top-0 left-0 right-0 h-[2px] bg-[#F5F7FF]"></div>

      <div class="flex items-center justify-between pb-3 border-b border-[#26262C] shrink-0 pt-1">
        <div class="min-w-0">
          <span class="text-[10px] sm:text-xs text-[#F5F7FF] font-bold tracking-widest uppercase flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">history</span>
            // RECORD HISTORY ({{ entries.length }})
          </span>
          <h3 id="entity-history-title" class="text-base sm:text-xl font-black uppercase text-white truncate">
            {{ title }}
          </h3>
          <p v-if="subtitle" class="text-[11px] text-[#F5F7FF] truncate">{{ subtitle }}</p>
        </div>
        <button
          type="button"
          @click="emit('close')"
          class="industrial-btn industrial-btn-outline text-[10px] sm:text-xs py-1.5 px-3 shrink-0 cursor-pointer"
          aria-label="Close history modal"
        >
          CLOSE [ESC]
        </button>
      </div>

      <div class="overflow-y-auto pr-1 flex-1">
        <HistoryTimeline :entries="entries" />
      </div>
    </div>
  </div>
</template>
