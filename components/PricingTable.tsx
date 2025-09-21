"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { site } from "@/lib/site";

type Tier = {
  name: string;
  monthlyRange: [number, number];
  description: string;
  features: string[];
  highlight?: boolean;
};

const tiers: Tier[] = [
  {
    name: "Starter",
    monthlyRange: [300, 500],
    description: "For solo agents who need reliable task coverage and fast responses.",
    features: [
      "Inbox triage with same-day replies",
      "Calendar holds, confirmations, and reminders",
      "Offer + addendum formatting with compliance checks",
      "Weekly progress recap + open action items",
      "Shared task hub for new requests",
    ],
  },
  {
    name: "Growth",
    monthlyRange: [600, 800],
    description: "Our most popular plan—bilingual coverage plus listing coordination and automation support.",
    features: [
      "Everything in Starter with EN / FR client comms",
      "Listing prep: docs, marketing assets, showing coordination",
      "CRM hygiene and pipeline updates",
      "Lead nurture automations + sequence management",
      "Monthly analytics with leverage recommendations",
      "Dedicated VA with surge coverage",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    monthlyRange: [1000, 1200],
    description: "For brokerages that want full VA, automation, and marketing horsepower.",
    features: [
      "Everything in Growth plus branded marketing campaigns",
      "Full MLS package turnarounds in under 24 hours",
      "Automation design across CRM, email, and chatbots",
      "Lead scoring dashboards + pipeline alerts",
      "Vendor coordination + transaction milestone tracking",
      "Quarterly strategy intensives with automation specialists",
    ],
  },
];

function formatRange([min, max]: [number, number], cadence: "monthly" | "quarterly") {
  if (cadence === "monthly") {
    return `$${min.toLocaleString()}-${max.toLocaleString()} / month`;
  }
  const quarterlyMin = Math.round(min * 3 * 0.9);
  const quarterlyMax = Math.round(max * 3 * 0.9);
  return `$${quarterlyMin.toLocaleString()}-${quarterlyMax.toLocaleString()} / quarter (save 10%)`;
}

export function PricingTable() {
  const [billing, setBilling] = useState<"monthly" | "quarterly">("monthly");

  return (
    <section className="space-y-12">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-500">Pricing</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Flexible retainers that scale with your pipeline
        </h2>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
          Choose your cadence. Quarterly retainers save an average of 10% and lock in dedicated coverage.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 p-1 text-sm shadow-sm dark:border-slate-800/60 dark:bg-slate-900/70">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`rounded-full px-4 py-1 text-sm font-semibold transition ${
              billing === "monthly"
                ? "bg-slate-900 text-white shadow-brand dark:bg-white dark:text-slate-900"
                : "text-slate-600 hover:text-emerald-600 dark:text-slate-300"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("quarterly")}
            className={`rounded-full px-4 py-1 text-sm font-semibold transition ${
              billing === "quarterly"
                ? "bg-slate-900 text-white shadow-brand dark:bg-white dark:text-slate-900"
                : "text-slate-600 hover:text-emerald-600 dark:text-slate-300"
            }`}
          >
            Quarterly (save 10%)
          </button>
        </div>
      </div>
      <div className="relative rounded-3xl border border-slate-200/70 bg-subtle-grid bg-grid p-8 dark:border-slate-800/60">
        <div className="absolute inset-0 -z-10 bg-white/85 backdrop-blur dark:bg-slate-900/80" />
        <div className="relative grid gap-8 lg:grid-cols-3">
          {tiers.map((tier) => {
            const price = formatRange(tier.monthlyRange, billing);
            return (
              <Card
                key={tier.name}
                className={`relative h-full overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-sm transition hover:border-emerald-400/40 hover:shadow-brand dark:border-slate-800/60 dark:bg-slate-900/80 ${
                  tier.highlight ? "ring-2 ring-emerald-500" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                      {tier.highlight ? "Best value" : "Retainer"}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{tier.name}</h3>
                  </div>
                  {tier.highlight && <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">Most Popular</Badge>}
                </div>
                <p className="mt-6 text-lg font-semibold text-slate-900 dark:text-slate-100">{price}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{tier.description}</p>
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button asChild size="lg" variant={tier.highlight ? "accent" : "outline"} className="w-full">
                    <Link href={site.bookingUrl}>Let’s talk</Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
      <div className="rounded-3xl border border-dashed border-slate-300/70 bg-white/80 p-6 text-center shadow-sm dark:border-slate-700/60 dark:bg-slate-900/80">
        <p className="text-base font-semibold text-slate-700 dark:text-slate-200">Need a project or launch-only sprint?</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          We’ll scope a bespoke package in 48 hours. Book a call and share your goals.
        </p>
        <div className="mt-4 flex justify-center">
          <Button asChild variant="accent">
            <Link href={site.bookingUrl}>Book a Free Call</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
