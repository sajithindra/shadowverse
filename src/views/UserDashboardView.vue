<script setup lang="ts">
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { useLeadStore, type Lead, type LeadStatus, type LeadVisit, type OrgUserRecord } from '../stores/leadStore'
import { useNotificationStore } from '../stores/notificationStore'
import { useToast } from '../composables/useToast'
import { fetchGoogleCalendarEventStatus, type CalendarResponseStatus } from '../utils/googleCalendar'
import IndustrialToast from '../components/IndustrialToast.vue'
import LeadModal from '../components/LeadModal.vue'
import PipelineActionModal from '../components/PipelineActionModal.vue'

const router = useRouter()
const authStore = useAuthStore()
const leadStore = useLeadStore()
const notificationStore = useNotificationStore()
const { showToast } = useToast()

const activeTab = ref<'DIRECTORY' | 'PIPELINE' | 'DEMO' | 'PROJECT' | 'CUSTOMERS' | 'USERS'>('DIRECTORY')
const selectedCustomerProjectId = ref<string | null>(null)

const customerProjects = computed(() =>
  leadStore.leads.filter((l) => l.status === 'DEPLOYED')
)
const selectedCustomerProject = computed(() =>
  customerProjects.value.find((p) => p.id === selectedCustomerProjectId.value) ?? null
)
const demoLeads = computed(() =>
  leadStore.leads.filter((l) => l.status === 'NEW' || l.status === 'CONTACTED' || l.status === 'QUALIFIED')
)
const projectLeads = computed(() =>
  leadStore.leads.filter((l) => l.status === 'PROPOSAL_SENT' || l.status === 'DEPLOYED')
)
const showNotificationPanel = ref(false)
const showLeadModal = ref(false)
const selectedLead = ref<Lead | null>(null)
const pipelineActionLead = ref<Lead | null>(null)
const pipelineActionMode = ref<'VISIT' | 'DOCUMENT'>('VISIT')

// Search & Status Filter State
const searchQuery = ref('')
const selectedStatusFilter = ref<string>('ALL')

const filteredLeads = computed(() => {
  return leadStore.leads.filter(lead => {
    const query = searchQuery.value.toLowerCase()
    const matchesSearch = lead.name.toLowerCase().includes(query) ||
                          lead.company.toLowerCase().includes(query) ||
                          (lead.email || '').toLowerCase().includes(query) ||
                          (lead.phone || '').toLowerCase().includes(query) ||
                          lead.domain.toLowerCase().includes(query) ||
                          lead.id.toLowerCase().includes(query)
    if (!matchesSearch) return false
    if (selectedStatusFilter.value !== 'ALL') {
      return lead.status === selectedStatusFilter.value
    }
    return true
  })
})

watch(
  () => [authStore.isFounder, authStore.isFounderOrCoFounder, authStore.userProfile?.phone, authStore.userProfile?.uid] as const,
  ([isFounder, isLeader, phone, uid]) => {
    if (isLeader) {
      leadStore.subscribeToLeads()
      if (isFounder) leadStore.subscribeToUsers()
    } else if (phone) {
      leadStore.subscribeToCustomerLeads(phone)
    } else {
      leadStore.stopLeadsSubscription()
    }

    if (uid) {
      notificationStore.subscribeToNotifications(uid)
    } else {
      notificationStore.stopNotificationsSubscription()
    }
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  leadStore.stopLeadsSubscription()
  notificationStore.stopNotificationsSubscription()
})

async function handleQuickStatusChange(lead: Lead, event: Event) {
  const target = event.target as HTMLSelectElement
  const newStatus = target.value as LeadStatus
  await leadStore.updateLeadStatus(lead.id, newStatus, {
    email: authStore.userProfile?.email || authStore.operatorId,
    name: authStore.userProfile?.fullName || authStore.operatorId,
    role: authStore.userType,
  })
  await notificationStore.addNotification({
    title: 'LEAD STATUS UPDATED',
    message: `${lead.company} (${lead.name}) status changed to ${newStatus}.`,
    type: 'SUCCESS',
    recipientRole: authStore.userType,
  })
  showToast({ title: 'STATUS UPDATED', message: `${lead.company} marked as ${newStatus}.`, type: 'SUCCESS' })
}

function openNewLeadModal() {
  selectedLead.value = null
  showLeadModal.value = true
}

function openInspectLeadModal(lead: Lead) {
  selectedLead.value = lead
  showLeadModal.value = true
}

async function handleMoveToPipeline(lead: Lead) {
  await leadStore.moveToPipeline(lead.id, {
    email: authStore.userProfile?.email || authStore.operatorId,
    name: authStore.userProfile?.fullName || authStore.operatorId,
    role: authStore.userType,
  })
  showToast({ title: 'MOVED TO PIPELINE', message: `${lead.company} is now in the Pipeline.`, type: 'SUCCESS' })
}

function openPipelineAction(lead: Lead, mode: 'VISIT' | 'DOCUMENT') {
  pipelineActionLead.value = lead
  pipelineActionMode.value = mode
}

function calendarStatusBadgeClass(status: CalendarResponseStatus) {
  if (status === 'accepted') return 'bg-[#F5F7FF]/20 text-[#F5F7FF] border-[#F5F7FF]/40'
  if (status === 'declined') return 'bg-[#F5F7FF]/20 text-[#F5F7FF] border-[#F5F7FF]/40'
  if (status === 'tentative') return 'bg-[#F5F7FF]/20 text-[#F5F7FF] border-[#F5F7FF]/40'
  return 'bg-[#26262C] text-[#F5F7FF] border-[#34343C]'
}

async function handleSyncVisitStatus(lead: Lead, visit: LeadVisit) {
  if (!visit.calendarEventId) return
  try {
    const token = await authStore.ensureGoogleCalendarToken()
    if (!token) {
      showToast({ title: 'AUTH REQUIRED', message: 'Sign in with Google to sync calendar responses.', type: 'WARNING' })
      return
    }
    const synced = await fetchGoogleCalendarEventStatus(token, visit.calendarEventId)
    await leadStore.syncPipelineVisitStatus(lead.id, visit.id, synced.attendees, {
      email: authStore.userProfile?.email || authStore.operatorId,
      name: authStore.userProfile?.fullName || authStore.operatorId,
      role: authStore.userType,
    })
    showToast({ title: 'STATUS SYNCED', message: `Updated meeting responses for ${lead.company}.`, type: 'SUCCESS' })
  } catch (err: any) {
    showToast({ title: 'SYNC FAILED', message: err?.message || 'Could not fetch Google Calendar status.', type: 'ALERT' })
  }
}

async function handleUserTypeChange(user: OrgUserRecord, event: Event) {
  const target = event.target as HTMLSelectElement
  const nextRole = target.value as OrgUserRecord['userType']
  await leadStore.updateUserType(user.uid, nextRole, {
    email: authStore.userProfile?.email || authStore.operatorId,
    name: authStore.userProfile?.fullName || authStore.operatorId,
    role: authStore.userType,
  })
  showToast({ title: 'USER ROLE UPDATED', message: `${user.fullName} set to ${nextRole}.`, type: 'SUCCESS' })
}

function handleLogout() {
  notificationStore.stopNotificationsSubscription()
  leadStore.stopLeadsSubscription()
  authStore.logout()
  showToast({ title: 'LOGGED OUT', message: 'Session terminated cleanly.', type: 'INFO' })
  router.push('/')
}

import { getLeadStatusStyle } from '../utils/statusBadges'
import { formatDate } from '../utils/formatters'

function statusBadgeClass(status: Lead['status']) {
  const style = getLeadStatusStyle(status)
  return `${style.bgClass} ${style.textClass} ${style.borderClass}`
}
</script>

<template>
  <div class="min-h-screen bg-[#0A0A0C] text-[#F5F7FF] font-sans antialiased selection:bg-[#F5F7FF] selection:text-[#101012] flex flex-col">
    
    <!-- DEDICATED DASHBOARD HEADER APP BAR -->
    <header class="bg-[#101012] border-b border-[#26262C] px-3 sm:px-4 md:px-10 h-16 flex items-center justify-between gap-2 sticky top-0 z-40">
      <!-- Brand Logo & Lead Management Title -->
      <div class="flex items-center gap-2.5 sm:gap-3 cursor-pointer min-w-0" @click="router.push('/dashboard')">
        <div class="w-8 h-8 bg-[#F5F7FF] flex items-center justify-center font-mono font-black text-[#101012] text-xs tracking-tighter shrink-0">
          SV
        </div>
        <div class="flex flex-col min-w-0">
          <div class="flex items-center gap-1.5 sm:gap-2">
            <span class="font-black tracking-[2px] sm:tracking-[3px] text-xs sm:text-sm text-white uppercase leading-none truncate">SHADOWVERSE</span>
            <span class="hidden sm:inline-block px-1.5 py-0.5 bg-[#F5F7FF]/20 border border-[#F5F7FF] text-[8px] font-mono text-[#F5F7FF] font-bold shrink-0">
              {{ authStore.isFounderOrCoFounder ? 'LEAD MANAGEMENT' : 'CUSTOMER PORTAL' }}
            </span>
          </div>
          <span class="hidden sm:block text-[8px] font-mono text-[#F5F7FF] tracking-widest uppercase mt-0.5 truncate">
            {{ authStore.isFounderOrCoFounder ? 'SOVEREIGN PRIVATE CLOUD DASHBOARD' : 'CUSTOMER ACCOUNT & PRIVACY DASHBOARD' }}
          </span>
        </div>
      </div>

      <!-- Operator / Customer Info, Notifications & Actions -->
      <div class="flex items-center gap-2 sm:gap-3 relative shrink-0">
        <button
          @click="showNotificationPanel = !showNotificationPanel"
          class="relative px-2.5 py-1.5 bg-[#0A0A0C] border border-[#26262C] hover:border-[#F5F7FF] text-white font-mono text-xs font-bold uppercase transition-all cursor-pointer flex items-center gap-1.5"
          aria-label="Toggle notifications"
        >
          <span class="material-symbols-outlined text-sm">notifications</span>
          <span class="hidden sm:inline">ALERTS</span>
          <span
            v-if="notificationStore.unreadCount > 0"
            class="px-1.5 py-0.5 bg-[#F5F7FF] text-[#101012] text-[9px] font-black"
          >
            {{ notificationStore.unreadCount }}
          </span>
        </button>

        <!-- Notification Center Dropdown -->
        <div
          v-if="showNotificationPanel"
          class="fixed inset-x-3 top-16 sm:absolute sm:inset-auto sm:right-0 sm:top-12 sm:w-96 bg-[#101012] border border-[#F5F7FF]/60 shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50 font-mono text-xs"
        >
          <div class="p-3 border-b border-[#26262C] flex items-center justify-between bg-[#0A0A0C]">
            <span class="text-[#F5F7FF] font-bold uppercase text-[10px]">// NOTIFICATIONS ({{ notificationStore.notifications.length }})</span>
            <div class="flex items-center gap-2">
              <button
                v-if="notificationStore.unreadCount > 0"
                @click="notificationStore.markAllAsRead()"
                class="text-[10px] text-[#F5F7FF] hover:text-white uppercase font-bold cursor-pointer"
              >
                MARK ALL READ
              </button>
              <button
                v-if="notificationStore.notifications.length > 0"
                @click="notificationStore.clearAll()"
                class="text-[10px] text-[#F5F7FF] hover:text-[#F5F7FF] uppercase font-bold cursor-pointer"
              >
                CLEAR
              </button>
              <button
                @click="showNotificationPanel = false"
                class="text-[10px] text-[#F5F7FF] hover:text-white font-bold cursor-pointer"
              >
                [X]
              </button>
            </div>
          </div>

          <div class="max-h-80 overflow-y-auto divide-y divide-[#26262C]">
            <div v-if="notificationStore.notifications.length === 0" class="p-6 text-center text-[#F5F7FF] text-[11px]">
              NO NOTIFICATIONS YET.
            </div>
            <div
              v-for="notif in notificationStore.notifications"
              :key="notif.id"
              @click="notificationStore.markAsRead(notif.id)"
              class="p-3 hover:bg-[#17171B] transition-colors cursor-pointer space-y-1"
              :class="!notif.read ? 'border-l-2 border-l-[#F5F7FF] bg-[#0A0A0C]/60' : ''"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] font-bold uppercase" :class="notif.type === 'SUCCESS' ? 'text-[#F5F7FF]' : notif.type === 'ALERT' ? 'text-[#F5F7FF]' : 'text-[#F5F7FF]'">
                  {{ notif.title }}
                </span>
                <button
                  @click.stop="notificationStore.dismissNotification(notif.id)"
                  class="text-[9px] text-[#F5F7FF] hover:text-white cursor-pointer"
                  aria-label="Dismiss notification"
                >
                  ✕
                </button>
              </div>
              <p class="text-[11px] text-[#F5F7FF]">{{ notif.message }}</p>
              <div class="text-[9px] text-[#F5F7FF]">{{ formatDate(notif.createdAt) }}</div>
            </div>
          </div>
        </div>

        <div class="hidden sm:flex flex-col text-right font-mono text-[10px]">
          <span class="text-white font-bold">{{ authStore.userProfile?.fullName || authStore.operatorId }}</span>
          <span class="text-[#F5F7FF] font-bold">{{ authStore.userProfile?.email }}</span>
        </div>
        <button
          @click="handleLogout"
          title="Logout"
          class="px-2.5 sm:px-3 py-1.5 bg-[#F5F7FF]/20 border border-[#F5F7FF] hover:bg-[#F5F7FF] text-[#101012] font-mono text-xs font-bold uppercase transition-all cursor-pointer flex items-center gap-1"
        >
          <span class="material-symbols-outlined text-sm">logout</span>
          <span class="hidden sm:inline">LOGOUT</span>
        </button>
      </div>
    </header>

    <!-- CUSTOMER DASHBOARD: PROJECTS ONLY -->
    <main v-if="!authStore.isFounderOrCoFounder" class="flex-1 p-4 md:p-8 lg:p-10 w-full w-full space-y-6 font-mono text-xs">
      <!-- PROJECTS LIST VIEW -->
      <template v-if="!selectedCustomerProject">
        <div class="p-4 sm:p-5 bg-[#101012] border border-[#26262C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="material-symbols-outlined text-[#F5F7FF] text-2xl">folder_open</span>
            <div>
              <h1 class="text-lg sm:text-2xl font-black uppercase text-white tracking-tight">PROJECTS</h1>
              <p class="text-[11px] text-[#F5F7FF]">
                {{ authStore.userProfile?.fullName || authStore.userProfile?.email }}
              </p>
            </div>
          </div>
          <span class="px-2.5 py-1 text-[10px] font-bold uppercase bg-[#F5F7FF]/20 text-[#F5F7FF] border border-[#F5F7FF]/40 self-start sm:self-auto">
            {{ customerProjects.length }} ACTIVE
          </span>
        </div>

        <div v-if="customerProjects.length === 0" class="industrial-card p-8 text-center text-[#F5F7FF] space-y-2">
          <span class="material-symbols-outlined text-3xl text-[#F5F7FF]">hourglass_empty</span>
          <div class="text-white font-bold">NO ACTIVE PROJECTS YET</div>
          <div class="text-[11px]">Approved and started projects will appear here.</div>
        </div>

        <div v-else class="fluid-grid">
          <button
            v-for="proj in customerProjects"
            :key="proj.id"
            type="button"
            @click="selectedCustomerProjectId = proj.id"
            class="industrial-card p-5 text-left space-y-3 cursor-pointer hover:border-[#F5F7FF] transition-all w-full"
          >
            <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-[#26262C]">
              <span class="text-white font-bold text-sm truncate">{{ proj.company }}</span>
              <span class="px-2 py-0.5 text-[9px] font-bold uppercase bg-[#F5F7FF]/20 text-[#F5F7FF] border border-[#F5F7FF]/40 shrink-0">
                ACTIVE
              </span>
            </div>

            <div v-if="proj.products && proj.products.length" class="flex flex-wrap gap-1">
              <span
                v-for="prod in proj.products"
                :key="prod"
                class="px-1.5 py-0.5 text-[9px] font-bold uppercase bg-[#F5F7FF]/20 border border-[#F5F7FF] text-white"
              >
                {{ prod }}
              </span>
            </div>

            <div class="flex items-center gap-4 text-[10px] text-[#F5F7FF]">
              <span class="flex items-center gap-1">
                <span class="material-symbols-outlined text-xs text-[#F5F7FF]">event</span>
                {{ proj.visits?.length || 0 }} VISITS
              </span>
              <span class="flex items-center gap-1">
                <span class="material-symbols-outlined text-xs text-[#F5F7FF]">description</span>
                {{ proj.documents?.length || 0 }} DOCS
              </span>
            </div>

            <div class="flex justify-between items-center pt-2 border-t border-[#26262C] text-[10px] text-[#F5F7FF]">
              <span>EXEC: <strong class="text-white">{{ proj.assignedAgent }}</strong></span>
              <span class="text-[#F5F7FF] font-bold flex items-center gap-1">
                TIMELINE <span class="material-symbols-outlined text-xs">arrow_forward</span>
              </span>
            </div>
          </button>
        </div>
      </template>

      <!-- SELECTED PROJECT TIMELINE VIEW -->
      <template v-else>
        <div class="p-4 sm:p-5 bg-[#101012] border border-[#26262C] space-y-3">
          <button
            type="button"
            @click="selectedCustomerProjectId = null"
            class="industrial-btn industrial-btn-outline text-[10px] px-3 py-1.5 inline-flex items-center gap-1 cursor-pointer"
          >
            <span class="material-symbols-outlined text-xs">arrow_back</span>
            <span>PROJECTS</span>
          </button>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
            <div>
              <h1 class="text-lg sm:text-2xl font-black uppercase text-white tracking-tight">
                {{ selectedCustomerProject.company }}
              </h1>
              <div class="text-[11px] text-[#F5F7FF] mt-0.5">
                EXEC: <strong class="text-white">{{ selectedCustomerProject.assignedAgent }}</strong> · STARTED: {{ selectedCustomerProject.dateAdded }}
              </div>
            </div>
            <span class="px-2.5 py-1 text-[10px] font-bold uppercase bg-[#F5F7FF]/20 text-[#F5F7FF] border border-[#F5F7FF]/40 self-start sm:self-auto">
              ACTIVE PROJECT
            </span>
          </div>

          <div v-if="selectedCustomerProject.products && selectedCustomerProject.products.length" class="flex flex-wrap gap-1.5 pt-1">
            <span
              v-for="prod in selectedCustomerProject.products"
              :key="prod"
              class="px-2 py-0.5 text-[9px] font-bold uppercase bg-[#F5F7FF]/20 border border-[#F5F7FF] text-white"
            >
              {{ prod }}
            </span>
          </div>
        </div>

        <div class="fluid-grid">
          <!-- WHAT HAPPENED TILL NOW -->
          <div class="industrial-card p-5 space-y-4">
            <div class="flex items-center justify-between pb-2.5 border-b border-[#26262C]">
              <span class="text-xs text-[#F5F7FF] font-bold uppercase flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">check_circle</span>
                TIMELINE
              </span>
              <span class="text-[10px] text-[#F5F7FF]">COMPLETED & LOGGED</span>
            </div>

            <div class="space-y-3 border-l-2 border-[#26262C] pl-4">
              <!-- Project Started -->
              <div class="space-y-0.5">
                <div class="text-white font-bold flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-xs text-[#F5F7FF]">flag</span>
                  PROJECT STARTED
                </div>
                <div class="text-[10px] text-[#F5F7FF]">{{ selectedCustomerProject.dateAdded }}</div>
                <div v-if="selectedCustomerProject.notes" class="p-2 mt-1 bg-[#0A0A0C] border border-[#26262C] text-[#F5F7FF] text-[11px]">
                  {{ selectedCustomerProject.notes }}
                </div>
              </div>

              <!-- Scheduled / Logged Visits -->
              <div
                v-for="v in (selectedCustomerProject.visits || [])"
                :key="v.id"
                class="p-2.5 bg-[#0A0A0C] border border-[#26262C] space-y-1.5"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="text-white font-bold flex items-center gap-1">
                    <span class="material-symbols-outlined text-xs text-[#F5F7FF]">event</span>
                    {{ v.purpose }}
                  </span>
                  <span class="text-[10px] text-[#F5F7FF] shrink-0">{{ v.scheduledAt }}</span>
                </div>
                <div v-if="v.location" class="text-[10px] text-[#F5F7FF] flex items-center gap-1">
                  <span class="material-symbols-outlined text-xs">location_on</span>
                  {{ v.location }}
                </div>
                <div class="flex flex-wrap items-center gap-2 pt-0.5">
                  <a
                    v-if="v.mapsUrl"
                    :href="v.mapsUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-[9px] text-[#F5F7FF] hover:text-white font-bold uppercase inline-flex items-center gap-0.5"
                  >
                    MAPS <span class="material-symbols-outlined text-[11px]">open_in_new</span>
                  </a>
                  <a
                    v-if="v.calendarHtmlLink"
                    :href="v.calendarHtmlLink"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-[9px] text-[#F5F7FF] hover:text-white font-bold uppercase inline-flex items-center gap-0.5"
                  >
                    CALENDAR <span class="material-symbols-outlined text-[11px]">open_in_new</span>
                  </a>
                </div>
              </div>

              <!-- Shared Documents -->
              <div
                v-for="docItem in (selectedCustomerProject.documents || [])"
                :key="docItem.id"
                class="p-2.5 bg-[#0A0A0C] border border-[#26262C] flex items-center justify-between gap-2"
              >
                <div class="min-w-0">
                  <div class="text-white font-bold truncate flex items-center gap-1">
                    <span class="material-symbols-outlined text-xs text-[#F5F7FF]">description</span>
                    {{ docItem.title }}
                  </div>
                  <div class="text-[10px] text-[#F5F7FF] truncate">{{ docItem.fileName }}</div>
                </div>
                <a
                  :href="docItem.dataUrl"
                  :download="docItem.fileName"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="industrial-btn industrial-btn-outline text-[9px] px-2.5 py-1 shrink-0"
                >
                  OPEN / SAVE
                </a>
              </div>
            </div>
          </div>

          <!-- WHAT IS PENDING / DELIVERABLES -->
          <div class="industrial-card p-5 space-y-4">
            <div class="flex items-center justify-between pb-2.5 border-b border-[#26262C]">
              <span class="text-xs text-[#F5F7FF] font-bold uppercase flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">pending_actions</span>
                PENDING & DELIVERABLES
              </span>
            </div>

            <div
              v-if="!(selectedCustomerProject.visits || []).some((v) => v.attendees?.some((a) => a.responseStatus === 'needsAction' || a.responseStatus === 'tentative'))"
              class="p-4 bg-[#0A0A0C] border border-[#26262C] text-[#F5F7FF] text-[11px] space-y-1"
            >
              <div class="text-white font-bold flex items-center gap-1.5">
                <span class="material-symbols-outlined text-xs text-[#F5F7FF]">schedule</span>
                NO PENDING ACTIONS
              </div>
              <div>Deliverables from the Project module will appear here once updated.</div>
            </div>

            <div v-else class="space-y-2.5">
              <div
                v-for="v in (selectedCustomerProject.visits || []).filter((vi) => vi.attendees?.some((a) => a.responseStatus === 'needsAction' || a.responseStatus === 'tentative'))"
                :key="'pend-' + v.id"
                class="p-3 bg-[#0A0A0C] border border-[#26262C] space-y-1.5"
              >
                <div class="text-white font-bold flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-xs text-[#F5F7FF]">schedule</span>
                  {{ v.purpose }}
                </div>
                <div class="text-[10px] text-[#F5F7FF]">{{ v.scheduledAt }}</div>
                <div class="flex flex-wrap gap-1 pt-0.5">
                  <span
                    v-for="att in (v.attendees || []).filter((a) => a.responseStatus === 'needsAction' || a.responseStatus === 'tentative')"
                    :key="att.email"
                    class="px-1.5 py-0.5 text-[8px] font-bold uppercase border"
                    :class="calendarStatusBadgeClass(att.responseStatus)"
                  >
                    {{ att.email }}: {{ att.responseStatus }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </main>

    <!-- MAIN DASHBOARD CONTENT: LEAD MANAGEMENT CENTER (FOUNDER / CO-FOUNDER) -->
    <main v-else class="flex-1 p-2.5 sm:p-4 md:p-8 lg:p-10 w-full w-full flex flex-row gap-3 sm:gap-6 items-start">
      <!-- STACKED LEFT ICON RAIL -->
      <aside class="w-16 sm:w-20 shrink-0 font-mono">
        <div class="bg-[#101012] border border-[#26262C] p-1.5 sm:p-2 sticky top-20">
          <nav class="flex flex-col gap-1.5" aria-label="Dashboard Menu">
            <button
              @click="activeTab = 'DIRECTORY'"
              title="Leads"
              class="relative py-2.5 px-1 border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer"
              :class="activeTab === 'DIRECTORY' ? 'bg-[#F5F7FF] border-[#F5F7FF] text-[#101012]' : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF] hover:text-white'"
            >
              <span class="material-symbols-outlined text-lg sm:text-xl leading-none">leaderboard</span>
              <span class="text-[8px] font-bold uppercase tracking-tight">LEADS</span>
              <span class="absolute top-1 right-1 text-[8px] font-black text-[#F5F7FF]">{{ leadStore.leads.length }}</span>
            </button>

            <button
              @click="activeTab = 'PIPELINE'"
              title="Pipeline"
              class="relative py-2.5 px-1 border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer"
              :class="activeTab === 'PIPELINE' ? 'bg-[#F5F7FF] border-[#F5F7FF] text-[#101012]' : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF] hover:text-white'"
            >
              <span class="material-symbols-outlined text-lg sm:text-xl leading-none">timeline</span>
              <span class="text-[8px] font-bold uppercase tracking-tight">PIPE</span>
              <span class="absolute top-1 right-1 text-[8px] font-black text-[#F5F7FF]">{{ leadStore.pipelineLeads.length }}</span>
            </button>

            <button
              @click="activeTab = 'DEMO'"
              title="Demo"
              class="relative py-2.5 px-1 border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer"
              :class="activeTab === 'DEMO' ? 'bg-[#F5F7FF] border-[#F5F7FF] text-[#101012]' : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF] hover:text-white'"
            >
              <span class="material-symbols-outlined text-lg sm:text-xl leading-none">play_circle</span>
              <span class="text-[8px] font-bold uppercase tracking-tight">DEMO</span>
              <span class="absolute top-1 right-1 text-[8px] font-black text-[#F5F7FF]">{{ demoLeads.length }}</span>
            </button>

            <button
              @click="activeTab = 'PROJECT'"
              title="Project"
              class="relative py-2.5 px-1 border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer"
              :class="activeTab === 'PROJECT' ? 'bg-[#F5F7FF] border-[#F5F7FF] text-[#101012]' : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF] hover:text-white'"
            >
              <span class="material-symbols-outlined text-lg sm:text-xl leading-none">work</span>
              <span class="text-[8px] font-bold uppercase tracking-tight">PROJ</span>
              <span class="absolute top-1 right-1 text-[8px] font-black text-[#F5F7FF]">{{ projectLeads.length }}</span>
            </button>

            <button
              @click="activeTab = 'CUSTOMERS'"
              title="Customers"
              class="relative py-2.5 px-1 border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer"
              :class="activeTab === 'CUSTOMERS' ? 'bg-[#F5F7FF] border-[#F5F7FF] text-[#101012]' : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF] hover:text-white'"
            >
              <span class="material-symbols-outlined text-lg sm:text-xl leading-none">groups</span>
              <span class="text-[8px] font-bold uppercase tracking-tight">CUST</span>
              <span class="absolute top-1 right-1 text-[8px] font-black text-[#F5F7FF]">{{ leadStore.customers.length }}</span>
            </button>

            <button
              v-if="authStore.isFounder"
              @click="activeTab = 'USERS'"
              title="Users"
              class="relative py-2.5 px-1 border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer"
              :class="activeTab === 'USERS' ? 'bg-[#F5F7FF] border-[#F5F7FF] text-[#101012]' : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF] hover:text-white'"
            >
              <span class="material-symbols-outlined text-lg sm:text-xl leading-none">manage_accounts</span>
              <span class="text-[8px] font-bold uppercase tracking-tight">USERS</span>
              <span class="absolute top-1 right-1 text-[8px] font-black text-[#F5F7FF]">{{ leadStore.allUsers.length }}</span>
            </button>
          </nav>
        </div>
      </aside>

      <div class="flex-1 min-w-0 space-y-8">
      
      <!-- TAB 1: LEADS DIRECTORY (HEADER, METRICS, TABLE, SEARCH & FILTERS) -->
      <div v-if="activeTab === 'DIRECTORY'" class="space-y-6">

      <!-- PROMINENT DASHBOARD TITLE & METRICS HEADER -->
      <div class="p-4 sm:p-5 bg-[#101012] border border-[#26262C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div class="font-mono text-[10px] text-[#F5F7FF] font-bold tracking-widest uppercase mb-0.5">// LEAD CONSOLE</div>
          <h1 class="text-xl sm:text-3xl font-black uppercase text-white tracking-tight">
            LEADS
          </h1>
          <p class="text-[11px] font-mono text-[#F5F7FF] mt-0.5 truncate">
            <strong class="text-white">{{ authStore.userProfile?.fullName || 'OPERATOR' }}</strong> · {{ authStore.userProfile?.email }}
          </p>
        </div>

        <button
          @click="openNewLeadModal"
          class="industrial-btn industrial-btn-primary py-2.5 px-4 text-xs font-bold flex items-center justify-center gap-1.5 shrink-0"
        >
          <span class="material-symbols-outlined text-sm">add</span>
          <span>NEW LEAD</span>
        </button>
      </div>

      <!-- LEAD MANAGEMENT KEY METRICS CARDS -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono">
        <div class="industrial-card p-3.5 space-y-0.5">
          <span class="text-[9px] text-[#F5F7FF] uppercase flex items-center gap-1">
            <span class="material-symbols-outlined text-xs text-[#F5F7FF]">leaderboard</span>
            TOTAL LEADS
          </span>
          <div class="text-xl md:text-2xl font-black text-white">{{ leadStore.totalLeads }}</div>
          <span class="text-[9px] text-[#F5F7FF] font-bold block">LIVE SYNC</span>
        </div>

        <div class="industrial-card p-3.5 space-y-0.5">
          <span class="text-[9px] text-[#F5F7FF] uppercase flex items-center gap-1">
            <span class="material-symbols-outlined text-xs text-[#F5F7FF]">verified</span>
            QUALIFIED
          </span>
          <div class="text-xl md:text-2xl font-black text-[#F5F7FF]">{{ leadStore.qualifiedLeads }}</div>
          <span class="text-[9px] text-[#F5F7FF] font-bold block">PIPELINE</span>
        </div>

        <div class="industrial-card p-3.5 space-y-0.5">
          <span class="text-[9px] text-[#F5F7FF] uppercase flex items-center gap-1">
            <span class="material-symbols-outlined text-xs text-[#F5F7FF]">payments</span>
            EST. VALUE
          </span>
          <div class="text-xl md:text-2xl font-black text-white">{{ leadStore.totalPipelineValue }}</div>
          <span class="text-[9px] text-[#F5F7FF] font-bold block">PIPELINE</span>
        </div>

        <div class="industrial-card p-3.5 space-y-0.5">
          <span class="text-[9px] text-[#F5F7FF] uppercase flex items-center gap-1">
            <span class="material-symbols-outlined text-xs text-[#F5F7FF]">timeline</span>
            IN PIPELINE
          </span>
          <div class="text-xl md:text-2xl font-black text-[#F5F7FF]">{{ leadStore.pipelineLeads.length }}</div>
          <span class="text-[9px] text-[#F5F7FF] block">FOLLOWUPS</span>
        </div>
      </div>

      <!-- Search Bar & Status Filter Bar -->
        <div class="p-3.5 bg-[#101012] border border-[#26262C] font-mono text-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div class="relative flex-1">
            <span class="material-symbols-outlined text-base text-[#F5F7FF] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">search</span>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search name, company, phone, or ID..."
              class="industrial-input pl-9 pr-9 py-2 text-xs placeholder-[#71717A]"
              aria-label="Search leads"
            />
            <button
              v-if="searchQuery"
              @click="searchQuery = ''"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-[#F5F7FF] hover:text-white text-xs font-mono font-bold cursor-pointer"
              aria-label="Clear search"
            >
              ✕
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[#F5F7FF] text-[10px] uppercase">// FILTER STATUS:</span>
            <button
              @click="selectedStatusFilter = 'ALL'"
              class="px-2.5 py-1 border text-[10px] font-bold uppercase cursor-pointer"
              :class="selectedStatusFilter === 'ALL' ? 'bg-[#F5F7FF] border-[#F5F7FF] text-[#101012]' : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF]'"
            >
              ALL ({{ leadStore.leads.length }})
            </button>
            <button
              @click="selectedStatusFilter = 'QUALIFIED'"
              class="px-2.5 py-1 border text-[10px] font-bold uppercase cursor-pointer"
              :class="selectedStatusFilter === 'QUALIFIED' ? 'bg-[#F5F7FF] border-[#F5F7FF] text-white' : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF]'"
            >
              QUALIFIED
            </button>
            <button
              @click="selectedStatusFilter = 'NEW'"
              class="px-2.5 py-1 border text-[10px] font-bold uppercase cursor-pointer"
              :class="selectedStatusFilter === 'NEW' ? 'bg-[#F5F7FF] border-[#F5F7FF] text-[#101012]' : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF]'"
            >
              NEW
            </button>
          </div>
        </div>

        <!-- LEADS DIRECTORY MOBILE CARDS (< MD) -->
        <div class="md:hidden space-y-3 font-mono text-xs">
          <div
            v-for="lead in filteredLeads"
            :key="'mob-' + lead.id"
            @click="openInspectLeadModal(lead)"
            class="industrial-card p-4 space-y-3 cursor-pointer"
          >
            <div class="flex items-start justify-between gap-2 border-b border-[#26262C] pb-2">
              <div class="min-w-0">
                <div class="text-white font-bold text-sm truncate">{{ lead.company }}</div>
                <div class="text-[#F5F7FF] text-[11px]">{{ lead.name }} · {{ lead.phone }}</div>
                <div v-if="lead.email" class="text-[#F5F7FF] text-[10px] truncate">{{ lead.email }}</div>
              </div>
              <span class="text-[#F5F7FF] text-[10px] font-bold shrink-0">{{ lead.id }}</span>
            </div>

            <div v-if="lead.products && lead.products.length" class="flex flex-wrap gap-1">
              <span
                v-for="prod in lead.products"
                :key="prod"
                class="px-1.5 py-0.5 text-[9px] font-bold uppercase bg-[#F5F7FF]/20 border border-[#F5F7FF] text-white"
              >
                {{ prod }}
              </span>
            </div>

            <div class="flex items-center justify-between gap-2 pt-1" @click.stop>
              <select
                :value="lead.status"
                @change="handleQuickStatusChange(lead, $event)"
                aria-label="Update lead status"
                class="px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider bg-[#0A0A0C] border cursor-pointer"
                :class="statusBadgeClass(lead.status)"
              >
                <option value="NEW">NEW</option>
                <option value="QUALIFIED">QUALIFIED</option>
                <option value="CONTACTED">CONTACTED</option>
                <option value="PROPOSAL_SENT">PROPOSAL_SENT</option>
                <option value="DEPLOYED">DEPLOYED</option>
                <option value="REJECTED">REJECTED</option>
              </select>
              <div class="flex items-center gap-2">
                <button
                  v-if="!lead.inPipeline"
                  @click.stop="handleMoveToPipeline(lead)"
                  class="industrial-btn industrial-btn-primary text-[10px] px-2.5 py-1.5 flex items-center gap-1"
                >
                  <span class="material-symbols-outlined text-xs">arrow_forward</span>
                  <span>PIPELINE</span>
                </button>
                <span
                  v-else
                  class="px-2 py-1 text-[9px] font-bold uppercase bg-[#F5F7FF]/20 text-[#F5F7FF] border border-[#F5F7FF]/40"
                >
                  PIPELINE
                </span>
                <button
                  @click.stop="openInspectLeadModal(lead)"
                  class="industrial-btn industrial-btn-outline text-[10px] px-2.5 py-1.5 flex items-center gap-1"
                >
                  <span class="material-symbols-outlined text-xs">edit</span>
                  <span>EDIT</span>
                </button>
              </div>
            </div>
          </div>

          <div v-if="filteredLeads.length === 0" class="industrial-card p-6 text-center text-[#F5F7FF] space-y-3">
            <div>{{ leadStore.leads.length === 0 ? 'NO LEADS REGISTERED YET' : 'NO LEADS MATCHING SEARCH CRITERIA' }}</div>
            <button
              v-if="leadStore.leads.length > 0"
              @click="searchQuery = ''; selectedStatusFilter = 'ALL'"
              class="industrial-btn industrial-btn-outline text-[10px] px-3 py-1.5 text-white"
            >
              CLEAR FILTERS
            </button>
          </div>
        </div>

        <!-- LEADS DIRECTORY TABLE (MD+) -->
        <div class="hidden md:block industrial-card p-0 font-mono text-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-[#0A0A0C] border-b border-[#26262C] text-[#F5F7FF] font-bold text-[10px] uppercase tracking-wider">
                  <th class="p-3.5">LEAD ID</th>
                  <th class="p-3.5">CONTACT & COMPANY</th>
                  <th class="p-3.5">INDUSTRY DOMAIN</th>
                  <th class="p-3.5">EST. BUDGET</th>
                  <th class="p-3.5">INTENT</th>
                  <th class="p-3.5">STATUS</th>
                  <th class="p-3.5">ASSIGNED EXEC</th>
                  <th class="p-3.5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#26262C]">
                <tr
                  v-for="lead in filteredLeads"
                  :key="lead.id"
                  @click="openInspectLeadModal(lead)"
                  class="hover:bg-[#17171B] transition-colors cursor-pointer group"
                >
                  <td class="p-3.5 text-[#F5F7FF] font-bold">{{ lead.id }}</td>
                  <td class="p-3.5 space-y-0.5">
                    <div class="text-white font-bold group-hover:text-[#F5F7FF] transition-colors">{{ lead.company }}</div>
                    <div class="text-[#F5F7FF] text-[11px]">{{ lead.name }} · {{ lead.phone }}</div>
                    <div v-if="lead.email" class="text-[#F5F7FF] text-[10px]">{{ lead.email }}</div>
                    <div v-if="lead.products && lead.products.length" class="flex flex-wrap gap-1 pt-1">
                      <span
                        v-for="prod in lead.products"
                        :key="prod"
                        class="px-1.5 py-0.5 text-[8px] font-bold uppercase bg-[#F5F7FF]/20 border border-[#F5F7FF] text-white"
                      >
                        {{ prod }}
                      </span>
                    </div>
                  </td>
                  <td class="p-3.5 text-[#F5F7FF]">{{ lead.domain }}</td>
                  <td class="p-3.5 font-bold text-[#F5F7FF]">{{ lead.budget || '—' }}</td>
                  <td class="p-3.5">
                    <span class="px-2 py-0.5 bg-[#F5F7FF]/20 border border-[#F5F7FF] text-[10px] font-bold text-white">
                      {{ lead.intentScore }}/100
                    </span>
                  </td>
                  <td class="p-3.5" @click.stop>
                    <select
                      :value="lead.status"
                      @change="handleQuickStatusChange(lead, $event)"
                      aria-label="Update lead status"
                      class="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#0A0A0C] border cursor-pointer"
                      :class="statusBadgeClass(lead.status)"
                    >
                      <option value="NEW">NEW</option>
                      <option value="QUALIFIED">QUALIFIED</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="PROPOSAL_SENT">PROPOSAL_SENT</option>
                      <option value="DEPLOYED">DEPLOYED</option>
                      <option value="REJECTED">REJECTED</option>
                    </select>
                  </td>
                  <td class="p-3.5 text-[#F5F7FF] text-[11px]">{{ lead.assignedAgent }}</td>
                  <td class="p-3.5 text-right whitespace-nowrap">
                    <div class="inline-flex items-center gap-1.5">
                      <button
                        v-if="!lead.inPipeline"
                        @click.stop="handleMoveToPipeline(lead)"
                        class="industrial-btn industrial-btn-primary text-[10px] px-2.5 py-1 inline-flex items-center gap-1"
                      >
                        <span class="material-symbols-outlined text-xs">arrow_forward</span>
                        <span>PIPELINE</span>
                      </button>
                      <span
                        v-else
                        class="px-2 py-1 text-[9px] font-bold uppercase bg-[#F5F7FF]/20 text-[#F5F7FF] border border-[#F5F7FF]/40"
                      >
                        PIPELINE
                      </span>
                      <button
                        @click.stop="openInspectLeadModal(lead)"
                        class="industrial-btn industrial-btn-outline text-[10px] px-2.5 py-1 inline-flex items-center gap-1"
                      >
                        <span class="material-symbols-outlined text-xs">edit</span>
                        <span>EDIT</span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr v-if="filteredLeads.length === 0">
                  <td colspan="8" class="p-8 text-center text-[#F5F7FF] space-y-3">
                    <div>{{ leadStore.leads.length === 0 ? 'NO LEADS REGISTERED YET' : 'NO LEADS MATCHING SEARCH CRITERIA' }}</div>
                    <button
                      v-if="leadStore.leads.length > 0"
                      @click="searchQuery = ''; selectedStatusFilter = 'ALL'"
                      class="industrial-btn industrial-btn-outline text-[10px] px-3 py-1.5 text-white"
                    >
                      CLEAR FILTERS
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <!-- TAB 2: PIPELINE & FOLLOWUPS -->
      <div v-else-if="activeTab === 'PIPELINE'" class="space-y-6 font-mono text-xs">
        <div class="p-4 bg-[#101012] border border-[#26262C] flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <span class="text-white font-bold">// PIPELINE FOLLOWUPS ({{ leadStore.pipelineLeads.length }})</span>
          <span class="text-[#F5F7FF]">EST. TOTAL REVENUE: {{ leadStore.totalPipelineValue }}</span>
        </div>

        <div v-if="leadStore.pipelineLeads.length === 0" class="industrial-card p-8 text-center text-[#F5F7FF] space-y-2">
          <div>NO LEADS IN PIPELINE YET.</div>
          <div class="text-[10px]">Use "MOVE TO PIPELINE →" on any lead in the Leads Directory to start followups.</div>
        </div>

        <div v-else class="fluid-grid">
          <div
            v-for="lead in leadStore.pipelineLeads"
            :key="lead.id"
            class="industrial-card p-4 space-y-3 flex flex-col justify-between"
          >
            <div class="space-y-3">
              <div class="flex justify-between items-center pb-2 border-b border-[#26262C]">
                <span class="text-[#F5F7FF] font-bold">{{ lead.company }}</span>
                <span class="px-2 py-0.5 text-[9px] font-bold uppercase" :class="statusBadgeClass(lead.status)">
                  {{ lead.status }}
                </span>
              </div>

              <div class="space-y-1 text-[11px]">
                <div class="text-white font-bold">{{ lead.name }} · {{ lead.phone }}</div>
                <div class="text-[#F5F7FF] flex items-center gap-1">
                  <span class="material-symbols-outlined text-xs">mail</span>
                  <strong :class="lead.email ? 'text-[#F5F7FF]' : 'text-[#F5F7FF]'">{{ lead.email || 'NO EMAIL' }}</strong>
                </div>
              </div>

              <!-- Followup Visits -->
              <div v-if="lead.visits && lead.visits.length" class="p-2 bg-[#0A0A0C] border border-[#26262C] space-y-2">
                <div class="text-[9px] text-[#F5F7FF] font-bold uppercase">VISITS ({{ lead.visits.length }})</div>
                <div v-for="v in lead.visits" :key="v.id" class="text-[10px] text-[#F5F7FF] space-y-1 border-t border-[#26262C] pt-1.5 first:border-t-0 first:pt-0">
                  <div class="flex items-center justify-between gap-2">
                    <strong class="text-white">{{ v.scheduledAt }}</strong>
                    <div class="flex items-center gap-2">
                      <a
                        v-if="v.mapsUrl"
                        :href="v.mapsUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open Google Maps"
                        class="text-[9px] text-[#F5F7FF] hover:text-white font-bold uppercase inline-flex items-center gap-0.5"
                      >
                        <span class="material-symbols-outlined text-xs">location_on</span>
                        <span>MAPS</span>
                      </a>
                      <a
                        v-if="v.calendarHtmlLink"
                        :href="v.calendarHtmlLink"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open Google Calendar"
                        class="text-[9px] text-[#F5F7FF] hover:text-white font-bold uppercase inline-flex items-center gap-0.5"
                      >
                        <span class="material-symbols-outlined text-xs">calendar_month</span>
                        <span>CAL</span>
                      </a>
                      <button
                        v-if="v.calendarEventId"
                        @click.stop="handleSyncVisitStatus(lead, v)"
                        title="Sync Calendar Status"
                        class="text-[9px] text-[#F5F7FF] hover:text-white font-bold uppercase cursor-pointer inline-flex items-center gap-0.5"
                      >
                        <span class="material-symbols-outlined text-xs">sync</span>
                        <span>SYNC</span>
                      </button>
                    </div>
                  </div>
                  <div>{{ v.purpose }}</div>
                  <div v-if="v.location" class="text-[9px] text-[#F5F7FF]">LOC: {{ v.location }}</div>
                  <div v-if="v.attendees && v.attendees.length" class="flex flex-wrap gap-1 pt-0.5">
                    <span
                      v-for="att in v.attendees"
                      :key="att.email"
                      class="px-1.5 py-0.5 text-[8px] font-bold uppercase border"
                      :class="calendarStatusBadgeClass(att.responseStatus)"
                    >
                      {{ att.email }}: {{ att.responseStatus }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Sent Documents -->
              <div v-if="lead.documents && lead.documents.length" class="p-2 bg-[#0A0A0C] border border-[#26262C] space-y-1">
                <div class="text-[9px] text-[#F5F7FF] font-bold uppercase">DOCUMENTS SENT ({{ lead.documents.length }})</div>
                <div v-for="d in lead.documents" :key="d.id" class="text-[10px] text-[#F5F7FF] truncate">
                  • <strong class="text-white">{{ d.title }}</strong> ({{ d.fileName }})
                </div>
              </div>
            </div>

            <div class="pt-3 border-t border-[#26262C] flex flex-wrap gap-2">
              <button
                @click="openPipelineAction(lead, 'VISIT')"
                class="industrial-btn industrial-btn-outline flex-1 text-[10px] py-2 border-[#F5F7FF] text-white cursor-pointer flex items-center justify-center gap-1"
              >
                <span class="material-symbols-outlined text-xs">event</span>
                <span>VISIT</span>
              </button>
              <button
                @click="openPipelineAction(lead, 'DOCUMENT')"
                class="industrial-btn industrial-btn-primary flex-1 text-[10px] py-2 cursor-pointer flex items-center justify-center gap-1"
              >
                <span class="material-symbols-outlined text-xs">upload_file</span>
                <span>DOC</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 3: DEMO -->
      <div v-else-if="activeTab === 'DEMO'" class="space-y-6 font-mono text-xs">
        <div class="p-4 bg-[#101012] border border-[#26262C] flex justify-between items-center">
          <span class="text-white font-bold">// DEMO & EVALUATION LEADS</span>
          <span class="text-[#F5F7FF]">{{ demoLeads.length }} IN DEMO / EVALUATION</span>
        </div>

        <div v-if="demoLeads.length === 0" class="industrial-card p-8 text-center text-[#F5F7FF]">
          NO LEADS CURRENTLY IN DEMO STAGE.
        </div>

        <div v-else class="fluid-grid">
          <div
            v-for="lead in demoLeads"
            :key="'demo-' + lead.id"
            @click="openInspectLeadModal(lead)"
            class="industrial-card p-4 space-y-3 cursor-pointer hover:border-[#F5F7FF] transition-all"
          >
            <div class="flex justify-between items-center pb-2 border-b border-[#26262C]">
              <span class="text-[#F5F7FF] font-bold">{{ lead.company }}</span>
              <span class="px-2 py-0.5 text-[9px] font-bold uppercase" :class="statusBadgeClass(lead.status)">
                {{ lead.status }}
              </span>
            </div>
            <div class="space-y-1">
              <div class="text-white font-bold">{{ lead.name }}</div>
              <div class="text-[#F5F7FF] text-[11px]">{{ lead.phone }}</div>
              <div v-if="lead.products && lead.products.length" class="flex flex-wrap gap-1 pt-1">
                <span
                  v-for="prod in lead.products"
                  :key="prod"
                  class="px-1.5 py-0.5 text-[8px] font-bold uppercase bg-[#F5F7FF]/20 border border-[#F5F7FF] text-white"
                >
                  {{ prod }}
                </span>
              </div>
            </div>
            <div class="flex justify-between items-center pt-2 border-t border-[#26262C] text-[10px] text-[#F5F7FF]">
              <span>EXEC: <strong class="text-white">{{ lead.assignedAgent }}</strong></span>
              <span>ADDED: {{ lead.dateAdded }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 4: PROJECT -->
      <div v-else-if="activeTab === 'PROJECT'" class="space-y-6 font-mono text-xs">
        <div class="p-4 bg-[#101012] border border-[#26262C] flex justify-between items-center">
          <span class="text-white font-bold">// ACTIVE PROJECTS & DEPLOYMENTS</span>
          <span class="text-[#F5F7FF]">{{ projectLeads.length }} ACTIVE PROJECTS</span>
        </div>

        <div v-if="projectLeads.length === 0" class="industrial-card p-8 text-center text-[#F5F7FF]">
          NO ACTIVE PROJECTS YET.
        </div>

        <div v-else class="fluid-grid">
          <div
            v-for="lead in projectLeads"
            :key="'proj-' + lead.id"
            @click="openInspectLeadModal(lead)"
            class="industrial-card p-4 space-y-3 cursor-pointer hover:border-[#F5F7FF] transition-all"
          >
            <div class="flex justify-between items-center pb-2 border-b border-[#26262C]">
              <span class="text-[#F5F7FF] font-bold">{{ lead.company }}</span>
              <span class="px-2 py-0.5 text-[9px] font-bold uppercase" :class="statusBadgeClass(lead.status)">
                {{ lead.status }}
              </span>
            </div>
            <div class="space-y-1">
              <div class="text-white font-bold">{{ lead.name }}</div>
              <div class="text-[#F5F7FF] text-[11px]">{{ lead.phone }}</div>
              <div v-if="lead.products && lead.products.length" class="flex flex-wrap gap-1 pt-1">
                <span
                  v-for="prod in lead.products"
                  :key="prod"
                  class="px-1.5 py-0.5 text-[8px] font-bold uppercase bg-[#F5F7FF]/20 border border-[#F5F7FF] text-white"
                >
                  {{ prod }}
                </span>
              </div>
            </div>
            <div class="flex justify-between items-center pt-2 border-t border-[#26262C] text-[10px] text-[#F5F7FF]">
              <span>BUDGET: <strong class="text-white">{{ lead.budget || '—' }}</strong></span>
              <span>EXEC: <strong class="text-white">{{ lead.assignedAgent }}</strong></span>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 5: CUSTOMERS -->
      <div v-else-if="activeTab === 'CUSTOMERS'" class="space-y-6 font-mono text-xs">
        <div class="p-4 bg-[#101012] border border-[#26262C] flex justify-between items-center">
          <span class="text-white font-bold">// REGISTERED CUSTOMERS</span>
          <span class="text-[#F5F7FF]">{{ leadStore.customers.length }} CUSTOMERS</span>
        </div>

        <!-- CUSTOMERS MOBILE CARDS (< MD) -->
        <div class="md:hidden space-y-3">
          <div
            v-for="cust in leadStore.customers"
            :key="'mob-cust-' + cust.id"
            class="industrial-card p-4 space-y-2"
          >
            <div class="flex items-center justify-between gap-2 border-b border-[#26262C] pb-2">
              <span class="text-white font-bold text-sm truncate">{{ cust.companyName || '—' }}</span>
              <span
                class="px-2 py-0.5 text-[9px] font-bold uppercase border shrink-0"
                :class="cust.uid ? 'bg-[#F5F7FF]/20 text-[#F5F7FF] border-[#F5F7FF]/40' : 'bg-[#F5F7FF]/20 text-[#F5F7FF] border-[#F5F7FF]/40'"
              >
                {{ cust.uid ? 'LINKED' : 'PRE-REGISTERED' }}
              </span>
            </div>
            <div class="text-[#F5F7FF] text-[11px]">{{ cust.name }} · {{ cust.phone }}</div>
            <div v-if="cust.email" class="text-[#F5F7FF] text-[10px] truncate">{{ cust.email }}</div>
          </div>

          <div v-if="leadStore.customers.length === 0" class="industrial-card p-6 text-center text-[#F5F7FF]">
            NO CUSTOMERS REGISTERED YET.
          </div>
        </div>

        <!-- CUSTOMERS TABLE (MD+) -->
        <div class="hidden md:block industrial-card p-0">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-[#0A0A0C] border-b border-[#26262C] text-[#F5F7FF] font-bold text-[10px] uppercase tracking-wider">
                  <th class="p-3.5">COMPANY / ORG</th>
                  <th class="p-3.5">CONTACT NAME</th>
                  <th class="p-3.5">PHONE</th>
                  <th class="p-3.5">EMAIL</th>
                  <th class="p-3.5">ACCOUNT STATUS</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#26262C]">
                <tr v-for="cust in leadStore.customers" :key="cust.id" class="hover:bg-[#17171B]">
                  <td class="p-3.5 text-white font-bold">{{ cust.companyName || '—' }}</td>
                  <td class="p-3.5 text-[#F5F7FF]">{{ cust.name }}</td>
                  <td class="p-3.5 text-[#F5F7FF]">{{ cust.phone }}</td>
                  <td class="p-3.5 text-[#F5F7FF]">{{ cust.email || '—' }}</td>
                  <td class="p-3.5">
                    <span
                      class="px-2 py-0.5 text-[9px] font-bold uppercase border"
                      :class="cust.uid ? 'bg-[#F5F7FF]/20 text-[#F5F7FF] border-[#F5F7FF]/40' : 'bg-[#F5F7FF]/20 text-[#F5F7FF] border-[#F5F7FF]/40'"
                    >
                      {{ cust.uid ? 'LINKED' : 'PRE-REGISTERED' }}
                    </span>
                  </td>
                </tr>
                <tr v-if="leadStore.customers.length === 0">
                  <td colspan="5" class="p-8 text-center text-[#F5F7FF]">
                    NO CUSTOMERS REGISTERED YET.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- TAB 6: USERS & ROLE MANAGEMENT (FOUNDER ONLY) -->
      <div v-else-if="activeTab === 'USERS' && authStore.isFounder" class="space-y-6 font-mono text-xs">
        <div class="p-4 bg-[#101012] border border-[#26262C] flex justify-between items-center">
          <span class="text-white font-bold">// ORG USERS & ROLE MANAGEMENT</span>
          <span class="text-[#F5F7FF]">{{ leadStore.allUsers.length }} USERS</span>
        </div>

        <!-- USERS MOBILE CARDS (< MD) -->
        <div class="md:hidden space-y-3">
          <div
            v-for="u in leadStore.allUsers"
            :key="'mob-user-' + u.uid"
            class="industrial-card p-4 space-y-2.5"
          >
            <div class="flex items-start justify-between gap-2 border-b border-[#26262C] pb-2">
              <div class="min-w-0">
                <div class="text-white font-bold text-sm truncate">{{ u.fullName }}</div>
                <div class="text-[#F5F7FF] text-[11px] truncate">{{ u.email }}</div>
              </div>
              <span class="text-[9px] text-[#F5F7FF] font-bold uppercase shrink-0">{{ u.userType }}</span>
            </div>
            <div class="text-[#F5F7FF] text-[10px]">
              {{ u.phone || 'No phone' }} · {{ u.companyName || 'No company' }}
            </div>
            <div class="pt-1">
              <select
                :value="u.userType"
                :disabled="u.uid === authStore.userProfile?.uid"
                @change="handleUserTypeChange(u, $event)"
                aria-label="Change user type"
                class="w-full px-2.5 py-1.5 text-[10px] font-bold uppercase bg-[#0A0A0C] border border-[#26262C] text-white cursor-pointer disabled:opacity-50"
              >
                <option value="CUSTOMER">CUSTOMER</option>
                <option value="CO_FOUNDER">CO_FOUNDER</option>
                <option value="FOUNDER">FOUNDER</option>
              </select>
            </div>
          </div>
          <div v-if="leadStore.allUsers.length === 0" class="industrial-card p-6 text-center text-[#F5F7FF]">
            NO USERS FOUND.
          </div>
        </div>

        <!-- USERS TABLE (MD+) -->
        <div class="hidden md:block industrial-card p-0">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-[#0A0A0C] border-b border-[#26262C] text-[#F5F7FF] font-bold text-[10px] uppercase tracking-wider">
                  <th class="p-3.5">NAME</th>
                  <th class="p-3.5">EMAIL</th>
                  <th class="p-3.5">PHONE</th>
                  <th class="p-3.5">COMPANY / ORG</th>
                  <th class="p-3.5">USER TYPE</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#26262C]">
                <tr v-for="u in leadStore.allUsers" :key="u.uid" class="hover:bg-[#17171B]">
                  <td class="p-3.5 text-white font-bold">{{ u.fullName }}</td>
                  <td class="p-3.5 text-[#F5F7FF]">{{ u.email }}</td>
                  <td class="p-3.5 text-[#F5F7FF]">{{ u.phone || '—' }}</td>
                  <td class="p-3.5 text-[#F5F7FF]">{{ u.companyName || '—' }}</td>
                  <td class="p-3.5">
                    <select
                      :value="u.userType"
                      :disabled="u.uid === authStore.userProfile?.uid"
                      @change="handleUserTypeChange(u, $event)"
                      aria-label="Change user type"
                      class="px-2.5 py-1 text-[10px] font-bold uppercase bg-[#0A0A0C] border border-[#26262C] text-white cursor-pointer disabled:opacity-50"
                    >
                      <option value="CUSTOMER">CUSTOMER</option>
                      <option value="CO_FOUNDER">CO_FOUNDER</option>
                      <option value="FOUNDER">FOUNDER</option>
                    </select>
                  </td>
                </tr>
                <tr v-if="leadStore.allUsers.length === 0">
                  <td colspan="5" class="p-8 text-center text-[#F5F7FF]">
                    NO USERS FOUND.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- INLINE AUDIT TRAIL -->
      <div class="industrial-card p-4 sm:p-5 space-y-3 font-mono text-xs">
        <div class="flex items-center justify-between pb-2.5 border-b border-[#26262C]">
          <span class="text-xs text-[#F5F7FF] font-bold tracking-widest uppercase flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">history</span>
            AUDIT TRAIL
          </span>
          <span class="text-[10px] text-[#F5F7FF]">{{ leadStore.auditLogs.length }} EVENTS</span>
        </div>

        <div v-if="leadStore.auditLogs.length === 0" class="p-4 text-center text-[#F5F7FF]">
          NO AUDIT LOGS RECORDED YET.
        </div>

        <div v-else class="space-y-2.5">
          <div
            v-for="log in leadStore.auditLogs"
            :key="log.id"
            class="p-3 bg-[#0A0A0C] border border-[#26262C] space-y-1.5"
          >
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#26262C] pb-1.5">
              <div class="flex items-center gap-2 flex-wrap">
                <span
                  class="px-2 py-0.5 text-[9px] font-bold uppercase border"
                  :class="
                    log.action === 'CREATED'
                      ? 'bg-[#F5F7FF]/20 text-[#F5F7FF] border-[#F5F7FF]/40'
                      : log.action === 'DELETED'
                        ? 'bg-[#F5F7FF]/20 text-[#F5F7FF] border-[#F5F7FF]/40'
                        : 'bg-[#F5F7FF]/20 text-[#F5F7FF] border-[#F5F7FF]/40'
                  "
                >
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
      </div>

      </div>
    </main>

    <!-- DEDICATED DASHBOARD FOOTER -->
    <footer class="bg-[#101012] border-t border-[#26262C] py-6 px-4 md:px-10 font-mono text-[10px] text-[#F5F7FF] flex flex-col sm:flex-row items-center justify-between gap-3 mt-auto">
      <div class="flex flex-wrap items-center gap-3">
        <span>SHADOWVERSE SOVEREIGN PRIVATE CLOUD // {{ authStore.isFounderOrCoFounder ? 'LEAD MANAGEMENT DASHBOARD' : 'CUSTOMER DASHBOARD' }}</span>
      </div>
      <div>
        <span>IMAGINED BY <strong class="text-white">SAJITHINDRA</strong> · PROGRAMMED BY <strong class="text-[#F5F7FF]">SURVMONX LLP</strong></span>
      </div>
    </footer>

    <!-- Lead Modal (Create / Inspect / Update) -->
    <LeadModal
      v-if="showLeadModal"
      :lead="selectedLead"
      @close="showLeadModal = false"
    />

    <!-- Pipeline Followup Modal (Create Visit / Send Document) -->
    <PipelineActionModal
      v-if="pipelineActionLead"
      :lead="pipelineActionLead"
      :mode="pipelineActionMode"
      @close="pipelineActionLead = null"
    />

    <!-- Toast Layer -->
    <IndustrialToast />
  </div>
</template>
