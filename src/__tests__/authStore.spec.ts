import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useAuthStore } from '../stores/authStore'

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
  signInWithPopup: vi.fn(),
  GoogleAuthProvider: { credentialFromResult: vi.fn(() => null) },
}))

vi.mock('firebase/firestore', () => ({
  collection: vi.fn(),
  addDoc: vi.fn(() => Promise.resolve({ id: 'cust-1' })),
  doc: vi.fn(),
  getDoc: vi.fn(() => Promise.resolve({ exists: () => false })),
  getDocs: vi.fn(() => Promise.resolve({ empty: true, docs: [] })),
  setDoc: vi.fn(() => Promise.resolve()),
  updateDoc: vi.fn(() => Promise.resolve()),
  query: vi.fn(),
  where: vi.fn(),
}))

describe('authStore customer & org user types', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    sessionStorage.clear()
  })

  it('allows any Google email to log in as CUSTOMER by default', async () => {
    const store = useAuthStore()
    store.firebaseUser = { email: 'alice@gmail.com', uid: 'uid-alice' } as any

    await store.setGoogleUser({
      uid: 'uid-alice',
      email: 'alice@gmail.com',
      displayName: 'Alice',
    })

    expect(store.needsOnboarding).toBe(true)
    expect(store.userType).toBe('CUSTOMER')
    expect(store.isFounderOrCoFounder).toBe(false)

    await store.completeFirstTimeOnboarding('Alice Customer', '+91 98765 43210')

    expect(store.isAuthenticated).toBe(true)
    expect(store.userType).toBe('CUSTOMER')
    expect(store.isFounderOrCoFounder).toBe(false)
    expect(store.userProfile?.phone).toBe('+91 9876543210')
  })

  it('restores a CUSTOMER session from storage regardless of email domain', async () => {
    const store = useAuthStore()
    store.firebaseUser = { email: 'bob@company.com', uid: 'uid-bob' } as any

    await store.setGoogleUser(
      { uid: 'uid-bob', email: 'bob@company.com', displayName: 'Bob' },
      true
    )

    expect(store.isAuthenticated).toBe(true)
    expect(store.userType).toBe('CUSTOMER')

    // Re-create store and restore from storage
    setActivePinia(createPinia())
    const restored = useAuthStore()
    restored.firebaseUser = { email: 'bob@company.com', uid: 'uid-bob' } as any

    expect(restored.restoreSessionFromStorage()).toBe(true)
    expect(restored.isAuthenticated).toBe(true)
    expect(restored.userType).toBe('CUSTOMER')
  })

  it('recognizes FOUNDER and CO_FOUNDER roles when persisted', async () => {
    localStorage.setItem(
      'shadowverse_known_users',
      JSON.stringify({
        'uid-founder': {
          uid: 'uid-founder',
          email: 'founder@shadowverse.in',
          fullName: 'Founder One',
          phone: '+91 90000 00001',
          userType: 'FOUNDER',
          isFirstTime: false,
          authProvider: 'google.com',
        },
      })
    )

    const store = useAuthStore()
    store.firebaseUser = { email: 'founder@shadowverse.in', uid: 'uid-founder' } as any

    await store.setGoogleUser({
      uid: 'uid-founder',
      email: 'founder@shadowverse.in',
      displayName: 'Founder One',
    })

    expect(store.isAuthenticated).toBe(true)
    expect(store.userType).toBe('FOUNDER')
    expect(store.isFounderOrCoFounder).toBe(true)
  })

  it('automatically assigns FOUNDER role when sajith@shadowverse.in logs in', async () => {
    const store = useAuthStore()
    store.firebaseUser = { email: 'sajith@shadowverse.in', uid: 'uid-sajith' } as any

    await store.setGoogleUser({
      uid: 'uid-sajith',
      email: 'Sajith@Shadowverse.in',
      displayName: 'Sajithindra',
    })

    expect(store.userType).toBe('FOUNDER')
    expect(store.isFounderOrCoFounder).toBe(true)

    await store.completeFirstTimeOnboarding('Sajithindra', '+91 98765 00001')

    expect(store.isAuthenticated).toBe(true)
    expect(store.userType).toBe('FOUNDER')
    expect(store.isFounderOrCoFounder).toBe(true)
  })

  it('recognizes FOUNDERS_OFFICE role with canManageLeads but not isFounderOrCoFounder', async () => {
    localStorage.setItem(
      'shadowverse_known_users',
      JSON.stringify({
        'uid-fo': {
          uid: 'uid-fo',
          email: 'marketing@shadowverse.in',
          fullName: 'Founders Office',
          phone: '+91 90000 00002',
          userType: 'FOUNDERS_OFFICE',
          isFirstTime: false,
          authProvider: 'google.com',
        },
      })
    )

    const store = useAuthStore()
    store.firebaseUser = { email: 'marketing@shadowverse.in', uid: 'uid-fo' } as any

    await store.setGoogleUser({
      uid: 'uid-fo',
      email: 'marketing@shadowverse.in',
      displayName: 'Founders Office',
    })

    expect(store.isAuthenticated).toBe(true)
    expect(store.userType).toBe('FOUNDERS_OFFICE')
    expect(store.isFoundersOffice).toBe(true)
    expect(store.canManageLeads).toBe(true)
    expect(store.isFounderOrCoFounder).toBe(false)
    expect(store.isFounder).toBe(false)
  })
})
