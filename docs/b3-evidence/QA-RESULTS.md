# B3 QA Results

**Document type:** Test and verification record  
**Status:** Final for local v0.4.0 owner review  
**Environment:** Node.js 24.20.0, npm 11.19.0, Chrome/Playwright 158.0.8127.109; production Vite build at `test-results/b3/final-build-0.4.0`  
**Date:** 2026-12-09

## Automated runs

| Check | Command / evidence | Result |
| --- | --- | --- |
| TypeScript | `npm run typecheck` · [local run log](../../test-results/b3/final-typecheck-0.4.0.log) | PASS, exit 0 |
| ESLint | `npm run lint` · [local run log](../../test-results/b3/final-lint-0.4.0.log) | PASS, exit 0, no warnings |
| Vitest | `npm test` · [local run log](../../test-results/b3/final-unit-0.4.0.log) | PASS, 5 files / 46 tests |
| Production build | `npm run build -- --outDir test-results/b3/final-build-0.4.0` · [local run log](../../test-results/b3/final-build-0.4.0.log) | PASS, Vite 8.3.8, 2,230 modules; isolated output kept under ignored `test-results/b3/` |
| Full Playwright | `KLIKGALAXY_BUILD_DIR=test-results/b3/final-build-0.4.0 npm run test:e2e -- --output test-results/b3/final-e2e-0.4.0` · [local run log](../../test-results/b3/final-e2e-0.4.0.log) | 69 discovered; 68 PASS, 1 intentional SKIP; exit 0. The single skip prevents repeating the once-only 100-product route sweep in the smartphone project; the route sweep passed in desktop. |
| Existing B1/B2 browser regression | `node tests/b1-browser-audit.cjs` against the same build · [run summary](../../test-results/b3/final-regression-http-0.4.0.log), [browser record](../../test-results/b3/final-regression-http-0.4.0/browser-audit.json) | PASS, 24/24, 60 screenshots, six viewport matrix, 18 image decodes, 12 extended responsive checks, visible/smoke true, zero diagnostics |
| B3 production-build visual/routing audit | `node tests/b3-browser-audit.cjs` against the same build · [run summary](../../test-results/b3/final-visual-audit-0.4.0.log), [durable JSON](browser-audit.json) | PASS, 44 screenshots, six viewport checks, scoped Vercel configuration, local route smoke and browser diagnostics all pass |
| Protected-file comparison | Baseline and final hash record in [integrity.json](integrity.json) | PASS, 213/213 baseline paths present; only five authorized baseline files changed; branch, HEAD and index hash unchanged |

The two detailed run logs under `test-results/b3/` are local ignored outputs retained in this workspace. Durable candidate evidence is in this directory, including the sanitized audit record, screenshots, traceability and results above.

## B3-QA scenario results

| ID | Scenario | Result and execution | Evidence |
| --- | --- | --- | --- |
| B3-QA-01 | Exhaustive 100-product lookup and direct-route sweep | PASS — 100/100 exact IDs, summaries and all available technical values checked against Frozen source records in one desktop sweep. | B3-E-006 |
| B3-QA-02 | Homepage shelf card to correct detail | PASS — single card link; return restores the Home entry and focus. | B3-E-006 |
| B3-QA-03 | Direct Search result card to detail | PASS — opens the exact linked ID. | B3-E-006 |
| B3-QA-04 | Related Search result card to detail | PASS — one correct native link. | B3-E-006 |
| B3-QA-05 | Parent and subcategory listing card to detail | PASS — exact product and taxonomy retained. | B3-E-006 |
| B3-QA-06 | Filtered Acer Search → detail → return | PASS — applied query/filter and source entry restored. | B3-E-006 |
| B3-QA-07 | Scrolled listing → detail → position/focus return | PASS — prior scroll and activated-card focus restored. | B3-E-006 |
| B3-QA-08 | Homepage → detail → return | PASS — original Home entry restored. | B3-E-006 |
| B3-QA-09 | Detail → Similar Product → previous product | PASS — exact related product opens and prior detail is restored. | B3-E-006 |
| B3-QA-10 | Browser Back and Forward through discovery/detail | PASS — both directions traverse expected entries. | B3-E-006 |
| B3-QA-11 | Direct URL and refresh without origin history | PASS — product resolves; return uses safe category fallback. | B3-E-006 |
| B3-QA-12 | New-tab entry and safe fallback | PASS — no untrusted origin is reused; category destination is used. | B3-E-006 |
| B3-QA-13 | Unknown product and recovery | PASS — no stale/substitute product; Home and Search recoveries work. | B3-E-006, B3-E-009 |
| B3-QA-14 | Four product-type summary mappings | PASS — laptop, SSD, power cable and laptop stand rendered with type-specific priorities. | B3-E-006, B3-E-009 |
| B3-QA-15 | Complete and sparse detailed specifications | PASS — all source values retained; field gaps do not cause invented values or remove the detail section. | B3-E-003, B3-E-006 |
| B3-QA-16 | Arrays, long strings, null/empty fields and Unicode | PASS — model tests cover safe formatting, omitted empty values and preserved meaningful values/caveats. | B3-E-003 |
| B3-QA-17 | Similar ordering, limits, exclusion and deduplication | PASS — all Frozen records checked for stable type/subcategory policy, no self, no duplicates, maximum four. | B3-E-003 |
| B3-QA-18 | Fewer than four or zero alternatives | PASS — sparse and empty fixture cases covered. | B3-E-003 |
| B3-QA-19 | Breadcrumb parent, child and Home destinations | PASS — links match category registry; current item is not a link. | B3-E-006 |
| B3-QA-20 | Shared Search and category navigation from detail | PASS — both work without carrying stale filter parameters. | B3-E-006 |
| B3-QA-21 | Media, disclosure, failure and recovery | PASS — representative class B illustration is disclosed; class C fallback and failed-media recovery render safely. | B3-E-006, B3-E-009 |
| B3-QA-22 | Card keyboard activation, focus and accessible name | PASS — native link has product-specific name/focus ID; tab activation and focus restoration pass. | B3-E-006, B3-E-009 |
| B3-QA-23 | Six-viewport responsive visual matrix | PASS — 360×800, 390×844, 768×1024, 1024×768, 1440×900 and 1920×1080; no horizontal overflow, measured clipping or target below 44 CSS px. | B3-E-008, B3-E-009 |
| B3-QA-24 | Existing first-product visibility gate | PASS — fresh B1/B2 audit reports visible/smoke true across the six-size matrix. | B3-E-007 |
| B3-QA-25 | Existing full discovery regression | PASS — complete shared, B1, B2 and B3 Playwright run: 68 passed, 1 planned duplicate skip. | B3-E-006 |
| B3-QA-26 | Local production-build and scoped-route smoke | PASS — built app served locally; Home, Search, category, valid product and unknown product routes respond with HTML; rewrite structure validated for all 100 IDs and existing routes. | B3-E-005, B3-E-008 |
| B3-QA-27 | Protected inputs and Git integrity | PASS — 213-path comparison; branch, HEAD and index hash match baseline; no stage/commit/push/deployment. | B3-E-001, B3-E-010, B3-E-011 |

## Visual and accessibility smoke

`browser-audit.json` records each screenshot's stable evidence ID, route, product ID where applicable, viewport, interaction, candidate version, purpose and relative path. It reports no page exceptions, console errors, off-origin requests, failed non-cancelled requests, or viewport metric failures. The six primary Acer viewports show the full name and price above the initial fold. The detail media is local; representative illustrations are labeled. A screen-reader audit, physical-device evaluation, cross-engine matrix and full WCAG conformance audit were not performed.

The Vite Preview's response for a deliberately missing JavaScript URL was `200 text/html` due to its local SPA fallback. This is recorded as a local-preview behavior only. It does not establish the response for missing assets on hosted Vercel; hosted routing, MIME and headers remain DEFERRED.
