<script setup lang="ts">
import { MAIL_HREF, WHATSAPP_HREF } from '../utils/contact'

const heroVideos = [
  '/videos/sample1.mp4',
  '/videos/sample2.mp4',
  '/videos/hero_cctv_feed.mp4',
  '/videos/hero_cctv_feed_2.mp4',
]
</script>

<template>
  <section class="min-h-dvh flex flex-col justify-center pt-20 pb-8 md:pt-24 md:pb-12 px-4 sm:px-6 lg:px-10 border-b border-[#26262C] bg-transparent relative overflow-hidden">
    <div class="w-full relative z-10">
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <!-- Left: Core Value Proposition & Actions -->
        <div class="lg:col-span-5 space-y-6">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono text-xs font-bold text-[#F5F7FF] tracking-widest uppercase bg-[#F5F7FF]/10 border border-[#F5F7FF]/40 px-2.5 py-0.5">
              ON-PREMISE MICRO CLOUD
            </span>
            <span class="font-mono text-[10px] text-[#F5F7FF] uppercase tracking-wider">
              // AUTONOMOUS SURVEILLANCE &amp; COMPLIANCE
            </span>
          </div>

          <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black tracking-tight uppercase leading-[1.05] text-white">
            WHERE PHYSICAL AI AGENTS <span class="eye-blink-text inline-block" style="color: #F5F7FF">LIVE</span> &amp; ENFORCE COMPLIANCE.
          </h1>

          <p class="text-[#F5F7FF] text-sm sm:text-base leading-relaxed max-w-2xl">
            Shadowverse is an on-premise micro cloud where specialized physical AI agents monitor real-world spaces, correlate multi-modal telemetry—video, audio, text, and sensors—talk peer-to-peer, and act autonomously without human intervention.
          </p>

          <!-- Primary Actions -->
          <div class="flex flex-wrap items-center gap-3 pt-1">
            <a
              :href="WHATSAPP_HREF"
              target="_blank"
              rel="noopener noreferrer"
              class="industrial-btn industrial-btn-primary py-3 px-5 text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
            >
              <span class="material-symbols-outlined text-base">chat</span>
              <span>WHATSAPP +91 89218 97800</span>
            </a>

            <a
              :href="MAIL_HREF"
              class="industrial-btn industrial-btn-outline py-3 px-5 text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
            >
              <span class="material-symbols-outlined text-base">mail</span>
              <span>EMAIL THE FOUNDER</span>
            </a>
          </div>
        </div>

        <!-- Right: Clean Surveillance Video Feeds Card -->
        <div class="lg:col-span-7 w-full">
          <div class="industrial-card p-2.5">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <video
                v-for="src in heroVideos"
                :key="src"
                :src="src"
                autoplay
                loop
                muted
                playsinline
                class="w-full aspect-video object-cover bg-[#0A0A0C] border border-[#26262C] block"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="flex items-center justify-center pt-8">
        <a href="#agent-collective" aria-label="Scroll to Agent Collective" class="flex flex-col items-center gap-1 cursor-pointer group">
          <span class="material-symbols-outlined text-sm text-[#F5F7FF] group-hover:text-white transition-colors">keyboard_arrow_down</span>
          <span class="font-mono text-[10px] text-[#F5F7FF] group-hover:text-white tracking-widest uppercase transition-colors">SCROLL</span>
        </a>
      </div>
    </div>
  </section>
</template>
