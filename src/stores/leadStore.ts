import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  where,
  limit,
  type Unsubscribe,
} from 'firebase/firestore'
import { db } from '../firebase'
import { trackConversion } from '../utils/analytics'
import { normalizePhone } from '../utils/validators'

export type LeadStatus = 'NEW' | 'QUALIFIED' | 'CONTACTED' | 'PROPOSAL_SENT' | 'DEPLOYED' | 'REJECTED'
export type LeadAuditAction = 'CREATED' | 'MODIFIED' | 'DELETED'
export type ProductName = 'ShadowVerse' | 'ShadowWatch' | 'ShadowHOps' | 'ShadowVision AI'

export const PRODUCT_OPTIONS: ProductName[] = [
  'ShadowVerse',
  'ShadowWatch',
  'ShadowHOps',
  'ShadowVision AI',
]

export const PRODUCT_REQUIREMENTS: Record<ProductName, string> = {
  ShadowVerse: 'Core Platform (Standalone)',
  ShadowWatch: 'Requires ShadowVerse',
  ShadowHOps: 'Requires ShadowVerse',
  'ShadowVision AI': 'Requires ShadowVerse & ShadowWatch',
}

export function getMissingProductDependencies(selected: ProductName[]): string[] {
  const errors: string[] = []
  if (selected.includes('ShadowWatch') && !selected.includes('ShadowVerse')) {
    errors.push('ShadowWatch will not work without ShadowVerse.')
  }
  if (selected.includes('ShadowHOps') && !selected.includes('ShadowVerse')) {
    errors.push('ShadowHOps will not work without ShadowVerse.')
  }
  if (
    selected.includes('ShadowVision AI') &&
    (!selected.includes('ShadowVerse') || !selected.includes('ShadowWatch'))
  ) {
    errors.push('ShadowVision AI requires both ShadowVerse and ShadowWatch.')
  }
  return errors
}

export function areProductsCompatible(selected: ProductName[]): boolean {
  return getMissingProductDependencies(selected).length === 0
}

export interface CustomerRecord {
  id: string
  uid: string
  name: string
  companyName: string
  phone: string
  phoneNormalized: string
  email: string
  createdAt: string
  createdBy: string
}

export interface LeadAuditActor {
  email?: string
  name?: string
  role?: string
}

export interface LeadAuditLog {
  id: string
  leadId: string
  company: string
  leadName: string
  action: LeadAuditAction
  actorEmail: string
  actorName: string
  actorRole: string
  timestamp: string
  details: string
}

export interface Lead {
  id: string
  name: string
  company: string
  email: string
  phone: string
  phoneNormalized?: string
  products?: ProductName[]
  customerId?: string
  domain: string
  source: string
  budget: string
  status: LeadStatus
  intentScore: number
  dateAdded: string
  createdAt?: string
  createdBy?: string
  createdByRole?: string
  updatedAt?: string
  updatedBy?: string
  notes: string
  assignedAgent: string
}

export const useLeadStore = defineStore('lead', () => {
  const leads = ref<Lead[]>([])
  const auditLogs = ref<LeadAuditLog[]>([])
  const isLoading = ref(false)
  let unsubscribeLeads: Unsubscribe | null = null
  let unsubscribeAuditLogs: Unsubscribe | null = null

  const totalLeads = computed(() => leads.value.length)
  const qualifiedLeads = computed(
    () =>
      leads.value.filter(
        (l) => l.status === 'QUALIFIED' || l.status === 'PROPOSAL_SENT' || l.status === 'DEPLOYED'
      ).length
  )

  const totalPipelineValue = computed(() => {
    let total = 0
    for (const lead of leads.value) {
      const numeric = Number(String(lead.budget || '').replace(/[^0-9.]/g, ''))
      if (!Number.isNaN(numeric)) total += numeric
    }
    if (total === 0) return '₹0'
    if (total >= 10000000) return `₹${(total / 10000000).toFixed(2)} CR`
    if (total >= 100000) return `₹${(total / 100000).toFixed(2)} L`
    return `₹${total.toLocaleString('en-IN')}`
  })

  function subscribeToLeads() {
    if (!unsubscribeLeads) {
      isLoading.value = true
      try {
        const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'), limit(100))
        unsubscribeLeads = onSnapshot(
          q,
          (snapshot) => {
            leads.value = snapshot.docs.map((d) => ({
              ...(d.data() as Omit<Lead, 'id'>),
              id: d.id,
            }))
            isLoading.value = false
          },
          (err) => {
            console.warn('Firestore leads subscription warning:', err)
            isLoading.value = false
          }
        )
      } catch (err) {
        console.warn('Failed to subscribe to leads:', err)
        isLoading.value = false
      }
    }

    if (!unsubscribeAuditLogs) {
      try {
        const auditQ = query(
          collection(db, 'lead_audit_logs'),
          orderBy('timestamp', 'desc'),
          limit(100)
        )
        unsubscribeAuditLogs = onSnapshot(
          auditQ,
          (snapshot) => {
            auditLogs.value = snapshot.docs.map((d) => ({
              ...(d.data() as Omit<LeadAuditLog, 'id'>),
              id: d.id,
            }))
          },
          (err) => {
            console.warn('Firestore lead audit subscription warning:', err)
          }
        )
      } catch (err) {
        console.warn('Failed to subscribe to lead audit logs:', err)
      }
    }
  }

  function subscribeToCustomerLeads(phone: string) {
    stopLeadsSubscription()
    const normalized = normalizePhone(phone)
    if (!normalized) return
    isLoading.value = true
    try {
      const q = query(
        collection(db, 'leads'),
        where('phoneNormalized', '==', normalized),
        limit(50)
      )
      unsubscribeLeads = onSnapshot(
        q,
        (snapshot) => {
          leads.value = snapshot.docs
            .map((d) => ({
              ...(d.data() as Omit<Lead, 'id'>),
              id: d.id,
            }))
            .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
          isLoading.value = false
        },
        (err) => {
          console.warn('Firestore customer leads subscription warning:', err)
          isLoading.value = false
        }
      )
    } catch (err) {
      console.warn('Failed to subscribe to customer leads:', err)
      isLoading.value = false
    }
  }

  function stopLeadsSubscription() {
    if (unsubscribeLeads) {
      unsubscribeLeads()
      unsubscribeLeads = null
    }
    if (unsubscribeAuditLogs) {
      unsubscribeAuditLogs()
      unsubscribeAuditLogs = null
    }
    leads.value = []
    auditLogs.value = []
  }

  async function recordAuditLog(entry: Omit<LeadAuditLog, 'id'>) {
    let logId = 'audit-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7)
    try {
      const ref = await addDoc(collection(db, 'lead_audit_logs'), entry)
      if (ref?.id) logId = ref.id
    } catch (err) {
      console.warn('Firestore recordAuditLog handled:', err)
    }

    if (!auditLogs.value.some((a) => a.id === logId)) {
      auditLogs.value.unshift({ id: logId, ...entry })
    }
  }

  async function upsertCustomerFromLead(
    data: { name: string; companyName: string; phone: string; phoneNormalized: string; email: string },
    actorEmail: string
  ): Promise<string> {
    if (!data.phoneNormalized) return ''
    const custId = `cust_${data.phoneNormalized}`
    try {
      const custRef = doc(db, 'customers', custId)
      const existingSnap = await getDoc(custRef)
      if (existingSnap && existingSnap.exists()) {
        const existingData = existingSnap.data() as Record<string, any>
        await updateDoc(custRef, {
          companyName: data.companyName || existingData.companyName || '',
          name: data.name || existingData.name || '',
          email: data.email || existingData.email || '',
        })
        return custId
      }

      await setDoc(custRef, {
        uid: '',
        name: data.name,
        companyName: data.companyName,
        phone: data.phone,
        phoneNormalized: data.phoneNormalized,
        email: data.email,
        createdAt: new Date().toISOString(),
        createdBy: actorEmail,
      })
      return custId
    } catch (err) {
      console.warn('Firestore upsertCustomerFromLead handled:', err)
      return ''
    }
  }

  let isAddingLead = false
  async function addLead(newLead: Omit<Lead, 'id' | 'dateAdded'>, actor?: LeadAuditActor) {
    if (isAddingLead) return
    isAddingLead = true
    try {
      const now = new Date()
      const nowIso = now.toISOString()
      const today = nowIso.split('T')[0] || ''
      const actorEmail = actor?.email || newLead.createdBy || 'unknown'
      const actorName = actor?.name || actorEmail
      const actorRole = actor?.role || newLead.createdByRole || 'FOUNDER'
      const phoneNormalized = normalizePhone(newLead.phone)
      const products = newLead.products && newLead.products.length > 0 ? newLead.products : []

      if (phoneNormalized) {
        const localDup = leads.value.find(
          (l) => (l.phoneNormalized || normalizePhone(l.phone)) === phoneNormalized
        )
        if (localDup) {
          throw new Error('DUPLICATE_LEAD: A lead with this phone number already exists.')
        }
        try {
          const dupSnap = await getDocs(
            query(collection(db, 'leads'), where('phoneNormalized', '==', phoneNormalized), limit(1))
          )
          if (!dupSnap.empty) {
            throw new Error('DUPLICATE_LEAD: A lead with this phone number already exists.')
          }
        } catch (err: any) {
          if (err?.message?.startsWith('DUPLICATE_LEAD')) throw err
        }
      }

      const customerId = await upsertCustomerFromLead(
        {
          name: newLead.name.trim(),
          companyName: newLead.company.trim(),
          phone: newLead.phone.trim(),
          phoneNormalized,
          email: (newLead.email || '').trim(),
        },
        actorEmail
      )

      const payload: Omit<Lead, 'id'> = {
        dateAdded: today,
        createdAt: nowIso,
        name: newLead.name.trim(),
        company: newLead.company.trim(),
        email: (newLead.email || '').trim(),
        phone: newLead.phone.trim(),
        phoneNormalized,
        products,
        ...(customerId ? { customerId } : {}),
        domain: newLead.domain.trim(),
        source: newLead.source,
        budget: newLead.budget.trim(),
        status: newLead.status,
        intentScore: newLead.intentScore,
        notes: newLead.notes.trim(),
        assignedAgent: newLead.assignedAgent.trim(),
        createdBy: actorEmail,
        createdByRole: actorRole,
      }

      let docId = 'LEAD-' + Math.floor(100 + Math.random() * 900)
      try {
        const ref = await addDoc(collection(db, 'leads'), payload)
        if (ref?.id) docId = ref.id
      } catch (err) {
        console.warn('Firestore addLead handled:', err)
      }

      if (!leads.value.some((l) => l.id === docId)) {
        leads.value.unshift({ id: docId, ...payload })
      }

      await recordAuditLog({
        leadId: docId,
        company: payload.company,
        leadName: payload.name,
        action: 'CREATED',
        actorEmail,
        actorName,
        actorRole,
        timestamp: nowIso,
        details: `Created lead (${payload.status}) for ${payload.company} (${payload.phone})`,
      })

      trackConversion('lead_submission', {
        lead_id: docId,
        domain: payload.domain,
        source: payload.source,
      })
    } finally {
      isAddingLead = false
    }
  }

  async function updateLeadStatus(leadId: string, newStatus: LeadStatus, actor?: LeadAuditActor) {
    const lead = leads.value.find((l) => l.id === leadId)
    if (lead && lead.status === newStatus) return
    const previousStatus = lead?.status || 'UNKNOWN'
    const nowIso = new Date().toISOString()
    const actorEmail = actor?.email || 'unknown'
    const actorName = actor?.name || actorEmail
    const actorRole = actor?.role || 'FOUNDER'

    if (lead) {
      lead.status = newStatus
      lead.updatedAt = nowIso
      lead.updatedBy = actorEmail
    }

    try {
      await updateDoc(doc(db, 'leads', leadId), {
        status: newStatus,
        updatedAt: nowIso,
        updatedBy: actorEmail,
      })
    } catch (err) {
      console.warn('Firestore updateLeadStatus handled:', err)
    }

    await recordAuditLog({
      leadId,
      company: lead?.company || '',
      leadName: lead?.name || '',
      action: 'MODIFIED',
      actorEmail,
      actorName,
      actorRole,
      timestamp: nowIso,
      details: `Status changed: ${previousStatus} → ${newStatus}`,
    })
  }

  async function updateLead(
    leadId: string,
    updates: Partial<Omit<Lead, 'id'>>,
    actor?: LeadAuditActor
  ) {
    const lead = leads.value.find((l) => l.id === leadId)
    const nowIso = new Date().toISOString()
    const actorEmail = actor?.email || 'unknown'
    const actorName = actor?.name || actorEmail
    const actorRole = actor?.role || 'FOUNDER'

    const changedFields: string[] = []
    if (lead) {
      for (const [k, v] of Object.entries(updates)) {
        const prev = (lead as any)[k]
        const isEqual = Array.isArray(prev) && Array.isArray(v)
          ? prev.length === v.length && prev.every((item, i) => item === v[i])
          : prev === v
        if (!isEqual) {
          changedFields.push(k === 'status' ? `status (${lead.status} → ${v})` : k)
        }
      }
      if (changedFields.length === 0) return
    }

    const nextUpdates: Partial<Omit<Lead, 'id'>> = {
      ...updates,
      updatedAt: nowIso,
      updatedBy: actorEmail,
    }
    if (typeof updates.phone === 'string') {
      nextUpdates.phoneNormalized = normalizePhone(updates.phone)
    }

    if (lead) Object.assign(lead, nextUpdates)

    try {
      await updateDoc(doc(db, 'leads', leadId), nextUpdates)
    } catch (err) {
      console.warn('Firestore updateLead handled:', err)
    }

    await recordAuditLog({
      leadId,
      company: updates.company || lead?.company || '',
      leadName: updates.name || lead?.name || '',
      action: 'MODIFIED',
      actorEmail,
      actorName,
      actorRole,
      timestamp: nowIso,
      details: changedFields.length > 0 ? `Modified: ${changedFields.join(', ')}` : 'Lead record updated',
    })
  }

  async function deleteLead(leadId: string, actor?: LeadAuditActor) {
    const lead = leads.value.find((l) => l.id === leadId)
    const nowIso = new Date().toISOString()
    const actorEmail = actor?.email || 'unknown'
    const actorName = actor?.name || actorEmail
    const actorRole = actor?.role || 'FOUNDER'

    leads.value = leads.value.filter((l) => l.id !== leadId)

    try {
      await deleteDoc(doc(db, 'leads', leadId))
    } catch (err) {
      console.warn('Firestore deleteLead handled:', err)
    }

    await recordAuditLog({
      leadId,
      company: lead?.company || '',
      leadName: lead?.name || '',
      action: 'DELETED',
      actorEmail,
      actorName,
      actorRole,
      timestamp: nowIso,
      details: `Deleted lead for ${lead?.company || leadId} (${lead?.name || 'unknown'})`,
    })
  }

  return {
    leads,
    auditLogs,
    isLoading,
    totalLeads,
    qualifiedLeads,
    totalPipelineValue,
    subscribeToLeads,
    subscribeToCustomerLeads,
    stopLeadsSubscription,
    addLead,
    updateLeadStatus,
    updateLead,
    deleteLead,
  }
})
