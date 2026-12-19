<script setup lang="ts">
import { useToast, type ToastMessage } from '../composables/useToast'

const { toasts, removeToast } = useToast()

function toastAccent(type: ToastMessage['type']) {
  switch (type) {
    case 'SUCCESS':
      return { border: 'border-l-accent-teal', title: 'text-accent-teal' }
    case 'WARNING':
      return { border: 'border-l-accent-amber', title: 'text-accent-amber' }
    case 'ALERT':
      return { border: 'border-l-accent-rose', title: 'text-accent-rose' }
    default:
      return { border: 'border-l-accent', title: 'text-accent' }
  }
}
</script>

<template>
  <div
    class="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none select-none"
    role="status"
    aria-live="polite"
  >
    <div
      v-for="t in toasts"
      :key="t.id"
      class="pointer-events-auto p-3 bg-canvas border border-border-subtle border-l-4 shadow-2xl font-mono text-xs space-y-1 animate-fade-in"
      :class="toastAccent(t.type).border"
    >
      <div class="flex items-center justify-between">
        <span class="font-bold tracking-widest uppercase text-[10px]" :class="toastAccent(t.type).title">
          // {{ t.title }}
        </span>
        <button
          @click="removeToast(t.id)"
          aria-label="Dismiss notification"
          class="text-ink-dim hover:text-ink text-[10px] uppercase font-bold cursor-pointer"
        >
          [X]
        </button>
      </div>
      <p class="text-ink-muted text-[11px] leading-snug">{{ t.message }}</p>
    </div>
  </div>
</template>
