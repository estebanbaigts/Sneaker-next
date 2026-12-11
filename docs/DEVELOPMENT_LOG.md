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
