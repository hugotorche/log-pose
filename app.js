const express = require('express');
const path = require('path');
const { Readable } = require('stream');

const app = express();
const port = process.env.PORT || 3000;
const MAP_TILE_TOKEN = process.env.MAP_TILE_TOKEN;

// Fly terminates TLS and forwards the visitor address.
app.set('trust proxy', 1);
app.disable('x-powered-by');

const TILE_WINDOW_MS = 60 * 1000;
const TILE_MAX_PER_WINDOW = 600;
const TILE_FETCH_TIMEOUT_MS = 8000;
const tileHits = new Map();

function securityHeaders(req, res, next) {
  res.set({
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self' https://unpkg.com 'unsafe-inline'",
      "style-src 'self' https://unpkg.com 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self' https://r2cdn.perplexity.ai",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'"
    ].join('; '),
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
  });
  next();
}

function pruneTileHits(now) {
  for (const [ip, entry] of tileHits) {
    if (now - entry.start >= TILE_WINDOW_MS) tileHits.delete(ip);
  }
}

function tileRateLimit(req, res, next) {
  const now = Date.now();
  if (tileHits.size > 5000) pruneTileHits(now);

  const ip = req.ip || 'unknown';
  let entry = tileHits.get(ip);
  if (!entry || now - entry.start >= TILE_WINDOW_MS) {
    entry = { start: now, count: 0 };
    tileHits.set(ip, entry);
  }
  entry.count += 1;
  if (entry.count > TILE_MAX_PER_WINDOW) {
    return res.status(429).send('Too many tile requests');
  }
  next();
}

function parseTileCoord(value, maxDigits) {
  if (!new RegExp(`^\\d{1,${maxDigits}}$`).test(value)) return null;
  return Number(value);
}

app.use(securityHeaders);
app.use(express.static(path.join(__dirname, 'public')));

app.get('/tiles/:z/:x/:y.png', tileRateLimit, async (req, res) => {
  const z = parseTileCoord(req.params.z, 2);
  const x = parseTileCoord(req.params.x, 7);
  const y = parseTileCoord(req.params.y, 7);

  // Leaflet uses 512px tiles with zoomOffset -1, so tile z can be 0.
  if (z === null || x === null || y === null || z > 18) {
    return res.status(400).send('Bad tile');
  }
  const maxIndex = 2 ** z;
  if (x >= maxIndex || y >= maxIndex) {
    return res.status(400).send('Bad tile');
  }
  if (!MAP_TILE_TOKEN) {
    return res.status(503).send('Map tiles are not configured');
  }

  const tileUrl = `https://api.maptiler.com/maps/aquarelle/${z}/${x}/${y}.png?key=${MAP_TILE_TOKEN}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TILE_FETCH_TIMEOUT_MS);
  const abortIfClientGone = () => {
    if (!res.writableEnded) controller.abort();
  };
  res.on('close', abortIfClientGone);

  try {
    const response = await fetch(tileUrl, { signal: controller.signal });
    if (!response.ok) {
      return res.status(response.status).send('Tile not found');
    }

    res.set('Content-Type', 'image/png');
    res.set('Cache-Control', 'public, max-age=86400');

    const stream = Readable.fromWeb(response.body);
    stream.on('error', () => {
      if (!res.headersSent) res.status(502).send('Error fetching tile');
      else res.destroy();
    });
    res.on('close', () => stream.destroy());
    stream.pipe(res);
  } catch (err) {
    if (res.headersSent || res.writableEnded) {
      res.destroy();
      return;
    }
    if (err && err.name === 'AbortError') {
      return res.status(504).send('Tile request timed out');
    }
    console.error('Error fetching tile');
    res.status(500).send('Error fetching tile');
  } finally {
    clearTimeout(timeout);
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'map.html'));
});

app.get('/inventory', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'inventory.html'));
});

app.get('/resume', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'assets/docs/resume.pdf'));
});

app.listen(port, () => {
  console.log(`Log Pose listening on port ${port}`);
});
