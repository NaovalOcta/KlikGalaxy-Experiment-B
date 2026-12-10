# B3-T-01 Baseline Verification

**Recorded:** 2026-12-09 Asia/Jakarta, before B3 application-source edits  
**Repository:** `https://github.com/NaovalOcta/KlikGalaxy-Experiment-B.git`  
**Branch / HEAD:** `development` / `798a09744d85782515417f6f5d74dbbda9cd994a`  
**Baseline version:** 0.3.0 (B2)  
**Git index SHA-256:** `1cd67deb7ed3b75e061a1305306f48ac99a39beb08e2182fa38864b63fb7f001`  
**Initial worktree:** clean

## Protected state

`integrity.json` contains SHA-256 and byte size for 213 protected baseline files, including the common PRD, five shared specification inputs, Frozen catalog and category registry, media manifests/assets, B1/B2 specifications and evidence, README, CHANGELOG, package metadata, and baseline Vercel configuration. It also records the initial ignored paths `node_modules/`, `dist/`, `test-results/`, and `test-results-b1/`. Existing ignored B1/B2 outputs were preserved. All B3 execution output is isolated under `test-results/b3/`; new B3 deliverables are under `docs/b3-evidence/`.

## Environment and data

- Node `v24.20.0`; npm `11.19.0`; installed `@playwright/test`; no global `playwright-cli` executable.
- Frozen schema: 100 records: 51 laptops, 26 SSDs, 20 power cables, and 3 laptop stands.
- Existing media manifest maps 95 records to representative illustrations; 5 use the existing class C fallback. No record has an eligible verified and approved local exact photograph. No remote source image is eligible.
- All observed technical values are strings except one string-array attribute (`ports`); observed keys are enumerated in `B3-PRODUCT-DETAIL-SPEC.md`.
- Existing taxonomy: Laptop (Laptop Kerja, Laptop Gaming), Komponen PC (SSD), and Aksesori (Kabel Daya, Dudukan Laptop).
- Existing catalog ordering sorts records by ascending product ID after validation; this is the stable basis for Similar Products.

## Existing architecture

`App.tsx` owns BrowserRouter, the shared Frame, skip link, per-entry scroll/focus restoration, SiteFooter, and routes for Home, Search, and category listings. `PageHistory` is in-memory only. `createCatalog` validates taxonomy and product records and provides category/search behavior. `ProductCard` is informational at baseline. B1 `productMedia` enforces local eligible photos, mapped representative illustrations, and fallback. `SiteHeader`, `SiteFooter`, `formatPrice`, B2 design tokens, and responsive grids are the shared baseline. Existing `vercel.json` scopes Search and category SPA rewrites and sets `X-Robots-Tag: noindex, nofollow` globally.

## Fresh baseline checks

| Check | Result | Evidence |
| --- | --- | --- |
| `npm.cmd run typecheck` | PASS | `tsc -b`, exit 0 |
| `npm.cmd run lint` | PASS | `test-results/b3/baseline-lint.log`, exit 0 |
| `npm.cmd test` | PASS, 34 tests | `test-results/b3/baseline-unit.log` |
| Isolated production build | PASS | `test-results/b3/baseline-build.log`; output at `test-results/b3/baseline-build/` |
| Playwright regression | PASS, 31 tests | `test-results/b3/baseline-e2e.log`; isolated output `test-results/b3/baseline-e2e/` |
| Existing B2 HTTP/browser audit | PASS, 24/24 checks | `test-results/b3/baseline-http.log` and `test-results/b3/baseline-http/browser-audit.json`; 60 screenshots, all six viewports, 18 media decodes, 12 extended responsive checks, zero diagnostics |

The HTTP check used local Vite Preview. It verifies local production-build routing and assets only; it does not verify deployed Vercel routing, headers, or distribution.

## Prerequisites and boundary

All mandatory Master, common, and applicable Experiment B support documents and historical B2 evidence were read before implementation. Required local dependencies and Chrome are available. No install, network-service write, Git mutation, deployment, or Notion write is needed or authorized. The B3 Master narrowly authorizes the new PDP and one product rewrite while the original experiment baseline remains protected.
