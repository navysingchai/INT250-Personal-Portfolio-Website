import { createRouter, createWebHistory } from 'vue-router';
import { homePageRoute } from '@/features/home';

const routes = [
  ...homePageRoute,
  // Add other feature routes here
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
