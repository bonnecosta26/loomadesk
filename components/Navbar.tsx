"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function LanguageSwitcher() {
  const [language, setLanguage] = useState<"en" | "fr">("en");

  return (
    <button
      type="button"
      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
      onClick={() => setLanguage((prev) => (prev === "en" ? "fr" : "en"))}
    >
      <span>{language === "en" ? "EN" : "FR"}</span>
      <span className="text-slate-300 dark:text-slate-600">/</span>
      <span>{language === "en" ? "FR" : "EN"}</span>
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggle = () => setOpen((prev) => !prev);
  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl transition dark:border-slate-800/60 dark:bg-slate-900/60",
        scrolled ? "shadow-[0_12px_24px_-20px_rgba(15,23,42,0.45)]" : ""
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={close}>
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-blue-600 text-lg font-semibold text-white shadow-brand">
            L
          </span>
          <div className="flex flex-col">
            <span className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">{site.company}</span>
            <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Real Estate Ops</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 lg:flex">
          {site.primaryNav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "relative transition hover:text-emerald-600 dark:hover:text-emerald-400",
                pathname === item.href ? "text-emerald-600 dark:text-emerald-400" : ""
              )}
            >
              <span>{item.name}</span>
              {pathname === item.href && (
                <span className="absolute inset-x-0 -bottom-2 h-0.5 rounded-full bg-emerald-500" />
              )}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Button asChild size="lg" variant="accent">
            <Link href={site.bookingUrl}>Book a Free Consultation</Link>
          </Button>
        </div>
        <button
          type="button"
          aria-label="Toggle navigation"
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/70 text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 lg:hidden"
          onClick={toggle}
        >
          <span className="sr-only">Toggle navigation</span>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-200/60 bg-white/95 px-6 py-4 shadow-lg shadow-slate-900/5 backdrop-blur md:px-8 lg:hidden dark:border-slate-800/60 dark:bg-slate-900/95">
          <nav className="space-y-2">
            {site.primaryNav.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "block rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-600 dark:text-slate-200 dark:hover:bg-slate-800/60",
                  pathname === item.href ? "bg-emerald-50 text-emerald-600 dark:bg-slate-800/60" : ""
                )}
                onClick={close}
              >
                {item.name}
              </Link>
            ))}
            <div className="flex items-center justify-between pt-3">
              <LanguageSwitcher />
              <Button asChild className="flex-1 justify-center" size="lg" variant="accent">
                <Link href={site.bookingUrl} onClick={close}>
                  Book a Free Consultation
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
