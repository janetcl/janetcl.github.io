// Biota — High-Resolution Interactive Island & Reef Slippy Map
// Seamless zoom from archipelago view (all Hawaiian islands) straight down to
// Kahaluʻu Bay's actual lava breakwall, sandy beach & turquoise coral cove!
// Esri World Imagery (real satellite reef photography) or our own illustrated sea chart.

import { SeaChart } from "./seaChart.js?v=1";

const TILE_SIZE = 256;

const TILE_PROVIDERS = {
  satellite: {
    name: "Satellite Reef",
    url: (z, x, y) =>
      `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`,
    maxZoom: 17,
    bg: "#0e4461",
  },
  storybook: {
    name: "Illustrated Map",
    chart: "./chart.json?v=1",
    // Closer in, the drawn coast is coarser than the bays; satellite takes over there.
    limit: 9,
  },
};

function lonToWorldX(lon, zoom) {
  return ((lon + 180) / 360) * TILE_SIZE * Math.pow(2, zoom);
}

function latToWorldY(lat, zoom) {
  const rad = (lat * Math.PI) / 180;
  const n = Math.log(Math.tan(Math.PI / 4 + rad / 2));
  return ((1 - n / Math.PI) / 2) * TILE_SIZE * Math.pow(2, zoom);
}

function worldXToLon(wx, zoom) {
  return (wx / (TILE_SIZE * Math.pow(2, zoom))) * 360 - 180;
}

function worldYToLat(wy, zoom) {
  const n = Math.PI - (2 * Math.PI * wy) / (TILE_SIZE * Math.pow(2, zoom));
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
}

export class ReefMapView {
  constructor(containerEl, { onSelectSite, onZoomOutToGlobe }) {
    this.container = containerEl;
    this.onSelectSite = onSelectSite;
    this.onZoomOutToGlobe = onZoomOutToGlobe;

    this.canvas = document.createElement("canvas");
    this.canvas.className = "reef-map-canvas";
    this.ctx = this.canvas.getContext("2d");

    this.pinsLayer = document.createElement("div");
    this.pinsLayer.className = "reef-map-pins";

    this.container.appendChild(this.canvas);
    this.container.appendChild(this.pinsLayer);

    this.style = "satellite";
    this.chart = new SeaChart();
    this.wantZoom = 7.5; // what was asked for, before the chart's limit
    this.active = false;
    this.sites = [];
    this.activeSiteId = null;
    this.pinEls = new Map();

    // Smooth camera state (center lat/lon + float zoom)
    this.lat = 20.2;
    this.lon = -156.6;
    this.zoom = 7.5;
    this.tLat = 20.2;
    this.tLon = -156.6;
    this.tZoom = 7.5;
    this.panelOffsetPx = 0; // Shifts focal center right when left journal is open!

    this.tileCache = new Map();
    this.dragging = false;
    this.lastX = 0;
    this.lastY = 0;

    this.bindEvents();
    this.resize();
  }

  setSites(sites) {
    this.drawn = null;
    this.sites = sites;
    this.pinsLayer.innerHTML = "";
    this.pinEls.clear();

    for (const site of sites) {
      const btn = document.createElement("button");
      btn.className = "map-pin";
      btn.dataset.siteId = site.id;
      btn.style.setProperty("--c", site.color);
      btn.innerHTML = `
        <span class="map-pin-dot"><i></i></span>
        <span class="map-pin-tag">
          <strong>${site.name}</strong>
          <small>${site.species.length} species</small>
        </span>
      `;
      btn.onclick = (e) => {
        e.stopPropagation();
        if (this.onSelectSite) this.onSelectSite(site.id);
      };
      this.pinsLayer.appendChild(btn);
      this.pinEls.set(site.id, btn);
    }
  }

  setActiveSite(siteId) {
    this.activeSiteId = siteId;
    for (const [id, el] of this.pinEls.entries()) {
      el.classList.toggle("active", id === siteId);
    }
  }

  setStyle(styleKey) {
    if (!TILE_PROVIDERS[styleKey]) return;
    this.style = styleKey;
    this.container.dataset.mapStyle = styleKey;
    const { chart } = TILE_PROVIDERS[styleKey];
    if (chart) this.chart.load(new URL(chart, import.meta.url));
    this.setZoom(this.wantZoom);
  }

  setZoom(zoom) {
    this.wantZoom = Math.max(4, Math.min(17, zoom));
    this.tZoom = Math.min(this.wantZoom, TILE_PROVIDERS[this.style].limit ?? 17);
  }

  setVisible(visible) {
    this.active = visible;
    this.container.hidden = !visible;
    if (visible) this.resize();
  }

  setPanelOffset(px) {
    this.panelOffsetPx = px;
  }

  flyTo(lat, lon, zoom = 14.5, immediate = false) {
    this.tLat = Math.max(-80, Math.min(80, lat));
    this.tLon = lon;
    this.setZoom(zoom);
    if (immediate) {
      this.lat = this.tLat;
      this.lon = this.tLon;
      this.zoom = this.tZoom;
    }
  }

  zoomBy(delta) {
    const next = this.tZoom + delta;
    if (next < 4.1 && this.onZoomOutToGlobe) {
      this.onZoomOutToGlobe(this.lat, this.lon);
      return;
    }
    this.setZoom(next);
  }

  resize() {
    this.drawn = null;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
  }

  bindEvents() {
    this.canvas.addEventListener("pointerdown", (e) => {
      this.dragging = true;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.canvas.setPointerCapture(e.pointerId);
    });

    this.canvas.addEventListener("pointermove", (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;

      const cx = lonToWorldX(this.tLon, this.tZoom) - dx;
      const cy = latToWorldY(this.tLat, this.tZoom) - dy;
      this.tLon = worldXToLon(cx, this.tZoom);
      this.tLat = Math.max(-80, Math.min(80, worldYToLat(cy, this.tZoom)));
      this.lon = this.tLon;
      this.lat = this.tLat;
    });

    this.canvas.addEventListener("pointerup", () => {
      this.dragging = false;
    });

    this.canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const delta = -Math.sign(e.deltaY) * 0.65;
        this.zoomBy(delta);
      },
      { passive: false }
    );
  }

  getTile(style, z, x, y) {
    const n = Math.pow(2, z);
    const wrappedX = ((x % n) + n) % n;
    if (y < 0 || y >= n) return null;
    const key = `${style}/${z}/${wrappedX}/${y}`;
    let entry = this.tileCache.get(key);
    if (!entry) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      entry = { img, loaded: false, failed: false };
      img.onload = () => {
        entry.loaded = true;
      };
      img.onerror = () => {
        entry.failed = true;
      };
      img.src = TILE_PROVIDERS[style].url(z, wrappedX, y);
      this.tileCache.set(key, entry);
      // Simple LRU cap
      if (this.tileCache.size > 260) {
        const firstKey = this.tileCache.keys().next().value;
        this.tileCache.delete(firstKey);
      }
    }
    return entry;
  }

  render(dt) {
    if (!this.active) return;

    const k = 1 - Math.exp(-dt * 8.5);
    this.lat += (this.tLat - this.lat) * k;
    this.lon += (this.tLon - this.lon) * k;
    this.zoom += (this.tZoom - this.zoom) * k;

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const prov = TILE_PROVIDERS[this.style];

    // The chart only changes when the view does; tiles can arrive at any time.
    const view = [this.lat.toFixed(5), this.lon.toFixed(5), this.zoom.toFixed(4), w, h, this.dpr, this.panelOffsetPx, this.chart.ready].join();
    if (prov.chart && view === this.drawn) return;
    this.drawn = prov.chart ? view : null;

    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    if (prov.bg) {
      ctx.fillStyle = prov.bg;
      ctx.fillRect(0, 0, w, h);
    }

    // Center focal point slightly right when left storybook journal is open
    const focusX = w * 0.5 + this.panelOffsetPx;
    const focusY = h * 0.5;

    const centerWX = lonToWorldX(this.lon, this.zoom);
    const centerWY = latToWorldY(this.lat, this.zoom);

    if (prov.chart) {
      const width = TILE_SIZE * Math.pow(2, this.zoom);
      this.chart.draw(ctx, { left: focusX - centerWX, top: focusY - centerWY, width, zoom: this.zoom, w, h });
    } else {
      const tileZ = Math.max(2, Math.min(prov.maxZoom, Math.round(this.zoom)));
      const scale = Math.pow(2, this.zoom - tileZ);
      const scaledTile = TILE_SIZE * scale;

      const minTX = Math.floor((centerWX - focusX) / scaledTile) - 1;
      const maxTX = Math.ceil((centerWX + (w - focusX)) / scaledTile) + 1;
      const minTY = Math.floor((centerWY - focusY) / scaledTile) - 1;
      const maxTY = Math.ceil((centerWY + (h - focusY)) / scaledTile) + 1;

      for (let tx = minTX; tx <= maxTX; tx++) {
        for (let ty = minTY; ty <= maxTY; ty++) {
          const dx = Math.floor(focusX + tx * scaledTile - centerWX);
          const dy = Math.floor(focusY + ty * scaledTile - centerWY);
          const drawSize = Math.ceil(scaledTile) + 1;

          const tile = this.getTile(this.style, tileZ, tx, ty);
          if (tile && tile.loaded) {
            ctx.drawImage(tile.img, dx, dy, drawSize, drawSize);
          } else if (tileZ > 2) {
            // Graceful parent-tile fallback while sharp tiles stream in
            const pz = tileZ - 1;
            const ptx = Math.floor(tx / 2);
            const pty = Math.floor(ty / 2);
            const pTile = this.getTile(this.style, pz, ptx, pty);
            if (pTile && pTile.loaded) {
              const subX = (tx - ptx * 2) * (TILE_SIZE / 2);
              const subY = (ty - pty * 2) * (TILE_SIZE / 2);
              ctx.drawImage(
                pTile.img,
                subX,
                subY,
                TILE_SIZE / 2,
                TILE_SIZE / 2,
                dx,
                dy,
                drawSize,
                drawSize
              );
            }
          }
        }
      }
    }

    // Subtle warm storybook vignette & sunlit sheen over map edges
    const vig = ctx.createRadialGradient(focusX, focusY, Math.min(w, h) * 0.28, focusX, focusY, Math.max(w, h) * 0.78);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, this.style === "satellite" ? "rgba(8,26,40,0.38)" : "rgba(26,48,64,0.22)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    // Subtle storybook compass rose watermark in bottom-right above zoom controls
    ctx.restore();

    // Update HTML map pin positions with clean vertical nudging to avoid overlaps
    const placed = [];
    for (const site of this.sites) {
      const el = this.pinEls.get(site.id);
      if (!el) continue;
      const sx = focusX + (lonToWorldX(site.lon, this.zoom) - centerWX);
      const sy = focusY + (latToWorldY(site.lat, this.zoom) - centerWY);

      if (sx < -80 || sx > w + 80 || sy < 50 || sy > h + 40) {
        el.style.visibility = "hidden";
        continue;
      }

      // Gently nudge label tag vertically if two nearby bays (e.g., Kahaluʻu & Kona Manta) are close at medium zoom
      let tagOffsetY = 0;
      const clash = () => placed.find((p) => Math.abs(sx - p.x) < 190 && Math.abs(sy + tagOffsetY - p.y) < 33);
      for (let hit = clash(); hit; hit = clash()) tagOffsetY = hit.y - 34 - sy;
      placed.push({ x: sx, y: sy + tagOffsetY });

      el.style.visibility = "visible";
      el.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
      const tag = el.querySelector(".map-pin-tag");
      if (tag) tag.style.transform = `translate(-50%, calc(-100% - 14px + ${tagOffsetY}px))`;
    }
  }
}
