# CarRentalGrid articles plan

Site: https://carrentalgrid.com (English, worldwide car-rental comparison, DiscoverCars affiliate).
Articles are static pages under `site/guides/<slug>/index.html` (copy an existing guide's exact HTML), then update `site/blog/index.html`, `site/guides/index.html`, `site/sitemaps/guides.xml`, `site/llms.txt` and `site/feed.xml`.
Hero/og images must use an existing key of the `ALLOW` map in `worker/worker.js` (or a new key added in a separate, reviewed Worker change).
Exception (2026-12-22): a guide's `og:image` and Article `image` may instead be static crops of its own hero photo in `site/share/<slug>-16x9.jpg`, `-4x3.jpg`, `-1x1.jpg` (16:9 first, at least 1200 px wide, never upscaled; see the Norway guide). The visible hero still uses an `ALLOW` key. Do not do this on car-type pages, on pages whose hero key is in `PHOTO_SWAPS` or `PHOTO_RENAMES`, or on pages with a card showing their own hero: the edge rewriter reads the hero key from `og:image` there.

## Coverage on 2026-12-02 (do not duplicate)

Country guides: France, Greece, Italy (+ ZTL), Morocco, Portugal, Spain, USA (new).
Topic guides: IDP, tolls, deposits, insurance, excess insurance, debit card / no credit card, under 25, over 70, one-way, cross-border, road trips, month-long, business, EV, children, first time, abroad, airport, pick-up/return/inspection checklists, cancellation, fuel, mileage, scams, hidden fees, disputes, damage, accident, breakdown, speeding tickets, late return, extend, cheap rentals, best time to book.

## Plan

- [x] **Renting a car in the USA as a foreign visitor** (`/guides/renting-a-car-in-the-usa/`, published in PR on 2026-12-02).
  Evidence: the US is a covered destination (21 city guides, 20 airports on `/car-rental/united-states/`) but had no visitor guide; the observed results for "renting a car in the USA as a foreigner" show a mixed SERP of an official page (USA.gov visitors-driving), rental-company help pages (Enterprise, Sixt, Alamo) and OTA guides (Booking.com), i.e. a high-intent informational query close to booking. Search volume: not_measured (no keyword tool this run).
- [x] **Renting a car in Iceland** (`/guides/renting-a-car-in-iceland/`, published 2026-12-06; brief in `seo/briefs/renting-a-car-in-iceland.md`). Images are Pexels photos served through new `pexels:` keys in the Worker allow-list.
- [x] **Renting a car in Croatia** (2026-12-16, ORDER-20261216, branch pending review) — card and deposit rules, HAC closed tolls and the Crolibertas free-flow switch (1 March 2027), Pelješac Bridge vs Neum, cross-border and ferry fees, winter equipment. Keys croatiamotorway, supetarferry, peljesac.
- [x] **Renting a car in the UK as a foreigner** (`/guides/renting-a-car-in-the-uk/`, branch `article/renting-a-car-in-the-uk`, 2026-12-09; brief in `seo/briefs/renting-a-car-in-the-uk.md`). Images: new Pexels keys `glencoe`, `westminster`, `bedfordroundabout` in the Worker allow-list.
- [x] **Renting a car in Ireland** (2026-12-11, ORDER-20261211, branch pending review) — insurance rules, credit-card CDW acceptance, left-hand driving, M50 barrier-free toll. Check overlap with the insurance guide before writing.
- [x] **Renting a car in Germany** (2026-12-18, ORDER-20261218, branch pending review) — licence/IDP rules (ADAC), National Frankfurt Airport age, card, deposit and cross-border terms, 130 km/h advisory speed and liability, Rettungsgasse, Umweltplakette (E plates exempt from 1 Oct 2026), situational winter tyres and rental duty, no car toll but Austrian digital vignette 2027. Keys germanyautobahn, germanysnowroad, alpineroad (Pexels).
- [x] **Renting a car in Norway** (2026-12-22, ORDER-20261222, branch pending review): National desk terms, AutoPASS billing, ferries, winter tyres, seasonal mountain roads, Sweden. Keys norwayfjordroad, norwayferry, norwaysnowroad, trollstigen (Pexels).
- [x] **Renting a car in Switzerland** (2026-12-23, ORDER-20261223, branch pending review): National's Swiss and French desks at Geneva Airport side by side, worked cost comparison, vignette, EU residents, winter tyres, passes and car trains. Self-hosted photo keys swissvalleyroad, swissmotorway, swisssnowroad, julierpass (`gh:` source, files in `media/`).
- [x] **Renting a car in Austria** (2026-12-24, ORDER-20261224, branch pending review): Salzburg to Innsbruck through Germany or inside Austria (border fee, km, time, fuel), 2027 section tolls by route, digital vignette on a rental plate, Tyrol detour bans 2026/27, StVO rules on speeding in a car you do not own. Self-hosted photo keys austriamotorway, austriasnowroad, heiligenblutroad, tyrolroad (`gh:` source, files in `media/`).

Skipped as duplicates: "Do I need an IDP in Japan" (covered inside the IDP guide), "US toll passes" (covered by `/guides/rental-car-tolls/`).
