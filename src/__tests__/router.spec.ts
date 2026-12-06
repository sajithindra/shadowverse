import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import router from '../router'
import { useAuthStore } from '../stores/authStore'

vi.mock('firebase/auth', async (importOriginal) => {
  const actual = await importOriginal<typeof import('firebase/auth')>()
  return {
    ...actual,
    onAuthStateChanged: vi.fn(),
    signOut: vi.fn(() => Promise.resolve()),
  }
})

vi.mock('lottie-web/build/player/lottie_light', () => ({
  default: {
    loadAnimation: () => ({
      destroy: vi.fn(),
    }),
  },
}))

describe('Router Configuration', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })
  it('registers the /shadowwatch route with correct metadata', () => {
    const route = router.getRoutes().find((r) => r.path === '/shadowwatch')
    expect(route).toBeDefined()
    expect(route?.name).toBe('shadowwatch')
    expect(route?.meta?.title).toContain('ShadowWatch')
  })

  it('registers the /shadowhops route with correct metadata', () => {
    const route = router.getRoutes().find((r) => r.path === '/shadowhops')
    expect(route).toBeDefined()
    expect(route?.name).toBe('shadowhops')
    expect(route?.meta?.title).toContain('ShadowHOps')
  })

  it('registers the /dpdp route with correct metadata and /dpdp-act alias', () => {
    const route = router.getRoutes().find((r) => r.path === '/dpdp')
    expect(route).toBeDefined()
    expect(route?.name).toBe('dpdp')
    expect(route?.meta?.title).toContain('Digital Personal Data Protection Act')

    const aliasResolution = router.resolve('/dpdp-act')
    expect(aliasResolution.name).toBe('dpdp')
  })

  it('navigates to /shadowhops correctly', async () => {
    await router.push('/shadowhops')
    expect(router.currentRoute.value.path).toBe('/shadowhops')
  })

  it('redirects authenticated users from public pages to /dashboard', async () => {
    const authStore = useAuthStore()
    authStore.firebaseUser = { email: 'alice@gmail.com', uid: 'uid-alice' } as any
    await authStore.setGoogleUser({ uid: 'uid-alice', email: 'alice@gmail.com', displayName: 'Alice' }, true)

    await router.push('/shadowwatch')
    expect(router.currentRoute.value.path).toBe('/dashboard')
  })
})
