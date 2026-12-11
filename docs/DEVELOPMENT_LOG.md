# Development log

Chronological record of the work. Each entry lists what was done, important files, decisions, tests and results.

## 2026-12-11 — Phase 1: audit and planning

**Work done**
- Audited the repository: it is empty (no commit, no file, no remote branch). Push permission is available.
- Checked the Git identity: only the environment's identity (`Claude <noreply@anthropic.com>`) is configured. No commit was made, pending the owner's decision.
- Checked the toolchain (Node 22, npm, pnpm, Playwright 1.63 with Chromium) and the current npm versions of the planned stack.
- Ran the 3D asset research on Sketchfab (CC BY 4.0 / CC0 only) and excluded the replicas of existing brands. A 20-model shortlist was presented and the owner chose "Sneakers Shoes" by ule71 (CC BY 4.0).
- Inspected the chosen model: geometry, textures, logo check and studio render in headless Chromium. Verified that the pair can be split into a single shoe.
- New requirement from the owner: the site must be bilingual (English and French).

**Files**
- `docs/PHASE_1_AUDIT.md`: audit, architecture proposal, risks, plan, open decisions.
- `docs/DEVELOPMENT_LOG.md`: this file.

**Decisions**
- Pin TypeScript 6.0.x, because `typescript-eslint` does not support TypeScript 7.
- Pin `@playwright/test` 1.63.0 to match the installed browsers.
- Use a custom typed i18n module with a URL locale prefix (`/en`, `/fr`) instead of an i18n library.
- Generate product images as studio renders of the 3D model. There is no licensed, brand-free photography for it.

**Owner decisions**
- Plan validated.
- Commits use the owner's GitHub account only. The identity is set locally in this repository, with the GitHub `noreply` email and signing disabled.
- Two more silhouettes are added to the catalogue (shortlist #2 and #14).

**Tests**
- None yet (no code). Asset checks: `gltf-transform inspect`, texture review, headless render (6 angles), 2-means split check (clean separation).

## 2026-12-11 — Phase 2 (part 1): project foundations

**Work done**
- Inspected the two additional silhouettes chosen by the owner:
  - #2 "Men or Women shoes. Sneakers" by bakhaCG (CC BY 4.0). It uses the obsolete `KHR_materials_pbrSpecularGlossiness` extension (converted to metal/roughness with glTF-Transform). It is a pair on a round platform, with loose hanging laces, 14 MB, and colours stored as material factors, which makes colourways easy.
  - #14 "Basketball Shoe" by Yacine3Dz (CC BY 4.0). Clean PBR, 11 materials, 13 MB of PNG textures. Base colour textures were reviewed: no logo.
- Scaffolded the application: Vite 8, React 19, TypeScript 6 (strict, `noUncheckedIndexedAccess`), React Router 8 and CSS Modules with design tokens.
- Built the bilingual foundations:
  - a typed dictionary (French checked against English at compile time);
  - plurals with `Intl.PluralRules` and EUR formatting per locale;
  - `/:locale` routing with redirection from `/` and from paths without a locale, and a saved preference;
  - `<html lang>` and localized document titles.
- Built the app shell: skip link, sticky header with wordmark and language switcher, dark editorial footer with the demo notice, and a localized 404 page.
- Testing: Vitest + Testing Library (unit and routing) and Playwright 1.63 (desktop 1440 × 900 and Pixel 7 projects). An automatic fixture fails any E2E test that logs a console error.

**Decisions**
- **ESLint 10 + `eslint-plugin-jsx-a11y-x`** instead of ESLint 9 + `eslint-plugin-jsx-a11y`. The original a11y plugin does not support ESLint 10, and ESLint 9 is reported as unsupported by npm. `jsx-a11y-x` is the `eslint-community` fork (about 770 k weekly downloads).
- `role="list"` stays explicit on styled lists, for Safari/VoiceOver. The `no-redundant-roles` rule is configured accordingly.
- Prices are stored in euro cents. Whole amounts are displayed without decimals (`€165` / `165 €`).
- Fonts are self-hosted from Fontsource (OFL): Archivo variable (weight and width axes) and Instrument Serif.

**Tests and results**
- `npm run lint`: passed. `npm run typecheck`: passed. `npm test`: 5 files, 21 tests passed. `npm run build`: passed (JS 104 kB gzip, CSS 2.9 kB gzip).
- `npm run e2e`: 18 tests passed (desktop and mobile).
- Visual check at 320 / 360 / 390 / 768 / 1024 / 1440 px. It found BUG-001 (horizontal overflow on mobile), which is now fixed; see `BUGS_AND_FIXES.md`.

**Tooling note**
- Vite 8 refuses to start a second `vite preview` for the same project (command lock). Stop any manual preview server before running `npm run e2e`.
