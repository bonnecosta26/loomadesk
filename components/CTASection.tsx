import Link from "next/link";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function CTASection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-10 text-white shadow-brand">
      <div className="absolute inset-0 -z-10 bg-card-overlay opacity-40" aria-hidden="true" />
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-4 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">Next step</p>
          <h2 className="font-display text-3xl font-semibold leading-tight">List, launch, and follow up faster—without adding overhead.</h2>
          <p className="text-sm text-slate-200">
            Book a 15-minute discovery call to audit your workflows and pinpoint the quick wins we can deliver in the first 30 days.
          </p>
        </div>
        <div className="space-y-3 text-sm">
          <Button asChild size="lg" variant="accent" className="w-full justify-center px-8">
            <Link href={site.bookingUrl}>Book a Free Consultation</Link>
          </Button>
          <p className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-300">
            <span className="h-1 w-6 rounded-full bg-emerald-400" aria-hidden="true" />
            No commitment • CREA compliant • Avg. start in 7 days
          </p>
        </div>
      </div>
    </section>
  );
}
