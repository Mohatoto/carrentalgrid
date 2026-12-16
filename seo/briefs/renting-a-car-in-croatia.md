# Brief: Renting a car in Croatia

- URL: https://carrentalgrid.com/guides/renting-a-car-in-croatia/
- Date: 2026-12-16 (datePublished and dateModified)
- Task: ORDER-20261216-carrentalgrid.com (branch only; not deployed)
- Primary query: renting a car in Croatia. Secondary: Croatia motorway toll Zagreb Split, Crolibertas rental car, take rental car to Montenegro / Bosnia from Croatia, rental car on ferry Croatia, Split to Dubrovnik Neum border rental car, Croatia winter tyres rental. Search volume: not_measured (no keyword tool this run).
- Intent: informational, close to booking. Audience: visitors (UK, US, EU) collecting at Zagreb, Split or Dubrovnik, often island hopping or adding a day trip to Kotor or Mostar.
- Angle: paperwork is easy for most licences; the real money and hassle points are the credit-card deposit (debit cards refused for deposits), ferry and cross-border permissions with per-rental fees, the Neum corridor vs the Pelješac Bridge, motorway tolls (closed system today, plate-camera free flow from 1 March 2027) and mandatory winter equipment 15 Nov to 15 Apr. Worked example prices the extras of a Zagreb to Dubrovnik trip (EUR 26.40 + 40 + 60 = EUR 126.40, plus EUR 1,100 deposit at National DBV).

## Cannibalization check
- `/car-rental/croatia/`, `/car-rental/croatia/split/`, `/car-rental/croatia/dubrovnik/`, `/airport-car-rental/spu/`, `/airport-car-rental/dbv/`: booking pages with generic checks. Different intent; each now links to the guide.
- `/guides/cross-border-car-rental/`, `/guides/rental-car-tolls/`, `/guides/one-way-car-rental-guide/`, `/rental-options/winter-tires/`: generic; linked, not repeated.
- `/guides/renting-a-car-abroad/`: country list now includes Croatia (reverse link).
- No other Croatia guide (checked site/guides/, sitemaps, llms.txt, seo/articles-plan.md, D1 publishing rows on 2026-12-16 before the owner rule barred Cloudflare tools).

## Observed results (2026-12-16, via WebSearch)
Results are dominated by rental brokers, rental-company magazine pages (Sixt) and travel blogs. Gaps filled: published desk figures (deposits and excess by car group) from one named company; exact HAC toll amounts with category rules; the Crolibertas 2027 switch and what it means for a rental; the Pelješac Bridge vs Neum choice framed as a cross-border question; ferry permission as a contract issue; EES at the Bosnia/Montenegro border.

## Sources (listed on the page and in Article.citation)
Network note: on 2026-12-16 the session proxy blocked direct fetches (curl and WebFetch) of hac.hr, crolibertas.hr, informator.hr, nationalcar.com, sixt.com, hak.hr, gov.uk and travel-europe.europa.eu. Sources 2 to 10 were read in full earlier on 2026-12-16 through Cloudflare Browser Rendering, before the owner rule that bars that tool arrived; after the rule, their key figures were re-checked only through WebSearch result extracts (noted per item). Reviewer: spot-check against the live pages.
1. European Commission, Your Europe, road rules and safety in Croatia — https://europa.eu/youreurope/citizens/travel/driving-abroad/road-rules-and-safety/croatia/index_en.htm (opened with WebFetch; page says last checked 18/09/2024): speed 50/90/130, alcohol 0.5 / 0.0 professional and novice, hands-free, winter equipment 15 Nov to 15 Apr on major roads, studded tyres banned, DRL in winter time, kit.
2. UK FCDO, Croatia safety and security — https://www.gov.uk/foreign-travel-advice/croatia/safety-and-security (WebSearch extract confirms headlights 1 Nov to 31 Mar, winter tyres 15 Nov to 15 Apr, 0.05% limit, zero under 24; UK photocard licence up to one year from the earlier full read only).
3. HAC, toll collection — https://www.hac.hr/en/toll (closed system, payment methods, categories; earlier full read).
4. HAC, A1 toll rates, Zagreb entry — https://www.hac.hr/en/toll/toll-rates/a1 (WebSearch extract confirms Split EUR 26.40 category I; other rows Rijeka (Grobnik) 10.10, Zadar istok 18.20, Šibenik 22.10, Čarapine 33.80, Split cat II 41.40 and IA 15.80 from the earlier full read).
5. Crolibertas, about the system — https://crolibertas.hr/en/about-the-system/ (HAC, Bina Istra, AZM; 1,338 km; ENC or ALPR; OBU mandatory for heavy vehicles; earlier full read; WebSearch extracts confirm ENC/ALPR gantries and 1 March 2027).
6. Informator (HINA), "Novi sustav naplate cestarine u punoj funkciji od 1. ožujka 2027." — https://informator.hr/vijesti/novi-sustav-naplate-cestarine-u-punoj-funkciji-od-1-ozujka-2027 (HAC press conference 18 Dec 2025; prices should not change; earlier full read; WebSearch confirms date via dnevnik.hr and index.hr).
7. National Car Rental, Dubrovnik Airport (serviced by Enterprise) — https://www.nationalcar.com/en/car-rental-locations/hr/dubrovnik-airport-jhng.html (WebSearch extract confirms EUR 40 intra-EU / EUR 60 non-EU cross-border fees, both if both, EUR 40 ferry fee on agreement before boarding, breach/penalty; deposits, excess, ages, additional driver, after-hours, delivery, one-way and debit-card rules from the earlier full read).
8. Sixt, car rental in Croatia — https://www.sixt.com/car-rental/croatia/ (WebSearch extract confirms credit cards only, young driver surcharge under 22, age 18 / some 25, IDP for non-Roman licences; one-way and cross-border on request from the earlier full read).
9. HAK, Croatian Auto Club — https://www.hak.hr/en/ (WebSearch extracts confirm 1987, +385 1 4693 700, 072 777 777, +385 1 464 0800).
10. EU, Entry/Exit System — https://travel-europe.europa.eu/ees/what-ees_en (earlier full read).
11. Wikipedia, Pelješac Bridge — https://en.wikipedia.org/wiki/Pelje%C5%A1ac_Bridge (opened with WebFetch: opened 26 July 2022; bypasses Neum; two border checks within 9 km; Schengen 2023; Ston bypass 19 April 2023).

Not used (could not verify): Sixt foreign-use daily fee seen only in a search snippet; any rental-company policy on Crolibertas billing (none published); Pelješac/Neum fees per company other than National; ferry ticket prices.

## Images (served through the Worker allow-list; keys added in worker/worker.js; credited on the page and /photo-credits/)
- `croatiamotorway` = Pexels 3765353 "Roads on Mountain During Daylight", Jeswin Thomas, Pexels licence (page location: Croatia), 5464x3070 — hero/og (og 1920x1079).
- `peljesac` = Commons "Pelješac bridge aerial.jpg", Kallerna (own work, 11 April 2025), CC BY-SA 4.0, 3654x2588 — Split to Dubrovnik section.
- `supetarferry` = Pexels 27518994 "A ferry boat is docked at a pier", Vladimir Srajber, Pexels licence (location Supetar, Brač), 7952x5304 — ferry section.
None was already on the site (grep of site/ and worker/). All three were downloaded and viewed. Wikimedia thumbnails were rate-limited (429) from this session: warm `/img/peljesac-*` slowly after deploy.

## Acceptance
Title 56 chars, description 158, one H1, Article + BreadcrumbList + FAQPage JSON-LD parse, FAQ visible (7), all internal links resolve, 14 TOC anchors resolve, about = Country Croatia; local render at 390 and 1366 (see report).

Revision 1 (2026-12-16, after independent review 90/100, no veto): unverified claims cut. Deposit table now Mini/Economy EUR 900 and Compact EUR 1,100 only (excess column and larger groups removed); National Luxury Elite age rule, after-hours, delivery and desk-hours extras removed; Sixt cash claim removed; Crolibertas 1,338 km, "prices should not change" and "testing under way" removed, "When" now cites the toll law date and HAC's promise to confirm the start date; deck and hub cards say tolls are "due to move" to plate cameras from 1 March 2027; speed limit now "130 km/h on motorways" (expressways are 110, not sourced, so dropped); HAK wording reduced to traffic and road-condition reports; worked example wording scoped to the Zagreb–Split toll and two permissions; Schengen "expected to take longer" sentence removed (Wikipedia citation-needed); Pelješac caption "seen from a plane", Neretva delta removed from caption and alt; reverse links say "planned 2027 switch"; source labels 5 to 8 trimmed to match. EES under-12/VIS note not added (travel-europe.europa.eu not reachable with WebFetch).
