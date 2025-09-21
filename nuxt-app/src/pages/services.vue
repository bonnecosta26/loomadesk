<template>
  <div class="space-y-16">
    <section class="space-y-4 text-center">
      <h1 class="text-4xl font-semibold text-slate-900 dark:text-slate-100">Clear services, clear outcomes.</h1>
      <p class="text-base text-slate-600 dark:text-slate-300">
        Every engagement starts with a playbook so you know exactly what is covered and how we measure success.
      </p>
    </section>
    <div class="grid gap-8 lg:grid-cols-3">
      <article
        v-for="service in services"
        :key="service.title"
        class="flex h-full flex-col rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-brand dark:border-slate-800 dark:bg-slate-900/80"
      >
        <header class="space-y-2">
          <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">{{ service.title }}</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300">{{ service.description }}</p>
        </header>
        <ul class="mt-6 flex flex-1 flex-col justify-between space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <li v-for="item in service.items" :key="item" class="flex items-start gap-3">
            <span class="mt-1 block h-2 w-2 rounded-full bg-emerald-500" aria-hidden></span>
            <span>{{ item }}</span>
          </li>
        </ul>
        <NuxtLink
          to="/contact"
          class="mt-6 inline-flex w-full justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-200"
        >
          Get Started
        </NuxtLink>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";

import { useSiteConfig } from "~/composables/useSiteConfig";

const services = [
  {
    title: "Virtual Assistance",
    description: "Delegate the daily admin tasks that slow your deals.",
    items: [
      "Email triage with templated responses and routing",
      "Calendar management for showings, calls, and holds",
      "Data entry across CRM, MLS, and reporting sheets",
      "Document prep and formatting for client-facing materials",
    ],
  },
  {
    title: "Real Estate Support",
    description: "Keep every listing on track from launch to closing.",
    items: [
      "Listing management with compliance-ready checklists",
      "Flyer and brochure creation in your brand style",
      "CRM hygiene and tagging to protect your pipeline",
      "Warm follow-up to nurture buyer and seller leads",
    ],
  },
  {
    title: "Automation & Marketing",
    description: "Systemize client touchpoints and stay visible.",
    items: [
      "Chatbots that capture leads after-hours",
      "Workflow automation connecting your favorite tools",
      "Social media scheduling with ready-to-post content",
      "Reporting dashboards with weekly performance insights",
    ],
  },
];

const site = useSiteConfig();
const route = useRoute();
const description = "Explore Loomadesk virtual assistance, real estate support, and automation services for realtors and entrepreneurs.";
const title = "Services | Loomadesk";
const canonical = computed(() => `https://${site.domain}${route.path}`);
const ogImage = `https://${site.domain}/og.jpg`;

useHead({
  title,
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: canonical.value },
    { property: "og:image", content: ogImage },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  ],
  link: [{ rel: "canonical", href: canonical.value }],
});
</script>
