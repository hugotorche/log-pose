# Log Pose — agent guide

Loggi works on this repo, on `~/VSCode/ruby-red`, and on natale. Read this file before a change. Nothing ships without Hugo’s agreement. The app stays in English for now. Open work lives in `BACKLOG.md`.

## What it is

Log Pose is Hugo’s portfolio map. It is a Node and Express app. The public Fly app is `log-pose`, region `fra`, one shared CPU, 1 GB. The machine sleeps when idle (`min_machines_running = 0`). The address is https://log-pose.fly.dev. Heroku is the older host. Do not add a second Fly machine.

`MAP_TILE_TOKEN` is a Fly secret. Do not commit it, and do not print a tile URL that contains it.

The app serves `/`, `/inventory`, and `/resume`. Place data lives in `public/js/places.js`. Header and journey info load from `public/js/chrome.js`. Rendered place and inventory text is escaped. The tile proxy is `/tiles/:z/:x/:y.png`, with zoom/x/y bounds, an 8s timeout, and 600 requests per minute per client IP. Security headers include a Content Security Policy. Keep new UI free of inline scripts. The Docker image runs Node 24 as the `node` user.

## Journey

Steps follow the place order in `places.js`: Bordeaux, Paris, Copenhagen, Geneva, Tokyo, São Paulo. Previous, Next, and hash links such as `/#tokyo` fly to zoom 7 and open the place popup. On a phone, a left swipe on the step bar goes to the next step and a right swipe goes to the previous step, the same as those buttons, including stopping Play. Short or mostly vertical gestures are ignored so the page can still scroll. Zoom 7 is the lowest step that still keeps Bordeaux separate from Béarn and Geneva separate from Vaud (`mergeBelowZoom: 7`). Play walks the journey with a 7-second pause on each step. Pause, Previous, Next, a phone swipe on the step bar, a marker click, reset view, or the last step stops Play.

## Deploy

A push to `main` deploys. `.github/workflows/fly.yml` runs `flyctl deploy --remote-only --ha=false --yes`. flyctl is pinned to 0.4.118. The same workflow can be started by hand from the Actions tab. The GitHub secret `FLY_API_TOKEN` is a Fly deploy token for the `log-pose` app only, named `github-actions`, valid for one year from 2026-12-19. It is not a token for `ruby-red` or `radikan`.

From `~/VSCode/log-pose`, once `flyctl` is authenticated:

```bash
flyctl deploy --remote-only --ha=false --yes
```

## Layout

Above 1024px the map takes the remaining width and the side column stays 280px. The status card and the legend stack and scroll. Journey step controls sit at the bottom of the map. From 721px to 1024px the map stays full width and the two panels sit side by side. Below 720px the page is one column. Do not redo that phone layout. On screens up to 1024px the step bar takes a row under the map. Map tiles are 512px, matching Leaflet `tileSize: 512` and `zoomOffset: -1`. The sepia filter is on the tile pane only.
