import type { Metadata } from "next";
import Image from "next/image";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${site.company}`,
  description: "Learn how Loomadesk partners with realtors and small businesses to deliver bilingual VA and automation support.",
};

export default function AboutPage() {
  return (
    <div className="space-y-16">
      <section className="space-y-6">
        <h1 className="text-4xl font-semibold text-slate-900">Our Story</h1>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-6 text-base text-slate-600">
            <p>
              Loomadesk started when our founder saw top-producing agents and entrepreneurs stall because admin tasks
              swallowed their energy. We built a bilingual team that understands real estate paperwork, launch cycles,
              and the systems that keep relationships warm.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-semibold text-slate-900">Mission</h2>
                <p className="mt-3 text-sm text-slate-600">Helping realtors and entrepreneurs save time.</p>
              </div>
              <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-semibold text-slate-900">Vision</h2>
                <p className="mt-3 text-sm text-slate-600">Scale with VA + automation for compounding leverage.</p>
              </div>
            </div>
          </div>
          <div className="relative flex justify-center">
            <Image
              src="/about/loomadesk-team.png"
              alt="Loomadesk team collaborating in the studio"
              width={640}
              height={480}
              className="h-full w-full max-w-lg rounded-3xl object-cover shadow-lg"
            />
          </div>
        </div>
      </section>
      <section className="grid gap-8 rounded-3xl border border-slate-100 bg-white p-8 md:grid-cols-2 md:items-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold text-slate-900">Our Edge</h2>
          <p className="text-base text-slate-600">
            We blend precise operations with proactive strategy so your business can stay consistent even on your busiest weeks.
          </p>
          <ul className="space-y-3 text-sm text-slate-600">
            {[
              "Bilingual EN/FR team supporting clients in their language of choice.",
              "Real-estate specialization with MLS, CRM, and compliance know-how.",
              "Human + AI approach that keeps your voice while automating the busywork.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4 rounded-3xl bg-blue-50/80 p-6">
          <h3 className="text-xl font-semibold text-slate-900">Who we partner with</h3>
          <p className="text-sm text-slate-600">
            Boutique brokerages, solo agents, property managers, and founders who want consistent client experiences and cleaner operations without hiring full-time staff.
          </p>
        </div>
      </section>
    </div>
  );
}
