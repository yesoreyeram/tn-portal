# Tamil Nadu Services · தமிழ்நாடு சேவைகள்

An independent, bilingual public-service portal prototype for Tamil Nadu. Find a task first, choose the appropriate local body when needed, then continue to the service provider. This is a design proposal, unaffiliated with the Government of Tamil Nadu.

## Delivery plan

| Phase | Outcome | Exit check |
| --- | --- | --- |
| M1 · Working prototype | Search, local routing, district and municipal directory, Tamil navigation, saved tasks and life events | A resident can find the right property tax site, a birth certificate route and an employment service on mobile or desktop. |
| M2 · Service quality | Source review, Tamil content parity, accessibility and usability testing | Editors can correct a broken link and residents can complete the benchmark tasks in both languages. |
| M3 · Integration pilot | Test one consenting agency’s sandbox integration | Explicit consent, failure handling and an independent security review precede any live data. |

## Principles

- A task should make sense without knowing a department name.
- Show which authority receives the user before handing off.
- Keep identity, payment and personal records outside the prototype.
- Use an explicit local-body choice. A district alone cannot determine which authority issued a bill.
- Treat the catalogue as a snapshot. Confirm fees, eligibility and procedures on the destination site.

Planning and implementation progress are tracked in [issues](https://github.com/yesoreyeram/tn-portal/issues) and [pull requests](https://github.com/yesoreyeram/tn-portal/pulls).

## Two entry points

Serve the repository with `python3 -m http.server 8080 --directory dist`. Open [the directory](http://localhost:8080/) or [the design proposal](http://localhost:8080/next-gen/). Both use the same catalogue, CSS and navigation. Each has separate browser storage.

- **Current websites** lists 361 entries and 353 distinct destinations. Search by service, Tamil keyword, district or local name. The footer exports CSV. Verify local taxes using the issuer on the bill.
- **Next-gen prototype** supports in-page, synthetic service journeys with a review step, local history and downloadable sample confirmations. Try electricity, Patta, a bus booking, ration cards or a grievance. 73 entries use a transaction or record template. The remaining 288 demonstrate assistance requests. No identity, payments, agency APIs or live status lookups are connected.
- **Local data** stores language, favourites, checklist progress and sample activity in this browser. Clear site data to erase preferences. No account is needed. Some names and form controls are English only.

## Design decisions

| Reference | Adaptation |
| --- | --- |
| [GOV.UK service patterns](https://design-system.service.gov.uk/patterns/) | Consistent start, review and confirmation pages |
| [Canada.ca most requested](https://design.canada.ca/common-design-patterns/most-requested.html) | Give frequent tasks the first eight slots. These choices are editorial until usage research. |
| [LifeSG](https://www.life.gov.sg/about-us) and [Service NSW](https://www.service.nsw.gov.au/guide/guide-to-moving-house-and-changing-your-details-with-nsw-government-agencies) | Organise several agencies around one life event |
| [USWDS language selection](https://designsystem.digital.gov/patterns/select-a-language/) | Keep the language selector visible and preserve the current task |

## Catalogue maintenance

The starting sources are the [state portal](https://www.tn.gov.in/), [national directory](https://igod.gov.in/sg/tn/categories), [collector contacts](https://www.tn.gov.in/district_collector.php) and [municipal locator](https://www.tnurbantree.tn.gov.in/list-of-municipality-websites-ulb-locator/). This is a partial December 2026 snapshot. No exhaustive endpoint or availability validation has been performed. Eight towns use the shared locator.

Run `node --test test.js` with Node 22 or newer. Tests cover directory structure, multilingual search, shared script execution, route separation and local interactions. IDs are positional. Append new records after existing entries and migrate IDs before reordering. Keep both HTML entry points identical.

## Backlog

- M1 — #1, #2, #3, #4 and #8 cover the two prototypes and checks.
- M2 — #5 and #6 cover link verification, stable identifiers, language parity and resident testing.
- M3 — #7 covers a future integration pilot with agency approval.

