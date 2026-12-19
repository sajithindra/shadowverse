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
import { normalizePhone, formatPhone } from '../utils/validators'
import type { CalendarAttendeeStatus } from '../utils/googleCalendar'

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

export interface OrgMember {
  uid: string
  fullName: string
  email: string
  userType: 'FOUNDER' | 'CO_FOUNDER'
}

export interface OrgUserRecord {
  uid: string
  email: string
  fullName: string
  phone: string
  phoneNormalized?: string
  customerId?: string
  companyName?: string
  userType: 'FOUNDER' | 'CO_FOUNDER' | 'FOUNDERS_OFFICE' | 'CUSTOMER'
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

export interface LeadVisit {
  id: string
  scheduledAt: string
  purpose: string
  location?: string
  mapsUrl?: string
  calendarEventId?: string
  calendarHtmlLink?: string
  attendees?: CalendarAttendeeStatus[]
  createdBy: string
  createdAt: string
}

export interface LeadDocument {
  id: string
  title: string
  fileName: string
  fileType: string
  dataUrl: string
  sentBy: string
  sentAt: string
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
  inPipeline?: boolean
  visits?: LeadVisit[]
  documents?: LeadDocument[]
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
  const customers = ref<CustomerRecord[]>([])
  const orgMembers = ref<OrgMember[]>([])
  const allUsers = ref<OrgUserRecord[]>([])
  const auditLogs = ref<LeadAuditLog[]>([])
  const isLoading = ref(false)
  let unsubscribeLeads: Unsubscribe | null = null
  let unsubscribeCustomers: Unsubscribe | null = null
  let unsubscribeOrgMembers: Unsubscribe | null = null
  let unsubscribeAllUsers: Unsubscribe | null = null
  let unsubscribeAuditLogs: Unsubscribe | null = null

  const totalLeads = computed(() => leads.value.length)
  const pipelineLeads = computed(() =>
    leads.value.filter(
      (l) => l.inPipeline || (l.status !== 'NEW' && l.status !== 'REJECTED')
    )
  )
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

  function subscribeToLeads(scopedToEmail?: string) {
    const scopeEmail = scopedToEmail?.trim() || ''
    if (!unsubscribeLeads) {
      isLoading.value = true
      try {
        const q = scopeEmail
          ? query(collection(db, 'leads'), where('createdBy', '==', scopeEmail), limit(100))
          : query(collection(db, 'leads'), orderBy('createdAt', 'desc'), limit(100))
        unsubscribeLeads = onSnapshot(
          q,
          (snapshot) => {
            const list = snapshot.docs.map((d) => {
              const data = d.data() as Omit<Lead, 'id'>
              return {
                ...data,
                id: d.id,
                phone: formatPhone(String(data.phone || '')),
              }
            })
            if (scopeEmail) {
              list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
            }
            leads.value = list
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
        const auditQ = scopeEmail
          ? query(collection(db, 'lead_audit_logs'), where('actorEmail', '==', scopeEmail), limit(100))
          : query(
              collection(db, 'lead_audit_logs'),
              orderBy('timestamp', 'desc'),
              limit(100)
            )
        unsubscribeAuditLogs = onSnapshot(
          auditQ,
          (snapshot) => {
            const list = snapshot.docs.map((d) => ({
              ...(d.data() as Omit<LeadAuditLog, 'id'>),
              id: d.id,
            }))
            if (scopeEmail) {
              list.sort((a, b) => (b.timestamp || '').localeCompare(a.timestamp || ''))
            }
            auditLogs.value = list
          },
          (err) => {
            console.warn('Firestore lead audit subscription warning:', err)
          }
        )
      } catch (err) {
        console.warn('Failed to subscribe to lead audit logs:', err)
      }
    }

    if (!unsubscribeCustomers) {
      try {
        const custQ = scopeEmail
          ? query(collection(db, 'customers'), where('createdBy', '==', scopeEmail), limit(100))
          : query(
              collection(db, 'customers'),
              orderBy('createdAt', 'desc'),
              limit(100)
            )
        unsubscribeCustomers = onSnapshot(
          custQ,
          (snapshot) => {
            const list = snapshot.docs.map((d) => {
              const data = d.data() as Omit<CustomerRecord, 'id'>
              return {
                ...data,
                id: d.id,
                phone: formatPhone(String(data.phone || '')),
              }
            })
            if (scopeEmail) {
              list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
            }
            customers.value = list
          },
          (err) => {
            console.warn('Firestore customers subscription warning:', err)
          }
        )
      } catch (err) {
        console.warn('Failed to subscribe to customers:', err)
      }
    }

    if (!scopeEmail && !unsubscribeOrgMembers) {
      try {
        const orgQ = query(
          collection(db, 'users'),
          where('userType', 'in', ['FOUNDER', 'CO_FOUNDER']),
          limit(50)
        )
        unsubscribeOrgMembers = onSnapshot(
          orgQ,
          (snapshot) => {
            orgMembers.value = snapshot.docs.map((d) => {
              const data = d.data() as Record<string, any>
              return {
                uid: d.id,
                fullName: String(data.fullName || data.email || ''),
                email: String(data.email || ''),
                userType: data.userType === 'CO_FOUNDER' ? 'CO_FOUNDER' : 'FOUNDER',
              }
            })
          },
          (err) => {
            console.warn('Firestore org members subscription warning:', err)
          }
        )
      } catch (err) {
        console.warn('Failed to subscribe to org members:', err)
      }
    }
  }

  function subscribeToUsers() {
    if (unsubscribeAllUsers) return
    try {
      const usersQ = query(collection(db, 'users'), limit(100))
      unsubscribeAllUsers = onSnapshot(
        usersQ,
        (snapshot) => {
          allUsers.value = snapshot.docs.map((d) => {
            const data = d.data() as Record<string, any>
            const role =
              data.userType === 'FOUNDER' ||
              data.userType === 'CO_FOUNDER' ||
              data.userType === 'FOUNDERS_OFFICE'
                ? data.userType
                : 'CUSTOMER'
            return {
              uid: d.id,
              email: String(data.email || ''),
              fullName: String(data.fullName || data.email || ''),
              phone: formatPhone(String(data.phone || '')),
              phoneNormalized: String(data.phoneNormalized || normalizePhone(String(data.phone || ''))),
              customerId: data.customerId ? String(data.customerId) : undefined,
              companyName: String(data.companyName || ''),
              userType: role,
            }
          })
        },
        (err) => {
          console.warn('Firestore all users subscription warning:', err)
        }
      )
    } catch (err) {
      console.warn('Failed to subscribe to users:', err)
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
            .map((d) => {
              const data = d.data() as Omit<Lead, 'id'>
              return {
                ...data,
                id: d.id,
                phone: formatPhone(String(data.phone || '')),
              }
            })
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
    if (unsubscribeCustomers) {
      unsubscribeCustomers()
      unsubscribeCustomers = null
    }
    if (unsubscribeOrgMembers) {
      unsubscribeOrgMembers()
      unsubscribeOrgMembers = null
    }
    if (unsubscribeAllUsers) {
      unsubscribeAllUsers()
      unsubscribeAllUsers = null
    }
    if (unsubscribeAuditLogs) {
      unsubscribeAuditLogs()
      unsubscribeAuditLogs = null
    }
    leads.value = []
    customers.value = []
    orgMembers.value = []
    allUsers.value = []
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
        const formattedPhone = formatPhone(data.phone)
        await updateDoc(custRef, {
          companyName: data.companyName || existingData.companyName || '',
          name: data.name || existingData.name || '',
          email: data.email || existingData.email || '',
          ...(formattedPhone ? { phone: formattedPhone } : {}),
        })
        return custId
      }

      const formattedPhone = formatPhone(data.phone)
      await setDoc(custRef, {
        uid: '',
        name: data.name,
        companyName: data.companyName,
        phone: formattedPhone,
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

      const formattedPhone = formatPhone(newLead.phone)
      const customerId = await upsertCustomerFromLead(
        {
          name: newLead.name.trim(),
          companyName: newLead.company.trim(),
          phone: formattedPhone,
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
        phone: formattedPhone,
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
        const isEqual =
          Array.isArray(prev) && Array.isArray(v)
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
      nextUpdates.phone = formatPhone(updates.phone)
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

  async function syncCustomerEmail(lead: Lead, email: string) {
    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail) return
    const phoneNorm = lead.phoneNormalized || normalizePhone(lead.phone)
    const custId = lead.customerId || (phoneNorm ? `cust_${phoneNorm}` : '')
    if (!custId) return
    try {
      await updateDoc(doc(db, 'customers', custId), { email: cleanEmail })
    } catch {
      // Customer doc may not exist in offline/test env
    }
  }

  async function moveToPipeline(leadId: string, actor?: LeadAuditActor) {
    const lead = leads.value.find((l) => l.id === leadId)
    if (!lead || lead.inPipeline) return

    const nowIso = new Date().toISOString()
    const actorEmail = actor?.email || 'unknown'
    const actorName = actor?.name || actorEmail
    const actorRole = actor?.role || 'FOUNDER'
    const nextStatus: LeadStatus = lead.status === 'NEW' ? 'CONTACTED' : lead.status

    lead.inPipeline = true
    lead.status = nextStatus
    lead.updatedAt = nowIso
    lead.updatedBy = actorEmail

    try {
      await updateDoc(doc(db, 'leads', leadId), {
        inPipeline: true,
        status: nextStatus,
        updatedAt: nowIso,
        updatedBy: actorEmail,
      })
    } catch (err) {
      console.warn('Firestore moveToPipeline handled:', err)
    }

    await recordAuditLog({
      leadId,
      company: lead.company,
      leadName: lead.name,
      action: 'MODIFIED',
      actorEmail,
      actorName,
      actorRole,
      timestamp: nowIso,
      details: `Moved to pipeline (status: ${nextStatus})`,
    })
  }

  async function addPipelineVisit(
    leadId: string,
    visitInput: {
      scheduledAt: string
      purpose: string
      location?: string
      mapsUrl?: string
      calendarEventId?: string
      calendarHtmlLink?: string
      attendees?: CalendarAttendeeStatus[]
    },
    emailUpdate?: string,
    actor?: LeadAuditActor
  ) {
    const lead = leads.value.find((l) => l.id === leadId)
    if (!lead) return

    const nowIso = new Date().toISOString()
    const actorEmail = actor?.email || 'unknown'
    const actorName = actor?.name || actorEmail
    const actorRole = actor?.role || 'FOUNDER'

    const visit: LeadVisit = {
      id: 'visit-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      scheduledAt: visitInput.scheduledAt.trim(),
      purpose: visitInput.purpose.trim(),
      ...(visitInput.location ? { location: visitInput.location.trim() } : {}),
      ...(visitInput.mapsUrl ? { mapsUrl: visitInput.mapsUrl } : {}),
      ...(visitInput.calendarEventId ? { calendarEventId: visitInput.calendarEventId } : {}),
      ...(visitInput.calendarHtmlLink ? { calendarHtmlLink: visitInput.calendarHtmlLink } : {}),
      ...(visitInput.attendees ? { attendees: visitInput.attendees } : {}),
      createdBy: actorEmail,
      createdAt: nowIso,
    }

    const nextVisits = [...(lead.visits || []), visit]
    const cleanEmail = (emailUpdate || '').trim().toLowerCase()
    const nextEmail = cleanEmail || lead.email

    lead.visits = nextVisits
    lead.inPipeline = true
    if (cleanEmail) lead.email = cleanEmail
    lead.updatedAt = nowIso
    lead.updatedBy = actorEmail

    if (cleanEmail) await syncCustomerEmail(lead, cleanEmail)

    try {
      await updateDoc(doc(db, 'leads', leadId), {
        visits: nextVisits,
        inPipeline: true,
        email: nextEmail,
        updatedAt: nowIso,
        updatedBy: actorEmail,
      })
    } catch (err) {
      console.warn('Firestore addPipelineVisit handled:', err)
    }

    await recordAuditLog({
      leadId,
      company: lead.company,
      leadName: lead.name,
      action: 'MODIFIED',
      actorEmail,
      actorName,
      actorRole,
      timestamp: nowIso,
      details: `Scheduled visit (${visit.scheduledAt}): ${visit.purpose}`,
    })
  }

  async function sendPipelineDocument(
    leadId: string,
    docInput: { title: string; fileName: string; fileType: string; dataUrl: string },
    emailUpdate?: string,
    actor?: LeadAuditActor
  ) {
    const lead = leads.value.find((l) => l.id === leadId)
    if (!lead) return

    const nowIso = new Date().toISOString()
    const actorEmail = actor?.email || 'unknown'
    const actorName = actor?.name || actorEmail
    const actorRole = actor?.role || 'FOUNDER'

    const docItem: LeadDocument = {
      id: 'doc-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      title: docInput.title.trim(),
      fileName: docInput.fileName,
      fileType: docInput.fileType,
      dataUrl: docInput.dataUrl,
      sentBy: actorEmail,
      sentAt: nowIso,
    }

    const nextDocs = [...(lead.documents || []), docItem]
    const cleanEmail = (emailUpdate || '').trim().toLowerCase()
    const nextEmail = cleanEmail || lead.email

    lead.documents = nextDocs
    lead.inPipeline = true
    if (cleanEmail) lead.email = cleanEmail
    lead.updatedAt = nowIso
    lead.updatedBy = actorEmail

    if (cleanEmail) await syncCustomerEmail(lead, cleanEmail)

    try {
      await updateDoc(doc(db, 'leads', leadId), {
        documents: nextDocs,
        inPipeline: true,
        email: nextEmail,
        updatedAt: nowIso,
        updatedBy: actorEmail,
      })
    } catch (err) {
      console.warn('Firestore sendPipelineDocument handled:', err)
    }

    await recordAuditLog({
      leadId,
      company: lead.company,
      leadName: lead.name,
      action: 'MODIFIED',
      actorEmail,
      actorName,
      actorRole,
      timestamp: nowIso,
      details: `Sent document "${docItem.title}" (${docItem.fileName})`,
    })
  }

  async function syncPipelineVisitStatus(
    leadId: string,
    visitId: string,
    attendees: CalendarAttendeeStatus[],
    actor?: LeadAuditActor
  ) {
    const lead = leads.value.find((l) => l.id === leadId)
    if (!lead || !lead.visits) return

    const nowIso = new Date().toISOString()
    const actorEmail = actor?.email || 'unknown'
    const actorName = actor?.name || actorEmail
    const actorRole = actor?.role || 'FOUNDER'

    const nextVisits = lead.visits.map((v) => (v.id === visitId ? { ...v, attendees } : v))
    lead.visits = nextVisits
    lead.updatedAt = nowIso
    lead.updatedBy = actorEmail

    try {
      await updateDoc(doc(db, 'leads', leadId), {
        visits: nextVisits,
        updatedAt: nowIso,
        updatedBy: actorEmail,
      })
    } catch (err) {
      console.warn('Firestore syncPipelineVisitStatus handled:', err)
    }

    const summary = attendees.map((a) => `${a.email}: ${a.responseStatus.toUpperCase()}`).join(', ')
    await recordAuditLog({
      leadId,
      company: lead.company,
      leadName: lead.name,
      action: 'MODIFIED',
      actorEmail,
      actorName,
      actorRole,
      timestamp: nowIso,
      details: `Synced visit meeting status (${summary})`,
    })
  }

  async function updateUserType(
    uid: string,
    newUserType: 'FOUNDER' | 'CO_FOUNDER' | 'FOUNDERS_OFFICE' | 'CUSTOMER',
    actor?: LeadAuditActor
  ) {
    const user = allUsers.value.find((u) => u.uid === uid)
    if (user && user.userType === newUserType) return
    const previousRole = user?.userType || 'UNKNOWN'
    const nowIso = new Date().toISOString()
    const actorEmail = actor?.email || 'unknown'
    const actorName = actor?.name || actorEmail
    const actorRole = actor?.role || 'FOUNDER'

    if (user) user.userType = newUserType

    try {
      await updateDoc(doc(db, 'users', uid), { userType: newUserType })
    } catch (err) {
      console.warn('Firestore updateUserType handled:', err)
    }

    await recordAuditLog({
      leadId: uid,
      company: user?.companyName || 'USER_ROLE',
      leadName: user?.fullName || user?.email || uid,
      action: 'MODIFIED',
      actorEmail,
      actorName,
      actorRole,
      timestamp: nowIso,
      details: `Changed userType for ${user?.email || uid}: ${previousRole} → ${newUserType}`,
    })
  }

  return {
    leads,
    pipelineLeads,
    customers,
    orgMembers,
    allUsers,
    auditLogs,
    isLoading,
    totalLeads,
    qualifiedLeads,
    totalPipelineValue,
    subscribeToLeads,
    subscribeToUsers,
    subscribeToCustomerLeads,
    stopLeadsSubscription,
    addLead,
    updateLeadStatus,
    updateLead,
    deleteLead,
    moveToPipeline,
    addPipelineVisit,
    sendPipelineDocument,
    syncPipelineVisitStatus,
    updateUserType,
  }
})
