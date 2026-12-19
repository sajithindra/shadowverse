import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useVisitStore, formatWaitDuration } from '../stores/visitStore'

vi.mock('../firebase', () => ({
  auth: {
    currentUser: null,
    authStateReady: () => Promise.resolve(),
  },
  db: {},
  googleProvider: {},
  analytics: null,
}))

let nextId = 1
vi.mock('firebase/firestore', () => ({
  collection: vi.fn(),
  addDoc: vi.fn(() => Promise.resolve({ id: 'cvisit-' + nextId++ })),
  doc: vi.fn(),
  updateDoc: vi.fn(() => Promise.resolve()),
  onSnapshot: vi.fn(() => vi.fn()),
  query: vi.fn(),
  orderBy: vi.fn(),
  limit: vi.fn(),
}))

describe('visitStore', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-12T12:00:00.000Z'))
    setActivePinia(createPinia())
    localStorage.clear()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('formats wait durations cleanly', () => {
    expect(formatWaitDuration(5)).toBe('00:05')
    expect(formatWaitDuration(120)).toBe('02:00')
    expect(formatWaitDuration(300)).toBe('05:00')
    expect(formatWaitDuration(3723)).toBe('01:02:03')
  })

  it('tracks a customer visit with frame evidence and freezes wait time when served', async () => {
    const store = useVisitStore()
    const visit = await store.startCustomerVisit({
      customerName: 'Arjun Mehta',
      cameraId: 'CAM-045',
      zone: 'RECEPTION LOBBY',
      evidenceFrameUrl: 'data:image/jpeg;base64,/9j/test',
      recordedBy: 'sajith@shadowverse.in',
    })

    expect(store.waitingVisits).toHaveLength(1)
    expect(visit.evidenceFrameUrl).toBe('data:image/jpeg;base64,/9j/test')

    vi.advanceTimersByTime(45_000)
    const served = await store.markVisitServed(visit.id)
    expect(served?.status).toBe('SERVED')
    expect(served?.waitSeconds).toBe(45)
    expect(store.waitingVisits).toHaveLength(0)
  })

  it('fires 2-min yellow WARNING and 5-min red ALERT once per visit', async () => {
    const alerts: Array<{ level: string; waitSec: number }> = []
    const store = useVisitStore()
    store.subscribeToVisits((_visit, waitSec, level) => {
      alerts.push({ level, waitSec })
    })

    await store.startCustomerVisit({
      customerName: 'Priya Nair',
      cameraId: 'CAM-001',
      zone: 'MAIN GATE OUTER',
      evidenceFrameUrl: 'data:image/jpeg;base64,/9j/test2',
      recordedBy: 'sajith@shadowverse.in',
    })

    // Before 2 min: no alerts
    vi.advanceTimersByTime(119_000)
    expect(alerts).toHaveLength(0)

    // At 2 min (120s): yellow WARNING once
    vi.advanceTimersByTime(1_000)
    expect(alerts).toHaveLength(1)
    expect(alerts[0]!.level).toBe('WARNING')

    // At 4 min: still only 1 alert
    vi.advanceTimersByTime(120_000)
    expect(alerts).toHaveLength(1)

    // At 5 min (300s): red ALERT once
    vi.advanceTimersByTime(60_000)
    expect(alerts).toHaveLength(2)
    expect(alerts[1]!.level).toBe('ALERT')

    store.stopVisitsSubscription()
  })
})
