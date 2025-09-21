"use client";
import { motion } from "framer-motion";
import { ClipboardList, MessageCircle, Rocket, Workflow } from "lucide-react";

import { Card } from "@/components/ui/card";

const features = [
  {
    title: "VA Support",
    description: "Dedicated bilingual assistants manage inboxes, calendars, and client prep with proactive updates.",
    icon: MessageCircle,
  },
  {
    title: "Real Estate Ops",
    description: "Contract-ready listing packages, compliance checks, and showing coordination tailored to your market.",
    icon: ClipboardList,
  },
  {
    title: "Automation",
    description: "Smart workflows trigger follow-ups, nurture leads, and sync data across your CRM and marketing stack.",
    icon: Workflow,
  },
  {
    title: "Marketing",
    description: "Launch-day assets, social batches, and property highlights shipped on brand—every time.",
    icon: Rocket,
  },
];

export function FeatureCards() {
  return (
    <section className="space-y-10">
      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-emerald-600 dark:border-emerald-400/30 dark:text-emerald-300">
          Bilingual EN / FR
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-blue-600 dark:text-blue-300">
          MLS & Compliance Ready
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-300/50 bg-white/70 px-4 py-1 text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200">
          Human + AI Automation
        </span>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="h-full"
          >
            <Card className="group h-full overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-sm transition hover:border-emerald-400/40 hover:shadow-brand dark:border-slate-800/60 dark:bg-slate-900/80">
              <feature.icon className="h-12 w-12 rounded-2xl bg-emerald-500/10 p-3 text-emerald-600 transition group-hover:bg-emerald-500/20 group-hover:text-emerald-500 dark:text-emerald-300" aria-hidden="true" />
              <div className="mt-6 space-y-3">
                <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">{feature.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{feature.description}</p>
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-300">
                  Learn more
                  <span aria-hidden className="text-lg leading-none">→</span>
                </button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

