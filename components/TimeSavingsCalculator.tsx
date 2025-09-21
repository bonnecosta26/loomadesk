"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { site } from "@/lib/site";

export function TimeSavingsCalculator() {
  const [weeklyEmails, setWeeklyEmails] = useState(40);
  const [listingsPerMonth, setListingsPerMonth] = useState(6);

  const hoursSaved = useMemo(() => {
    const emailSavings = weeklyEmails * 0.12; // 7.2 minutes each
    const listingSavings = listingsPerMonth * 2.5; // listing packages + coordination
    return Math.round((emailSavings + listingSavings) * 10) / 10;
  }, [weeklyEmails, listingsPerMonth]);

  return (
    <div className="rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-900/80">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Mini calculator</p>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Estimate hours we save weekly</h3>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Weekly emails to triage
          <Input
            type="number"
            min={0}
            value={weeklyEmails}
            onChange={(event) => setWeeklyEmails(Number(event.target.value) || 0)}
            className="mt-2"
          />
        </label>
        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Listings launched per month
          <Input
            type="number"
            min={0}
            value={listingsPerMonth}
            onChange={(event) => setListingsPerMonth(Number(event.target.value) || 0)}
            className="mt-2"
          />
        </label>
      </div>
      <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-200">
        <p className="font-semibold">Projected hours saved: <span className="text-lg">{hoursSaved}</span> hrs / week</p>
        <p className="mt-1 text-xs uppercase tracking-[0.24em]">Includes bilingual inbox, listing packages & automation</p>
      </div>
      <Button asChild size="lg" variant="accent" className="mt-6 w-full">
        <a href={site.bookingUrl}>Review my numbers</a>
      </Button>
    </div>
  );
}
