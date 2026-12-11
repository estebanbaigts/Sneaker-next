# SNEAKER NEXT

A premium, bilingual (English / French) sneaker storefront for a **fictional brand**, combining an interactive 3D product experience with a conversion-focused e-commerce journey.

> **Status: in development.** This README only describes what exists today. It will be completed at delivery (features, screenshots, architecture, credits, limitations).
> The development plan and the decisions taken so far are in [`docs/PHASE_1_AUDIT.md`](docs/PHASE_1_AUDIT.md) and [`docs/DEVELOPMENT_LOG.md`](docs/DEVELOPMENT_LOG.md).

## What works today

- Bilingual routing: `/en/…` and `/fr/…`. `/` redirects to the saved language, then to the browser language. The language switcher keeps the current page.
- Application shell: header, footer, skip link and a localized 404 page.
- Design tokens (colour, typography, spacing, motion) and self-hosted fonts.

The 3D experience, catalogue, product pages, cart and demo checkout are **not built yet**.

## Tech stack

React 19 · TypeScript 6 · Vite 8 · React Router 8 · CSS Modules. Planned for the next steps: Three.js with React Three Fiber, GSAP and Zustand.
Tests: Vitest and Testing Library (unit), Playwright (end-to-end).

## Getting started

Requirements: Node.js ≥ 22.12 and npm.

```bash
npm install
npm run dev        # development server
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production (`dist/`) |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint (type-aware, accessibility rules), zero warnings allowed |
| `npm run typecheck` | TypeScript project check |
| `npm test` | Unit and component tests (Vitest) |
| `npm run e2e` | End-to-end tests (Playwright, desktop and mobile) |
| `npm run check` | Lint, type-check, unit tests and build |

End-to-end tests build the app and serve it on port 4173. Playwright browsers must be installed (`npx playwright install chromium`) if they are not already available.

## Disclaimer

SNEAKER NEXT is a fictional brand created for a demonstration project. No order is processed and no payment is taken.

## License

No licence has been chosen for the source code yet. Third-party assets keep their own licences, which will be listed in the credits.
