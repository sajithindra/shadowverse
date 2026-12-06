import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useNotificationStore } from '../stores/notificationStore'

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
  addDoc: vi.fn(() => Promise.resolve({ id: 'notif-' + nextId++ })),
  doc: vi.fn(),
  updateDoc: vi.fn(() => Promise.resolve()),
  deleteDoc: vi.fn(() => Promise.resolve()),
  onSnapshot: vi.fn(() => vi.fn()),
  query: vi.fn(),
  where: vi.fn(),
  limit: vi.fn(),
}))

describe('notificationStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('starts empty and tracks unread notifications per user', async () => {
    const store = useNotificationStore()
    store.subscribeToNotifications('uid-123')
    expect(store.notifications).toEqual([])
    expect(store.unreadCount).toBe(0)

    await store.addNotification({
      title: 'LEAD UPDATED',
      message: 'Acme Corp moved to QUALIFIED',
      type: 'SUCCESS',
      recipientRole: 'CUSTOMER',
    })

    expect(store.notifications.length).toBe(1)
    expect(store.unreadCount).toBe(1)

    await store.markAsRead(store.notifications[0]!.id)
    expect(store.unreadCount).toBe(0)
  })

  it('supports markAllAsRead, dismissNotification, and clearAll', async () => {
    const store = useNotificationStore()
    store.subscribeToNotifications('uid-456')

    await store.addNotification({ title: 'A', message: 'One', type: 'INFO' })
    await store.addNotification({ title: 'B', message: 'Two', type: 'WARNING' })
    expect(store.unreadCount).toBe(2)

    await store.markAllAsRead()
    expect(store.unreadCount).toBe(0)

    const firstId = store.notifications[0]!.id
    await store.dismissNotification(firstId)
    expect(store.notifications.length).toBe(1)

    await store.clearAll()
    expect(store.notifications.length).toBe(0)
  })
})
