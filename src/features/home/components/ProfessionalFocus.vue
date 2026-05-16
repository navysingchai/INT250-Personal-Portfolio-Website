
<script setup>
import { Layers, Code2, Users2 } from 'lucide-vue-next';
import { professionalFocusData } from '../data/professionalFocus';

const iconMap = {
  Layers,
  Code2,
  Users2
};

const focuses = professionalFocusData.map(item => ({
  ...item,
  icon: iconMap[item.iconName]
}));
</script>

<template>
  <section id="methodology" class="relative py-32 px-6 bg-gradient-to-b from-white to-gray-50 dark:from-brand-blue dark:to-[#1a233d] overflow-hidden transition-colors duration-500">
    <div class="max-w-7xl mx-auto relative">
      <div class="text-center mb-24">
        <h2 class="text-4xl md:text-5xl text-brand-blue dark:text-white mb-6 tracking-tight font-bold">
          My Methodology
        </h2>
        <p class="text-xl text-brand-blue/60 dark:text-white/60">
          "Focus on ระบบที่ Scale ได้ โค้ดที่ Maintain ง่าย และทีมที่ทำงานแล้วต้องเห็นภาพเดียวกัน"
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
        <div v-for="(focus, index) in focuses" :key="index" class="group relative h-full reveal">
          <div class="relative bg-white dark:bg-transparent border-2 border-brand-blue/10 dark:border-white/10 rounded-3xl p-10 hover:border-brand-blue/30 dark:hover:border-white/30 transition-all duration-300 shadow-sm hover:shadow-xl h-full flex flex-col">
            <div class="mb-8">
              <div class="w-20 h-20 bg-brand-blue dark:bg-white rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-lg text-white dark:text-brand-blue">
                <component :is="focus.icon" :size="32" stroke-width="2" />
              </div>
            </div>

            <h3 class="text-3xl text-brand-blue dark:text-white mb-4 group-hover:text-brand-blue/80 dark:group-hover:text-white/80 transition-colors leading-tight">
              {{ focus.name }}
            </h3>
            <p class="text-brand-blue/70 dark:text-white/70 leading-relaxed flex-grow">
              {{ focus.description }}
            </p>

            <div class="mt-6 pt-6 border-t border-brand-blue/10 dark:border-white/10">
              <div class="w-16 h-1 bg-brand-blue dark:bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-20 text-center max-w-4xl mx-auto">
        <div class="bg-white dark:bg-transparent border-2 border-brand-blue/20 dark:border-white/20 rounded-2xl p-10 shadow-lg">
          <p class="text-2xl text-brand-blue dark:text-white leading-relaxed mb-4 italic">
            "คุณค่าของธุรกิจเกิดจากคุณภาพของคุณค่า"
          </p>
          <p class="text-brand-blue/60 dark:text-white/60">
            ระบบที่ดีไม่ได้เกิดจากโค้ดที่ซับซ้อน แต่เกิดจาก Architecture ที่ลงตัวและทีมที่คุยกันรู้เรื่องสิ้!!
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
