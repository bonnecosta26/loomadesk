import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";

import { site } from "@/lib/site";
import { useLocalizedCity } from "@/lib/use-localized-city";

export function Footer() {
  const city = useLocalizedCity();
  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-bold">
                L
              </span>
              <div>
                <p className="text-base font-semibold text-slate-900">{site.company}</p>
                <p className="text-sm text-slate-600">{site.slogan}</p>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              Trusted support for realtors and entrepreneurs in {city}.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {site.primaryNav.map((item) => (
                <li key={item.name}>
                  <Link className="transition hover:text-blue-600" href={item.href}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <a
                  className="flex items-center gap-2 transition hover:text-blue-600"
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  className="flex items-center gap-2 transition hover:text-blue-600"
                  href={site.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
              </li>
              <li>
                <a
                  className="transition hover:text-blue-600"
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">
          &copy; {new Date().getFullYear()} {site.company}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
