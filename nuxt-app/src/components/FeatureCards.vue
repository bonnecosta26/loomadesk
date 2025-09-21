<template>
  <section class="space-y-10">
    <div class="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
      <span class="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-emerald-600 dark:border-emerald-400/30 dark:text-emerald-300">
        Bilingual EN / FR
      </span>
      <span class="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-blue-600 dark:text-blue-300">
        MLS & Compliance Ready
      </span>
      <span class="inline-flex items-center gap-2 rounded-full border border-slate-300/50 bg-white/70 px-4 py-1 text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200">
        Human + AI Automation
      </span>
    </div>
    <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <div
        v-for="feature in features"
        :key="feature.title"
        class="group h-full overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-brand dark:border-slate-800/60 dark:bg-slate-900/80"
      >
        <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 transition group-hover:bg-emerald-500/20 group-hover:text-emerald-500 dark:text-emerald-300">
          <component :is="feature.icon" class="h-6 w-6" />
        </div>
        <div class="mt-6 space-y-3">
          <h3 class="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">{{ feature.title }}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-300">{{ feature.description }}</p>
          <span class="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition group-hover:text-emerald-500 dark:text-emerald-300">
            Learn more <span aria-hidden class="text-lg leading-none">→</span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ClipboardList, MessageCircle, Rocket, Workflow } from "lucide-vue-next";

const features = [
  {
    title: "VA Support",
    description: "Dedicated bilingual assistants manage inboxes, calendars, and client prep with proactive updates.",
    icon: MessageCircle,
  },
  {
    title: "Real Estate Ops",
    description: "Contract-ready listing packages, compliance checks, and showing coordination tailored to your market.",
    icon: ClipboardList,
  },
  {
    title: "Automation",
    description: "Smart workflows trigger follow-ups, nurture leads, and sync data across your CRM and marketing stack.",
    icon: Workflow,
  },
  {
    title: "Marketing",
    description: "Launch-day assets, social batches, and property highlights shipped on brand—every time.",
    icon: Rocket,
  },
];
</script>
