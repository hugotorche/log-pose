const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;
const { Readable } = require('stream');

// Serve static files from "public" folder
app.use(express.static(path.join(__dirname, 'public')));

const MAP_TILE_TOKEN = process.env.MAP_TILE_TOKEN;

app.get('/tiles/:z/:x/:y.png', async (req, res) => {
  const { z, x, y } = req.params;
  if (!/^\d+$/.test(z) || !/^\d+$/.test(x) || !/^\d+$/.test(y)) {
    return res.status(400).send('Bad tile');
  }
  if (!MAP_TILE_TOKEN) {
    return res.status(503).send('Map tiles are not configured');
  }
  // MapTiler's default raster tile is 512px. The /256/ path is the soft one.
  // Leaflet is already set to tileSize 512 and zoomOffset -1.
  const tileUrl = `https://api.maptiler.com/maps/aquarelle/${z}/${x}/${y}.png?key=${MAP_TILE_TOKEN}`;
  try {
    const response = await fetch(tileUrl);
    if (!response.ok) {
      return res.status(response.status).send('Tile not found');
    }
    res.set('Content-Type', 'image/png');
    res.set('Cache-Control', 'public, max-age=86400');
    Readable.fromWeb(response.body).pipe(res);
  } catch (err) {
    console.error('Error fetching tile');
    res.status(500).send('Error fetching tile');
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
  console.log(`Example app listening at http://localhost:${port}`);
});