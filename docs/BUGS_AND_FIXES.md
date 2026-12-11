# Bugs and fixes

Every significant bug met during development, documented honestly. Statuses: **resolved**, **partially resolved**, **open**.

---

## BUG-001 — Horizontal overflow on mobile caused by the footer wordmark

- **Status**: resolved (2026-12-11)
- **Description**: on a 390 px wide screen, the page could be scrolled horizontally by 12 px. The large "SNEAKER NEXT" wordmark in the footer was wider than the viewport.
- **Steps to reproduce**: open `/en` at a 390 × 844 viewport, then compare `document.documentElement.scrollWidth` with `clientWidth` (difference: 12 px).
- **Cause**: the wordmark is set in Archivo at 125 % width, never wraps (`white-space: nowrap`) and is about 9.8 em wide. Its size, `clamp(2.25rem, 1rem + 6vw, 6.5rem)`, still gave about 39 px at 390 px, so the wordmark was wider than the content box.
- **Fix**: its size is now derived from the available width: `min(6.5rem, calc((100vw - 2 * var(--gutter)) / 9.8))`.
- **Files**: `src/components/layout/Wordmark.module.css`.
- **Regression test**: `e2e/layout.spec.ts` checks that there is no horizontal overflow at 320, 390, 768, 1024 and 1440 px on the home page in both languages and on the 404 page. It runs on the desktop and mobile projects.
