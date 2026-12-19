# carrentalgrid.com

Source of the live site carrentalgrid.com (Cloudflare Worker `carrentalgrid`, account 6e9107ee1583088ddfef2d4ffaf83b08).

Until 2026-12-02 the site existed only on Cloudflare (it was built in an earlier session and uploaded directly).
This repo was created on 2026-12-02 so the site can be edited and get new articles like the owner's other sites.

- `site/` — the static files served by the Worker's ASSETS binding (mirrored from the live site by `.github/workflows/mirror.yml`).
- `worker/worker.js` — the Worker script exactly as deployed (DiscoverCars search API proxy). The DiscoverCars key is a Cloudflare secret (`DISCOVERCARS_API_KEY`) and is never stored here.
- `wrangler.jsonc` — bindings of the live Worker.

## Notes
- `site/_astro/*.js` (Astro island scripts: search form, calculators, results) and `site/brand/*.png` (icons, default OG image) are part of the deploy. The 2026-12-02 mirror missed them because they are only referenced from `component-url`/`renderer-url` attributes and JS imports, so every deploy from this repo until 2026-12-09 dropped them and the search widget and calculators broke. They were recovered from Worker version 92 (2026-11-29). Never delete them; check that every `/_astro/` and `/brand/` path referenced in `site/` exists before deploying.
- `/img/*.jpg` is NOT a static folder: the Worker builds those images on request from an allow-list (see `ALLOW` in worker/worker.js), so `site/img/` must stay absent.
- Design layer (v5, 2026-12-18): `worker/premium.js` rewrites every HTML response at the edge (HTMLRewriter) with the stylesheet `worker/premium.css` and data from `worker/premium-data.js` (place photos for destination/airport placeholders, card photos, reading times). The Worker is uploaded as separate modules: `worker.js`, `premium.js` and `premium-data.js` as ES modules, and `premium.css` as a text module. `PHOTO_RENAMES` in `premium.js` moves a photo to a new `/img` key so that stale cached copies of the old photo are never served. `PLACE_RENAMES` does the same for a place photo on every page except the pages of that place (`keepOn`), which is why the Worker passes the request path to `premiumize`. Edit the look there, not in the 674 HTML files.
- Design layer v6 (2026-12-19): `worker/premium-v6.css` is appended to `premium.css` (display serif Instrument Serif for headlines, transparent header over photo heroes, numbered hairline steps, footer wordmark, cross-page view transitions). The font is served by the Worker at `/_astro/fonts/instrument-serif-400(i).woff2` from `worker/premium-fonts.js` (base64 of `worker/fonts/*.woff2`, SIL OFL), because the CSP allows fonts from 'self' only. `/img` keys must be lowercase letters only (`IMG_RE`), or the rewriter throws.
- Design layer v10 (2026-12-19): `worker/premium-v10.css` is appended after v6 (one warm house grade on every `/img` photo, film grain on photo heroes, balanced headlines, focus ring, link underlines). The Worker also applies `GRADE` (saturation/contrast/gamma/sharpen) in the Cloudflare image transform, so stock photos from different sources read as one set; the transformed cache key is `&q=3`. Bixby Bridge, Monument Valley and the sunrise road were renamed to Dades Gorge, Glencoe and the Atlantic Road. The live Worker is a wrangler bundle; v10 was deployed by patching that bundle through the API (`PUT .../workers/scripts/carrentalgrid/content`), and the repo files carry the same changes.
- Deploys: a push to `main` builds and deploys the Worker automatically (Cloudflare Workers Builds, seen 2026-12-19: versions 140 and 141 followed the pushes within a minute). So `main` must always be deployable.
- Own photography (v11, 2026-12-19): `media/<key>-<w>.jpg` (500/960/1280/1920) holds photos made for CarRentalGrid. An image source `gh:<key>` in `ALLOW`/`PHOTO_RENAMES` makes the Worker fetch them from raw.githubusercontent.com (3840 requests get the 1920 file), then KV and the edge cache keep them. So far: `cghero` (homepage hero) and `cgmalaga` (Málaga everywhere).
- Design layer v12 (2026-12-19): `worker/premium-v12.css` sets Instrument Sans (SIL OFL, variable 400-700, latin, served at `/_astro/fonts/instrument-sans-wght.woff2` from `premium-fonts.js`; source `worker/fonts/instrument-sans-latin-wght.woff2`) as the text and UI face in place of Inter, plus reading rhythm and formula styling.
- `site/data/seed.json` is read by the Worker (price sampler seed).
- `config/_headers` and `config/_redirects` are the live headers/redirect rules; the deploy copies them into `site/` at upload time.
- Articles: add a page under `site/guides/<slug>/index.html` (copy an existing guide page's exact structure), then update `site/blog/index.html`, the sitemap in `site/sitemaps/`, `site/llms.txt` and `site/feed.xml`.

## IndexNow
- Key `0269eacd875e088fe2d034caa6788d30`, served at `https://carrentalgrid.com/0269eacd875e088fe2d034caa6788d30.txt` (file `site/0269eacd875e088fe2d034caa6788d30.txt`). After publishing or changing pages, send the URLs (GET `https://api.indexnow.org/indexnow?url=<encoded URL>&key=0269eacd875e088fe2d034caa6788d30`). Use this key for carrentalgrid.com only.
