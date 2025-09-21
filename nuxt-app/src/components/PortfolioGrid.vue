<template>
  <section class="space-y-8">
    <div class="text-center">
      <p class="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-500">Case work</p>
      <h2 class="mt-3 font-display text-3xl font-semibold text-slate-900 dark:text-slate-100">
        Operational wins across listings, automation, and marketing
      </h2>
      <p class="mt-2 text-base text-slate-600 dark:text-slate-300">
        Tap any project to see the before-and-after and the measurable lift.
      </p>
    </div>
    <div class="columns-1 gap-4 sm:columns-2 lg:columns-3">
      <button
        v-for="(item, index) in items"
        :key="item.title"
        type="button"
        class="group relative mb-4 inline-flex w-full flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 text-left shadow-sm transition hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-800/60 dark:bg-slate-900/80"
        @click="activeIndex = index"
      >
        <div class="relative">
          <img :src="item.image" :alt="item.alt" class="h-56 w-full object-cover" />
          <div class="absolute inset-0 bg-card-overlay opacity-60" aria-hidden="true" />
          <span class="absolute left-4 top-4 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white">
            Case study
          </span>
        </div>
        <div class="space-y-3 p-6">
          <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-100">{{ item.title }}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-300">{{ item.after }}</p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="kpi in item.kpis"
              :key="`${item.title}-${kpi}`"
              class="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300"
            >
              {{ kpi }}
            </span>
          </div>
          <span class="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition group-hover:text-emerald-500 dark:text-emerald-300">
            View case <span aria-hidden class="text-lg">→</span>
          </span>
        </div>
      </button>
    </div>
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="activeItem"
          class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-10"
          role="dialog"
          aria-modal="true"
        >
          <div class="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-200/70 bg-white/95 p-8 shadow-2xl dark:border-slate-800/60 dark:bg-slate-900/90">
            <button
              type="button"
              class="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/70 text-slate-500 transition hover:text-slate-900 dark:border-slate-700 dark:text-slate-300"
              aria-label="Close portfolio detail"
              @click="activeIndex = null"
            >
              ✕
            </button>
            <div class="space-y-6">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <h3 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">{{ activeItem.title }}</h3>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="kpi in activeItem.kpis"
                    :key="`modal-${activeItem.title}-${kpi}`"
                    class="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300"
                  >
                    {{ kpi }}
                  </span>
                </div>
              </div>
              <div class="grid gap-4 rounded-3xl border border-slate-200/70 bg-slate-50/70 p-6 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 md:grid-cols-2">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Before</p>
                  <p class="mt-2 leading-relaxed">{{ activeItem.before }}</p>
                </div>
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-600 dark:text-emerald-300">After</p>
                  <p class="mt-2 leading-relaxed">{{ activeItem.after }}</p>
                </div>
              </div>
              <p class="text-base text-slate-700 dark:text-slate-200">
                Want results like this? Book a discovery call and we’ll scope your case within 48 hours.
              </p>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

const items = [
  {
    title: "MLS Listing Package",
    image: "/portfolio/property-package.svg",
    alt: "MLS package preview",
    before: "Assets scattered across folders, inconsistent branding, and missing disclosures.",
    after: "Single-click package with MLS copy, media, disclosures, and branded collateral ready in 12 hours.",
    kpis: ["-8 h/week", "24h turnaround", "0 compliance flags"],
  },
  {
    title: "CRM Revamp",
    image: "/portfolio/crm-demo.svg",
    alt: "CRM dashboard",
    before: "1,200 contacts with duplicates and stale stages made follow-up unpredictable.",
    after: "Segmented pipelines with automations triggering nurture and re-engagement tasks automatically.",
    kpis: ["+23% reply rate", "98% data hygiene", "6 new automations"],
  },
  {
    title: "Launch-Day Collateral",
    image: "/portfolio/flyer-sample.svg",
    alt: "Branded flyer",
    before: "Generic templates and last-minute design requests slowed down new listings.",
    after: "Branded flyers, social batches, and email blasts delivered three days before launch.",
    kpis: ["3-day lead time", "100% brand compliance", "15 assets / launch"],
  },
  {
    title: "Automation Blueprint",
    image: "/portfolio/workflow-diagram.svg",
    alt: "Automation diagram",
    before: "Manual reminders across email, SMS, and Slack kept slipping through.",
    after: "Connected workflow triggering follow-ups, task assignments, and client touchpoints automatically.",
    kpis: ["-12 manual tasks", "+18% show-up rate", "5 tool integrations"],
  },
  {
    title: "Inbox Control",
    image: "/portfolio/inbox-organization.svg",
    alt: "Inbox organization",
    before: "Overflowing inbox with delayed replies and no tracking for VIP clients.",
    after: "Shared inbox with VIP filters, templates, and SLA dashboards monitored daily.",
    kpis: ["1h avg response", "0 missed VIPs", "Daily QA"],
  },
  {
    title: "Social Pipeline",
    image: "/portfolio/social-batch.svg",
    alt: "Social calendar",
    before: "Irregular posting schedule and ad-hoc captions.",
    after: "30-day content calendar, scheduled posts, and engagement tracking.",
    kpis: ["4x posting cadence", "+3k impressions", "2h setup"],
  },
];

const activeIndex = ref<number | null>(null);
const activeItem = computed(() => (activeIndex.value !== null ? items[activeIndex.value] : null));
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
