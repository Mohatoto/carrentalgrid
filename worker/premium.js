// CarRentalGrid premium layer (2026-12-10, v2 2026-12-18).
// The static pages in site/ are the original Astro build. This module refines them at the edge so the whole
// site changes in one deploy: a design-token + component stylesheet served at /_astro/premium.<v>.css, a tiny
// loader script (image fade-in, header state), and photo swaps from generic desk stock to real scenes.
// Remove the premiumize() call in worker.js to switch it all off.

import PREMIUM_CSS_TEXT from './premium.css';
import { MESH_PHOTOS, PLACE_PHOTOS, CARD_PHOTOS, READ_MIN } from './premium-data.js';
import PREMIUM_V6_CSS from './premium-v6.css';
import PREMIUM_V10_CSS from './premium-v10.css';
import PREMIUM_V12_CSS from './premium-v12.css';
import PREMIUM_V13_CSS from './premium-v13.css';
import PREMIUM_V14_CSS from './premium-v14.css';
import PREMIUM_V17_CSS from './premium-v17.css';
import { markHas } from './has-marks.js';
import { FONT_FILES } from './premium-fonts.js';

export const PREMIUM_VERSION = 'p10';
export const PREMIUM_CSS_PATH = '/_astro/premium.' + PREMIUM_VERSION + '.css';

// Generic stock photos replaced by real scenes from Pexels (free licence, no attribution required).
// Keys keep their names so every page, og:image and sitemap reference stays valid.
export const PHOTO_SWAPS = {
  carkeys: { src: 'pexels:97079', alt: 'A hand holding out a set of car keys' },
  leatherwallet: { src: 'pexels:4930676', alt: 'A driver unlocking a silver car with its key' },
  signing: { src: 'pexels:7841499', alt: 'Two people going through a printed agreement, one signing with a pen' },
  contract: { src: 'pexels:8815849', alt: 'A person signing a printed agreement on a folder' },
  neatdesk: { src: 'pexels:8815849', alt: 'A person signing a printed agreement on a folder' },
  desknotes: { src: 'pexels:11009960', alt: 'A bank card held against a card payment terminal' },
  euros: { src: 'pexels:9304427', alt: 'A card held to a payment terminal at a counter' },
  phonehand: { src: 'pexels:5239818', alt: 'A customer handing over a card at a payment terminal on a counter' },
  phonephoto: { src: 'pexels:8834116', alt: 'A card payment terminal on a service counter' },
  laptophands: { src: 'pexels:29566908', alt: 'A long row of white cars parked in a city car park' },
  travelkit: { src: 'pexels:29566909', alt: 'Rows of parked cars in an open-air car park' },
  calendar: { src: 'pexels:5966307', alt: 'A couple checking a paper map beside their car' },
  planner: { src: 'pexels:5966311', alt: 'A couple reading a map next to their car on a country road' },
  tripplan: { src: 'pexels:15767315', alt: 'An empty coastal road beside the sea under a clear sky' },
  citystreet: { src: 'pexels:36377043', alt: 'A driver loading a suitcase into the boot of a saloon car outside a building' },
  deskbooks: { src: 'pexels:4173219', alt: 'A business traveller with a suitcase walking through an airport corridor' },
  wheelhand: { src: 'pexels:2061417', alt: 'Hands on the steering wheel of a car' },
  mercedeswheel: { src: 'pexels:1392621', alt: "A driver's hand on the steering wheel during a daytime drive" },
  mercedescabin: { src: 'pexels:8631554', alt: 'An older couple driving a convertible on a sunny day' },
  dashhighway: { src: 'pexels:31881091', alt: 'Cars on a winding coastal road below a white cliff' },
};

// Photos replaced under a NEW key (so no stale cached copy of the old photo can ever be served): every
// /img/<old>-<w>.jpg reference in a page (img, preload, og:image, JSON-LD) is rewritten to the new key.
export const PHOTO_RENAMES = {
  carconvertible: { key: 'convmazda', src: '8/8e/Red_Mazda_convertible_driving_on_empty_highway_%28Unsplash%29.jpg', alt: 'A red convertible on an empty highway in the evening sun' },
  carluxury: { key: 'luxsilhouette', src: 'f/ff/Mercedes_minimal_silhouette_%28Unsplash%29.jpg', alt: 'A black Mercedes-Benz saloon in silhouette' },
  carsuv: { key: 'suvgclass', src: '0/0e/London%2C_United_Kingdom_%28Unsplash_6Na9UAy51wY%29.jpg', alt: 'A black Mercedes-Benz G-Class SUV parked on a London street' },
  evplug: { key: 'teslagrass', src: '3/38/Nashua%2C_United_States_%28Unsplash%29.jpg', alt: 'A white Tesla electric car parked beside a lawn' },
  marrakech: { key: 'koutoubiaroof', src: 'pexels:36871970', alt: 'The Koutoubia minaret above the rooftops of Marrakech in the evening light' },
  // v7: destination and hero photos move from amateur Wikimedia shots to professional photography (Pexels licence).
  // v11: original photography made for CarRentalGrid (media/ in this repo, served via the gh: source).
  hero: { key: 'cghero', src: 'gh:cghero', alt: 'A dark hatchback on a cliff road high above the Mediterranean, seen from the air' },
  malaga: { key: 'cgmalaga', src: 'gh:cgmalaga', alt: 'A white city car on the palm-lined seafront in Málaga, with the old fortress on the hill behind' },
  mallorca: { key: 'formentor', src: 'pexels:35993134', alt: 'The road to the Cap de Formentor lighthouse on the cliffs of northern Mallorca' },
  headlightrain: { key: 'headlightdark', src: 'pexels:19292944', alt: 'The LED headlight of a dark car glowing at night' },
  faroarch: { key: 'algarvecove', src: 'pexels:20405922', alt: 'Golden cliffs and turquoise water on the Algarve coast' },
  faro: { key: 'algarvecove', src: 'pexels:20405922', alt: 'Golden cliffs and turquoise water on the Algarve coast' },
  rome: { key: 'romecolosseum', src: 'pexels:20399706', alt: 'A cobbled street in Rome leading to the Colosseum' },
  tenerife: { key: 'teide', src: 'pexels:17528246', alt: 'Mount Teide above the lava fields of Teide National Park, Tenerife' },
  alicante: { key: 'alicantebay', src: 'pexels:2871008', alt: 'The beach and seafront of Alicante with the mountains behind at dusk' },
  miami: { key: 'miaminight', src: 'pexels:19704820', alt: 'The Miami skyline lit up at night, reflected in Biscayne Bay' },
  miamibay: { key: 'miaminight', src: 'pexels:19704820', alt: 'The Miami skyline lit up at night, reflected in Biscayne Bay' },
  // v6: amateur car-park snapshots replaced by professional photography (Pexels licence).
  careconomy: { key: 'fiatrome', src: 'pexels:39795008', alt: 'A small orange Fiat 500 on a cobbled street in Rome' },
  cargolf: { key: 'golftree', src: 'pexels:10572928', alt: 'A white Volkswagen Golf parked beside a tree on a quiet road' },
  carcompact: { key: 'golftree', src: 'pexels:10572928', alt: 'A white Volkswagen Golf parked beside a tree on a quiet road' },
  carseven: { key: 'volvoseven', src: 'pexels:14776590', alt: 'A white Volvo XC90 seven-seat SUV parked at golden hour' },
  gearauto: { key: 'cupracabin', src: 'pexels:29902028', alt: 'The dark cabin of a modern automatic car with a leather steering wheel' },
  golfcockpit: { key: 'amgcabin', src: 'pexels:5288724', alt: 'A leather-trimmed car cabin with the steering wheel and centre console' },
  creditcard: { key: 'cardterminal', src: 'pexels:5239818', alt: 'A customer paying by card at a payment terminal on a counter' },
  carestate: { key: 'eclassestate', src: 'pexels:18837770', alt: 'A white Mercedes-Benz E-Class estate car, seen from the front' },
  carsedan: { key: 'mercsedan', src: 'pexels:3778776', alt: 'A white Mercedes-Benz saloon parked on a driveway' },
  carvan: { key: 'mercvan', src: 'pexels:17455633', alt: 'A black Mercedes-Benz passenger van on a city street with its side door open' },
  taxi: { key: 'nyctaxi', src: 'pexels:5834954', alt: 'A yellow taxi on a city street at night' },
  towtruck: { key: 'flatbedtow', src: 'pexels:17429097', alt: 'A recovery driver loading a pickup onto a flatbed tow truck' },
  wallet: { key: 'walletcards', src: 'pexels:7085769', alt: 'Hands taking a bank card out of a leather wallet' },
  // v10: the most over-used stock landscapes (Bixby Bridge, Monument Valley) replaced by less familiar real roads.
  bixby: { key: 'dadesgorge', src: '9/98/The_zigzagging_road_of_the_Dades_Gorge_in_southern_Morocco.jpg', alt: 'The zigzag road climbing out of the Dades Gorge in southern Morocco' },
  monumentroad: { key: 'glencoemoor', src: 'pexels:20309515', alt: 'A straight road across the moorland of Glencoe in the Scottish Highlands' },
  sunriseroad: { key: 'atlanticroad', src: 'c/cb/Atlanterhavsvegen_Atlantic_Road_Utheim_M%C3%B8re_og_Rosmdal_NORWAY_2022-07-28_Drone_photo_by_Martin_Schmitt_Flickr_Some_rights_reserved_53357738739_79353e3dae_o.jpg', alt: 'The Atlantic Road crossing small islands on the coast of Norway' },
  rentalreturn: { key: 'glasshall', src: '1/1d/Airport_hall_interior_%28Unsplash%29.jpg', alt: 'The glass-roofed departures hall of an airport terminal' },
};
// Renames that apply everywhere except on pages about the photo's own place (the Málaga terminal photo stays
// on the Málaga airport and city pages; every other page gets a better, generic airport photo).
const PLACE_RENAMES = {
  agpairport: { key: 'gatedusk', src: '8/8f/Airport_in_the_evening_%28Unsplash%29.jpg', alt: 'An airliner at a terminal gate under an evening sky', keepOn: /^\/(airport-car-rental\/agp|car-rental\/spain\/malaga)\// },
};
// Place cards whose airport or letter code stands for a photo of another place (Marbella had the Granada photo of
// AGP, Cannes the Nice airport, Heraklion the harbour of Chania). A photo of the place if there is one, else a plain road photo.
const CARD_PLACE_PHOTOS = {
  '/car-rental/spain/costa-del-sol/': 'malaga',
  '/car-rental/spain/marbella/': 'dashhighway',
  '/car-rental/france/cannes/': 'eveningdrive',
  '/car-rental/italy/catania/': 'mercedeswheel',
  '/car-rental/greece/heraklion/': 'dashhighway',
  '/airport-car-rental/her/': 'dashhighway',
  '/car-rental/indonesia/denpasar/': 'eveningdrive',
  '/car-rental/mexico/tulum/': 'mercedeswheel',
  '/car-rental/costa-rica/san-jose/': 'eveningdrive',
  '/car-rental/aruba/oranjestad/': 'eveningdrive',
};
const CREDITS_PATH = '/photo-credits/';
const ALL_RENAMES = { ...PHOTO_RENAMES, ...PLACE_RENAMES };
const renamesFor = (path) => {
  // The credits page names the author of each stored photo, so its pictures are never renamed.
  if (path === CREDITS_PATH) return {};
  const R = { ...PHOTO_RENAMES };
  for (const [k, v] of Object.entries(PLACE_RENAMES)) if (!(path && v.keepOn.test(path))) R[k] = v;
  return R;
};
// Cards that had no photo of their own.
const CARD_EXTRA = { '/car-types/': 'carconvertible' };
// Pixel size of the 500px file of a card photo: the Wikimedia 500px rendering of the original, whose size the
// pages record (4848x3232, 5205x3578, 4435x3269); wheelhand is the size of the file the Worker serves. All four were
// measured on the live files on 2026-12-22. With it the injected thumbnail states its width and height;
// the 4:3 box and object-fit in the stylesheet still size the picture. A key not listed here gets no size.
const CARD_SIZES = { tollplaza: [500, 333], stelvio: [500, 344], snowcar: [500, 369], wheelhand: [500, 333], swissvalleyroad: [500, 333], austriamotorway: [500, 333], windshieldcrack: [500, 333], seatvacuum: [500, 333], peagesign: [500, 281] };
const cardMedia = (key) => {
  const sz = CARD_SIZES[key];
  return '<span class="card-media" aria-hidden="true"><img src="/img/' + key + '-500.jpg" srcset="/img/' + key + '-500.jpg 500w, /img/' + key + '-960.jpg 960w" sizes="(min-width:1024px) 380px, (min-width:640px) 45vw, 92vw"' + (sz ? ' width="' + sz[0] + '" height="' + sz[1] + '"' : '') + ' alt="" loading="lazy" decoding="async"></span>';
};

// Real road and driving photos used when a page would otherwise show the same card photo twice.
// One entity for search engines and AI answers: every CarRentalGrid Organization and the WebSite share an @id.
const ORG_ID = 'https://carrentalgrid.com/#organization';
function linkEntities(s) {
  if (!s.includes('CarRentalGrid')) return s;
  let o;
  try { o = JSON.parse(s); } catch { return s; }
  const walk = (x) => {
    if (Array.isArray(x)) { x.forEach(walk); return; }
    if (!x || typeof x !== 'object') return;
    if (x['@type'] === 'Organization' && x.name === 'CarRentalGrid' && !x['@id']) x['@id'] = ORG_ID;
    if (x['@type'] === 'WebSite' && x.url === 'https://carrentalgrid.com/') { x['@id'] = 'https://carrentalgrid.com/#website'; if (!x.publisher) x.publisher = { '@id': ORG_ID }; }
    for (const k in x) if (k !== '@context') walk(x[k]);
  };
  walk(o);
  return JSON.stringify(o).replace(/</g, '\\u003c');
}
// v15: calculators, help and policy pages read better without a stock photo behind the title.
const PLAIN_HERO_RE = /^\/(tools\/[^/]+|help|accessibility|affiliate-disclosure|cookies|photo-credits|privacy|terms|corrections-policy|editorial-policy|methodology|contact)\/$/;
// v15: hub pages that all used the same hero photo now each have their own.
const HERO_BY_PATH = {
  '/tools/': { key: 'dashhighway' },
  '/compare/': { key: 'stelvio', alt: 'The hairpin bends of the Stelvio Pass in the Italian Alps' },
  '/car-rental/north-america/': { key: 'coast', alt: 'The Big Sur coast seen from the Old Coast Road, California' },
  '/countries/': { key: 'peloponnese', alt: 'A quiet road through the hills of the Peloponnese, Greece' },
  '/regions/': { key: 'alpineroad', alt: 'A mountain road winding through the Alps' },
  '/glossary/': { key: 'headlightrain', alt: 'Car headlights with raindrops on a rainy evening in the city' },
  '/rental-options/': { key: 'eveningdrive', alt: 'A car on an evening drive' },
  '/how-it-works/': { key: 'mercedeswheel', alt: 'Hands on the steering wheel on an open road' },
};
const ALT_PHOTOS = ['coast', 'oceanroad', 'valdorcia', 'peloponnese', 'stelvio', 'glencoe', 'skyroad', 'querenca', 'ronda', 'dades', 'alpineroad', 'icelandroad', 'eveningdrive', 'dashhighway'];

const SWAP_KEYS = Object.keys(PHOTO_SWAPS);
const SWAP_URL_RE = new RegExp('/img/(' + SWAP_KEYS.join('|') + ')-\\d+\\.jpg');
const IMG_RE = /^\/img\/([a-z]+)-(\d+)\.jpg$/;

// Runs before first paint: marks JS, fades images in as they arrive (with a placeholder behind them),
// and gives the sticky header a shadow once the page scrolls.
const HEAD_SCRIPT = `<script>(function(){var d=document.documentElement;d.classList.add('js');var dq=[],dr=0;function flush(){dr=0;var q=dq;dq=[];for(var k=0;k<q.length;k++){var i=q[k];i.classList.add('in');var p=i.parentElement;if(p)p.classList.remove('ph')}}function done(i){dq.push(i);if(!dr)dr=requestAnimationFrame(flush)}function prep(){var a=document.querySelectorAll('main img[loading="lazy"]');for(var k=0;k<a.length;k++){var i=a[k];if(i.complete&&i.naturalWidth)continue;i.classList.add('fade');var p=i.parentElement;if(p&&/^(SPAN|DIV|FIGURE|A|LI)$/.test(p.tagName)&&!/bg-navy|bg-\\[#0|mesh/.test(p.className))p.classList.add('ph');i.addEventListener('load',function(){done(this)},{once:true});i.addEventListener('error',function(){done(this)},{once:true});}setTimeout(function(){var f=document.querySelectorAll('img.fade:not(.in)');for(var k=0;k<f.length;k++)if(f[k].complete)done(f[k])},4000);reveal()}function reveal(){if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var sel='main [data-reveal],main .h2,main section > .wrap > p,main h2 + p,main .prose-crg figure,main .grid > li:not([data-reveal]),main .grid > article,main .grid > a';var els=document.querySelectorAll(sel),vh=innerHeight,list=[],c=[],t=0;for(var k=0;k<els.length;k++){var e=els[k];var pe=e.parentElement;if(pe&&pe.children.length>12&&/\\bgrid\\b/.test(pe.className))continue;if(e.tagName==='ARTICLE'&&e.querySelector('.prose-crg'))continue;if(!e.closest('form,.mm-panel,.menu-panel,header,footer'))c.push(e)}var io=new IntersectionObserver(function(en){for(var k=0;k<en.length;k++){var x=en[k],e=x.target;if(!e._rv){e._rv=1;var r=x.boundingClientRect;if((r.top<vh*0.92&&(r.height||r.top))||(e.parentElement&&e.parentElement.closest('.rv'))){io.unobserve(e);continue}e.classList.add('rv');list.push(e)}if(!x.isIntersecting)continue;if(!e.style.getPropertyValue('--d'))e.style.setProperty('--d',(t++%6)*70+'ms');e.classList.add('rv-in');io.unobserve(e)}},{rootMargin:'0px 0px -6% 0px',threshold:0.04});for(var k=0;k<c.length;k++)io.observe(c[k]);setTimeout(function(){requestAnimationFrame(function(){var h=innerHeight,q=[];for(var k=0;k<list.length;k++)if(list[k].getBoundingClientRect().top<h)q.push(list[k]);for(var k=0;k<q.length;k++)q[k].classList.add('rv-in')})},2500)}if(document.readyState!=='loading')prep();else document.addEventListener('DOMContentLoaded',prep);var s=-1;function sc(){var y=window.scrollY>4?1:0;if(y!==s){s=y;d.classList.toggle('is-scrolled',!!y)}}addEventListener('scroll',sc,{passive:true});sc();})();</script>`;

export const PREMIUM_CSS = PREMIUM_CSS_TEXT + '\n' + PREMIUM_V6_CSS + '\n' + PREMIUM_V10_CSS + '\n' + PREMIUM_V12_CSS + '\n' + PREMIUM_V13_CSS + '\n' + PREMIUM_V14_CSS + '\n' + PREMIUM_V17_CSS;

// Extra /img keys: real photos for the cards that used to show a letter-code placeholder.
export const EXTRA_ALLOW = Object.fromEntries([...Object.values(MESH_PHOTOS).filter((v) => v.src).map((v) => [v.key, v.src]), ...Object.values(ALL_RENAMES).map((v) => [v.key, v.src])]);

// Rewrites an HTML response from the static assets: adds the stylesheet and loader, swaps photo alt text,
// adds a 500px candidate to every /img srcset, and drops the Wikimedia credit data of swapped photos.
// Stylesheets inlined into the page, keyed by path; kept per isolate. Hashed /_astro/ names never change content.
const CSS_CACHE = new Map();

// loadCss(path) returns the stylesheet text or null. With it, the site stylesheet is inlined so first paint does
// not wait for a second request (Lighthouse's main LCP render delay).
export function premiumize(res, loadCss, path) {
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html')) return res;
  const R = renamesFor(path);
  const RENAME_RE = new RegExp('/img/(' + (Object.keys(R).join('|') || '(?!)') + ')-(\\d+)\\.jpg', 'g');
  const renameUrls = (s) => s.replace(RENAME_RE, (_, k, w) => '/img/' + R[k].key + '-' + w + '.jpg');
  const rk = (k) => (R[k] ? R[k].key : k);
  let ogSwap = null;
  let ld = null;
  let mark = null;
  // Airport pages: the city guide card's own link picks its photo. Its letters are only the start of the city
  // name, which several cities share (San José, Santiago, Santorini). No photo of the place: a plain road photo.
  const airportPage = /^\/airport-car-rental\/[^/]+\/$/.test(path || '');
  let placeHref = null;
  let card = null;
  let ogKey = null;
  let ogOrig = null;
  let swapCaption = false;
  const used = new Set();
  // v13: the insurance and comparisons indexes are typographic (numbered editorial list), no stock thumbnails.
  const typeIndex = /^\/(insurance|compare)\/$/.test(path || '');
  // v14: on the blog the archive sections are a text index; only the latest articles keep their photos.
  const blogIndex = path === '/blog/';
  // v15: utility and policy pages get a quiet photo-less hero; hubs that shared one photo get their own.
  const plainHero = PLAIN_HERO_RE.test(path || '');
  const heroSwap = HERO_BY_PATH[path];
  const out = new HTMLRewriter()
    .on('link[rel="stylesheet"][href^="/_astro/"]', {
      async element(el) {
        if (!loadCss) return;
        const href = el.getAttribute('href');
        let css = CSS_CACHE.get(href);
        if (css === undefined) {
          css = await loadCss(href).catch(() => null);
          if (css && css.length < 200000 && !/<\/style/i.test(css)) CSS_CACHE.set(href, css); else css = null;
        }
        if (css) el.replace('<style data-href="' + href + '">' + css + '</style>', { html: true });
      },
    })
    // Letter-code placeholders (".mesh" with a ".pc-mark" like "FR" or "CDG") get a real photo of that place.
    .on('a.photo-card[href]', { element(el) { placeHref = el.getAttribute('href'); el.onEndTag(() => { placeHref = null; }); } })
    .on('.mesh .pc-mark', {
      element() { mark = ''; },
      // Content tokens are only valid inside their own handler, so the photo replaces the code text itself.
      text(t) {
        if (mark === null) return;
        mark += t.text;
        if (!t.lastInTextNode) { t.remove(); return; }
        const own = CARD_PLACE_PHOTOS[placeHref] || (airportPage ? PLACE_PHOTOS[placeHref] || 'eveningdrive' : null);
        const ph = own ? { key: own } : MESH_PHOTOS[mark.trim()];
        const pk = own || (ph && rk(ph.key));
        if (ph) t.replace('<img class="mesh-img" src="/img/' + pk + '-960.jpg" srcset="/img/' + pk + '-500.jpg 500w, /img/' + pk + '-960.jpg 960w, /img/' + pk + '-1280.jpg 1280w" sizes="(min-width:1024px) 400px, 60vw" alt="" loading="lazy" decoding="async">', { html: true });
        else t.replace(mark);
        mark = null;
      },
    })
    // Plain info boxes inside articles: drop the layered !p-6 so the hairline style can set the padding.
    .on('main article div.card', {
      element(el) { const c = el.getAttribute('class') || ''; if (c.includes('!p-6')) el.setAttribute('class', c.replace('!p-6', '')); },
    })
    // Text-only guide cards: a photo on top (the linked page's own hero photo) and the real reading time.
    .on('a.card[href]', {
      element(el) {
        const href = el.getAttribute('href');
        const cls = el.getAttribute('class') || '';
        card = href;
        el.onEndTag(() => { card = null; });
        const ck = CARD_PHOTOS[href] || CARD_EXTRA[href];
        let key = ck && rk(ck);
        // Never the same photo twice on one page: fall back to the next unused road photo.
        if (key && used.has(key)) key = ALT_PHOTOS.find((k) => !used.has(k)) || key;
        if (key) used.add(key);
        if (typeIndex && cls.includes('!p-6') && cls.includes('flex-col')) { el.setAttribute('class', cls.replace('!p-6', '') + ' idx-card'); return; }
        if (key && cls.includes('!p-6') && cls.includes('flex-col')) {
          el.setAttribute('class', cls.replace('!p-6', '') + ' has-media');
          el.prepend(cardMedia(key), { html: true });
        }
      },
    })
    .on('section[class*="scroll-mt-36"] a.card', {
      element(el) { if (blogIndex) el.setAttribute('class', (el.getAttribute('class') || '') + ' idx-row'); },
    })
    .on('section[class*="scroll-mt-36"] a.card > span[class*="aspect-"]', {
      element(el) { if (blogIndex) el.remove(); },
    })
    .on('a.card[href] > span', {
      text(t) {
        if (!card || !/^\d+ min read$/.test(t.text.trim())) return;
        const n = READ_MIN[card];
        if (n) t.replace(n + ' min read');
      },
    })
    // Car-type pages: the line drawing of the body shape becomes the page's own photo of that car type.
    .on('figure[class*="bg-mist"] > div[class*="max-w-[320px]"]', {
      element(el) {
        // The "typical example" photo keeps the page's original car photo (a typical rental model), even
        // where the hero now shows a more striking photo of that class.
        const fk = ogOrig;
        if (!fk) return;
        el.setAttribute('class', (el.getAttribute('class') || '') + ' car-photo-media');
        el.setInnerContent('<img src="/img/' + fk + '-960.jpg" srcset="/img/' + fk + '-500.jpg 500w, /img/' + fk + '-960.jpg 960w, /img/' + fk + '-1280.jpg 1280w" sizes="(min-width:640px) 420px, 92vw" alt="" loading="lazy" decoding="async">', { html: true });
        swapCaption = true;
      },
    })
    .on('figure[class*="bg-mist"] figcaption', {
      text(t) {
        if (swapCaption && t.text.includes('Illustration of the typical body shape.')) t.replace(t.text.replace('Illustration of the typical body shape.', 'A typical example.'));
      },
    })
    .on('head', { element(el) { el.append(FONT_PRELOAD + '<style id="crg-premium">' + PREMIUM_CSS + '</style>' + HEAD_SCRIPT + MOTION_SCRIPT + '<script defer src="/ga.js"></script>', { html: true }); } })
    // Home hero: the second line of the headline set in the italic cut, and a quiet kicker above it.
    .on('main > section:first-child h1.display', {
      element(el) {
        if (path !== '/') return;
        el.setInnerContent('The right car,<br><em>ready when you land.</em>', { html: true });
        el.before('<p class="hero-kicker rise rise-1">Independent car rental comparison</p>', { html: true });
      },
    })
    // A large, quiet wordmark closes every page.
    .on('footer.bg-navy', { element(el) { el.append('<div class="crg-wordmark" aria-hidden="true">CarRentalGrid</div>', { html: true }); } })
    // The hero preload named only the 1920px file while the <img> picks its own size from srcset, so phones
    // downloaded both. Give the preload the same candidates and sizes as the hero image.
    .on('link[rel="preload"][as="image"]', {
      element(el) {
        const m = renameUrls(el.getAttribute('href') || '').match(IMG_RE);
        if (m && el.getAttribute('imagesrcset')) { el.setAttribute('href', renameUrls(el.getAttribute('href'))); el.setAttribute('imagesrcset', renameUrls(el.getAttribute('imagesrcset'))); return; }
        if (!m) return;
        el.setAttribute('imagesrcset', [500, 960, 1280, 1920, 3840].map((w) => '/img/' + m[1] + '-' + w + '.jpg ' + w + 'w').join(', '));
        el.setAttribute('imagesizes', '100vw');
        el.setAttribute('href', '/img/' + m[1] + '-960.jpg');
      },
    })
    .on('img', {
      element(el) {
        let src = el.getAttribute('src') || '';
        const m0 = src.match(IMG_RE);
        if (!m0) return;
        const rn = R[m0[1]];
        if (rn) {
          src = renameUrls(src);
          el.setAttribute('src', src);
          if (el.getAttribute('srcset')) el.setAttribute('srcset', renameUrls(el.getAttribute('srcset')));
          if (el.getAttribute('alt')) el.setAttribute('alt', rn.alt);
        }
        const m = src.match(IMG_RE);
        const sw = PHOTO_SWAPS[m[1]];
        if (sw) el.setAttribute('alt', sw.alt);
        const ss = el.getAttribute('srcset');
        if (ss && !ss.includes('-500.jpg')) el.setAttribute('srcset', '/img/' + m[1] + '-500.jpg 500w, ' + ss);
      },
    })
    .on('img[fetchpriority="high"][class*="-z-10"]', {
      element(el) {
        if (plainHero) { el.remove(); return; }
        if (!heroSwap) return;
        const k = rk(heroSwap.key);
        el.setAttribute('src', '/img/' + k + '-1280.jpg');
        el.setAttribute('srcset', [500, 960, 1280, 1920, 3840].map((w) => '/img/' + k + '-' + w + '.jpg ' + w + 'w').join(', '));
        el.setAttribute('alt', (PHOTO_SWAPS[heroSwap.key] || R[heroSwap.key] || heroSwap).alt);
      },
    })
    .on('link[rel="preload"][as="image"]', {
      element(el) {
        if (plainHero) { el.remove(); return; }
        if (!heroSwap) return;
        const k = rk(heroSwap.key);
        el.setAttribute('href', '/img/' + k + '-960.jpg');
        el.setAttribute('imagesrcset', [500, 960, 1280, 1920, 3840].map((w) => '/img/' + k + '-' + w + '.jpg ' + w + 'w').join(', '));
      },
    })
    .on('meta[property="og:image"], meta[name="twitter:image"]', { element(el) { const c = el.getAttribute('content') || ''; const m = c.match(/\/img\/([a-z]+)-\d+\.jpg$/); if (m && R[m[1]]) el.setAttribute('content', renameUrls(c)); if (el.getAttribute('name')) return; ogOrig = m ? m[1] : null; ogKey = m ? rk(m[1]) : null; if (ogKey) used.add(ogKey); ogSwap = m && PHOTO_SWAPS[m[1]] ? PHOTO_SWAPS[m[1]] : m && R[m[1]] ? R[m[1]] : null; } })
    .on('meta[property="og:image:alt"]', { element(el) { if (ogSwap) el.setAttribute('content', ogSwap.alt); } })
    .on('script[type="application/ld+json"]', {
      element(el) { ld = { el, buf: '' }; },
      text(t) {
        if (!ld) return;
        ld.buf += t.text;
        t.remove();
        if (t.lastInTextNode) {
          let s = ld.buf;
          // A swapped photo's ImageObject still carries the old Wikimedia credit: keep the object, drop the credit.
          const sm = path !== CREDITS_PATH && s.startsWith('{"@context":"https://schema.org","@type":"ImageObject"') && s.match(SWAP_URL_RE);
          const rm = !sm && s.includes('/img/') && s.match(RENAME_RE);
          if (rm) {
            let o = null;
            try { o = JSON.parse(s); } catch {}
            const k = s.match(new RegExp(RENAME_RE.source))[1];
            if (o && o['@type'] === 'ImageObject') s = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ImageObject', contentUrl: renameUrls(o.contentUrl || ''), name: R[k].alt });
            else s = renameUrls(s);
          }
          if (sm) {
            try {
              const o = JSON.parse(s);
              s = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ImageObject', contentUrl: o.contentUrl, name: PHOTO_SWAPS[sm[1]].alt });
            } catch {}
          }
          s = linkEntities(s);
          t.replace(s, { html: true });
          ld = null;
        }
      },
    })
    .transform(res);
  const h = new Headers(out.headers);
  h.delete('content-length');
  h.delete('etag');
  // Last pass: write the :has() relationships as classes (see has-marks.js).
  return out.text().then(markHas).then((html) => new Response(html, { status: out.status, statusText: out.statusText, headers: h }));
}

// v7 motion: inertial wheel scrolling on desktop pointers, a header that steps aside while you read and returns
// when you scroll up. Both stay off for reduced motion, touch, and pages with their own sticky bar under the header.
const MOTION_SCRIPT = `<script>(function(){var d=document.documentElement,mq=function(q){return matchMedia(q).matches};if(mq('(prefers-reduced-motion: reduce)'))return;var hide=true;addEventListener('DOMContentLoaded',function(){if(document.querySelector('[class*="top-[68px]"]:not(.menu-panel)'))hide=false});var ly=scrollY;addEventListener('scroll',function(){var s=scrollY;if(hide&&s>520&&s>ly+3&&!document.querySelector('.site-header:hover,.site-header:focus-within,details.menu[open],.mm-toggle[aria-expanded="true"]'))d.classList.add('hdr-hide');else if(s<ly-3||s<520)d.classList.remove('hdr-hide');ly=s},{passive:true});if(!mq('(pointer: fine)')||!mq('(hover: hover)'))return;var y=scrollY,t=y,raf=0;function inner(el){for(;el&&el.nodeType===1&&el!==document.body&&el!==d;el=el.parentElement){var o=getComputedStyle(el).overflowY;if((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+1)return true}return false}function go(v){window.scrollTo({top:v,behavior:'instant'})}function step(){y+=(t-y)*0.11;if(Math.abs(t-y)<0.6){y=t;go(y);raf=0;return}go(y);raf=requestAnimationFrame(step)}addEventListener('wheel',function(e){if(e.ctrlKey||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY)||inner(e.target)||document.querySelector('details.menu[open]'))return;var k=e.deltaMode===1?40:e.deltaMode===2?innerHeight:1,dl=e.deltaY*k;if(!dl)return;e.preventDefault();if(!raf){y=scrollY;t=y}t=Math.max(0,Math.min(d.scrollHeight-innerHeight,t+dl));if(!raf)raf=requestAnimationFrame(step)},{passive:false});addEventListener('scroll',function(){if(!raf){y=t=scrollY}},{passive:true});addEventListener('keydown',function(){if(raf){cancelAnimationFrame(raf);raf=0}})})();</script>`;
const FONT_PRELOAD = '<link rel="preload" href="/_astro/fonts/instrument-sans-wght.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/_astro/fonts/instrument-serif-400.woff2" as="font" type="font/woff2" crossorigin>';
const FONT_BYTES = new Map();
// Serves the self-hosted display font, or returns null for any other path.
export function premiumAsset(pathname) {
  const b64 = FONT_FILES[pathname];
  if (!b64) return null;
  let bytes = FONT_BYTES.get(pathname);
  if (!bytes) { const bin = atob(b64); bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); FONT_BYTES.set(pathname, bytes); }
  return new Response(bytes, { headers: { 'Content-Type': 'font/woff2', 'Cache-Control': 'public, max-age=31536000, immutable', 'Access-Control-Allow-Origin': '*', 'X-Content-Type-Options': 'nosniff' } });
}

export function premiumCssResponse() {
  return new Response(PREMIUM_CSS, { headers: { 'Content-Type': 'text/css; charset=utf-8', 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}
