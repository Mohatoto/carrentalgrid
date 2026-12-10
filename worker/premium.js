// CarRentalGrid premium layer (2026-12-10).
// The static pages in site/ are the original Astro build. This module refines them at the edge so the whole
// site changes in one deploy: a design-token + component stylesheet served at /_astro/premium.<v>.css, a tiny
// loader script (image fade-in, header state), and photo swaps from generic desk stock to real scenes.
// Remove the premiumize() call in worker.js to switch it all off.

export const PREMIUM_VERSION = 'p1';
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

const SWAP_KEYS = Object.keys(PHOTO_SWAPS);
const SWAP_URL_RE = new RegExp('/img/(' + SWAP_KEYS.join('|') + ')-\\d+\\.jpg');
const IMG_RE = /^\/img\/([a-z]+)-(\d+)\.jpg$/;

// Runs before first paint: marks JS, fades images in as they arrive (with a placeholder behind them),
// and gives the sticky header a shadow once the page scrolls.
const HEAD_SCRIPT = `<script>(function(){var d=document.documentElement;d.classList.add('js');function done(i){i.classList.add('in');var p=i.parentElement;if(p)p.classList.remove('ph')}function prep(){var a=document.querySelectorAll('main img[loading="lazy"]');for(var k=0;k<a.length;k++){var i=a[k];if(i.complete&&i.naturalWidth)continue;i.classList.add('fade');var p=i.parentElement;if(p&&/^(SPAN|DIV|FIGURE|A|LI)$/.test(p.tagName)&&!/bg-navy|bg-\\[#0/.test(p.className))p.classList.add('ph');i.addEventListener('load',function(){done(this)},{once:true});i.addEventListener('error',function(){done(this)},{once:true});}setTimeout(function(){var f=document.querySelectorAll('img.fade:not(.in)');for(var k=0;k<f.length;k++)if(f[k].complete)done(f[k])},4000)}if(document.readyState!=='loading')prep();else document.addEventListener('DOMContentLoaded',prep);var s=-1;function sc(){var y=window.scrollY>4?1:0;if(y!==s){s=y;d.classList.toggle('is-scrolled',!!y)}}addEventListener('scroll',sc,{passive:true});sc();})();</script>`;

export const PREMIUM_CSS = `
/* ---------- Tokens ---------- */
:root{
  --color-navy:#0a1626;--color-ink:#0a1626;--color-body:#2a3747;--color-muted:#5b6878;
  --color-line:#e5e8ed;--color-mist:#f6f7f9;--color-surface:#eef1f4;--color-white:#fff;
  --color-accent:#6fb2ff;--color-accent-ink:#1f56d2;--color-accent-soft:#eef4ff;
  --action:#1f56d2;--action-hover:#1946ad;--action-press:#163c93;
  --ease:cubic-bezier(.22,.8,.22,1);
  --shadow-1:0 1px 2px rgba(10,22,38,.05),0 1px 1px rgba(10,22,38,.03);
  --shadow-2:0 2px 4px rgba(10,22,38,.04),0 12px 28px -12px rgba(10,22,38,.18);
  --shadow-3:0 4px 10px rgba(10,22,38,.05),0 32px 64px -28px rgba(10,22,38,.32);
}
html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility;scroll-padding-top:88px}
body{font-feature-settings:"cv11","ss01","ss03";color:var(--color-body);background:#fff}
::selection{background:#d4e3ff;color:var(--color-navy)}
:focus-visible{outline:2px solid var(--action);outline-offset:3px;border-radius:8px}
.bg-navy :focus-visible,footer :focus-visible{outline-color:#9cc8ff}
svg circle[fill="#38BDF8"],svg circle[fill="#38bdf8"]{fill:var(--color-accent)}
img{color:transparent}

/* ---------- Type ---------- */
.display{font-weight:620;letter-spacing:-.034em;line-height:1.0;text-wrap:balance}
h1,h2,h3{text-wrap:balance}
h2{letter-spacing:-.026em}
p{text-wrap:pretty}
.lead{line-height:1.6;letter-spacing:-.006em}
.brand-word{letter-spacing:-.035em}
table,.tabular,[class*="text-[2"],[class*="text-[3"]{font-variant-numeric:tabular-nums}

/* ---------- Header ---------- */
.glass-header{background:rgba(255,255,255,.82);-webkit-backdrop-filter:saturate(1.6) blur(18px);backdrop-filter:saturate(1.6) blur(18px);border-bottom-color:transparent;transition:box-shadow .35s var(--ease),background-color .35s var(--ease),border-color .35s var(--ease)}
.is-scrolled .glass-header{background:rgba(255,255,255,.9);border-bottom-color:rgba(10,22,38,.07);box-shadow:0 8px 24px -18px rgba(10,22,38,.35)}
.site-header nav a,.site-header nav button{transition:color .2s var(--ease),background-color .2s var(--ease)}
.mm-panel{border-radius:0 0 22px 22px;box-shadow:0 40px 80px -40px rgba(10,22,38,.35)!important}

/* ---------- Buttons ---------- */
.btn{border-radius:12px;font-weight:600;letter-spacing:-.005em;transition:background-color .2s var(--ease),transform .2s var(--ease),box-shadow .25s var(--ease),color .2s}
.btn:active{transform:translateY(1px) scale(.985)}
.btn-accent,a.bg-accent,button.bg-accent{background:var(--action)!important;color:#fff!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 1px 2px rgba(10,22,38,.18),0 10px 22px -12px rgba(31,86,210,.75)!important}
.btn-accent:hover,a.bg-accent:hover,button.bg-accent:hover{background:var(--action-hover)!important}
.btn-accent:active,a.bg-accent:active,button.bg-accent:active{background:var(--action-press)!important}
.btn-accent svg,a.bg-accent svg,button.bg-accent svg{color:#fff}
.btn:not(.btn-accent):not(.btn-ghost):hover{background:#132640}
.link-arrow .arrow,.arrow{transition:transform .25s var(--ease)}

/* ---------- Cards and surfaces ---------- */
.card{border-color:var(--color-line);border-radius:18px;box-shadow:var(--shadow-1)}
.lift{transition:transform .35s var(--ease),box-shadow .35s var(--ease),border-color .35s var(--ease)}
.lift:hover{transform:translateY(-2px);border-color:#d3dbe6;box-shadow:var(--shadow-2)}
.lift:active{transform:translateY(0)}
.group img{transition:transform .9s var(--ease),opacity .5s var(--ease)!important}
.group:hover img{transform:scale(1.03)}
[class*="rounded-[24px]"],[class*="rounded-[22px]"]{border-radius:20px}
.chip{letter-spacing:.01em;font-weight:600}

/* ---------- Photos: placeholder and fade-in ---------- */
@keyframes crg-sheen{0%{background-position:120% 0}100%{background-position:-20% 0}}
img.fade{opacity:0;transition:opacity .55s var(--ease),transform .9s var(--ease)!important}
img.fade.in{opacity:1}
.ph{background-color:#e9edf2;background-image:linear-gradient(100deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.55) 50%,rgba(255,255,255,0) 70%);background-size:220% 100%;animation:crg-sheen 1.4s linear 3}


/* ---------- Hero ---------- */
main > section.bg-navy:first-child > img:first-child{animation:crg-settle 1.6s var(--ease) both}
@keyframes crg-settle{from{transform:scale(1.045)}to{transform:none}}
.rise{animation-duration:.9s;animation-timing-function:var(--ease)}
[data-reveal]{transform:none!important;opacity:1!important;transition:none!important}

/* ---------- Long-form guides ---------- */
.prose-crg{color:var(--color-body)}
.prose-crg p,.prose-crg li{font-size:17.5px;line-height:1.75}
.prose-crg p{max-width:68ch}
.prose-crg h2{font-family:var(--font-display);font-weight:620;letter-spacing:-.028em;line-height:1.15;font-size:clamp(25px,2.5vw,32px)}
.prose-crg h3{font-family:var(--font-display);font-weight:600;letter-spacing:-.018em;color:var(--color-navy)}
.prose-crg a{color:var(--color-accent-ink);text-decoration-color:rgba(31,86,210,.3);text-decoration-thickness:1.5px;text-underline-offset:3px;transition:text-decoration-color .2s var(--ease)}
.prose-crg a:hover{text-decoration-color:currentColor}
.prose-crg strong{color:var(--color-navy);font-weight:620}
.prose-crg ul>li::marker{color:#9aa7b6}
.prose-crg ol>li::marker{color:var(--color-muted);font-weight:600}
.prose-article section+section{margin-top:3.5rem;padding-top:3.5rem}
.prose-crg figure img{border-radius:16px}
.prose-crg figcaption{font-size:14px;line-height:1.55;color:var(--color-muted);margin-top:.75rem}
:where(.prose-crg,main) table{border-collapse:separate;border-spacing:0}
:where(.prose-crg,main) .overflow-x-auto:has(> table){border:1px solid var(--color-line);border-radius:16px;box-shadow:var(--shadow-1)}
:where(.prose-crg,main) thead{background:var(--color-mist)}
:where(.prose-crg,main) th{font-size:13px;letter-spacing:.01em;color:var(--color-muted)!important;font-weight:600}
:where(.prose-crg,main) td{vertical-align:top}
:where(.prose-crg,main) tbody tr{transition:background-color .2s var(--ease)}
:where(.prose-crg,main) tbody tr:hover{background:#fafbfc}
.toc a{border-radius:0 8px 8px 0}
.toc a:hover{background:var(--color-mist)}
.toc a[aria-current]{border-left-color:var(--action)!important;color:var(--color-navy)}
details summary{cursor:pointer}
details>summary{transition:color .2s var(--ease)}
main details[open]>summary{color:var(--color-navy)}

/* ---------- Footer ---------- */
footer.bg-navy{background:#081220}
footer a{transition:color .2s var(--ease)}
footer .bg-accent\\/10{opacity:.6}

/* ---------- Forms (search) ---------- */
input,select,textarea,button{transition:border-color .2s var(--ease),box-shadow .2s var(--ease),background-color .2s var(--ease)}
input:hover,select:hover{border-color:#c9d3df}
input:focus,select:focus{border-color:var(--action)!important;box-shadow:0 0 0 4px rgba(31,86,210,.14)!important;outline:none}

/* ---------- Motion preferences ---------- */
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
  img.fade{opacity:1}
}

/* ---------- Small screens ---------- */
@media (max-width:767px){
  .display{letter-spacing:-.03em}
  .prose-crg p,.prose-crg li{font-size:17px;line-height:1.72}
  .card{border-radius:16px}
  /* Photo-card grids: two columns of shorter cards instead of four full-height cards in a row */
  ul.grid:has(> li > a.photo-card){grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  ul.grid > li > a.photo-card{aspect-ratio:3/4}
  ul.grid > li > a.photo-card .meta [class*="text-[24px]"]{font-size:19px}
  ul.grid > li > a.photo-card .chip{left:10px;top:10px}
}
`;

// Rewrites an HTML response from the static assets: adds the stylesheet and loader, swaps photo alt text,
// adds a 500px candidate to every /img srcset, and drops the Wikimedia credit data of swapped photos.
// Stylesheets inlined into the page, keyed by path; kept per isolate. Hashed /_astro/ names never change content.
const CSS_CACHE = new Map();

// loadCss(path) returns the stylesheet text or null. With it, the site stylesheet is inlined so first paint does
// not wait for a second request (Lighthouse's main LCP render delay).
export function premiumize(res, loadCss) {
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html')) return res;
  let ogSwap = null;
  let ld = null;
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
    .on('head', { element(el) { el.append('<style id="crg-premium">' + PREMIUM_CSS + '</style>' + HEAD_SCRIPT, { html: true }); } })
    // The hero preload named only the 1920px file while the <img> picks its own size from srcset, so phones
    // downloaded both. Give the preload the same candidates and sizes as the hero image.
    .on('link[rel="preload"][as="image"]', {
      element(el) {
        const m = (el.getAttribute('href') || '').match(IMG_RE);
        if (!m || el.getAttribute('imagesrcset')) return;
        el.setAttribute('imagesrcset', [500, 960, 1280, 1920, 3840].map((w) => '/img/' + m[1] + '-' + w + '.jpg ' + w + 'w').join(', '));
        el.setAttribute('imagesizes', '100vw');
        el.setAttribute('href', '/img/' + m[1] + '-960.jpg');
      },
    })
    .on('img', {
      element(el) {
        const src = el.getAttribute('src') || '';
        const m = src.match(IMG_RE);
        if (!m) return;
        const sw = PHOTO_SWAPS[m[1]];
        if (sw) el.setAttribute('alt', sw.alt);
        const ss = el.getAttribute('srcset');
        if (ss && !ss.includes('-500.jpg')) el.setAttribute('srcset', '/img/' + m[1] + '-500.jpg 500w, ' + ss);
      },
    })
    .on('meta[property="og:image"]', { element(el) { const m = (el.getAttribute('content') || '').match(/\/img\/([a-z]+)-\d+\.jpg$/); ogSwap = m && PHOTO_SWAPS[m[1]] ? PHOTO_SWAPS[m[1]] : null; } })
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
          const sm = s.startsWith('{"@context":"https://schema.org","@type":"ImageObject"') && s.match(SWAP_URL_RE);
          if (sm) {
            try {
              const o = JSON.parse(s);
              s = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ImageObject', contentUrl: o.contentUrl, name: PHOTO_SWAPS[sm[1]].alt });
            } catch {}
          }
          t.replace(s, { html: true });
          ld = null;
        }
      },
    })
    .transform(res);
  const h = new Headers(out.headers);
  h.delete('content-length');
  h.delete('etag');
  return new Response(out.body, { status: out.status, statusText: out.statusText, headers: h });
}

export function premiumCssResponse() {
  return new Response(PREMIUM_CSS, { headers: { 'Content-Type': 'text/css; charset=utf-8', 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}
