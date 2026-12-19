<script setup lang="ts">
import type { LeadAuditLog } from '../stores/leadStore'
import { formatDate } from '../utils/formatters'

defineProps<{
  entries: LeadAuditLog[]
  emptyMessage?: string
}>()
</script>

<template>
  <div v-if="entries.length === 0" class="p-4 bg-[#0A0A0C] border border-[#26262C] text-center text-[#F5F7FF] text-xs font-mono">
    {{ emptyMessage || 'NO HISTORY RECORDED YET.' }}
  </div>

  <div v-else class="space-y-2.5 font-mono text-xs">
    <div
      v-for="log in entries"
      :key="log.id"
      class="p-3 bg-[#0A0A0C] border border-[#26262C] space-y-1.5"
    >
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#26262C] pb-1.5">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="px-2 py-0.5 text-[9px] font-bold uppercase border bg-[#F5F7FF]/20 text-[#F5F7FF] border-[#F5F7FF]/40">
            {{ log.action }}
          </span>
          <span class="text-white font-bold text-xs">{{ log.company || log.leadId }}</span>
          <span v-if="log.leadName" class="text-[#F5F7FF] text-[10px]">({{ log.leadName }})</span>
        </div>
        <span class="text-[10px] text-[#F5F7FF]">{{ formatDate(log.timestamp) }}</span>
      </div>

      <div class="grid sm:grid-cols-2 gap-1.5 text-[10px] text-[#F5F7FF]">
        <div>ACTOR: <strong class="text-white">{{ log.actorName }}</strong> ({{ log.actorEmail }})</div>
        <div>ROLE: <strong class="text-[#F5F7FF]">{{ log.actorRole }}</strong></div>
        <div class="sm:col-span-2 text-[#F5F7FF]">{{ log.details }}</div>
      </div>
    </div>
  </div>
</template>
