# Team Trident — Site Rebuild

A ground-up rebuild of teamtrident.com with a completely new brand, replicating
the original site's functionality and information architecture with freshly
written content.

## Stack

- **Next.js 16** (App Router) with static export (`output: 'export'`)
- **Tailwind CSS v4** — the entire design system lives as `@theme` tokens in
  `src/app/globals.css`
- **TypeScript**, `lucide-react` icons, self-hosted Google Fonts via
  `next/font` (Space Grotesk / Inter / IBM Plex Mono)
- No backend: forms are client-side mocks with validation and success states;
  job board data is local TypeScript modules.

## Brand — "Depth & Precision"

Deep-ocean industrial-modern: abyss navy surfaces, luminous teal accents,
brass CTAs, a custom SVG trident logomark, and SVG wave/sonar patterns in
place of photography.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to out/
npx serve out      # preview the export
```

## Structure

- `src/data/` — single source of truth for all content (jobs, news, team,
  FAQs, testimonials, services, site facts, nav)
- `src/components/` — `brand/` (logo, patterns), `ui/` (primitives),
  `layout/` (header/footer/cookie banner), `forms/`, `jobs/`
- `src/app/` — 16 routes plus statically generated job and news detail pages
- `scripts/screenshots.mjs` — Playwright capture + interaction checks over
  the static export
