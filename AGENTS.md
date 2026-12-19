# Log Pose — agent guide

Loggi works on this repo and on `~/VSCode/rails-veast`. Read this file before a change. Nothing ships without Hugo’s agreement.

## What it is

Log Pose is Hugo’s portfolio map. It is a Node and Express app. The public Fly app is `log-pose`, region `fra`, one shared CPU, 1 GB. The machine sleeps when idle (`min_machines_running = 0`). The address is https://log-pose.fly.dev. Heroku is the older host. Do not add a second Fly machine.

`MAP_TILE_TOKEN` is a Fly secret. Do not commit it, and do not print a tile URL that contains it.

## Deploy

A push to `main` deploys. `.github/workflows/fly.yml` runs `flyctl deploy --remote-only --ha=false --yes`. flyctl is pinned to 0.4.118. The same workflow can be started by hand from the Actions tab. The GitHub secret `FLY_API_TOKEN` is a Fly deploy token for the `log-pose` app only, named `github-actions`, valid for one year from 2026-12-19. It is not a token for `rails-veast` or `radikan`.

From `~/VSCode/log-pose`, once `flyctl` is authenticated:

```bash
flyctl deploy --remote-only --ha=false --yes
```

## Layout

Above 1024px the map takes the remaining width and the side column is 360–420px. The status card and the legend stack and scroll. From 721px to 1024px the map stays full width and the two panels sit side by side. Below 720px the page is one column. Do not redo that phone layout. Map tiles are 512px, matching Leaflet `tileSize: 512` and `zoomOffset: -1`. The sepia filter is on the tile pane only.
