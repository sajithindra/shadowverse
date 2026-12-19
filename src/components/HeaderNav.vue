<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import lottie from 'lottie-web/build/player/lottie_light'
import logoData from '../assets/logo.json'
import { THEME } from '../utils/theme'

const emit = defineEmits(['openSignIn', 'openDpdpPortal'])
const router = useRouter()
const route = useRoute()

const scrolled = ref(false)

/** Nav destinations for the platform. */
const navLinks = [
  { id: 'pricing', label: 'PRICING', accent: THEME.cyan, to: '/pricing' },
  { id: 'dpdp-act', label: 'DPDP ACT 2023', accent: THEME.indigo, to: '/dpdp' },
]

const productItems = [
  { id: 'shadowverse', label: 'SHADOWVERSE', subtitle: 'Sovereign Edge Data Center', icon: 'dns', accent: THEME.blue, to: '/shadowverse' },
  { id: 'shadowwatch', label: 'SHADOWWATCH', subtitle: 'Enterprise & Retail', icon: 'visibility', accent: THEME.cyan, to: '/shadowwatch' },
  { id: 'shadowhops', label: 'SHADOWHOPS', subtitle: 'Hospitals & Healthcare', icon: 'local_hospital', accent: THEME.teal, to: '/shadowhops' },
  { id: 'shadowvision', label: 'SHADOWVISION AI', subtitle: 'Autonomous Vision Agents', icon: 'smart_toy', accent: THEME.indigo, to: '/shadowvision' },
]

const productsMenuOpen = ref(false)
const productsDropdownRef = ref<HTMLElement | null>(null)

/** Section currently under the header, for the nav's you-are-here state. */
const activeSection = ref<string>('')
let sectionObserver: IntersectionObserver | null = null

/** How far the page has been scrolled, 0-100, for the progress rule. */
const scrollProgress = ref(0)
const showBackToTop = ref(false)
const mobileMenuOpen = ref(false)
const navLogoRef = ref<HTMLElement | null>(null)
let navLogoAnim: any = null

function onScroll() {
  scrolled.value = window.scrollY > 15

  const doc = document.documentElement
  const scrollable = doc.scrollHeight - doc.clientHeight
  scrollProgress.value = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0
  showBackToTop.value = window.scrollY > window.innerHeight
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

// Lock body scroll when mobile menu is open to prevent background scrolling
watch(mobileMenuOpen, (isOpen) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

function handleNav(dest: string) {
  closeMobileMenu()
  if (dest === '/shadowverse' || dest === '/#shadowverse') {
    if (route.path !== '/shadowverse') {
      router.push('/shadowverse')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }
  if (dest === '/shadowwatch' || dest === '/#shadowwatch') {
    if (route.path !== '/shadowwatch') {
      router.push('/shadowwatch')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }
  if (dest === '/shadowhops' || dest === '/#shadowhops') {
    if (route.path !== '/shadowhops') {
      router.push('/shadowhops')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }
  if (dest === '/shadowvision' || dest === '/#shadowvision') {
    if (route.path !== '/shadowvision') {
      router.push('/shadowvision')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }
  if (dest === '/dpdp' || dest === '/dpdp-act' || dest === '/#dpdp-act' || dest === '/#dpdp') {
    if (route.path !== '/dpdp') {
      router.push('/dpdp')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }
  if (dest === '/dpdp-portal' || dest === '/#dpdp-portal') {
    if (route.path !== '/dpdp-portal') {
      router.push('/dpdp-portal')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }

  const sectionId = dest.replace('/#', '').replace('#', '')
  if (route.path === '/' || route.path === '') {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      return
    }
  }
  router.push(dest.startsWith('/') ? dest : `/${dest}`)
}

function isLinkActive(link: (typeof navLinks)[number]) {
  if (link.to && (route.path === link.to || (link.to === '/dpdp' && route.path === '/dpdp-act'))) return true
  if (route.path === '/' && activeSection.value === link.id && !link.to) return true
  return false
}

function handleSignIn() {
  productsMenuOpen.value = false
  closeMobileMenu()
  emit('openSignIn')
}

function handleDocumentClick(e: MouseEvent) {
  if (productsDropdownRef.value && !productsDropdownRef.value.contains(e.target as Node)) {
    productsMenuOpen.value = false
  }
}

function handleDocumentKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    productsMenuOpen.value = false
    mobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('keydown', handleDocumentKeydown)
  onScroll()

  sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) activeSection.value = entry.target.id
      }
    },
    { rootMargin: '-96px 0px -65% 0px', threshold: 0 },
  )
  for (const link of navLinks) {
    const el = document.getElementById(link.id)
    if (el) sectionObserver.observe(el)
  }
  if (navLogoRef.value) {
    navLogoAnim = lottie.loadAnimation({
      container: navLogoRef.value,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: logoData,
      rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
    })
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('keydown', handleDocumentKeydown)
  sectionObserver?.disconnect()
  if (navLogoAnim) navLogoAnim.destroy()
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex items-center justify-between px-4 sm:px-6 lg:px-10 h-16 md:h-20 max-w-full bg-canvas border-b border-border-subtle"
  >
    <!-- Top 2px Sovereign Brand Accent Line -->
    <div class="sv-modal-accent opacity-80"></div>

    <!-- Brand Logo & Title -->
    <div
      class="flex items-center gap-2 sm:gap-3 cursor-pointer group shrink-0"
      @click="router.push('/')"
      title="Shadowverse Sovereign Vision AI Platform"
    >
      <div class="relative flex items-center justify-center shrink-0">
        <svg class="absolute w-0 h-0 pointer-events-none opacity-0" aria-hidden="true">
          <defs>
            <filter id="nav-logo-filter" color-interpolation-filters="sRGB">
              <feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 1 0 0 0 0" />
            </filter>
          </defs>
        </svg>
        <div
          ref="navLogoRef"
          class="w-7 h-7 sm:w-9 sm:h-9 transition-transform duration-300 group-hover:scale-110"
          style="filter: url(#nav-logo-filter)"
        ></div>
      </div>

      <div class="flex flex-col shrink-0">
        <div class="flex items-center gap-2">
          <span
            class="font-black tracking-[2px] sm:tracking-[4px] text-sm sm:text-base text-white uppercase leading-none group-hover:text-[#F5F7FF] transition-colors whitespace-nowrap shrink-0"
          >
            SHADOWVERSE
          </span>
        </div>
        <span
          class="text-[8px] md:text-[9px] font-mono text-[#8992AA] tracking-[1.5px] uppercase mt-0.5 hidden sm:block"
        >
          SOVEREIGN VISION AI
        </span>
      </div>
    </div>

    <!-- Desktop Navigation Links -->
    <nav
      class="hidden xl:flex items-center gap-5 2xl:gap-8 whitespace-nowrap font-mono text-[11px] tracking-[1.5px] uppercase"
    >
      <!-- Products Dropdown -->
      <div ref="productsDropdownRef" class="relative">
        <button
          type="button"
          @click="productsMenuOpen = !productsMenuOpen"
          class="pb-1 border-b-2 transition-[color,border-color] duration-200 cursor-pointer font-bold inline-flex items-center gap-1 uppercase"
          :class="route.path === '/shadowverse' || route.path === '/shadowwatch' || route.path === '/shadowhops' || route.path === '/shadowvision' || productsMenuOpen ? 'text-white border-[#38BDF8]' : 'text-[#B8C0D9] hover:text-white border-transparent'"
          :aria-expanded="productsMenuOpen"
        >
          <span>PRODUCTS</span>
          <span class="material-symbols-outlined text-sm transition-transform duration-150" :class="{ 'rotate-180': productsMenuOpen }">expand_more</span>
        </button>

        <div
          v-if="productsMenuOpen"
          class="absolute left-0 top-full mt-3 w-64 bg-[#0A0A0C] border border-[#38BDF8]/50 shadow-2xl z-50 divide-y divide-[#26262C]"
        >
          <a
            v-for="prod in productItems"
            :key="prod.id"
            :href="prod.to"
            @click.prevent="productsMenuOpen = false; handleNav(prod.to)"
            class="p-3.5 flex items-center gap-3 hover:bg-[#17171B] transition-colors cursor-pointer"
            :class="{ 'bg-[#17171B]': route.path === prod.to }"
          >
            <span class="material-symbols-outlined text-lg shrink-0" :style="{ color: prod.accent }">{{ prod.icon }}</span>
            <div class="min-w-0">
              <div class="font-bold text-xs text-[#F5F7FF]">{{ prod.label }}</div>
              <div class="text-[10px] font-sans normal-case tracking-normal text-[#8992AA]">{{ prod.subtitle }}</div>
            </div>
          </a>
        </div>
      </div>

      <a
        v-for="link in navLinks"
        :key="link.id"
        :href="link.to || `/#${link.id}`"
        @click.prevent="productsMenuOpen = false; handleNav(link.to || `/#${link.id}`)"
        class="pb-1 border-b-2 transition-[color,border-color] duration-200 cursor-pointer font-bold"
        :class="isLinkActive(link) ? 'text-white' : 'text-[#F5F7FF] hover:text-white'"
        :style="{ borderBottomColor: isLinkActive(link) ? link.accent : 'transparent' }"
        :aria-current="isLinkActive(link) ? 'true' : undefined"
      >
        {{ link.label }}
      </a>
    </nav>

    <!-- Action Buttons & Mobile Hamburger Button -->
    <div class="flex items-center gap-2 sm:gap-3 shrink-0">
      <button
        @click="handleSignIn"
        class="hidden sm:flex px-3 py-1.5 md:px-5 md:py-2 bg-[#F5F7FF] border border-[#F5F7FF] hover:bg-[#F5F7FF] text-[#101012] font-mono text-[10px] md:text-xs font-bold tracking-widest transition-all duration-200 shadow-md cursor-pointer items-center justify-center min-h-[36px]"
      >
        SIGN IN
      </button>

      <!-- Touch-Friendly Mobile Menu Toggle Button -->
      <button
        @click="toggleMobileMenu"
        :aria-expanded="mobileMenuOpen"
        class="xl:hidden p-2 text-white border border-[#26262C] bg-[#101012] hover:border-[#F5F7FF] transition-[border-color,transform] duration-200 cursor-pointer flex items-center justify-center min-w-[38px] min-h-[38px] active:scale-95"
        aria-label="Toggle Navigation Menu"
      >
        <span v-if="!mobileMenuOpen" class="material-symbols-outlined text-xl text-white">menu</span>
        <span v-else class="material-symbols-outlined text-xl text-[#F5F7FF]">close</span>
      </button>
    </div>

    <!-- Mobile Backdrop Overlay -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="mobileMenuOpen"
        class="xl:hidden fixed inset-0 bg-black/80 z-40 top-16 md:top-20"
        @click="closeMobileMenu"
      ></div>
    </transition>

    <!-- Mobile Drawer Overlay Menu -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="mobileMenuOpen"
        class="xl:hidden absolute top-full left-0 right-0 z-50 bg-[#0A0A0C] border-b border-[#F5F7FF]/40 shadow-2xl px-4 sm:px-6 py-5 flex flex-col gap-3 font-mono text-xs max-h-[calc(100vh-4.5rem)] overflow-y-auto"
      >
        <div class="flex items-center justify-between pb-2.5 border-b border-[#26262C]">
          <span class="text-[10px] text-[#F5F7FF] font-bold tracking-widest">
            PLATFORM NAVIGATION
          </span>
          <span class="text-[10px] text-[#F5F7FF]">
            SHADOWVERSE
          </span>
        </div>

        <nav class="flex flex-col gap-2 uppercase tracking-wider">
          <a
            href="/shadowverse"
            @click.prevent="handleNav('/shadowverse')"
            class="p-3 bg-[#101012] border border-[#26262C] text-[#F5F7FF] hover:text-white hover:border-[#60A5FA] transition-all flex items-center justify-between cursor-pointer"
            :class="{ '!border-[#60A5FA] !text-white bg-[#60A5FA]/10': route.path === '/shadowverse' }"
          >
            <span class="font-bold">SHADOWVERSE</span>
            <span class="text-[10px] text-[#60A5FA]">EDGE DATA CENTER</span>
          </a>

          <a
            href="/shadowwatch"
            @click.prevent="handleNav('/shadowwatch')"
            class="p-3 bg-[#101012] border border-[#26262C] text-[#F5F7FF] hover:text-white hover:border-[#38BDF8] transition-all flex items-center justify-between cursor-pointer"
            :class="{ '!border-[#38BDF8] !text-white bg-[#38BDF8]/10': route.path === '/shadowwatch' }"
          >
            <span class="font-bold">SHADOWWATCH</span>
            <span class="text-[10px] text-[#38BDF8]">ENTERPRISE & THEFT</span>
          </a>

          <a
            href="/shadowhops"
            @click.prevent="handleNav('/shadowhops')"
            class="p-3 bg-[#101012] border border-[#26262C] text-[#F5F7FF] hover:text-white hover:border-[#2DD4BF] transition-all flex items-center justify-between cursor-pointer"
            :class="{ '!border-[#2DD4BF] !text-white bg-[#2DD4BF]/10': route.path === '/shadowhops' }"
          >
            <span class="font-bold">SHADOWHOPS</span>
            <span class="text-[10px] text-[#2DD4BF]">HEALTHCARE & NABH</span>
          </a>

          <a
            href="/shadowvision"
            @click.prevent="handleNav('/shadowvision')"
            class="p-3 bg-[#101012] border border-[#26262C] text-[#F5F7FF] hover:text-white hover:border-[#A5B4FC] transition-all flex items-center justify-between cursor-pointer"
            :class="{ '!border-[#A5B4FC] !text-white bg-[#A5B4FC]/10': route.path === '/shadowvision' }"
          >
            <span class="font-bold">SHADOWVISION AI</span>
            <span class="text-[10px] text-[#A5B4FC]">AUTONOMOUS AGENTS</span>
          </a>

          <a
            href="/#products-suite"
            @click.prevent="handleNav('/#products-suite')"
            class="p-3 bg-[#101012] border border-[#26262C] text-[#F5F7FF] hover:text-white hover:border-[#60A5FA] transition-all flex items-center justify-between cursor-pointer"
          >
            <span class="font-bold">PRODUCTS</span>
            <span class="text-[10px] text-[#8992AA]">OVERVIEW</span>
          </a>

          <a
            href="/pricing"
            @click.prevent="handleNav('/pricing')"
            class="p-3 bg-[#101012] border border-[#26262C] text-[#F5F7FF] hover:text-white hover:border-[#38BDF8] transition-all flex items-center justify-between cursor-pointer"
            :class="{ '!border-[#38BDF8] !text-white bg-[#38BDF8]/10': route.path === '/pricing' }"
          >
            <span class="font-bold">PRICING</span>
            <span class="text-[10px] text-[#38BDF8]">PLANS &amp; BUNDLES</span>
          </a>

          <a
            href="/dpdp"
            @click.prevent="handleNav('/dpdp')"
            class="p-3 bg-[#101012] border border-[#26262C] text-[#F5F7FF] hover:text-white hover:border-[#A5B4FC] transition-all flex items-center justify-between cursor-pointer"
            :class="{ '!border-[#A5B4FC] !text-white bg-[#A5B4FC]/10': route.path === '/dpdp' || route.path === '/dpdp-act' }"
          >
            <span class="font-bold">DPDP ACT 2023</span>
            <span class="text-[10px] text-[#A5B4FC]">HOSPITAL HUB & STATUTE</span>
          </a>
        </nav>

        <div class="pt-3 border-t border-[#26262C] flex flex-col gap-2.5">
          <button
            @click="handleSignIn"
            class="industrial-btn industrial-btn-primary w-full py-3 text-center text-xs font-bold shadow-lg cursor-pointer"
          >
            SIGN IN
          </button>
        </div>
      </div>
    </transition>

    <!-- Reading progress rule -->
    <div class="absolute left-0 right-0 bottom-0 h-0.5 bg-transparent" aria-hidden="true">
      <div
        class="h-full bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#2DD4BF] transition-[width] duration-150 ease-out"
        :style="{ width: `${scrollProgress}%` }"
      ></div>
    </div>
  </header>

  <!-- Back to top -->
  <button
    v-show="showBackToTop"
    @click="scrollToTop"
    class="fixed bottom-16 xl:bottom-5 right-4 xl:right-5 z-30 w-11 h-11 flex items-center justify-center bg-[#0A0A0C] border border-[#34343C] text-[#F5F7FF] hover:text-white hover:border-[#F5F7FF] transition-colors shadow-xl cursor-pointer"
    title="Back to top"
    aria-label="Back to top"
  >
    <span class="material-symbols-outlined text-xl">arrow_upward</span>
  </button>
</template>
