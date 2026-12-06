<script setup lang="ts">
import { FOUNDER_EMAIL, MAIL_HREF, WHATSAPP_DISPLAY, WHATSAPP_HREF } from '../utils/contact'
</script>

<template>
  <section id="contact" class="py-16 md:py-24 px-4 sm:px-6 lg:px-10 border-t border-[#26262C] bg-[#101012] relative overflow-hidden">
    <div class="w-full relative z-10">
      <div class="industrial-card bg-[#0A0A0C] p-6 sm:p-10 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div class="max-w-2xl space-y-4">
          <div class="section-tag">DEPLOYMENT READY</div>
          <h2 class="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-tight leading-[1.08] text-[#F5F7FF]">
            READY TO DEPLOY YOUR ON-PREMISE MICRO CLOUD?
          </h2>
          <p class="text-[#F5F7FF] text-sm sm:text-base leading-relaxed">
            No forms, no sales queue. Reach the founder directly to schedule a live walkthrough on your facility hardware.
          </p>
        </div>

        <div class="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <a
            :href="WHATSAPP_HREF"
            target="_blank"
            rel="noopener noreferrer"
            class="industrial-btn industrial-btn-primary py-3.5 px-6 text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
          >
            <span class="material-symbols-outlined text-base">chat</span>
            <span>WHATSAPP {{ WHATSAPP_DISPLAY }}</span>
          </a>

          <a
            :href="MAIL_HREF"
            class="industrial-btn industrial-btn-outline py-3.5 px-6 text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
          >
            <span class="material-symbols-outlined text-base">mail</span>
            <span>{{ FOUNDER_EMAIL }}</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
