<template>
  <div class="space-y-16">
    <section class="space-y-6">
      <h1 class="text-4xl font-semibold text-slate-900 dark:text-slate-100">Our Story</h1>
      <div class="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div class="space-y-6 text-base text-slate-600 dark:text-slate-300">
          <p>
            Loomadesk started when our founder saw top-producing agents and entrepreneurs stall because admin tasks
            swallowed their energy. We built a bilingual team that understands real estate paperwork, launch cycles,
            and the systems that keep relationships warm.
          </p>
          <div class="grid gap-6 sm:grid-cols-2">
            <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
              <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">Mission</h2>
              <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">Helping realtors and entrepreneurs save time.</p>
            </div>
            <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
              <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">Vision</h2>
              <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">Scale with VA + automation for compounding leverage.</p>
            </div>
          </div>
        </div>
        <div class="relative flex justify-center">
          <img
            src="/about/loomadesk-team.png"
            alt="Loomadesk team collaborating in the studio"
            class="h-full w-full max-w-lg rounded-3xl object-cover shadow-lg"
          />
        </div>
      </div>
    </section>
    <section class="grid gap-8 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 md:grid-cols-2 md:items-center">
      <div class="space-y-4">
        <h2 class="text-3xl font-semibold text-slate-900 dark:text-slate-100">Our Edge</h2>
        <p class="text-base text-slate-600 dark:text-slate-300">
          We blend precise operations with proactive strategy so your business can stay consistent even on your busiest weeks.
        </p>
        <ul class="space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <li v-for="item in edgePoints" :key="item" class="flex items-start gap-2">
            <span class="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
      <div class="space-y-4 rounded-3xl bg-blue-50/80 p-6 dark:bg-slate-800/60">
        <h3 class="text-xl font-semibold text-slate-900 dark:text-slate-100">Who we partner with</h3>
        <p class="text-sm text-slate-600 dark:text-slate-300">
          Boutique brokerages, solo agents, property managers, and founders who want consistent client experiences and cleaner operations without hiring full-time staff.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";

import { useSiteConfig } from "~/composables/useSiteConfig";

const edgePoints = [
  "Bilingual EN/FR team supporting clients in their language of choice.",
  "Real-estate specialization with MLS, CRM, and compliance know-how.",
  "Human + AI approach that keeps your voice while automating the busywork.",
];

const site = useSiteConfig();
const route = useRoute();
const description = "Learn how Loomadesk partners with realtors and small businesses to deliver bilingual VA and automation support.";
const title = `About ${site.company}`;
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
