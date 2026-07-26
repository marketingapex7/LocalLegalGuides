# Statutory And Local Content Salvage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Correct the branch's state-law regressions, retain useful query-based FAQs and sourced local facts, and remove unsupported generated local narrative.

**Architecture:** Continue using `build.mjs` as the static-site generator. Add one generated-output regression validator under `scripts/` so legal distinctions, forbidden claims, routes, and schema are tested against the actual HTML users receive.

**Tech Stack:** Node.js ESM, static HTML generation, PowerShell/npm verification, Cloudflare Pages redirects.

## Global Constraints

- Do not add cities, practices, or sponsorship inventory.
- Do not create sentence variants or spun city prose.
- Use primary government sources for legal figures and procedures.
- Keep sponsorship content out of the homepage body and primary navigation.
- Preserve the existing canonical `/sponsorships/` route and `noindex`.

---

### Task 1: Generated-Output Regression Validator

**Files:**
- Create: `scripts/validate-statutory-local-content.mjs`
- Modify: `package.json`

**Interfaces:**
- Consumes: generated files under `dist/`
- Produces: `npm run validate:statutory-content`, exiting nonzero with a descriptive message for any failed requirement

- [ ] **Step 1: Write the failing validator**

Create assertions against representative NC, MO, and IL DUI pages plus a scan of every generated HTML file. Assert the desired legal distinctions and reject the known false local phrases.

- [ ] **Step 2: Run it to verify RED**

Run: `npm run build; npm run validate:statutory-content`

Expected: FAIL on the current NC 45-day generalization, NC prior-conviction answer, MO refusal/hearing conflation, IL MDDP/90-day guidance, and unsupported local narrative.

- [ ] **Step 3: Register the script**

Add `"validate:statutory-content": "node scripts/validate-statutory-local-content.mjs"` to `package.json`.

### Task 2: Correct State-Law Answers

**Files:**
- Modify: `build.mjs`
- Test: `scripts/validate-statutory-local-content.mjs`

**Interfaces:**
- Consumes: `DUI_SENTENCING`, `impliedConsentCards()`, `duiDeadlineCards()`, and `coreDuiFaqs()`
- Produces: legally separated NC, MO, and IL explanations in rendered city pages and FAQ schema

- [ ] **Step 1: Correct North Carolina copy**

Distinguish in-person and mailed civil-revocation orders, remove the blanket 45-day statement, and include all relevant G.S. 20-179(c)(1) prior-conviction timing paths.

- [ ] **Step 2: Correct Missouri copy**

Describe the 15-day section 302.530 hearing as the over-limit section 302.505 process. Describe refusal as a separate one-year revocation challenged through a circuit-court petition.

- [ ] **Step 3: Correct Illinois copy**

State that an ordinary first-refusal suspension may remain MDDP-eligible, distinguish statutory summary revocation, and state the 90-day hearing-request period alongside the day-46 effective date.

- [ ] **Step 4: Run the validator**

Run: `npm run build; npm run validate:statutory-content`

Expected: legal-copy assertions PASS while local-content assertions still FAIL.

### Task 3: Reduce Local Content To Verified Facts

**Files:**
- Modify: `build.mjs`
- Modify: `styles.css`
- Test: `scripts/validate-statutory-local-content.mjs`

**Interfaces:**
- Consumes: existing city, court, license-office, region, and source records
- Produces: concise `<dl class="local-facts">` blocks with official links and no generated experiential claims

- [ ] **Step 1: Remove unsupported narrative**

Delete the generated geography, records-path, routing, and before-travel paragraphs from `cityGroundTruthSection()`.

- [ ] **Step 2: Remove definitive cluster-derived county labeling**

Do not render `County of record` from the cluster default. Preserve existing named county-line caveats and sourced jurisdiction sections elsewhere on the page.

- [ ] **Step 3: Remove unused local-detail styles**

Delete styles that exist only for the removed `.local-detail` cards while retaining the responsive facts-grid styling.

- [ ] **Step 4: Run the validator**

Run: `npm run build; npm run validate:statutory-content`

Expected: all legal and local-content assertions PASS.

### Task 4: Sponsorship Aliases And Footer Discovery

**Files:**
- Modify: `build.mjs`
- Test: `scripts/validate-statutory-local-content.mjs`

**Interfaces:**
- Consumes: existing `redirectsFile()` and global footer
- Produces: three 301 aliases and one footer link to `/sponsorships/`

- [ ] **Step 1: Add aliases**

Add `/advertise`, `/sponsor`, and `/sponsorship`, with and without trailing slashes, as 301 redirects to `/sponsorships/`.

- [ ] **Step 2: Add footer link**

Add `Sponsorships` to the existing footer utility links only.

- [ ] **Step 3: Verify route behavior**

Run: `npm run build; npm run validate:statutory-content`

Expected: canonical page exists, aliases are present in `dist/_redirects`, footer contains the link, and the primary navigation remains unchanged.

### Task 5: Full Verification And Publish

**Files:**
- Modify: `lastmod-manifest.json` through the normal build

**Interfaces:**
- Consumes: complete branch
- Produces: verified commit on `seo/statutory-specifics-and-local-content`

- [ ] **Step 1: Run full checks**

Run:

```powershell
npm run build
npm run validate:statutory-content
node --check build.mjs
git diff --check origin/main...HEAD
```

Expected: all commands exit 0.

- [ ] **Step 2: Inspect scope**

Confirm only the generator, styles, manifest, validator, package script, and design/plan documentation changed.

- [ ] **Step 3: Commit and push**

Commit the corrections and push them to `origin/seo/statutory-specifics-and-local-content` without merging into `main`.

