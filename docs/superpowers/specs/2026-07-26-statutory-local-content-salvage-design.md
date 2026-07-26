# Statutory And Local Content Salvage Design

## Goal

Preserve the useful query-shaped FAQs, FAQ deduplication, responsive statutory tables, and sourced local facts from commit `62ab605` without publishing generalized legal errors or repetitive invented local narrative.

## Scope

The change applies to the existing generated DUI and personal-injury city pages. It does not add cities, consolidate city URLs into county URLs, alter sponsorship inventory, or create spun city prose.

## Legal Content

State-level DUI answers and tables must keep separate procedures separate:

- North Carolina civil-revocation copy must distinguish an in-person revocation order from a mailed order. It must not say every late surrender automatically creates a 45-day period.
- North Carolina prior-conviction copy must include the additional timing paths in G.S. 20-179(c)(1), including a qualifying conviction after the current offense but before or contemporaneously with sentencing.
- Missouri copy must distinguish the section 302.505 over-limit administrative process, including the 15-day section 302.530 hearing request, from the refusal process and its circuit-court petition.
- Illinois copy must distinguish an ordinary first-refusal summary suspension from a statutory summary revocation. It must state the 90-day judicial-hearing request period and the day-46 effective date without presenting day 46 as the filing deadline.

All legal answers must continue to link to primary government sources. Tables must describe statutory exposure rather than promise an actual sentence.

## Local Content

`cityGroundTruthSection()` will render only values already present in the city and region records:

- local agency name, address, and phone;
- court reference, address, phone, and published hours;
- license-agency reference when applicable;
- local corridors;
- shared county or state agencies;
- nearby guides;
- official source links.

The generated section will not claim how long a records request takes, how court and agency systems exchange data, where a particular case will be venued, or what people in a city “routinely” experience. Multi-county cities will not receive a definitive “County of record” label from the cluster default.

Existing researched `dui_local_data` sections remain the place for city-specific enforcement, crash, campaign, and jurisdiction narrative because those entries carry their own source URLs.

## FAQs And Structured Data

Keep `faqSignature()` and `dedupeFaqs()`. Keep the plain-language state FAQ sets after correcting their answers. Generated FAQ schema must use the same deduplicated visible questions, with valid JSON-LD on every page.

## Sponsorship Discovery

Keep `/sponsorships/` as the canonical sponsorship route and keep its `noindex` setting. Add permanent redirects from `/advertise/`, `/sponsor/`, and `/sponsorship/`. Add a single discreet `Sponsorships` link in the global footer; do not add sponsorship language to the homepage body or primary navigation.

## Verification

A generated-output validation script will assert:

- corrected NC, MO, and IL distinctions appear on representative pages;
- the known incorrect phrases do not appear anywhere in generated HTML;
- multi-county pages do not claim a definitive cluster-derived county of record;
- canonical sponsorship pages and aliases are discoverable as designed;
- all JSON-LD blocks parse;
- the full static build completes;
- generated output contains no template placeholders.

