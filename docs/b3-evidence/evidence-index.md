# B3 Evidence Index

**Candidate:** local B3 v0.4.0  
**Baseline:** B2 v0.3.0, `development`, `798a09744d85782515417f6f5d74dbbda9cd994a`  
**Recorded:** 2026-12-09

Each record below identifies the durable artifact or retained local command output used by the report and traceability matrix. Browser screenshots carry stable IDs and their routes, products, viewports, interactions and purpose in [`browser-audit.json`](browser-audit.json).

| Evidence ID | Evidence | Use |
| --- | --- | --- |
| B3-E-001 | [Baseline verification](BASELINE-VERIFICATION.md) and the `baseline` object in [integrity.json](integrity.json) | Original branch, HEAD, index, package version and 213 protected file hashes before B3 source edits. |
| B3-E-002 | [Supplemental Product Detail specification](../B3-PRODUCT-DETAIL-SPEC.md) | Approved route, seven-section page, data projection, navigation, media and similar-product implementation contract. |
| B3-E-003 | [`productDetail.ts`](../../src/features/product-detail/model/productDetail.ts), [`productDetail.test.ts`](../../src/features/product-detail/model/productDetail.test.ts), [`history.test.ts`](../../src/app/history.test.ts) | Exact lookup, type-aware values, similar-product ordering, sparse cases and route-history validation. |
| B3-E-004 | [Final Vitest output](../../test-results/b3/final-unit-0.4.0.log) | Fresh 5-file / 46-test result for application version 0.4.0. |
| B3-E-005 | [Typecheck](../../test-results/b3/final-typecheck-0.4.0.log), [lint](../../test-results/b3/final-lint-0.4.0.log), [production build](../../test-results/b3/final-build-0.4.0.log) | Final version-aligned compile, lint, and isolated production output. |
| B3-E-006 | [`b3-product-detail.spec.ts`](../../tests/b3-product-detail.spec.ts), [final Playwright log](../../test-results/b3/final-e2e-0.4.0.log) | 100-route sweep and navigation/detail scenarios; 68 passed, one intentional duplicate skip. |
| B3-E-007 | [Fresh B1/B2 browser regression record](../../test-results/b3/final-regression-http-0.4.0/browser-audit.json) and [run summary](../../test-results/b3/final-regression-http-0.4.0.log) | 24/24 checks, 60 screenshots, 18 asset decodes, 12 responsive extensions and zero diagnostics. |
| B3-E-008 | [B3 browser audit record](browser-audit.json) and [execution summary](../../test-results/b3/final-visual-audit-0.4.0.log) | Final version, actual local production-build routes, Vercel config structure, six visual measurements and browser diagnostics. |
| B3-E-009 | [B3 screenshot gallery](screenshots/) | 44 final captures; Acer at six viewports; four product types; invalid recovery; fallback; long name; shared Home/Search/category; card hover/focus. |
| B3-E-010 | [`integrity.json`](integrity.json), final comparison fields | 213 protected-path comparison, expected changed baseline files, branch/HEAD/index match, and local uncommitted status. |
| B3-E-011 | [Requirements traceability](REQUIREMENTS-TRACEABILITY.md), [QA results](QA-RESULTS.md), [execution report](REPORT.md) | Criterion-to-implementation-to-execution chain and owner-review classification. |

## Screenshot navigation

| Screenshot group | Evidence IDs | Paths |
| --- | --- | --- |
| Primary Acer responsive matrix | `B3-V-ACER-360x800` through `B3-V-ACER-1920x1080`, each `-INITIAL` and `-FULL` | [`screenshots/`](screenshots/) |
| Other product types | `B3-V-ssd-*`, `B3-V-kabel-daya-*`, `B3-V-dudukan-laptop-*` | [`screenshots/`](screenshots/) |
| Longest name, not-found recovery, class C fallback | `B3-V-long-name-*`, `B3-V-invalid-*`, `B3-V-media-fallback-*` | [`screenshots/`](screenshots/) |
| Shared page regression | `B3-V-shared-home-*`, `B3-V-shared-search-*`, `B3-V-shared-category-*` | [`screenshots/`](screenshots/) |
| Card hover and keyboard focus | `B3-V-card-hover`, `B3-V-card-keyboard-focus` | [`screenshots/b3-card-hover-1440x900.png`](screenshots/b3-card-hover-1440x900.png), [`screenshots/b3-card-keyboard-focus-1440x900.png`](screenshots/b3-card-keyboard-focus-1440x900.png) |

The per-run logs under ignored `test-results/b3/` remain available in this local workspace and are linked above for direct review. The checked-in candidate evidence itself does not require those logs to interpret the verdict: the summary results, test names/source, automated audit JSON, screenshots and hash record are retained under `docs/b3-evidence/`.
