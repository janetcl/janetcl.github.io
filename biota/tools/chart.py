"""Builds chart.json, the sea chart behind the "Map" view, from Natural Earth 10m data (public domain).

    python3 tools/chart.py <folder of ne_10m_*.geojson>

Coasts keep full detail near a dive and are simplified elsewhere. Points are Web Mercator, 2^20 units across, delta-coded.
"""
import json, math, re, sys
from pathlib import Path
from shapely.geometry import shape, LineString

src, here = Path(sys.argv[1]), Path(__file__).resolve().parent.parent
sites = [(float(b), float(a)) for a, b in re.findall(r"\n    lat: (-?[\d.]+),\s*lon: (-?[\d.]+)", (here / "data.js").read_text())]
print(len(sites), "dives")
N = 2 ** 20


def load(name):
    return json.loads((src / f"ne_10m_{name}.geojson").read_text())["features"]


def near(x, y):
    return min(max(abs((x - a + 180) % 360 - 180), abs(y - b)) for a, b in sites)


def world(x, y):
    s = math.sin(math.radians(max(-84, min(84, y))))
    return round((x + 180) / 360 * N), round((0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * N)


def ring(points, fine, coarse, reach, least):
    points = [p[:2] for p in points]
    xs, ys = [p[0] for p in points], [p[1] for p in points]
    close = min(near(x, y) for x, y in points[:: max(1, len(points) // 60)]) < reach + 2
    if not close and max(max(xs) - min(xs), max(ys) - min(ys)) < least:
        return None
    # Halve the ring first: simplify() needs two different ends.
    keep, half = [], len(points) // 2
    for part in (points[: half + 1], points[half:]):
        if len(part) < 2:
            continue
        line = LineString(part)
        far = set(line.simplify(coarse, preserve_topology=False).coords)
        detail = set(line.simplify(fine, preserve_topology=False).coords) if close else set()
        keep += [p for p in map(tuple, part) if p in far or (p in detail and near(*p) < reach)]
    out, last = [], None
    for p in keep:
        q = world(*p)
        if q != last:
            out += [q[0] - (last[0] if last else 0), q[1] - (last[1] if last else 0)]
            last = q
    return out if len(out) >= 8 else None


def shapes(names, fine, coarse, reach, least):
    out = []
    for name in names:
        for f in load(name):
            g = f["geometry"]
            if not g:
                continue
            for poly in g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]:
                rings = [r for r in (ring(r, fine, coarse, reach, least) for r in poly) if r]
                if rings:
                    out.append(rings)
    return out


def reefs():
    out = []
    for f in load("reefs"):
        g = f["geometry"]
        for line in g["coordinates"] if g["type"].startswith("Multi") else [g["coordinates"]]:
            if g["type"] in ("Polygon", "MultiPolygon"):
                line = line[0]
            r = ring(line, 0.002, 0.05, 6, 0.3)
            if r:
                out.append([r])
    return out


def labels():
    out = []
    for name, sea in (("geography_marine_polys", 1), ("geography_regions_polys", 0)):
        for f in load(name):
            p = {k.lower(): v for k, v in f["properties"].items()}
            kind = (p.get("featurecla") or "").lower()
            if not sea and kind not in ("island", "island group", "peninsula", "pen/cape"):
                continue
            title = p.get("name_en") or p.get("name") or ""
            if not title:
                continue
            if title.isupper():
                title = title.title()
            c = shape(f["geometry"]).representative_point()
            if near(c.x, c.y) > 14 and (p.get("scalerank") or 9) > 2:
                continue
            x, y = world(c.x, c.y)
            out.append([title, x, y, sea, p.get("scalerank") or 0])
    return sorted(out, key=lambda l: l[4])


chart = {
    "size": N,
    "deep": [shapes([f"bathymetry_{k}"], 0.02, 0.14, 5, 0.8) for k in ("K_200", "J_1000", "I_2000", "H_3000", "G_4000")],
    "land": shapes(["land", "minor_islands"], 0.0008, 0.03, 4, 0.12),
    "reefs": reefs(),
    "labels": labels(),
}
text = json.dumps(chart, separators=(",", ":"), ensure_ascii=False)
(here / "chart.json").write_text(text)
import gzip
print("KB", len(text) // 1024, "gz", len(gzip.compress(text.encode())) // 1024, {k: len(json.dumps(v)) // 1024 for k, v in chart.items()}, len(chart["labels"]))
