<script setup>
import TechIcon from "./TechIcon.vue";
</script>

<template>
  <section
    id="stack"
    class="relative py-32 px-6 bg-white dark:bg-brand-dark overflow-hidden bg-gradient-to-b from-gray-50 to-white dark:from-[#1a233d] dark:to-brand-dark transition-colors duration-500"
  >
    <div class="max-w-7xl mx-auto relative">
      <div class="text-center mb-24">
        <h2 class="text-4xl md:text-5xl text-brand-dark dark:text-white mb-6 tracking-tight font-bold">
          Tech Stack & Infrastructure
        </h2>
        <p class="text-xl text-brand-dark/60 dark:text-white/60">
          "เลือกใช้ตามปัญหาธุรกิจ ไม่ใช่ตามความนิยม"
        </p>
      </div>

      <div class="space-y-20 max-w-5xl mx-auto">
        <div class="relative reveal">
          <div class="mb-10 text-center">
            <h3 class="text-3xl text-brand-dark dark:text-white mb-2">The Core</h3>
            <p class="text-brand-dark/50 dark:text-white/40 text-sm uppercase tracking-wider">
              App & Data
            </p>
          </div>
          <div class="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
            <TechIcon name="TypeScript" color="#3178C6">TS</TechIcon>
            <TechIcon name="PHP" color="#777BB4">P</TechIcon>
            <TechIcon name="SQL" color="#4479A1">SQL</TechIcon>
          </div>
        </div>

        <div class="w-32 h-px bg-brand-dark/20 dark:bg-white/10 mx-auto" />

        <div class="relative reveal">
          <div class="mb-10 text-center">
            <h3 class="text-3xl text-brand-dark dark:text-white mb-2">
              Production Infrastructure
            </h3>
            <p class="text-brand-dark/50 dark:text-white/40 text-sm uppercase tracking-wider">
              The Hard Skills
            </p>
          </div>
          <div class="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
            <TechIcon name="Docker" color="#2496ED">D</TechIcon>
            <TechIcon name="Nginx" color="#009639">Ng</TechIcon>
            <TechIcon name="Linux" color="currentColor">L</TechIcon>
            <TechIcon name="Cloudflare" color="#F38020">C</TechIcon>
            <TechIcon name="CloudPanel" color="#F38020">CP</TechIcon>
            <TechIcon name="PM2" color="#2B037B">PM2</TechIcon>
            <TechIcon name="Coolify" color="#6B21A8">C</TechIcon>
          </div>
        </div>

        <div class="w-32 h-px bg-brand-dark/20 dark:bg-white/10 mx-auto" />

        <div class="relative reveal">
          <div class="mb-10 text-center">
            <h3 class="text-3xl text-brand-dark dark:text-white mb-2">Exploring</h3>
            <p class="text-brand-dark/50 dark:text-white/40 text-sm uppercase tracking-wider">
              The Future
            </p>
          </div>
          <div class="flex flex-wrap justify-center items-center gap-x-16 gap-y-8">
            <TechIcon name="Golang" color="#00ADD8">G</TechIcon>
            <TechIcon name="Java" color="#007396">J</TechIcon>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>