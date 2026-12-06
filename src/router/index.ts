import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { trackPageView } from '../utils/analytics'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: () => import('../views/LandingView.vue'),
      meta: { guestOnly: true, title: 'Shadowverse — AI for the cameras you already own' }, // redirect to /dashboard if already logged in
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/UserDashboardView.vue'),
      meta: { requiresAuth: true, title: 'Shadowverse — Security Control Console' },
    },
    {
      path: '/dpdp',
      name: 'dpdp',
      alias: '/dpdp-act',
      component: () => import('../views/DpdpActView.vue'),
      meta: { title: 'Shadowverse — Digital Personal Data Protection Act, 2023 Hub' },
    },
    {
      path: '/dpdp-portal',
      name: 'dpdp-portal',
      component: () => import('../views/DpdpPortalView.vue'),
      meta: { title: 'Shadowverse — DPDP Privacy & Grievance Redressal Portal' },
    },
    {
      path: '/shadowwatch',
      name: 'shadowwatch',
      component: () => import('../views/ShadowWatchView.vue'),
      meta: { title: 'Shadowverse — ShadowWatch Surveillance & Compliance Platform' },
    },
    {
      path: '/shadowhops',
      name: 'shadowhops',
      component: () => import('../views/ShadowHopsView.vue'),
      meta: {
        title: 'Shadowverse — ShadowHOps Healthcare Operations & Accreditation Surveillance',
      },
    },
    {
      path: '/pricing',
      name: 'pricing',
      component: () => import('../views/PricingView.vue'),
      meta: {
        title: 'Shadowverse — On-Premise Pricing & Packages',
      },
    },
    {
      path: '/scalability/:slide?',
      name: 'scalability',
      component: () => import('../views/LandingView.vue'),
      meta: { title: 'Shadowverse — Scalability Architecture' },
    },
    {
      // Former paths. Kept so existing links and bookmarks still resolve, with
      // the slide preserved rather than dropped.
      path: '/pitch-slides/:slide?',
      redirect: (to) => ({ name: 'scalability', params: to.params }),
    },
    {
      path: '/cctv-presentation/:slide?',
      redirect: (to) => ({ name: 'scalability', params: to.params }),
    },
    {
      // Catch-all 404 → home
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to) {
    if (to.hash) {
      const el = document.querySelector(to.hash)
      if (el) return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

router.beforeEach(async (to) => {
  const authStore = useAuthStore()
  await authStore.authReady
  const authed = authStore.isAuthenticated

  // Protect dashboard route requiring auth
  if (to.meta.requiresAuth && !authed) {
    return { name: 'landing' }
  }

  // When logged in, user only sees the dashboard
  if (authed && to.name !== 'dashboard') {
    return { name: 'dashboard' }
  }
})

router.afterEach((to) => {
  const title = (to.meta.title as string) || 'Shadowverse — The Eye That Never Blinks'
  document.title = title
  trackPageView(to.fullPath, title)
})

export default router
