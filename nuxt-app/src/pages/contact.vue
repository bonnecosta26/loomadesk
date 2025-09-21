<template>
  <div class="space-y-16">
    <section class="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div class="space-y-6">
        <h1 class="text-4xl font-semibold text-slate-900 dark:text-slate-100">Let&apos;s build your support system</h1>
        <p class="text-base text-slate-600 dark:text-slate-300">
          Tell us about your current workload and where you need leverage. We respond within one business day with next steps.
        </p>
        <div class="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <dl class="space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <div>
              <dt class="font-semibold text-slate-900 dark:text-slate-100">Email</dt>
              <dd>
                <a class="text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-400" :href="`mailto:${site.email}`">
                  {{ site.email }}
                </a>
              </dd>
            </div>
            <div>
              <dt class="font-semibold text-slate-900 dark:text-slate-100">Book a call</dt>
              <dd class="mt-2">
                <a :href="site.bookingUrl" target="_blank" rel="noreferrer"
                  class="inline-flex items-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-brand transition hover:bg-emerald-500"
                >
                  Book a Free 15-Min Call
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <div class="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        <ContactForm />
      </div>
    </section>
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">Prefer to self-schedule?</h2>
      <p class="text-sm text-slate-600 dark:text-slate-300">Use our Calendly link to lock in a time that works.</p>
      <BookingEmbed :url="site.bookingUrl" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";

import ContactForm from "~/components/ContactForm.vue";
import BookingEmbed from "~/components/BookingEmbed.vue";
import { useSiteConfig } from "~/composables/useSiteConfig";

const site = useSiteConfig();
const route = useRoute();
const description = "Connect with Loomadesk to book a consultation or request support for virtual assistance and automation services.";
const title = "Contact | Loomadesk";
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
