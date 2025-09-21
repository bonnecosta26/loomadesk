export const site = {
  company: "Loomadesk",
  domain: "loomadesk.com",
  slogan: "We handle the work, you close the deals.",
  city: "<Ottawa, ON>",
  email: "support@loomadesk.com",
  phone: "",
  bookingUrl: "https://calendly.com/loomadesk/15min",
  socials: {
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
  },
  primaryNav: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Pricing", href: "/pricing" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" }
  ],
  seo: {
    title: "Virtual Assistant & Automation Support for Realtors and Small Businesses",
    description:
      "Bilingual VA, real estate support, and automation workflows for busy realtors and entrepreneurs in <Ottawa, ON>.",
  },
  colors: {
    primary: "blue-600",
    accent: "emerald-500",
  },
} as const;

export type SiteConfig = typeof site;
