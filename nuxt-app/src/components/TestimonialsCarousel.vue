<template>
  <section class="space-y-8">
    <div class="text-center">
      <p class="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-500">Client stories</p>
      <h2 class="mt-3 font-display text-3xl font-semibold text-slate-900 dark:text-slate-100">
        Realtors trust the Loomadesk team
      </h2>
      <p class="mt-2 text-base text-slate-600 dark:text-slate-300">
        We partner with driven professionals who value reliable execution and thoughtful client care.
      </p>
    </div>
    <div class="relative">
      <div class="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white via-white/60 to-transparent dark:from-slate-950 dark:via-slate-950/80" />
      <div class="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white via-white/60 to-transparent dark:from-slate-950 dark:via-slate-950/80" />
      <div class="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
        <article
          v-for="(testimonial, index) in testimonials"
          :key="testimonial.name"
          class="relative flex min-w-[300px] max-w-md snap-start flex-col justify-between rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-900/80"
        >
          <div class="flex items-center gap-4">
            <div class="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-blue-600 text-lg font-semibold text-white shadow-brand">
              {{ testimonial.initials }}
            </div>
            <div>
              <p class="font-semibold text-slate-900 dark:text-slate-100">{{ testimonial.name }}</p>
              <p class="text-sm text-slate-500 dark:text-slate-400">{{ testimonial.role }}</p>
            </div>
          </div>
          <div class="mt-4 flex gap-1 text-emerald-500" aria-hidden="true">
            <span v-for="star in 5" :key="star">★</span>
          </div>
          <p class="mt-4 text-base text-slate-700 dark:text-slate-200">“{{ testimonial.quote }}”</p>
          <p class="mt-6 flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-300">
            <span class="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Results achieved: {{ testimonial.result }}
          </p>
          <span class="absolute -top-3 right-6 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">
            {{ index + 1 < 10 ? `0${index + 1}` : index + 1 }}
          </span>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const testimonials = [
  {
    name: "Sophie L.",
    role: "Broker, Glebe Realty",
    quote: "Our listings finally move at the pace of our deals. Loomadesk keeps every document and update organized.",
    result: "Inbox cleared in 5 days",
    initials: "SL",
  },
  {
    name: "Marc D.",
    role: "Broker-Owner",
    quote: "Automation workflows trimmed ten hours a week from admin tasks. I can focus on prospecting again.",
    result: "10+ hrs saved weekly",
    initials: "MD",
  },
  {
    name: "Evelyn R.",
    role: "Property Manager",
    quote: "Bilingual support means my clients feel cared for in English and French—no follow-up gets missed.",
    result: "+23% reply rate",
    initials: "ER",
  },
];
</script>
