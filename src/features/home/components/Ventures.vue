<script setup>
import ProjectCard from './ProjectCard.vue';
import { projectData as projects } from '../data/project';

const publicProjects = projects.filter(p => !p.isPrivate);
const privateProjects = projects.filter(p => p.isPrivate);
</script>

<template>
  <section id="work" class="py-32 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-brand-dark dark:to-brand-blue transition-colors duration-500">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-24">
        <h2 class="text-4xl md:text-5xl text-brand-dark dark:text-white mb-6 tracking-tight font-bold">
          Work & Case Studies
        </h2>
      </div>

      <div class="space-y-12 md:space-y-16">
        <!-- Public Projects -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ProjectCard
            v-for="(project, index) in publicProjects"
            :key="index"
            :project="project"
          />
        </div>

        <!-- Private Projects -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard
            v-for="(project, index) in privateProjects"
            :key="index"
            :project="project"
          />
        </div>
      </div>
    </div>
  </section>
</template>