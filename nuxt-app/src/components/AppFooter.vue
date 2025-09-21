<template>
  <footer class="mt-24 border-t border-slate-200/60 bg-white/90 dark:border-slate-800/60 dark:bg-slate-950">
    <div class="mx-auto max-w-7xl px-6 py-16 md:px-8">
      <div class="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div class="space-y-6">
          <div class="flex items-center gap-3">
            <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-blue-600 text-lg font-semibold text-white shadow-brand">
              L
            </span>
            <div>
              <p class="text-lg font-semibold text-slate-900 dark:text-slate-100">{{ site.company }}</p>
              <p class="text-sm text-slate-600 dark:text-slate-300">{{ site.slogan }}</p>
            </div>
          </div>
          <p class="text-sm text-slate-600 dark:text-slate-300">
            Trusted support for realtors and entrepreneurs in {{ city }}. Bilingual, compliance-ready, and automation-minded.
          </p>
          <div class="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
            <span class="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-4 py-1 dark:border-slate-800/60 dark:bg-slate-900/70">
              <span class="h-3 w-3 rounded-full bg-emerald-500" aria-hidden="true"></span>
              Privacy-first workflows
            </span>
            <span class="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-4 py-1 dark:border-slate-800/60 dark:bg-slate-900/70">
              <span class="h-3 w-3 rounded-full bg-emerald-500" aria-hidden="true"></span>
              1-hour response SLA
            </span>
          </div>
        </div>
        <div class="space-y-4 rounded-3xl border border-slate-200/70 bg-slate-50/80 p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-900/70">
          <h3 class="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-300">Weekly ops briefing</h3>
          <p class="text-sm text-slate-600 dark:text-slate-300">
            Strategies to keep listings moving, inboxes calm, and automations compliant.
          </p>
          <form class="flex flex-col gap-3 sm:flex-row" @submit.prevent>
            <input
              type="email"
              required
              placeholder="you@email.com"
              class="h-11 flex-1 rounded-xl border border-slate-200 bg-white/90 px-4 text-sm text-slate-700 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900/70"
            />
            <button
              type="submit"
              class="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-brand transition hover:bg-emerald-500"
            >
              Join list
            </button>
          </form>
          <p class="text-xs text-slate-400 dark:text-slate-500">No spam. Opt out anytime.</p>
        </div>
      </div>
      <div class="mt-12 grid gap-10 border-t border-slate-200/60 pt-10 text-sm text-slate-600 dark:border-slate-800/60 dark:text-slate-400 md:grid-cols-4">
        <div class="space-y-3">
          <h4 class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Navigation</h4>
          <ul class="space-y-2">
            <li v-for="item in site.primaryNav" :key="item.name">
              <NuxtLink class="transition hover:text-emerald-600 dark:hover:text-emerald-400" :to="item.href">
                {{ item.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div class="space-y-3">
          <h4 class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Connect</h4>
          <ul class="space-y-2">
            <li>
              <a class="flex items-center gap-2 transition hover:text-emerald-600 dark:hover:text-emerald-400" :href="site.socials.linkedin" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a class="flex items-center gap-2 transition hover:text-emerald-600 dark:hover:text-emerald-400" :href="site.socials.instagram" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a class="transition hover:text-emerald-600 dark:hover:text-emerald-400" :href="`mailto:${site.email}`">
                {{ site.email }}
              </a>
            </li>
          </ul>
        </div>
        <div class="space-y-3">
          <h4 class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Resources</h4>
          <ul class="space-y-2">
            <li><NuxtLink to="/blog" class="transition hover:text-emerald-600 dark:hover:text-emerald-400">Blog</NuxtLink></li>
            <li><NuxtLink to="/portfolio" class="transition hover:text-emerald-600 dark:hover:text-emerald-400">Case work</NuxtLink></li>
            <li><NuxtLink to="/privacy" class="transition hover:text-emerald-600 dark:hover:text-emerald-400">Privacy policy</NuxtLink></li>
          </ul>
        </div>
        <div class="space-y-3">
          <h4 class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Compliance</h4>
          <p>We follow CREA/REALTOR (R) branding rules and keep your data inside Canadian-based platforms.</p>
        </div>
      </div>
      <div class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/60 pt-6 text-xs text-slate-500 dark:border-slate-800/60 dark:text-slate-500">
        <p>© {{ year }} {{ site.company }}. All rights reserved.</p>
        <p>Operations crafted in {{ city }}.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useSiteConfig } from "~/composables/useSiteConfig";
import { useLocalizedCity } from "~/composables/useLocalizedCity";

const site = useSiteConfig();
const city = useLocalizedCity();
const year = new Date().getFullYear();
</script>
