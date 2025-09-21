<template>
  <div v-if="url" class="space-y-4">
    <button
      type="button"
      class="inline-flex items-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-200"
      @click="open = !open"
    >
      {{ open ? 'Hide Calendar' : 'Show Embedded Calendar' }}
    </button>
    <div v-if="open" class="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700">
      <iframe :src="url" title="Book a consultation" class="h-[700px] w-full" loading="lazy" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

defineProps<{ url: string }>();
const open = ref(false);
</script>
