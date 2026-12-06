<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useLeadStore, type Lead, type OrgMember } from '../stores/leadStore'
import { useAuthStore } from '../stores/authStore'
import { useToast } from '../composables/useToast'
import { isValidEmail } from '../utils/validators'
import {
  buildGoogleMapsUrl,
  createGoogleCalendarVisitEvent,
  type CalendarAttendeeStatus,
} from '../utils/googleCalendar'

const props = defineProps<{
  lead: Lead
  mode: 'VISIT' | 'DOCUMENT'
}>()

const emit = defineEmits(['close'])
const leadStore = useLeadStore()
const authStore = useAuthStore()
const { showToast } = useToast()

const needsEmail = computed(() => !props.lead.email || !props.lead.email.trim())
const customerEmail = ref(props.lead.email || '')

const scheduledAt = ref('')
const visitLocation = ref('')
const visitPurpose = ref('')
const founderQuery = ref('')
const selectedFounders = ref<OrgMember[]>([])

const availableFounders = computed(() => {
  const list = [...leadStore.orgMembers]
  const currentEmail = authStore.userProfile?.email?.toLowerCase()
  if (
    currentEmail &&
    authStore.isFounderOrCoFounder &&
    !list.some((m) => m.email.toLowerCase() === currentEmail)
  ) {
    list.push({
      uid: authStore.userProfile?.uid || 'self',
      fullName: authStore.userProfile?.fullName || currentEmail,
      email: currentEmail,
      userType: authStore.userType === 'CO_FOUNDER' ? 'CO_FOUNDER' : 'FOUNDER',
    })
  }
  const q = founderQuery.value.trim().toLowerCase()
  return list.filter(
    (m) =>
      !selectedFounders.value.some((s) => s.email.toLowerCase() === m.email.toLowerCase()) &&
      (!q || m.fullName.toLowerCase().includes(q) || m.userType.toLowerCase().includes(q))
  )
})

function addFounderAttendee(member: OrgMember) {
  if (!selectedFounders.value.some((s) => s.email.toLowerCase() === member.email.toLowerCase())) {
    selectedFounders.value.push(member)
  }
  founderQuery.value = ''
}

function removeFounderAttendee(email: string) {
  selectedFounders.value = selectedFounders.value.filter(
    (s) => s.email.toLowerCase() !== email.toLowerCase()
  )
}

function openMapsPreview() {
  const q = visitLocation.value.trim() || props.lead.company
  if (typeof window !== 'undefined') {
    window.open(buildGoogleMapsUrl(q), '_blank', 'noopener,noreferrer')
  }
}

const docTitle = ref('')
const fileName = ref('')
const fileType = ref('')
const fileDataUrl = ref('')

const formErrors = ref<Record<string, string>>({})
const isSaving = ref(false)

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  if (typeof document !== 'undefined') document.body.style.overflow = 'hidden'
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})

function handleFileChange(event: Event) {
  delete formErrors.value.file
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  if (file.size > 700 * 1024) {
    formErrors.value.file = 'File must be 700 KB or smaller.'
    return
  }

  fileName.value = file.name
  fileType.value = file.type || 'application/octet-stream'
  if (!docTitle.value.trim()) {
    docTitle.value = file.name.replace(/\.[^.]+$/, '')
  }

  const reader = new FileReader()
  reader.onload = () => {
    fileDataUrl.value = typeof reader.result === 'string' ? reader.result : ''
  }
  reader.readAsDataURL(file)
}

async function handleGrantCalendarAccess() {
  delete formErrors.value.calendar
  try {
    const token = await authStore.ensureGoogleCalendarToken()
    if (!token) {
      formErrors.value.calendar = 'Google Calendar permission is required to schedule a visit.'
      return
    }
    showToast({ title: 'CALENDAR CONNECTED', message: 'Google Calendar access granted.', type: 'SUCCESS' })
  } catch (err: any) {
    formErrors.value.calendar = err?.message || 'Google Calendar permission was not granted.'
  }
}

async function handleSubmit() {
  formErrors.value = {}

  if (needsEmail.value && !isValidEmail(customerEmail.value)) {
    formErrors.value.email = 'Customer email ID is required before continuing.'
  }

  if (props.mode === 'VISIT') {
    if (!scheduledAt.value.trim()) formErrors.value.scheduledAt = 'Visit date & time is required.'
    if (!visitLocation.value.trim()) formErrors.value.location = 'Visit location / address is required.'
    if (!visitPurpose.value.trim()) formErrors.value.purpose = 'Visit purpose / notes are required.'
  } else {
    if (!docTitle.value.trim()) formErrors.value.title = 'Document title is required.'
    if (!fileDataUrl.value) formErrors.value.file = 'Please upload a PDF or image document.'
  }

  if (Object.keys(formErrors.value).length > 0) {
    showToast({ title: 'VALIDATION ERROR', message: 'Please complete required fields.', type: 'WARNING' })
    return
  }

  const actor = {
    email: authStore.userProfile?.email || authStore.operatorId,
    name: authStore.userProfile?.fullName || authStore.operatorId,
    role: authStore.userType,
  }
  const emailUpdate = needsEmail.value ? customerEmail.value.trim() : undefined

  isSaving.value = true
  try {
    if (props.mode === 'VISIT') {
      const targetEmail = (emailUpdate || props.lead.email || '').trim().toLowerCase()
      const founderEmails = selectedFounders.value.map((f) => f.email.trim().toLowerCase())
      const attendeeEmails = Array.from(
        new Set([targetEmail, ...founderEmails].filter(Boolean))
      )
      const mapsUrl = buildGoogleMapsUrl(visitLocation.value)

      const token = await authStore.ensureGoogleCalendarToken()
      if (!token) {
        formErrors.value.calendar = 'Google Calendar access is required. Please grant Calendar permission to create this visit.'
        showToast({
          title: 'CALENDAR ACCESS REQUIRED',
          message: 'Please grant Google Calendar permission to schedule the visit.',
          type: 'WARNING',
        })
        return
      }

      const cal = await createGoogleCalendarVisitEvent(token, {
        summary: `ShadowVerse Site Visit — ${props.lead.company}`,
        location: visitLocation.value.trim(),
        description: `${visitPurpose.value.trim()}\nContact: ${props.lead.name} (${props.lead.phone})`,
        scheduledAt: scheduledAt.value,
        attendeeEmails,
      })

      const attendees: CalendarAttendeeStatus[] =
        cal.attendees.length > 0
          ? cal.attendees
          : attendeeEmails.map((email) => ({ email, responseStatus: 'needsAction' }))

      if (typeof window !== 'undefined') {
        window.open(mapsUrl, '_blank', 'noopener,noreferrer')
      }

      await leadStore.addPipelineVisit(
        props.lead.id,
        {
          scheduledAt: scheduledAt.value,
          purpose: visitPurpose.value,
          location: visitLocation.value,
          mapsUrl,
          calendarEventId: cal.eventId,
          calendarHtmlLink: cal.htmlLink,
          attendees,
        },
        emailUpdate,
        actor
      )
      showToast({ title: 'VISIT SCHEDULED', message: `Calendar event created & Google Maps opened for ${props.lead.company}.`, type: 'SUCCESS' })
    } else {
      await leadStore.sendPipelineDocument(
        props.lead.id,
        {
          title: docTitle.value,
          fileName: fileName.value,
          fileType: fileType.value,
          dataUrl: fileDataUrl.value,
        },
        emailUpdate,
        actor
      )
      showToast({ title: 'DOCUMENT SENT', message: `"${docTitle.value}" shared with ${props.lead.company}.`, type: 'SUCCESS' })
    }
    emit('close')
  } catch (err: any) {
    if (props.mode === 'VISIT') {
      if (err?.message?.includes('401') || err?.message?.includes('403')) {
        authStore.setGoogleAccessToken('')
      }
      const calErrMsg = err?.message || 'Google Calendar access is required to create this visit.'
      formErrors.value.calendar = calErrMsg
      showToast({ title: 'CALENDAR ACCESS REQUIRED', message: calErrMsg, type: 'WARNING' })
    } else {
      showToast({ title: 'SAVE FAILED', message: err?.message || 'Unable to send document.', type: 'ALERT' })
    }
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-4 select-none overflow-y-auto"
    @click.self="emit('close')"
    role="dialog"
    aria-modal="true"
  >
    <div class="industrial-card max-w-lg w-full border-[#F5F7FF]/60 space-y-4 my-auto p-4 sm:p-6 bg-[#101012] font-mono text-xs relative">
      <div class="absolute top-0 left-0 right-0 h-[2px] bg-[#F5F7FF]"></div>

      <div class="flex items-center justify-between pb-3 border-b border-[#26262C]">
        <div>
          <span class="text-[10px] text-[#F5F7FF] font-bold uppercase tracking-widest">// PIPELINE FOLLOWUP</span>
          <h3 class="text-base sm:text-lg font-black uppercase text-white">
            {{ props.mode === 'VISIT' ? 'CREATE A VISIT' : 'SEND DOCUMENT' }} — {{ props.lead.company }}
          </h3>
        </div>
        <button @click="emit('close')" class="industrial-btn industrial-btn-outline text-[10px] py-1.5 px-3">
          CLOSE [ESC]
        </button>
      </div>

      <!-- Email Gate if Customer Email is Missing -->
      <div v-if="needsEmail" class="p-3 bg-[#0A0A0C] border border-[#F5F7FF]/50 space-y-2">
        <div class="text-[10px] text-[#F5F7FF] font-bold uppercase">
          CUSTOMER EMAIL ID REQUIRED
        </div>
        <p class="text-[11px] text-[#F5F7FF]">
          This customer has no email ID on file. Add their email ID before {{ props.mode === 'VISIT' ? 'scheduling a visit' : 'uploading a document' }}.
        </p>
        <input
          v-model="customerEmail"
          @input="delete formErrors.email"
          type="email"
          placeholder="customer@company.com"
          class="industrial-input"
        />
        <span v-if="formErrors.email" class="text-[#F5F7FF] text-[10px] block">{{ formErrors.email }}</span>
      </div>

      <!-- VISIT MODE -->
      <div v-if="props.mode === 'VISIT'" class="space-y-4">
        <div
          v-if="!authStore.googleAccessToken"
          class="p-3 bg-[#0A0A0C] border border-[#F5F7FF]/50 space-y-2"
        >
          <div class="text-[10px] text-[#F5F7FF] font-bold uppercase">
            GOOGLE CALENDAR ACCESS REQUIRED
          </div>
          <p class="text-[11px] text-[#F5F7FF]">
            Grant Google Calendar permission so ShadowVerse can create the visit event and track attendee responses.
          </p>
          <button
            type="button"
            @click="handleGrantCalendarAccess"
            class="industrial-btn industrial-btn-outline text-[10px] py-1.5 px-3 border-[#F5F7FF] text-white cursor-pointer"
          >
            GRANT GOOGLE CALENDAR ACCESS →
          </button>
          <span v-if="formErrors.calendar" class="text-[#F5F7FF] text-[10px] block">{{ formErrors.calendar }}</span>
        </div>
        <div
          v-else-if="formErrors.calendar"
          class="p-2.5 bg-[#F5F7FF]/20 border border-[#F5F7FF] text-[#F5F7FF] text-[10px]"
        >
          {{ formErrors.calendar }}
        </div>
        <div>
          <label class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">VISIT DATE & TIME *</label>
          <input
            v-model="scheduledAt"
            @input="delete formErrors.scheduledAt"
            type="datetime-local"
            class="industrial-input"
          />
          <span v-if="formErrors.scheduledAt" class="text-[#F5F7FF] text-[10px] block mt-1">{{ formErrors.scheduledAt }}</span>
        </div>

        <div>
          <div class="flex items-center justify-between mb-1">
            <label class="text-[#F5F7FF] uppercase text-[10px]">VISIT LOCATION / ADDRESS *</label>
            <button
              type="button"
              @click="openMapsPreview"
              class="text-[10px] text-[#F5F7FF] hover:text-white font-bold uppercase cursor-pointer"
            >
              OPEN GOOGLE MAPS →
            </button>
          </div>
          <input
            v-model="visitLocation"
            @input="delete formErrors.location"
            type="text"
            placeholder="e.g. Electronic City Phase 1, Bengaluru"
            class="industrial-input"
          />
          <span v-if="formErrors.location" class="text-[#F5F7FF] text-[10px] block mt-1">{{ formErrors.location }}</span>
        </div>

        <div class="space-y-2">
          <label class="text-[#F5F7FF] block uppercase text-[10px]">ADD FOUNDERS / CO-FOUNDERS (TYPE NAME)</label>
          <input
            v-model="founderQuery"
            type="text"
            placeholder="Type founder or co-founder name..."
            class="industrial-input"
          />
          <div v-if="selectedFounders.length" class="flex flex-wrap gap-1.5">
            <span
              v-for="f in selectedFounders"
              :key="f.email"
              class="px-2 py-1 text-[10px] font-bold bg-[#F5F7FF]/20 border border-[#F5F7FF] text-white flex items-center gap-1.5"
            >
              <span>{{ f.fullName }} ({{ f.userType }})</span>
              <button
                type="button"
                @click="removeFounderAttendee(f.email)"
                class="text-[#F5F7FF] hover:text-white cursor-pointer"
                aria-label="Remove attendee"
              >
                ✕
              </button>
            </span>
          </div>
          <div
            v-if="founderQuery.trim() || availableFounders.length > 0"
            class="max-h-28 overflow-y-auto border border-[#26262C] bg-[#0A0A0C] divide-y divide-[#26262C]"
          >
            <button
              v-for="member in availableFounders"
              :key="member.uid"
              type="button"
              @click="addFounderAttendee(member)"
              class="w-full px-3 py-2 text-left hover:bg-[#17171B] flex items-center justify-between text-[11px] cursor-pointer"
            >
              <span class="text-white font-bold">{{ member.fullName }}</span>
              <span class="text-[9px] text-[#F5F7FF] font-bold uppercase">+ ADD ({{ member.userType }})</span>
            </button>
            <div v-if="founderQuery.trim() && availableFounders.length === 0" class="px-3 py-2 text-[10px] text-[#F5F7FF]">
              No matching Founder / Co-Founder found.
            </div>
          </div>
        </div>

        <div>
          <label class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">VISIT PURPOSE / FOLLOWUP NOTES *</label>
          <textarea
            v-model="visitPurpose"
            @input="delete formErrors.purpose"
            rows="3"
            placeholder="Site survey, camera count check, or technical demo..."
            class="industrial-input"
          ></textarea>
          <span v-if="formErrors.purpose" class="text-[#F5F7FF] text-[10px] block mt-1">{{ formErrors.purpose }}</span>
        </div>
      </div>

      <!-- DOCUMENT MODE -->
      <div v-else class="space-y-4">
        <div>
          <label class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">DOCUMENT TITLE *</label>
          <input
            v-model="docTitle"
            @input="delete formErrors.title"
            type="text"
            placeholder="e.g. Proposal / Architecture Brief / Quote"
            class="industrial-input"
          />
          <span v-if="formErrors.title" class="text-[#F5F7FF] text-[10px] block mt-1">{{ formErrors.title }}</span>
        </div>

        <div>
          <label class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">UPLOAD DOCUMENT (PDF / IMAGE, MAX 700 KB) *</label>
          <input
            type="file"
            accept=".pdf,image/*"
            @change="handleFileChange"
            class="industrial-input cursor-pointer"
          />
          <div v-if="fileName" class="text-[10px] text-[#F5F7FF] mt-1">ATTACHED: {{ fileName }}</div>
          <span v-if="formErrors.file" class="text-[#F5F7FF] text-[10px] block mt-1">{{ formErrors.file }}</span>
        </div>
      </div>

      <div class="pt-3 border-t border-[#26262C] flex gap-3">
        <button
          @click="handleSubmit"
          :disabled="isSaving"
          class="industrial-btn industrial-btn-primary flex-1 py-3 text-xs font-bold cursor-pointer"
          :class="isSaving ? 'opacity-50 cursor-not-allowed' : ''"
        >
          {{ isSaving ? 'SAVING...' : (props.mode === 'VISIT' ? 'CONFIRM VISIT' : 'UPLOAD & SEND DOCUMENT') }}
        </button>
        <button
          @click="emit('close')"
          :disabled="isSaving"
          class="industrial-btn industrial-btn-outline px-4 py-3 text-xs cursor-pointer"
        >
          CANCEL
        </button>
      </div>
    </div>
  </div>
</template>
