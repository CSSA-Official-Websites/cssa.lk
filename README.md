# CSSA site — Next.js build

This is the production conversion of `design/sketches/desktop/index.html`.

## Where to edit things

- `app/(public)/page.tsx` — landing page at `/`. Add, remove or reorder sections here.
- `app/(public)/events/page.tsx` — Events page at `/events`.
- `app/(public)/community/page.tsx` — Community page at `/community`.
- `app/(public)/news/page.tsx` — News page at `/news`.
- `components/layout/PageShell.tsx` — shared header/footer wrapper for every page.
- `app/globals.css` — shared colours, type, buttons, cards and dialog styling.
- `components/layout/Header.tsx` — logo and top navigation.
- `components/layout/Footer.tsx` — footer columns, wordmark and social links.
- `components/sections/Hero.tsx` — first screen headline and button.
- `components/sections/About.tsx` — association statement.
- `features/news/` — latest news cards, carousel and dialogs.
- `features/events/` — event cards, fullscreen dialogs and CodeSplash link.
- `features/activities/` — six-tile "What we do" grid.

Each feature keeps its own data, types, components and behaviour controller together. Edit the `data/` file inside a feature to change its words or links; edit the component only to change structure.

## Commands

- `bun install`
- `bun run dev`
- `bun run build`
- `bun run typecheck`
- `bun run lint`

Static images live in `public/assets` and mirror the sketch paths.

## GitHub Pages

Pushes to `main` deploy the static Next.js export in `out/`. The site uses `https://cssa.lk`; `public/CNAME` contains `cssa.lk`.
