<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { useLeadStore } from '../stores/leadStore'
import { useNotificationStore } from '../stores/notificationStore'
import {
  useVisitStore,
  captureVideoFrameAsEvidence,
  formatWaitDuration,
  getElapsedWaitSeconds,
  type CustomerVisitRecord,
} from '../stores/visitStore'
import { useToast } from '../composables/useToast'

const authStore = useAuthStore()
const leadStore = useLeadStore()
const notificationStore = useNotificationStore()
const visitStore = useVisitStore()
const { showToast } = useToast()

interface FeedSource {
  id: string
  cameraId: string
  zone: string
  label: string
  type: 'video' | 'webcam'
  src?: string
}

const feedSources: FeedSource[] = [
  {
    id: 'cam-045',
    cameraId: 'CAM-045',
    zone: 'RECEPTION LOBBY',
    label: 'CAM-045 · RECEPTION LOBBY',
    type: 'video',
    src: '/videos/sample1.mp4',
  },
  {
    id: 'cam-001',
    cameraId: 'CAM-001',
    zone: 'MAIN GATE OUTER',
    label: 'CAM-001 · MAIN GATE OUTER',
    type: 'video',
    src: '/videos/hero_cctv_feed.mp4',
  },
  {
    id: 'webcam',
    cameraId: 'CAM-LOCAL',
    zone: 'LIVE DESK CAMERA',
    label: 'LIVE WEBCAM (DEVICE)',
    type: 'webcam',
  },
]

const selectedFeedId = ref<string>('cam-045')
const selectedFeed = computed(
  () => feedSources.find((f) => f.id === selectedFeedId.value) ?? feedSources[0]!
)

const videoEl = ref<HTMLVideoElement | null>(null)
let webcamStream: MediaStream | null = null
const webcamError = ref<string>('')

const selectedCustomerId = ref<string>('')
const walkInName = ref<string>('')
const formError = ref<string>('')
const isCapturing = ref<boolean>(false)
const inspectedVisit = ref<CustomerVisitRecord | null>(null)

function stopWebcam() {
  if (webcamStream) {
    webcamStream.getTracks().forEach((t) => t.stop())
    webcamStream = null
  }
  if (videoEl.value && videoEl.value.srcObject) {
    videoEl.value.srcObject = null
  }
}

async function handleFeedChange() {
  webcamError.value = ''
  stopWebcam()
  if (selectedFeed.value.type !== 'webcam') return

  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    webcamError.value = 'Webcam API unavailable in this browser.'
    return
  }
  try {
    webcamStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
    if (videoEl.value) {
      videoEl.value.srcObject = webcamStream
      await videoEl.value.play().catch(() => {})
    }
  } catch (err: any) {
    webcamError.value = err?.message || 'Camera permission denied.'
  }
}

onBeforeUnmount(() => {
  stopWebcam()
})

const resolvedCustomerName = computed(() => {
  if (selectedCustomerId.value) {
    const cust = leadStore.customers.find((c) => c.id === selectedCustomerId.value)
    if (cust) return cust.companyName ? `${cust.name} (${cust.companyName})` : cust.name
  }
  return walkInName.value.trim()
})

async function handleTrackCustomer() {
  formError.value = ''
  const name = resolvedCustomerName.value
  if (!name || name.length < 2) {
    formError.value = 'Select a registered customer or enter a visitor name (min 2 chars).'
    return
  }
  if (name.length > 150) {
    formError.value = 'Customer name must be 150 characters or fewer.'
    return
  }

  const frameUrl = captureVideoFrameAsEvidence(videoEl.value, {
    customerName: name,
    cameraId: selectedFeed.value.cameraId,
    zone: selectedFeed.value.zone,
  })
  if (!frameUrl) {
    formError.value = 'Video feed is not ready yet. Wait a moment for the frame to load.'
    return
  }

  isCapturing.value = true
  try {
    const visit = await visitStore.startCustomerVisit({
      customerId: selectedCustomerId.value || undefined,
      customerName: name,
      cameraId: selectedFeed.value.cameraId,
      zone: selectedFeed.value.zone,
      evidenceFrameUrl: frameUrl,
      recordedBy: authStore.userProfile?.email || authStore.operatorId,
    })

    await notificationStore.addNotification({
      title: 'CUSTOMER TRACKED',
      message: `${visit.customerName} checked in at ${visit.zone} (${visit.cameraId}) with frame evidence.`,
      type: 'INFO',
      recipientRole: authStore.userType,
    })
    showToast({
      title: 'VISIT RECORDED',
      message: `${visit.customerName} — frame evidence captured & wait timer started.`,
      type: 'INFO',
    })

    selectedCustomerId.value = ''
    walkInName.value = ''
  } finally {
    isCapturing.value = false
  }
}

async function handleMarkServed(visit: CustomerVisitRecord) {
  const updated = await visitStore.markVisitServed(visit.id)
  if (!updated) return
  const waitStr = formatWaitDuration(updated.waitSeconds || 0)
  await notificationStore.addNotification({
    title: 'CUSTOMER SERVED',
    message: `${updated.customerName} served after ${waitStr} wait at ${updated.zone}.`,
    type: 'SUCCESS',
    recipientRole: authStore.userType,
  })
  showToast({
    title: 'CUSTOMER SERVED',
    message: `${updated.customerName} · Wait time: ${waitStr}`,
    type: 'SUCCESS',
  })
}

async function handleCompleteVisit(visit: CustomerVisitRecord) {
  const updated = await visitStore.completeVisit(visit.id)
  if (!updated) return
  const waitStr = formatWaitDuration(updated.waitSeconds || 0)
  await notificationStore.addNotification({
    title: 'VISIT COMPLETED',
    message: `${updated.customerName} visit closed (Total wait: ${waitStr}).`,
    type: 'SUCCESS',
    recipientRole: authStore.userType,
  })
  showToast({
    title: 'VISIT COMPLETED',
    message: `${updated.customerName} · Logged wait: ${waitStr}`,
    type: 'SUCCESS',
  })
}

function formatTime(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

function getWaitTier(visit: CustomerVisitRecord): 'NORMAL' | 'YELLOW' | 'RED' {
  const sec = getElapsedWaitSeconds(visit, visitStore.nowMs)
  if (sec >= visitStore.criticalThresholdSeconds) return 'RED'
  if (sec >= visitStore.warningThresholdSeconds) return 'YELLOW'
  return 'NORMAL'
}
</script>

<template>
  <div class="space-y-6 font-mono text-xs">
    <!-- HEADER -->
    <div class="p-4 sm:p-5 bg-[#101012] border border-[#26262C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <div class="text-[10px] text-[#2DD4BF] font-bold tracking-widest uppercase mb-0.5">
          // CUSTOMER TRACKING &amp; EVIDENCE
        </div>
        <h2 class="text-lg sm:text-2xl font-black uppercase text-white tracking-tight">
          VISIT &amp; WAITING TIME MONITOR
        </h2>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <span class="px-2.5 py-1 text-[10px] font-bold uppercase bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/40">
          {{ visitStore.waitingVisits.length }} WAITING NOW
        </span>
        <span class="px-2.5 py-1 text-[10px] font-bold uppercase bg-[#0A0A0C] text-[#F5F7FF] border border-[#26262C]">
          {{ visitStore.visits.length }} TOTAL VISITS
        </span>
      </div>
    </div>

    <!-- TOP GRID: LIVE CAMERA + CHECK-IN CAPTURE -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- LIVE VIDEO FEED -->
      <div class="lg:col-span-7 industrial-card p-3 sm:p-4 space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span class="text-white font-bold uppercase text-[11px] flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse"></span>
            LIVE CAMERA FEED
          </span>
          <select
            v-model="selectedFeedId"
            @change="handleFeedChange"
            aria-label="Select camera feed"
            class="px-2.5 py-1.5 bg-[#0A0A0C] border border-[#26262C] text-white text-[10px] font-bold uppercase cursor-pointer"
          >
            <option v-for="src in feedSources" :key="src.id" :value="src.id">
              {{ src.label }}
            </option>
          </select>
        </div>

        <div class="relative aspect-video bg-[#0A0A0C] border border-[#26262C] overflow-hidden">
          <video
            ref="videoEl"
            :src="selectedFeed.type === 'video' ? selectedFeed.src : undefined"
            autoplay
            loop
            muted
            playsinline
            crossorigin="anonymous"
            class="w-full h-full object-cover block"
          />
          <div class="absolute top-2 left-2 right-2 flex justify-between items-center pointer-events-none">
            <span class="px-2 py-0.5 bg-black/80 border border-[#2DD4BF]/60 text-[#2DD4BF] text-[9px] font-bold uppercase">
              {{ selectedFeed.cameraId }} · {{ selectedFeed.zone }}
            </span>
            <span class="px-2 py-0.5 bg-black/80 border border-[#26262C] text-white text-[9px] font-bold uppercase">
              REC EVIDENCE READY
            </span>
          </div>
          <div
            v-if="webcamError"
            class="absolute inset-0 bg-black/90 flex items-center justify-center p-4 text-center text-[#F43F5E] text-[11px]"
          >
            {{ webcamError }}
          </div>
        </div>
      </div>

      <!-- CUSTOMER CHECK-IN & FRAME CAPTURE -->
      <div class="lg:col-span-5 industrial-card p-4 space-y-4 flex flex-col justify-between">
        <div class="space-y-3.5">
          <div class="text-white font-bold uppercase text-[11px] border-b border-[#26262C] pb-2">
            TRACK CUSTOMER &amp; CAPTURE EVIDENCE
          </div>

          <div class="space-y-1">
            <label class="block text-[10px] text-[#B8C0D9] uppercase font-bold">
              REGISTERED CUSTOMER (OPTIONAL)
            </label>
            <select
              v-model="selectedCustomerId"
              aria-label="Select registered customer"
              class="w-full px-3 py-2 bg-[#0A0A0C] border border-[#26262C] text-white text-xs cursor-pointer"
            >
              <option value="">-- WALK-IN / MANUAL ENTRY --</option>
              <option v-for="cust in leadStore.customers" :key="cust.id" :value="cust.id">
                {{ cust.name }} {{ cust.companyName ? `(${cust.companyName})` : '' }}
              </option>
            </select>
          </div>

          <div v-if="!selectedCustomerId" class="space-y-1">
            <label class="block text-[10px] text-[#B8C0D9] uppercase font-bold">
              CUSTOMER / VISITOR NAME
            </label>
            <input
              v-model="walkInName"
              type="text"
              maxlength="150"
              placeholder="e.g., Arjun Mehta"
              class="w-full px-3 py-2 bg-[#0A0A0C] border border-[#26262C] text-white text-xs focus:border-[#2DD4BF] outline-none"
              @keyup.enter="handleTrackCustomer"
            />
          </div>

          <div class="p-2.5 bg-[#0A0A0C] border border-[#26262C] space-y-1">
            <div class="text-[10px] text-[#B8C0D9] uppercase font-bold">WAITING TIME SLA</div>
            <div class="flex items-center gap-3 text-[10px] font-bold">
              <span class="text-[#F59E0B]">● 2:00+ YELLOW WARNING</span>
              <span class="text-[#F43F5E]">● 5:00+ RED CRITICAL</span>
            </div>
          </div>

          <p v-if="formError" class="text-[11px] text-[#F43F5E] font-bold">
            {{ formError }}
          </p>
        </div>

        <button
          type="button"
          :disabled="isCapturing"
          @click="handleTrackCustomer"
          class="industrial-btn w-full py-2.5 text-[11px] font-bold uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          <span class="material-symbols-outlined text-sm">photo_camera</span>
          <span>{{ isCapturing ? 'CAPTURING FRAME...' : 'TRACK CUSTOMER & CAPTURE FRAME' }}</span>
        </button>
      </div>
    </div>

    <!-- ACTIVE WAITING QUEUE -->
    <div class="industrial-card p-4 space-y-3">
      <div class="flex items-center justify-between border-b border-[#26262C] pb-2">
        <span class="text-white font-bold uppercase text-[11px]">
          // LIVE CUSTOMER WAITING QUEUE ({{ visitStore.waitingVisits.length }})
        </span>
        <span class="text-[10px] text-[#8992AA]">
          2:00 YELLOW · 5:00 RED
        </span>
      </div>

      <div v-if="visitStore.waitingVisits.length === 0" class="py-6 text-center text-[#8992AA] text-[11px]">
        NO CUSTOMERS CURRENTLY WAITING.
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        <div
          v-for="v in visitStore.waitingVisits"
          :key="v.id"
          class="p-3 bg-[#0A0A0C] border space-y-2.5"
          :class="{
            'border-[#F43F5E]/80': getWaitTier(v) === 'RED',
            'border-[#F59E0B]/80': getWaitTier(v) === 'YELLOW',
            'border-[#26262C]': getWaitTier(v) === 'NORMAL',
          }"
        >
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="text-white font-bold text-xs truncate">{{ v.customerName }}</div>
              <div class="text-[10px] text-[#8992AA]">{{ v.cameraId }} · {{ v.zone }}</div>
            </div>
            <span
              class="px-2 py-0.5 text-[9px] font-bold uppercase border shrink-0"
              :class="{
                'bg-[#F43F5E]/15 text-[#F43F5E] border-[#F43F5E]/50': getWaitTier(v) === 'RED',
                'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/50': getWaitTier(v) === 'YELLOW',
                'bg-[#2DD4BF]/15 text-[#2DD4BF] border-[#2DD4BF]/40': getWaitTier(v) === 'NORMAL',
              }"
            >
              {{
                getWaitTier(v) === 'RED'
                  ? 'CRITICAL (5M+)'
                  : getWaitTier(v) === 'YELLOW'
                    ? 'WARNING (2M+)'
                    : 'WAITING'
              }}
            </span>
          </div>

          <div class="flex items-center gap-3">
            <button
              type="button"
              @click="inspectedVisit = v"
              class="w-20 h-12 shrink-0 border border-[#26262C] overflow-hidden cursor-pointer hover:border-[#2DD4BF]"
              title="Inspect captured evidence frame"
            >
              <img
                :src="v.evidenceFrameUrl"
                :alt="`Evidence frame for ${v.customerName}`"
                class="w-full h-full object-cover"
              />
            </button>
            <div class="flex-1 min-w-0">
              <div class="text-[9px] text-[#8992AA] uppercase">WAITING TIME</div>
              <div
                class="text-lg font-black tracking-wider"
                :class="{
                  'text-[#F43F5E]': getWaitTier(v) === 'RED',
                  'text-[#F59E0B]': getWaitTier(v) === 'YELLOW',
                  'text-[#2DD4BF]': getWaitTier(v) === 'NORMAL',
                }"
              >
                {{ formatWaitDuration(getElapsedWaitSeconds(v, visitStore.nowMs)) }}
              </div>
              <div class="text-[9px] text-[#8992AA]">IN: {{ formatTime(v.enteredAt) }}</div>
            </div>
          </div>

          <div class="flex gap-2 pt-1">
            <button
              type="button"
              @click="handleMarkServed(v)"
              class="industrial-btn flex-1 py-1.5 text-[10px] font-bold uppercase cursor-pointer"
            >
              MARK SERVED
            </button>
            <button
              type="button"
              @click="handleCompleteVisit(v)"
              class="industrial-btn industrial-btn-outline flex-1 py-1.5 text-[10px] font-bold uppercase cursor-pointer"
            >
              COMPLETE
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- VISIT RECORD & FRAME EVIDENCE LOG -->
    <div class="industrial-card p-0 overflow-hidden">
      <div class="p-3.5 bg-[#101012] border-b border-[#26262C] flex items-center justify-between">
        <span class="text-white font-bold uppercase text-[11px]">
          // VISIT RECORD &amp; FRAME EVIDENCE LOG
        </span>
        <span class="text-[10px] text-[#8992AA]">{{ visitStore.visits.length }} RECORDS</span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-[#0A0A0C] border-b border-[#26262C] text-[#F5F7FF] font-bold text-[10px] uppercase tracking-wider">
              <th class="p-3">EVIDENCE FRAME</th>
              <th class="p-3">CUSTOMER</th>
              <th class="p-3">CAMERA / ZONE</th>
              <th class="p-3">CHECK-IN</th>
              <th class="p-3">WAITING TIME</th>
              <th class="p-3">STATUS</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#26262C]">
            <tr v-for="v in visitStore.visits" :key="v.id" class="hover:bg-[#17171B]">
              <td class="p-3">
                <button
                  type="button"
                  @click="inspectedVisit = v"
                  class="w-20 h-12 border border-[#26262C] overflow-hidden block cursor-pointer hover:border-[#2DD4BF]"
                >
                  <img
                    :src="v.evidenceFrameUrl"
                    :alt="`Evidence for ${v.customerName}`"
                    class="w-full h-full object-cover"
                  />
                </button>
              </td>
              <td class="p-3 text-white font-bold">{{ v.customerName }}</td>
              <td class="p-3 text-[#F5F7FF]">{{ v.cameraId }} · {{ v.zone }}</td>
              <td class="p-3 text-[#F5F7FF]">{{ formatTime(v.enteredAt) }}</td>
              <td class="p-3 font-bold text-[#2DD4BF]">
                {{ formatWaitDuration(getElapsedWaitSeconds(v, visitStore.nowMs)) }}
              </td>
              <td class="p-3">
                <span
                  class="px-2 py-0.5 text-[9px] font-bold uppercase border"
                  :class="
                    v.status === 'WAITING'
                      ? 'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/40'
                      : 'bg-[#2DD4BF]/15 text-[#2DD4BF] border-[#2DD4BF]/40'
                  "
                >
                  {{ v.status }}
                </span>
              </td>
            </tr>
            <tr v-if="visitStore.visits.length === 0">
              <td colspan="6" class="p-8 text-center text-[#8992AA]">
                NO VISIT EVIDENCE RECORDED YET.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- EVIDENCE FRAME INSPECTION MODAL -->
    <div
      v-if="inspectedVisit"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      @click.self="inspectedVisit = null"
      role="dialog"
      aria-modal="true"
    >
      <div class="industrial-card max-w-2xl w-full p-4 sm:p-6 bg-[#101012] border-[#2DD4BF]/50 space-y-4">
        <div class="flex items-center justify-between border-b border-[#26262C] pb-3">
          <div>
            <div class="text-[10px] text-[#2DD4BF] font-bold uppercase">// CAPTURED VISIT EVIDENCE</div>
            <h3 class="text-base sm:text-lg font-black text-white uppercase">
              {{ inspectedVisit.customerName }}
            </h3>
          </div>
          <button
            type="button"
            @click="inspectedVisit = null"
            class="industrial-btn industrial-btn-outline text-[10px]"
          >
            CLOSE
          </button>
        </div>

        <img
          :src="inspectedVisit.evidenceFrameUrl"
          :alt="`Full evidence frame for ${inspectedVisit.customerName}`"
          class="w-full border border-[#26262C] bg-black"
        />

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px]">
          <div class="p-2 bg-[#0A0A0C] border border-[#26262C]">
            <span class="text-[#8992AA] block">CAMERA</span>
            <span class="text-white font-bold">{{ inspectedVisit.cameraId }}</span>
          </div>
          <div class="p-2 bg-[#0A0A0C] border border-[#26262C]">
            <span class="text-[#8992AA] block">ZONE</span>
            <span class="text-white font-bold">{{ inspectedVisit.zone }}</span>
          </div>
          <div class="p-2 bg-[#0A0A0C] border border-[#26262C]">
            <span class="text-[#8992AA] block">WAITING TIME</span>
            <span class="text-[#2DD4BF] font-bold">
              {{ formatWaitDuration(getElapsedWaitSeconds(inspectedVisit, visitStore.nowMs)) }}
            </span>
          </div>
          <div class="p-2 bg-[#0A0A0C] border border-[#26262C]">
            <span class="text-[#8992AA] block">STATUS</span>
            <span class="text-white font-bold">{{ inspectedVisit.status }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
