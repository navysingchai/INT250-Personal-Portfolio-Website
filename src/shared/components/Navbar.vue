
<script setup>
import { ref, onMounted, onUnmounted, inject, watch } from 'vue';
import { Sun, Moon, Menu, X, Mail } from 'lucide-vue-next';

const scrolled = ref(false);
const isMenuOpen = ref(false);
const isDark = inject('isDark');
const toggleTheme = inject('toggleTheme');

const navItems = [
  { name: 'Home', href: '#' },
  { name: 'Stack', href: '#stack' },
  { name: 'Experience', href: '#experience' },
  { name: 'Work', href: '#work' },
];

const handleScroll = () => {
  scrolled.value = window.scrollY > 50;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  document.body.style.overflow = '';
});

watch(isMenuOpen, (val) => {
  if (val) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
});
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500"
    :class="[
      isMenuOpen 
        ? 'bg-white dark:bg-brand-blue py-4 shadow-lg border-b border-brand-blue/5 dark:border-white/5'
        : scrolled
          ? 'bg-white/95 dark:bg-brand-blue/95 backdrop-blur-xl py-4 shadow-lg border-b border-brand-blue/5 dark:border-white/5' 
          : 'bg-transparent py-6 border-b border-transparent'
    ]"
  >
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
      <a 
        href="#" 
        @click="isMenuOpen = false"
        class="flex items-center gap-3 group transition-all duration-300 z-50"
      >
        <div class="relative w-10 h-10 overflow-hidden rounded-full border-2 border-brand-blue/10 dark:border-white/10 group-hover:border-brand-blue dark:group-hover:border-white transition-all duration-300 shadow-md">
          <img src="/profile.png" alt="Navy" class="w-full h-full object-cover" />
        </div>
        <span class="text-xl font-bold text-brand-blue dark:text-white tracking-tighter whitespace-nowrap">
          Navy <span class="text-brand-blue/50 dark:text-white/50 group-hover:text-brand-blue dark:group-hover:text-white transition-colors duration-300">(V)</span>
        </span>
      </a>

      <nav class="hidden md:flex items-center gap-10">
        <a 
          v-for="item in navItems" 
          :key="item.href" 
          :href="item.href"
          class="text-xs uppercase tracking-widest font-bold text-brand-blue/60 dark:text-white/60 hover:text-brand-blue dark:hover:text-white transition-all duration-300 relative group"
        >
          {{ item.name }}
          <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-blue dark:bg-white transition-all duration-300 group-hover:w-full"></span>
        </a>
      </nav>

      <div class="flex items-center gap-6">
        <button
          @click="toggleTheme"
          class="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-brand-blue/5 dark:hover:bg-white/5 transition-all duration-300 overflow-hidden z-50"
          aria-label="Toggle theme"
        >
          <Sun v-if="isDark" class="w-5 h-5 text-white" />
          <Moon v-else class="w-5 h-5 text-brand-blue" />
        </button>
        
        <a 
          href="mailto:navysingchai@gmail.com"
          class="hidden md:flex items-center gap-2 text-xs uppercase tracking-widest font-black bg-brand-blue dark:bg-white text-white dark:text-brand-blue px-6 py-3 rounded-full hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 z-50"
        >
          <Mail class="w-4 h-4" />
          Contact
        </a>

        <button 
          @click="isMenuOpen = !isMenuOpen"
          class="md:hidden p-2 text-brand-blue dark:text-white hover:bg-brand-blue/5 dark:hover:bg-white/5 rounded-lg transition-colors z-50"
        >
          <Menu v-if="!isMenuOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <Transition name="fade">
      <div v-if="isMenuOpen" class="fixed inset-0 bg-white dark:bg-brand-dark z-40 md:hidden flex flex-col items-center justify-start pt-32 gap-8 overflow-y-auto">
        <a 
          v-for="item in navItems" 
          :key="item.href" 
          :href="item.href"
          @click="isMenuOpen = false"
          class="text-2xl uppercase tracking-widest font-bold text-brand-blue dark:text-white hover:opacity-70 transition-all"
        >
          {{ item.name }}
        </a>
        <a 
          href="mailto:navysingchai@gmail.com"
          @click="isMenuOpen = false"
          class="mt-4 flex items-center gap-3 text-sm uppercase tracking-widest font-black bg-brand-blue dark:bg-white text-white dark:text-brand-blue px-10 py-4 rounded-full"
        >
          <Mail class="w-5 h-5" />
          Contact
        </a>
      </div>
    </Transition>
  </header>
</template>


<style scoped>


.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>