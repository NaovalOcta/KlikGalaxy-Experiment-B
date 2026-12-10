# B3 Product Detail Page Specification

**Status:** Implementation specification for the local B3 v0.4.0 candidate  
**Authority:** Master Execution Instruction Set — KlikGalaxy Experiment B: B3 Product Detail Page Extension & Comprehensive QA, revision v1.0; approved decisions D-01–D-15  
**Baseline:** Experiment B v0.3.0, branch `development`, commit `798a09744d85782515417f6f5d74dbbda9cd994a`  
**Scope:** One data-driven Product Detail Page for Worksheet 13. This is a post-comparison extension and does not change or reinterpret the original Experiment A/B treatment.

## Scope and references

This document translates the approved B3 Master into implementation details. It supplements, and does not replace, the common PRD v1.2, `docs/UX-SPEC.md`, `docs/DESIGN-SYSTEM.md`, `docs/INTERACTION.md`, `docs/ACCEPTANCE-CRITERIA.md`, and the historical B1/B2 instructions and evidence. The B3 Master is authoritative where the older sources explicitly excluded a full product detail page. The Frozen catalog and existing media manifest remain read-only inputs.

The page supports all 100 existing product IDs at `/produk/:productId`. It adds no product records, commerce behavior, inventory, ratings, purchase controls, new imagery, or new recommendation data.

## Route and application architecture

- Register `/produk/:productId` explicitly in the existing React Router `Frame` so the shared skip link, header, footer, and in-memory `PageHistory` remain in use.
- Resolve an exact ID from the existing `shared-data/products.json` projection. Product lookup is independent of Search and applied filters. Unknown IDs render a stable Indonesian recovery page and never substitute another product.
- Derive parent and child labels and destinations from `shared-data/categories.json`; omit absent levels. The breadcrumb always describes catalog taxonomy, regardless of the page from which a visitor arrived.
- Extend the existing `productMedia` resolver. Preserve class A/B/C eligibility and failure fallback; never use `primary_image.source_url` as a remote asset. The baseline contains 95 eligible representative illustrations, five existing fallback records, and no eligible exact product photographs.
- Continue using `formatPrice` for `price_idr`, shared `SiteHeader`, `SiteFooter`, B2 tokens, and shared `ProductCard`.
- Keep route rewrite scope narrow: `/produk/:productId([a-z0-9-]+)` to `/index.html`, alongside the current Search and category rewrites. Retain `X-Robots-Tag: noindex, nofollow`; do not add a catch-all. Local preview demonstrates SPA fallback only, not hosted Vercel response behavior.

## Page structure

The seven conceptual sections, in reading order, are: (1) shared global navigation, (2) semantic breadcrumb and context-aware return action, (3) product overview, (4) Key Specifications within that overview, (5) full-width Detailed Specifications, (6) Similar Products, and (7) shared global footer.

The overview pairs a stable, nondistorting media panel with complete product identity, catalog category context, simulation price, and the compact specification tiles. The complete authoritative product name is the page H1; brand, model when present, and product type remain visible. Price uses `price_idr`, `formatPrice`, and the “Harga simulasi” disclosure. Comparison prices, discounts, stock, cart, and purchase controls are excluded.

Desktop uses the B2 max-width and gutters with a two-column overview, approximately 40–45% media and 55–60% information, followed by full-width specifications and up to four related cards. Tablet retains two columns while readable and stacks when constrained. Smartphone order is breadcrumb, return action, media, identity, price, Key Specifications, Detailed Specifications, Similar Products, footer. All sections wrap without page-level horizontal overflow; the overview media is not lazy-loaded, while related-card images may use existing lazy loading.

## Specification projection

Key Specifications select the first available, meaningful values in this order and show at most four. Missing values are skipped rather than filled with unrelated facts.

| Product type | Priority keys |
| --- | --- |
| `laptop` | `processor`, `memory`, `storage`, `display`, `graphics` |
| `ssd` | `capacity`, `interface`, `form_factor`, `performance` |
| `kabel-daya` | `connector`, `length`, `power`, `compatibility`, `material` |
| `dudukan-laptop` | `compatibility`, `feature`, `material` |

Use Indonesian labels such as Prosesor, RAM, Penyimpanan, Layar, Grafis, Kapasitas, Antarmuka, Performa, Konektor, Panjang kabel, Daya, Kompatibilitas, Fitur, and Material. Keep full values when safe shortening could remove a qualifier. Do not infer specifications from a model name.

Detailed Specifications preserve every meaningful non-empty technical attribute in a deterministic product-type order. The observed catalog fields are: laptop (`processor`, `memory`, `storage`, `graphics`, `display`, `keyboard`, `ports`, `wireless`, `webcam`, `speakers`, `battery`, `operating_system_and_software`, `warranty`, `weight_listing`, `variant_color`); SSD (`capacity`, `form_factor`, `interface`, `performance`); power cable (`length`, `power`, `connector`, `compatibility`, `material`); laptop stand (`feature`, `compatibility`, `material`). Unknown non-empty fields are appended in stable key order with a readable label. Strings remain intact; string arrays such as ports are rendered as lists. Null, missing, blank strings, empty arrays, Unicode, and long values are handled without HTML injection or `[object Object]`. The listing-weight caveat remains qualified as “Berat pada listing”. Provenance fields are not technical specifications.

The detailed section carries the disclosure “Kelengkapan spesifikasi mengikuti data katalog yang tersedia.” If no usable values exist, show a concise empty state instead of omitting the section.

## Media and disclosures

- **A:** verified exact product photography that meets the existing usage policy.
- **B:** eligible representative illustration with visible “Ilustrasi produk” disclosure.
- **C:** existing type-appropriate fallback or “Gambar tidak tersedia”.

All media keeps its proportions, stable panel dimensions, and safe error fallback. An illustration is never presented as an exact photograph. Do not fetch the source metadata URL or create/acquire new media for B3.

## Navigation and history

Each ProductCard remains a list item containing exactly one block-level router link to its product. The link has a stable product-specific focus ID, preserves existing card content, and supports native link, keyboard, and touch behavior. The link records an internal origin descriptor in router state and the current PageHistory entry records its URL, history index, scroll, and focus. Return uses browser Back only when the origin is a validated local application route, the in-memory PageHistory entry matches the recorded route and index, and the browser history index confirms the expected preceding entry. This restores the existing filtered Search/category/Home/product entry and returns focus to its card. Otherwise, the safe fallback links to the product's actual subcategory, parent category, or Homepage. No arbitrary URL, `localStorage`, or `sessionStorage` is used for return navigation.

Breadcrumb and return action serve different purposes. Breadcrumb destinations are Homepage, actual parent, actual child, and a non-link current page. Return labels are “Kembali ke Beranda”, “Kembali ke hasil pencarian”, “Kembali ke daftar kategori”, or “Kembali ke produk sebelumnya” when a valid origin exists; direct/new-tab or unavailable history uses “Kembali ke kategori” with a truthful catalog destination.

## Similar Products

Order the Frozen records by ascending stable product ID, matching `createCatalog`'s established order. Exclude the active ID, take same-subcategory records first, then fill to four from other records of the same `product_type_id`; deduplicate and retain the same stable order. Never cross into a complementary type via `related_to_type_ids`. Show fewer than four when that is the truthful eligible count; omit the section if there are no alternatives. Reuse ProductCard. “Lihat semua” points to the shared subcategory when all displayed candidates belong there, otherwise to a shared parent category covering all candidates; omit the link if no truthful existing destination covers them.

## Accessibility and recovery

Keep semantic header, main, footer, skip link, heading hierarchy, accessible Search, breadcrumb navigation, and visible focus. Give each card one tab stop. Use product-specific stable focus targets, natural wrapping, reduced-motion support, readable contrast, and existing minimum 44 × 44 CSS pixel interactive targets. The primary image may be decorative when complete identity is adjacent; never claim full WCAG conformance from smoke tests alone.

Unknown product IDs render “Produk tidak ditemukan”, explain that the item is unavailable in the prototype catalog, and provide working Homepage and Search recovery. No previous product content remains. The document title reflects the selected product or the not-found state. A direct URL or reload works without navigation state and uses the safe category fallback.

## Component outline and acceptance references

- `App` / `Frame`: explicit route and shared shell/history.
- `features/discovery/model/catalog`: exact ID lookup added to the existing catalog projection.
- `features/product-detail/model/productDetail`: specification projection, taxonomy and deterministic similar-product selection.
- `features/product-detail/components/ProductMedia`: shared eligible resolver for card/detail sizes and safe fallback.
- `features/product-detail/components/ProductDetailPage`: valid and invalid route rendering, breadcrumb, return action, overview, specification sections, similar shelf.
- Existing `ProductCard`, `SiteHeader`, `SiteFooter`, `PageHistory`, and `formatPrice`: extended/reused rather than duplicated.

This contract is traceable to B3-AC-01–13 and D-01–D-15. The final QA package records the exact implementation files, test evidence, visual inspection, limitations, and any deviations. The frozen dataset, original A/B instructions, and B1/B2 evidence remain unchanged.
