import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { trackPageView } from '../utils/analytics'

const SITE_URL = 'https://shadowverseprocess.web.app'
const DEFAULT_DESCRIPTION =
  'Your cameras record everything but nobody watches them. Shadowverse spots theft, unsafe work and people where they should not be, the moment it happens — on a server in your own building.'

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(url: string) {
  if (typeof document === 'undefined') return
  let link = document.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', url)
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: () => import('../views/LandingView.vue'),
      meta: {
        guestOnly: true,
        title: 'Shadowverse — AI for the cameras you already own',
        description: DEFAULT_DESCRIPTION,
        keywords:
          'CCTV AI, on-premise video AI, theft detection, workplace safety, retail security, ShadowWatch, ShadowVision, multi-branch CCTV',
      }, // redirect to /dashboard if already logged in
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/UserDashboardView.vue'),
      meta: {
        requiresAuth: true,
        noIndex: true,
        title: 'Shadowverse — Security Control Console',
      },
    },
    {
      path: '/dpdp',
      name: 'dpdp',
      alias: '/dpdp-act',
      component: () => import('../views/DpdpActView.vue'),
      meta: {
        title: 'Digital Personal Data Protection Act, 2023 Guide — Shadowverse',
        description:
          'Plain-English guide to India’s Digital Personal Data Protection Act, 2023 across hospitals, hotels, enterprises and websites — with 44 sections, 23 rules, penalties and ready templates.',
        keywords:
          'DPDP Act 2023, Digital Personal Data Protection Act India, DPDP compliance, DPDP penalties 250 crore, data fiduciary obligations',
      },
    },
    {
      path: '/dpdp-portal',
      name: 'dpdp-portal',
      component: () => import('../views/DpdpPortalView.vue'),
      meta: {
        title: 'DPDP Privacy & Grievance Redressal Portal — Shadowverse',
        description:
          'Submit data principal rights requests, consent withdrawals, or privacy grievances under India’s DPDP Act 2023.',
      },
    },
    {
      path: '/shadowverse',
      name: 'shadowverse',
      component: () => import('../views/ShadowVerseView.vue'),
      meta: {
        title: 'ShadowVerse — Sovereign Edge Data Center (EDC) Powered by FOSS | Shadowverse',
        description:
          'ShadowVerse is a client-owned Edge Data Center (EDC) powered by FOSS tools — easy to manage, use and adapt, solving data sovereignty and DPDP Act 2023 compliance without the cloud.',
        keywords:
          'ShadowVerse, Edge Data Center, EDC India, data sovereignty, FOSS surveillance infrastructure, on-premise GPU server, DPDP Act 2023',
      },
    },
    {
      path: '/shadowwatch',
      name: 'shadowwatch',
      component: () => import('../views/ShadowWatchView.vue'),
      meta: {
        title: 'ShadowWatch — GPU-Accelerated On-Premise CMS & Video DPU | Shadowverse',
        description:
          'Unlimited hardware-bound RTSP CMS and GPU-accelerated Data Processing Unit with Logic Lock zero-trust auth, DPDP Act 2023 compliance, and one-time perpetual licensing starting at ₹1,00,000.',
        keywords:
          'ShadowWatch, on-premise VMS, unlimited RTSP CMS, GPU video DPU, DPDP compliant CCTV, Logic Lock, perpetual VMS license India',
      },
    },
    {
      path: '/shadowhops',
      name: 'shadowhops',
      component: () => import('../views/ShadowHopsView.vue'),
      meta: {
        title: 'ShadowHOps — Hospital Operations & NABH Compliance Surveillance | Shadowverse',
        description:
          'On-premise hospital operations and patient safety video intelligence for ICUs, OTs, pharmacies and multi-branch healthcare campuses with zero cloud uploads.',
        keywords:
          'ShadowHOps, hospital CCTV AI, healthcare surveillance India, NABH compliance, ICU monitoring, DPDP hospital compliance',
      },
    },
    {
      path: '/shadowvision',
      name: 'shadowvision',
      component: () => import('../views/ShadowVisionView.vue'),
      meta: {
        title: 'ShadowVision AI — Autonomous Vision AI Agents | Shadowverse',
        description:
          'Autonomous decision-making Vision AI agents that observe, decide, and act on your CCTV feeds locally — ₹7,000/camera/year for small industries or ₹10,00,000/EDC/year.',
        keywords:
          'ShadowVision AI, autonomous vision AI agents, CCTV AI agent India, on-premise video AI pricing, industrial safety AI',
      },
    },
    {
      path: '/pricing',
      name: 'pricing',
      component: () => import('../views/PricingView.vue'),
      meta: {
        title: 'ShadowWatch Pricing & Plans (₹1L–₹15L One-Time) — Shadowverse',
        description:
          'Compare all 4 ShadowWatch perpetual license tiers: Essential (₹1L), Sovereign Compliance (₹5L), Connected Access (₹10L) and Full Facility BMS (₹15L) with free lifetime remote support.',
        keywords:
          'ShadowWatch pricing, on-premise VMS cost India, perpetual CCTV software license, zero AMC surveillance',
      },
    },
    {
      path: '/scalability/:slide?',
      name: 'scalability',
      component: () => import('../views/LandingView.vue'),
      meta: {
        title: 'Shadowverse — Scalability Architecture',
        description:
          'Scale from a single edge server to 12,000+ RTSP camera streams with GPU acceleration and zero cloud bandwidth fees.',
      },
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
  const title = (to.meta.title as string) || 'Shadowverse — AI for the cameras you already own'
  const description = (to.meta.description as string) || DEFAULT_DESCRIPTION
  const canonicalUrl = `${SITE_URL}${to.path === '/' ? '/' : to.path}`

  document.title = title
  setMetaTag('name', 'description', description)
  if (to.meta.keywords) {
    setMetaTag('name', 'keywords', to.meta.keywords as string)
  }
  setMetaTag(
    'name',
    'robots',
    to.meta.noIndex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  )
  setCanonical(canonicalUrl)

  setMetaTag('property', 'og:title', title)
  setMetaTag('property', 'og:description', description)
  setMetaTag('property', 'og:url', canonicalUrl)
  setMetaTag('name', 'twitter:title', title)
  setMetaTag('name', 'twitter:description', description)

  trackPageView(to.fullPath, title)
})

export default router
