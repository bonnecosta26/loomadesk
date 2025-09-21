<template>
  <header
    :class="[
      'sticky top-0 z-50 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl transition dark:border-slate-800/60 dark:bg-slate-900/60',
      scrolled ? 'shadow-[0_12px_24px_-20px_rgba(15,23,42,0.45)]' : ''
    ]"
  >
    <div class="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-8">
      <NuxtLink to="/" class="flex items-center gap-3" @click="close">
        <span class="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-blue-600 text-lg font-semibold text-white shadow-brand">
          L
        </span>
        <div class="flex flex-col">
          <span class="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">{{ site.company }}</span>
          <span class="text-[11px] font-medium uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Real Estate Ops</span>
        </div>
      </NuxtLink>
      <nav class="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 lg:flex">
        <NuxtLink
          v-for="item in site.primaryNav"
          :key="item.name"
          :to="item.href"
          class="relative transition hover:text-emerald-600 dark:hover:text-emerald-400"
          :class="{ 'text-emerald-600 dark:text-emerald-400': isActive(item.href) }"
        >
          <span>{{ item.name }}</span>
          <span v-if="isActive(item.href)" class="absolute inset-x-0 -bottom-2 h-0.5 rounded-full bg-emerald-500"></span>
        </NuxtLink>
      </nav>
      <div class="hidden items-center gap-3 lg:flex">
        <button
          type="button"
          class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
          @click="toggleLanguage"
        >
          <span>{{ language === 'en' ? 'EN' : 'FR' }}</span>
          <span class="text-slate-300 dark:text-slate-600">/</span>
          <span>{{ language === 'en' ? 'FR' : 'EN' }}</span>
        </button>
        <NuxtLink
          :to="site.bookingUrl"
          class="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-brand transition hover:bg-emerald-500"
        >
          Book a Free Consultation
        </NuxtLink>
      </div>
      <button
        type="button"
        aria-label="Toggle navigation"
        class="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/70 text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 lg:hidden"
        @click="toggle"
      >
        <span class="sr-only">Toggle navigation</span>
        <span v-if="!open" class="text-lg">☰</span>
        <span v-else class="text-lg">✕</span>
      </button>
    </div>
    <Transition name="fade">
      <div
        v-if="open"
        class="border-t border-slate-200/60 bg-white/95 px-6 py-4 shadow-lg shadow-slate-900/5 backdrop-blur md:px-8 lg:hidden dark:border-slate-800/60 dark:bg-slate-900/95"
      >
        <nav class="space-y-2">
          <NuxtLink
            v-for="item in site.primaryNav"
            :key="item.name"
            :to="item.href"
            class="block rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-600 dark:text-slate-200 dark:hover:bg-slate-800/60"
            :class="{ 'bg-emerald-50 text-emerald-600 dark:bg-slate-800/60': isActive(item.href) }"
            @click="close"
          >
            {{ item.name }}
          </NuxtLink>
          <div class="flex items-center justify-between pt-3">
            <button
              type="button"
              class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
              @click="toggleLanguage"
            >
              <span>{{ language === 'en' ? 'EN' : 'FR' }}</span>
              <span class="text-slate-300 dark:text-slate-600">/</span>
              <span>{{ language === 'en' ? 'FR' : 'EN' }}</span>
            </button>
            <NuxtLink
              :to="site.bookingUrl"
              class="flex flex-1 justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-brand transition hover:bg-emerald-500"
              @click="close"
            >
              Book a Free Consultation
            </NuxtLink>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";
import { useSiteConfig } from "~/composables/useSiteConfig";

const site = useSiteConfig();
const route = useRoute();
const open = ref(false);
const scrolled = ref(false);
const language = ref<'en' | 'fr'>("en");

const toggle = () => {
  open.value = !open.value;
};

const close = () => {
  open.value = false;
};

const toggleLanguage = () => {
  language.value = language.value === "en" ? "fr" : "en";
};

const handleScroll = () => {
  scrolled.value = window.scrollY > 8;
};

const isActive = (path: string) => route.path === path;

onMounted(() => {
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
