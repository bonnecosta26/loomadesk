<template>
  <div class="space-y-16">
    <HeroSection />
    <LogoCloud />
    <FeatureCards />
    <TimeSavingsCalculator />
    <StatsSection />
    <ProcessSteps />
    <TestimonialsCarousel />
    <PricingTable />
    <PortfolioGrid />
    <CallToAction />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";

import HeroSection from "~/components/HeroSection.vue";
import LogoCloud from "~/components/LogoCloud.vue";
import FeatureCards from "~/components/FeatureCards.vue";
import StatsSection from "~/components/StatsSection.vue";
import ProcessSteps from "~/components/ProcessSteps.vue";
import TestimonialsCarousel from "~/components/TestimonialsCarousel.vue";
import PricingTable from "~/components/PricingTable.vue";
import PortfolioGrid from "~/components/PortfolioGrid.vue";
import CallToAction from "~/components/CallToAction.vue";
import TimeSavingsCalculator from "~/components/TimeSavingsCalculator.vue";
import { useSiteConfig } from "~/composables/useSiteConfig";

const site = useSiteConfig();
const route = useRoute();
const description = "Loomadesk delivers bilingual virtual assistant, real estate coordination, and automation support for realtors and entrepreneurs in Ottawa, ON.";
const canonical = computed(() => `https://${site.domain}${route.path === '/' ? '' : route.path}`);
const ogImage = `https://${site.domain}/og.jpg`;

useHead({
  title: `${site.company} | Virtual Assistant Agency in ${site.city}`,
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: `${site.company} | Virtual Assistant Agency in ${site.city}` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: canonical.value },
    { property: "og:image", content: ogImage },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: `${site.company} | Virtual Assistant Agency in ${site.city}` },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  ],
  link: [{ rel: "canonical", href: canonical.value }],
});
</script>
