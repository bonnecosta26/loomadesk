import type { Metadata } from "next";

import { PortfolioGrid } from "@/components/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio | Loomadesk",
  description: "Explore Loomadesk portfolio examples showcasing flyers, automation, CRM cleanups, and social media support.",
};

export default function PortfolioPage() {
  return <PortfolioGrid />;
}
