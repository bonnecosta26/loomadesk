<template>
  <section class="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-8 shadow-sm dark:border-emerald-500/30 dark:bg-emerald-500/10">
    <div class="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/40 via-transparent to-emerald-500/20 dark:from-slate-900/40" />
    <div class="grid gap-8 md:grid-cols-3">
      <div v-for="stat in stats" :key="stat.label" class="space-y-3">
        <p class="font-display text-4xl font-semibold text-emerald-700 dark:text-emerald-200">{{ stat.value }}</p>
        <p class="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-600 dark:text-emerald-300">{{ stat.label }}</p>
        <p class="text-sm text-emerald-800/80 dark:text-emerald-100/80">{{ stat.description }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  {
    value: "75+",
    label: "Listings prepped",
    description: "Listing kits, MLS input, and marketing collateral ready to launch.",
  },
  {
    value: "10 hrs",
    label: "Time saved weekly",
    description: "Automation audits and workflows reclaim an entire workday.",
  },
  {
    value: "98%",
    label: "Task completion",
    description: "Daily checkpoints, compliance-ready documentation, and transparent reporting.",
  },
];
</script>
