import Image from "next/image";

import { useLocalizedCity } from "@/lib/use-localized-city";

const logos = [
  { src: "/logos/ottawa-realty-group.svg", alt: "Ottawa Realty Group placeholder logo" },
  { src: "/logos/capital-homes.svg", alt: "Capital Homes Collective placeholder logo" },
  { src: "/logos/maple-estates.svg", alt: "Maple Estates placeholder logo" },
  { src: "/logos/northern-key.svg", alt: "Northern Key Realty placeholder logo" },
];

const results = [
  "Inbox to zero in 5 days",
  "15+ listings prepped/mo",
  "98% compliance checks",
];

export function LogoCloud() {
  const city = useLocalizedCity();

  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 p-8 shadow-sm transition dark:border-slate-800/60 dark:bg-slate-900/80">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-emerald-500/8 via-transparent to-blue-500/8" />
      <div className="flex flex-col items-center gap-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
          Trusted by realtors in {city}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 opacity-80">
          {logos.map((logo) => (
            <Image
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              width={160}
              height={60}
              className="h-10 w-auto object-contain brightness-95 grayscale transition hover:grayscale-0"
            />
          ))}
        </div>
        <div className="grid gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-6 py-4 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200 sm:grid-cols-3">
          {results.map((item) => (
            <p key={item} className="flex items-center justify-center gap-2 text-center font-semibold">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-300" />
              {item}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
