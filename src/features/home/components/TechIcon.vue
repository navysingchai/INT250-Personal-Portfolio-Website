<script setup>
defineProps({
  name: String,
  color: String
});
</script>

<template>
  <div class="group text-center cursor-default flex flex-col items-center gap-3">
    <div 
      class="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center transition-transform duration-300 hover:scale-110 bg-gray-100 dark:bg-gray-800 rounded-2xl font-bold text-xl md:text-2xl"
      :style="{ color: color }"
    >
      <slot></slot>
    </div>
    <span class="text-brand-blue dark:text-white/80 font-medium text-sm">{{ name }}</span>
  </div>
</template>