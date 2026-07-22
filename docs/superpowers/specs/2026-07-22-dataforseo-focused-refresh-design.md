# DataForSEO Focused Content Refresh Design

## Goal

Implement the highest-confidence opportunities from the July 22, 2026 DataForSEO pilot without creating overlapping URLs, thin city templates, or unsupported legal claims.

## Scope

### Local Legal Guides

Refresh existing pages only:

- Personal injury: Columbia, MO.
- DUI/DWI: Wilmington, NC and Columbia, MO.
- Cluster navigation: strengthen useful links between each refreshed city page, its regional package page, nearby city guides, and the relevant practice hub.

The personal-injury page will remain a broad car-accident and injury guide. Concord, NC; Wilmington, NC; Greensboro, NC; and Durham, NC are in DUI-only clusters, so this release will not enable PI across those clusters or create one-off city exceptions. This work will not create a sitewide truck-accident, motorcycle-accident, or wrongful-death page family. The Columbia truck-accident signal may be acknowledged naturally inside the existing Columbia injury page, but it will not receive a separate URL in this release.

### Lawsuit Status Guide

Refresh existing lawsuit hubs only:

- Ozempic: qualification and evidence questions.
- Paraquat: settlement-status and settlement-amount questions.
- Camp Lejeune: settlement-status and payment-process questions.
- Roundup: latest-update and proof-needed questions, preserving the deadline and qualification work already on the current branch.

No new settlement, qualification, evidence, or deadline URLs will be created. Each query family will be answered on its canonical lawsuit hub.

## Content Design

### Local Pages

LocalLegalGuides will use the existing city-specific enhancement maps and shared page generator. Each priority city/practice page receives a short, distinct section or FAQ set based on its own roads, agencies, courthouse context, state rules, and likely document trail. Shared legal rules remain in the existing state-level data so that city copy does not restate or contradict them.

Each refresh must:

- answer the city and practice intent within the opening content;
- retain DUI versus DWI terminology by state;
- explain practical records, insurance, court, and deadline issues without promising outcomes;
- link to the regional cluster, nearby city guides, and the correct practice hub;
- avoid repeating the same paragraph with only city names changed.

### Mass-Tort Hubs

Each selected hub receives concise, directly answerable material in its existing Markdown file. The preferred form is a question-format heading followed by a short answer, then supporting detail and an official source where the claim is time-sensitive.

Answer blocks must distinguish:

- public facts from estimates or online speculation;
- MDL coordination from a class action;
- a settlement program from guaranteed individual eligibility or payment;
- general qualification patterns from legal advice about a specific claim;
- the page's last verified date from future events or predictions.

## Source Rules

Legal and medical assertions must be verified against primary sources before publication. Preferred sources are federal court orders and dockets, JPML statistics, statutes, agency guidance, and official program pages. Secondary reports may help locate a development but cannot be the sole support for a precise legal status, deadline, case count, settlement term, or medical assertion.

Every time-sensitive addition must use an explicit as-of date. The copy must not invent settlement values, qualification rules, deadlines, case outcomes, or attorney conclusions.

## Search and AI Design

The refresh will answer the measured query naturally in headings and introductory sentences, but it will not repeat exact-match phrases unnaturally. Existing canonical URLs, metadata patterns, schema generation, and sitemap behavior remain unchanged unless validation shows a concrete defect.

For AI retrieval, answer blocks should be self-contained enough to quote accurately, use plain language, name the controlling proceeding or agency, and place source links near the supported claims. FAQ schema will continue to reflect only questions visibly answered on the page.

## Testing and Verification

### Local Legal Guides

- Add a focused content assertion script or extend an existing check so all three target city/practice combinations contain their required unique signals and links.
- Run the assertion before implementation to confirm it fails for missing enhancements.
- Run `npm run build` and confirm all generated routes, sitemap files, and internal links build successfully.
- Compare the generated-route manifest so changes are limited to intended pages and shared hubs affected by navigation.

### Lawsuit Status Guide

- Extend `scripts/validate-content.mjs` or add a focused validation script for the four required answer families and visible source support.
- Run the validation before implementation to confirm it fails for the missing material.
- Run `npm run build`, which includes content validation, Astro build, and internal-link validation.
- Review the final diff to ensure the existing Roundup branch work is preserved.

## Release Boundaries

The two repositories will be committed independently. LocalLegalGuides will be implemented from its clean `main` branch. Lawsuit Status Guide will continue on `agent/roundup-deadlines-qualifications` so the approved Roundup work and the new focused refresh ship together. No deployment or merge is performed until both repositories pass their full verification commands and the resulting diffs are reviewed.

## Success Criteria

- Three existing local city/practice pages gain distinct, useful content tied to measured demand.
- Four lawsuit hubs answer the selected update, settlement, qualification, evidence, or proof questions on their canonical URLs.
- No new thin or overlapping URLs are introduced.
- New factual claims are traceable to primary sources and include appropriate date and uncertainty language.
- Both production builds and all content/link validations pass.
- Changes remain limited to the approved pages, their tests, and necessary generated artifacts.
