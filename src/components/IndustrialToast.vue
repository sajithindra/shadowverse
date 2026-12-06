<script setup lang="ts">
import { useToast } from '../composables/useToast'

const { toasts, removeToast } = useToast()
</script>

<template>
  <div class="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none select-none">
    <div
      v-for="t in toasts"
      :key="t.id"
      class="pointer-events-auto p-3 bg-[#0A0A0C] border border-[#26262C] border-l-4 border-l-[#F5F7FF] shadow-2xl font-mono text-xs space-y-1 animate-fade-in"
    >
      <div class="flex items-center justify-between">
        <span class="font-bold tracking-widest uppercase text-[10px] text-[#F5F7FF]">
          // {{ t.title }}
        </span>
        <button
          @click="removeToast(t.id)"
          class="text-[#F5F7FF] hover:text-white text-[10px] uppercase font-bold"
        >
          [X]
        </button>
      </div>
      <p class="text-[#F5F7FF] text-[11px] leading-snug">{{ t.message }}</p>
    </div>
  </div>
</template>
