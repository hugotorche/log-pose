class ExpeditionMap {
    constructor() {
      this.map = null;
      this.routeLayer = null;
      this.markersLayer = null;
      this.currentLocationMarker = null;
      this.locations = [
        {
            id: "bordeaux",
            name: "Bordeaux, France",
            coordinates: [44.841225, -0.5800364],
            status: "completed",
            description: "Journey begins in the port city of Bordeaux, famous for its wine and maritime history. Here I was born and completed all my education until the last years of graduate school. Most of my free time was spent playing tennis.",
            startDate: "2016-09-01",
            endDate: "2020-06-30",
            highlights: ["❣️ Rue des Remparts / Librairie Mollat", "🎾 Best Tennis Ranking: 15", "📖 DCG obtained (Accounting National Diploma)"],
            photo: "/assets/images/map/bordeaux.jpg",
            detailedNote: ""
        },
        {
            id: "paris",
            name: "Paris, France",
            coordinates: [48.8534951, 2.3483915],
            status: "completed",
            description: "Passing through the capital of France, I will never get tired of its architecture. For the first time, I moved to Paris to work for 6 months at Chanel. A transformative experience that shaped the end of my studies and guided me towards IT.",
            startDate: "2020-07-01",
            endDate: "2020-12-31",
            highlights: ["❣️ Place de la Madeleine / Les Madeleines", "🏃 Sine Qua Non Run", "📖 IBM Data Science Coursera Certificate"],
            photo: "/assets/images/map/chanel.jpg",
            detailedNote: "We had the opportunity to visit Chanel’s flagship store with the other interns. Located just next to our office in Madeleine, the visit was very interesting and gave us a closer look at the brand’s universe. It was a great reminder of why Paris is a reference for women’s fashion."
        },
        {
            id: "copenhagen",
            name: "Copenhagen, Denmark",
            coordinates: [55.6867243, 12.5700724],
            status: "completed",
            description: "International Exchange in the capital of Denmark, Copenhagen in late summer is certainly one of the best things on earth. I enjoyed everything from the courses at Copenhagen Business School to the road trip in all of Scandinavia.",
            startDate: "2021-09-01",
            endDate: "2021-12-31",
            highlights: [ "❣️ Frederiksberg & Nørrebro", "🎢 Tivoli Gardens", "🏃 Copenhagen Half Marathon 2021", "📖 Maximum grade on all CBS courses"],
            photo: "/assets/images/map/lapland.jpg",
            detailedNote: "During the semester we took a trip to Lapland with fiends from the dorm. This travel was unbelievable from beginning to end. It came the time when we saw the Auroras, this time they were highly visible, unlike the previous night. Everybody was screaming, we were full of happiness."
        },
        {
            id: "geneva",
            name: "Geneva, Switzerland",
            coordinates: [46.2017559, 6.1466014],
            status: "current",
            description: "Currently exploring Switzerland with a significant experience at L'Occitane Group. I could spend my whole life on a Swiss train. I would keep looking at Lake Leman, waiting to arrive at the bottom of the Ski slopes.",
            startDate: "2022-01-01",
            endDate: "-",
            highlights: [ "❣️ The small streets of Carouge", "🍃 Parc des Bastions & the giant Chess boards", "♟️ +1800 elo chess.com", "🧗 Started indoor Bouldering"],
            photo: "/assets/images/map/geneva.jpg",
            detailedNote: ""
        },
        {
            id: "tokyo",
            name: "Tokyo, Japan",
            coordinates: [35.6768601, 139.7638947],
            status: "completed",
            description: "I spent six months in Japan, a country that left a deep impression on me. Most of that time was devoted to a short-term data assignment for L’Occitane. In parallel, I studied Japanese and passed the JLPT N4. The beauty of the trees there still stays with me, and I hope to see them again.",
            startDate: "2024-03-01",
            endDate: "2024-08-31",
            highlights: [ "❣️ Likurakumano Shrine", "👷 Chiyoda-ku (千代田区)", "📖 Passed JLPT N4", "👘 Shimo-Kitazawa (下北沢)"],
            photo: "/assets/images/map/matsumoto.jpg",
            detailedNote: "I’m drawn to the region between Tokyo and Kyoto: the rural landscapes framed by mountains, the shores of Lake Biwa bathed in the colors of forest and sunlight, and the city of Gifu with Nobunaga’s historic castle. After experiencing this, returning to Tokyo no longer holds the same appeal."
        },
        {
            id: "saopaulo",
            name: "São Paulo, Brazil",
            coordinates: [-23.533773, -46.625290],
            status: "completed",
            description: "Navigating to Brazil and São Paulo for a three-month professional mission for L’Occitane en Provence and L’Occitane au Brésil. Everything here is about expression, the nature is luxurious and the people are kind-hearted. This place gives me the desire to live more.",
            startDate: "2026-05-01",
            endDate: "2026-08-31",
            highlights: [ "❣️ Paróquia Nossa Senhora do Brasil", "👷 Vila Cruzeiro", "👘 Avenida Paulista", "🎾 Playing Tennis at Parque Ibirapuera"],
            photo: "/assets/images/map/rioipanema.jpg",
            detailedNote: "During my stay, I had the chance to spend two long weekends in Rio de Janeiro. It is one of the most beautiful places I have ever seen. I felt an incredible sense of peace and alignment there. I enjoyed everything, from the astonishing nature to the local flea markets (feiras)."
        }
      ];
      this.routes = [
        { from: "bordeaux", to: "paris", type: "unidirectional" },
        { from: "paris", to: "copenhagen", type: "unidirectional" },
        { from: "copenhagen", to: "geneva", type: "unidirectional" },
        { from: "geneva", to: "tokyo", type: "bidirectional" },
        { from: "geneva", to: "saopaulo", type: "bidirectional" }
      ];

      this.legendItems = [
        {
          icon: `
            <svg width="20" height="20" viewBox="0 0 20 20" style="display:inline;vertical-align:middle">
              <circle cx="10" cy="10" r="8" fill="#96705B" stroke="#fff" stroke-width="4"/>
            </svg>`,
          label: "Location Lived in"
        },
        {
          icon: `
<svg width="27" height="18" viewBox="0 0 27 18" style="display:inline;vertical-align:middle">
  <line x1="2" y1="9" x2="15" y2="9" stroke="#a7a7a7" stroke-width="2" stroke-dasharray="5 3 5 2"/>
  <polygon points="17,2 25,9 17,14 21,9" fill="#413f41"/>
</svg>`,
          label: "Route Direction"
        },
        {
          icon: `<span style="font-size:8px;">🟣</span>`,
          label: "Explorations"
        },
        {
          icon: "🌍",
          label: "Reset view"
        }
      ];      
      this.markers = [];
      this.init();
    }
  
    init() {
      this.initializeMap();
      this.createLayers();
      this.addMarkers();
      this.addBearnMarker();
      this.addVaudMarker();
      this.addIcons();
      this.addCurvedRoutesAndArrows();
      this.populateLegend();
      this.addMapControls();
      this.setupDetailedLogModal();
      this.startAnimations();

      // Fit map to show all locations
      setTimeout(() => {
        this.resetMapView();
      }, 1000);
    }
  
    initializeMap() {
      this.map = L.map('map', { attributionControl: false }).setView([48, 17], 3.2);
      L.tileLayer('/tiles/{z}/{x}/{y}.png', {
        tileSize: 512,
        zoomOffset: -1,
        minZoom: 1,
        attribution: "\u003ca href=\"https://www.maptiler.com/copyright/\" target=\"_blank\"\u003e\u0026copy; MapTiler\u003c/a\u003e \u003ca href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\"\u003e\u0026copy; OpenStreetMap contributors\u003c/a\u003e",
        crossOrigin: true
    }).addTo(this.map);

    // Tint the tiles only. A filter on the whole map softens markers and routes.
    this.map.getPane('tilePane').style.filter = 'sepia(15%) brightness(0.75)';
    if (window.ResizeObserver) {
      const observer = new ResizeObserver(() => this.map.invalidateSize());
      observer.observe(this.map.getContainer());
    }
    this.map.createPane('markerPane');
    this.map.getPane('markerPane').style.zIndex = 650;
    this.map.createPane('arrowPane');
    this.map.getPane('arrowPane').style.zIndex = 600;
    this.map.createPane('iconPane');
    this.map.getPane('iconPane').style.zIndex = 550;
    }
  
    createLayers() {
      this.routeLayer = L.layerGroup().addTo(this.map);
      this.markersLayer = L.layerGroup().addTo(this.map);
    }

    // Shared markup for a location's info (name, status, description, dates, highlights).
    // Used by both the map popup and the "Detailed Log" modal to avoid duplicating it twice.
    createLocationDetailsHTML(location) {
        const statusClass = ['current', 'completed', 'planned'].includes(location.status)
            ? location.status
            : 'completed';
        const statusText = location.status === 'current' ? 'Currently Here' :
                          location.status === 'completed' ? 'Journey Complete' : 'Planned Visit';

        return `
            <h3 class="popup-title">${escapeHtml(location.name)}</h3>
            <div class="popup-status ${statusClass}">${statusText}</div>
            <p class="popup-description">${escapeHtml(location.description)}</p>
            <div class="popup-dates">
                <strong>Arrival:</strong> ${escapeHtml(location.startDate)}<br>
                <strong>Departure:</strong> ${escapeHtml(location.endDate)}
            </div>
            <div class="popup-highlights">
                <br>
                <h4>🌟 Highlights</h4>
                <ul>
                    ${location.highlights.map(highlight => `<li>${escapeHtml(highlight)}</li>`).join('')}
                </ul>
            </div>
        `;
    }

    createPopupContent(location) {
        return `
            <div class="expedition-popup">
                ${this.createLocationDetailsHTML(location)}
                <button class="popup-button" type="button" data-location-id="${escapeHtml(location.id)}">
                    📖 View Detailed Log
                </button>
            </div>
        `;
    }

    // Detailed Log = same info as the popup, plus a photo and a longer personal
    // note when they're filled in. Both are optional so nothing breaks/looks
    // half-empty while photos/notes are still being added per location.
    createDetailedLogHTML(location) {
        const photoUrl = safeAssetUrl(location.photo);
        const photoHTML = photoUrl
            ? `<img class="detailed-log-photo" src="${escapeHtml(photoUrl)}" alt="${escapeHtml(location.name)}">`
            : '';
        const noteHTML = location.detailedNote
            ? `
                <div class="popup-highlights">
                    <h4>📝 Discovery</h4>
                    <p class="popup-description">${escapeHtml(location.detailedNote)}</p>
                </div>`
            : '';

        return `
            ${this.createLocationDetailsHTML(location)}
            ${noteHTML}
            ${photoHTML}
        `;
    }

    // Visible marker stays 20px. On a touch screen the hit box grows to 44px
    // so a fingertip can land on it; desktop clicks keep the original size.
    markerIcon(innerHtml, visualSize = 20) {
        const coarse = window.matchMedia('(pointer: coarse)').matches;
        const hit = coarse ? Math.max(visualSize, 44) : visualSize;
        const offset = (hit - visualSize) / 2;
        return L.divIcon({
            className: 'expedition-marker',
            iconSize: [hit, hit],
            iconAnchor: [hit / 2, hit / 2],
            html: `
                <div style="position:relative;width:${hit}px;height:${hit}px;">
                    <div style="position:absolute;top:${offset}px;left:${offset}px;width:${visualSize}px;height:${visualSize}px;">
                        ${innerHtml}
                    </div>
                </div>
            `
        });
    }

    popupOptions() {
        const phone = window.innerWidth <= 720;
        // Leave the zoom control's column clear so the card isn't tucked under it.
        const sidePad = phone ? 68 : 24;
        const maxWidth = phone ? Math.min(280, Math.max(200, window.innerWidth - sidePad - 28)) : 320;
        return {
            maxWidth,
            autoPan: true,
            autoPanPaddingTopLeft: L.point(sidePad, 16),
            autoPanPaddingBottomRight: L.point(16, 16),
            className: 'expedition-popup-wrapper'
        };
    }
  
    addMarkers() {
      for (const loc of this.locations) {
        const color = loc.status === "current" ? "#AB8476" : "#96705B";
        const pulseHTML = loc.status === 'current' ?
            `<div class="marker-pulse" style="
                position: absolute;
                top: -12%;
                left: -12%;
                transform: translate(-50%, -50%);
                width: 25px;
                height: 25px;
                background: rgba(98, 71, 171, 0.3);
                border-radius: 50%;
                animation: pulseShadow 2s infinite ease-in-out;
                z-index: 1;
            "></div>` : '';

        const marker = L.marker(loc.coordinates, {
          icon: this.markerIcon(`
                <div style="position: relative; width: 20px; height: 20px;">
                    ${pulseHTML}
                    <div style="
                        width: 20px;
                        height: 20px;
                        background: ${color};
                        border: 4px solid #fff;
                        border-radius: 50%;
                        box-shadow:0 0 12px #1a1423c0;
                        cursor: pointer;
                    "></div>
                </div>
            `), pane: 'markerPane'
        });

        marker.bindPopup(this.createPopupContent(loc), this.popupOptions());
        marker.on('popupopen', () => {
            const popupEl = marker.getPopup() && marker.getPopup().getElement();
            const button = popupEl && popupEl.querySelector('.popup-button');
            if (button) {
                button.addEventListener('click', () => this.viewDetails(loc.id));
            }
        });
        marker.locationId = loc.id;
        marker.addTo(this.markersLayer);
        this.markers.push(marker);

        // Store reference for current location
        if (loc.status === 'current') {
            this.currentLocationMarker = marker;
        }

        // Add click event for enhanced interaction
        marker.on('click', (e) => {
            this.onMarkerClick(loc, e);
        });
      }
    }

    // Béarn marker (Pau) connected to Bordeaux with a dashed line and no arrow
    // Shows up after "Focus Occitanie" zoom
    addBearnMarker() {
        const bordeauxMarker = this.markers.find(m => m.locationId === 'bordeaux');
        const bordeauxCoords = this.locations.find(l => l.id === 'bordeaux').coordinates;
        const bearnCoords = [43.2951, -0.3708]; // Pau, Béarn

        const bearnMarker = L.marker(bearnCoords, {
            icon: this.markerIcon(`<div style="width:20px;height:20px;background:#96705B;border:4px solid #fff;border-radius:50%;box-shadow:0 0 12px #1a1423c0;"></div>`),
            pane: 'markerPane'
        }).bindPopup('<div class="expedition-popup"><h3 class="popup-title">Béarn</h3><p class="popup-description">Pau, at the foot of the Pyrénées — the view of the snow-capped range from the Boulevard des Pyrénées never gets old.</p></div>', this.popupOptions());
        bearnMarker.addTo(this.markersLayer);

        const connectorLine = L.polyline([bordeauxCoords, bearnCoords], {
            color: "#1A1423",
            weight: 2.5,
            dashArray: "2 10",
            opacity: 0.50
        });

        if (!bordeauxMarker) return;

        const mergedCoords = [44.6167, -0.5333]; // Saucats — sits between Bordeaux and Béarn
        const mergedMarker = L.marker(mergedCoords, {
            icon: this.markerIcon(`<div style="position:relative;width:20px;height:20px;background:#fff;border-radius:50%;box-shadow:0 0 12px #1a1423c0;">
                    <span style="position:absolute;top:3.5px;left:3.5px;width:7px;height:7px;background:#96705B;border-radius:50%;"></span>
                    <span style="position:absolute;bottom:3.5px;right:3.5px;width:7px;height:7px;background:#96705B;border-radius:50%;"></span>
                </div>`),
            pane: 'markerPane'
        }).bindPopup('<div class="expedition-popup"><h3 class="popup-title">Bordeaux & Béarn</h3><p class="popup-description">Home turf, from the port city of Bordeaux to the Pyrénées foothills of Béarn. Zoom in to tell them apart.</p></div>', this.popupOptions());

        const MERGE_BELOW_ZOOM = 7;
        const updateMerge = () => {
            const shouldMerge = this.map.getZoom() < MERGE_BELOW_ZOOM;
            if (shouldMerge) {
                this.map.removeLayer(bordeauxMarker);
                this.map.removeLayer(bearnMarker);
                if (!this.map.hasLayer(mergedMarker)) mergedMarker.addTo(this.map);
                if (this.routeLayer.hasLayer(connectorLine)) this.routeLayer.removeLayer(connectorLine);
            } else {
                this.map.removeLayer(mergedMarker);
                if (!this.map.hasLayer(bordeauxMarker)) bordeauxMarker.addTo(this.map);
                if (!this.map.hasLayer(bearnMarker)) bearnMarker.addTo(this.map);
                if (!this.routeLayer.hasLayer(connectorLine)) connectorLine.addTo(this.routeLayer);
            }
            // The Bordeaux→Paris route always starts from whichever point is
            // currently visible for Bordeaux: the merged blob (at Saucats) when
            // folded, the real Bordeaux marker once unfolded.
            this.updateBordeauxParisRoute(shouldMerge ? mergedCoords : bordeauxCoords);
        };

        this.map.on('zoomend', updateMerge);
        updateMerge();
    }

    // Vaud marker connected to Geneva with a dashed line and no arrow
    // Shows up after "Focus Occitanie" zoom, same merge logic as addBearnMarker()
    addVaudMarker() {
        const genevaMarker = this.markers.find(m => m.locationId === 'geneva');
        const genevaCoords = this.locations.find(l => l.id === 'geneva').coordinates;
        const vaudCoords = [46.514, 6.565]; // Lausanne / Morges area, Vaud, Switzerland

        const vaudMarker = L.marker(vaudCoords, {
            icon: this.markerIcon(`
                    <div style="position: relative; width: 20px; height: 20px;">
                        <div class="marker-pulse" style="
                            position: absolute;
                            top: -12%;
                            left: -12%;
                            transform: translate(-50%, -50%);
                            width: 25px;
                            height: 25px;
                            background: rgba(98, 71, 171, 0.3);
                            border-radius: 50%;
                            z-index: 1;
                        "></div>
                        <div style="
                            width: 20px;
                            height: 20px;
                            background: #AB8476;
                            border: 4px solid #fff;
                            border-radius: 50%;
                            box-shadow:0 0 12px #1a1423c0;
                            cursor: pointer;
                        "></div>
                    </div>
                `),
            pane: 'markerPane'
        }).bindPopup('<div class="expedition-popup"><h3 class="popup-title">Vaud</h3><p class="popup-description">Along the shores of Lake Léman past Geneva, where the vineyards of Lavaux climb the hillsides and Lausanne\'s old town looks out over the water.</p></div>', this.popupOptions());
        vaudMarker.addTo(this.markersLayer);

        const connectorLine = L.polyline([genevaCoords, vaudCoords], {
            color: "#1A1423",
            weight: 2.5,
            dashArray: "2 10",
            opacity: 0.50
        });

        if (!genevaMarker) return;

        const midpoint = [
            (genevaCoords[0] + vaudCoords[0]) / 2,
            (genevaCoords[1] + vaudCoords[1]) / 2
        ];
        const mergedMarker = L.marker(midpoint, {
            icon: this.markerIcon(`
                    <div style="position: relative; width: 20px; height: 20px;">
                        <div class="marker-pulse" style="
                            position: absolute;
                            top: -12%;
                            left: -12%;
                            transform: translate(-50%, -50%);
                            width: 25px;
                            height: 25px;
                            background: rgba(98, 71, 171, 0.3);
                            border-radius: 50%;
                            z-index: 1;
                        "></div>
                        <div style="position:relative;width:20px;height:20px;background:#fff;border-radius:50%;box-shadow:0 0 12px #1a1423c0;">
                            <span style="position:absolute;top:3.5px;left:3.5px;width:7px;height:7px;background:#AB8476;border-radius:50%;"></span>
                            <span style="position:absolute;bottom:3.5px;right:3.5px;width:7px;height:7px;background:#AB8476;border-radius:50%;"></span>
                        </div>
                    </div>
                `),
            pane: 'markerPane'
        }).bindPopup('<div class="expedition-popup"><h3 class="popup-title">Geneva & Vaud</h3><p class="popup-description">Two neighbouring cantons along Lake Léman. Zoom in to tell them apart.</p></div>', this.popupOptions());

        const MERGE_BELOW_ZOOM = 7;
        const updateMerge = () => {
            const shouldMerge = this.map.getZoom() < MERGE_BELOW_ZOOM;
            if (shouldMerge) {
                this.map.removeLayer(genevaMarker);
                this.map.removeLayer(vaudMarker);
                if (!this.map.hasLayer(mergedMarker)) mergedMarker.addTo(this.map);
                if (this.routeLayer.hasLayer(connectorLine)) this.routeLayer.removeLayer(connectorLine);
            } else {
                this.map.removeLayer(mergedMarker);
                if (!this.map.hasLayer(genevaMarker)) genevaMarker.addTo(this.map);
                if (!this.map.hasLayer(vaudMarker)) vaudMarker.addTo(this.map);
                if (!this.routeLayer.hasLayer(connectorLine)) connectorLine.addTo(this.routeLayer);
            }
        };

        this.map.on('zoomend', updateMerge);
        updateMerge();
    }

    addIcons() {
      const cityPopCoords = [
          [46.94809, 7.44744],         // Bern, Switzerland
          [47.37445, 8.54104],         // Zurich, Switzerland
          [46.00368, 8.95105],         // Lugano, Switzerland
          [45.91600, 6.13300],         // Annecy, France
          [45.76342, 4.83428],         // Lyon, France
          [59.91333, 10.73897],        // Oslo, Norway
          [60.391263, 5.322054],       // Bergen, Norway
          [55.64152, 12.08035],        // Roskilde, Denmark
          [59.334591, 18.063240],      // Stockholm, Sweden
          [60.192059, 24.945831],      // Helsinki, Finland
          [59.436962, 24.753574],      // Tallinn, Estonia
          [35.011665, 135.768326],     // Kyoto, Japan
          [34.672314, 135.484802],     // Osaka, Japan
          [35.183334, 136.899994],     // Nagoya, Japan
          [50.073658, 14.418540],      // Prague, Czech Republic
          [37.5665, 126.9780],         // Seoul, South Korea
          [41.3874, 2.1686],           // Barcelona, Spain
          [51.5072, -0.1276],          // London, UK
          [53.3498, -6.2603],          // Dublin, Ireland
          [41.9028, 12.4964],          // Roma, Italy
          [42.9065518,-0.720481],      // Laruns, France
          [68.4059, 18.6836],          // Björkliden, Sweden
          [68.4385, 17.4273],          // Narvik, Norway
          [33.9390665,136.182737],     // Nigishima, Japan
          [35.4526128,139.4302524],    // Yokohama, Japan
          [43.6701553,-1.4299441],     // Hossegor, France
          [45.6343354,-1.0538619],     // Royan, France
          [43.8896602,1.695105],       // Lisle sur Tarn, France
          [49.6558436,0.5157681],      // Hattenville, France
          [44.8653966,15.579437],      // Plitvices Lakes, Croatia
          [-22.9068467, -43.1728965]   // Rio de Janeiro, Brazil
      ];

      cityPopCoords.forEach(([lat, lng]) => {
        const triangleSvg = `
          <svg width="8" height="8" viewBox="0 0 8 8">
            <polygon points="4,1 7,7 1,7" fill="#a38023"/>
          </svg>
        `;
      
        const cityPopIcon = L.marker([lat, lng], {
          icon: L.divIcon({
            className: 'city-pop-icon',
            html: `<span>🟣</span>`,
            iconSize: [3, 3],
            iconAnchor: [1.5, 1.5]
          }),
          pane: 'iconPane'
        }).addTo(this.map);
      });
    }

    addCurvedRoutesAndArrows() {
      const plainArrowSvg = `
        <svg width="14" height="14" viewBox="0 0 14 14">
          <polygon points="3,2 13,8 3,14 7,8" fill="#1A1423"/>
        </svg>`;
  
      for (const route of this.routes) {
        // Bordeaux→Paris is drawn dynamically by updateBordeauxParisRoute() so it
        // can re-anchor to the Bordeaux & Béarn merged point when folded.
        if (route.from === "bordeaux" && route.to === "paris") continue;

        const start = this.locations.find(l => l.id === route.from).coordinates;
        const end = this.locations.find(l => l.id === route.to).coordinates;

        let curveFactor = 0.19; // default
        if ((route.from === "paris" && route.to === "copenhagen") || 
            (route.from === "copenhagen" && route.to === "paris")) {
            curveFactor = 0.30; // more curve for Paris-Copenhagen
        } else if ((route.from === "copenhagen" && route.to === "geneva") || 
                  (route.from === "geneva" && route.to === "copenhagen")) {
            curveFactor = 0.30; // more curve for Copenhagen-Geneva
        } else if ((route.from === "geneva" && route.to === "saopaulo")) {
            curveFactor = -0.10; // more curve for Copenhagen-Geneva
        }
        const ctrl = this.computeCurveControlPoint(start, end, curveFactor);
        const curvePts = this.bezierPoints(start, ctrl, end, 40);
  
        // Route line: #1A1423
        L.polyline(curvePts, {
          color: "#1A1423",
          weight: 2.5,
          dashArray: "2 10",
          opacity: 0.50
        }).addTo(this.routeLayer);
  
        if (route.type === "bidirectional") {
          // Arrow towards "to" (forward): t = 0.30
          this.drawArrowOnCurve(curvePts, plainArrowSvg, 0.30);
          // Arrow towards "from" (reverse): t = 0.30 on reversed curve (= 0.70 on forward)
          this.drawArrowOnCurve(curvePts.slice().reverse(), plainArrowSvg, 0.30);
        } else if (route.from === "paris" && route.to === "copenhagen") {
          this.drawArrowOnCurve(curvePts, plainArrowSvg, 0.62);
        } else if (route.from === "copenhagen" && route.to === "geneva") {
            this.drawArrowOnCurve(curvePts, plainArrowSvg, 0.52);
        } else {
          this.drawArrowOnCurve(curvePts, plainArrowSvg, 0.45);
        }
      }
    }

    // Redraws the Bordeaux→Paris curved route + arrow anchored at bordeauxAnchor,
    // which is either the real Bordeaux marker or the Bordeaux & Béarn merged
    // point, depending on the current fold state. Called once at setup and again
    // every time that fold state changes (see addBearnMarker()).
    updateBordeauxParisRoute(bordeauxAnchor) {
        if (this.bordeauxParisLine) this.routeLayer.removeLayer(this.bordeauxParisLine);
        if (this.bordeauxParisArrow) this.routeLayer.removeLayer(this.bordeauxParisArrow);

        const parisCoords = this.locations.find(l => l.id === 'paris').coordinates;
        const ctrl = this.computeCurveControlPoint(bordeauxAnchor, parisCoords, 0.19);
        const curvePts = this.bezierPoints(bordeauxAnchor, ctrl, parisCoords, 40);

        this.bordeauxParisLine = L.polyline(curvePts, {
            color: "#1A1423",
            weight: 2.5,
            dashArray: "2 10",
            opacity: 0.50
        }).addTo(this.routeLayer);

        const plainArrowSvg = `
            <svg width="14" height="14" viewBox="0 0 14 14">
              <polygon points="3,2 13,8 3,14 7,8" fill="#1A1423"/>
            </svg>`;
        this.bordeauxParisArrow = this.drawArrowOnCurve(curvePts, plainArrowSvg, 0.50); // exactly at midpoint
    }

    computeCurveControlPoint(start, end, factor = 0.15) {
      const lat1 = start[0], lng1 = start[1];
      const lat2 = end[0], lng2 = end[1];
      const midLat = (lat1 + lat2) / 2;
      const midLng = (lng1 + lng2) / 2;
      const dx = lat2 - lat1, dy = lng2 - lng1;
      const norm = Math.sqrt(dx * dx + dy * dy) || 1;
      const perpLat = -dy / norm, perpLng = dx / norm;
      const offset = factor * norm;
      return [midLat + perpLat * offset, midLng + perpLng * offset];
    }
  
    bezierPoints(from, control, to, segments = 40) {
      const pts = [];
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const lat = (1 - t) * (1 - t) * from[0] + 2 * (1 - t) * t * control[0] + t * t * to[0];
        const lng = (1 - t) * (1 - t) * from[1] + 2 * (1 - t) * t * control[1] + t * t * to[1];
        pts.push([lat, lng]);
      }
      return pts;
    }
  
    drawArrowOnCurve(curvePoints, arrowSvg, t = 0.45) {
      const points = curvePoints.map(ll => this.map.latLngToLayerPoint(L.latLng(ll)));
      let totalDist = 0, dists = [0];
      for (let i = 1; i < points.length; i++) {
        totalDist += points[i].distanceTo(points[i - 1]);
        dists.push(totalDist);
      }
      const targetDist = t * totalDist;
      let idx = 0;
      for (; idx < dists.length - 1; idx++) {
        if (dists[idx + 1] >= targetDist) break;
      }
      if (idx >= points.length - 1) idx = points.length - 2;
      const segLen = dists[idx + 1] - dists[idx];
      const segFraction = (targetDist - dists[idx]) / segLen;
      const midPx = points[idx].add(points[idx + 1].subtract(points[idx]).multiplyBy(segFraction));
      const beforePx = points[Math.max(idx - 1, 0)];
      const afterPx = points[Math.min(idx + 2, points.length - 1)];
      const dx = afterPx.x - beforePx.x, dy = afterPx.y - beforePx.y;
      const angle = Math.atan2(dy, dx) * 180 / Math.PI;
      const latlng = this.map.layerPointToLatLng(midPx);
  
      const icon = L.divIcon({
        className: 'route-arrow-icon',
        html: `<div style="transform: rotate(${angle}deg); width:16px; height:16px; display:flex; align-items:center; justify-content:center;">${arrowSvg}</div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });
      return L.marker(latlng, { icon, interactive: false, keyboard: false, pane: 'arrowPane' }).addTo(this.routeLayer);
    }

    populateLegend() {
        const legendContainer = document.getElementById('legendItems');
        if (!legendContainer) return;
        
        // Clear existing content
        legendContainer.innerHTML = '';
        
        this.legendItems.forEach(item => {
            const legendItem = document.createElement('div');
            legendItem.className = 'legend-item';
            legendItem.innerHTML = `
                <span class="legend-icon">${item.icon}</span>
                <span class="legend-label">${escapeHtml(item.label)}</span>
            `;
            legendContainer.appendChild(legendItem);
        });
        
        console.log('Legend populated with', this.legendItems.length, 'items');
    }

    bindMapControl(el, label, action) {
        el.setAttribute('role', 'button');
        el.tabIndex = 0;
        el.title = label;
        el.setAttribute('aria-label', label);
        el.addEventListener('click', action);
        el.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                action();
            }
        });
    }

    addMapControls() {
        const mapContainer = document.getElementById('map');
        if (!mapContainer) return;

        const toolbar = document.createElement('div');
        toolbar.className = 'map-toolbar';
        toolbar.setAttribute('role', 'group');
        toolbar.setAttribute('aria-label', 'Map focus');

        const placeToolbar = () => {
            const stacked = window.innerWidth <= 1024;
            if (stacked) {
                if (toolbar.previousElementSibling !== mapContainer) {
                    mapContainer.after(toolbar);
                }
            } else if (toolbar.parentElement !== mapContainer) {
                mapContainer.appendChild(toolbar);
            }
        };
        placeToolbar();
        window.addEventListener('resize', placeToolbar);

        const occitanieBtn = document.createElement('div');
        occitanieBtn.className = 'map-control-btn occitanie-focus-btn';
        // No Unicode emoji matches the Occitan cross (12-pommel cross of Toulouse),
        // so it's drawn as an inline SVG instead: a plus-shaped body with 3 balls
        // fanned out at the end of each of the 4 arms.
        occitanieBtn.innerHTML = `
            <svg class="control-emoji occitan-cross" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
                <path d="M42,8 H58 V42 H92 V58 H58 V92 H42 V58 H8 V42 H42 Z"/>
                <circle cx="50" cy="6" r="7"/>
                <circle cx="36" cy="15" r="7"/>
                <circle cx="64" cy="15" r="7"/>
                <circle cx="50" cy="94" r="7"/>
                <circle cx="36" cy="85" r="7"/>
                <circle cx="64" cy="85" r="7"/>
                <circle cx="6" cy="50" r="7"/>
                <circle cx="15" cy="36" r="7"/>
                <circle cx="15" cy="64" r="7"/>
                <circle cx="94" cy="50" r="7"/>
                <circle cx="85" cy="36" r="7"/>
                <circle cx="85" cy="64" r="7"/>
            </svg>`;
        this.bindMapControl(occitanieBtn, 'Focus on Occitanie', () => this.focusOccitanie());
        toolbar.appendChild(occitanieBtn);

        const europeBtn = document.createElement('div');
        europeBtn.className = 'map-control-btn europe-focus-btn';
        europeBtn.innerHTML = '<span class="control-emoji" aria-hidden="true">🏰</span>';
        this.bindMapControl(europeBtn, 'Focus on Europe', () => this.focusEurope());
        toolbar.appendChild(europeBtn);

        const compassDiv = document.createElement('div');
        compassDiv.className = 'map-control-btn compass-rose';
        compassDiv.innerHTML = '<span class="control-emoji compass-emoji" aria-hidden="true">🌍</span>';
        this.bindMapControl(compassDiv, 'Reset view', () => this.resetMapView());
        toolbar.appendChild(compassDiv);
    }

    resetMapView() {
        if (this.markers.length > 0) {
            const group = new L.featureGroup(this.markers);
            this.map.fitBounds(group.getBounds().pad(0.1));
        }
    }

    focusEurope() {
        const europeIds = ['bordeaux', 'paris', 'copenhagen', 'geneva'];
        const coords = this.locations
            .filter(loc => europeIds.includes(loc.id))
            .map(loc => loc.coordinates);
        if (coords.length > 0) {
            this.map.fitBounds(L.latLngBounds(coords).pad(0.7));
        }
    }

    focusOccitanie() {
        // No marker sits in Occitanie, so use a fixed geographic box for the
        // French region (roughly Toulouse/Montpellier/Perpignan/Pyrénées) instead
        // of deriving bounds from this.locations like focusEurope() does.
        const occitanieBounds = [
            [42.5, -0.5],
            [46.7, 7.0]
        ];
        this.map.fitBounds(occitanieBounds);
    }

    onMarkerClick(location, event) {
        // Add sparkle effect on click
        this.addSparkleEffect(event.latlng);
        
        // Update journey info if it's the current location
        if (location.status === 'current') {
            this.updateJourneyInfo(location);
        }

        console.log(`Clicked on ${location.name}`);
    }

    addSparkleEffect(latlng) {
        const sparkles = [];
        for (let i = 0; i < 8; i++) {
            const angle = (i * 45) * Math.PI / 180;
            const distance = 0.01;
            const sparkleLatLng = [
                latlng.lat + Math.cos(angle) * distance,
                latlng.lng + Math.sin(angle) * distance
            ];
            
            const sparkle = L.circleMarker(sparkleLatLng, {
                radius: 4,
                color: '#FFD700',
                fillColor: '#FFD700',
                fillOpacity: 1,
                weight: 2,
                opacity: 1
            }).addTo(this.routeLayer);
            
            sparkles.push(sparkle);
        }
        
        // Remove sparkles after animation
        setTimeout(() => {
            sparkles.forEach(sparkle => this.routeLayer.removeLayer(sparkle));
        }, 1500);
    }

    updateJourneyInfo(location) {
        const journeyInfo = document.getElementById('journeyInfo');
        if (journeyInfo) {
            const currentLocationSpan = journeyInfo.querySelector('.current-location span:last-child');
            if (currentLocationSpan) {
                currentLocationSpan.replaceChildren();
                currentLocationSpan.append('Currently in: ');
                const strong = document.createElement('strong');
                strong.textContent = location.name;
                currentLocationSpan.appendChild(strong);
            }
            
            // Add a brief flash effect
            journeyInfo.style.background = 'rgba(25, 25, 112, 0.5)';
            setTimeout(() => {
                journeyInfo.style.background = 'rgba(25, 25, 112, 0.3)';
            }, 200);
        }
    }

    startAnimations() {
        this.startPulsingAnimation();
        this.startRouteGlow();
    }

    startPulsingAnimation() {
        // Ensure current location marker pulses
        if (this.currentLocationMarker) {
            const markerElement = this.currentLocationMarker.getElement();
            if (markerElement) {
                const pulseElement = markerElement.querySelector('.marker-pulse');
                if (pulseElement) {
                    pulseElement.classList.add('pulsing');
                }
            }
        }
    }

    startRouteGlow() {
        // Add subtle glow animation to routes
        setInterval(() => {
            const routeElements = document.querySelectorAll('path[stroke="#FFD700"]');
            routeElements.forEach(element => {
                element.style.filter = 'drop-shadow(0 0 6px #FFD700)';
                setTimeout(() => {
                    element.style.filter = 'drop-shadow(0 0 3px #FFD700)';
                }, 1000);
            });
        }, 3000);
    }

    // Public method for viewing details (called from popup buttons)
    viewDetails(locationId) {
        const location = this.locations.find(loc => loc.id === locationId);
        if (location) {
            this.openDetailedLog(location);
        }
    }

    setupDetailedLogModal() {
        const modal = document.getElementById('detailedLogModal');
        if (!modal) return;

        modal.querySelectorAll('[data-close-modal]').forEach(el => {
            el.addEventListener('click', () => this.closeDetailedLog());
        });
    }

    openDetailedLog(location) {
        const modal = document.getElementById('detailedLogModal');
        const body = document.getElementById('detailedLogBody');
        if (!modal || !body) return;

        setHtmlFragment(body, this.createDetailedLogHTML(location));
        const photo = body.querySelector('.detailed-log-photo');
        if (photo) photo.addEventListener('error', () => photo.remove());
        this.map.closePopup();
        modal.hidden = false;
        document.body.classList.add('modal-open');
    }

    closeDetailedLog() {
        const modal = document.getElementById('detailedLogModal');
        if (modal) modal.hidden = true;
        document.body.classList.remove('modal-open');
    }
  }
  
// Initialize map on page load
document.addEventListener("DOMContentLoaded", () => {
    window.expeditionMap = new ExpeditionMap();
    });

// Add keyboard shortcuts for better UX
document.addEventListener('keydown', (e) => {
    if (!expeditionMap) return;

    switch(e.key.toLowerCase()) {
        case 'r':
            expeditionMap.resetMapView();
            break;
        case 'escape':
            expeditionMap.closeDetailedLog();
            expeditionMap.map.closePopup();
            break;
    }
});

// Add window resize handler
window.addEventListener('resize', () => {
    if (expeditionMap && expeditionMap.map) {
        setTimeout(() => {
            expeditionMap.map.invalidateSize();
        }, 100);
    }
});