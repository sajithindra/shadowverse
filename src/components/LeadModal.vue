<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import {
  useLeadStore,
  type Lead,
  type ProductName,
  PRODUCT_OPTIONS,
  PRODUCT_REQUIREMENTS,
  getMissingProductDependencies,
} from '../stores/leadStore'
import { useAuthStore } from '../stores/authStore'
import { useToast } from '../composables/useToast'
import { isValidEmail, isValidPhone, isValidName, formatPhone } from '../utils/validators'
import HistoryTimeline from './HistoryTimeline.vue'

const props = defineProps<{
  lead?: Lead | null
}>()

const emit = defineEmits(['close'])
const leadStore = useLeadStore()
const authStore = useAuthStore()
const { showToast } = useToast()

type LeadStep = 'customer' | 'product' | 'history'
const modalStep = ref<LeadStep>('customer')
const leadHistory = computed(() =>
  props.lead ? leadStore.auditLogs.filter((l) => l.leadId === props.lead!.id) : []
)

const name = ref(props.lead?.name || '')
const company = ref(props.lead?.company || '')
const email = ref(props.lead?.email || '')
const phone = ref(props.lead?.phone ? formatPhone(props.lead.phone) : '')
const selectedProducts = ref<ProductName[]>(
  props.lead?.products && props.lead.products.length > 0 ? [...props.lead.products] : ['ShadowVerse']
)
const domain = ref(props.lead?.domain || 'Enterprise Defense & Security')
const budget = ref(props.lead?.budget || '')
const status = ref<Lead['status']>(props.lead?.status || 'NEW')
const intentScore = ref(props.lead?.intentScore || 85)
const notes = ref(props.lead?.notes || '')
const assignedAgent = ref(props.lead?.assignedAgent || authStore.userProfile?.fullName || 'FOUNDER')

const formErrors = ref<Record<string, string>>({})
const isSaving = ref(false)
const confirmDelete = ref(false)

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

function clearError(field: string) {
  if (formErrors.value[field]) {
    delete formErrors.value[field]
  }
}

function validateCustomerStep(): boolean {
  delete formErrors.value.company
  delete formErrors.value.name
  delete formErrors.value.phone
  delete formErrors.value.email

  if (!company.value.trim()) formErrors.value.company = 'Company name is required.'
  if (!isValidName(name.value)) formErrors.value.name = 'Person of contact is required (min 2 chars).'
  if (!phone.value.trim() || !isValidPhone(phone.value)) {
    formErrors.value.phone = 'Valid phone number is required.'
  }
  if (email.value.trim() && !isValidEmail(email.value)) {
    formErrors.value.email = 'Enter a valid email address (e.g. name@domain.com).'
  }

  return !formErrors.value.company && !formErrors.value.name && !formErrors.value.phone && !formErrors.value.email
}

function goToProductStep() {
  if (!validateCustomerStep()) {
    showToast({ title: 'VALIDATION ERROR', message: 'Complete customer details before continuing.', type: 'WARNING' })
    return
  }
  modalStep.value = 'product'
}

function toggleProduct(product: ProductName) {
  clearError('products')
  const idx = selectedProducts.value.indexOf(product)
  if (idx >= 0) {
    selectedProducts.value.splice(idx, 1)
  } else {
    selectedProducts.value.push(product)
    // Auto-include required base products when selecting dependent products
    if (
      (product === 'ShadowWatch' || product === 'ShadowHOps') &&
      !selectedProducts.value.includes('ShadowVerse')
    ) {
      selectedProducts.value.push('ShadowVerse')
    } else if (product === 'ShadowVision AI') {
      if (!selectedProducts.value.includes('ShadowVerse')) {
        selectedProducts.value.push('ShadowVerse')
      }
      if (!selectedProducts.value.includes('ShadowWatch')) {
        selectedProducts.value.push('ShadowWatch')
      }
    }
  }
}

async function handleSave() {
  formErrors.value = {}
  const customerOk = validateCustomerStep()
  if (!customerOk) {
    modalStep.value = 'customer'
    showToast({ title: 'VALIDATION ERROR', message: 'Please correct highlighted customer errors.', type: 'WARNING' })
    return
  }

  if (selectedProducts.value.length === 0) {
    formErrors.value.products = 'Select at least one product.'
  } else {
    const depErrors = getMissingProductDependencies(selectedProducts.value)
    if (depErrors.length > 0) {
      formErrors.value.products = depErrors.join(' ')
    }
  }

  if (!domain.value.trim()) {
    formErrors.value.domain = 'Industry domain specification is required.'
  }

  if (Object.keys(formErrors.value).length > 0) {
    showToast({ title: 'VALIDATION ERROR', message: 'Please correct highlighted product/form errors.', type: 'WARNING' })
    return
  }

  const actor = {
    email: authStore.userProfile?.email || authStore.operatorId,
    name: authStore.userProfile?.fullName || authStore.operatorId,
    role: authStore.userType,
  }

  isSaving.value = true
  try {
    if (props.lead) {
      await leadStore.updateLead(
        props.lead.id,
        {
          name: name.value.trim(),
          company: company.value.trim(),
          email: email.value.trim(),
          phone: formatPhone(phone.value),
          products: [...selectedProducts.value],
          domain: domain.value.trim(),
          budget: budget.value.trim(),
          status: status.value,
          notes: notes.value.trim(),
          assignedAgent: assignedAgent.value.trim(),
        },
        actor
      )
      showToast({ title: 'LEAD UPDATED', message: `Updated ${props.lead.id} (${status.value}) successfully.`, type: 'SUCCESS' })
    } else {
      await leadStore.addLead(
        {
          name: name.value.trim(),
          company: company.value.trim(),
          email: email.value.trim(),
          phone: formatPhone(phone.value),
          products: [...selectedProducts.value],
          domain: domain.value.trim(),
          source: 'Founder / Co-Founder Console',
          budget: budget.value.trim(),
          status: status.value,
          intentScore: intentScore.value,
          notes: notes.value.trim(),
          assignedAgent: assignedAgent.value.trim(),
          createdBy: actor.email,
          createdByRole: actor.role,
        },
        actor
      )
      showToast({ title: 'LEAD CREATED', message: `New lead & customer registered for ${company.value.trim()}.`, type: 'SUCCESS' })
    }
    emit('close')
  } catch (err: any) {
    if (err?.message?.includes('DUPLICATE_LEAD')) {
      formErrors.value.phone = 'A lead with this phone number already exists.'
      modalStep.value = 'customer'
      showToast({ title: 'DUPLICATE LEAD', message: 'A lead with this phone number already exists.', type: 'WARNING' })
    } else {
      showToast({ title: 'SAVE FAILED', message: err?.message || 'Unable to save lead.', type: 'ALERT' })
    }
  } finally {
    isSaving.value = false
  }
}

async function handleDelete() {
  if (!props.lead) return
  if (!confirmDelete.value) {
    confirmDelete.value = true
    return
  }
  isSaving.value = true
  try {
    await leadStore.deleteLead(props.lead.id, {
      email: authStore.userProfile?.email || authStore.operatorId,
      name: authStore.userProfile?.fullName || authStore.operatorId,
      role: authStore.userType,
    })
    showToast({ title: 'LEAD DELETED', message: `Removed ${props.lead.company} (${props.lead.id}).`, type: 'INFO' })
    emit('close')
  } catch (err: any) {
    if (err?.message?.includes('DUPLICATE_LEAD')) {
      formErrors.value.phone = 'A lead with this phone number already exists.'
      modalStep.value = 'customer'
      showToast({ title: 'DUPLICATE LEAD', message: 'A lead with this phone number already exists.', type: 'WARNING' })
    } else {
      showToast({ title: 'SAVE FAILED', message: err?.message || 'Unable to save lead.', type: 'ALERT' })
    }
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2.5 sm:p-4 select-none animate-fade-in overflow-y-auto"
    @click.self="emit('close')"
    role="dialog"
    aria-modal="true"
    aria-labelledby="lead-modal-title"
  >
    <div class="industrial-card max-w-xl w-full border-[#F5F7FF]/60 space-y-4 my-auto max-h-[92vh] sm:max-h-[88vh] flex flex-col p-3.5 sm:p-6 overflow-hidden font-mono text-xs sm:text-sm relative shadow-[0_20px_50px_rgba(0,0,0,0.9)] bg-[#101012]">
      <!-- 2px Brand Top Accent Line -->
      <div class="absolute top-0 left-0 right-0 h-[2px] bg-[#F5F7FF]"></div>

      <!-- Modal Header -->
      <div class="flex items-center justify-between pb-3 border-b border-[#26262C] shrink-0 pt-1">
        <div>
          <span class="text-[10px] sm:text-xs text-[#F5F7FF] font-bold tracking-widest uppercase">// LEAD MANAGEMENT CONSOLE</span>
          <h3 id="lead-modal-title" class="text-base sm:text-xl font-black uppercase text-white">
            {{ props.lead ? `INSPECT & UPDATE: ${props.lead.id}` : 'REGISTER NEW LEAD' }}
          </h3>
        </div>
        <button @click="emit('close')" class="industrial-btn industrial-btn-outline text-[10px] sm:text-xs py-1.5 px-3 shrink-0" aria-label="Close modal">
          CLOSE [ESC]
        </button>
      </div>

      <!-- Two-Step Indicator -->
      <div class="flex items-center justify-between gap-2 px-3 py-2 bg-[#0A0A0C] border border-[#26262C] text-[10px] uppercase font-bold shrink-0">
        <button
          type="button"
          @click="modalStep = 'customer'"
          class="flex items-center gap-2 cursor-pointer"
          :class="modalStep === 'customer' ? 'text-white' : 'text-[#F5F7FF]'"
        >
          <span
            class="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black"
            :class="modalStep === 'customer' ? 'bg-[#F5F7FF] text-[#101012]' : 'bg-[#F5F7FF] text-[#101012]'"
          >1</span>
          <span>1. CUSTOMER DETAILS</span>
        </button>
        <span class="text-[#F5F7FF]">//</span>
        <button
          type="button"
          @click="goToProductStep"
          class="flex items-center gap-2 cursor-pointer"
          :class="modalStep === 'product' ? 'text-white' : 'text-[#F5F7FF]'"
        >
          <span
            class="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black"
            :class="modalStep === 'product' ? 'bg-[#F5F7FF] text-[#101012]' : 'bg-[#26262C] text-[#F5F7FF]'"
          >2</span>
          <span>2. PRODUCT & PIPELINE</span>
        </button>
        <template v-if="props.lead">
          <span class="text-[#F5F7FF]">//</span>
          <button
            type="button"
            @click="modalStep = 'history'"
            class="flex items-center gap-2 cursor-pointer"
            :class="modalStep === 'history' ? 'text-white' : 'text-[#F5F7FF]'"
          >
            <span
              class="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black"
              :class="modalStep === 'history' ? 'bg-[#F5F7FF] text-[#101012]' : 'bg-[#26262C] text-[#F5F7FF]'"
            >3</span>
            <span>3. HISTORY ({{ leadHistory.length }})</span>
          </button>
        </template>
      </div>

      <!-- STEP 1: CUSTOMER DETAILS -->
      <div v-if="modalStep === 'customer'" class="space-y-4 overflow-y-auto pr-1 flex-1">
        <div class="p-3 bg-[#0A0A0C] border border-[#26262C] text-[10px] text-[#F5F7FF]">
          Customer details entered here also register/sync the customer record in Firestore for automatic org mapping on login.
        </div>

        <div class="grid sm:grid-cols-2 gap-3">
          <div>
            <label for="lead-company-input" class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">COMPANY NAME *</label>
            <input
              id="lead-company-input"
              v-model="company"
              @input="clearError('company')"
              type="text"
              placeholder="e.g. Reliance Defense"
              class="industrial-input"
              :aria-invalid="!!formErrors.company"
              aria-describedby="company-err"
            />
            <span id="company-err" v-if="formErrors.company" class="text-[#F5F7FF] text-[10px] block mt-1">{{ formErrors.company }}</span>
          </div>

          <div>
            <label for="lead-name-input" class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">PERSON OF CONTACT *</label>
            <input
              id="lead-name-input"
              v-model="name"
              @input="clearError('name')"
              type="text"
              placeholder="e.g. Vikramaditya Sharma"
              class="industrial-input"
              :aria-invalid="!!formErrors.name"
              aria-describedby="name-err"
            />
            <span id="name-err" v-if="formErrors.name" class="text-[#F5F7FF] text-[10px] block mt-1">{{ formErrors.name }}</span>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 gap-3">
          <div>
            <label for="lead-phone-input" class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">PHONE NUMBER *</label>
            <input
              id="lead-phone-input"
              v-model="phone"
              @input="clearError('phone')"
              type="text"
              placeholder="+91 98765 43210"
              class="industrial-input"
              :aria-invalid="!!formErrors.phone"
              aria-describedby="phone-err"
            />
            <span id="phone-err" v-if="formErrors.phone" class="text-[#F5F7FF] text-[10px] block mt-1">{{ formErrors.phone }}</span>
          </div>

          <div>
            <label for="lead-email-input" class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">EMAIL ID (OPTIONAL)</label>
            <input
              id="lead-email-input"
              v-model="email"
              @input="clearError('email')"
              type="email"
              placeholder="contact@company.com"
              class="industrial-input"
              :aria-invalid="!!formErrors.email"
              aria-describedby="email-err"
            />
            <span id="email-err" v-if="formErrors.email" class="text-[#F5F7FF] text-[10px] block mt-1">{{ formErrors.email }}</span>
          </div>
        </div>
      </div>

      <!-- STEP 2: PRODUCT & PIPELINE -->
      <div v-else-if="modalStep === 'product'" class="space-y-4 overflow-y-auto pr-1 flex-1">
        <div>
          <label class="text-[#F5F7FF] block mb-2 uppercase text-[10px]">INTERESTED PRODUCTS *</label>
          <div class="grid sm:grid-cols-2 gap-2.5">
            <button
              v-for="prod in PRODUCT_OPTIONS"
              :key="prod"
              type="button"
              @click="toggleProduct(prod)"
              class="p-3 border text-left transition-all cursor-pointer space-y-1"
              :class="
                selectedProducts.includes(prod)
                  ? 'bg-[#F5F7FF]/20 border-[#F5F7FF] text-white'
                  : 'bg-[#0A0A0C] border-[#26262C] text-[#F5F7FF] hover:border-[#A1A1AA]'
              "
            >
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs uppercase">{{ prod }}</span>
                <span
                  class="text-[9px] font-black px-1.5 py-0.5"
                  :class="selectedProducts.includes(prod) ? 'bg-[#F5F7FF] text-[#101012]' : 'bg-[#26262C] text-[#F5F7FF]'"
                >
                  {{ selectedProducts.includes(prod) ? 'SELECTED' : 'SELECT' }}
                </span>
              </div>
              <div class="text-[10px] text-[#F5F7FF]">{{ PRODUCT_REQUIREMENTS[prod] }}</div>
            </button>
          </div>
          <span id="products-err" v-if="formErrors.products" class="text-[#F5F7FF] text-[10px] block mt-1.5">{{ formErrors.products }}</span>
        </div>

        <div class="grid sm:grid-cols-2 gap-3">
          <div>
            <label for="lead-domain-input" class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">INDUSTRY / DOMAIN *</label>
            <input
              id="lead-domain-input"
              v-model="domain"
              @input="clearError('domain')"
              type="text"
              placeholder="e.g. Defense / Banking / Healthcare"
              class="industrial-input"
              :aria-invalid="!!formErrors.domain"
              aria-describedby="domain-err"
            />
            <span id="domain-err" v-if="formErrors.domain" class="text-[#F5F7FF] text-[10px] block mt-1">{{ formErrors.domain }}</span>
          </div>

          <div>
            <label for="lead-budget-input" class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">ESTIMATED BUDGET</label>
            <input
              id="lead-budget-input"
              v-model="budget"
              type="text"
              placeholder="e.g. ₹50,00,000"
              class="industrial-input"
            />
          </div>
        </div>

        <div class="grid sm:grid-cols-2 gap-3">
          <div>
            <label for="lead-status-select" class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">PIPELINE STAGE / STATUS</label>
            <select
              id="lead-status-select"
              v-model="status"
              class="industrial-input cursor-pointer"
            >
              <option value="NEW">NEW LEAD</option>
              <option value="QUALIFIED">QUALIFIED (MQL/SQL)</option>
              <option value="CONTACTED">CONTACTED</option>
              <option value="PROPOSAL_SENT">PROPOSAL SENT</option>
              <option value="DEPLOYED">DEPLOYED (WON)</option>
              <option value="REJECTED">REJECTED (LOST)</option>
            </select>
          </div>

          <div>
            <label for="lead-exec-input" class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">ASSIGNED EXECUTIVE</label>
            <input
              id="lead-exec-input"
              v-model="assignedAgent"
              type="text"
              class="industrial-input"
            />
          </div>
        </div>

        <div>
          <label for="lead-notes-input" class="text-[#F5F7FF] block mb-1 uppercase text-[10px]">LEAD NOTES & REQUIREMENTS</label>
          <textarea
            id="lead-notes-input"
            v-model="notes"
            rows="3"
            placeholder="Enter lead requirements, campus stream counts, or deployment notes..."
            class="industrial-input"
          ></textarea>
        </div>
      </div>

      <!-- STEP 3: LEAD HISTORY -->
      <div v-else class="overflow-y-auto pr-1 flex-1">
        <HistoryTimeline :entries="leadHistory" empty-message="NO HISTORY RECORDED FOR THIS LEAD YET." />
      </div>

      <!-- Footer Buttons -->
      <div class="pt-3 border-t border-[#26262C] flex flex-wrap gap-3">
        <button
          v-if="modalStep === 'customer'"
          type="button"
          @click="goToProductStep"
          class="industrial-btn industrial-btn-primary flex-1 py-3 text-xs font-bold transition-all cursor-pointer"
        >
          NEXT: PRODUCT SELECTION →
        </button>
        <template v-else-if="modalStep === 'product'">
          <button
            type="button"
            @click="modalStep = 'customer'"
            :disabled="isSaving"
            class="industrial-btn industrial-btn-outline px-4 py-3 text-xs cursor-pointer"
          >
            ← BACK
          </button>
          <button
            type="button"
            @click="handleSave"
            :disabled="isSaving"
            class="industrial-btn industrial-btn-primary flex-1 py-3 text-xs font-bold transition-all cursor-pointer"
            :class="isSaving ? 'opacity-50 cursor-not-allowed' : ''"
          >
            {{ isSaving ? 'SAVING...' : (props.lead ? 'SAVE LEAD UPDATES' : 'CREATE LEAD RECORD') }}
          </button>
        </template>
        <button
          v-else
          type="button"
          @click="modalStep = 'customer'"
          class="industrial-btn industrial-btn-outline flex-1 py-3 text-xs cursor-pointer"
        >
          ← BACK TO DETAILS
        </button>
        <button
          v-if="props.lead"
          type="button"
          @click="handleDelete"
          :disabled="isSaving"
          class="px-4 py-3 text-xs font-bold uppercase border border-[#F5F7FF] text-white transition-all cursor-pointer"
          :class="confirmDelete ? 'bg-[#F5F7FF]' : 'bg-[#F5F7FF]/20 hover:bg-[#F5F7FF]'"
        >
          {{ confirmDelete ? 'CONFIRM DELETE' : 'DELETE' }}
        </button>
        <button
          type="button"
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
