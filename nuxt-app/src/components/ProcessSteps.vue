<template>
  <section class="rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-sm dark:border-slate-800/60 dark:bg-slate-900/80">
    <div class="mx-auto max-w-3xl text-center">
      <p class="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-500">How we partner</p>
      <h2 class="mt-4 font-display text-3xl font-semibold leading-snug text-slate-900 dark:text-slate-100">
        A concierge process built for busy realtors
      </h2>
      <p class="mt-3 text-base text-slate-600 dark:text-slate-300">
        We integrate with your systems, stay on-brand with your voice, and keep you in the loop with proactive comms.
      </p>
    </div>
    <div class="mt-10 grid gap-8 md:grid-cols-[320px_1fr]">
      <div class="mx-auto hidden w-px bg-gradient-to-b from-emerald-500 via-emerald-500/20 to-transparent md:block" aria-hidden="true" />
      <ol class="space-y-8">
        <li
          v-for="(step, index) in steps"
          :key="step.title"
          class="relative grid gap-4 rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-900/70"
        >
          <div class="flex items-center gap-3">
            <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-lg font-semibold text-emerald-600 dark:text-emerald-300">
              {{ index + 1 < 10 ? `0${index + 1}` : index + 1 }}
            </span>
            <h3 class="font-semibold text-slate-900 dark:text-slate-100">{{ step.title }}</h3>
          </div>
          <p class="text-sm text-slate-600 dark:text-slate-300">{{ step.description }}</p>
          <p class="text-sm font-semibold text-slate-900 dark:text-slate-100">{{ step.outcome }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    title: "Discovery Blueprint",
    description: "Map your workflows, client promises, and tech stack in a focused 45-minute session.",
    outcome: "You leave with a prioritized playbook and time-saved forecast.",
  },
  {
    title: "Onboarding Sprint",
    description: "We document SOPs, connect MLS/CRM tools, and set guardrails for compliance.",
    outcome: "Live dashboards show what we handle—and what’s coming next.",
  },
  {
    title: "Run & Optimize",
    description: "Daily support, weekly insights, and quarterly automation reviews to keep leverage compounding.",
    outcome: "Consistent client experiences with measurable lift every month.",
  },
];
</script>
