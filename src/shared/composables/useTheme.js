import { ref, onMounted } from 'vue';

export function useTheme() {
  const isDark = ref(false);

  const toggleTheme = () => {
    isDark.value = !isDark.value;
    if (isDark.value) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  onMounted(() => {
    const savedTheme = localStorage.getItem('theme');
    // Default to light mode unless the user has explicitly saved 'dark'
    if (savedTheme === 'dark') {
      isDark.value = true;
      document.documentElement.classList.add('dark');
    } else {
      isDark.value = false;
      document.documentElement.classList.remove('dark');
      // If no theme is saved, we don't force 'light' into localStorage yet
      // so it can still follow system preference later if the logic is restored.
    }
  });

  return {
    isDark,
    toggleTheme
  };
}
