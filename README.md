# Loomadesk Marketing Site

Production-ready marketing site for Loomadesk, built with Next.js 14 App Router, TypeScript, Tailwind CSS, shadcn/ui, and MDX-powered blog content.

## Getting Started

Install dependencies with pnpm:

```bash
pnpm i
```

Run the development server:

```bash
pnpm dev
```

Create an optimized production build:

```bash
pnpm build
pnpm start
```

## Project Structure

- `app/` – App Router pages, API routes, metadata, and Open Graph image.
- `components/` – Reusable UI (navbar, hero, pricing, forms, etc.) built with shadcn/ui primitives.
- `lib/` – Site configuration, helpers, and blog utilities.
- `content/blog/` – MDX blog posts with frontmatter.
- `public/` – Favicon, OG image, placeholder logos, and content imagery.

## Customization

Open `lib/site.ts` to update:

- Company name, domain, city string, slogan, and contact details.
- Primary navigation items and booking URL.
- Social links and default SEO metadata.
- Color tokens (`colors.primary`, `colors.accent`) that map to Tailwind classes.

Swap logos or visuals by replacing the assets in `public/logos/`, `public/about/`, or `public/portfolio/`. Tailwind utility classes keep spacing consistent if you change dimensions.

### Updating the Booking Link

1. Edit `bookingUrl` inside `lib/site.ts`.
2. Buttons across the site (including the CTA band and navbar) will pick up the new link automatically.

### Adjusting Colors

- Update `colors.primary` or `colors.accent` classes in `lib/site.ts`.
- Tweak CSS variables in `app/globals.css` if you need deeper theme control.

### Connecting the Contact Form

1. Replace the `POST` logic in `app/api/contact/route.ts` with your Formspree, Resend, or CRM webhook call.
2. Update `submitContact` in `app/actions/contact.ts` if the endpoint or payload changes.
3. The client form in `components/ContactForm.tsx` already handles validation and displays success/error states.

## Content

- Home, Services, Pricing, Portfolio, About, Contact, and Blog pages are fully populated with Loomadesk-specific copy.
- Blog posts live in `content/blog/*.mdx`; update frontmatter and markdown to publish new articles.
- Portfolio and blog cards use SVG placeholders inside `public/`—swap them with screenshots or media as needed.

## Notes

- Tailwind focus styles and semantic headings support accessibility out of the box.
- An analytics hook is left as a comment in `app/layout.tsx`; connect your provider when ready.
- Sitemap and robots directives are generated automatically via `app/sitemap.ts` and `app/robots.ts`.
# loomadesk
