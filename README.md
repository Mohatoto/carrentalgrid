# carrentalgrid.com

Source of the live site carrentalgrid.com (Cloudflare Worker `carrentalgrid`, account 6e9107ee1583088ddfef2d4ffaf83b08).

Until 2026-12-02 the site existed only on Cloudflare (it was built in an earlier session and uploaded directly).
This repo was created on 2026-12-02 so the site can be edited and get new articles like the owner's other sites.

- `site/` — the static files served by the Worker's ASSETS binding (mirrored from the live site by `.github/workflows/mirror.yml`).
- `worker/worker.js` — the Worker script exactly as deployed (DiscoverCars search API proxy). The DiscoverCars key is a Cloudflare secret (`DISCOVERCARS_API_KEY`) and is never stored here.
- `wrangler.jsonc` — bindings of the live Worker.
