# carrentalgrid.com

Source of the live site carrentalgrid.com (Cloudflare Worker `carrentalgrid`, account 6e9107ee1583088ddfef2d4ffaf83b08).

Until 2026-12-02 the site existed only on Cloudflare (it was built in an earlier session and uploaded directly).
This repo was created on 2026-12-02 so the site can be edited and get new articles like the owner's other sites.

- `site/` — the static files served by the Worker's ASSETS binding (mirrored from the live site by `.github/workflows/mirror.yml`).
- `worker/worker.js` — the Worker script exactly as deployed (DiscoverCars search API proxy). The DiscoverCars key is a Cloudflare secret (`DISCOVERCARS_API_KEY`) and is never stored here.
- `wrangler.jsonc` — bindings of the live Worker.

## Notes
- `/img/*.jpg` is NOT a static folder: the Worker builds those images on request from an allow-list (see `ALLOW` in worker/worker.js), so `site/img/` must stay absent.
- `site/data/seed.json` is read by the Worker (price sampler seed).
- `config/_headers` and `config/_redirects` are the live headers/redirect rules; the deploy copies them into `site/` at upload time.
- Articles: add a page under `site/guides/<slug>/index.html` (copy an existing guide page's exact structure), then update `site/blog/index.html`, the sitemap in `site/sitemaps/`, `site/llms.txt` and `site/feed.xml`.

## IndexNow
- Key `0269eacd875e088fe2d034caa6788d30`, served at `https://carrentalgrid.com/0269eacd875e088fe2d034caa6788d30.txt` (file `site/0269eacd875e088fe2d034caa6788d30.txt`). After publishing or changing pages, send the URLs (GET `https://api.indexnow.org/indexnow?url=<encoded URL>&key=0269eacd875e088fe2d034caa6788d30`). Use this key for carrentalgrid.com only.
