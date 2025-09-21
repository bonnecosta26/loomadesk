import type { Metadata } from "next";

import { CTASection } from "@/components/CTASection";
import { FeatureCards } from "@/components/FeatureCards";
import { Hero } from "@/components/Hero";
import { LogoCloud } from "@/components/LogoCloud";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Stats } from "@/components/Stats";
import { Testimonials } from "@/components/Testimonials";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.company} | Virtual Assistant Agency in ${site.city}`,
  description:
    "Loomadesk delivers bilingual virtual assistant, real estate coordination, and automation support for realtors and entrepreneurs in <Ottawa, ON>.",
};

export default function HomePage() {
  return (
    <div className="space-y-16">
      <Hero />
      <LogoCloud />
      <FeatureCards />
      <section className="grid gap-6 rounded-3xl border border-slate-100 bg-white p-6 md:grid-cols-3">
        {[
          { title: "Bilingual (English/French)", copy: "Serve every client confidently with fluent French and English communication." },
          { title: "Specialized in real estate", copy: "From listings to offers, we understand the paperwork, platforms, and pace." },
          { title: "Blend of human + AI support", copy: "We combine personal assistants with smart automations for leverage." },
        ].map((item) => (
          <div key={item.title} className="space-y-2 rounded-2xl bg-slate-50 p-4">
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="text-sm text-slate-600">{item.copy}</p>
          </div>
        ))}
      </section>
      <Stats />
      <ProcessSteps />
      <Testimonials />
      <CTASection />
    </div>
  );
}
