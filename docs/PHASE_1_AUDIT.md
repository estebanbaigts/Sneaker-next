# Phase 1 — Repository audit, architecture proposal and development plan

Status: **validated by the owner on 2026-12-11** (decisions recorded in §7).
Date: 2026-12-11.

---

## 1. Repository audit

| Item | Finding |
| --- | --- |
| Remote | `github.com/estebanbaigts/Sneaker-next`, public, created 2026-12-11 |
| Content | **Empty**: no commit, no file, no branch on the remote (`git ls-remote` returns nothing) |
| Working branch | `claude/upbeat-franklin-00j4tf` (session branch, no commit yet) |
| Existing stack / scripts / CI / licence | None |
| Push permission | Granted to this session (repository `permissions.push = true`) |
| Git identity in this environment | `user.name = Claude`, `user.email = noreply@anthropic.com`, set globally by the cloud environment (`/root/.gitconfig`) with automatic SSH commit signing. **This is not the repository owner's identity.** Resolved in §7. |

### Toolchain available

- Node 22.23, npm 10.9, pnpm 10.28.
- Chromium + Playwright 1.63 pre-installed (headless WebGL through SwiftShader works: verified by rendering the chosen model).
- 4 CPU, 15 GB RAM.

### Current package versions and compatibility constraints (npm registry, 2026-12-11)

| Package | Latest | Note |
| --- | --- | --- |
| react / react-dom | 19.3.1 | `@react-three/fiber` 9.8 requires `react >=19 <19.4` |
| vite | 8.4.2 | |
| three / @types/three | 0.187.0 | |
| @react-three/fiber | 9.8.2 | |
| @react-three/drei | 10.7.9 | |
| gsap / @gsap/react | 3.15.1 / 2.1.2 | |
| zustand | 5.1.0 | |
| react-router | 8.5.4 | |
| vitest | 5.1.2 | |
| typescript | 7.0.2 | **Pin 6.0.x**: `typescript-eslint` 8.75 only supports `typescript <6.1` |
| @playwright/test | 1.66.0 | **Pin 1.63.0** to match the browsers already installed in this environment |
| @gltf-transform/cli | 4.5.1 | Asset pipeline (dev only) |

---

## 2. 3D asset audit

### Method

- Searched Sketchfab (API) for downloadable sneaker models under **CC BY 4.0 or CC0** only (licences that allow commercial use). About 300 results were reviewed.
- Most of the popular sneaker models are replicas of existing products (Nike, Jordan, adidas, New Balance, Converse, Vans, Reebok, Dior, Salomon…). They were excluded, even when no logo is visible, because they copy another brand's design.
- Two notable rejections after closer inspection:
  - "Sneakers – Game Ready – Textured (Mockup)": high quality, but its description identifies it as a reproduction of the *Bobbies "Carter"*, a real Parisian brand's product.
  - "Sneaker" (graffiti custom): it is a Nike Air Force 1 (Swoosh embossed on the side panel, "AIR" on the midsole).
- A 20-model shortlist was presented to the owner, who chose model #11.

### Chosen model

| | |
| --- | --- |
| Title | **Sneakers Shoes** |
| Author | ule71 — https://sketchfab.com/ule71 |
| Source | https://sketchfab.com/3d-models/sneakers-shoes-9c2f549993ab47c898ccad539623c95b |
| Licence | **CC BY 4.0** — https://creativecommons.org/licenses/by/4.0/ |
| Author's description | "3D model of some shoes (sneakers, lifestyle), made from a 3D scan and edited with Blender." |

Technical inspection (glTF-Transform + headless render):

- GLB 8.1 MB, **151,812 triangles**, 2 primitives, 1 material.
- Textures: base colour + normal map, **1024 × 1024** PNG. No roughness/metalness/occlusion maps (constant roughness 0.6).
- It is a **pair** of shoes. The two shoes are mixed across both primitives, but they are spatially separable (2-means clustering on triangle centroids gives a clean split). One shoe ≈ 69–83 k triangles before simplification.
- The source mesh is named *"Chaussure Sans Logo"* (French for "shoe without logo"): the author removed the original logo. The texture atlas was reviewed visually: **no logo or brand mark remains** (tongue label and heel tab are blank).

Quality assessment:

- Credible and attractive at medium distance (retro runner: navy and teal suede, perforated white leather, red accents, speckled outsole).
- **Limits for close-ups**: the 1K texture is soft at macro distance, laces and tongue show scan artefacts, and suede and leather share the same roughness. "Material close-up" shots must stay moderate, or the materials need extra work (roughness mask, detail normal maps).

Licence and ethics notes:

- CC BY 4.0 requires crediting the title, author, source and licence, and **indicating the changes** (splitting, simplification, recolouring, compression). Credits will appear in the README, `docs/CREDITS.md` and a credits section on the site.
- The model is a **scan of a real commercial shoe whose logo was removed**. The original manufacturer is unknown. The site will present it as a fictional SNEAKER NEXT product rendered from a third-party scan. The project will not claim it as an original SNEAKER NEXT design, and this will be documented as a known limitation.

### Fallback / complementary asset

- **MaterialsVariantsShoe** by Shopify (Khronos glTF Sample Assets, CC BY 4.0): a generic knit runner made for 3D commerce, with 3 colour variants (`KHR_materials_variants`) and ≈ 22.7 k triangles. Its midsole carries the generic word "///FOAM", with no brand.

### Open question: catalogue variety

A catalogue built on one silhouette only has colourways, not real "models" or "ranges". Two options:

1. **Recommended**: add 2 complementary silhouettes from the shortlist (for example #2 leather court, #14 basketball high-top, #6 original running concept). Each must go through the same inspection.
2. One silhouette in several colourways, generated by recolouring the scanned texture: faster, but a thinner catalogue.

### Product photography

No licensed, brand-free product photography exists for this model. Product images will be **studio renders generated from the 3D model** by a deterministic script (fixed lights, background and angles), exported as AVIF/WebP at several widths. They will be labelled as renders in the documentation.

---

## 3. Requirements and constraints summary

- Conversion first: the 3D must never block or slow the purchase path (lazy-loading, fallback, fast access to the product grid).
- **Bilingual site: English and French**, applied to every page, product content, prices and messages.
- Simulated checkout clearly labelled as a demo, with no payment field collected. The architecture must be ready for Shopify or a payment provider later.
- Accessibility (keyboard, focus, labels, contrast, reduced motion) and a complete experience without WebGL.
- No third-party logos, no unlicensed assets, every external asset credited.
- Lean dependencies, strict TypeScript, tests, a professional English README and a `docs/` journal.

---

## 4. Proposed architecture

### Stack (each dependency justified)

| Need | Choice | Why / alternative rejected |
| --- | --- | --- |
| Build | Vite 8 + React 19 + TypeScript 6 (strict) | Requested stack, fast dev server. Next.js is rejected for v1 (no server needed). The SEO trade-off is documented. |
| Routing | `react-router` (data mode, lazy routes) | Product URLs, filters in the query string, per-route code splitting |
| 3D | `three` + `@react-three/fiber` + `@react-three/drei` | Declarative scene, automatic disposal on unmount, ready-made `useGLTF` (meshopt/KTX2), `Environment`, `ContactShadows` and controls |
| Animation | `gsap` + `@gsap/react` (+ ScrollTrigger only for the hero reveal) | Precise timelines. `useGSAP` handles cleanup. `gsap.matchMedia` handles `prefers-reduced-motion`. |
| Cart state | `zustand` (+ `persist`) | The cart is read by the header, the drawer, the product page and checkout. Selectors avoid re-rendering the 3D tree, and `persist` gives versioned storage with migrations. It is the only global store. |
| Styling | CSS Modules + design tokens (CSS custom properties) | No UI kit, so no recognisable template look. Zero runtime cost. |
| i18n | **Custom, typed, zero-dependency** module | Two locales and a few hundred strings. `react-i18next` (2 dependencies) is not needed. Details below. |
| Fonts | Self-hosted OFL fonts (chosen in Phase 2) | No third-party request, clear licence |
| Assets | `@gltf-transform/cli` (dev only) | Splitting, simplification, meshopt and texture compression scripts |
| Tests | Vitest + Testing Library + jsdom; Playwright 1.63 for E2E | Unit and component logic plus real user journeys on desktop and mobile viewports |
| Lint | ESLint flat config + typescript-eslint + react-hooks + jsx-a11y | Type-aware rules and accessibility lint |

### Internationalisation (EN / FR)

- The locale lives in the URL: `/en/...` and `/fr/...`, so links are shareable, the back button works and each page has an explicit `lang`.
- `/` redirects to the saved preference, then to `navigator.language`, and defaults to English.
- Dictionaries live in `src/i18n/messages/en.ts` and `fr.ts`. The French file is type-checked against the English one, so a missing or extra key **fails the build**. A unit test also checks completeness.
- `useTranslation()` returns `t(key, params)`. Plurals use `Intl.PluralRules` and prices use `Intl.NumberFormat` (EUR in both locales: `€150.00` / `150,00 €`).
- Product content (name tagline, description, materials, care) is stored as `{ en, fr }` fields in the data. Model names stay identical in both languages.
- The language switcher keeps the current page, product, colourway and filters. `<html lang>` and the document title are updated on each change.

### Folder structure

```
src/
  app/            App shell, router, providers, root layout
  pages/          Route components (Home, Shop, Product, Cart, Checkout, NotFound), kept thin
  components/
    ui/           Button, Price, Swatch, SizeSelector, Drawer, Toast, Skeleton…
    layout/       Header, Footer, LanguageSwitcher, SkipLink
    commerce/     ProductCard, ProductGrid, FilterPanel, SortSelect, SearchField,
                  CartDrawer, CartLine, AddToCart, ShippingInfo
    three/        SneakerModel, StudioStage, ViewerCanvas, WebGLFallback
  scenes/         HeroScene + heroTimeline (GSAP), ProductViewerScene
  commerce/       Domain types, CommerceProvider interface, local catalogue adapter,
                  demo checkout adapter (future Shopify adapter goes here)
  features/cart/  Store, selectors, pure cart operations
  data/           Products, colourways, sizes, collections (typed, localised)
  i18n/           Locales, messages, hooks, locale route guard
  hooks/          useReducedMotion, useWebGLSupport, useMediaQuery…
  lib/            Formatting, filtering, sorting, search (pure functions)
  styles/         tokens.css, reset.css, global.css
public/
  models/         Optimised GLB files only
  images/         Rendered product images (AVIF/WebP, several widths)
scripts/          optimize-models, render-product-shots
e2e/              Playwright specs
docs/             Architecture, logs, bugs, limitations, roadmap, review, credits
```

Unit tests sit next to the code they test (`*.test.ts(x)`).

### Routes

| Route | Page |
| --- | --- |
| `/:locale` | Home: 3D hero, featured product, collection entry points |
| `/:locale/shop?category=&size=&color=&sort=&q=` | Catalogue. Filters are stored in the URL. |
| `/:locale/product/:slug?color=` | Product page: gallery, 3D viewer, size selector, add to cart |
| `/:locale/cart` | Cart page (a drawer is also available from every page) |
| `/:locale/checkout` | Demo checkout: order summary, clearly marked as a demo, no payment data |
| `*` | 404 |

### Data flow and cart

- `CommerceProvider` (interface) → `localCatalog` (typed data) for v1. Pages never import data files directly, so a Shopify Storefront adapter can replace it later.
- Cart line key: `productId : colourwayId : size`. Quantity is limited to 1–10.
- Only identifiers and quantities are persisted (`localStorage`, key `sneaker-next:cart`, schema version + migrate). **Prices and availability are always re-read from the catalogue**, never trusted from storage. A line whose product disappeared is flagged and can be removed.
- Totals (subtotal, shipping, free-shipping threshold) are computed by pure functions, which are unit tested.
- Add-to-cart feedback: the drawer opens and an `aria-live` toast confirms. A size must be selected, otherwise an explicit inline error appears.

### 3D integration

- The 3D chunk (three, R3F, drei) is **lazy-loaded** and never needed to reach the catalogue or the cart.
- Hero: one shoe in a "studio" stage (HDR environment, key light, soft contact shadow), slow idle rotation and pointer or touch tilt. The GSAP reveal sequence lasts about 2.5 s and can be skipped. With reduced motion, the shoe shows directly with no animation.
- Product page viewer: orbit with clamped zoom and polar angles, preset views (side, top, sole, heel), `frameloop="demand"` and touch gestures.
- Fallbacks: no WebGL, a model load error (error boundary) or the user's choice → static render image. Pixel ratio is capped and the canvas is paused when off-screen.
- Asset budget: hero GLB **≤ 1.5 MB** after splitting, simplification (meshopt) and texture compression. Actual numbers will be measured and reported.

### Testing strategy

- Unit: cart operations and totals, persistence migration, filters, sort and search, formatters, i18n key completeness.
- Component: SizeSelector (keyboard), AddToCart (missing size error), LanguageSwitcher (keeps the route).
- E2E (Playwright, desktop + mobile viewports): browse → filter → product page → choose size → add → change quantity → remove → reload (persistence) → switch language → demo checkout. Also tested: the WebGL-disabled fallback and the absence of console errors.
- Every delivery runs lint, typecheck, tests and the production build.

---

## 5. Technical risks

| # | Risk | Impact | Mitigation |
| --- | --- | --- | --- |
| R1 | Scanned model: 1K textures, scan artefacts, no roughness map | Weak close-ups | Moderate close-ups, roughness mask, possibly detail normals. If the result stays mediocre, the limitation is reported rather than hidden. |
| R2 | Model is a scan of an unidentified commercial shoe | IP ambiguity | Logo removed and verified. Clearly credited and documented. Option to switch the hero to an original-design model. |
| R3 | Catalogue variety (one silhouette) | Less credible store | Add 2 silhouettes (owner decision) |
| R4 | Colourways from one baked texture | Recolour artefacts | Colour-range masks, visual review of every colourway, fewer colourways if needed |
| R5 | Mobile performance of the hero | Slow first view | Lazy 3D, poster image first, DPR cap, asset budget, measurement |
| R6 | SPA without server rendering | Weaker SEO for an e-commerce site | Documented. Prerendering is planned in the roadmap. |
| R7 | Headless WebGL is software-rendered here | No real-device GPU testing | Emulated viewports only. Documented. |
| R8 | Very recent toolchain (Vite 8, ESLint 10, TS 6) | Plugin incompatibilities | Exact versions plus a lockfile, verified at scaffold time |
| R9 | Git identity not owner's | Cannot commit under the rules | Owner decision required (§7) |

---

## 6. Development plan

Each step ends with lint, typecheck, tests and build passing before its commit.

1. **Phase 2 — Art direction**: colour, type and spacing tokens, component inventory, layouts for home, shop, product, cart and checkout (EN/FR), and a style reference page. Owner validation.
   Commits: `chore: initialize sneaker next architecture`, `feat: add design system foundations`.
2. **Phase 3 — 3D prototype**: asset pipeline (split one shoe, simplify, compress), studio stage, hero composition and GSAP reveal, interaction, fallbacks. Validated with screenshots (desktop/mobile) and measured weights before continuing.
   Commits: `perf: optimize 3d assets`, `feat: add premium storefront hero`.
3. **Phase 4 — E-commerce**: data and i18n, catalogue (filters, sort, search, empty state), product page (gallery, viewer, sizes, availability, add to cart, shipping and returns, recommendations), persistent cart, demo checkout.
   Commits: `feat: add product catalog and filters`, `feat: implement product detail pages`, `feat: add persistent shopping cart`, `feat: add demo checkout`.
4. **Phase 5 — QA and optimisation**: complete journeys, responsive checks (320 px → desktop), console errors, accessibility, bundle and asset weights, fixes documented in `BUGS_AND_FIXES.md`.
5. **Phase 6 — Delivery**: README, `docs/` (architecture, log, bugs, limitations, roadmap, project review, credits), clean install from scratch, full test run, production build, push.

---

## 7. Owner decisions (2026-12-11)

1. **Git identity**: commits use the owner's GitHub account only. The configuration is local to this repository:
   - `user.name = Esteban` (the GitHub profile name of `estebanbaigts`);
   - `user.email = 91676362+estebanbaigts@users.noreply.github.com` (the GitHub `noreply` address of that account, so the private email is never published);
   - `commit.gpgsign = false` for this repository, because the environment's signing key does not belong to the owner. Commits therefore show no "Verified" badge.
   - Pushes are authenticated as `estebanbaigts` (checked with `gh api user`) and go to the branch `claude/upbeat-franklin-00j4tf`.
   - Commit messages carry no Claude trailer or branding.
2. **Catalogue**: two silhouettes are added from the shortlist, **#2** (leather court sneaker, "Men or Women shoes. Sneakers" by bakhaCG, CC BY 4.0) and **#14** ("Basketball Shoe" by Yacine3Dz, CC BY 4.0). Each must pass the same inspection as the main model (licence, logos, geometry, render).
3. **Plan validated**, including URL-based EN/FR and EUR pricing in both languages.
