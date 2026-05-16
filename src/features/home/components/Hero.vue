<template>
  <section
    id="hero"
    class="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-50 to-white dark:from-[#1a233d] dark:to-brand-blue transition-colors duration-500"
  >
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-20 right-10 w-96 h-96 border border-brand-blue/5 dark:border-white/5 rounded-full" />
      <div class="absolute bottom-32 left-20 w-72 h-72 border border-brand-blue/5 dark:border-white/5 rounded-full" />
    </div>

    <div class="relative z-10 max-w-6xl mx-auto px-6 text-center">
      <div class="space-y-12">
        <div class="flex justify-center reveal">
          <div class="relative">
            <div class="absolute inset-0 bg-brand-blue/10 dark:bg-white/5 rounded-full blur-2xl scale-110" />
            <img
              src="/profile.png"
              alt="Navy (V)"
              class="relative w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-2 border-brand-blue/20 dark:border-white/20 shadow-xl"
            />
          </div>
        </div>

        <div class="space-y-6 reveal">
          <h1 class="text-4xl md:text-5xl tracking-tight text-brand-blue dark:text-white leading-none">
            Navy Laiysema <span class="text-brand-blue/60 dark:text-white/60">(V)</span>
          </h1>
          <p class="text-xl sm:text-2xl md:text-3xl text-brand-blue/70 dark:text-white/70 tracking-wide max-w-4xl mx-auto">
            Co-Founder & CTO at PorTCAS
          </p>
        </div>
      </div>
    </div>
  </section>
</template>