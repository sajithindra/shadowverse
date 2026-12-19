<script setup lang="ts">
const heroVideos = [
  '/videos/sample1.mp4',
  '/videos/hero_cctv_feed.mp4',
]
</script>

<template>
  <section id="live-feeds" class="py-12 md:py-16 px-4 sm:px-6 lg:px-10 border-b border-border-subtle bg-canvas relative">
    <div class="w-full">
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
            class="w-full aspect-video object-cover bg-canvas border border-border-subtle block"
          />
        </div>
      </div>
    </div>
  </section>
</template>
