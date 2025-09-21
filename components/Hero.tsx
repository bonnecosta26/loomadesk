"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Building2, CalendarClock, Languages, ShieldCheck, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const metrics = [
  { label: "Avg. response", value: "1h" },
  { label: "Task completion", value: "98%" },
  { label: "Bilingual", value: "EN / FR" },
];

const listingStrip = [
  {
    address: "117 Richmond Rd",
    city: site.city,
    badges: ["CRM", "Follow-ups"],
    kpi: "Inbox to zero in 5 days",
  },
  {
    address: "28 Lisgar St",
    city: site.city,
    badges: ["Listings", "Automation"],
    kpi: "15+ listings prepped/month",
  },
  {
    address: "412 Sussex Dr",
    city: site.city,
    badges: ["Client Care", "Chatbot"],
    kpi: "+23% reply rate",
  },
  {
    address: "908 Preston St",
    city: site.city,
    badges: ["Calendar", "Compliance"],
    kpi: "Offers out in <24h",
  },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const marqueeCards = [...listingStrip, ...listingStrip];

  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 p-8 shadow-sm transition dark:border-slate-800 dark:bg-slate-900/80 sm:p-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-slate-900/6 via-transparent to-emerald-500/5 dark:from-emerald-500/10"
      />
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-4 py-1 text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200">
            <ShieldCheck className="h-4 w-4" /> Trusted by realtors in {site.city}
          </div>
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-slate-600 dark:text-slate-300">
              <Sparkles className="h-4 w-4 text-emerald-500" /> List, launch & follow up faster
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-slate-100">
              Virtual assistant & automation support built for modern real estate teams.
            </h1>
            <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Loomadesk pairs bilingual talent and intelligent workflows so you can prep listings, nurture buyers, and keep every deal on track without the admin drag.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={site.bookingUrl}>
                  Book a Free Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/pricing">See Packages</Link>
              </Button>
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">No commitment. We follow CREA/REALTOR (R) guidelines.</span>
          </div>
          <dl className="grid gap-6 sm:grid-cols-3">
            {metrics.map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200/70 bg-white/80 p-4 text-slate-700 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{item.label}</dt>
                <dd className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 dark:border-slate-700 dark:bg-slate-900/60">
              <CalendarClock className="h-4 w-4 text-emerald-500" /> Concierge onboarding in 7 days
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 dark:border-slate-700 dark:bg-slate-900/60">
              <Languages className="h-4 w-4 text-emerald-500" /> Native English + French team
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 dark:border-slate-700 dark:bg-slate-900/60">
              <Building2 className="h-4 w-4 text-emerald-500" /> MLS, KVCore, Follow Up Boss experts
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
          className="relative hidden h-full w-full flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-slate-900 text-slate-100 shadow-lg shadow-emerald-500/10 lg:flex"
        >
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-900 via-slate-900/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
          <motion.div
            className="flex flex-col"
            animate={prefersReducedMotion ? undefined : { y: "-50%" }}
            transition={prefersReducedMotion ? undefined : { duration: 18, repeat: Infinity, ease: "linear" }}
          >
            {marqueeCards.map((card, index) => (
              <div
                key={`${card.address}-${index}`}
                className="mx-4 my-3 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-emerald-300">Listing support</p>
                    <p className="mt-2 font-semibold text-lg text-white">{card.address}</p>
                    <p className="text-sm text-slate-100/70">{card.city}</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">
                    Active
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {card.badges.map((badge) => (
                    <span
                      key={`${card.address}-${badge}`}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/80"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-emerald-200">
                  <span>{card.kpi}</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}



