# Henosis Marketing Site

A production-ready Next.js App Router project for Henosis and Agen.

## Stack

- Next.js 14 (App Router, React Server Components)
- TypeScript, Tailwind CSS, shadcn/ui, Radix Primitives
- Framer Motion, Fuse.js, Shiki, next-seo, next-sitemap
- MDX-powered docs, blog, and changelog
- Vitest + Testing Library, Playwright E2E
- GitHub Actions CI

## Getting started

```bash
npm install
npm run dev
```

Visit <http://localhost:3000>.

## Scripts

- `npm run dev` — start development server
- `npm run build` — build production output
- `npm run start` — run production server
- `npm run typecheck` — TypeScript validation
- `npm run lint` — ESLint with Tailwind plugin
- `npm test` — Vitest unit tests
- `npm run e2e` — Playwright tests
- `npm run format` — Prettier with Tailwind plugin
- `npm run generate:og` — generate OG images (requires dev server)

## Architecture

- `/app/(marketing)` — marketing routes with shared layout
- `/app/(docs)` — documentation routes with sidebar and search
- `/content` — MDX sources for docs, blog, changelog
- `/components` — UI primitives, layout, and sections
- `/src/lib` — utilities for palette, MDX loading, constants
- `/scripts` — OG generation and press kit bundler

## Theming

Palette defined as CSS variables in `app/globals.css` and extended via `tailwind.config.ts`. Components use rounded-2xl cards, glass surfaces, and ember/amber/teal accents.

## Accessibility

- Skip link, focus outlines, reduced-motion handling
- Semantic landmarks and typography
- Keyboard-friendly navigation and roadmap drag handles

## Deployment

- Build with `npm run build`
- Generate sitemap via `next-sitemap`
- Configure `SITE_URL` for canonical metadata

## Press kit

Run `npm run generate:og` then `node scripts/make-presskit.ts` to output `public/presskit.zip`.

## License

MIT
