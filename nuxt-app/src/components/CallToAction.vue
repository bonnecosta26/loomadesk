<template>
  <section class="relative overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-10 text-white shadow-brand">
    <div class="absolute inset-0 -z-10 bg-card-overlay opacity-40" aria-hidden="true" />
    <div class="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
      <div class="space-y-4 max-w-2xl">
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">Next step</p>
        <h2 class="font-display text-3xl font-semibold leading-tight">List, launch, and follow up faster—without adding overhead.</h2>
        <p class="text-sm text-slate-200">
          Book a 15-minute discovery call to audit your workflows and pinpoint the quick wins we can deliver in the first 30 days.
        </p>
      </div>
      <div class="space-y-3 text-sm">
        <NuxtLink
          :to="site.bookingUrl"
          class="inline-flex w-full justify-center rounded-full bg-emerald-500 px-8 py-3 text-sm font-semibold text-white shadow-brand transition hover:bg-emerald-400"
        >
          Book a Free Consultation
        </NuxtLink>
        <p class="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-300">
          <span class="h-1 w-6 rounded-full bg-emerald-400" aria-hidden="true" />
          No commitment • CREA compliant • Avg. start in 7 days
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useSiteConfig } from "~/composables/useSiteConfig";

const site = useSiteConfig();
</script>
