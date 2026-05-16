<script setup>
import { experienceData as experiences } from '../data/experienceTimeline';
</script>


<template>
  <section id="experience" class="py-32 px-6 bg-white dark:bg-brand-dark transition-colors duration-500">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-24">
        <h2 class="text-4xl md:text-5xl text-brand-dark dark:text-white mb-6 tracking-tight font-bold">
          Experience
        </h2>
      </div>

      <div class="relative max-w-4xl mx-auto">
        <!-- Vertical Line -->
        <div class="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-brand-dark/20 dark:bg-white/10 -translate-x-1/2"></div>

        <div class="space-y-16">
          <div v-for="(exp, index) in experiences" :key="index" class="relative">
            <!-- Node Circle -->
            <div
              :class="[
                'absolute left-8 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-4 z-10',
                exp.current
                  ? 'bg-brand-dark border-brand-dark shadow-lg shadow-brand-dark/30 dark:bg-white dark:border-white dark:shadow-white/20'
                  : 'bg-white border-brand-dark/40 dark:bg-[#1a233d] dark:border-white/20'
              ]"
            >
              <div v-if="exp.current" class="absolute inset-0 rounded-full bg-brand-dark dark:bg-white animate-ping opacity-75"></div>
            </div>

            <!-- Content Card -->
            <div
              :class="[
                'ml-20 md:ml-0 md:w-[calc(50%-3rem)] reveal',
                index % 2 === 0 ? 'md:mr-auto md:pr-16 reveal-left' : 'md:ml-auto md:pl-16 reveal-right'
              ]"
            >
              <div class="bg-white dark:bg-brand-surface border-2 border-brand-dark/10 dark:border-white/10 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-brand-dark/30 dark:hover:border-white/30">
                <!-- Period Badge -->
                <div class="flex items-center gap-2 mb-3">
                  <span class="text-sm text-brand-dark/60 dark:text-white/60 font-medium uppercase tracking-wide">
                    {{ exp.period }}
                  </span>
                  <span v-if="exp.current" class="ml-2 px-2 py-0.5 bg-brand-dark dark:bg-white text-white dark:text-brand-dark text-xs rounded-full">
                    Current
                  </span>
                </div>

                <!-- Role & Company -->
                <div class="mb-3">
                  <h3 class="text-2xl text-brand-dark dark:text-white mb-1">
                    {{ exp.role }}
                  </h3>
                  <div class="flex items-center gap-2 text-brand-dark/70 dark:text-white/70">
                    <span class="font-medium">{{ exp.company }}</span>
                  </div>
                </div>

                <!-- Description -->
                <p class="text-brand-dark/60 dark:text-white/60 mb-4 leading-relaxed">
                  {{ exp.description }}
                </p>

                <!-- Tech Stack -->
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="(tech, techIndex) in exp.stack"
                    :key="techIndex"
                    class="px-3 py-1 bg-brand-dark/5 dark:bg-white/5 text-brand-dark dark:text-white/80 text-xs rounded-full border border-brand-dark/20 dark:border-white/20 font-medium"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
