<a id="readme-top"></a>

<div align="center">
    <h3><a href="https://log-pose.fly.dev/"><strong>Log Pose App</strong></a></h3>
    <a href="https://ch.linkedin.com/in/hugotorche">LinkedIn</a>
    &middot;
    <a href="https://github.com/hugotorche">GitHub</a>
    &middot;
    <a href="https://medium.com/p/550e0861389f">Medium</a>
</div>

## About the App

I wanted to give a fresh look at some portfolio work I did few years ago. I decided to make it as a map. The purpose was to display my professional experience as a path and as an aventure, rather than just as a simple list.

Here are the main components:
* Leaflet map based on a Maptiler custom theme
* Node and Express lightweight framework to manage map token
* Advanced formating and animations using JS and CSS
* Journey steps with Previous, Next, Play, Pause, and a phone swipe on the step bar
* Shareable place links such as [`/#tokyo`](https://log-pose.fly.dev/#tokyo)

The name Log Pose is inspired from One Piece, it's a compass that helps the navigators to find the next island to visit. I liked how the name is simple but also has an adventure and tech style.

The map, inventory, and labels stay in English. Place text is escaped before it is shown. The tile proxy checks zoom and coordinates, times out slow tile fetches, and rate-limits each visitor.

## Visual Result
<div align="center">
  <a>
    <img src="public/assets/images/app-visual.png" width="550" height="350">
  </a>
</div>

### Built With

* Languages:

    * ![HTML]
    * ![CSS]
    * ![JavaScript]

* Frameworks:

    * [![Node][Node.js]][Node-url]
    * [![Express][Express.js]][Express-url]

* External Tools:

    * [![Fly.io][Fly.io]][Fly-url]
    * [![Perplexity][Perplexity.ai]][Perplexity-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Using the map

The journey follows Bordeaux, Paris, Copenhagen, Geneva, Tokyo, and São Paulo. Previous and Next fly to the next place at zoom 7 and open its details. On a phone, swipe left on the step bar for the next place and swipe right for the previous one. Each place also has a hash link, for example `/#tokyo`. Play walks the steps and pauses 7 seconds on each one so the popup can be read. Pause stops the walk. Play also stops on Previous, Next, a phone swipe on the step bar, a marker click, reset view, or the last step.

The inventory is at [`/inventory`](https://log-pose.fly.dev/inventory). The resume PDF is at [`/resume`](https://log-pose.fly.dev/resume).

## Local commands

```sh
npm install
export MAP_TILE_TOKEN=map-tile-token
npm start
```

The app listens on port 3000, or on `PORT` when that variable is set.

## Deploy

A push to `main` deploys the Fly app `log-pose`. From a checkout with `flyctl` authenticated:

```sh
flyctl deploy --remote-only --ha=false --yes
```

Set the map token as a Fly secret named `MAP_TILE_TOKEN`. Do not commit the token.

## Roadmap

- [x] Create first version of the app
- [x] Harden the app and clean up unused code
- [x] Add journey step navigation and direct place links
- [x] Zoom journey steps to 7 and add Play/Pause

Open work is listed in [BACKLOG.md](BACKLOG.md).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
[HTML]: https://img.shields.io/badge/HTML-%23E34F26.svg?logo=html5&logoColor=white
[CSS]: https://img.shields.io/badge/CSS-639?logo=css&logoColor=fff
[JavaScript]: https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000
[Express.js]: https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=fff&style=flat
[Express-url]: https://expressjs.com/
[Node.js]: https://img.shields.io/badge/node.js-339933?style=for-the-badge&logo=Node.js&logoColor=white
[Node-url]: https://nodejs.org/
[Perplexity.ai]: https://img.shields.io/badge/Perplexity-1FB8CD?logo=perplexity&logoColor=fff
[Perplexity-url]: https://perplexity.ai/
[Fly.io]: https://img.shields.io/badge/Fly.io-24175B?logo=flydotio&logoColor=white
[Fly-url]: https://fly.io/
