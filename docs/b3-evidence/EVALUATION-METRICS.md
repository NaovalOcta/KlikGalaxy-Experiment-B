# B3 Evaluation Metrics

**Document type:** Technical evaluation record  
**Status:** Final, scoped to the local B3 candidate  
**Date:** 2026-12-09  
**Candidate:** Experiment B v0.4.0, Worksheet 13 extension; separate from the original A/B treatment

## Scope and interpretation

B3 is evaluated separately from the original B0–B2 series. This report records engineering and visual QA observations only. It contains no participant measures, usability success rates, satisfaction scores, time-on-task values, or causal claims about the UX workflow. The six historical parameter names are retained for traceability, but subjective or incomparable scores are not assigned.

| Historical parameter | B3 record | Method and limit |
| --- | --- | --- |
| Feature Completeness | 13/13 B3 acceptance criteria PASS | Based on the B3-AC-01–13 evidence matrix; does not replace shared PRD FR coverage. |
| UX Conformity | NOT SCORED | The six reference layouts and approved interaction contract were checked locally. No participant study or independent user outcome was run. |
| Design Consistency | NOT SCORED | B2 charcoal/yellow tokens, shared shell, card affordance and six viewport layouts were visually inspected; no comparable numeric rating is asserted. |
| Testing Success | 46/46 Vitest; 68 Playwright passed / 1 intentional skip; 24/24 legacy browser checks; 44 B3 visual captures | Denominators remain separate. One duplicate smartphone execution of the once-only 100-route sweep was intentionally skipped after the desktop sweep passed. |
| Revision Count | Qualitative only | The implementation received an autonomous responsive/accessibility refinement before final QA, including 44px breadcrumb controls and hero-image priority. No owner-directed refinement cycle occurred during this execution. This is not added to the historical B1/B2 refinement denominator. |
| Development Time | NOT MEASURED | No consistent active-work timer was established; elapsed wall time is not treated as development time. |

## Product and visual measurements

- Catalog baseline: 100 products across laptop (51), SSD (26), power cable (20), and laptop stand (3).
- Media baseline: 95 products resolve to eligible class B representative illustrations, five to class C fallback, and zero to eligible class A exact product photographs. No media was acquired or generated.
- Route sweep: 100/100 detail URLs loaded their matching identity, price, key specifications and all available detailed attributes.
- Similar-product projection: evaluated for all catalog records with stable ID ordering, subcategory/type priority, active-item exclusion, de-duplication and a four-item cap; sparse/empty fixtures pass.
- Six measured sizes: 360×800, 390×844, 768×1024, 1024×768, 1440×900 and 1920×1080. Each has document width equal to viewport width, no measured clipped text and no visible interactive target below 44 CSS px. The Acer title and price are above fold at all six sizes.
- Browser: Google Chrome 158.0.8127.109, headless; automation through project Playwright 1.65.1.
- Local hosted-equivalent check: Vite Preview served the actual production build; this is not evidence about Vercel deployment, hosted headers, MIME, or production domain.

## Skills and tooling used

| Skill/tool | Availability/version | Actual use | Contribution and limit |
| --- | --- | --- | --- |
| Repository and Notion document retrieval | Available | Read Master v1.0 and mandatory project and historical support documents before implementation. | Established authority, protected sources and acceptance matrix; no Notion write performed. |
| TDD / `test-driven-development` | Local skill | Added model and browser cases alongside the feature; ran the project Vitest and Playwright suites. | Product-detail model and interaction coverage; no claim that test count alone proves hosted behavior. |
| `executing-plans` | Local skill | Followed dependency-ordered T-01 through T-09 with the evidence checklist. | Kept implementation, verification, docs, version alignment and integrity sequenced. |
| `verification-before-completion` | Local skill | Required fresh final-candidate runs and final protected-state comparison. | Supports the owner-review verdict; limited to the local workspace. |
| Frontend Design | Local skill | Applied the approved B2 visual direction to PDP layout and responsive states. | Visual inspection supports composition; does not represent owner visual acceptance. |
| Impeccable | Local skill, v4.10.0 | Applied during UI critique/refinement. | No deterministic issue was reported by its check; manual browser inspection and metrics were still performed. |
| React Best Practices | Local skill, v1.0.0 | Applied while integrating route, card and shared media behavior. | Encouraged reuse of current routing/card abstractions; no separate performance benchmark was run. |
| Web Interface Guidelines | Local skill | Applied to keyboard, semantic link, target size and responsive review. | Smoke coverage only; no full WCAG audit or screen-reader device test. |
| Playwright Test | Existing project dependency v1.65.1 | Ran final E2E suite against the isolated 0.4.0 build. | 68 pass / one planned duplicate skip; no browser CLI skill installation. |
| Chrome + custom B1/B3 audit scripts | Existing local environment | Ran historical regression audit and generated official B3 browser-audit JSON/screenshots. | Captured local browser behavior at actual build; Vercel was not contacted. |
| TypeScript, ESLint, Vitest, Vite | Existing project tools | Typecheck, lint, 46 unit tests and isolated production build. | No dependency installation or additional paid resources. |
| Read-only Git and SHA-256 | Existing system tools | Recorded branch, HEAD, Git index hash and baseline file comparisons. | No staging, commit, branch mutation or history rewrite. |

No participant data, external images, added dependencies, paid services, or new product records were introduced. Follow-up hosted QA and Worksheet 13 research require their separately authorized steps.
