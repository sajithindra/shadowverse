<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { createBladeServerTower, createFloor, createRealisticCctvCamera } from '../three/hardware'
import { createStage, type Stage } from '../three/stage'

const props = withDefaults(
  defineProps<{
    productName?: string
  }>(),
  {
    productName: 'SHADOWWATCH',
  },
)

const displayProduct = props.productName.toUpperCase()
const titleProduct = displayProduct === 'SHADOWHOPS' ? 'ShadowHOps' : 'ShadowWatch'

interface NodeLabel {
  id: string
  title: string
  subtitle: string
  color: string
  pos: THREE.Vector3
  group: 'stack' | 'input' | 'output'
}

const mountRef = ref<HTMLElement | null>(null)
const autoRotate = ref(true)
const webglUnavailable = ref(false)
const activeStep = ref<'all' | 'ingest' | 'agents' | 'output'>('all')
const projected = ref<Record<string, { x: number; y: number; visible: boolean }>>({})

let stage: Stage | null = null
let controls: OrbitControls | null = null
let rafId = 0

interface Pulse {
  mesh: THREE.Mesh
  from: THREE.Vector3
  to: THREE.Vector3
  t: number
  speed: number
}

const pulses: Pulse[] = []

const nodeLabels: NodeLabel[] = [
  // Center 5-layer stack (bottom to top)
  { id: 'servers', title: '1. SERVERS (EDC)', subtitle: 'Multi-GPU Hardware', color: '#E5B869', pos: new THREE.Vector3(0, 2.2, 0), group: 'stack' },
  { id: 'microcloud', title: '2. MICRO CLOUD', subtitle: 'FOSS Orchestration', color: '#38BDF8', pos: new THREE.Vector3(0, 6.4, 0), group: 'stack' },
  { id: 'shadowverse', title: '3. SHADOWVERSE', subtitle: 'Ingests All Sources', color: '#60A5FA', pos: new THREE.Vector3(0, 8.2, 0), group: 'stack' },
  { id: 'agents', title: '4. AI AGENTS', subtitle: 'Process & Take Action', color: '#A5B4FC', pos: new THREE.Vector3(0, 10.0, 0), group: 'stack' },
  { id: 'shadowwatch', title: `5. ${displayProduct}`, subtitle: 'User & API Output', color: '#2DD4BF', pos: new THREE.Vector3(0, 11.8, 0), group: 'stack' },
  // Left inputs -> ShadowVerse
  { id: 'camera', title: 'CAMERAS (RTSP)', subtitle: '→ ShadowVerse', color: '#38BDF8', pos: new THREE.Vector3(-10.5, 9.6, -2.5), group: 'input' },
  { id: 'doorlock', title: 'DOOR LOCKS', subtitle: '→ ShadowVerse', color: '#2DD4BF', pos: new THREE.Vector3(-10.5, 8.4, 1.2), group: 'input' },
  { id: 'biometric', title: 'BIOMETRICS', subtitle: '→ ShadowVerse', color: '#A5B4FC', pos: new THREE.Vector3(-10.5, 6.8, -1.2), group: 'input' },
  { id: 'firealarm', title: 'FIRE ALARM', subtitle: '→ ShadowVerse', color: '#FB7185', pos: new THREE.Vector3(-10.5, 5.4, 2.4), group: 'input' },
  // Right outputs <- Top Product
  { id: 'pc', title: 'PC CONSOLE', subtitle: `← ${titleProduct}`, color: '#2DD4BF', pos: new THREE.Vector3(10.5, 13.0, -1.6), group: 'output' },
  { id: 'mobile', title: 'MOBILE APP', subtitle: `← ${titleProduct}`, color: '#38BDF8', pos: new THREE.Vector3(10.5, 11.4, 1.6), group: 'output' },
  { id: 'api', title: '3RD-PARTY API', subtitle: `← ${titleProduct}`, color: '#E5B869', pos: new THREE.Vector3(10.5, 9.6, 0), group: 'output' },
]

function addLinkAndPulse(scene: THREE.Scene, from: THREE.Vector3, to: THREE.Vector3, colorHex: number, speed = 0.009) {
  const lineGeo = new THREE.BufferGeometry().setFromPoints([from, to])
  const lineMat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.55 })
  scene.add(new THREE.Line(lineGeo, lineMat))

  const pulseGeo = new THREE.SphereGeometry(0.2, 10, 10)
  const pulseMat = new THREE.MeshBasicMaterial({ color: colorHex })
  const mesh = new THREE.Mesh(pulseGeo, pulseMat)
  scene.add(mesh)
  pulses.push({ mesh, from: from.clone(), to: to.clone(), t: Math.random(), speed })
}

function makeDeviceBox(w: number, h: number, d: number, colorHex: number): THREE.Mesh {
  const geo = new THREE.BoxGeometry(w, h, d)
  const mat = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.8, roughness: 0.25 })
  const mesh = new THREE.Mesh(geo, mat)
  const edges = new THREE.EdgesGeometry(geo)
  const wire = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: colorHex }))
  mesh.add(wire)
  return mesh
}

function initScene() {
  const mount = mountRef.value
  if (!mount) return
  try {
    stage = createStage(mount, { fov: 44, fogDensity: 0.008, shadows: true, shadowExtent: 34 })
    stage.camera.position.set(0, 12.5, 27)

    stage.scene.add(createFloor(100, 0x38bdf8, 0x26262c))

    // 1. Base: Multiple Servers side-by-side
    ;[-3.6, 0, 3.6].forEach((x) => {
      const tower = createBladeServerTower(0xe5b869, 4)
      tower.group.position.set(x, 0, 0)
      tower.cards.forEach((c) => c.setLoad(0.75))
      stage!.scene.add(tower.group)
    })

    // 2–5. Stacked Layers above the servers
    const stackSpecs = [
      { y: 6.4, color: 0x38bdf8, opacity: 0.16 }, // Micro Cloud
      { y: 8.2, color: 0x60a5fa, opacity: 0.22 }, // ShadowVerse
      { y: 10.0, color: 0xa5b4fc, opacity: 0.24 }, // AI Agents
      { y: 11.8, color: 0x2dd4bf, opacity: 0.22 }, // ShadowWatch
    ]
    const planeGeo = new THREE.BoxGeometry(10.5, 0.34, 4.4)
    const planeEdges = new THREE.EdgesGeometry(planeGeo)

    stackSpecs.forEach((spec) => {
      const mat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
      })
      const plane = new THREE.Mesh(planeGeo, mat)
      plane.position.set(0, spec.y, 0)
      plane.add(new THREE.LineSegments(planeEdges, new THREE.LineBasicMaterial({ color: spec.color })))
      stage!.scene.add(plane)
    })

    // Vertical internal processing pulses (ShadowVerse -> AI Agents -> ShadowWatch)
    addLinkAndPulse(stage.scene, new THREE.Vector3(0, 6.6, 0), new THREE.Vector3(0, 8.2, 0), 0x60a5fa, 0.012)
    addLinkAndPulse(stage.scene, new THREE.Vector3(0, 8.2, 0), new THREE.Vector3(0, 10.0, 0), 0xa5b4fc, 0.014)
    addLinkAndPulse(stage.scene, new THREE.Vector3(0, 10.0, 0), new THREE.Vector3(0, 11.8, 0), 0x2dd4bf, 0.014)

    // Left Input Devices -> connected to ShadowVerse (y = 8.2)
    const svTarget = new THREE.Vector3(-5.2, 8.2, 0)

    const cam = createRealisticCctvCamera(0x38bdf8)
    cam.position.set(-10.5, 9.6, -2.5)
    cam.rotation.y = Math.PI / 2
    stage.scene.add(cam)
    addLinkAndPulse(stage.scene, new THREE.Vector3(-9.6, 9.6, -2.5), svTarget, 0x38bdf8, 0.011)

    const doorLock = makeDeviceBox(1.2, 1.4, 0.6, 0x2dd4bf)
    doorLock.position.set(-10.5, 8.4, 1.2)
    stage.scene.add(doorLock)
    addLinkAndPulse(stage.scene, new THREE.Vector3(-9.8, 8.4, 1.2), svTarget, 0x2dd4bf, 0.01)

    const bio = makeDeviceBox(1.1, 1.2, 0.7, 0xa5b4fc)
    bio.position.set(-10.5, 6.8, -1.2)
    stage.scene.add(bio)
    addLinkAndPulse(stage.scene, new THREE.Vector3(-9.8, 6.8, -1.2), svTarget, 0xa5b4fc, 0.01)

    const fire = makeDeviceBox(1.3, 1.0, 0.8, 0xfb7185)
    fire.position.set(-10.5, 5.4, 2.4)
    stage.scene.add(fire)
    addLinkAndPulse(stage.scene, new THREE.Vector3(-9.8, 5.4, 2.4), svTarget, 0xfb7185, 0.012)

    // Right Output Devices <- connected to ShadowWatch (y = 11.8)
    const swSource = new THREE.Vector3(5.2, 11.8, 0)

    const pc = makeDeviceBox(1.8, 1.2, 0.3, 0x2dd4bf)
    pc.position.set(10.5, 13.0, -1.6)
    stage.scene.add(pc)
    addLinkAndPulse(stage.scene, swSource, new THREE.Vector3(9.5, 13.0, -1.6), 0x2dd4bf, 0.012)

    const mobile = makeDeviceBox(0.75, 1.35, 0.2, 0x38bdf8)
    mobile.position.set(10.5, 11.4, 1.6)
    stage.scene.add(mobile)
    addLinkAndPulse(stage.scene, swSource, new THREE.Vector3(9.9, 11.4, 1.6), 0x38bdf8, 0.012)

    const apiNode = makeDeviceBox(1.5, 1.0, 1.0, 0xe5b869)
    apiNode.position.set(10.5, 9.6, 0)
    stage.scene.add(apiNode)
    addLinkAndPulse(stage.scene, swSource, new THREE.Vector3(9.6, 9.6, 0), 0xe5b869, 0.01)

    // Lighting
    const key = new THREE.DirectionalLight(0xf5f7ff, 2.2)
    key.position.set(10, 22, 14)
    stage.scene.add(key)

    const fill = new THREE.PointLight(0x38bdf8, 14, 40)
    fill.position.set(-12, 12, 10)
    stage.scene.add(fill)

    controls = new OrbitControls(stage.camera, stage.renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.enablePan = false
    controls.minDistance = 14
    controls.maxDistance = 38
    controls.maxPolarAngle = Math.PI / 2 - 0.05
    controls.target.set(0, 7.8, 0)
    controls.autoRotate = autoRotate.value
    controls.autoRotateSpeed = 0.65

    const v = new THREE.Vector3()
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      controls?.update()

      for (const p of pulses) {
        p.t = (p.t + p.speed) % 1
        p.mesh.position.lerpVectors(p.from, p.to, p.t)
      }

      if (stage) {
        stage.renderer.render(stage.scene, stage.camera)
        const w = mount.clientWidth || 1
        const h = mount.clientHeight || 1
        const next: Record<string, { x: number; y: number; visible: boolean }> = {}
        for (const lbl of nodeLabels) {
          v.copy(lbl.pos).project(stage.camera)
          next[lbl.id] = {
            x: (v.x * 0.5 + 0.5) * w,
            y: (-v.y * 0.5 + 0.5) * h,
            visible: v.z < 1,
          }
        }
        projected.value = next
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

watch(autoRotate, (val) => {
  if (controls) controls.autoRotate = val
})

onMounted(() => {
  initScene()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  if (rafId) cancelAnimationFrame(rafId)
  controls?.dispose()
  stage?.dispose()
})
</script>

<template>
  <section id="how-it-works-3d" class="py-10 sm:py-16 md:py-20 px-3 sm:px-6 md:px-12 lg:px-20 border-b border-[#26262C] bg-[#0A0A0C]">
    <div class="w-full space-y-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div class="section-tag text-xs font-bold text-[#38BDF8] font-mono">// LIVE 3D SYSTEM ARCHITECTURE</div>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-white tracking-tight mt-1">
            HOW {{ displayProduct }} WORKS END-TO-END
          </h2>
          <p class="text-[#D1D7E8] text-xs sm:text-sm mt-1 max-w-3xl font-sans leading-relaxed">
            Cameras, door locks, biometrics, and fire alarms feed into <strong class="text-white">ShadowVerse</strong> (running on Micro Cloud over your Servers). <strong class="text-[#A5B4FC]">AI Agents</strong> process all sources and take action, while users view live output on <strong class="text-[#2DD4BF]">PC, Mobile, and 3rd-Party APIs</strong> via <strong class="text-white">{{ titleProduct }}</strong>.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2 font-mono text-xs shrink-0">
          <button
            type="button"
            @click="activeStep = 'all'"
            class="px-3 py-1.5 border cursor-pointer uppercase font-bold"
            :class="activeStep === 'all' ? 'bg-[#38BDF8]/15 border-[#38BDF8] text-white' : 'bg-[#101012] border-[#26262C] text-[#B8C0D9]'"
          >
            FULL FLOW
          </button>
          <button
            type="button"
            @click="activeStep = 'ingest'"
            class="px-3 py-1.5 border cursor-pointer uppercase font-bold"
            :class="activeStep === 'ingest' ? 'bg-[#60A5FA]/15 border-[#60A5FA] text-white' : 'bg-[#101012] border-[#26262C] text-[#B8C0D9]'"
          >
            1. SOURCES → SHADOWVERSE
          </button>
          <button
            type="button"
            @click="activeStep = 'agents'"
            class="px-3 py-1.5 border cursor-pointer uppercase font-bold"
            :class="activeStep === 'agents' ? 'bg-[#A5B4FC]/15 border-[#A5B4FC] text-white' : 'bg-[#101012] border-[#26262C] text-[#B8C0D9]'"
          >
            2. AI AGENTS
          </button>
          <button
            type="button"
            @click="activeStep = 'output'"
            class="px-3 py-1.5 border cursor-pointer uppercase font-bold"
            :class="activeStep === 'output' ? 'bg-[#2DD4BF]/15 border-[#2DD4BF] text-white' : 'bg-[#101012] border-[#26262C] text-[#B8C0D9]'"
          >
            3. {{ displayProduct }} → USER
          </button>
        </div>
      </div>

      <div class="industrial-card bg-[#101012] border border-[#26262C] overflow-hidden">
        <div class="p-3 sm:p-4 border-b border-[#26262C] flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span class="text-[#38BDF8] font-bold uppercase flex items-center gap-1.5">
            <span class="material-symbols-outlined text-base">view_in_ar</span>
            <span>INTERACTIVE 3D ARCHITECTURE · SERVERS → MICRO CLOUD → SHADOWVERSE → AI AGENTS → {{ displayProduct }}</span>
          </span>
          <button
            type="button"
            @click="autoRotate = !autoRotate"
            class="px-3 py-1 border border-[#26262C] bg-[#0A0A0C] text-white hover:border-[#38BDF8] cursor-pointer uppercase font-bold"
          >
            {{ autoRotate ? 'PAUSE ROTATION' : 'AUTO ROTATE' }}
          </button>
        </div>

        <div v-if="!webglUnavailable" class="relative w-full h-[420px] sm:h-[520px] bg-[#08080B] overflow-hidden">
          <div ref="mountRef" class="w-full h-full"></div>

          <template v-for="lbl in nodeLabels" :key="lbl.id">
            <div
              v-if="projected[lbl.id]?.visible"
              class="absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 bg-[#0A0A0C]/90 border font-mono pointer-events-none transition-opacity shadow-lg"
              :style="{
                left: `${projected[lbl.id]?.x ?? 0}px`,
                top: `${projected[lbl.id]?.y ?? 0}px`,
                borderColor: lbl.color,
                opacity:
                  activeStep === 'all' ||
                  (activeStep === 'ingest' && (lbl.group === 'input' || lbl.id === 'shadowverse' || lbl.id === 'microcloud' || lbl.id === 'servers')) ||
                  (activeStep === 'agents' && (lbl.id === 'agents' || lbl.id === 'shadowverse')) ||
                  (activeStep === 'output' && (lbl.group === 'output' || lbl.id === 'shadowwatch'))
                    ? 1
                    : 0.25,
              }"
            >
              <div class="text-[10px] sm:text-[11px] font-black uppercase leading-tight" :style="{ color: lbl.color }">
                {{ lbl.title }}
              </div>
              <div class="text-[9px] text-[#B8C0D9] leading-tight">{{ lbl.subtitle }}</div>
            </div>
          </template>
        </div>
        <div v-else class="w-full h-[420px] sm:h-[520px] bg-[#08080B] flex items-center justify-center p-6 text-center text-sm text-[#8992AA] font-mono">
          3D WebGL preview unavailable in this browser environment.
        </div>
      </div>
    </div>
  </section>
</template>
