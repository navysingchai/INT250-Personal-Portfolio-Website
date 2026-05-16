<template>
  <div>
    <Navbar />
    <main>
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { provide, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useTheme } from '@/shared/composables/useTheme';
import Navbar from '@/shared/components/Navbar.vue';
import Footer from '@/shared/components/Footer.vue';

const { isDark, toggleTheme } = useTheme();
const route = useRoute();

provide('isDark', isDark);
provide('toggleTheme', toggleTheme);

onMounted(() => {
  const observerOptions = {
    threshold: 0.01,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once animated, no need to observe anymore
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const observeElements = () => {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    revealElements.forEach(el => {
      if (!el.classList.contains('active')) {
        observer.observe(el);
      }
    });
  };

  // Initial check
  observeElements();

  // Watch for DOM changes to catch dynamically rendered components
  const mutationObserver = new MutationObserver(() => {
    observeElements();
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Watch for route changes as a backup
  watch(() => route.path, () => {
    setTimeout(observeElements, 100);
    setTimeout(observeElements, 500);
  });
});
</script>



