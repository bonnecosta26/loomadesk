<template>
  <section class="space-y-12">
    <div class="text-center">
      <p class="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-500">Pricing</p>
      <h2 class="mt-3 font-display text-3xl font-semibold text-slate-900 dark:text-slate-100">
        Flexible retainers that scale with your pipeline
      </h2>
      <p class="mt-2 text-base text-slate-600 dark:text-slate-300">
        Choose your cadence. Quarterly retainers save an average of 10% and lock in dedicated coverage.
      </p>
      <div class="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 p-1 text-sm shadow-sm dark:border-slate-800/60 dark:bg-slate-900/70">
        <button
          type="button"
          :class="['rounded-full px-4 py-1 text-sm font-semibold transition', billing === 'monthly' ? 'bg-slate-900 text-white shadow-brand dark:bg-white dark:text-slate-900' : 'text-slate-600 hover:text-emerald-600 dark:text-slate-300']"
          @click="billing = 'monthly'"
        >
          Monthly
        </button>
        <button
          type="button"
          :class="['rounded-full px-4 py-1 text-sm font-semibold transition', billing === 'quarterly' ? 'bg-slate-900 text-white shadow-brand dark:bg-white dark:text-slate-900' : 'text-slate-600 hover:text-emerald-600 dark:text-slate-300']"
          @click="billing = 'quarterly'"
        >
          Quarterly (save 10%)
        </button>
      </div>
    </div>
    <div class="relative rounded-3xl border border-slate-200/70 bg-subtle-grid bg-[length:20px_20px] p-8 dark:border-slate-800/60">
      <div class="absolute inset-0 -z-10 bg-white/85 backdrop-blur dark:bg-slate-900/80" />
      <div class="relative grid gap-8 lg:grid-cols-3">
        <article
          v-for="tier in tiers"
          :key="tier.name"
          :class="['relative h-full overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-sm transition hover:border-emerald-400/40 hover:shadow-brand dark:border-slate-800/60 dark:bg-slate-900/80', tier.highlight ? 'ring-2 ring-emerald-500' : '']"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                {{ tier.highlight ? 'Best value' : 'Retainer' }}
              </p>
              <h3 class="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{{ tier.name }}</h3>
            </div>
            <span v-if="tier.highlight" class="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-600 dark:text-emerald-300">
              Most popular
            </span>
          </div>
          <p class="mt-6 text-lg font-semibold text-slate-900 dark:text-slate-100">{{ formatRange(tier.monthlyRange) }}</p>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{{ tier.description }}</p>
          <ul class="mt-6 space-y-3">
            <li v-for="feature in tier.features" :key="feature" class="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span class="mt-0.5 block h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
              <span>{{ feature }}</span>
            </li>
          </ul>
          <div class="mt-8">
            <NuxtLink
              :to="site.bookingUrl"
              :class="['inline-flex w-full justify-center rounded-full px-6 py-3 text-sm font-semibold transition', tier.highlight ? 'bg-emerald-600 text-white shadow-brand hover:bg-emerald-500' : 'border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-200']"
            >
              Let’s talk
            </NuxtLink>
          </div>
        </article>
      </div>
    </div>
    <div class="rounded-3xl border border-dashed border-slate-300/70 bg-white/80 p-6 text-center shadow-sm dark:border-slate-700/60 dark:bg-slate-900/80">
      <p class="text-base font-semibold text-slate-700 dark:text-slate-200">Need a project or launch-only sprint?</p>
      <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
        We’ll scope a bespoke package in 48 hours. Book a call and share your goals.
      </p>
      <div class="mt-4 flex justify-center">
        <NuxtLink
          :to="site.bookingUrl"
          class="inline-flex items-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-brand transition hover:bg-emerald-500"
        >
          Book a Free Call
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useSiteConfig } from "~/composables/useSiteConfig";

type Tier = {
  name: string;
  monthlyRange: [number, number];
  description: string;
  features: string[];
  highlight?: boolean;
};

const site = useSiteConfig();
const billing = ref<'monthly' | 'quarterly'>("monthly");

const tiers: Tier[] = [
  {
    name: "Starter",
    monthlyRange: [300, 500],
    description: "For solo agents who need reliable task coverage and fast responses.",
    features: [
      "Inbox triage with same-day replies",
      "Calendar holds, confirmations, and reminders",
      "Offer + addendum formatting with compliance checks",
      "Weekly progress recap + open action items",
      "Shared task hub for new requests",
    ],
  },
  {
    name: "Growth",
    monthlyRange: [600, 800],
    description: "Our most popular plan—bilingual coverage plus listing coordination and automation support.",
    features: [
      "Everything in Starter with EN / FR client comms",
      "Listing prep: docs, marketing assets, showing coordination",
      "CRM hygiene and pipeline updates",
      "Lead nurture automations + sequence management",
      "Monthly analytics with leverage recommendations",
      "Dedicated VA with surge coverage",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    monthlyRange: [1000, 1200],
    description: "For brokerages that want full VA, automation, and marketing horsepower.",
    features: [
      "Everything in Growth plus branded marketing campaigns",
      "Full MLS package turnarounds in under 24 hours",
      "Automation design across CRM, email, and chatbots",
      "Lead scoring dashboards + pipeline alerts",
      "Vendor coordination + transaction milestone tracking",
      "Quarterly strategy intensives with automation specialists",
    ],
  },
];

const formatRange = (range: [number, number]) => {
  const [min, max] = range;
  if (billing.value === "monthly") {
    return `$${min}-${max} / month`;
  }
  const quarterlyMin = Math.round(min * 3 * 0.9);
  const quarterlyMax = Math.round(max * 3 * 0.9);
  return `$${quarterlyMin}-${quarterlyMax} / quarter (save 10%)`;
};
</script>
