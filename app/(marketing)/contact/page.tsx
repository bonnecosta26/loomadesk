import type { Metadata } from "next";
import Link from "next/link";

import { BookingEmbed } from "@/components/BookingEmbed";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Loomadesk",
  description: "Connect with Loomadesk to book a consultation or request support for virtual assistance and automation services.",
};

export default function ContactPage() {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <h1 className="text-4xl font-semibold text-slate-900">Let’s build your support system</h1>
          <p className="text-base text-slate-600">
            Tell us about your current workload and where you need leverage. We respond within one business day with next steps.
          </p>
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <dl className="space-y-4 text-sm text-slate-600">
              <div>
                <dt className="font-semibold text-slate-900">Email</dt>
                <dd>
                  <a className="text-blue-600" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
              {site.phone && (
                <div>
                  <dt className="font-semibold text-slate-900">Phone</dt>
                  <dd>
                    <a className="text-blue-600" href={`tel:${site.phone}`}>
                      {site.phone}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="font-semibold text-slate-900">Book a call</dt>
                <dd>
                  <Button asChild variant="secondary" className="mt-2">
                    <Link href={site.bookingUrl}>Book a Free 15-Min Call</Link>
                  </Button>
                </dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
          <ContactForm />
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900">Prefer to self-schedule?</h2>
        <p className="text-sm text-slate-600">Use our Calendly link to lock in a time that works.</p>
        <BookingEmbed url={site.bookingUrl} />
      </section>
    </div>
  );
}
