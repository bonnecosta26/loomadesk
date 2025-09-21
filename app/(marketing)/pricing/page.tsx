import type { Metadata } from "next";

import { PricingTable } from "@/components/PricingTable";

export const metadata: Metadata = {
  title: "Pricing | Loomadesk",
  description: "Compare Loomadesk pricing plans for virtual assistant, real estate coordination, and automation services.",
};

export default function PricingPage() {
  return <PricingTable />;
}
