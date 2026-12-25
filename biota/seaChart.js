// The "Map" view: a sea chart drawn here from our own file, so it needs no map service or key.
// chart.json is built by tools/chart.py from Natural Earth (public domain).

const DEPTHS = ["#8fcfd6", "#6db7c8", "#4f9cb8", "#3b82a4", "#2d6b8f"];
const SHALLOW = "#bfe6e2";
const LAND = "#f3ead4";
const COAST = "#7d6f57";

export class SeaChart {
  load(url) {
    this.loading ??= fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`chart ${r.status}`);
        return r.json();
      })
      .then((chart) => {
        this.size = chart.size;
        this.deep = chart.deep.map((shapes) => shapes.map(toPath));
        this.land = chart.land.map(toPath);
        this.reefs = chart.reefs.map(toPath);
        this.labels = chart.labels;
        this.ready = true;
      })
      .catch(() => {
        this.loading = null; // try again next time the map is opened
      });
    return this.loading;
  }

  /** left/top: where the world's corner falls on screen; width: the whole world in pixels. */
  draw(ctx, { left, top, width, zoom, w, h }) {
    ctx.fillStyle = SHALLOW;
    ctx.fillRect(0, 0, w, h);
    if (!this.ready) return;

    const k = width / this.size;
    const first = Math.floor(-left / width);
    const last = Math.floor((w - left) / width);
    for (let n = first; n <= last; n++) {
      const x0 = left + n * width;
      const view = [-x0 / k, -top / k, (w - x0) / k, (h - top) / k];
      ctx.save();
      ctx.translate(x0, top);
      ctx.scale(k, k);
      ctx.lineJoin = "round";

      this.deep.forEach((shapes, i) => {
        ctx.fillStyle = DEPTHS[i];
        for (const s of shapes) if (inView(s, view)) ctx.fill(s.path, "evenodd");
      });
      this.graticule(ctx, view, zoom, k);

      const land = this.land.filter((s) => inView(s, view));
      // A pale band along the shore, then the land and its ink line.
      ctx.strokeStyle = "rgba(233,250,244,0.5)";
      ctx.lineWidth = Math.min(16, 3 + zoom) / k;
      for (const s of land) ctx.stroke(s.path);
      ctx.fillStyle = LAND;
      ctx.strokeStyle = COAST;
      ctx.lineWidth = 1.1 / k;
      for (const s of land) {
        ctx.fill(s.path, "evenodd");
        ctx.stroke(s.path);
      }
      ctx.strokeStyle = "#e2725b";
      ctx.lineWidth = 1.6 / k;
      ctx.setLineDash([1 / k, 4 / k]);
      ctx.lineCap = "round";
      for (const s of this.reefs) if (inView(s, view)) ctx.stroke(s.path);
      ctx.restore();

      this.names(ctx, x0, top, k, zoom, w, h);
    }
  }

  graticule(ctx, [x0, y0, x1, y1], zoom, k) {
    const step = zoom < 5.5 ? 10 : zoom < 7.5 ? 5 : zoom < 9 ? 1 : 0.5;
    const lon = (x) => (x / this.size) * 360 - 180;
    const lat = (y) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / this.size))) * 180) / Math.PI;
    const toY = (deg) => {
      const s = Math.sin((deg * Math.PI) / 180);
      return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * this.size;
    };
    ctx.beginPath();
    for (let a = Math.ceil(lon(Math.max(0, x0)) / step) * step; a <= Math.min(180, lon(x1)); a += step) {
      const x = ((a + 180) / 360) * this.size;
      ctx.moveTo(x, y0);
      ctx.lineTo(x, y1);
    }
    for (let a = Math.ceil(lat(y1) / step) * step; a <= lat(y0); a += step) {
      ctx.moveTo(x0, toY(a));
      ctx.lineTo(x1, toY(a));
    }
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.lineWidth = 0.7 / k;
    ctx.stroke();
  }

  names(ctx, x0, top, k, zoom, w, h) {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    const taken = [];
    for (const [name, lx, ly, sea, rank] of this.labels) {
      if (rank > zoom - 1.4) break; // sorted by rank
      const x = x0 + lx * k;
      const y = top + ly * k;
      if (x < -120 || x > w + 120 || y < 0 || y > h) continue;
      const size = sea ? Math.max(13, 19 - rank) : 13;
      ctx.font = sea ? `italic ${size}px "Libre Caslon Text", Georgia, serif` : `600 ${size}px "Instrument Sans", sans-serif`;
      const half = ctx.measureText(name).width / 2 + 8;
      if (taken.some((t) => Math.abs(t.x - x) < t.half + half && Math.abs(t.y - y) < 22)) continue;
      taken.push({ x, y, half });
      ctx.lineWidth = 3;
      ctx.strokeStyle = sea ? "rgba(28,84,112,0.75)" : "rgba(243,234,212,0.9)";
      ctx.fillStyle = sea ? "#f1fbfb" : "#4a3f2c";
      ctx.strokeText(name, x, y);
      ctx.fillText(name, x, y);
    }
    ctx.restore();
  }
}

function toPath(rings) {
  const path = new Path2D();
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  for (const r of rings) {
    let x = 0;
    let y = 0;
    for (let i = 0; i < r.length; i += 2) {
      x += r[i];
      y += r[i + 1];
      if (i) path.lineTo(x, y);
      else path.moveTo(x, y);
      box[0] = Math.min(box[0], x);
      box[1] = Math.min(box[1], y);
      box[2] = Math.max(box[2], x);
      box[3] = Math.max(box[3], y);
    }
  }
  return { path, box };
}

const inView = ({ box }, v) => box[2] > v[0] && box[0] < v[2] && box[3] > v[1] && box[1] < v[3];
