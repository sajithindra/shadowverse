import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  collection,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  limit,
  type Unsubscribe,
} from 'firebase/firestore'
import { db } from '../firebase'

export type NotificationType = 'INFO' | 'SUCCESS' | 'WARNING' | 'ALERT'

export interface AppNotification {
  id: string
  title: string
  message: string
  type: NotificationType
  read: boolean
  createdAt: string
  recipientUid: string
  recipientRole?: string
}

const STORAGE_PREFIX = 'shadowverse_notifications_'

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref<AppNotification[]>([])
  const activeUid = ref<string>('')
  let unsubscribeNotifications: Unsubscribe | null = null

  const unreadCount = computed(() => notifications.value.filter((n) => !n.read).length)

  function storageKey(uid: string): string {
    return `${STORAGE_PREFIX}${uid}`
  }

  function saveToStorage(uid: string) {
    if (!uid || typeof localStorage === 'undefined') return
    try {
      localStorage.setItem(storageKey(uid), JSON.stringify(notifications.value.slice(0, 50)))
    } catch {
      // Ignore quota errors
    }
  }

  function loadFromStorage(uid: string) {
    if (!uid || typeof localStorage === 'undefined') return
    try {
      const raw = localStorage.getItem(storageKey(uid))
      if (raw) notifications.value = JSON.parse(raw)
    } catch {
      notifications.value = []
    }
  }

  function subscribeToNotifications(uid: string) {
    if (!uid) return
    if (activeUid.value === uid && unsubscribeNotifications) return

    stopNotificationsSubscription()
    activeUid.value = uid
    loadFromStorage(uid)

    try {
      const q = query(
        collection(db, 'notifications'),
        where('recipientUid', '==', uid),
        limit(50)
      )
      unsubscribeNotifications = onSnapshot(
        q,
        (snapshot) => {
          const remote = snapshot.docs
            .map((d) => ({ ...(d.data() as Omit<AppNotification, 'id'>), id: d.id }))
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
          notifications.value = remote
          saveToStorage(uid)
        },
        (err) => {
          console.warn('Firestore notifications subscription warning:', err)
        }
      )
    } catch (err) {
      console.warn('Failed to subscribe to notifications:', err)
    }
  }

  function stopNotificationsSubscription() {
    if (unsubscribeNotifications) {
      unsubscribeNotifications()
      unsubscribeNotifications = null
    }
    activeUid.value = ''
    notifications.value = []
  }

  async function addNotification(payload: {
    title: string
    message: string
    type: NotificationType
    recipientUid?: string
    recipientRole?: string
  }) {
    const uid = payload.recipientUid || activeUid.value
    if (!uid) return

    const item: Omit<AppNotification, 'id'> = {
      title: payload.title,
      message: payload.message,
      type: payload.type,
      read: false,
      createdAt: new Date().toISOString(),
      recipientUid: uid,
      recipientRole: payload.recipientRole || '',
    }

    let docId = 'notif-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7)
    try {
      const ref = await addDoc(collection(db, 'notifications'), item)
      if (ref?.id) docId = ref.id
    } catch (err) {
      console.warn('Firestore addNotification handled:', err)
    }

    if (uid === activeUid.value && !notifications.value.some((n) => n.id === docId)) {
      notifications.value.unshift({ id: docId, ...item })
      saveToStorage(uid)
    }
  }

  async function markAsRead(id: string) {
    const target = notifications.value.find((n) => n.id === id)
    if (target) {
      target.read = true
      saveToStorage(activeUid.value)
    }
    try {
      await updateDoc(doc(db, 'notifications', id), { read: true })
    } catch {
      // Handled offline or local-only notification
    }
  }

  async function markAllAsRead() {
    const unread = notifications.value.filter((n) => !n.read)
    for (const n of unread) n.read = true
    saveToStorage(activeUid.value)

    await Promise.allSettled(
      unread.map((n) => updateDoc(doc(db, 'notifications', n.id), { read: true }))
    )
  }

  async function dismissNotification(id: string) {
    notifications.value = notifications.value.filter((n) => n.id !== id)
    saveToStorage(activeUid.value)
    try {
      await deleteDoc(doc(db, 'notifications', id))
    } catch {
      // Handled offline or local-only notification
    }
  }

  async function clearAll() {
    const ids = notifications.value.map((n) => n.id)
    notifications.value = []
    saveToStorage(activeUid.value)
    await Promise.allSettled(ids.map((id) => deleteDoc(doc(db, 'notifications', id))))
  }

  return {
    notifications,
    unreadCount,
    subscribeToNotifications,
    stopNotificationsSubscription,
    addNotification,
    markAsRead,
    markAllAsRead,
    dismissNotification,
    clearAll,
  }
})
