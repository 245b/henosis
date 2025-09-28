# Henosis

A production-ready Next.js marketing site for Agen — a local-first terminal agent that plans, researches, and builds.

## Stack

- Next.js 14 App Router (TypeScript, RSC)
- Tailwind CSS with custom tokens, container queries, typography, and line-clamp
- shadcn/ui + Radix Primitives for accessible UI components
- Framer Motion for hero and pipeline animations
- MDX content for docs, blog, and changelog with Shiki-based highlighting
- Fuse.js powered local docs search

## Getting started

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:3000`.

### Available scripts

- `npm run dev` – start Next.js in development
- `npm run build` – production build
- `npm run start` – serve production build
- `npm run lint` – lint via ESLint
- `npm run typecheck` – TypeScript checks
- `npm run test` – unit tests (Vitest)
- `npm run e2e` – Playwright end-to-end tests
- `npm run format` – format with Prettier
- `npm run analyze` – analyze bundle
- `npm run generate:og` – emit OG metadata stubs

## Content architecture

- Marketing pages live under `app/(marketing)`
- Documentation uses `app/(docs)` and MDX files in `content/docs`
- Blog and changelog entries live in `content/blog` and `content/changelog`

## Theming

Global palette is defined in `app/globals.css` and surfaced as CSS variables. Components rely on Tailwind utilities for glassmorphism, gradients, and focus rings.

## Accessibility checklist

- Skip-to-content link at the top of every page
- Visible focus states with ember accent color
- Reduced motion support via media queries
- Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<section>`)

## Deployment

The project targets Vercel. Include `next-sitemap` post-build to generate `sitemap.xml` and `robots.txt`. OG images are generated through the `/og` edge route.

## Testing

- Unit tests with Vitest and Testing Library
- End-to-end smoke tests with Playwright

## License

MIT — see `LICENSE` for details.
