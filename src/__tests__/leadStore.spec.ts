import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { mount, flushPromises } from '@vue/test-utils'
import { useLeadStore, areProductsCompatible, getMissingProductDependencies } from '../stores/leadStore'
import { normalizePhone, formatPhone } from '../utils/validators'
import { buildGoogleMapsUrl } from '../utils/googleCalendar'
import LeadModal from '../components/LeadModal.vue'

vi.mock('../firebase', () => ({
  auth: {
    currentUser: null,
    authStateReady: () => Promise.resolve(),
  },
  db: {},
  googleProvider: {},
  analytics: null,
}))

vi.mock('firebase/auth', () => ({
  onAuthStateChanged: vi.fn(),
  signOut: vi.fn(() => Promise.resolve()),
}))

let nextLeadId = 1
vi.mock('firebase/firestore', () => ({
  collection: vi.fn(),
  addDoc: vi.fn(() => Promise.resolve({ id: 'lead-firestore-' + nextLeadId++ })),
  doc: vi.fn(),
  getDoc: vi.fn(() => Promise.resolve({ exists: () => false })),
  getDocs: vi.fn(() => Promise.resolve({ empty: true, docs: [] })),
  setDoc: vi.fn(() => Promise.resolve()),
  updateDoc: vi.fn(() => Promise.resolve()),
  deleteDoc: vi.fn(() => Promise.resolve()),
  onSnapshot: vi.fn(() => vi.fn()),
  query: vi.fn(),
  orderBy: vi.fn(),
  where: vi.fn(),
  limit: vi.fn(),
}))

describe('leadStore & LeadModal', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('starts with empty leads (no dummy data)', () => {
    const store = useLeadStore()
    expect(store.leads).toEqual([])
    expect(store.totalLeads).toBe(0)
    expect(store.totalPipelineValue).toBe('₹0')
  })

  it('creates a lead with optional email and updates its status', async () => {
    const store = useLeadStore()

    await store.addLead({
      company: 'Acme Security Pvt Ltd',
      name: 'Ravi Kumar',
      phone: '+91 98765 43210',
      email: '',
      domain: 'Enterprise Security',
      source: 'Founder / Co-Founder Console',
      budget: '₹15,00,000',
      status: 'NEW',
      intentScore: 85,
      notes: 'Initial call scheduled',
      assignedAgent: 'Founder',
      createdBy: 'founder@shadowverse.in',
      createdByRole: 'FOUNDER',
    })

    expect(store.leads.length).toBe(1)
    expect(store.leads[0]?.company).toBe('Acme Security Pvt Ltd')
    expect(store.leads[0]?.name).toBe('Ravi Kumar')
    expect(store.leads[0]?.phone).toBe('+91 9876543210')
    expect(store.leads[0]?.email).toBe('')
    expect(store.leads[0]?.status).toBe('NEW')

    await store.updateLeadStatus(store.leads[0]!.id, 'QUALIFIED')
    expect(store.leads[0]?.status).toBe('QUALIFIED')
  })

  it('validates required company, person of contact, phone, and optional email in two-step LeadModal', async () => {
    const store = useLeadStore()
    const wrapper = mount(LeadModal)

    // Step 1: Submit empty -> should show errors for company, name, phone; NOT email
    await wrapper.find('button.industrial-btn-primary').trigger('click')
    expect(wrapper.find('#company-err').exists()).toBe(true)
    expect(wrapper.find('#name-err').exists()).toBe(true)
    expect(wrapper.find('#phone-err').exists()).toBe(true)
    expect(wrapper.find('#email-err').exists()).toBe(false)
    expect(store.leads.length).toBe(0)

    // Fill required fields + invalid email -> should fail email validation
    await wrapper.find('#lead-company-input').setValue('Apex Corp')
    await wrapper.find('#lead-name-input').setValue('Sita Devi')
    await wrapper.find('#lead-phone-input').setValue('+91 98111 22334')
    await wrapper.find('#lead-email-input').setValue('not-an-email')
    await wrapper.find('button.industrial-btn-primary').trigger('click')
    expect(wrapper.find('#email-err').exists()).toBe(true)
    expect(store.leads.length).toBe(0)

    // Clear optional email -> advance to Step 2 (Product & Pipeline), then save
    await wrapper.find('#lead-email-input').setValue('')
    await wrapper.find('button.industrial-btn-primary').trigger('click')
    expect(wrapper.text()).toContain('INTERESTED PRODUCTS')

    await wrapper.find('button.industrial-btn-primary').trigger('click')
    await flushPromises()
    expect(store.leads.length).toBe(1)
    expect(store.leads[0]?.company).toBe('Apex Corp')
    expect(store.leads[0]?.email).toBe('')
    expect(store.leads[0]?.products).toEqual(['ShadowVerse'])

    wrapper.unmount()
  })

  it('enforces product dependency rules (ShadowWatch/ShadowHOps require ShadowVerse; ShadowVision AI requires both ShadowVerse & ShadowWatch)', () => {
    expect(areProductsCompatible(['ShadowVerse'])).toBe(true)
    expect(areProductsCompatible(['ShadowVerse', 'ShadowWatch'])).toBe(true)
    expect(areProductsCompatible(['ShadowVerse', 'ShadowHOps'])).toBe(true)
    expect(areProductsCompatible(['ShadowVerse', 'ShadowWatch', 'ShadowVision AI'])).toBe(true)
    expect(areProductsCompatible(['ShadowVerse', 'ShadowVision AI'])).toBe(false)
    expect(areProductsCompatible(['ShadowWatch', 'ShadowVision AI'])).toBe(false)
    expect(areProductsCompatible(['ShadowWatch'])).toBe(false)
    expect(areProductsCompatible(['ShadowHOps'])).toBe(false)
    expect(areProductsCompatible(['ShadowVision AI'])).toBe(false)
    expect(getMissingProductDependencies(['ShadowWatch', 'ShadowHOps'])).toHaveLength(2)
  })

  it('normalizes and formats phone numbers consistently', () => {
    expect(normalizePhone('+91 98765 43210')).toBe('9876543210')
    expect(normalizePhone('98765-43210')).toBe('9876543210')
    expect(normalizePhone('9876543210')).toBe('9876543210')

    expect(formatPhone('8714397204')).toBe('+91 8714397204')
    expect(formatPhone('+91 8160261865')).toBe('+91 8160261865')
    expect(formatPhone('+91 98765 43210')).toBe('+91 9876543210')
    expect(formatPhone('09876543210')).toBe('+91 9876543210')
    expect(formatPhone('+1 415 555 2671')).toBe('+14155552671')
  })

  it('records audit trail entries for CREATED, MODIFIED, and DELETED with actor and timestamp', async () => {
    const store = useLeadStore()
    const founder = { email: 'sajith@shadowverse.in', name: 'Sajithindra', role: 'FOUNDER' }
    const coFounder = { email: 'cofounder@shadowverse.in', name: 'Arun', role: 'CO_FOUNDER' }

    await store.addLead(
      {
        company: 'Shield Tech',
        name: 'Meera',
        phone: '+91 99887 76655',
        email: '',
        domain: 'Security',
        source: 'Founder Console',
        budget: '₹10,00,000',
        status: 'NEW',
        intentScore: 80,
        notes: '',
        assignedAgent: 'Sajithindra',
      },
      founder
    )

    const leadId = store.leads[0]!.id
    await store.updateLeadStatus(leadId, 'CONTACTED', coFounder)
    await store.deleteLead(leadId, founder)

    expect(store.leads.length).toBe(0)
    expect(store.auditLogs.length).toBe(3)

    // Newest first (unshift)
    expect(store.auditLogs[0]?.action).toBe('DELETED')
    expect(store.auditLogs[0]?.actorEmail).toBe('sajith@shadowverse.in')
    expect(store.auditLogs[0]?.timestamp).toBeTruthy()

    expect(store.auditLogs[1]?.action).toBe('MODIFIED')
    expect(store.auditLogs[1]?.actorEmail).toBe('cofounder@shadowverse.in')
    expect(store.auditLogs[1]?.details).toContain('NEW → CONTACTED')

    expect(store.auditLogs[2]?.action).toBe('CREATED')
    expect(store.auditLogs[2]?.actorEmail).toBe('sajith@shadowverse.in')
    expect(store.auditLogs[2]?.actorRole).toBe('FOUNDER')
  })

  it('prevents duplicate leads for the same phone number and skips no-op status updates', async () => {
    const store = useLeadStore()
    await store.addLead({
      company: 'Alpha Corp',
      name: 'Kiran',
      phone: '+91 90000 11111',
      email: '',
      domain: 'Security',
      source: 'Founder Console',
      budget: '',
      status: 'NEW',
      intentScore: 80,
      notes: '',
      assignedAgent: 'Sajithindra',
    })

    await expect(
      store.addLead({
        company: 'Alpha Corp',
        name: 'Kiran',
        phone: '9000011111',
        email: '',
        domain: 'Security',
        source: 'Founder Console',
        budget: '',
        status: 'NEW',
        intentScore: 80,
        notes: '',
        assignedAgent: 'Sajithindra',
      })
    ).rejects.toThrow('DUPLICATE_LEAD')

    expect(store.leads.length).toBe(1)

    // No-op status update should not add a duplicate audit log
    const beforeAuditCount = store.auditLogs.length
    await store.updateLeadStatus(store.leads[0]!.id, 'NEW')
    expect(store.auditLogs.length).toBe(beforeAuditCount)
  })

  it('moves lead to pipeline, adds visit & document, and backfills missing email', async () => {
    const store = useLeadStore()
    await store.addLead({
      company: 'Beta Labs',
      name: 'Neha',
      phone: '+91 91234 56789',
      email: '',
      domain: 'Healthcare',
      source: 'Founder Console',
      budget: '₹20,00,000',
      status: 'NEW',
      intentScore: 90,
      notes: '',
      assignedAgent: 'Sajithindra',
    })

    const lead = store.leads[0]!
    expect(store.pipelineLeads.length).toBe(0)

    await store.moveToPipeline(lead.id, { email: 'sajith@shadowverse.in', name: 'Sajith', role: 'FOUNDER' })
    expect(lead.inPipeline).toBe(true)
    expect(lead.status).toBe('CONTACTED')
    expect(store.pipelineLeads.length).toBe(1)

    await store.addPipelineVisit(
      lead.id,
      { scheduledAt: '2026-12-10T10:30', purpose: 'Site survey' },
      'neha@betalabs.com',
      { email: 'sajith@shadowverse.in', name: 'Sajith', role: 'FOUNDER' }
    )
    expect(lead.email).toBe('neha@betalabs.com')
    expect(lead.visits?.length).toBe(1)

    await store.sendPipelineDocument(
      lead.id,
      { title: 'Proposal', fileName: 'proposal.pdf', fileType: 'application/pdf', dataUrl: 'data:application/pdf;base64,AAA' },
      undefined,
      { email: 'sajith@shadowverse.in', name: 'Sajith', role: 'FOUNDER' }
    )
    expect(lead.documents?.length).toBe(1)
    expect(lead.documents?.[0]?.title).toBe('Proposal')

    // Verify Google Maps URL builder & calendar attendee status sync (e.g. declined)
    expect(buildGoogleMapsUrl('Bengaluru Tech Park')).toBe(
      'https://www.google.com/maps/search/?api=1&query=Bengaluru%20Tech%20Park'
    )
    const visitId = lead.visits![0]!.id
    await store.syncPipelineVisitStatus(
      lead.id,
      visitId,
      [{ email: 'neha@betalabs.com', responseStatus: 'declined' }],
      { email: 'sajith@shadowverse.in', name: 'Sajith', role: 'FOUNDER' }
    )
    expect(lead.visits?.[0]?.attendees?.[0]?.responseStatus).toBe('declined')
  })

  it('allows Founder to update a user userType and records an audit log', async () => {
    const store = useLeadStore()
    store.allUsers.push({
      uid: 'u-1',
      email: 'arun@shadowverse.in',
      fullName: 'Arun Kumar',
      phone: '+91 90000 22222',
      userType: 'CUSTOMER',
    })

    await store.updateUserType('u-1', 'CO_FOUNDER', {
      email: 'sajith@shadowverse.in',
      name: 'Sajithindra',
      role: 'FOUNDER',
    })

    expect(store.allUsers[0]?.userType).toBe('CO_FOUNDER')
    expect(store.auditLogs[0]?.details).toContain('CUSTOMER → CO_FOUNDER')
  })

  it('allows Founder to assign FOUNDERS_OFFICE userType and records an audit log', async () => {
    const store = useLeadStore()
    store.allUsers.push({
      uid: 'u-2',
      email: 'growth@shadowverse.in',
      fullName: 'Growth Lead',
      phone: '+91 90000 33333',
      userType: 'CUSTOMER',
    })

    await store.updateUserType('u-2', 'FOUNDERS_OFFICE', {
      email: 'sajith@shadowverse.in',
      name: 'Sajithindra',
      role: 'FOUNDER',
    })

    expect(store.allUsers[0]?.userType).toBe('FOUNDERS_OFFICE')
    expect(store.auditLogs[0]?.details).toContain('CUSTOMER → FOUNDERS_OFFICE')
  })

  it('shows per-lead history inside LeadModal without an audit section', async () => {
    const store = useLeadStore()
    await store.addLead({
      company: 'Alpha Corp',
      name: 'Paul Rich',
      phone: '8714397204',
      email: 'paul@shadowverse.in',
      domain: 'Security',
      source: 'Console',
      budget: '',
      status: 'NEW',
      intentScore: 80,
      notes: '',
      assignedAgent: 'Founder',
    })
    await store.addLead({
      company: 'Beta Corp',
      name: 'Chakola David',
      phone: '+91 8160261865',
      email: 'david@shadowverse.in',
      domain: 'Security',
      source: 'Console',
      budget: '',
      status: 'NEW',
      intentScore: 80,
      notes: '',
      assignedAgent: 'Founder',
    })

    const paulLead = store.leads.find((l) => l.name === 'Paul Rich')!
    const wrapper = mount(LeadModal, { props: { lead: paulLead } })
    const historyBtn = wrapper.findAll('button').find((b) => b.text().includes('3. HISTORY'))
    expect(historyBtn).toBeTruthy()
    await historyBtn!.trigger('click')

    expect(wrapper.text()).toContain('Alpha Corp')
    expect(wrapper.text()).not.toContain('Beta Corp')
    expect(wrapper.text().toUpperCase()).not.toContain('AUDIT TRAIL')
    wrapper.unmount()
  })
})
