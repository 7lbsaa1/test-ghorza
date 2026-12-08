# غرزة · Ghorza

The Ghorza brand site — bilingual (Arabic first, English second), RTL/LTR,
day/night theme, built with Vite + React + TypeScript + Tailwind v4 and a
shadcn-style `src/components/ui` layer.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the build on http://localhost:4173
```

## What lives where

- `src/i18n/copy.ts` — every string, Arabic and English, in one place.
- `src/data/products.ts` — the five pieces, prices, images, category.
- `src/data/orders.ts` — the mocked order tracking (`lookupOrder`); swap the
  body of that function for a real API call when the admin page exists.
- `src/components/ui/` — the shadcn-style primitives plus the four supplied
  components: `product-rail-gallery.tsx`, `curved-loop.jsx`, `sky-toggle.tsx`,
  `pushpin-tear-footer.tsx`, `phosphor-crt-404.tsx`.
- `public/images/products/` — the original studio photos (burgundy background),
  untouched, used on the product cards and in the modal.
- `public/images/cutouts/` — the keyed-out transparent PNGs used only on the
  hero rail. Regenerate with `python3 cutout.py <source.jpg> <out.png>`.
- `shots.mjs` — the Puppeteer script that produced the screenshots in
  `/downloads/ghorza-shots`.

## Notes

- Fonts are self-hosted through `@fontsource/ibm-plex-sans-arabic` (OFL).
- `dir` and the `dark` class are set on `<html>`; the choice is stored in
  `localStorage` and applied before first paint by a small inline script.
- The rail only receives pieces that have a cut-out, so Flory (home) never hangs.
