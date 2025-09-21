import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Services | Loomadesk",
  description: "Explore Loomadesk virtual assistance, real estate support, and automation services for realtors and entrepreneurs.",
};

const services = [
  {
    title: "Virtual Assistance",
    description: "Delegate the daily admin tasks that slow your deals.",
    items: [
      "Email triage with templated responses and routing",
      "Calendar management for showings, calls, and holds",
      "Data entry across CRM, MLS, and reporting sheets",
      "Document prep and formatting for client-facing materials",
    ],
  },
  {
    title: "Real Estate Support",
    description: "Keep every listing on track from launch to closing.",
    items: [
      "Listing management with compliance-ready checklists",
      "Flyer and brochure creation in your brand style",
      "CRM hygiene and tagging to protect your pipeline",
      "Warm follow-up to nurture buyer and seller leads",
    ],
  },
  {
    title: "Automation & Marketing",
    description: "Systemize client touchpoints and stay visible.",
    items: [
      "Chatbots that capture leads after-hours",
      "Workflow automation connecting your favorite tools",
      "Social media scheduling with ready-to-post content",
      "Reporting dashboards with weekly performance insights",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="space-y-16">
      <section className="space-y-4 text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Clear services, clear outcomes.</h1>
        <p className="text-base text-slate-600">
          Every engagement starts with a playbook so you know exactly what is covered and how we measure success.
        </p>
      </section>
      <div className="grid gap-8 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.title} className="flex flex-col">
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between space-y-6">
              <ul className="space-y-3 text-sm text-slate-600">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="secondary" className="w-full">
                <Link href="/contact">Get Started</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
