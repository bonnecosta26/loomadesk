<template>
  <div class="rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-900/80">
    <div class="flex items-center gap-3">
      <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
        🧮
      </div>
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Mini calculator</p>
        <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-100">Estimate hours we save weekly</h3>
      </div>
    </div>
    <div class="mt-6 grid gap-4 sm:grid-cols-2">
      <label class="text-sm font-medium text-slate-600 dark:text-slate-300">
        Weekly emails to triage
        <input
          type="number"
          min="0"
          v-model.number="weeklyEmails"
          class="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white/90 px-4 text-sm text-slate-700 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900/70"
        />
      </label>
      <label class="text-sm font-medium text-slate-600 dark:text-slate-300">
        Listings launched per month
        <input
          type="number"
          min="0"
          v-model.number="listingsPerMonth"
          class="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white/90 px-4 text-sm text-slate-700 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900/70"
        />
      </label>
    </div>
    <div class="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-200">
      <p class="font-semibold">
        Projected hours saved: <span class="text-lg">{{ hoursSaved }}</span> hrs / week
      </p>
      <p class="mt-1 text-xs uppercase tracking-[0.24em]">Includes bilingual inbox, listing packages & automation</p>
    </div>
    <NuxtLink
      :to="site.bookingUrl"
      class="mt-6 inline-flex w-full justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-brand transition hover:bg-emerald-500"
    >
      Review my numbers
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useSiteConfig } from "~/composables/useSiteConfig";

const site = useSiteConfig();
const weeklyEmails = ref(40);
const listingsPerMonth = ref(6);

const hoursSaved = computed(() => {
  const emailSavings = weeklyEmails.value * 0.12;
  const listingSavings = listingsPerMonth.value * 2.5;
  return Math.round((emailSavings + listingSavings) * 10) / 10;
});
</script>
