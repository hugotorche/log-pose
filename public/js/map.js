class ExpeditionMap {
    constructor(places) {
      this.map = null;
      this.routeLayer = null;
      this.markersLayer = null;
      this.currentLocationMarker = null;
      this.locations = places.locations;
      this.routes = places.routes;
      this.neighbors = places.neighbors;
      this.explorations = places.explorations;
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
      this.currentStepIndex = -1;
      this.stepNav = null;
      this.stepNavName = null;
      this.stepNavCity = null;
      this.stepNavCountry = null;
      this.stepNavCount = null;
      this.stepPlayLabel = null;
      this.stepPrevBtn = null;
      this.stepNextBtn = null;
      this.stepPlayBtn = null;
      this.stepMoveToken = 0;
      this.stepPlaying = false;
      this.stepPlayTimer = null;
      this.stepPlayDwellMs = 7000;
      this.stepSwipeStartX = 0;
      this.stepSwipeStartY = 0;
      this.stepSwipeTracking = false;
      this.stepSwipeConsumed = false;
      this.stepSwipeMinPx = 48;
      this.init();
    }

    init() {
      this.initializeMap();
      this.createLayers();
      this.addMarkers();
      this.neighbors.forEach((neighbor) => this.addMergedNeighbor(neighbor));
      this.addIcons();
      this.addCurvedRoutesAndArrows();
      this.populateLegend();
      this.addMapControls();
      this.addStepNav();
      this.setupDetailedLogModal();
      this.bindStepRouting();
      this.startPulsingAnimation();

      setTimeout(() => {
        const index = this.stepIndexFromHash();
        if (index >= 0) {
          this.goToStep(index, { updateHash: false });
        } else {
          this.resetMapView();
        }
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

    createSimplePopup(title, description) {
        return `<div class="expedition-popup"><h3 class="popup-title">${escapeHtml(title)}</h3><p class="popup-description">${escapeHtml(description)}</p></div>`;
    }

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

    pulseMarkup() {
        return `<div class="marker-pulse" style="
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
            "></div>`;
    }

    dotMarkup(color, pulse) {
        return `
            <div style="position: relative; width: 20px; height: 20px;">
                ${pulse ? this.pulseMarkup() : ''}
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
        `;
    }

    mergedDotMarkup(color, pulse) {
        return `
            <div style="position: relative; width: 20px; height: 20px;">
                ${pulse ? this.pulseMarkup() : ''}
                <div style="position:relative;width:20px;height:20px;background:#fff;border-radius:50%;box-shadow:0 0 12px #1a1423c0;">
                    <span style="position:absolute;top:3.5px;left:3.5px;width:7px;height:7px;background:${color};border-radius:50%;"></span>
                    <span style="position:absolute;bottom:3.5px;right:3.5px;width:7px;height:7px;background:${color};border-radius:50%;"></span>
                </div>
            </div>
        `;
    }

    popupOptions() {
        const phone = window.innerWidth <= 720;
        const desktop = window.innerWidth > 1024;
        const sidePad = phone ? 68 : 24;
        const bottomPad = desktop ? 88 : 16;
        const maxWidth = phone ? Math.min(280, Math.max(200, window.innerWidth - sidePad - 28)) : 320;
        return {
            maxWidth,
            autoPan: true,
            autoPanPaddingTopLeft: L.point(sidePad, 16),
            autoPanPaddingBottomRight: L.point(16, bottomPad),
            className: 'expedition-popup-wrapper'
        };
    }

    bindPopupDetails(marker, location) {
        marker.bindPopup(this.createPopupContent(location), this.popupOptions());
        marker.on('popupopen', () => {
            const popupEl = marker.getPopup() && marker.getPopup().getElement();
            const button = popupEl && popupEl.querySelector('.popup-button');
            if (button) {
                button.addEventListener('click', () => this.viewDetails(location.id));
            }
        });
    }

    addMarkers() {
      for (const loc of this.locations) {
        const color = loc.status === "current" ? "#AB8476" : "#96705B";
        const marker = L.marker(loc.coordinates, {
          icon: this.markerIcon(this.dotMarkup(color, loc.status === 'current')),
          pane: 'markerPane'
        });

        this.bindPopupDetails(marker, loc);
        marker.locationId = loc.id;
        marker.addTo(this.markersLayer);
        this.markers.push(marker);

        if (loc.status === 'current') {
            this.currentLocationMarker = marker;
        }

        marker.on('click', (e) => {
            this.pauseStepPlay();
            this.onMarkerClick(loc, e);
            const index = this.locations.findIndex((item) => item.id === loc.id);
            if (index >= 0) this.setCurrentStep(index);
        });
      }
    }

    addMergedNeighbor(neighbor) {
        const parentMarker = this.markers.find(m => m.locationId === neighbor.parentId);
        const parent = this.locations.find(l => l.id === neighbor.parentId);
        if (!parentMarker || !parent) return;

        const parentCoords = parent.coordinates;
        const neighborMarker = L.marker(neighbor.coordinates, {
            icon: this.markerIcon(this.dotMarkup(neighbor.color, neighbor.pulse)),
            pane: 'markerPane'
        }).bindPopup(this.createSimplePopup(neighbor.neighborTitle, neighbor.neighborDescription), this.popupOptions());
        neighborMarker.addTo(this.markersLayer);

        const connectorLine = L.polyline([parentCoords, neighbor.coordinates], {
            color: "#1A1423",
            weight: 2.5,
            dashArray: "2 10",
            opacity: 0.50
        });

        const mergedCoords = neighbor.mergedCoordinates || [
            (parentCoords[0] + neighbor.coordinates[0]) / 2,
            (parentCoords[1] + neighbor.coordinates[1]) / 2
        ];
        const mergedMarker = L.marker(mergedCoords, {
            icon: this.markerIcon(this.mergedDotMarkup(neighbor.color, neighbor.pulse)),
            pane: 'markerPane'
        }).bindPopup(this.createSimplePopup(neighbor.mergedTitle, neighbor.mergedDescription), this.popupOptions());

        const updateMerge = () => {
            const shouldMerge = this.map.getZoom() < neighbor.mergeBelowZoom;
            if (shouldMerge) {
                this.map.removeLayer(parentMarker);
                this.map.removeLayer(neighborMarker);
                if (!this.map.hasLayer(mergedMarker)) mergedMarker.addTo(this.map);
                if (this.routeLayer.hasLayer(connectorLine)) this.routeLayer.removeLayer(connectorLine);
            } else {
                this.map.removeLayer(mergedMarker);
                if (!this.map.hasLayer(parentMarker)) parentMarker.addTo(this.map);
                if (!this.map.hasLayer(neighborMarker)) neighborMarker.addTo(this.map);
                if (!this.routeLayer.hasLayer(connectorLine)) connectorLine.addTo(this.routeLayer);
            }
            if (neighbor.reanchorBordeauxParis) {
                this.updateBordeauxParisRoute(shouldMerge ? mergedCoords : parentCoords);
            }
        };

        this.map.on('zoomend', updateMerge);
        updateMerge();
    }

    addIcons() {
      this.explorations.forEach(([lat, lng]) => {
        L.marker([lat, lng], {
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
        if (route.from === "bordeaux" && route.to === "paris") continue;

        const start = this.locations.find(l => l.id === route.from).coordinates;
        const end = this.locations.find(l => l.id === route.to).coordinates;

        let curveFactor = 0.19;
        if ((route.from === "paris" && route.to === "copenhagen") ||
            (route.from === "copenhagen" && route.to === "paris")) {
            curveFactor = 0.30;
        } else if ((route.from === "copenhagen" && route.to === "geneva") ||
                  (route.from === "geneva" && route.to === "copenhagen")) {
            curveFactor = 0.30;
        } else if ((route.from === "geneva" && route.to === "saopaulo")) {
            curveFactor = -0.10;
        }
        const ctrl = this.computeCurveControlPoint(start, end, curveFactor);
        const curvePts = this.bezierPoints(start, ctrl, end, 40);

        L.polyline(curvePts, {
          color: "#1A1423",
          weight: 2.5,
          dashArray: "2 10",
          opacity: 0.50
        }).addTo(this.routeLayer);

        if (route.type === "bidirectional") {
          this.drawArrowOnCurve(curvePts, plainArrowSvg, 0.30);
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
        this.bordeauxParisArrow = this.drawArrowOnCurve(curvePts, plainArrowSvg, 0.50);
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

        legendContainer.replaceChildren();

        this.legendItems.forEach(item => {
            const legendItem = document.createElement('div');
            legendItem.className = 'legend-item';
            const icon = document.createElement('span');
            icon.className = 'legend-icon';
            setHtmlFragment(icon, item.icon);
            const label = document.createElement('span');
            label.className = 'legend-label';
            label.textContent = item.label;
            legendItem.append(icon, label);
            legendContainer.appendChild(legendItem);
        });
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

    addStepNav() {
        const mapContainer = document.getElementById('map');
        if (!mapContainer) return;

        const nav = document.createElement('nav');
        nav.className = 'step-nav';
        nav.setAttribute('aria-label', 'Journey steps');
        L.DomEvent.disableClickPropagation(nav);
        L.DomEvent.disableScrollPropagation(nav);

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'step-nav-btn';
        prevBtn.textContent = 'Previous';
        prevBtn.addEventListener('click', () => {
            this.pauseStepPlay();
            this.goToPreviousStep();
        });

        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'step-nav-btn step-nav-play-btn';
        playBtn.setAttribute('aria-label', 'Play journey');
        playBtn.innerHTML = `
            <span class="step-nav-play-icon" aria-hidden="true">
                <svg class="step-nav-icon-play" viewBox="0 0 16 16" focusable="false">
                    <polygon points="4,2 14,8 4,14" fill="currentColor"/>
                </svg>
                <svg class="step-nav-icon-pause" viewBox="0 0 16 16" focusable="false">
                    <rect x="3" y="2" width="3.5" height="12" fill="currentColor"/>
                    <rect x="9.5" y="2" width="3.5" height="12" fill="currentColor"/>
                </svg>
            </span>
            <span class="step-nav-play-label">Play</span>`;
        playBtn.addEventListener('click', () => this.toggleStepPlay());

        const status = document.createElement('p');
        status.className = 'step-nav-status';
        status.setAttribute('aria-live', 'polite');

        const count = document.createElement('span');
        count.className = 'step-nav-count';
        const name = document.createElement('span');
        name.className = 'step-nav-name';
        const city = document.createElement('span');
        city.className = 'step-nav-city';
        const country = document.createElement('span');
        country.className = 'step-nav-country';
        name.append(city, country);
        status.append(count, name);

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'step-nav-btn';
        nextBtn.textContent = 'Next';
        nextBtn.addEventListener('click', () => {
            this.pauseStepPlay();
            this.goToNextStep();
        });

        nav.append(playBtn, prevBtn, status, nextBtn);

        const placeStepNav = () => {
            const stacked = window.innerWidth <= 1024;
            if (stacked) {
                if (nav.previousElementSibling !== mapContainer) {
                    mapContainer.after(nav);
                }
            } else if (nav.parentElement !== mapContainer) {
                mapContainer.appendChild(nav);
            }
        };
        placeStepNav();
        window.addEventListener('resize', placeStepNav);

        this.stepNav = nav;
        this.stepNavName = name;
        this.stepNavCity = city;
        this.stepNavCountry = country;
        this.stepNavCount = count;
        this.stepPrevBtn = prevBtn;
        this.stepNextBtn = nextBtn;
        this.stepPlayBtn = playBtn;
        this.stepPlayLabel = playBtn.querySelector('.step-nav-play-label');
        this.bindStepSwipe();
        this.updateStepNav();
    }

    isPhoneStepSwipe() {
        return window.innerWidth <= 720;
    }

    bindStepSwipe() {
        if (!this.stepNav) return;

        this.stepNav.addEventListener('touchstart', (event) => {
            this.stepSwipeConsumed = false;
            if (!this.isPhoneStepSwipe() || event.touches.length !== 1) {
                this.stepSwipeTracking = false;
                return;
            }
            this.stepSwipeTracking = true;
            this.stepSwipeStartX = event.touches[0].clientX;
            this.stepSwipeStartY = event.touches[0].clientY;
        }, { passive: true });

        this.stepNav.addEventListener('touchend', (event) => {
            if (!this.stepSwipeTracking) return;
            this.stepSwipeTracking = false;
            if (!this.isPhoneStepSwipe()) return;

            const touch = event.changedTouches[0];
            if (!touch) return;

            const dx = touch.clientX - this.stepSwipeStartX;
            const dy = touch.clientY - this.stepSwipeStartY;
            const absX = Math.abs(dx);
            const absY = Math.abs(dy);
            if (absX < this.stepSwipeMinPx || absX <= absY) return;

            const goingNext = dx < 0;
            const stepBtn = goingNext ? this.stepNextBtn : this.stepPrevBtn;
            if (!stepBtn || stepBtn.disabled) return;

            this.stepSwipeConsumed = true;
            this.pauseStepPlay();
            if (goingNext) this.goToNextStep();
            else this.goToPreviousStep();
        }, { passive: true });

        this.stepNav.addEventListener('touchcancel', () => {
            this.stepSwipeTracking = false;
        }, { passive: true });

        this.stepNav.addEventListener('click', (event) => {
            if (!this.stepSwipeConsumed) return;
            this.stepSwipeConsumed = false;
            event.preventDefault();
            event.stopPropagation();
        }, true);
    }

    bindStepRouting() {
        window.addEventListener('hashchange', () => this.applyHashStep());
        window.addEventListener('popstate', () => this.applyHashStep());
    }

    applyHashStep() {
        this.pauseStepPlay();
        const index = this.stepIndexFromHash();
        if (index >= 0) {
            if (index !== this.currentStepIndex) {
                this.goToStep(index, { updateHash: false });
            }
            return;
        }
        if (this.currentStepIndex !== -1) {
            this.currentStepIndex = -1;
            this.updateStepNav();
            this.map.closePopup();
            this.resetMapView({ clearStep: false });
        }
    }

    stepIndexFromHash() {
        const raw = (location.hash || '').replace(/^#/, '');
        if (!raw) return -1;
        let id = raw;
        try {
            id = decodeURIComponent(raw);
        } catch (err) {
            return -1;
        }
        return this.locations.findIndex((loc) => loc.id === id);
    }

    setStepHash(id) {
        const base = `${location.pathname}${location.search}`;
        const next = id ? `${base}#${encodeURIComponent(id)}` : base;
        const current = `${location.pathname}${location.search}${location.hash}`;
        if (current !== next) {
            history.pushState({ step: id || null }, '', next);
        }
    }

    setCurrentStep(index, { updateHash = true } = {}) {
        this.currentStepIndex = index;
        this.updateStepNav();
        if (updateHash) {
            const locationStep = this.locations[index];
            this.setStepHash(locationStep ? locationStep.id : null);
        }
    }

    updateStepNav() {
        if (!this.stepNav) return;

        const total = this.locations.length;
        const locationStep = this.locations[this.currentStepIndex];
        if (locationStep) {
            this.stepNavCount.textContent = `${this.currentStepIndex + 1} / ${total}`;
            this.setStepNavPlace(locationStep.name);
        } else {
            this.stepNavCount.textContent = 'Journey';
            this.setStepNavPlace('Overview');
        }

        const atStart = this.currentStepIndex <= 0;
        const atEnd = this.currentStepIndex === total - 1;
        this.stepPrevBtn.disabled = atStart;
        this.stepNextBtn.disabled = atEnd;
        this.stepPrevBtn.setAttribute('aria-disabled', atStart ? 'true' : 'false');
        this.stepNextBtn.setAttribute('aria-disabled', atEnd ? 'true' : 'false');

        if (this.stepPlayBtn) {
            const playDisabled = atEnd && !this.stepPlaying;
            this.stepPlayBtn.disabled = playDisabled;
            this.stepPlayBtn.setAttribute('aria-disabled', playDisabled ? 'true' : 'false');
            this.stepPlayBtn.setAttribute('aria-pressed', this.stepPlaying ? 'true' : 'false');
            this.stepPlayBtn.classList.toggle('is-playing', this.stepPlaying);
            if (this.stepPlayLabel) {
                this.stepPlayLabel.textContent = this.stepPlaying ? 'Pause' : 'Play';
            }
            this.stepPlayBtn.setAttribute('aria-label', this.stepPlaying ? 'Pause journey' : 'Play journey');
        }
    }

    setStepNavPlace(name) {
        const splitAt = name.lastIndexOf(', ');
        if (splitAt === -1) {
            this.stepNavCity.textContent = name;
            this.stepNavCountry.textContent = '';
            return;
        }
        this.stepNavCity.textContent = name.slice(0, splitAt);
        this.stepNavCountry.textContent = name.slice(splitAt + 2);
    }

    toggleStepPlay() {
        if (this.stepPlaying) {
            this.pauseStepPlay();
            return;
        }
        this.startStepPlay();
    }

    startStepPlay() {
        if (this.currentStepIndex === this.locations.length - 1) return;
        this.stepPlaying = true;
        this.updateStepNav();
        if (this.currentStepIndex < 0) {
            this.goToStep(0);
            return;
        }
        this.scheduleStepPlayAdvance();
    }

    pauseStepPlay() {
        if (this.stepPlayTimer) {
            window.clearTimeout(this.stepPlayTimer);
            this.stepPlayTimer = null;
        }
        if (!this.stepPlaying) return;
        this.stepPlaying = false;
        this.updateStepNav();
    }

    scheduleStepPlayAdvance() {
        if (!this.stepPlaying) return;
        if (this.stepPlayTimer) {
            window.clearTimeout(this.stepPlayTimer);
        }
        this.stepPlayTimer = window.setTimeout(() => {
            this.stepPlayTimer = null;
            if (!this.stepPlaying) return;
            if (this.currentStepIndex >= this.locations.length - 1) {
                this.pauseStepPlay();
                return;
            }
            this.goToStep(this.currentStepIndex + 1);
        }, this.stepPlayDwellMs);
    }

    goToPreviousStep() {
        if (this.currentStepIndex <= 0) return;
        this.goToStep(this.currentStepIndex - 1);
    }

    goToNextStep() {
        const nextIndex = this.currentStepIndex < 0 ? 0 : this.currentStepIndex + 1;
        if (nextIndex >= this.locations.length) return;
        this.goToStep(nextIndex);
    }

    goToStep(index, { updateHash = true } = {}) {
        const locationStep = this.locations[index];
        if (!locationStep) return;

        this.closeDetailedLog();
        this.setCurrentStep(index, { updateHash });

        const token = ++this.stepMoveToken;
        let revealed = false;
        const reveal = () => {
            if (revealed || token !== this.stepMoveToken) return;
            revealed = true;
            this.openStepDetails(locationStep);
            if (this.stepPlaying) this.scheduleStepPlayAdvance();
        };

        this.map.once('moveend', reveal);
        this.map.flyTo(locationStep.coordinates, 7, { duration: 0.75 });
        window.setTimeout(reveal, 900);
    }

    openStepDetails(locationStep) {
        const marker = this.markers.find((item) => item.locationId === locationStep.id);
        if (!marker) return;

        const show = () => {
            if (this.map.hasLayer(marker)) {
                marker.openPopup();
                return true;
            }
            return false;
        };

        if (show()) return;
        this.map.once('zoomend', () => {
            show();
        });
    }

    resetMapView({ clearStep = true } = {}) {
        this.pauseStepPlay();
        if (clearStep) {
            this.stepMoveToken += 1;
            this.currentStepIndex = -1;
            this.updateStepNav();
            this.setStepHash(null);
            this.map.closePopup();
            this.closeDetailedLog();
        }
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
        const occitanieBounds = [
            [42.5, -0.5],
            [46.7, 7.0]
        ];
        this.map.fitBounds(occitanieBounds);
    }

    onMarkerClick(location, event) {
        this.addSparkleEffect(event.latlng);

        if (location.status === 'current') {
            this.updateJourneyInfo(location);
        }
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

            journeyInfo.style.background = 'rgba(25, 25, 112, 0.5)';
            setTimeout(() => {
                journeyInfo.style.background = 'rgba(25, 25, 112, 0.3)';
            }, 200);
        }
    }

    startPulsingAnimation() {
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

        this.pauseStepPlay();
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

document.addEventListener("DOMContentLoaded", () => {
    window.expeditionMap = new ExpeditionMap(window.LOG_POSE_PLACES);
});

document.addEventListener('keydown', (e) => {
    if (!window.expeditionMap) return;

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

window.addEventListener('resize', () => {
    if (window.expeditionMap && expeditionMap.map) {
        setTimeout(() => {
            expeditionMap.map.invalidateSize();
        }, 100);
    }
});
