<script setup>
import { Lock, Check } from 'lucide-vue-next';

defineProps({
  project: Object
});
</script>

<template>
  <div
    :class="[
      'bg-white dark:bg-transparent rounded-3xl shadow-2xl overflow-hidden flex flex-col h-full border-2 border-white/10 transition-colors duration-500',
      project.isPrivate ? 'border-gray-100 dark:border-white/5' : ''
    ]"
  >
    <div class="p-8 md:p-12 flex flex-col justify-center flex-grow h-full">
      <div class="flex flex-col h-full">
        <div class="flex-grow">
          <h3 class="text-3xl md:text-4xl font-bold text-brand-blue dark:text-white mb-4 tracking-tight">
            {{ project.name }}
          </h3>
          <div class="flex flex-wrap gap-2 mb-4">
            <span
              v-for="(tag, tagIndex) in project.tags"
              :key="tagIndex"
              class="px-3 py-1 bg-gray-100 dark:bg-white/5 text-brand-blue dark:text-white/80 text-sm rounded-full font-medium tracking-wide"
            >
              {{ tag }}
            </span>
          </div>
          <p class="text-brand-blue/70 dark:text-white/70 text-lg leading-relaxed mb-6">
            {{ project.description }}
          </p>

          <div v-if="project.highlights" class="space-y-3 mb-6">
            <div
              v-for="(highlight, hIndex) in project.highlights"
              :key="hIndex"
              class="flex items-center gap-3 text-brand-blue/80 dark:text-white/80"
            >
              <Check class="w-4 h-4 text-brand-blue dark:text-white flex-shrink-0" />
              <span class="font-medium text-sm">{{ highlight }}</span>
            </div>
          </div>
        </div>

        <div class="mt-auto pt-6 border-t border-gray-100 dark:border-white/5">
          <div v-if="project.isPrivate" class="flex items-center justify-center gap-2 px-6 py-3 bg-gray-50 dark:bg-white/5 text-gray-500 dark:text-white/40 border border-gray-200 dark:border-white/10 rounded-full font-semibold text-sm w-full cursor-not-allowed select-none">
            <Lock class="w-4 h-4" />
            <span>Confidential System</span>
          </div>
          <a
            v-else
            :href="project.link || '#'"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-blue dark:bg-white text-white dark:text-brand-blue rounded-full font-semibold hover:bg-brand-blue/90 dark:hover:bg-white/90 transition-all shadow-md hover:shadow-lg w-full md:w-auto"
          >
            View Project
          </a>
        </div>
      </div>
    </div>
  </div>
</template>