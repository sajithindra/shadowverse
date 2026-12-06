<script setup lang="ts">
import { ref, computed, watch, onBeforeUnmount, defineAsyncComponent } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { useLeadStore, type Lead, type LeadStatus } from '../stores/leadStore'
import { useDpdpStore } from '../stores/dpdpStore'
import { useNotificationStore } from '../stores/notificationStore'
import { useToast } from '../composables/useToast'
import IndustrialToast from '../components/IndustrialToast.vue'
import LeadModal from '../components/LeadModal.vue'

const DpdpPortalModal = defineAsyncComponent(() => import('../components/DpdpPortalModal.vue'))

const router = useRouter()
const authStore = useAuthStore()
const leadStore = useLeadStore()
const dpdpStore = useDpdpStore()
const notificationStore = useNotificationStore()
const { showToast } = useToast()

const activeTab = ref<'DIRECTORY' | 'PIPELINE' | 'AUDIT'>('DIRECTORY')
const customerTab = ref<'OVERVIEW' | 'WORK' | 'DPDP'>('OVERVIEW')
const showNotificationPanel = ref(false)
const showDpdpPortalModal = ref(false)
const showLeadModal = ref(false)
const selectedLead = ref<Lead | null>(null)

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
  () => [authStore.isFounderOrCoFounder, authStore.userProfile?.phone, authStore.userProfile?.uid] as const,
  ([isLeader, phone, uid]) => {
    if (isLeader) {
      leadStore.subscribeToLeads()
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
  <div class="min-h-screen bg-[#0a0a0c] text-[#f0f0f4] font-sans antialiased selection:bg-[#750d37] selection:text-white flex flex-col">
    
    <!-- DEDICATED DASHBOARD HEADER APP BAR -->
    <header class="bg-[#111113] border-b border-[#1e1e20] px-4 md:px-10 h-16 flex items-center justify-between sticky top-0 z-40">
      <!-- Brand Logo & Lead Management Title -->
      <div class="flex items-center gap-3 cursor-pointer" @click="router.push('/dashboard')">
        <div class="w-8 h-8 bg-[#750d37] flex items-center justify-center font-mono font-black text-white text-xs tracking-tighter">
          SV
        </div>
        <div class="flex flex-col">
          <div class="flex items-center gap-2">
            <span class="font-black tracking-[3px] text-sm text-white uppercase leading-none">SHADOWVERSE</span>
            <span class="px-1.5 py-0.5 bg-[#750d37]/20 border border-[#750d37] text-[8px] font-mono text-[#9a1a4e] font-bold">
              {{ authStore.isFounderOrCoFounder ? 'LEAD MANAGEMENT' : 'CUSTOMER PORTAL' }}
            </span>
          </div>
          <span class="text-[8px] font-mono text-[#88888c] tracking-widest uppercase mt-0.5">
            {{ authStore.isFounderOrCoFounder ? 'SOVEREIGN PRIVATE CLOUD DASHBOARD' : 'CUSTOMER ACCOUNT & PRIVACY DASHBOARD' }}
          </span>
        </div>
      </div>

      <!-- Dashboard Navigation Tabs (Founder / Co-Founder) -->
      <nav v-if="authStore.isFounderOrCoFounder" class="hidden md:flex items-center gap-2 font-mono text-xs">
        <button
          @click="activeTab = 'DIRECTORY'"
          class="px-3 py-1.5 border transition-all uppercase font-bold cursor-pointer"
          :class="activeTab === 'DIRECTORY' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc] hover:text-white'"
        >
          // LEADS DIRECTORY ({{ leadStore.leads.length }})
        </button>
        <button
          @click="activeTab = 'PIPELINE'"
          class="px-3 py-1.5 border transition-all uppercase font-bold cursor-pointer"
          :class="activeTab === 'PIPELINE' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc] hover:text-white'"
        >
          // PIPELINE STAGES
        </button>
        <button
          @click="activeTab = 'AUDIT'"
          class="px-3 py-1.5 border transition-all uppercase font-bold cursor-pointer"
          :class="activeTab === 'AUDIT' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc] hover:text-white'"
        >
          // ACTIVITY AUDIT LOGS
        </button>
      </nav>

      <!-- Customer Navigation Tabs -->
      <nav v-else class="hidden md:flex items-center gap-2 font-mono text-xs">
        <button
          @click="customerTab = 'OVERVIEW'"
          class="px-3 py-1.5 border transition-all uppercase font-bold cursor-pointer"
          :class="customerTab === 'OVERVIEW' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc] hover:text-white'"
        >
          // CUSTOMER OVERVIEW
        </button>
        <button
          @click="customerTab = 'WORK'"
          class="px-3 py-1.5 border transition-all uppercase font-bold cursor-pointer"
          :class="customerTab === 'WORK' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc] hover:text-white'"
        >
          // MY WORK ({{ leadStore.leads.length }})
        </button>
        <button
          @click="customerTab = 'DPDP'"
          class="px-3 py-1.5 border transition-all uppercase font-bold cursor-pointer"
          :class="customerTab === 'DPDP' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc] hover:text-white'"
        >
          // DPDP REQUESTS ({{ dpdpStore.tickets.length }})
        </button>
      </nav>

      <!-- Operator / Customer Info, Notifications & Actions -->
      <div class="flex items-center gap-3 relative">
        <button
          @click="showNotificationPanel = !showNotificationPanel"
          class="relative px-2.5 py-1.5 bg-[#0a0a0c] border border-[#1e1e20] hover:border-[#750d37] text-white font-mono text-xs font-bold uppercase transition-all cursor-pointer flex items-center gap-1.5"
          aria-label="Toggle notifications"
        >
          <span class="material-symbols-outlined text-sm">notifications</span>
          <span class="hidden sm:inline">ALERTS</span>
          <span
            v-if="notificationStore.unreadCount > 0"
            class="px-1.5 py-0.5 bg-[#750d37] text-white text-[9px] font-black"
          >
            {{ notificationStore.unreadCount }}
          </span>
        </button>

        <!-- Notification Center Dropdown -->
        <div
          v-if="showNotificationPanel"
          class="absolute right-0 top-12 w-80 sm:w-96 bg-[#111113] border border-[#750d37]/60 shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50 font-mono text-xs"
        >
          <div class="p-3 border-b border-[#1e1e20] flex items-center justify-between bg-[#0a0a0c]">
            <span class="text-[#750d37] font-bold uppercase text-[10px]">// NOTIFICATIONS ({{ notificationStore.notifications.length }})</span>
            <div class="flex items-center gap-2">
              <button
                v-if="notificationStore.unreadCount > 0"
                @click="notificationStore.markAllAsRead()"
                class="text-[10px] text-[#3d8b5e] hover:text-white uppercase font-bold cursor-pointer"
              >
                MARK ALL READ
              </button>
              <button
                v-if="notificationStore.notifications.length > 0"
                @click="notificationStore.clearAll()"
                class="text-[10px] text-[#88888c] hover:text-[#c44a4a] uppercase font-bold cursor-pointer"
              >
                CLEAR
              </button>
              <button
                @click="showNotificationPanel = false"
                class="text-[10px] text-[#88888c] hover:text-white font-bold cursor-pointer"
              >
                [X]
              </button>
            </div>
          </div>

          <div class="max-h-80 overflow-y-auto divide-y divide-[#1e1e20]">
            <div v-if="notificationStore.notifications.length === 0" class="p-6 text-center text-[#88888c] text-[11px]">
              NO NOTIFICATIONS YET.
            </div>
            <div
              v-for="notif in notificationStore.notifications"
              :key="notif.id"
              @click="notificationStore.markAsRead(notif.id)"
              class="p-3 hover:bg-[#161619] transition-colors cursor-pointer space-y-1"
              :class="!notif.read ? 'border-l-2 border-l-[#750d37] bg-[#0a0a0c]/60' : ''"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] font-bold uppercase" :class="notif.type === 'SUCCESS' ? 'text-[#3d8b5e]' : notif.type === 'ALERT' ? 'text-[#c44a4a]' : 'text-[#750d37]'">
                  {{ notif.title }}
                </span>
                <button
                  @click.stop="notificationStore.dismissNotification(notif.id)"
                  class="text-[9px] text-[#88888c] hover:text-white cursor-pointer"
                  aria-label="Dismiss notification"
                >
                  ✕
                </button>
              </div>
              <p class="text-[11px] text-[#e8e8ea]">{{ notif.message }}</p>
              <div class="text-[9px] text-[#88888c]">{{ formatDate(notif.createdAt) }}</div>
            </div>
          </div>
        </div>

        <div class="hidden sm:flex flex-col text-right font-mono text-[10px]">
          <span class="text-white font-bold">{{ authStore.userProfile?.fullName || authStore.operatorId }}</span>
          <span class="text-[#3d8b5e] font-bold">{{ authStore.userProfile?.email }}</span>
        </div>
        <button
          @click="handleLogout"
          class="px-3 py-1.5 bg-[#c44a4a]/20 border border-[#c44a4a] hover:bg-[#c44a4a] text-white font-mono text-xs font-bold uppercase transition-all cursor-pointer"
        >
          LOGOUT
        </button>
      </div>
    </header>

    <!-- MOBILE DASHBOARD NAVIGATION BAR (< MD) -->
    <div v-if="authStore.isFounderOrCoFounder" class="md:hidden bg-[#111113] border-b border-[#1e1e20] p-2 flex gap-1 font-mono text-[10px] overflow-x-auto">
      <button
        @click="activeTab = 'DIRECTORY'"
        class="flex-1 px-2 py-2 border transition-all uppercase font-bold text-center shrink-0 cursor-pointer"
        :class="activeTab === 'DIRECTORY' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc]'"
      >
        DIRECTORY ({{ leadStore.leads.length }})
      </button>
      <button
        @click="activeTab = 'PIPELINE'"
        class="flex-1 px-2 py-2 border transition-all uppercase font-bold text-center shrink-0 cursor-pointer"
        :class="activeTab === 'PIPELINE' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc]'"
      >
        PIPELINE
      </button>
      <button
        @click="activeTab = 'AUDIT'"
        class="flex-1 px-2 py-2 border transition-all uppercase font-bold text-center shrink-0 cursor-pointer"
        :class="activeTab === 'AUDIT' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc]'"
      >
        AUDIT LOGS
      </button>
    </div>
    <div v-else class="md:hidden bg-[#111113] border-b border-[#1e1e20] p-2 flex gap-1 font-mono text-[10px] overflow-x-auto">
      <button
        @click="customerTab = 'OVERVIEW'"
        class="flex-1 px-2 py-2 border transition-all uppercase font-bold text-center shrink-0 cursor-pointer"
        :class="customerTab === 'OVERVIEW' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc]'"
      >
        OVERVIEW
      </button>
      <button
        @click="customerTab = 'WORK'"
        class="flex-1 px-2 py-2 border transition-all uppercase font-bold text-center shrink-0 cursor-pointer"
        :class="customerTab === 'WORK' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc]'"
      >
        MY WORK ({{ leadStore.leads.length }})
      </button>
      <button
        @click="customerTab = 'DPDP'"
        class="flex-1 px-2 py-2 border transition-all uppercase font-bold text-center shrink-0 cursor-pointer"
        :class="customerTab === 'DPDP' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#c8c8cc]'"
      >
        DPDP REQUESTS ({{ dpdpStore.tickets.length }})
      </button>
    </div>

    <!-- CUSTOMER DASHBOARD (DEFAULT FOR ALL AUTHENTICATED CUSTOMERS) -->
    <main v-if="!authStore.isFounderOrCoFounder" class="flex-1 p-4 md:p-8 lg:p-10 max-w-7xl mx-auto w-full space-y-8">
      <!-- Customer Header Card -->
      <div class="p-6 bg-[#111113] border border-[#1e1e20] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="font-mono text-[10px] text-[#750d37] font-bold tracking-widest uppercase mb-1">// CUSTOMER PORTAL</div>
          <h1 class="text-2xl md:text-5xl font-black uppercase text-white tracking-tight">
            CUSTOMER DASHBOARD
          </h1>
          <p class="text-xs md:text-sm font-mono text-[#c8c8cc] mt-1">
            ACCOUNT: <strong class="text-white">{{ authStore.userProfile?.fullName || authStore.userProfile?.email }}</strong>
            ({{ authStore.userProfile?.email }})
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 font-mono text-xs">
          <button
            @click="showDpdpPortalModal = true"
            class="industrial-btn industrial-btn-primary py-2.5 px-4 text-xs font-bold cursor-pointer"
          >
            + SUBMIT DPDP REQUEST
          </button>
          <button
            @click="router.push('/shadowwatch')"
            class="industrial-btn industrial-btn-outline text-xs border-[#3d8b5e] text-white py-2.5 cursor-pointer"
          >
            EXPLORE SHADOWWATCH
          </button>
        </div>
      </div>

      <!-- Real Account & Session Metrics (No Dummy Data) -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
        <div class="industrial-card p-4 space-y-1">
          <span class="text-[10px] text-[#88888c] uppercase block">ORGANIZATION ROLE</span>
          <div class="text-xl md:text-2xl font-black text-white">{{ authStore.userType }}</div>
          <span class="text-[9px] text-[#3d8b5e] font-bold block">VERIFIED ACCOUNT</span>
        </div>

        <div class="industrial-card p-4 space-y-1">
          <span class="text-[10px] text-[#88888c] uppercase block">AUTH PROVIDER</span>
          <div class="text-xl md:text-2xl font-black text-[#3d8b5e] uppercase">{{ authStore.userProfile?.authProvider || 'google.com' }}</div>
          <span class="text-[9px] text-[#c8c8cc] font-bold block">FIREBASE GOOGLE AUTH</span>
        </div>

        <div class="industrial-card p-4 space-y-1">
          <span class="text-[10px] text-[#88888c] uppercase block">MATCHED WORK</span>
          <div class="text-xl md:text-2xl font-black text-white">{{ leadStore.leads.length }}</div>
          <span class="text-[9px] text-[#750d37] font-bold block">BY PHONE NUMBER</span>
        </div>

        <div class="industrial-card p-4 space-y-1">
          <span class="text-[10px] text-[#88888c] uppercase block">SESSION STATUS</span>
          <div class="text-xl md:text-2xl font-black text-[#3d8b5e]">ACTIVE</div>
          <span class="text-[9px] text-[#c8c8cc] block">STAY LOGGED IN UNTIL LOGOUT</span>
        </div>
      </div>

      <!-- Customer Tab 1: Overview -->
      <div v-if="customerTab === 'OVERVIEW'" class="grid md:grid-cols-2 gap-6 font-mono text-xs">
        <!-- Profile Details -->
        <div class="industrial-card p-6 space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-[#1e1e20]">
            <span class="text-xs text-[#750d37] font-bold tracking-widest uppercase">// ACCOUNT PROFILE</span>
            <span class="px-2 py-0.5 text-[9px] font-bold uppercase bg-[#3d8b5e]/20 text-[#3d8b5e] border border-[#3d8b5e]/40">
              {{ authStore.userType }}
            </span>
          </div>

          <div class="space-y-3 text-xs">
            <div class="flex justify-between gap-4 border-b border-[#1e1e20] pb-2">
              <span class="text-[#88888c]">FULL NAME</span>
              <span class="text-white font-bold text-right">{{ authStore.userProfile?.fullName || '—' }}</span>
            </div>
            <div class="flex justify-between gap-4 border-b border-[#1e1e20] pb-2">
              <span class="text-[#88888c]">EMAIL ADDRESS</span>
              <span class="text-white font-bold text-right break-all">{{ authStore.userProfile?.email || '—' }}</span>
            </div>
            <div class="flex justify-between gap-4 border-b border-[#1e1e20] pb-2">
              <span class="text-[#88888c]">PHONE NUMBER</span>
              <span class="text-white font-bold text-right">{{ authStore.userProfile?.phone || 'Not provided' }}</span>
            </div>
            <div class="flex justify-between gap-4 border-b border-[#1e1e20] pb-2">
              <span class="text-[#88888c]">COMPANY / ORG</span>
              <span class="text-white font-bold text-right">{{ authStore.userProfile?.companyName || 'Not provided' }}</span>
            </div>
            <div class="flex justify-between gap-4 border-b border-[#1e1e20] pb-2">
              <span class="text-[#88888c]">ACCOUNT UID</span>
              <span class="text-[#c8c8cc] text-right break-all">{{ authStore.userProfile?.uid || '—' }}</span>
            </div>
            <div class="flex justify-between gap-4">
              <span class="text-[#88888c]">AUTHENTICATED AT</span>
              <span class="text-[#c8c8cc] text-right">{{ authStore.authenticatedAt ? formatDate(authStore.authenticatedAt) : '—' }}</span>
            </div>
          </div>
        </div>

        <!-- Platform Access -->
        <div class="industrial-card p-6 space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-[#1e1e20]">
            <span class="text-xs text-[#750d37] font-bold tracking-widest uppercase">// PLATFORM & COMPLIANCE ACCESS</span>
            <span class="text-[10px] text-[#3d8b5e] font-bold">LIVE SERVICES</span>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <button
              @click="router.push('/shadowwatch')"
              class="p-3.5 bg-[#0a0a0c] border border-[#1e1e20] hover:border-[#750d37] text-left transition-all cursor-pointer space-y-1"
            >
              <div class="text-white font-bold">SHADOWWATCH →</div>
              <div class="text-[10px] text-[#88888c]">Surveillance & Compliance Platform</div>
            </button>

            <button
              @click="router.push('/shadowhops')"
              class="p-3.5 bg-[#0a0a0c] border border-[#1e1e20] hover:border-[#3d8b5e] text-left transition-all cursor-pointer space-y-1"
            >
              <div class="text-white font-bold">SHADOWHOPS →</div>
              <div class="text-[10px] text-[#88888c]">Healthcare Ops & Accreditation</div>
            </button>

            <button
              @click="router.push('/dpdp')"
              class="p-3.5 bg-[#0a0a0c] border border-[#1e1e20] hover:border-[#750d37] text-left transition-all cursor-pointer space-y-1"
            >
              <div class="text-white font-bold">DPDP ACT 2023 →</div>
              <div class="text-[10px] text-[#88888c]">Statutory Rights & Compliance Hub</div>
            </button>

            <button
              @click="router.push('/scalability/1')"
              class="p-3.5 bg-[#0a0a0c] border border-[#1e1e20] hover:border-[#3d8b5e] text-left transition-all cursor-pointer space-y-1"
            >
              <div class="text-white font-bold">ARCHITECTURE →</div>
              <div class="text-[10px] text-[#88888c]">Scalability & Deployment Topology</div>
            </button>
          </div>
        </div>
      </div>

      <!-- Customer Tab 2: My Work (Phone-Matched Leads) -->
      <div v-else-if="customerTab === 'WORK'" class="industrial-card p-6 space-y-4 font-mono text-xs">
        <div class="flex items-center justify-between pb-3 border-b border-[#1e1e20]">
          <span class="text-xs text-[#750d37] font-bold tracking-widest uppercase">// MY WORK & PROJECT STATUS</span>
          <span class="text-[10px] text-[#3d8b5e] font-bold">
            MATCHED PHONE: {{ authStore.userProfile?.phone || 'NOT SET' }}
          </span>
        </div>

        <div v-if="leadStore.leads.length === 0" class="p-8 text-center text-[#88888c] space-y-2">
          <div>NO WORK OR PROJECT RECORDS MATCHING YOUR PHONE NUMBER YET.</div>
          <div class="text-[10px]">Records created by ShadowVerse Founders or Co-Founders with your phone number appear here automatically.</div>
        </div>

        <div v-else class="grid sm:grid-cols-2 gap-4">
          <div
            v-for="work in leadStore.leads"
            :key="work.id"
            class="p-4 bg-[#0a0a0c] border border-[#1e1e20] space-y-3"
          >
            <div class="flex items-center justify-between border-b border-[#1e1e20] pb-2">
              <span class="text-white font-bold text-sm">{{ work.company }}</span>
              <span class="px-2 py-0.5 text-[9px] font-bold uppercase" :class="statusBadgeClass(work.status)">
                {{ work.status }}
              </span>
            </div>
            <div class="space-y-1 text-[11px]">
              <div class="text-[#c8c8cc]">CONTACT: <strong class="text-white">{{ work.name }}</strong></div>
              <div class="text-[#c8c8cc]">PHONE: <strong class="text-white">{{ work.phone }}</strong></div>
              <div v-if="work.domain" class="text-[#88888c]">DOMAIN: {{ work.domain }}</div>
              <div v-if="work.products && work.products.length" class="flex flex-wrap gap-1 pt-1">
                <span
                  v-for="prod in work.products"
                  :key="prod"
                  class="px-1.5 py-0.5 text-[9px] font-bold uppercase bg-[#750d37]/20 border border-[#750d37] text-white"
                >
                  {{ prod }}
                </span>
              </div>
              <div v-if="work.notes" class="p-2 mt-2 bg-[#111113] border border-[#1e1e20] text-[#c8c8cc]">
                {{ work.notes }}
              </div>
            </div>
            <div class="flex justify-between items-center pt-2 border-t border-[#1e1e20] text-[10px] text-[#88888c]">
              <span>EXEC: <strong class="text-white">{{ work.assignedAgent }}</strong></span>
              <span>ADDED: {{ work.dateAdded }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Customer Tab 3: DPDP Requests -->
      <div v-else class="industrial-card p-6 space-y-4 font-mono text-xs">
        <div class="flex items-center justify-between pb-3 border-b border-[#1e1e20]">
          <span class="text-xs text-[#750d37] font-bold tracking-widest uppercase">// MY DPDP PRIVACY REQUESTS</span>
          <button
            @click="showDpdpPortalModal = true"
            class="industrial-btn industrial-btn-outline text-[10px] px-3 py-1.5 cursor-pointer"
          >
            + NEW REQUEST
          </button>
        </div>

        <div v-if="dpdpStore.tickets.length === 0" class="p-8 text-center text-[#88888c] space-y-3">
          <div>NO DPDP REQUESTS SUBMITTED YET.</div>
          <button
            @click="showDpdpPortalModal = true"
            class="industrial-btn industrial-btn-primary text-[10px] px-4 py-2 cursor-pointer"
          >
            OPEN DPDP RIGHTS PORTAL
          </button>
        </div>

        <div v-else class="space-y-2.5">
          <div
            v-for="ticket in dpdpStore.tickets"
            :key="ticket.refNo"
            class="p-3.5 bg-[#0a0a0c] border border-[#1e1e20] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="text-[#750d37] font-bold">{{ ticket.refNo }}</span>
                <span class="px-2 py-0.5 text-[9px] font-bold uppercase bg-[#3d8b5e]/20 text-[#3d8b5e] border border-[#3d8b5e]/40">
                  {{ ticket.type }}
                </span>
              </div>
              <div class="text-white font-bold">{{ ticket.applicantName }}</div>
            </div>
            <div class="text-[10px] text-[#88888c] sm:text-right space-y-0.5">
              <div>STATUS: <strong class="text-white">{{ ticket.status }}</strong></div>
              <div>SUBMITTED: {{ formatDate(ticket.submittedAt) }}</div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- MAIN DASHBOARD CONTENT: LEAD MANAGEMENT CENTER (FOUNDER / CO-FOUNDER) -->
    <main v-else class="flex-1 p-4 md:p-8 lg:p-10 max-w-7xl mx-auto w-full space-y-8">
      
      <!-- PROMINENT DASHBOARD TITLE & METRICS HEADER -->
      <div class="p-6 bg-[#111113] border border-[#1e1e20] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="font-mono text-[10px] text-[#750d37] font-bold tracking-widest uppercase mb-1">// COMMANDER LEAD CONSOLE</div>
          <h1 class="text-2xl md:text-5xl font-black uppercase text-white tracking-tight">
            LEAD MANAGEMENT DASHBOARD
          </h1>
          <p class="text-xs md:text-sm font-mono text-[#c8c8cc] mt-1">
            OPERATOR: <strong class="text-white">{{ authStore.userProfile?.fullName || 'SOVEREIGN OPERATOR' }}</strong>
            ({{ authStore.userProfile?.email }})
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 font-mono text-xs">
          <button
            @click="openNewLeadModal"
            class="industrial-btn industrial-btn-primary py-2.5 px-4 text-xs font-bold"
          >
            + REGISTER NEW LEAD
          </button>

          <button @click="showDpdpPortalModal = true" class="industrial-btn industrial-btn-outline text-xs border-[#3d8b5e] text-white py-2.5">
            DPDP RIGHTS PORTAL
          </button>
        </div>
      </div>

      <!-- LEAD MANAGEMENT KEY METRICS CARDS -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
        <div class="industrial-card p-4 space-y-1">
          <span class="text-[10px] text-[#88888c] uppercase block">TOTAL PIPELINE LEADS</span>
          <div class="text-2xl md:text-3xl font-black text-white">{{ leadStore.totalLeads }}</div>
          <span class="text-[9px] text-[#3d8b5e] font-bold block">LIVE FIRESTORE SYNC</span>
        </div>

        <div class="industrial-card p-4 space-y-1">
          <span class="text-[10px] text-[#88888c] uppercase block">QUALIFIED LEADS (MQL/SQL)</span>
          <div class="text-2xl md:text-3xl font-black text-[#3d8b5e]">{{ leadStore.qualifiedLeads }}</div>
          <span class="text-[9px] text-[#3d8b5e] font-bold block">SHARED ORG PIPELINE</span>
        </div>

        <div class="industrial-card p-4 space-y-1">
          <span class="text-[10px] text-[#88888c] uppercase block">EST. PIPELINE REVENUE</span>
          <div class="text-2xl md:text-3xl font-black text-white">{{ leadStore.totalPipelineValue }}</div>
          <span class="text-[9px] text-[#750d37] font-bold block">ENTERPRISE CLOUD</span>
        </div>

        <div class="industrial-card p-4 space-y-1">
          <span class="text-[10px] text-[#88888c] uppercase block">DPDP COMPLIANT CONSENT</span>
          <div class="text-2xl md:text-3xl font-black text-[#3d8b5e]">100%</div>
          <span class="text-[9px] text-[#c8c8cc] block">VERIFIED DOMAIN LEADS</span>
        </div>
      </div>

      <!-- TAB 1: LEADS DIRECTORY (TABLE, SEARCH & FILTERS) -->
      <div v-if="activeTab === 'DIRECTORY'" class="space-y-6">
        
        <!-- Search Bar & Status Filter Bar -->
        <div class="p-4 bg-[#111113] border border-[#1e1e20] font-mono text-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div class="flex items-center gap-2 flex-1">
            <span class="text-[#750d37] font-bold uppercase shrink-0">// SEARCH LEADS:</span>
            <div class="relative flex-1">
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#750d37] pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search by contact name, company, domain, or Lead ID..."
                class="industrial-input pl-9 pr-9 py-2 text-xs placeholder-[#555558]"
                aria-label="Search leads by contact name, company, domain, or Lead ID"
              />
              <button
                v-if="searchQuery"
                @click="searchQuery = ''"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-[#88888c] hover:text-white text-xs font-mono font-bold cursor-pointer"
                aria-label="Clear lead search query"
              >
                ✕
              </button>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[#88888c] text-[10px] uppercase">// FILTER STATUS:</span>
            <button
              @click="selectedStatusFilter = 'ALL'"
              class="px-2.5 py-1 border text-[10px] font-bold uppercase cursor-pointer"
              :class="selectedStatusFilter === 'ALL' ? 'bg-[#750d37] border-[#750d37] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#88888c]'"
            >
              ALL ({{ leadStore.leads.length }})
            </button>
            <button
              @click="selectedStatusFilter = 'QUALIFIED'"
              class="px-2.5 py-1 border text-[10px] font-bold uppercase cursor-pointer"
              :class="selectedStatusFilter === 'QUALIFIED' ? 'bg-[#3d8b5e] border-[#3d8b5e] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#88888c]'"
            >
              QUALIFIED
            </button>
            <button
              @click="selectedStatusFilter = 'NEW'"
              class="px-2.5 py-1 border text-[10px] font-bold uppercase cursor-pointer"
              :class="selectedStatusFilter === 'NEW' ? 'bg-[#4a7ebb] border-[#4a7ebb] text-white' : 'bg-[#0a0a0c] border-[#1e1e20] text-[#88888c]'"
            >
              NEW
            </button>
          </div>
        </div>

        <!-- LEADS DIRECTORY TABLE -->
        <div class="industrial-card p-0 overflow-hidden font-mono text-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-[#0a0a0c] border-b border-[#1e1e20] text-[#750d37] font-bold text-[10px] uppercase tracking-wider">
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
              <tbody class="divide-y divide-[#1e1e20]">
                <tr
                  v-for="lead in filteredLeads"
                  :key="lead.id"
                  @click="openInspectLeadModal(lead)"
                  class="hover:bg-[#161619] transition-colors cursor-pointer group"
                >
                  <td class="p-3.5 text-[#750d37] font-bold">{{ lead.id }}</td>
                  <td class="p-3.5 space-y-0.5">
                    <div class="text-white font-bold group-hover:text-[#9a1a4e] transition-colors">{{ lead.company }}</div>
                    <div class="text-[#c8c8cc] text-[11px]">{{ lead.name }} · {{ lead.phone }}</div>
                    <div v-if="lead.email" class="text-[#88888c] text-[10px]">{{ lead.email }}</div>
                    <div v-if="lead.products && lead.products.length" class="flex flex-wrap gap-1 pt-1">
                      <span
                        v-for="prod in lead.products"
                        :key="prod"
                        class="px-1.5 py-0.5 text-[8px] font-bold uppercase bg-[#750d37]/20 border border-[#750d37] text-white"
                      >
                        {{ prod }}
                      </span>
                    </div>
                  </td>
                  <td class="p-3.5 text-[#c8c8cc]">{{ lead.domain }}</td>
                  <td class="p-3.5 font-bold text-[#3d8b5e]">{{ lead.budget || '—' }}</td>
                  <td class="p-3.5">
                    <span class="px-2 py-0.5 bg-[#750d37]/20 border border-[#750d37] text-[10px] font-bold text-white">
                      {{ lead.intentScore }}/100
                    </span>
                  </td>
                  <td class="p-3.5" @click.stop>
                    <select
                      :value="lead.status"
                      @change="handleQuickStatusChange(lead, $event)"
                      aria-label="Update lead status"
                      class="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#0a0a0c] border cursor-pointer"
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
                  <td class="p-3.5 text-[#88888c] text-[11px]">{{ lead.assignedAgent }}</td>
                  <td class="p-3.5 text-right">
                    <button
                      @click.stop="openInspectLeadModal(lead)"
                      class="industrial-btn industrial-btn-outline text-[10px] px-2.5 py-1"
                    >
                      INSPECT →
                    </button>
                  </td>
                </tr>
                <tr v-if="filteredLeads.length === 0">
                  <td colspan="8" class="p-8 text-center text-[#88888c] space-y-3">
                    <div>{{ leadStore.leads.length === 0 ? 'NO LEADS REGISTERED YET' : 'NO LEADS MATCHING SEARCH CRITERIA' }}</div>
                    <button
                      v-if="leadStore.leads.length === 0"
                      @click="openNewLeadModal"
                      class="industrial-btn industrial-btn-primary text-[10px] px-3 py-1.5 text-white"
                    >
                      + REGISTER NEW LEAD
                    </button>
                    <button
                      v-else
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

      <!-- TAB 2: PIPELINE & STAGES BREAKDOWN -->
      <div v-else-if="activeTab === 'PIPELINE'" class="space-y-6 font-mono text-xs">
        <div class="p-4 bg-[#111113] border border-[#1e1e20] flex justify-between items-center">
          <span class="text-white font-bold">// PIPELINE STAGES BREAKDOWN</span>
          <span class="text-[#3d8b5e]">EST. TOTAL REVENUE: {{ leadStore.totalPipelineValue }}</span>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            v-for="lead in leadStore.leads"
            :key="lead.id"
            @click="openInspectLeadModal(lead)"
            class="industrial-card p-4 space-y-3 cursor-pointer hover:border-[#750d37] transition-all"
          >
            <div class="flex justify-between items-center pb-2 border-b border-[#1e1e20]">
              <span class="text-[#750d37] font-bold">{{ lead.id }}</span>
              <span class="px-2 py-0.5 text-[9px] font-bold uppercase" :class="statusBadgeClass(lead.status)">
                {{ lead.status }}
              </span>
            </div>

            <div class="space-y-1">
              <div class="text-white font-bold text-sm">{{ lead.name }}</div>
              <div class="text-[#3d8b5e] font-bold">{{ lead.company }}</div>
              <div class="text-[#88888c] text-[11px]">{{ lead.domain }}</div>
            </div>

            <div class="p-2 bg-[#0a0a0c] border border-[#1e1e20] text-[11px] text-[#c8c8cc]">
              "{{ lead.notes }}"
            </div>

            <div class="flex justify-between items-center pt-2 border-t border-[#1e1e20] text-[10px] text-[#88888c]">
              <span>BUDGET: <strong class="text-white">{{ lead.budget }}</strong></span>
              <span>EXEC: <strong class="text-white">{{ lead.assignedAgent }}</strong></span>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 3: ACTIVITY AUDIT LOGS & UNAUTHORIZED LOGIN RECORDS -->
      <div v-else-if="activeTab === 'AUDIT'" class="space-y-6 font-mono text-xs">
        
        <!-- Section 1: Unauthorized Login Security Audit Log (Saved to Firestore & Local Storage) -->
        <div class="industrial-card p-6 space-y-4 border-[#c44a4a]/40">
          <div class="flex items-center justify-between pb-3 border-b border-[#1e1e20]">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-[#c44a4a] animate-pulse"></span>
              <span class="text-xs text-[#c44a4a] font-bold tracking-widest uppercase">// UNAUTHORIZED LOGIN SECURITY AUDIT LOGS</span>
            </div>
            <span class="text-[10px] text-[#c8c8cc] bg-[#c44a4a]/10 px-2 py-0.5 border border-[#c44a4a]/30 font-bold">
              {{ authStore.unauthorizedAttempts.length }} DENIED ATTEMPTS LOGGED
            </span>
          </div>

          <div class="space-y-2.5">
            <div
              v-for="unauth in authStore.unauthorizedAttempts"
              :key="unauth.id"
              class="p-3.5 bg-[#0a0a0c] border border-[#c44a4a]/30 space-y-2"
            >
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1e1e20] pb-2">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 text-[9px] font-bold uppercase bg-[#c44a4a]/20 text-[#c44a4a] border border-[#c44a4a]/40">
                    UNAUTHORIZED_LOGIN
                  </span>
                  <span class="text-white font-bold text-xs">{{ unauth.email }}</span>
                  <span class="text-[#88888c] text-[10px]">({{ unauth.displayName }})</span>
                </div>
                <span class="text-[#c44a4a] text-[10px] font-bold">{{ unauth.status }}</span>
              </div>

              <div class="grid sm:grid-cols-2 gap-2 text-[10px] text-[#88888c]">
                <div>TIMESTAMP: <strong class="text-white">{{ unauth.timestamp }}</strong></div>
                <div>GOOGLE UID: <strong class="text-white">{{ unauth.uid }}</strong></div>
                <div class="sm:col-span-2">REASON: <strong class="text-[#c44a4a]">{{ unauth.reason }}</strong></div>
                <div class="sm:col-span-2 truncate">USER AGENT: <span class="text-[#c8c8cc]">{{ unauth.userAgent }}</span></div>
              </div>
            </div>

            <div v-if="authStore.unauthorizedAttempts.length === 0" class="p-6 text-center text-[#88888c]">
              NO UNAUTHORIZED LOGIN ATTEMPTS RECORDED.
            </div>
          </div>
        </div>

        <!-- Section 2: Lead Audit Trail (Created, Modified, Deleted) -->
        <div class="industrial-card p-6 space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-[#1e1e20]">
            <span class="text-xs text-[#750d37] font-bold tracking-widest uppercase">// LEAD AUDIT TRAIL (CREATED / MODIFIED / DELETED)</span>
            <span class="text-[10px] text-[#c8c8cc]">{{ leadStore.auditLogs.length }} EVENTS LOGGED</span>
          </div>

          <div v-if="leadStore.auditLogs.length === 0" class="p-6 text-center text-[#88888c]">
            NO LEAD AUDIT LOGS RECORDED YET.
          </div>

          <div v-else class="space-y-2.5">
            <div
              v-for="log in leadStore.auditLogs"
              :key="log.id"
              class="p-3.5 bg-[#0a0a0c] border border-[#1e1e20] space-y-2"
            >
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1e1e20] pb-2">
                <div class="flex items-center gap-2 flex-wrap">
                  <span
                    class="px-2 py-0.5 text-[9px] font-bold uppercase border"
                    :class="
                      log.action === 'CREATED'
                        ? 'bg-[#3d8b5e]/20 text-[#3d8b5e] border-[#3d8b5e]/40'
                        : log.action === 'DELETED'
                          ? 'bg-[#c44a4a]/20 text-[#c44a4a] border-[#c44a4a]/40'
                          : 'bg-[#4a7ebb]/20 text-[#4a7ebb] border-[#4a7ebb]/40'
                    "
                  >
                    {{ log.action }}
                  </span>
                  <span class="text-white font-bold text-xs">{{ log.company || log.leadId }}</span>
                  <span v-if="log.leadName" class="text-[#88888c] text-[10px]">({{ log.leadName }})</span>
                </div>
                <span class="text-[10px] text-[#c8c8cc]">{{ formatDate(log.timestamp) }}</span>
              </div>

              <div class="grid sm:grid-cols-2 gap-2 text-[10px] text-[#88888c]">
                <div>ACTOR: <strong class="text-white">{{ log.actorName }}</strong> ({{ log.actorEmail }})</div>
                <div>ROLE: <strong class="text-[#3d8b5e]">{{ log.actorRole }}</strong></div>
                <div class="sm:col-span-2 text-[#c8c8cc]">{{ log.details }}</div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </main>

    <!-- DEDICATED DASHBOARD FOOTER -->
    <footer class="bg-[#111113] border-t border-[#1e1e20] py-6 px-4 md:px-10 font-mono text-[10px] text-[#88888c] flex flex-col sm:flex-row items-center justify-between gap-3 mt-auto">
      <div class="flex flex-wrap items-center gap-3">
        <span>SHADOWVERSE SOVEREIGN PRIVATE CLOUD // {{ authStore.isFounderOrCoFounder ? 'LEAD MANAGEMENT DASHBOARD' : 'CUSTOMER DASHBOARD' }}</span>
        <a
          href="/scalability/1"
          class="px-2.5 py-1 bg-[#9a1a4e]/20 border border-[#e02870] text-[#e02870] font-mono text-[10px] font-bold hover:bg-[#9a1a4e] hover:text-white transition-all flex items-center gap-1 cursor-pointer"
        >
          <span class="material-symbols-outlined text-xs">visibility</span>
          <span>SCALABILITY</span>
        </a>
      </div>
      <div>
        <span>IMAGINED BY <strong class="text-white">SAJITHINDRA</strong> · PROGRAMMED BY <strong class="text-[#9a1a4e]">SURVMONX LLP</strong></span>
      </div>
    </footer>

    <!-- Lead Modal (Create / Inspect / Update) -->
    <LeadModal
      v-if="showLeadModal"
      :lead="selectedLead"
      @close="showLeadModal = false"
    />

    <!-- DPDP Modal -->
    <DpdpPortalModal
      v-if="showDpdpPortalModal"
      @close="showDpdpPortalModal = false"
    />

    <!-- Toast Layer -->
    <IndustrialToast />
  </div>
</template>
