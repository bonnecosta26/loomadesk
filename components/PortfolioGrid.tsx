"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, X } from "lucide-react";

const portfolioItems = [
  {
    title: "MLS Listing Package",
    image: "/portfolio/property-package.svg",
    alt: "MLS package preview",
    before: "Assets scattered across folders, inconsistent branding, and missing disclosures.",
    after: "Single-click package with MLS copy, media, disclosures, and branded collateral ready in 12 hours.",
    kpis: ["-8 h/week", "24h turnaround", "0 compliance flags"],
  },
  {
    title: "CRM Revamp",
    image: "/portfolio/crm-demo.svg",
    alt: "CRM dashboard",
    before: "1,200 contacts with duplicates and stale stages made follow-up unpredictable.",
    after: "Segmented pipelines with automations triggering nurture and re-engagement tasks automatically.",
    kpis: ["+23% reply rate", "98% data hygiene", "6 new automations"],
  },
  {
    title: "Launch-Day Collateral",
    image: "/portfolio/flyer-sample.svg",
    alt: "Branded flyer",
    before: "Generic templates and last-minute design requests slowed down new listings.",
    after: "Branded flyers, social batches, and email blasts delivered three days before launch.",
    kpis: ["3-day lead time", "100% brand compliance", "15 assets / launch"],
  },
  {
    title: "Automation Blueprint",
    image: "/portfolio/workflow-diagram.svg",
    alt: "Automation diagram",
    before: "Manual reminders across email, SMS, and Slack kept slipping through.",
    after: "Connected workflow triggering follow-ups, task assignments, and client touchpoints automatically.",
    kpis: ["-12 manual tasks", "+18% show-up rate", "5 tool integrations"],
  },
  {
    title: "Inbox Control",
    image: "/portfolio/inbox-organization.svg",
    alt: "Inbox organization",
    before: "Overflowing inbox with delayed replies and no tracking for VIP clients.",
    after: "Shared inbox with VIP filters, templates, and SLA dashboards monitored daily.",
    kpis: ["1h avg response", "0 missed VIPs", "Daily QA"],
  },
  {
    title: "Social Pipeline",
    image: "/portfolio/social-batch.svg",
    alt: "Social calendar",
    before: "Irregular posting schedule and ad-hoc captions.",
    after: "30-day content calendar, scheduled posts, and engagement tracking.",
    kpis: ["4x posting cadence", "+3k impressions", "2h setup"],
  },
];

export function PortfolioGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex !== null ? portfolioItems[activeIndex] : null;

  return (
    <section className="space-y-8">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-500">Case work</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Operational wins across listings, automation, and marketing
        </h2>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
          Tap any project to see the before-and-after and the measurable lift.
        </p>
      </div>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {portfolioItems.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative mb-4 inline-flex w-full flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 text-left shadow-sm transition hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-800/60 dark:bg-slate-900/80"
          >
            <div className="relative">
              <Image src={item.image} alt={item.alt} width={640} height={400} className="h-56 w-full object-cover" />
              <div className="absolute inset-0 bg-card-overlay opacity-60" aria-hidden="true" />
              <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white">
                Case study
              </span>
            </div>
            <div className="space-y-3 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{item.after}</p>
              <div className="flex flex-wrap gap-2">
                {item.kpis.map((kpi) => (
                  <span
                    key={`${item.title}-${kpi}`}
                    className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300"
                  >
                    {kpi}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition group-hover:text-emerald-500 dark:text-emerald-300">
                View case <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        ))}
      </div>
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-10" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-200/70 bg-white/95 p-8 shadow-2xl dark:border-slate-800/60 dark:bg-slate-900/90">
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/70 text-slate-500 transition hover:text-slate-900 dark:border-slate-700 dark:text-slate-300"
              aria-label="Close portfolio detail"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{activeItem.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {activeItem.kpis.map((kpi) => (
                    <span
                      key={`modal-${activeItem.title}-${kpi}`}
                      className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300"
                    >
                      {kpi}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 rounded-3xl border border-slate-200/70 bg-slate-50/70 p-6 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Before</p>
                  <p className="mt-2 leading-relaxed">{activeItem.before}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-600 dark:text-emerald-300">After</p>
                  <p className="mt-2 leading-relaxed">{activeItem.after}</p>
                </div>
              </div>
              <p className="text-base text-slate-700 dark:text-slate-200">
                Want results like this? Book a discovery call and we’ll scope your case within 48 hours.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
