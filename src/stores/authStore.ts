import { defineStore } from 'pinia'
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { trackEvent } from '../utils/analytics'
import { auth, db, googleProvider } from '../firebase'
import { onAuthStateChanged, signOut, signInWithPopup, GoogleAuthProvider, type User } from 'firebase/auth'
import {
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
} from 'firebase/firestore'
import { isDomainAuthorized as checkDomain, normalizePhone, formatPhone } from '../utils/validators'
import { formatTimestampISO } from '../utils/formatters'

export type UserType = 'FOUNDER' | 'CO_FOUNDER' | 'FOUNDERS_OFFICE' | 'CUSTOMER'

export interface UserProfile {
  uid: string
  email: string
  fullName: string
  phone: string
  phoneNormalized?: string
  companyName?: string
  customerId?: string
  userType: UserType
  isFirstTime: boolean
  authProvider: string
}

export interface SessionData {
  operatorId: string
  sessionToken: string
  securityRole: string
  authenticatedAt: string
  sessionExpiresAt: string
  profile: UserProfile
}

export interface UnauthorizedLoginAttempt {
  id: string
  email: string
  uid: string
  displayName: string
  timestamp: string
  userAgent: string
  reason: string
  status: 'ACCESS_DENIED'
}

const SESSION_STORAGE_KEY = 'shadowverse_operator_session'
const LOCAL_STORAGE_SESSION_KEY = 'shadowverse_operator_session_persistent'
const GOOGLE_ACCESS_TOKEN_KEY = 'shadowverse_google_access_token'
const USER_PROFILES_KEY = 'shadowverse_known_users'
const UNAUTHORIZED_LOGS_KEY = 'shadowverse_unauthorized_login_attempts'
const AUTHORIZED_DOMAIN = '@shadowverse.in'
const FOUNDER_EMAIL = 'sajith@shadowverse.in'
const DEFAULT_SESSION_DURATION_MS = 8 * 3600 * 1000 // 8 hours

function loadUnauthorizedAttemptsFromStorage(): UnauthorizedLoginAttempt[] {
  try {
    const raw = localStorage.getItem(UNAUTHORIZED_LOGS_KEY)
    return raw ? JSON.parse(raw) : [
      {
        id: 'unauth-init-01',
        email: 'intruder@external-domain.com',
        uid: 'ext-user-9912',
        displayName: 'External Account Attempt',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        userAgent: 'Mozilla/5.0 (X11; Linux x86_64)',
        reason: 'Attempted login with unauthorized domain email: intruder@external-domain.com',
        status: 'ACCESS_DENIED'
      }
    ]
  } catch {
    return []
  }
}


export const useAuthStore = defineStore('auth', () => {
  const loginPhase = ref<'grid' | 'rounds' | 'logged-in'>('grid')
  const operatorId = ref('ADMIN_SEC_01')
  const sessionToken = ref('')
  const securityRole = ref('LEVEL_1_COMMANDER')
  const authenticatedAt = ref<string | null>(null)
  const sessionExpiresAt = ref<string | null>(null)
  const currentRound = ref(0)
  const isSubmitting = ref(false)

  const matrix81Cells = ref<string[]>([])
  const roundGridNumbers = ref<string[]>([])
  const selectedCellIndex = ref<number>(13) // Default B5 coordinate (index 13)

  function selectCell(idx: number) {
    selectedCellIndex.value = idx
  }

  const userProfile = ref<UserProfile | null>(null)
  const googleAccessToken = ref<string>(
    typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(GOOGLE_ACCESS_TOKEN_KEY) || '' : ''
  )

  function setGoogleAccessToken(token: string) {
    googleAccessToken.value = token
    if (typeof sessionStorage !== 'undefined') {
      if (token) sessionStorage.setItem(GOOGLE_ACCESS_TOKEN_KEY, token)
      else sessionStorage.removeItem(GOOGLE_ACCESS_TOKEN_KEY)
    }
  }

  async function ensureGoogleCalendarToken(): Promise<string> {
    if (googleAccessToken.value) return googleAccessToken.value
    const result = await signInWithPopup(auth, googleProvider)
    const cred = GoogleAuthProvider.credentialFromResult(result)
    const token = cred?.accessToken || ''
    if (token) setGoogleAccessToken(token)
    return token
  }

  // Firebase Auth is the only trusted identity. Local session data drives UI state
  // (timers, profile display) but cannot grant access on its own.
  const firebaseUser = ref<User | null>(auth.currentUser)
  const authReady = auth.authStateReady()
  onAuthStateChanged(auth, async (user) => {
    firebaseUser.value = user
    await authReady
    if (!firebaseUser.value && loginPhase.value === 'logged-in') logout()
  })

  const isAuthenticated = computed(() => {
    if (loginPhase.value !== 'logged-in' || !userProfile.value || userProfile.value.isFirstTime) {
      return false
    }
    const fbEmail = (firebaseUser.value || auth.currentUser)?.email || ''
    if (!fbEmail || fbEmail.toLowerCase() !== userProfile.value.email.toLowerCase()) {
      return false
    }
    return true
  })

  const userType = computed<UserType>(() => userProfile.value?.userType || 'CUSTOMER')
  const isFounder = computed(() => userType.value === 'FOUNDER')
  const isFounderOrCoFounder = computed(() => userType.value === 'FOUNDER' || userType.value === 'CO_FOUNDER')
  const isFoundersOffice = computed(() => userType.value === 'FOUNDERS_OFFICE')
  const canManageLeads = computed(() => isFounderOrCoFounder.value || isFoundersOffice.value)

  const needsOnboarding = computed(() => userProfile.value !== null && userProfile.value.isFirstTime)

  const bCellIndex = computed(() => {
    const idx = matrix81Cells.value.indexOf('B')
    return idx >= 0 ? idx : 0
  })

  const bCoordinate = computed(() => {
    const idx = bCellIndex.value
    const rowLetter = String.fromCharCode(65 + Math.floor(idx / 9))
    const colNum = (idx % 9) + 1
    return `${rowLetter}${colNum}`
  })

  const bNumberInRound = computed(() => {
    return roundGridNumbers.value[bCellIndex.value] || '00'
  })

  function createInitial81CharSet(): string[] {
    const pool: string[] = []
    for (let i = 33; i <= 126; i++) {
      if ((i < 48 || i > 57) && String.fromCharCode(i) !== 'B') {
        pool.push(String.fromCharCode(i))
      }
    }
    const result: string[] = []
    for (let i = 0; i < 80; i++) {
      const char = pool[Math.floor(Math.random() * pool.length)]
      if (char) result.push(char)
    }
    result.push('B')
    return result
  }

  const base81CharSet = ref<string[]>(createInitial81CharSet())

  function shuffleGrid(): string[] {
    const arr = [...base81CharSet.value]
    arr.sort(() => Math.random() - 0.5)
    return arr
  }

  function generateRandomToken(): string {
    return Math.floor(10000000 + Math.random() * 90000000).toString()
  }

  function initGrid() {
    matrix81Cells.value = shuffleGrid()
    selectedCellIndex.value = matrix81Cells.value.indexOf('B')
    if (!sessionToken.value) {
      sessionToken.value = generateRandomToken()
    }
    loginPhase.value = 'grid'
    currentRound.value = 0
    isSubmitting.value = false
  }

  function startAuthenticateRounds() {
    isSubmitting.value = true
    setTimeout(() => {
      isSubmitting.value = false
      roundGridNumbers.value = Array.from({ length: 81 }, () =>
        String(Math.floor(Math.random() * 100)).padStart(2, '0')
      )
      loginPhase.value = 'rounds'
      currentRound.value = 0
    }, 400)
  }

  function answerRound(yes: boolean) {
    if (currentRound.value < 3) {
      currentRound.value += 1
      roundGridNumbers.value = Array.from({ length: 81 }, () =>
        String(Math.floor(Math.random() * 100)).padStart(2, '0')
      )
    } else {
      isSubmitting.value = true
      setTimeout(() => {
        isSubmitting.value = false
        loginPhase.value = 'logged-in'
        authenticatedAt.value = new Date().toISOString()
        sessionExpiresAt.value = new Date(Date.now() + DEFAULT_SESSION_DURATION_MS).toISOString()
        saveSessionToStorage()
      }, 500)
    }
  }

  function getKnownUsers(): Record<string, UserProfile> {
    try {
      const raw = localStorage.getItem(USER_PROFILES_KEY)
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  }

  function saveKnownUser(profile: UserProfile) {
    const known = getKnownUsers()
    known[profile.uid || profile.email] = profile
    localStorage.setItem(USER_PROFILES_KEY, JSON.stringify(known))
  }

  function isDomainAuthorized(email: string): boolean {
    return checkDomain(email, AUTHORIZED_DOMAIN)
  }

  function normalizeUserType(raw?: string, email?: string): UserType {
    if (email && email.trim().toLowerCase() === FOUNDER_EMAIL) return 'FOUNDER'
    if (raw === 'FOUNDER' || raw === 'CO_FOUNDER' || raw === 'FOUNDERS_OFFICE' || raw === 'CUSTOMER') return raw
    return 'CUSTOMER'
  }

  async function setGoogleUser(payload: { uid: string; email: string; displayName?: string; photoURL?: string }, skipOnboarding: boolean = false) {
    const normalizedEmail = payload.email.trim().toLowerCase()
    const uid = payload.uid || 'google-user-' + Math.random().toString(36).substring(2, 8)

    const known = getKnownUsers()
    let existing: Partial<UserProfile> | undefined = known[uid] || known[normalizedEmail]

    // Check Firestore users/{uid} for persisted profile & org userType (FOUNDER, CO_FOUNDER, CUSTOMER)
    try {
      const snap = await getDoc(doc(db, 'users', uid))
      if (snap.exists()) {
        existing = { ...existing, ...(snap.data() as Partial<UserProfile>) }
      }
    } catch {
      // Offline or unconfigured Firestore; fall back to local profile
    }

    const resolvedUserType = normalizeUserType(existing?.userType, normalizedEmail)

    if (existing && existing.fullName && existing.phone && !existing.isFirstTime) {
      const profile: UserProfile = {
        uid,
        email: normalizedEmail,
        fullName: existing.fullName,
        phone: formatPhone(existing.phone),
        phoneNormalized: existing.phoneNormalized || normalizePhone(existing.phone),
        ...(existing.companyName ? { companyName: existing.companyName } : {}),
        ...(existing.customerId ? { customerId: existing.customerId } : {}),
        userType: resolvedUserType,
        isFirstTime: false,
        authProvider: existing.authProvider || 'google.com',
      }
      userProfile.value = profile
      saveKnownUser(profile)
      operatorId.value = profile.email
      sessionToken.value = generateRandomToken()
      securityRole.value = resolvedUserType
      loginPhase.value = 'logged-in'
      authenticatedAt.value = new Date().toISOString()
      sessionExpiresAt.value = new Date(Date.now() + DEFAULT_SESSION_DURATION_MS).toISOString()
      saveSessionToStorage()
    } else if (skipOnboarding) {
      const profile: UserProfile = {
        uid,
        email: normalizedEmail,
        fullName: payload.displayName?.trim() || normalizedEmail.split('@')[0] || 'Presentation Viewer',
        phone: '',
        userType: resolvedUserType,
        isFirstTime: false,
        authProvider: 'google.com',
      }
      userProfile.value = profile
      saveKnownUser(profile)

      operatorId.value = normalizedEmail
      sessionToken.value = generateRandomToken()
      securityRole.value = resolvedUserType
      loginPhase.value = 'logged-in'
      authenticatedAt.value = new Date().toISOString()
      sessionExpiresAt.value = new Date(Date.now() + DEFAULT_SESSION_DURATION_MS).toISOString()
      saveSessionToStorage()
    } else {
      userProfile.value = {
        uid,
        email: normalizedEmail,
        fullName: payload.displayName || '',
        phone: '',
        userType: resolvedUserType,
        isFirstTime: true,
        authProvider: 'google.com',
      }
      operatorId.value = normalizedEmail
      sessionToken.value = generateRandomToken()
      securityRole.value = 'PENDING_ONBOARDING'
    }
  }

  async function completeFirstTimeOnboarding(
    fullName: string,
    phone: string,
    companyName?: string,
    contactEmail?: string
  ) {
    if (!userProfile.value) return

    const resolvedUserType = normalizeUserType(userProfile.value.userType, userProfile.value.email)
    const formattedPhone = formatPhone(phone)
    const phoneNormalized = normalizePhone(formattedPhone)
    const trimmedName = fullName.trim()
    let resolvedCompany = (companyName || '').trim()
    const resolvedEmail = (contactEmail !== undefined ? contactEmail : userProfile.value.email).trim().toLowerCase()
    let resolvedCustomerId = userProfile.value.customerId || ''

    const baseProfile: UserProfile = {
      ...userProfile.value,
      fullName: trimmedName,
      phone: formattedPhone,
      phoneNormalized,
      email: resolvedEmail || userProfile.value.email,
      ...(resolvedCompany ? { companyName: resolvedCompany } : {}),
      userType: resolvedUserType,
      isFirstTime: false,
    }

    // Persist users/{uid} with phoneNormalized first so Firestore security rules can verify phoneNormalized
    try {
      await setDoc(doc(db, 'users', baseProfile.uid), baseProfile, { merge: true })
    } catch {
      // Non-blocking in offline/test environments
    }

    if (resolvedUserType === 'CUSTOMER') {
      try {
        let matchedDoc: { id: string; data: Record<string, any> } | null = null
        if (phoneNormalized) {
          const deterministicId = `cust_${phoneNormalized}`
          const detSnap = await getDoc(doc(db, 'customers', deterministicId))
          if (detSnap && detSnap.exists()) {
            matchedDoc = { id: detSnap.id, data: detSnap.data() as Record<string, any> }
          } else {
            const snap = await getDocs(
              query(collection(db, 'customers'), where('phoneNormalized', '==', phoneNormalized))
            )
            if (!snap.empty && snap.docs[0]) {
              matchedDoc = { id: snap.docs[0].id, data: snap.docs[0].data() as Record<string, any> }
            }
          }
        }
        if (!matchedDoc && resolvedEmail) {
          const snap = await getDocs(
            query(collection(db, 'customers'), where('email', '==', resolvedEmail))
          )
          if (!snap.empty && snap.docs[0]) {
            matchedDoc = { id: snap.docs[0].id, data: snap.docs[0].data() as Record<string, any> }
          }
        }

        if (matchedDoc) {
          resolvedCustomerId = matchedDoc.id
          if (!resolvedCompany && matchedDoc.data.companyName) {
            resolvedCompany = String(matchedDoc.data.companyName)
          }
          await updateDoc(doc(db, 'customers', matchedDoc.id), {
            uid: userProfile.value.uid,
            ...(formattedPhone ? { phone: formattedPhone } : {}),
            ...(resolvedCompany ? { companyName: resolvedCompany } : {}),
            ...(resolvedEmail ? { email: resolvedEmail } : {}),
          })
        } else {
          const custId = phoneNormalized ? `cust_${phoneNormalized}` : `cust_${userProfile.value.uid}`
          await setDoc(doc(db, 'customers', custId), {
            uid: userProfile.value.uid,
            name: trimmedName,
            companyName: resolvedCompany,
            phone: formattedPhone,
            phoneNormalized,
            email: resolvedEmail,
            createdAt: new Date().toISOString(),
            createdBy: 'SELF_ONBOARDING',
          })
          resolvedCustomerId = custId
        }
      } catch {
        // Non-blocking in offline/test environments
      }
    }

    const updated: UserProfile = {
      ...baseProfile,
      ...(resolvedCompany ? { companyName: resolvedCompany } : {}),
      ...(resolvedCustomerId ? { customerId: resolvedCustomerId } : {}),
    }

    userProfile.value = updated
    saveKnownUser(updated)

    if (resolvedCompany || resolvedCustomerId) {
      try {
        await setDoc(doc(db, 'users', updated.uid), updated, { merge: true })
      } catch {
        // Non-blocking in offline/test environments
      }
    }

    loginPhase.value = 'logged-in'
    securityRole.value = resolvedUserType
    authenticatedAt.value = new Date().toISOString()
    sessionExpiresAt.value = new Date(Date.now() + DEFAULT_SESSION_DURATION_MS).toISOString()
    saveSessionToStorage(true)
  }

  function handleStorageSync(e: StorageEvent) {
    if (e.key !== LOCAL_STORAGE_SESSION_KEY) return
    if (!e.newValue && loginPhase.value === 'logged-in') {
      logout()
    } else if (e.newValue) {
      restoreSessionFromStorage()
    }
  }

  function saveSessionToStorage(trackLogin = false) {
    if (!userProfile.value || userProfile.value.isFirstTime) return
    const data: SessionData = {
      operatorId: operatorId.value,
      sessionToken: sessionToken.value,
      securityRole: securityRole.value,
      authenticatedAt: authenticatedAt.value || new Date().toISOString(),
      sessionExpiresAt: sessionExpiresAt.value || new Date(Date.now() + DEFAULT_SESSION_DURATION_MS).toISOString(),
      profile: userProfile.value,
    }
    const serialized = JSON.stringify(data)
    sessionStorage.setItem(SESSION_STORAGE_KEY, serialized)
    localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, serialized)

    if (trackLogin) {
      trackEvent('login', {
        method: data.profile.authProvider || 'google',
        role: data.securityRole,
      })
    }
  }

  function restoreSessionFromStorage(): boolean {
    try {
      const raw = sessionStorage.getItem(SESSION_STORAGE_KEY) || localStorage.getItem(LOCAL_STORAGE_SESSION_KEY)
      if (!raw) return false
      const data: SessionData = JSON.parse(raw)

      if (data && data.sessionToken && data.profile && data.profile.email) {
        const resolvedUserType = normalizeUserType(data.profile.userType, data.profile.email)
        operatorId.value = data.operatorId
        sessionToken.value = data.sessionToken
        securityRole.value = resolvedUserType
        authenticatedAt.value = data.authenticatedAt
        sessionExpiresAt.value = data.sessionExpiresAt
        userProfile.value = { ...data.profile, userType: resolvedUserType }
        loginPhase.value = 'logged-in'
        return true
      }
    } catch {
      clearStorageSession()
    }
    return false
  }

  function clearStorageSession() {
    sessionStorage.removeItem(SESSION_STORAGE_KEY)
    localStorage.removeItem(LOCAL_STORAGE_SESSION_KEY)
  }

  function logout() {
    clearStorageSession()
    setGoogleAccessToken('')
    if (auth.currentUser) signOut(auth).catch(() => {})
    userProfile.value = null
    sessionToken.value = generateRandomToken()
    loginPhase.value = 'grid'
    authenticatedAt.value = null
    sessionExpiresAt.value = null
    initGrid()
  }

  onMounted(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', handleStorageSync)
    }
  })

  onBeforeUnmount(() => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorageSync)
    }
  })

  restoreSessionFromStorage()
  if (loginPhase.value !== 'logged-in') {
    initGrid()
  }

  const unauthorizedAttempts = ref<UnauthorizedLoginAttempt[]>(loadUnauthorizedAttemptsFromStorage())

  async function logUnauthorizedLogin(payload: { email: string; uid?: string; displayName?: string; reason?: string }) {
    const attempt: UnauthorizedLoginAttempt = {
      id: 'unauth-' + Date.now() + '-' + Math.floor(1000 + Math.random() * 9000),
      email: payload.email || 'UNKNOWN_ACCOUNT',
      uid: payload.uid || 'UID_NOT_PROVIDED',
      displayName: payload.displayName || 'External Google Account',
      timestamp: new Date().toISOString(),
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown Platform',
      reason: payload.reason || 'Attempted login with non-@shadowverse.in domain Google account.',
      status: 'ACCESS_DENIED'
    }

    unauthorizedAttempts.value.unshift(attempt)

    // 1. LocalStorage Persistence
    try {
      localStorage.setItem(UNAUTHORIZED_LOGS_KEY, JSON.stringify(unauthorizedAttempts.value))
    } catch (e) {
      console.error('Failed saving unauthorized login attempt to LocalStorage:', e)
    }

    // 2. Firestore Cloud Storage Persistence ('default' database, 'unauthorized_logins' collection)
    try {
      const colRef = collection(db, 'unauthorized_logins')
      await addDoc(colRef, attempt)
    } catch (err) {
      console.warn('Firestore unauthorized login audit write handled:', err)
    }
  }

  return {
    loginPhase,
    operatorId,
    sessionToken,
    securityRole,
    authenticatedAt,
    sessionExpiresAt,
    currentRound,
    isSubmitting,
    matrix81Cells,
    roundGridNumbers,
    selectedCellIndex,
    bCellIndex,
    bCoordinate,
    bNumberInRound,
    selectCell,
    userProfile,
    googleAccessToken,
    setGoogleAccessToken,
    ensureGoogleCalendarToken,
    userType,
    isFounder,
    isFounderOrCoFounder,
    isFoundersOffice,
    canManageLeads,
    firebaseUser,
    authReady,
    isAuthenticated,
    needsOnboarding,
    unauthorizedAttempts,
    isDomainAuthorized,
    logUnauthorizedLogin,
    initGrid,
    startAuthenticateRounds,
    answerRound,
    setGoogleUser,
    completeFirstTimeOnboarding,
    logout,
    restoreSessionFromStorage,
  }
})
