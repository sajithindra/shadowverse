<script setup lang="ts">
import { defineAsyncComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import ContactBar from '../components/ContactBar.vue'
import FooterSection from '../components/FooterSection.vue'
import HeaderNav from '../components/HeaderNav.vue'
import IndustrialToast from '../components/IndustrialToast.vue'
import { createBladeServerTower, createFloor, type BladeTower } from '../three/hardware'
import { createStage, type Stage } from '../three/stage'

const PrivacyPolicyModal = defineAsyncComponent(() => import('../components/PrivacyPolicyModal.vue'))
const TermsModal = defineAsyncComponent(() => import('../components/TermsModal.vue'))
const DpdpPortalModal = defineAsyncComponent(() => import('../components/DpdpPortalModal.vue'))
const GoogleSignInModal = defineAsyncComponent(() => import('../components/GoogleSignInModal.vue'))
const ScalabilityModal = defineAsyncComponent(() => import('../components/ScalabilityModal.vue'))

const router = useRouter()

const showSignInModal = ref(false)
const showPrivacyModal = ref(false)
const showTermsModal = ref(false)
const showDpdpPortalModal = ref(false)
const showScalabilityModal = ref(false)

// ── 3D EDGE DATA CENTER (EDC) VIEWER STATE ──
const edcCanvasMount = ref<HTMLElement | null>(null)
const gpuLoad = ref(0.65)
const autoRotate = ref(true)
const webglUnavailable = ref(false)
const activeLayerId = ref<string>('shadowverse')

interface StackLayerSpec {
  id: string
  level: string
  title: string
  subtitle: string
  accent: string
  hex: number
  y: number
  icon: string
}

// Ordered top-to-bottom for visual stack display (y coordinates rise bottom-to-top in 3D)
const stackLayers: StackLayerSpec[] = [
  {
    id: 'apps',
    level: 'LAYER 05 · TOP',
    title: 'ShadowHOps / ShadowWatch',
    subtitle: 'Industry applications for hospitals (NABH, ICU/OT safety) & enterprises (retail, BMS, biometrics, DPDP).',
    accent: '#2DD4BF',
    hex: 0x2dd4bf,
    y: 12.6,
    icon: 'apps',
  },
  {
    id: 'agents',
    level: 'LAYER 04',
    title: 'AI Agents (ShadowVision AI)',
    subtitle: 'Autonomous decision-making Vision AI agents that observe, reason, decide, and execute actions locally.',
    accent: '#A5B4FC',
    hex: 0xa5b4fc,
    y: 10.8,
    icon: 'smart_toy',
  },
  {
    id: 'shadowverse',
    level: 'LAYER 03',
    title: 'ShadowVerse',
    subtitle: 'Sovereign platform managing multiple EDCs — DPU runtime, MediaMTX RTSP ingestion, Logic Lock zero-trust auth & DPDP SHA-256 audit ledger.',
    accent: '#60A5FA',
    hex: 0x60a5fa,
    y: 9.0,
    icon: 'shield_lock',
  },
  {
    id: 'microcloud',
    level: 'LAYER 02',
    title: 'Micro Cloud (FOSS)',
    subtitle: 'On-premise FOSS container orchestration (Linux, Docker/K8s, isolated camera/IoT VLANs) with zero cloud egress.',
    accent: '#38BDF8',
    hex: 0x38bdf8,
    y: 7.2,
    icon: 'cloud_done',
  },
  {
    id: 'servers',
    level: 'LAYER 01 · BASE',
    title: 'Multiple Servers (Edge Data Center)',
    subtitle: 'A maximum of 3–5 client-owned on-premise GPU servers managed together like a cloud inside your building.',
    accent: '#E5B869',
    hex: 0xe5b869,
    y: 3.2,
    icon: 'dns',
  },
]

const projectedLabels = ref<Record<string, { x: number; y: number; visible: boolean }>>({})

let stage: Stage | null = null
let controls: OrbitControls | null = null
let towers: BladeTower[] = []
const layerPlanes: Record<string, { fill: THREE.MeshBasicMaterial; edge: THREE.LineBasicMaterial }> = {}
let rafId = 0

function setTowerLoad(val: number) {
  towers.forEach((t) => t.cards.forEach((c) => c.setLoad(val)))
}

function updateLayerHighlights() {
  for (const layer of stackLayers) {
    const plane = layerPlanes[layer.id]
    if (!plane) continue
    const isActive = activeLayerId.value === layer.id
    plane.fill.opacity = isActive ? 0.32 : 0.11
    plane.edge.opacity = isActive ? 1.0 : 0.45
  }
}

function initEdc3D() {
  const mount = edcCanvasMount.value
  if (!mount) return
  try {
    stage = createStage(mount, { fov: 42, fogDensity: 0.011, shadows: true, shadowExtent: 30 })
    stage.camera.position.set(16, 12.5, 19)

    const floor = createFloor(90, 0x38bdf8, 0x26262c)
    stage.scene.add(floor)

    // Layer 1 (Base): Multiple GPU Blade Servers side-by-side
    const serverOffsets = [-5.2, 0, 5.2]
    towers = serverOffsets.map((xPos) => {
      const t = createBladeServerTower(0x38bdf8, 6)
      t.group.position.set(xPos, 0, 0)
      stage!.scene.add(t.group)
      return t
    })
    setTowerLoad(gpuLoad.value)

    // Layers 2-5: Stacked translucent architectural planes above the servers
    const planeGeo = new THREE.BoxGeometry(15.5, 0.32, 5.2)
    const edgeGeo = new THREE.EdgesGeometry(planeGeo)

    for (const layer of stackLayers) {
      if (layer.id === 'servers') continue
      const fillMat = new THREE.MeshBasicMaterial({
        color: layer.hex,
        transparent: true,
        opacity: activeLayerId.value === layer.id ? 0.32 : 0.11,
        depthWrite: false,
      })
      const mesh = new THREE.Mesh(planeGeo, fillMat)
      mesh.position.set(0, layer.y, 0)

      const edgeMat = new THREE.LineBasicMaterial({
        color: layer.hex,
        transparent: true,
        opacity: activeLayerId.value === layer.id ? 1.0 : 0.45,
      })
      const wireframe = new THREE.LineSegments(edgeGeo, edgeMat)
      mesh.add(wireframe)

      stage.scene.add(mesh)
      layerPlanes[layer.id] = { fill: fillMat, edge: edgeMat }
    }

    const keyLight = new THREE.DirectionalLight(0xf5f7ff, 2.2)
    keyLight.position.set(12, 22, 14)
    keyLight.castShadow = true
    stage.scene.add(keyLight)

    const rimLight = new THREE.PointLight(0x2dd4bf, 18, 36)
    rimLight.position.set(-10, 10, -10)
    stage.scene.add(rimLight)

    controls = new OrbitControls(stage.camera, stage.renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.enablePan = false
    controls.minDistance = 12
    controls.maxDistance = 32
    controls.maxPolarAngle = Math.PI / 2 - 0.05
    controls.target.set(0, 7.2, 0)
    controls.autoRotate = autoRotate.value
    controls.autoRotateSpeed = 0.85

    const projVec = new THREE.Vector3()
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      controls?.update()
      if (stage) {
        stage.renderer.render(stage.scene, stage.camera)
        const w = mount.clientWidth || 1
        const h = mount.clientHeight || 1
        const next: Record<string, { x: number; y: number; visible: boolean }> = {}
        for (const layer of stackLayers) {
          projVec.set(0, layer.y + (layer.id === 'servers' ? 0.5 : 0.35), 0).project(stage.camera)
          next[layer.id] = {
            x: (projVec.x * 0.5 + 0.5) * w,
            y: (-projVec.y * 0.5 + 0.5) * h,
            visible: projVec.z < 1,
          }
        }
        projectedLabels.value = next
      }
    }
    animate()
  } catch {
    webglUnavailable.value = true
  }
}

function handleResize() {
  stage?.resize()
}

watch(gpuLoad, (val) => {
  setTowerLoad(val)
})

watch(autoRotate, (val) => {
  if (controls) controls.autoRotate = val
})

watch(activeLayerId, () => {
  updateLayerHighlights()
})

onMounted(() => {
  initEdc3D()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  if (rafId) cancelAnimationFrame(rafId)
  controls?.dispose()
  stage?.dispose()
})

const fossAdvantages = [
  {
    title: 'Built on Proven FOSS Foundations',
    tag: 'ZERO VENDOR LOCK-IN',
    detail:
      'Powered by battle-tested Free & Open-Source Software (Linux, Docker/Kubernetes, MediaMTX, PostgreSQL, ClickHouse, WebRTC, and CUDA/CuPy) — no black-box proprietary lock-in.',
    accent: '#2DD4BF',
  },
  {
    title: 'Easy to Manage & Operate',
    tag: 'SIMPLE IT OPS',
    detail:
      'Standard container orchestration, clean REST/WebSocket APIs, and unified health telemetry mean your existing IT team can monitor and manage it without specialized consultants.',
    accent: '#38BDF8',
  },
  {
    title: 'Easy to Use for Every Team',
    tag: 'INTUITIVE CONSOLE',
    detail:
      'Sub-second WebRTC live camera grids, instant timeline lookup, and 1-click SHA-256 forensic exports give security and operations staff a zero-friction daily workflow.',
    accent: '#A5B4FC',
  },
  {
    title: 'Easy to Adapt & Extend',
    tag: 'MODULAR ARCHITECTURE',
    detail:
      'Connect any manufacturer’s RTSP camera, swap or scale GPUs anytime, and integrate with your existing HIS, ERP, HRMS, or BMS tools as your facility grows.',
    accent: '#E5B869',
  },
]

const edcVsCloudRows = [
  {
    dimension: 'Data Residency & Sovereignty',
    edc: '100% inside your building; zero external uploads',
    cloud: 'Leaves your premises to third-party data centers',
  },
  {
    dimension: 'DPDP Act 2023 & BSA Sec 63',
    edc: 'Full Data Fiduciary custody + local SHA-256 sealing',
    cloud: 'Cross-border / third-party processor compliance risk',
  },
  {
    dimension: 'Internet Dependency',
    edc: 'Runs 24/7 even if external internet goes down',
    cloud: 'Goes blind or drops frames on WAN outages',
  },
  {
    dimension: 'Bandwidth & Cloud Egress Cost',
    edc: '₹0 recurring cloud upload or storage fees',
    cloud: 'Massive ongoing fiber, egress & per-camera SaaS bills',
  },
  {
    dimension: 'Response Latency',
    edc: 'Sub-second local GPU decisions & door/alarm actions',
    cloud: 'Round-trip upload lag delays critical alerts',
  },
  {
    dimension: 'Adaptability & Lock-In',
    edc: 'Powered by open FOSS tools; any RTSP camera works',
    cloud: 'Locked to vendor-specific cameras and closed APIs',
  },
]

function handleOpenScalability() {
  router.push('/scalability/1')
}
</script>

<template>
  <div class="sv-page flex flex-col">
    <HeaderNav
      @openDpdpPortal="showDpdpPortalModal = true"
      @openSignIn="showSignInModal = true"
    />

    <main id="main-content" class="flex-1 pt-18 md:pt-24 pb-28 xl:pb-16">
      <!-- HERO: WHAT IS SHADOWVERSE -->
      <section class="py-10 sm:py-14 md:py-20 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#26262C] bg-gradient-to-b from-[#101012] via-[#0A0A0C] to-[#0A0A0C]">
        <div class="w-full space-y-6">
          <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
            <router-link to="/" class="text-[#8992AA] hover:text-white transition-colors">HOME</router-link>
            <span class="text-[#8992AA]">/</span>
            <span class="text-[#60A5FA] font-bold">SHADOWVERSE</span>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-1 bg-[#60A5FA]/15 border border-[#60A5FA]/50 text-[#60A5FA] font-mono text-xs font-bold uppercase tracking-wider">
              SOVEREIGN EDGE DATA CENTER (EDC)
            </span>
            <span class="px-2.5 py-1 bg-[#2DD4BF]/15 border border-[#2DD4BF]/50 text-[#2DD4BF] font-mono text-xs font-bold uppercase tracking-wider">
              POWERED BY FOSS TOOLS
            </span>
          </div>

          <div class="space-y-3 max-w-4xl">
            <h1 class="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white tracking-tight leading-[1.08]">
              SHADOWVERSE — YOUR OWN SOVEREIGN EDGE DATA CENTER
            </h1>
            <p class="text-sm sm:text-base md:text-lg text-[#D1D7E8] leading-relaxed max-w-3xl">
              <strong class="text-white">ShadowVerse</strong> manages multiple on-premise <strong class="text-white">Edge Data Centers (EDCs)</strong> across your sites, keeping all CCTV video, AI decisions, biometrics, and facility telemetry inside your own buildings. An <strong class="text-white">Edge Data Center (EDC)</strong> is an on-premise cluster of <strong class="text-[#38BDF8]">a maximum of 3–5 servers</strong> that can be orchestrated and managed just like a cloud. Powered by <strong class="text-[#2DD4BF]">FOSS (Free &amp; Open-Source Software)</strong> tools, it is easy to manage, easy to use, and easy to adapt — giving you complete <strong class="text-white">data sovereignty</strong> without cloud dependency.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <router-link
              to="/shadowwatch"
              class="inline-flex items-center gap-2 px-5 py-3 bg-[#38BDF8] hover:bg-white text-[#0A0A0C] font-mono text-xs sm:text-sm font-black uppercase transition-colors"
            >
              <span class="material-symbols-outlined text-base">visibility</span>
              <span>EXPLORE SHADOWWATCH DPU</span>
            </router-link>
            <router-link
              to="/shadowvision"
              class="inline-flex items-center gap-2 px-5 py-3 bg-[#101012] hover:bg-[#17171B] text-white border border-[#26262C] font-mono text-xs sm:text-sm font-bold uppercase transition-colors"
            >
              <span class="material-symbols-outlined text-base text-[#A5B4FC]">smart_toy</span>
              <span>EXPLORE SHADOWVISION AI</span>
            </router-link>
          </div>
        </div>
      </section>

      <!-- INTERACTIVE 3D EDGE DATA CENTER MODEL -->
      <section class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#26262C] bg-[#0A0A0C]">
        <div class="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-7 industrial-card bg-[#101012] border border-[#26262C] overflow-hidden">
            <div class="p-3 sm:p-4 border-b border-[#26262C] flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span class="text-[#38BDF8] font-bold uppercase flex items-center gap-1.5">
                <span class="material-symbols-outlined text-base">view_in_ar</span>
                <span>3D EDGE DATA CENTER (EDC) · MULTI-SERVER STACK</span>
              </span>
              <span class="text-[#8992AA]">DRAG TO ROTATE · SCROLL TO ZOOM</span>
            </div>

            <div v-if="!webglUnavailable" class="relative w-full h-[380px] sm:h-[460px] bg-[#08080B] overflow-hidden">
              <div ref="edcCanvasMount" class="w-full h-full"></div>

              <!-- Projected 3D Layer Labels -->
              <template v-for="layer in stackLayers" :key="layer.id">
                <button
                  v-if="projectedLabels[layer.id]?.visible"
                  type="button"
                  @click="activeLayerId = layer.id"
                  class="absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 bg-[#0A0A0C]/90 border font-mono text-[10px] sm:text-xs font-bold uppercase whitespace-nowrap cursor-pointer transition-all shadow-lg"
                  :style="{
                    left: `${projectedLabels[layer.id]?.x ?? 0}px`,
                    top: `${projectedLabels[layer.id]?.y ?? 0}px`,
                    borderColor: activeLayerId === layer.id ? layer.accent : '#34343C',
                    color: activeLayerId === layer.id ? layer.accent : '#F5F7FF',
                    zIndex: activeLayerId === layer.id ? 20 : 10,
                  }"
                >
                  {{ layer.title }}
                </button>
              </template>
            </div>
            <div v-else class="w-full h-[380px] sm:h-[460px] bg-[#08080B] flex items-center justify-center p-6 text-center text-sm text-[#8992AA] font-mono">
              3D WebGL preview unavailable in this browser environment.
            </div>

            <div class="p-3 sm:p-4 border-t border-[#26262C] bg-[#101012] flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
              <label class="flex items-center gap-3 text-[#D1D7E8] flex-1 min-w-[200px]">
                <span class="uppercase font-bold text-[#2DD4BF]">GPU LOAD: {{ Math.round(gpuLoad * 100) }}%</span>
                <input
                  v-model.number="gpuLoad"
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.05"
                  class="flex-1 accent-[#38BDF8] cursor-pointer"
                />
              </label>
              <button
                type="button"
                @click="autoRotate = !autoRotate"
                class="px-3 py-1.5 border border-[#26262C] bg-[#0A0A0C] text-white hover:border-[#38BDF8] cursor-pointer uppercase font-bold"
              >
                {{ autoRotate ? 'PAUSE ROTATION' : 'AUTO ROTATE' }}
              </button>
            </div>
          </div>

          <div class="lg:col-span-5 space-y-4">
            <div class="space-y-1.5">
              <div class="section-tag text-xs font-bold text-[#38BDF8] font-mono">// SOVEREIGN 5-LAYER EDC STACK</div>
              <h2 class="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                FROM MULTIPLE SERVERS TO AUTONOMOUS APPS
              </h2>
              <p class="text-sm text-[#D1D7E8] leading-relaxed">
                Click any layer below to highlight it in the 3D Edge Data Center model:
              </p>
            </div>

            <div class="space-y-2.5">
              <button
                v-for="layer in stackLayers"
                :key="layer.id"
                type="button"
                @click="activeLayerId = layer.id"
                class="w-full p-3.5 sm:p-4 bg-[#101012] border text-left cursor-pointer transition-all flex items-start gap-3"
                :class="activeLayerId === layer.id ? 'bg-[#17171B] shadow-lg border-l-4' : 'border-[#26262C] hover:border-[#34343C]'"
                :style="activeLayerId === layer.id ? { borderColor: layer.accent } : {}"
              >
                <span class="material-symbols-outlined text-xl shrink-0 mt-0.5" :style="{ color: layer.accent }">{{ layer.icon }}</span>
                <div class="min-w-0">
                  <div class="font-mono text-[10px] font-bold uppercase tracking-wider" :style="{ color: layer.accent }">
                    {{ layer.level }}
                  </div>
                  <h3 class="text-sm sm:text-base font-black text-white uppercase mt-0.5">{{ layer.title }}</h3>
                  <p class="text-xs sm:text-sm text-[#B8C0D9] leading-relaxed mt-0.5">{{ layer.subtitle }}</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- POWERED BY FOSS TOOLS -->
      <section class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#26262C] bg-[#101012]">
        <div class="w-full space-y-6">
          <div class="max-w-3xl space-y-1.5">
            <div class="section-tag text-xs font-bold text-[#2DD4BF] font-mono">// OPEN & ADAPTABLE ARCHITECTURE</div>
            <h2 class="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
              POWERED BY FOSS TOOLS — EASY TO MANAGE, USE &amp; ADAPT
            </h2>
            <p class="text-sm sm:text-base text-[#B8C0D9] leading-relaxed">
              ShadowVerse avoids rigid proprietary black boxes. Built on open-source standards, your team stays in full control.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div
              v-for="item in fossAdvantages"
              :key="item.title"
              class="industrial-card p-5 sm:p-6 bg-[#0A0A0C] border border-[#26262C] space-y-2.5"
            >
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-base sm:text-lg font-black text-white">{{ item.title }}</h3>
                <span class="font-mono text-[11px] font-bold px-2 py-0.5 border shrink-0" :style="{ color: item.accent, borderColor: `${item.accent}55` }">
                  {{ item.tag }}
                </span>
              </div>
              <p class="text-sm text-[#D1D7E8] leading-relaxed">{{ item.detail }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- WHY SHADOWVERSE EDC BEATS CLOUD SYSTEMS -->
      <section class="py-10 sm:py-16 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#26262C] bg-[#0A0A0C]">
        <div class="w-full space-y-6">
          <div class="max-w-3xl space-y-1.5">
            <div class="section-tag text-xs font-bold text-[#A5B4FC] font-mono">// DATA SOVEREIGNTY COMPARISON</div>
            <h2 class="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
              WHY SHADOWVERSE EDC IS BETTER THAN CLOUD SYSTEMS
            </h2>
            <p class="text-sm sm:text-base text-[#B8C0D9] leading-relaxed">
              See how an on-premise Edge Data Center solves data sovereignty, DPDP Act 2023 compliance, and recurring cost compared to public cloud VMS platforms.
            </p>
          </div>

          <div class="industrial-card bg-[#101012] border border-[#26262C] overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-sm border-collapse min-w-[640px]">
              <thead>
                <tr class="bg-[#17171B] border-b border-[#34343C] font-mono text-xs uppercase text-[#F5F7FF]">
                  <th class="p-3.5 sm:p-4 font-bold">Comparison Factor</th>
                  <th class="p-3.5 sm:p-4 font-bold text-[#2DD4BF]">ShadowVerse Edge Data Center (EDC)</th>
                  <th class="p-3.5 sm:p-4 font-bold text-[#FB7185]">Public Cloud Surveillance Systems</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#26262C]">
                <tr v-for="row in edcVsCloudRows" :key="row.dimension" class="hover:bg-[#17171B]/50 transition-colors">
                  <td class="p-3.5 sm:p-4 font-bold text-white">{{ row.dimension }}</td>
                  <td class="p-3.5 sm:p-4 text-[#2DD4BF] font-medium">{{ row.edc }}</td>
                  <td class="p-3.5 sm:p-4 text-[#B8C0D9]">{{ row.cloud }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>

    <ContactBar />

    <FooterSection
      @openPrivacy="showPrivacyModal = true"
      @openTerms="showTermsModal = true"
      @openDpdpPortal="showDpdpPortalModal = true"
      @openScalability="handleOpenScalability"
    />

    <GoogleSignInModal v-if="showSignInModal" @close="showSignInModal = false" />
    <PrivacyPolicyModal v-if="showPrivacyModal" @close="showPrivacyModal = false" />
    <TermsModal v-if="showTermsModal" @close="showTermsModal = false" />
    <DpdpPortalModal v-if="showDpdpPortalModal" @close="showDpdpPortalModal = false" />
    <ScalabilityModal v-if="showScalabilityModal" :initialSlide="1" @close="showScalabilityModal = false" />
    <IndustrialToast />
  </div>
</template>
