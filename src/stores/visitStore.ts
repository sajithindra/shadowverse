import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  collection,
  addDoc,
  doc,
  updateDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  type Unsubscribe,
} from 'firebase/firestore'
import { db } from '../firebase'

export type VisitStatus = 'WAITING' | 'SERVED' | 'COMPLETED'

export interface CustomerVisitRecord {
  id: string
  customerId?: string
  customerName: string
  cameraId: string
  zone: string
  status: VisitStatus
  enteredAt: string
  servedAt?: string
  exitedAt?: string
  waitSeconds?: number
  evidenceFrameUrl: string
  warningAlertSent: boolean
  criticalAlertSent: boolean
  recordedBy: string
  createdAt: string
}

const STORAGE_KEY = 'shadowverse_customer_visits'

export function formatWaitDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds))
  const hrs = Math.floor(s / 3600)
  const mins = Math.floor((s % 3600) / 60)
  const secs = s % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`
}

export function getElapsedWaitSeconds(visit: CustomerVisitRecord, nowMs: number = Date.now()): number {
  if (visit.status !== 'WAITING' && typeof visit.waitSeconds === 'number') {
    return Math.max(0, visit.waitSeconds)
  }
  const startMs = Date.parse(visit.enteredAt)
  if (Number.isNaN(startMs)) return 0
  const endMs =
    visit.status === 'WAITING'
      ? nowMs
      : Date.parse(visit.servedAt || visit.exitedAt || '') || nowMs
  return Math.max(0, Math.floor((endMs - startMs) / 1000))
}

/** Capture current video frame onto an offscreen canvas with an evidence watermark. */
export function captureVideoFrameAsEvidence(
  videoEl: HTMLVideoElement | null,
  meta: { customerName: string; cameraId: string; zone: string }
): string {
  if (!videoEl || videoEl.readyState < 2 || videoEl.videoWidth === 0 || videoEl.videoHeight === 0) {
    return ''
  }
  const maxWidth = 640
  const scale = Math.min(1, maxWidth / videoEl.videoWidth)
  const width = Math.round(videoEl.videoWidth * scale)
  const height = Math.round(videoEl.videoHeight * scale)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  ctx.drawImage(videoEl, 0, 0, width, height)

  // Stamp tamper-evident metadata bar at the bottom of the captured frame
  const barHeight = 28
  ctx.fillStyle = 'rgba(10, 10, 12, 0.85)'
  ctx.fillRect(0, height - barHeight, width, barHeight)
  ctx.strokeStyle = '#2DD4BF'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(0, height - barHeight)
  ctx.lineTo(width, height - barHeight)
  ctx.stroke()

  ctx.fillStyle = '#F5F7FF'
  ctx.font = 'bold 11px monospace'
  const stamp = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC'
  const label = `${meta.cameraId} · ${meta.zone} · ${meta.customerName} · ${stamp}`
  ctx.fillText(label.slice(0, 92), 8, height - 10)

  return canvas.toDataURL('image/jpeg', 0.72)
}

export const useVisitStore = defineStore('visit', () => {
  const visits = ref<CustomerVisitRecord[]>([])
  const warningThresholdSeconds = ref<number>(120) // 2 min -> Yellow
  const criticalThresholdSeconds = ref<number>(300) // 5 min -> Red
  const nowMs = ref<number>(Date.now())

  let unsubscribeVisits: Unsubscribe | null = null
  let tickerId: ReturnType<typeof setInterval> | null = null
  let slaCallback: ((visit: CustomerVisitRecord, waitSec: number, level: 'WARNING' | 'ALERT') => void) | null = null

  const waitingVisits = computed(() =>
    visits.value.filter((v) => v.status === 'WAITING')
  )

  const completedVisits = computed(() =>
    visits.value.filter((v) => v.status !== 'WAITING')
  )

  function saveToStorage() {
    if (typeof localStorage === 'undefined') return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(visits.value.slice(0, 50)))
    } catch {
      // Ignore quota errors
    }
  }

  function loadFromStorage() {
    if (typeof localStorage === 'undefined') return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) visits.value = JSON.parse(raw)
    } catch {
      visits.value = []
    }
  }

  function evaluateSlaAlerts() {
    if (!slaCallback) return
    for (const v of visits.value) {
      if (v.status !== 'WAITING') continue
      const elapsed = getElapsedWaitSeconds(v, nowMs.value)

      if (elapsed >= criticalThresholdSeconds.value && !v.criticalAlertSent) {
        v.criticalAlertSent = true
        v.warningAlertSent = true
        saveToStorage()
        updateDoc(doc(db, 'customer_visits', v.id), {
          criticalAlertSent: true,
          warningAlertSent: true,
        }).catch(() => {})
        slaCallback(v, elapsed, 'ALERT')
      } else if (elapsed >= warningThresholdSeconds.value && !v.warningAlertSent) {
        v.warningAlertSent = true
        saveToStorage()
        updateDoc(doc(db, 'customer_visits', v.id), {
          warningAlertSent: true,
        }).catch(() => {})
        slaCallback(v, elapsed, 'WARNING')
      }
    }
  }

  function startTicker(
    onSlaExceeded?: (visit: CustomerVisitRecord, waitSec: number, level: 'WARNING' | 'ALERT') => void
  ) {
    if (onSlaExceeded) slaCallback = onSlaExceeded
    if (tickerId) return
    nowMs.value = Date.now()
    tickerId = setInterval(() => {
      nowMs.value = Date.now()
      evaluateSlaAlerts()
    }, 1000)
  }

  function stopTicker() {
    if (tickerId) {
      clearInterval(tickerId)
      tickerId = null
    }
    slaCallback = null
  }

  function subscribeToVisits(
    onSlaExceeded?: (visit: CustomerVisitRecord, waitSec: number, level: 'WARNING' | 'ALERT') => void
  ) {
    startTicker(onSlaExceeded)
    if (unsubscribeVisits) return

    loadFromStorage()

    try {
      const q = query(
        collection(db, 'customer_visits'),
        orderBy('createdAt', 'desc'),
        limit(100)
      )
      unsubscribeVisits = onSnapshot(
        q,
        (snapshot) => {
          visits.value = snapshot.docs.map((d) => ({
            ...(d.data() as Omit<CustomerVisitRecord, 'id'>),
            id: d.id,
          }))
          saveToStorage()
        },
        (err) => {
          console.warn('Firestore customer_visits subscription warning:', err)
        }
      )
    } catch (err) {
      console.warn('Failed to subscribe to customer_visits:', err)
    }
  }

  function stopVisitsSubscription() {
    if (unsubscribeVisits) {
      unsubscribeVisits()
      unsubscribeVisits = null
    }
    stopTicker()
  }

  async function startCustomerVisit(payload: {
    customerId?: string
    customerName: string
    cameraId: string
    zone: string
    evidenceFrameUrl: string
    recordedBy: string
  }): Promise<CustomerVisitRecord> {
    const nowIso = new Date().toISOString()
    const record: Omit<CustomerVisitRecord, 'id'> = {
      ...(payload.customerId ? { customerId: payload.customerId } : {}),
      customerName: payload.customerName.trim(),
      cameraId: payload.cameraId.trim(),
      zone: payload.zone.trim(),
      status: 'WAITING',
      enteredAt: nowIso,
      waitSeconds: 0,
      evidenceFrameUrl: payload.evidenceFrameUrl,
      warningAlertSent: false,
      criticalAlertSent: false,
      recordedBy: payload.recordedBy,
      createdAt: nowIso,
    }

    let docId = 'cvisit-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7)
    try {
      const ref = await addDoc(collection(db, 'customer_visits'), record)
      if (ref?.id) docId = ref.id
    } catch (err) {
      console.warn('Firestore add customer_visits handled:', err)
    }

    const fullRecord: CustomerVisitRecord = { id: docId, ...record }
    if (!visits.value.some((v) => v.id === docId)) {
      visits.value.unshift(fullRecord)
      saveToStorage()
    }
    return fullRecord
  }

  async function markVisitServed(visitId: string): Promise<CustomerVisitRecord | null> {
    const target = visits.value.find((v) => v.id === visitId)
    if (!target) return null
    const nowIso = new Date().toISOString()
    const waitSeconds = getElapsedWaitSeconds(target, Date.now())

    target.status = 'SERVED'
    target.servedAt = nowIso
    target.waitSeconds = waitSeconds
    saveToStorage()

    try {
      await updateDoc(doc(db, 'customer_visits', visitId), {
        status: 'SERVED',
        servedAt: nowIso,
        waitSeconds,
      })
    } catch (err) {
      console.warn('Firestore markVisitServed handled:', err)
    }
    return target
  }

  async function completeVisit(visitId: string): Promise<CustomerVisitRecord | null> {
    const target = visits.value.find((v) => v.id === visitId)
    if (!target) return null
    const nowIso = new Date().toISOString()
    const waitSeconds = getElapsedWaitSeconds(target, Date.now())

    target.status = 'COMPLETED'
    target.exitedAt = nowIso
    target.waitSeconds = waitSeconds
    saveToStorage()

    try {
      await updateDoc(doc(db, 'customer_visits', visitId), {
        status: 'COMPLETED',
        exitedAt: nowIso,
        waitSeconds,
      })
    } catch (err) {
      console.warn('Firestore completeVisit handled:', err)
    }
    return target
  }

  return {
    visits,
    waitingVisits,
    completedVisits,
    warningThresholdSeconds,
    criticalThresholdSeconds,
    nowMs,
    subscribeToVisits,
    stopVisitsSubscription,
    startTicker,
    stopTicker,
    startCustomerVisit,
    markVisitServed,
    completeVisit,
  }
})
