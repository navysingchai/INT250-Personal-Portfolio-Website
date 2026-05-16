<script setup>
import { Github, Instagram, Mail } from 'lucide-vue-next';
</script>

<template>
  <footer class="relative py-16 px-6 bg-white dark:bg-[#1a233d] border-t border-brand-blue/10 dark:border-white/10 transition-colors duration-500">
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-col md:flex-row items-center justify-between gap-8">
        <div class="text-center md:text-left">
          <div class="text-3xl text-brand-blue dark:text-white mb-2 font-bold">
            Navy <span class="text-brand-blue/50 dark:text-white/50">(V)</span>
          </div>
          <p class="text-brand-blue/40 dark:text-white/40 text-sm">
            © 2026 All rights reserved.
          </p>
        </div>

        <div class="flex items-center gap-4">
          <a
            href="https://github.com/navysingchai"
            target="_blank"
            rel="noopener noreferrer"
            class="group w-14 h-14 bg-white dark:bg-[#1a233d] border-2 border-brand-blue/20 dark:border-white/20 rounded-full flex items-center justify-center hover:bg-brand-blue dark:hover:bg-white hover:border-brand-blue dark:hover:border-white transition-all duration-300 shadow-sm hover:shadow-lg"
          >
            <Github class="w-6 h-6 text-brand-blue dark:text-white group-hover:text-white dark:group-hover:text-brand-blue transition-colors" />
          </a>
          <a
            href="https://www.instagram.com/navy.laiy/"
            target="_blank"
            rel="noopener noreferrer"
            class="group w-14 h-14 bg-white dark:bg-[#1a233d] border-2 border-brand-blue/20 dark:border-white/20 rounded-full flex items-center justify-center hover:bg-brand-blue dark:hover:border-white hover:border-brand-blue transition-all duration-300 shadow-sm hover:shadow-lg"
          >
            <Instagram class="w-6 h-6 text-brand-blue dark:text-white group-hover:text-white dark:group-hover:text-brand-blue transition-colors" />
          </a>
          <a
            href="mailto:navysingchai@gmail.com"
            class="group w-14 h-14 bg-white dark:bg-[#1a233d] border-2 border-brand-blue/20 dark:border-white/20 rounded-full flex items-center justify-center hover:bg-brand-blue dark:hover:bg-white hover:border-brand-blue transition-all duration-300 shadow-sm hover:shadow-lg"
          >
            <Mail class="w-6 h-6 text-brand-blue dark:text-white group-hover:text-white dark:group-hover:text-brand-blue transition-colors" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>