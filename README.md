# Wauwatosa Spray Foam Insulation

Static marketing website for **https://wauwatosasprayfoaminsulation.com/**, built with [Astro](https://astro.build).

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 18.20, 20 or 22) |
| `npm run dev` | Local dev server |
| `npm run build` | Production build to `dist/` |
| `npm run check:site` | Post-build QA: word counts, unique titles/descriptions, one H1 per page, canonicals, broken links, missing images/alt text, banned terms, JSON-LD validity |

Deploy the `dist/` folder to any static host (build command `npm run build`, output directory `dist`).

## Structure

- `content/` – page copy (`content/insulation/`, `content/guides/` and top-level pages). Front matter holds SEO title, description, H1, hero image, figures and FAQs.
- `src/pages/` – routes. `insulation/[slug].astro` and `guides/[slug].astro` render the service and guide pages listed in `src/data/site.js`.
- `src/layouts/`, `src/components/` – shared layout, header/footer, quote form, images.
- `public/images/` – optimized WebP photos (licensed through Envato Elements) in two widths each.

## Items that need the business owner

1. **Quote form endpoint.** The form validates in the browser but is not connected to an inbox. Set
   `PUBLIC_FORM_ENDPOINT` (see `.env.example`) to a service that accepts a JSON POST, rebuild, and send a
   test submission. Until then the form tells visitors the request was not sent.
2. **Phone, email, address.** Add `phone` / `email` in `src/data/site.js` to switch on click-to-call and
   email links (they are also added to the LocalBusiness schema). No street address is published; the
   Google map is centered on the city.
3. **Logo.** The header uses a text wordmark and a simple placeholder mark (`public/favicon.svg`).
4. **Credentials, reviews, warranties.** None are claimed anywhere on the site. Add only verified details.
5. **Copy review.** Statements about how the company works (free estimates, documentation, scheduling)
   and the privacy policy should be confirmed by the owner.
6. **Gallery.** Photos are labeled as illustrative stock images. Replace with real project photos when available.

## Deployment (Cloudflare)

`wrangler.jsonc` runs `npm run build` and publishes `dist/` as static assets, so `npx wrangler deploy` works with no separate build command. The `name` field must match the Worker name in the Cloudflare dashboard.
