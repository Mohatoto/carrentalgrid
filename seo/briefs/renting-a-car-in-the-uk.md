# Brief: Renting a car in the UK as a foreigner

- URL: https://carrentalgrid.com/guides/renting-a-car-in-the-uk/
- Date: 2026-12-09 (datePublished and dateModified)
- Primary query: renting a car in the UK as a foreigner. Secondary: UK car hire requirements for visitors, can I drive in the UK with a US licence, London congestion charge rental car, ULEZ hire car, Dart Charge hire car, UK speed limits for visitors. Search volume: not_measured (no keyword tool this run).
- Intent: informational, close to booking. Audience: non-UK visitors (US, EU, Asia) collecting at Heathrow/Gatwick/Edinburgh/Manchester or in London.
- Angle: paperwork is easy (GOV.UK 12-month rule); the money is in the road charges the driver must pay (congestion charge £18 since 2 Jan 2026, ULEZ £12.50, Dart Charge £3.50) and the penalty + admin fee path when they are missed, plus driving on the left (Highway Code rules 174/185/186). Worked example: 3 weekdays in the zone = £54 vs £180 PCN.

## Cannibalization check
- `/car-rental/united-kingdom/` (+ London, Edinburgh, Manchester) and `/airport-car-rental/lhr/`: booking hubs with generic checks. Different intent; each now links to the guide.
- `/guides/rental-car-tolls/`: generic toll billing; the UK guide links to it for billing and fees, without repeating it.
- `/guides/renting-a-car-abroad/`: generic; now links to the UK guide (reverse link).
- No other UK guide (checked `site/guides/`, sitemap, llms.txt, seo/articles-plan.md).

## Observed results read (2026-12-09)
Query "renting a car in the UK as a foreigner requirements": Budget UK and Avis UK FAQ pages, Enterprise licence FAQs, comparethemarket, RentalCover blog, studyinternational. RentalCover (no date) covers driving on the left, age, documents and insurance but no ULEZ, congestion charge, Dart Charge, GOV.UK 12-month rule, Scottish drink-drive limit or speed limits. Gaps filled: side-by-side Avis/Enterprise requirements, the official visitor licence rule, every London/Dartford charge with amount, hours and penalty, who pays in a rental, speed and drink-drive tables, worked example.

## Sources (all opened 2026-12-09 via WebFetch; listed on the page and in Article.citation)
1. GOV.UK non-GB licence, visitor, any other country — 12 months from last entry, small vehicles on full valid licence; no IDP mentioned.
2. GOV.UK non-GB licence, visitor, EU/EEA — up to 12 months from entry.
3. Avis UK rental requirements FAQ — 23; under-25 daily fee; no max age (steps over 75); licence held 1 year; physical not electronic; IDP if not Roman characters; IDP alone not enough; credit card; 2 cards (one credit) for high-value; photo ID e.g. passport for international; proof of address < 3 months; DVLA code for UK licence holders.
4. Enterprise UK what is needed — "25+"; major debit or credit card; visitors: proof of return travel and accommodation information.
5. Enterprise UK licence requirements — digital licences not accepted; IDP if language/characters differ; certified translation if outside IDP agreement.
6. Highway Code rules 159-203 — rules 174, 185, 186.
7. TfL congestion charge — hours 07:00-18:00 Mon-Fri, 12:00-18:00 Sat-Sun and bank holidays; no charge Christmas Day to New Year's Day bank holiday. NOTE: the fetched copy still showed £15, so the £18 figure is taken from sources 8 and 9 only.
8. London.gov.uk MD3442 — £18 if paid on the day of travel or before, effective 2 January 2026.
9. RAC news — £15 to £18 from 2 January 2026; £180 penalty, £90 within 14 days; EVs lose 100% exemption.
10. TfL ULEZ — £12.50/day; 24/7 except Christmas Day; all London boroughs, not M25.
11. Sixt UK congestion charge FAQ — driver responsible; Sixt settles PCN + admin fee (amount not stated); most modern Sixt vehicles ULEZ-compliant; Dart Charge driver's responsibility; paying direct cheaper.
12. GOV.UK Dart Charge charges — cars £3.50 one-off/PAYG, £2.80 pre-pay; 6am-10pm every day incl. weekends and bank holidays.
13. GOV.UK pay Dart Charge — by midnight the day after.
14. National Highways Dart Charge help — phone 0300 300 0120.
15. GOV.UK clean air zones — Bath, Birmingham, Bradford, Bristol, Portsmouth, Sheffield, Tyneside; checker cannot check non-UK vehicles.
16. GOV.UK speed limits — 30/60/70/70 mph cars; 20 mph built-up Wales; towing 50/60/60.
17. GOV.UK drink-drive limit — breath 35 vs 22 (Scotland), blood 80 vs 50.

Not used (not confirmed by an opened page): PCN amounts for ULEZ and Dart Charge, rental-company admin fee amounts, M6 Toll prices, Northern Ireland licence rules, whether the Dartford Crossing has barriers.

## Images (Pexels licence, served through the Worker allow-list; keys added in worker/worker.js)
- `glencoe` = Pexels 20309515, "Road to Glen Coe in Scotland", Stan Versluis, 4000x3000, Glencoe — hero/og (og 1920x1440).
- `westminster` = Pexels 18729250, "View of the Big Ben from the Westminster Bridge in London, England, UK", AXP Photography, 4000x6000 — in-body figure (congestion charge section).
- `bedfordroundabout` = Pexels 19194052, "Roundabout in Town in Black and White", Altaf Shah, 5472x3648, Bedford — in-body figure (roundabouts).
Pexels and Wikimedia were unreachable from the work container, so the photos were chosen from their Pexels page titles, descriptions and locations; they were not viewed. Reviewer: confirm the three images render after deploy.

## Acceptance
Title 60 chars, description 152, one H1, Article + BreadcrumbList + FAQPage JSON-LD parse, FAQ visible, all internal links resolve, no horizontal scroll at 390 and 1366 (local render).
