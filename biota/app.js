import {fieldPhotos} from "./photos/catalog.js";
import {evidence} from "./evidence.js?v=2";
import {inspect,turnModel,resetModel,zoomModel,frameModel} from "./inspect.js?v=8";
import * as THREE from "./three.js";
import {
  DIVE_SITES,
  SPECIES,
  SPECIES_LOCATIONS,
  SPECIES_MEDIA,
  RARITY_META,
  EDIBLE_META,
  UPCOMING_BIOMES,
} from "./data.js?v=19";
import {
  earthVertex,
  earthFragment,
  atmosphereVertex,
  atmosphereFragment,
} from "./shaders.js?v=30";
import { ReefMapView } from "./mapView.js?v=11";
import { LivingPictureBookStage } from "./livingStage.js?v=10";
import { OceanStage } from "./creatures3d.js?v=56";
import { DiveScene, showSpecimen } from "./diveScene.js?v=64";
import { LANDS, LAND_SPECIES } from "./land/lands.js?v=3";
import { soundscape } from "./sound.js?v=10";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;

const EARTH_R = 2.0;

function latLonToVec3(lat, lon, r = EARTH_R) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.cos(theta) * Math.sin(phi),
    r * Math.cos(phi),
    r * Math.sin(theta) * Math.sin(phi)
  );
}

function latLonToOrbit(lat, lon) {
  const v = latLonToVec3(lat, lon, 1);
  return { yaw: Math.atan2(v.x, v.z), pitch: Math.asin(clamp(v.y, -0.98, 0.98)) };
}

function shortestAngleDiff(from, to) {
  let d = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

// ============================================================================
// Wikimedia Commons Real Wild Underwater Photography Cache
// ============================================================================
const wikiPhotoCache = new Map();

async function getWildPhotoUrl(speciesId) {
  if (wikiPhotoCache.has(speciesId)) return wikiPhotoCache.get(speciesId);
  const meta = SPECIES_MEDIA[speciesId];
  if (!meta?.wiki) return null;
  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(meta.wiki)}`
    );
    if (!res.ok) return null;
    const json = await res.json();
    const url = json.originalimage?.source || json.thumbnail?.source || null;
    wikiPhotoCache.set(speciesId, url);
    return url;
  } catch {
    return null;
  }
}

async function getBestThumbnailUrl(speciesId) { return "guide/fish/" + speciesId + ".webp?v=42"; }

// ============================================================================
// Renderer & 4 Visual Views:
// 1. 3D Earth Globe
// 2. High-Res Satellite / Illustrated Island Map
// 3. Exploratory Underwater Bay Dive Scene (swim around with moving fish!)
// 4. Close-Up Living Specimen Stage (Painting / Photo / 3D)
// ============================================================================
const canvas = $("#stage");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.16;

const globeScene = new THREE.Scene();
globeScene.background = new THREE.Color(0x030a14);
const globeCam = new THREE.PerspectiveCamera(42, 1, 0.02, 120);

const diveScene = new DiveScene();
const livingStage = new LivingPictureBookStage();
const fallback3dStage = new OceanStage();
const fallback3dCam = new THREE.PerspectiveCamera(40, 1, 0.05, 80);

// ============================================================================
// 3D Earth Globe, Stars & Pins
// ============================================================================
const texLoader = new THREE.TextureLoader();
const earthReady = () => Object.values(earthMat.uniforms).every(({ value }) => !value?.isTexture || value.image);
const earthDay = texLoader.load("earth_daymap.jpg");
const earthNight = texLoader.load("earth_nightmap.jpg");
const earthCloud = texLoader.load("earth_clouds.jpg");
[earthDay, earthNight, earthCloud].forEach((t) => {
  t.wrapS = THREE.RepeatWrapping;
  t.anisotropy = 8;
});
earthDay.colorSpace = THREE.SRGBColorSpace;
earthNight.colorSpace = THREE.SRGBColorSpace;

const sunDir = new THREE.Vector3(-0.55, 0.48, 0.68).normalize();

const earthMat = new THREE.ShaderMaterial({
  vertexShader: earthVertex,
  fragmentShader: earthFragment,
  uniforms: {
    uDay: { value: earthDay },
    uNext: { value: earthDay },
    uFade: { value: 1 },
    uLights: { value: 1 },
    uNight: { value: earthNight },
    uCloud: { value: earthCloud },
    uSunDir: { value: sunDir },
    uTime: { value: 0 },
  },
});
globeScene.add(new THREE.Mesh(new THREE.SphereGeometry(EARTH_R, 192, 128), earthMat));

// Turns the globe to another age. No map means today.
const pastEarths = new Map();
let wantedEarth = null, pastShift = 0;
function showEarth(map) {
  wantedEarth = map;
  const turn = (t) => {
    const u = earthMat.uniforms;
    if (wantedEarth !== map || u.uNext.value === t) return;
    u.uDay.value = u.uNext.value;
    u.uNext.value = t;
    u.uFade.value = 0;
  };
  if (!map) return turn(earthDay);
  if (pastEarths.has(map)) return turn(pastEarths.get(map));
  texLoader.load(map, (t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = 8;
    t.colorSpace = THREE.SRGBColorSpace;
    pastEarths.set(map, t);
    turn(t);
  });
}

const atmoMat = new THREE.ShaderMaterial({
  vertexShader: atmosphereVertex,
  fragmentShader: atmosphereFragment,
  transparent: true,
  blending: THREE.AdditiveBlending,
  side: THREE.BackSide,
  depthWrite: false,
  uniforms: {
    uColor: { value: new THREE.Color(0x89caff) },
    uSunDir: { value: sunDir },
  },
});
globeScene.add(new THREE.Mesh(new THREE.SphereGeometry(EARTH_R * 1.022, 192, 128), atmoMat));

{
  const count = 900;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    const r = 34 + Math.random() * 20;
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.cos(ph);
    pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    const warm = 0.85 + Math.random() * 0.15;
    col[i * 3] = warm;
    col[i * 3 + 1] = warm * 0.96;
    col[i * 3 + 2] = warm * 0.82;
  }
  const sGeo = new THREE.BufferGeometry();
  sGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  sGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  globeScene.add(
    new THREE.Points(
      sGeo,
      new THREE.PointsMaterial({ size: 0.075, vertexColors: true, transparent: true, opacity: 0.43, depthWrite: false })
    )
  );
}

const pinsGroup = new THREE.Group();
globeScene.add(pinsGroup);
const rangeArcsGroup = new THREE.Group();
globeScene.add(rangeArcsGroup);

const pinObjects = [];
const biomePinObjects = [];
const labelsEl = $("#labels");

function createGlobePin(item, colorHex, isPreview = false) {
  const pos = latLonToVec3(item.lat, item.lon, EARTH_R * 1.003);
  const normal = pos.clone().normalize();
  const g = new THREE.Group();
  g.position.copy(pos);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

  const color = new THREE.Color(colorHex);
  const rim = new THREE.Mesh(
    new THREE.SphereGeometry(0.015, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xfbf5e6 })
  );
  rim.position.y = 0.005;
  g.add(rim);

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.011, 16, 12),
    new THREE.MeshBasicMaterial({ color })
  );
  core.position.y = 0.009;
  g.add(core);

  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.017, 0.025, 32),
    new THREE.MeshBasicMaterial({
      color: 0xfbf5e6,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  halo.rotation.x = -Math.PI * 0.5;
  halo.position.y = 0.004;
  g.add(halo);

  const hitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 10, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.userData = { site: isPreview ? null : item, previewSite: isPreview ? item : null };
  g.add(hitMesh);

  const labelEl = document.createElement("button");
  labelEl.className = "pin-label";
  labelEl.style.setProperty("--c", colorHex);
  labelEl.innerHTML = `<i></i><span>${item.name}</span>`;
  labelEl.onclick = () => {
    if (isLand(item.id)) enterDive(item.id);
    else if (isPreview) {
      flyGlobeTo(item.lat, item.lon, 3.6);
      showToast(`${item.name} (${item.region}) — planned for ${state.biome} mode`);
    } else {
      openSite(item.id);
    }
  };
  labelsEl.appendChild(labelEl);

  pinsGroup.add(g);
  return { item, group: g, core, rim, halo, pos, normal, hitMesh, labelEl, baseColor: colorHex };
}

for (const site of DIVE_SITES) {
  pinObjects.push(createGlobePin(site, site.color, false));
}

// ============================================================================
// High-Res Satellite / Illustrated Reef Map
// ============================================================================
const reefMap = new ReefMapView($("#reef-map"), {
  onSelectSite: (siteId) => openSite(siteId),
  onZoomOutToGlobe: (lat, lon) => switchToGlobe(lat, lon, 4.4),
});
reefMap.setSites(DIVE_SITES);

// ============================================================================
// Application State
// ============================================================================
const hawaiiStart = latLonToOrbit(20.2, -156.6);

const state = {
  view: "globe", // "globe" | "map" | "dive" | "specimen"
  returnView: "map", // where "Back" from specimen should go ("map" | "dive")
  biome: "ocean",
  activeSiteId: null,
  activeSpeciesId: null,
  siteFilter: "all",
  rangeSpeciesId: null,
  journalCollapsed: false,
  specimenArtMode: "art",
  useFallback3D: false,
  spottedBySite: new Map(), // siteId -> Set(speciesId)

  gYaw: hawaiiStart.yaw,
  gPitch: hawaiiStart.pitch,
  gDist: 7.0,
  tYaw: hawaiiStart.yaw,
  tPitch: hawaiiStart.pitch,
  tDist: 7.0,
};

function getSpottedSet(siteId) {
  if (!state.spottedBySite.has(siteId)) state.spottedBySite.set(siteId, new Set());
  return state.spottedBySite.get(siteId);
}

// The first view of the globe: it drifts gently to a stop over Hawaiʻi.
// Any touch hands the globe over from wherever it has got to.
const ARRIVAL = { turn: 0.4, back: 0.12, seconds: 5 };
let arrival = matchMedia("(prefers-reduced-motion: reduce)").matches ? null : { t: 0 };
function endArrival() {
  arrival = null;
}
for (const type of ["pointerdown", "wheel", "keydown"]) addEventListener(type, endArrival, { capture: true, once: true });

function flyGlobeTo(lat, lon, dist = 4.6) {
  endArrival();
  const { yaw, pitch } = latLonToOrbit(lat, lon);
  state.tYaw = state.gYaw + shortestAngleDiff(state.gYaw, yaw);
  state.tPitch = clamp(pitch, -1.32, 1.32);
  state.tDist = dist;
}

// ============================================================================
// Journal Open / Collapse Controls
// ============================================================================
function setJournalCollapsed(collapsed) {
  state.journalCollapsed = collapsed;
  document.body.classList.toggle("journal-collapsed", collapsed);
  document.body.classList.toggle("journal-open", !collapsed && !$("#journal-toggle").hidden);
  $("#journal-toggle-label").textContent = collapsed ? "›" : "‹";
  updateMapPanelOffset();
}

function updateMapPanelOffset() {
  const w = window.innerWidth;
  const panelOpen =
    !state.journalCollapsed && (!$("#site-panel").hidden || !$("#specimen-panel").hidden);
  reefMap.setPanelOffset(w > 960 && panelOpen ? 220 : 0);
}

// ============================================================================
// Crossfade & Mode Switching
// ============================================================================
const veil = $("#transition-veil");
let transitioning = false;

function crossfade(fn) {
  if (transitioning) {
    fn();
    return;
  }
  transitioning = true;
  veil.classList.add("show");
  setTimeout(() => {
    fn();
    setTimeout(() => {
      veil.classList.remove("show");
      transitioning = false;
    }, 55);
  }, 190);
}

function hideDiveUI() {
  $("#land-note").hidden = true;
  document.body.classList.remove("on-land");
  $("#dive-bar").hidden = true;
  $("#dive-log").hidden = true;
  $("#dive-controls-hint").hidden = true;
  $("#dive-hover-tag").hidden = true;
}

function updateMapSwitcherUI() {
  const showSwitcher = state.biome === "ocean" && (state.view === "map" || state.view === "globe");
  $("#map-switcher").hidden = !showSwitcher;
  $("#sw-globe").classList.toggle("active", state.view === "globe");
  $("#sw-satellite").classList.toggle("active", state.view === "map" && reefMap.style === "satellite");
  $("#sw-storybook").classList.toggle("active", state.view === "map" && reefMap.style === "storybook");
}

function switchToGlobe(lat = 20.2, lon = -156.6, dist = 7.0) {
  const apply = () => {
    state.view = "globe";
    state.activeSiteId = null;
    state.activeSpeciesId = null;

    hideDiveUI();
    reefMap.setVisible(false);
    labelsEl.style.display = "block";
    $("#site-panel").hidden = true;
    $("#specimen-panel").hidden = true;
    $("#specimen-hud").hidden = true;
    $("#journal-toggle").hidden = true;
    document.body.classList.remove("journal-open", "journal-collapsed");

    $("#list").hidden = state.biome !== "ocean";
    $("#quick-regions").hidden = true;
    $("footer").hidden = true;

    flyGlobeTo(lat, lon, dist);
    updateMapSwitcherUI();
  };

  if (state.view === "specimen" || state.view === "dive") crossfade(apply);
  else apply();
}

function switchToRegionMap(lat, lon, zoom = 7.4, keepSitePanel = false) {
  const apply = () => {
    state.view = "map";
    clearRangeMap();
    hideDiveUI();
    reefMap.setVisible(true);
    reefMap.flyTo(lat, lon, zoom, true);
    labelsEl.style.display = "none";

    $("#specimen-panel").hidden = true;
    $("#specimen-hud").hidden = true;
    $("#biome-card").hidden = true;
    $("#quick-regions").hidden = true;

    if (!keepSitePanel) {
      state.activeSiteId = null;
      reefMap.setActiveSite(null);
      $("#site-panel").hidden = true;
      $("#journal-toggle").hidden = true;
      document.body.classList.remove("journal-open", "journal-collapsed");
      $("#list").hidden = false;
    }

    $("footer").hidden = true;
    updateMapPanelOffset();
    updateMapSwitcherUI();
  };

  if (state.view === "specimen" || state.view === "dive") crossfade(apply);
  else apply();
}

// ============================================================================
// Interactive Underwater Bay Dive Mode ("Go Scuba Diving Here"!)
// ============================================================================
// Whichever scene you are in. LandScene answers to the same calls as DiveScene.
let place = diveScene, landScene = null;
const isLand = (id) => LANDS.some((l) => l.id === id);
const siteById = (id) => DIVE_SITES.find((s) => s.id === id) || LANDS.find((l) => l.id === id);
const speciesById = (id) => SPECIES[id] || LAND_SPECIES[id];

function renderDiveLog(site) {
  const spotted = getSpottedSet(site.id);
  const total = site.species.length;
  $("#dive-counter").textContent = `Spotted ${spotted.size} / ${total}`;

  const listEl = $("#dive-log-list");
  listEl.innerHTML = "";
  for (const entry of site.species) {
    const sp = speciesById(entry.id);
    if (!sp) continue;
    const isSpotted = spotted.has(sp.id);
    const btn = document.createElement("button");
    btn.className = "dive-log-item" + (isSpotted ? " spotted" : "");
    btn.innerHTML = `
      <span class="dive-log-check">${isSpotted ? "✓" : ""}</span>
      <img src="${isLand(site.id) ? `guide/land/${sp.id}.webp?v=3` : `guide/fish/${sp.id}.webp?v=42`}" alt="" width="40" height="28"><span class="name">${sp.shortName}</span>
      <em>×${place.actors.filter(a=>a.sp.id===sp.id).length}</em>
    `;
    btn.onclick = () => {
      place.focusSpecies(sp.id);
      showToast(`Looking toward ${sp.shortName}`);
    };
    listEl.appendChild(btn);
  }
}

$("#dive-counter").addEventListener("click", () => {
  const log = $("#dive-log");
  log.hidden = !log.hidden;
  $("#dive-counter").setAttribute("aria-expanded", String(!log.hidden));
});

// Rendered by tools/descents.cjs.
const descentImage = (siteId) => `descents/${siteId}.webp?v=10`;

function enterDive(siteId, reloadScene = true) {
  const site = siteById(siteId);
  if (!site) return;

  const land = isLand(site.id);
  closeLandNote();
  const loader = $("#dive-loader");
  $("#dive-loader-verb").textContent = land ? "Walking into" : "Descending into";
  loader.classList.toggle("on-land", land);
  const needsLoad = (reloadScene && !land) || (land ? landScene?.site?.id : diveScene.site?.id) !== site.id;

  if (needsLoad) {
    $("#dive-loader-title").textContent = site.name;
    const view = $("#descent");
    view.classList.remove("ready");
    view.src = descentImage(site.id);
    view.decode().then(() => view.classList.add("ready"), () => {});
    $("#dive-loader-sub").textContent = `${site.depth} · ${site.temp}`;
    loader.hidden = false;
  } else {
    loader.hidden = true;
  }

  veil.classList.add("show");

  const startTime = performance.now();
  clearTimeout(preparing);
  // Shaders compile alongside the downloads. The second pass covers the animals and reef.
  const warm = () => diveScene.env.warm(renderer, diveScene.camera);
  const walkIn = async () => {
    if (!landScene) {
      const { LandScene } = await import("./land/landScene.js?v=5");
      landScene = new LandScene();
      landScene.resize(window.innerWidth, window.innerHeight);
    }
    await landScene.load(site, renderer);
  };
  const prepPromise = land ? walkIn() : needsLoad ? Promise.all([diveScene.load(site), warm()]).then(warm) : Promise.resolve();

  prepPromise.then(() => {
    place = land ? landScene : diveScene;
    // The soundscape is an ocean, so it stays at sea
    if (land && $("#sound").classList.contains("active")) $("#sound").click();
    document.body.classList.toggle("on-land", land);
    state.view = "dive";
    state.activeSiteId = site.id;
    state.activeSpeciesId = null;

    clearRangeMap();
    reefMap.setVisible(false);
    labelsEl.style.display = "none";
    $("#map-switcher").hidden = true;
    $("#list").hidden = true;
    $("#quick-regions").hidden = true;
    $("#site-panel").hidden = true;
    $("#specimen-panel").hidden = true;
    $("#specimen-hud").hidden = true;
    $("#biome-card").hidden = true;
    $("#journal-toggle").hidden = true;
    $("footer").hidden = true;
    document.body.classList.remove("journal-open", "journal-collapsed");

    $("#dive-bay-name").textContent = site.name;
    $("#dive-bay-meta").textContent = `${site.depth} · ${site.temp}`;
    $("#dive-bar").hidden = false;
    $("#dive-log").hidden = true;
    $("#dive-counter").setAttribute("aria-expanded", "false");
    $("#dive-controls-hint").hidden = false;
    $("#dive-controls-hint").textContent = land ? "drag to look · scroll or WASD to walk · click any animal" : "drag to look · scroll or WASD to swim · click any animal";
    $("#dive-surface").textContent = land ? "← Leave" : "← Surface";
    $(".log-guide").hidden = land;
    renderDiveLog(site);

    const elapsed = performance.now() - startTime;
    const minHold = needsLoad ? Math.max(0, 420 - elapsed) : 160;
    const reveal = () => {
      veil.classList.remove("show");
      setTimeout(() => {
        loader.hidden = true;
      }, 280);
    };
    // Lift the veil only after the first frames have been drawn.
    setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(reveal)), minHold);
  }).catch((e) => {
    if (!land) throw e;
    console.error(e);
    landScene = null;
    veil.classList.remove("show");
    loader.hidden = true;
    showToast("That place didn’t load. Check your connection and try again.");
  });
}

function markSpotted(siteId, speciesId, silent = false) {
  const site = siteById(siteId);
  if (!site) return;
  const set = getSpottedSet(siteId);
  if (set.has(speciesId)) return;
  set.add(speciesId);
  if (state.view === "dive") renderDiveLog(site);
  if (!silent) {
    const sp = speciesById(speciesId);
    if (sp && !isLand(siteId)) showToast(`Spotted ${sp.shortName} (${set.size}/${site.species.length})`);
    if (!isLand(siteId)) soundscape.playSplash();
  }
}

// A short note on a land animal, opened by clicking it
function openLandNote(sp) {
  const set = getSpottedSet(state.activeSiteId), total = siteById(state.activeSiteId).species.length;
  $("#land-note-name").textContent = sp.name;
  $("#land-note-scientific").textContent = sp.scientific;
  $("#land-note-scientific").hidden = sp.scientific === sp.name;
  $("#land-note-size").textContent = `${sp.size} · ${sp.share}`;
  $("#land-note-text").textContent = sp.note;
  $("#land-note-guess").textContent = sp.guess;
  $("#land-note-source").textContent = sp.source[0] + " ↗";
  $("#land-note-source").href = sp.source[1];
  $("#land-note-count").textContent = `Spotted ${set.size} of ${total}`;
  $("#land-note").hidden = false;
}
function closeLandNote() {
  $("#land-note").hidden = true;
}
$("#land-note-close").onclick = closeLandNote;

// ============================================================================
// Species Global Migration Trails on 3D Earth
// ============================================================================
function clearRangeMap() {
  state.rangeSpeciesId = null;
  while (rangeArcsGroup.children.length) rangeArcsGroup.remove(rangeArcsGroup.children[0]);
  $("#range-banner").hidden = true;
  pinObjects.forEach((p) => {
    p.core.material.color.set(p.baseColor);
    p.labelEl.classList.remove("highlighted");
    p.labelEl.innerHTML = `<i></i><span>${p.item.name}</span>`;
    p.labelEl.style.setProperty("--c", p.baseColor);
  });
}

function showSpeciesRangeOnGlobe(speciesId) {
  const sp = SPECIES[speciesId];
  const locs = SPECIES_LOCATIONS[speciesId] || [];
  if (!sp || !locs.length) return;

  const focusSite = locs.find((l) => l.site.id === state.activeSiteId)?.site || locs[0].site;
  switchToGlobe(focusSite.lat, focusSite.lon, locs.length > 2 ? 5.3 : 4.3);

  clearRangeMap();
  state.rangeSpeciesId = speciesId;

  const locMap = new Map(locs.map((l) => [l.site.id, l]));
  pinObjects.forEach((p) => {
    const match = locMap.get(p.item.id);
    if (match) {
      const rMeta = RARITY_META[match.rarity];
      p.core.material.color.set(rMeta.color);
      p.labelEl.classList.add("highlighted");
      p.labelEl.style.setProperty("--c", rMeta.color);
      p.labelEl.innerHTML = `<i></i><span>${p.item.name}</span><small>${rMeta.label}</small>`;
    } else {
      p.core.material.color.set("#6e8496");
    }
  });

  if (locs.length > 1) {
    const pA = latLonToVec3(focusSite.lat, focusSite.lon, EARTH_R * 1.005);
    const beadGeo = new THREE.SphereGeometry(0.011, 8, 6);
    for (const loc of locs) {
      if (loc.site.id === focusSite.id) continue;
      const pB = latLonToVec3(loc.site.lat, loc.site.lon, EARTH_R * 1.005);
      const dist = pA.distanceTo(pB);
      const mid = pA.clone().add(pB).multiplyScalar(0.5).normalize().multiplyScalar(EARTH_R + 0.16 + dist * 0.22);
      const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
      const beadMat = new THREE.MeshBasicMaterial({ color: 0xffdf85 });
      const steps = Math.max(10, Math.round(dist * 12));
      for (let i = 1; i < steps; i++) {
        const b = new THREE.Mesh(beadGeo, beadMat);
        b.position.copy(curve.getPoint(i / steps));
        rangeArcsGroup.add(b);
      }
    }
  }

  $("#range-text").textContent = `${sp.shortName} · Spotted at ${locs.length} site${locs.length > 1 ? "s" : ""} around Earth`;
  $("#range-banner").hidden = false;
}

// ============================================================================
// Dive Site Journal
// ============================================================================
function buildRegionalList() {
  const list = $("#list");
  list.innerHTML = `
    <div class="list-header">
      <h2>Dive Chapters</h2>
      <p>Pick any bay to zoom to its reef and dive underwater</p>
    </div>
  `;
  const regions = [...new Set(DIVE_SITES.map((s) => s.region))];

  regions.forEach((region, idx) => {
    const sites = DIVE_SITES.filter((s) => s.region === region);
    const det = document.createElement("details");
    if (idx === 0) det.open = true;
    const sum = document.createElement("summary");
    sum.innerHTML = `<span>${region}</span><span>${sites.length}</span>`;
    det.appendChild(sum);

    sites.forEach((s) => {
      const btn = document.createElement("button");
      btn.className = "site-btn";
      btn.innerHTML = `<i style="--c:${s.color}"></i><span>${s.name}</span><em>${s.species.length}</em>`;
      btn.onclick = () => openSite(s.id);
      det.appendChild(btn);
    });
    list.appendChild(det);
  });

  const surprise = document.createElement("button");
  surprise.className = "surprise-btn";
  surprise.textContent = "Random Dive Site";
  surprise.onclick = () => {
    const others = DIVE_SITES.filter((s) => s.id !== state.activeSiteId);
    openSite(others[Math.floor(Math.random() * others.length)].id);
  };
  list.appendChild(surprise);
}

let preparing;
function openSite(siteId) {
  const site = DIVE_SITES.find((s) => s.id === siteId);
  if (!site) return;

  if (state.biome !== "ocean") setBiome("ocean", false);

  // Get the dive ready while they read, once the map has settled.
  new Image().src = descentImage(site.id);
  clearTimeout(preparing);
  if (!navigator.connection?.saveData) preparing = setTimeout(() => diveScene.prepare(site, renderer), 900);

  const renderSite = () => {
    state.activeSiteId = site.id;
    state.activeSpeciesId = null;
    state.siteFilter = "all";

    const bayZoom =
      site.id === "kahaluu-bay" || site.id === "hanauma-bay"
        ? 15.2
        : site.id === "molokini-crater" || site.id === "kealakekua-bay" || site.id === "kona-manta"
        ? 14.2
        : 11.2;

    switchToRegionMap(site.lat, site.lon, bayZoom, true);
    reefMap.setActiveSite(site.id);

    $("#list").hidden = true;
    $("#quick-regions").hidden = true;
    $("#specimen-panel").hidden = true;
    $("#site-panel").hidden = false;
    $("#site-panel").scrollTop = 0;
    $("#journal-toggle").hidden = false;
    setJournalCollapsed(false);

    $("#site-eyebrow").textContent = `${site.subregion} · ${site.activityType}`;
    const h1 = $("#site-name");
    h1.textContent = site.name;
    h1.classList.toggle("long", site.name.length > 16);
    $("#site-vibe").textContent = site.vibe;
    $("#site-compare").textContent = "Encounter labels describe this simulation. Open a species to see nearby or regional records.";

    $("#site-stats").innerHTML = `
      <div class="stat-box"><span>Depth</span><strong>${site.depth}</strong></div>
      <div class="stat-box"><span>Water Temp</span><strong>${site.temp}</strong></div>
      <div class="stat-box"><span>Visibility</span><strong>${site.visibility}</strong></div>
      <div class="stat-box"><span>Best Season</span><strong>${site.bestSeason}</strong></div>
    `;

    $$("#site-filters button").forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
    renderSiteSpecies(site);
  };

  if (state.view === "specimen" || state.view === "dive") crossfade(renderSite);
  else renderSite();
}

function renderSiteSpecies(site) {
  const container = $("#site-species-list");
  container.innerHTML = "";

  const entries = site.species.filter((entry) => {
    const sp = SPECIES[entry.id];
    if (!sp) return false;
    if (state.siteFilter === "edible") {
      return sp.edible.status === "delicacy" || sp.edible.status === "edible";
    }
    if (state.siteFilter === "rare") {
      return entry.rarity === "uncommon" || entry.rarity === "rare" || entry.rarity === "seasonal";
    }
    return true;
  });

  if (!entries.length) {
    container.innerHTML = `<p class="micro-note">No wildlife matches that filter at ${site.name}.</p>`;
    return;
  }

  entries.forEach((entry) => {
    const sp = SPECIES[entry.id];
    const rMeta = RARITY_META[entry.rarity];
    const eMeta = EDIBLE_META[sp.edible.status];

    const btn = document.createElement("button");
    btn.className = "sp-row";
    btn.title = entry.note;
    btn.innerHTML = `
      <div class="sp-thumb"><img alt="${sp.name}" loading="lazy" /></div>
      <div class="sp-row-body">
        <strong>${sp.shortName}</strong>
        <span class="local">${sp.localName}</span>
        <div class="sp-row-meta">
          <span class="pill rarity-${entry.rarity}">${rMeta.label}</span>
          <span class="pill edible-${sp.edible.status}">${eMeta.badge}</span>
        </div>
      </div>
    `;
    const imgEl = btn.querySelector("img");
    imgEl.style.opacity = "0";
    imgEl.onload = () => {
      imgEl.style.opacity = "1";
    };
    getBestThumbnailUrl(sp.id).then((url) => {
      if (url) imgEl.src = url;
    });
    btn.onclick = () => openSpecimen(sp.id, site.id, "map");
    container.appendChild(btn);
  });
}

// ============================================================================
// Close-Up Specimen Stage (Painting / Photo / 3D)
// ============================================================================
$("#compare-photo").onclick=()=>loadSpecimenVisual(SPECIES[state.activeSpeciesId],"photo");
function setViewModeUI(mode, hasArt) {
  const id=state.activeSpeciesId,photo=fieldPhotos[id],show=!!photo && mode==="photo";
  const figure=$("#field-photo"),compare=$("#compare-photo");
  compare.hidden=!photo||show;
  figure.hidden=!show;
  $("#btn-pause").hidden=show;
  if(photo){
    const [url,credit,source,license,terms]=photo;
    compare.querySelector("img").src=url;
    if(show){
      const img=figure.querySelector("img");
      img.src=url;
      img.alt=SPECIES[id].shortName;
      const link=(href,title)=>{
        const a=document.createElement("a");
        a.href=href;a.target="_blank";a.rel="noopener";a.textContent=title;
        return a;
      };
      figure.querySelector("figcaption").replaceChildren("Species reference · ",
        link(source,credit+" ↗")," · ",link(terms,license));
    }
  }
  $$("#view-modes button").forEach((b) => {
    b.classList.toggle("active", b.dataset.mode === mode);
    b.hidden = (b.dataset.mode === "photo" && !photo && !SPECIES_MEDIA[state.activeSpeciesId]?.wiki) || (b.dataset.mode === "art" && !hasArt);
    b.disabled = b.hidden;
    $(".view-tools").hidden = mode!=="3d";
    $("#hud-depth").textContent = mode==="3d" ? "Drag to rotate · + / − to zoom" : "Reference image";
    if (b.disabled) b.title = "No painting yet for this creature";
    else b.removeAttribute("title");
  });
}

async function loadSpecimenVisual(sp, preferMode = "art") {
  const media = SPECIES_MEDIA[sp.id] || {};

  if (preferMode === "3d") {
    state.specimenArtMode = "3d";
    state.useFallback3D = true;
    showSpecimen(fallback3dStage, sp, state.activeSiteId);
    setViewModeUI("3d", !!media.art);
    return;
  }

  if (preferMode === "art" && media.art) {
    state.specimenArtMode = "art";
    state.useFallback3D = false;
    setViewModeUI("art", true);
    livingStage.loadArt(media.art, (ok) => {
      if (!ok && state.activeSpeciesId === sp.id && state.specimenArtMode !== "3d") {
        state.useFallback3D = true;
        showSpecimen(fallback3dStage, sp, state.activeSiteId);
        setViewModeUI("3d", true);
      }
    });
    return;
  }

  state.specimenArtMode = "photo";
  setViewModeUI("photo", !!media.art);

  if(fieldPhotos[sp.id])return;
  const wildUrl = await getWildPhotoUrl(sp.id);
  if (sp.id!==state.activeSpeciesId || state.specimenArtMode!=="photo") return;
  if (wildUrl) {
    state.useFallback3D = false;
    livingStage.loadArt(wildUrl, (ok) => {
      if (!ok && state.activeSpeciesId === sp.id && state.specimenArtMode !== "3d") {
        state.useFallback3D = true;
        showSpecimen(fallback3dStage, sp, state.activeSiteId);
        setViewModeUI("3d", !!media.art);
      }
    });
  } else {
    state.useFallback3D = true;
    showSpecimen(fallback3dStage, sp, state.activeSiteId);
    setViewModeUI("3d", !!media.art);
  }
}

function openSpecimen(speciesId, fromSiteId = null, returnView = "map") {
  const sp = SPECIES[speciesId];
  if (!sp) return;
  if (fromSiteId) state.activeSiteId = fromSiteId;
  state.returnView = returnView;
  const currentSite = DIVE_SITES.find((s) => s.id === state.activeSiteId) || null;
  const siteEntry = currentSite?.species.find((e) => e.id === sp.id) || null;

  clearRangeMap();

  crossfade(() => {
    state.view = "specimen";
    state.activeSpeciesId = sp.id;
    fallback3dStage.paused = livingStage.paused = false;
    livingStage.resetView();

    hideDiveUI();
    reefMap.setVisible(false);
    labelsEl.style.display = "none";
    $("#map-switcher").hidden = true;
    $("#list").hidden = true;
    $("#quick-regions").hidden = true;
    $("#site-panel").hidden = true;
    $("#biome-card").hidden = true;
    $("footer").hidden = true;

    const panel = $("#specimen-panel");
    panel.hidden = false;
    panel.scrollTop = 0;
    $("#journal-toggle").hidden = false;
    setJournalCollapsed(false);

    $("#specimen-back").textContent =
      returnView === "dive" && currentSite
        ? `← ${currentSite.name}`
        : currentSite
        ? `← ${currentSite.name}`
        : "← Globe";
    const latin = document.createElement("i");
    latin.textContent = sp.scientific;
    $("#sp-scientific").replaceChildren(...(sp.localName === sp.scientific ? [latin] : [sp.localName, " · ", latin]));
    const title = $("#sp-name");
    title.textContent = sp.id==="greenTurtle" ? "Green sea turtle" : sp.id==="dayOctopus" ? "Day octopus" : sp.name;
    title.classList.toggle("long", sp.name.length > 17);

    const locs=SPECIES_LOCATIONS[sp.id] || [];
    $("#sp-dives").textContent = `Appears in ${locs.length} ${locs.length===1?"dive":"dives"}`;
    const pauseBtn=$("#btn-pause");
    pauseBtn.classList.remove("active");
    pauseBtn.setAttribute("aria-pressed","false");
    pauseBtn.textContent="Pause";
    inspect(sp,currentSite,id=>openSpecimen(id,currentSite?.id,returnView));
    const rows=[
      ["Diet",sp.id==="greenTurtle"?"Adults mostly graze algae and seagrass.":sp.diet],
      ["Max size",sp.size],
      ["Behavior",sp.activity],
      ["In the wild",sp.id==="greenTurtle"?"Give turtles space to surface. Never feed, touch or chase them.":sp.id==="seaOtter"?sp.edible.note:null]
    ];
    $("#sp-stats").innerHTML=rows.filter(([,v])=>v).map(([k,v])=>
      `<div class="row"><span class="k">${k}</span><span class="v">${v}</span></div>`).join("");

    const regEl = $("#sp-regions");
    regEl.innerHTML = "";
    locs.forEach(({ site }) => {
      const chip = document.createElement("button");
      if (site.id === currentSite?.id) chip.className = "current";
      chip.innerHTML = `<span>${site.name}</span><small>${site.region}</small>`;
      chip.onclick = () => openSite(site.id);
      regEl.appendChild(chip);
    });

    $("#hud-depth").textContent = !sp.temp ? currentSite?.name || sp.scientific : currentSite ? `${currentSite.name} · ${sp.temp}` : `${sp.depth} · ${sp.temp}`;
    $("#specimen-hud").hidden = false;

    loadSpecimenVisual(sp, "3d");
  });
}

// ============================================================================
// Biome Switcher
const BIOMES = {
  dinosaurs: { accent: "#e0a45c", sites: LANDS },
  ...UPCOMING_BIOMES,
};
// ============================================================================
function showBiomePins(sites, accent) {
  biomePinObjects.forEach((p) => {
    pinsGroup.remove(p.group);
    p.labelEl.remove();
  });
  biomePinObjects.length = 0;
  sites.forEach((ps) => biomePinObjects.push(createGlobePin(ps, accent, true)));
}

// One place and one age at a time, because each age has its own Earth
let chosenLand = LANDS[0];
function showLand(l) {
  chosenLand = l;
  showEarth(l.earth);
  showBiomePins([l], BIOMES.dinosaurs.accent);
  switchToGlobe(l.lat, l.lon, 7);
  $("#biome-card-kicker").textContent = l.region;
  $("#biome-card-title").textContent = l.name;
  $("#biome-card-desc").textContent = l.vibe;
  $("#biome-card-ages").innerHTML = LANDS.map((x) => `<button data-land="${x.id}" aria-pressed="${x === l}">${x.short}</button>`).join("");
  $$("#biome-card-ages button").forEach((b) => (b.onclick = () => {
    showLand(siteById(b.dataset.land));
    $(`#biome-card-ages [data-land="${b.dataset.land}"]`).focus();
  }));
  $("#biome-card-sites").innerHTML = `<button class="dive-cta"><span class="dive-cta-row"><span class="dive-cta-title">Walk into ${l.name}</span></span><span class="dive-cta-sub">${l.species.length} animals to find</span></button>`;
  $("#biome-card-sites button").onclick = () => enterDive(l.id);
}

function setBiome(biomeKey, animateGlobe = true) {
  document.body.classList.remove("biome-open");
  state.biome = biomeKey;
  $$("#biome-nav button").forEach((b) => b.classList.toggle("active", b.dataset.biome === biomeKey));

  showBiomePins([]);
  clearRangeMap();
  if (biomeKey !== "dinosaurs") showEarth(null);
  $("#biome-card-ages").hidden = biomeKey !== "dinosaurs";

  if (biomeKey === "ocean") {
    atmoMat.uniforms.uColor.value.set(0x89caff);
    pinObjects.forEach((p) => {
      p.group.visible = true;
      p.labelEl.style.display = "";
    });
    $("#biome-card").hidden = true;
    if (animateGlobe) switchToGlobe(20.2, -156.6, 4.7);
  } else {
    const b = BIOMES[biomeKey];
    document.body.classList.add("biome-open");
    atmoMat.uniforms.uColor.value.set(b.accent);

    pinObjects.forEach((p) => {
      p.group.visible = false;
      p.labelEl.style.display = "none";
    });
    $("#list").hidden = true;
    $("#quick-regions").hidden = true;
    $("#map-switcher").hidden = true;
    const card = $("#biome-card");
    card.hidden = false;
    if (biomeKey === "dinosaurs") return showLand(chosenLand);
    showBiomePins(b.sites, b.accent);
    switchToGlobe(b.sites[0].lat, b.sites[0].lon, 4.6);
    $("#biome-card-kicker").textContent = b.tagline;
    $("#biome-card-title").textContent = b.label;
    $("#biome-card-desc").textContent = b.description;

    const sitesBox = $("#biome-card-sites");
    sitesBox.innerHTML = "";
    b.sites.forEach((ps) => {
      const btn = document.createElement("button");
      btn.className = "biome-preview-item";
      btn.innerHTML = `<strong>${ps.name} · ${ps.region}</strong><span>Planned wildlife: ${(ps.preview || []).join(", ")}</span>`;
      btn.onclick = () => flyGlobeTo(ps.lat, ps.lon, 3.6);
      sitesBox.appendChild(btn);
    });
  }
}

// ============================================================================
// Fuzzy Search
// ============================================================================
const searchInput = $("#search-input");
const searchResults = $("#search-results");

function norm(str) {
  return (str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036fʻ’']/g, "")
    .toLowerCase();
}

function renderSearch(query) {
  const q = norm(query).trim();
  if (!q) {
    searchResults.hidden = true;
    return;
  }

  const matchedSites = DIVE_SITES.filter((s) =>
    norm(`${s.name} ${s.region} ${s.subregion} ${s.activityType} ${s.vibe}`).includes(q)
  ).slice(0, 5);

  const matchedSpecies = Object.values(SPECIES)
    .filter((sp) =>
      norm(`${sp.name} ${sp.shortName} ${sp.localName} ${sp.scientific} ${sp.group} ${sp.edible.status} ${sp.edible.verdict} ${sp.edible.taste}`).includes(q)
    )
    .slice(0, 7);

  if (!matchedSites.length && !matchedSpecies.length) {
    searchResults.innerHTML = `<div class="search-group">No matches found for “${query}”</div>`;
    searchResults.hidden = false;
    return;
  }

  searchResults.innerHTML = "";
  if (matchedSites.length) {
    const hdr = document.createElement("div");
    hdr.className = "search-group";
    hdr.textContent = "Dive & Snorkel Bays";
    searchResults.appendChild(hdr);
    matchedSites.forEach((s) => {
      const btn = document.createElement("button");
      btn.className = "search-item";
      btn.innerHTML = `<div><strong>${s.name}</strong><span>${s.subregion}</span></div><span class="search-tag">${s.species.length} species</span>`;
      btn.onclick = () => {
        searchResults.hidden = true;
        searchInput.value = "";
        openSite(s.id);
      };
      searchResults.appendChild(btn);
    });
  }

  if (matchedSpecies.length) {
    const hdr = document.createElement("div");
    hdr.className = "search-group";
    hdr.textContent = "Ocean Wildlife";
    searchResults.appendChild(hdr);
    matchedSpecies.forEach((sp) => {
      const eMeta = EDIBLE_META[sp.edible.status];
      const locs = SPECIES_LOCATIONS[sp.id] || [];
      const btn = document.createElement("button");
      btn.className = "search-item";
      btn.innerHTML = `<div><strong>${sp.name}</strong><span>${sp.localName} · ${locs.length} site${locs.length === 1 ? "" : "s"}</span></div><span class="search-tag">${eMeta.badge}</span>`;
      btn.onclick = () => {
        searchResults.hidden = true;
        searchInput.value = "";
        openSpecimen(sp.id, locs[0]?.site.id || null, "map");
      };
      searchResults.appendChild(btn);
    });
  }

  searchResults.hidden = false;
}

searchInput.addEventListener("input", (e) => renderSearch(e.target.value));
searchInput.addEventListener("focus", (e) => {
  if (e.target.value.trim()) renderSearch(e.target.value);
});
document.addEventListener("click", (e) => {
  if (!$("#search-wrap").contains(e.target)) searchResults.hidden = true;
});

function showToast(msg) {
  const el = document.createElement("div");
  el.textContent = msg;
  $("#toast").appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

// ============================================================================
// Pointer, Wheel & Keyboard Controls (Globe + Dive Mode + Specimen)
// ============================================================================
let dragging = false;
let dragMoved = false;
let lastX = 0;
let lastY = 0;
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
const diveHoverTag = $("#dive-hover-tag");

let startX=0,startY=0;
function beginDrag(e) {
  if (!e.isPrimary || e.button!==0) return;
  startX=e.clientX; startY=e.clientY;
  if(state.view==="globe"){
    state.tYaw=state.gYaw;
    state.tPitch=state.gPitch;
  }
  dragging = true;
  dragMoved = false;
  lastX = e.clientX;
  lastY = e.clientY;
  (e.target.closest(".pin-label") || canvas).setPointerCapture(e.pointerId);
}
for(const target of [canvas,labelsEl]){
  target.addEventListener("pointerdown",beginDrag);
  target.addEventListener("pointercancel",()=>{dragging=false;dragMoved=true;});
  target.addEventListener("lostpointercapture",()=>{dragging=false;});
}
function rotateEarth(e){
  if(!dragging || !e.isPrimary)return;
  if(Math.hypot(e.clientX-startX,e.clientY-startY)>4)dragMoved=true;
  if(!dragMoved)return;
  const perPixel=2*Math.tan(globeCam.fov*Math.PI/360)*(state.gDist-EARTH_R)/(EARTH_R*innerHeight);
  state.gYaw=state.tYaw-= (e.clientX-lastX)*perPixel;
  state.gPitch=state.tPitch=clamp(state.tPitch+(e.clientY-lastY)*perPixel,-1.54,1.54);
  lastX=e.clientX;lastY=e.clientY;
}
labelsEl.addEventListener("pointermove",rotateEarth);
labelsEl.addEventListener("pointerup",()=>{dragging=false;});
labelsEl.addEventListener("click",e=>{
  if(dragMoved && e.detail>0)e.stopPropagation();
},true);

canvas.addEventListener("pointermove", (e) => {
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

  if (state.view === "specimen") {
    if (dragging && state.useFallback3D) {
      turnModel(e.clientX-lastX,e.clientY-lastY);
      lastX=e.clientX;lastY=e.clientY;
    } else livingStage.setPointerNDC(pointerNDC.x, pointerNDC.y);
    return;
  }

  if (state.view === "dive") {
    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 3) dragMoved = true;
      lastX = e.clientX;
      lastY = e.clientY;
      place.look(dx, dy);
      return;
    }
    const actor = place.pick(pointerNDC);
    place.setHovered(actor);
    canvas.classList.toggle("over", !!actor);
    return;
  }

  if (dragging && state.view === "globe") {
    rotateEarth(e);
    return;
  }

  if (state.view === "globe") {
    raycaster.setFromCamera(pointerNDC, globeCam);
    const activePins = state.biome === "ocean" ? pinObjects : biomePinObjects;
    const hits = raycaster.intersectObjects(activePins.map((p) => p.hitMesh));
    canvas.classList.toggle("over", hits.length > 0);
  }
});

canvas.addEventListener("pointerup", (e) => {
  if(!dragging || !e.isPrimary)return;
  pointerNDC.set(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight);
  dragging = false;
  if (dragMoved) return;

  if (state.view === "dive") {
    const actor = place.pick(pointerNDC);
    if (actor && state.activeSiteId) {
      markSpotted(state.activeSiteId, actor.sp.id, false);
      if (isLand(state.activeSiteId)) {
        place.turnTo = actor;
        openLandNote(actor.sp);
        return;
      }
      openSpecimen(actor.sp.id, state.activeSiteId, "dive");
    } else if (isLand(state.activeSiteId)) closeLandNote();
    return;
  }

  if (state.view === "globe") {
    raycaster.setFromCamera(pointerNDC, globeCam);
    const activePins = state.biome === "ocean" ? pinObjects : biomePinObjects;
    const hits = raycaster.intersectObjects(activePins.map((p) => p.hitMesh));
    if (hits.length > 0) {
      const { site, previewSite } = hits[0].object.userData;
      if (site) openSite(site.id);
      else if (isLand(previewSite?.id)) enterDive(previewSite.id);
      else if (previewSite) {
        flyGlobeTo(previewSite.lat, previewSite.lon, 3.6);
        showToast(`${previewSite.name} — planned for ${state.biome} mode`);
      }
    }
  }
});

canvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    if (state.view === "dive") {
      place.swim(-Math.sign(e.deltaY) * 1.15);
    } else if (state.view === "globe") {
      const factor = 1 + Math.sign(e.deltaY) * 0.12;
      const nextDist = state.tDist * factor;
      if (nextDist < 3.05 && state.biome === "ocean" && !state.rangeSpeciesId) {
        const dir = globeCam.position.clone().normalize();
        const lat = (Math.asin(clamp(dir.y, -1, 1)) * 180) / Math.PI;
        const lon = (Math.atan2(dir.z, -dir.x) * 180) / Math.PI - 180;
        const normLon = ((lon + 540) % 360) - 180;
        switchToRegionMap(lat, normLon, 7.2, false);
        return;
      }
      state.tDist = clamp(nextDist, 3.08, 8.2);
    } else if (state.view === "specimen") {
      (state.useFallback3D ? zoomModel : factor=>livingStage.zoomBy(factor))(e.deltaY < 0 ? 1.1 : 0.91);
    }
  },
  { passive: false }
);

window.addEventListener("keydown", (e) => {
  if (document.activeElement === searchInput) return;
  if (state.view === "dive") place.setKey(e.code, true);
  if (e.key === "Escape") {
    searchResults.hidden = true;
    if (state.view === "specimen") $("#specimen-back").click();
    else if (!$("#land-note").hidden) closeLandNote();
    else if (state.view === "dive") $("#dive-surface").click();
    else if (state.activeSiteId) $("#site-back").click();
  }
});

window.addEventListener("keyup", (e) => {
  place.setKey(e.code, false);
});

// ============================================================================
// Wire Up Buttons
// ============================================================================
$("#brand").onclick = (e) => {
  e.preventDefault();
  setBiome("ocean", true);
};

$$("#biome-nav button").forEach((b) => {
  b.onclick = () => setBiome(b.dataset.biome, true);
});
$("#biome-return").onclick = () => setBiome("ocean", true);

$("#sw-globe").onclick = () => {
  const site = DIVE_SITES.find((s) => s.id === state.activeSiteId);
  switchToGlobe(site ? site.lat : reefMap.lat, site ? site.lon : reefMap.lon, 4.6);
};
$("#sw-satellite").onclick = () => {
  reefMap.setStyle("satellite");
  if (state.view === "globe") switchToRegionMap(20.4, -156.8, 7.4, false);
  updateMapSwitcherUI();
};
$("#sw-storybook").onclick = () => {
  reefMap.setStyle("storybook");
  if (state.view === "globe") switchToRegionMap(20.4, -156.8, 7.4, false);
  updateMapSwitcherUI();
};

const REGION_JUMPS = {
  hawaii:   { lat: 20.55, lon: -156.9, zoom: 7.4,  globe: false },
  indo:     { lat: -3.5,  lon: 132.0,  zoom: 4.9,  globe: false },
  americas: { lat: 18.0,  lon: -102.0, zoom: 4.6,  globe: false },
  redsea:   { lat: 27.72, lon: 34.25,  zoom: 9.5,  globe: false },
  globe:    { lat: 14.0,  lon: -140.0, dist: 5.8,  globe: true  },
};

$$("#quick-regions button").forEach((b) => {
  b.onclick = () => {
    $$("#quick-regions button").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    const j = REGION_JUMPS[b.dataset.jump];
    if (!j) return;
    if (j.globe) switchToGlobe(j.lat, j.lon, j.dist);
    else switchToRegionMap(j.lat, j.lon, j.zoom, false);
  };
});

$("#journal-toggle").onclick = () => setJournalCollapsed(!state.journalCollapsed);

$("#site-back").onclick = () => {
  const site = DIVE_SITES.find((s) => s.id === state.activeSiteId);
  switchToGlobe(site ? site.lat : 20.2, site ? site.lon : -156.6, 4.7);
};

$("#site-zoom-island").onclick = () => {
  const site = DIVE_SITES.find((s) => s.id === state.activeSiteId);
  if (!site) return;
  if (site.region === "Hawaiʻi") reefMap.flyTo(20.45, -156.75, 7.4);
  else reefMap.flyTo(site.lat, site.lon, 7.2);
};

$("#btn-dive-in").onclick = () => {
  if (state.activeSiteId) enterDive(state.activeSiteId, true);
};

$("#dive-surface").onclick = () => {
  if (isLand(state.activeSiteId)) return setBiome("dinosaurs", true);
  if (state.activeSiteId) openSite(state.activeSiteId);
  else switchToGlobe(20.2, -156.6, 4.7);
};

$$("#site-filters button").forEach((b) => {
  b.onclick = () => {
    state.siteFilter = b.dataset.filter;
    $$("#site-filters button").forEach((x) => x.classList.toggle("active", x === b));
    const site = DIVE_SITES.find((s) => s.id === state.activeSiteId);
    if (site) renderSiteSpecies(site);
  };
});

$("#specimen-back").onclick = () => {
  if (state.returnView === "dive" && state.activeSiteId) {
    enterDive(state.activeSiteId, false);
  } else if (state.activeSiteId) {
    openSite(state.activeSiteId);
  } else {
    switchToGlobe(20.2, -156.6, 4.7);
  }
};

$$("#view-modes button").forEach((b) => {
  b.onclick = () => {
    const sp = SPECIES[state.activeSpeciesId];
    if (!sp || b.disabled || b.dataset.mode === state.specimenArtMode) return;
    loadSpecimenVisual(sp, b.dataset.mode);
  };
});

$("#btn-pause").onclick = () => {
  livingStage.paused = !livingStage.paused;
  fallback3dStage.paused = livingStage.paused;
  const btn = $("#btn-pause");
  btn.classList.toggle("active", livingStage.paused);
  btn.setAttribute("aria-pressed", String(livingStage.paused));
  btn.textContent = livingStage.paused ? "Resume" : "Pause";
};

$("#btn-range").onclick = () => {
  if (state.activeSpeciesId) showSpeciesRangeOnGlobe(state.activeSpeciesId);
};
$("#range-clear").onclick = clearRangeMap;

$("#btn-plus").onclick = () => {
  if (state.view === "dive") place.swim(1.6);
  else if (state.view === "map") reefMap.zoomBy(1.2);
  else if (state.view === "specimen") (state.useFallback3D ? zoomModel : factor=>livingStage.zoomBy(factor))(1.18);
  else {
    const next = state.tDist * 0.8;
    if (next < 3.1 && state.biome === "ocean") switchToRegionMap(20.45, -156.75, 7.4, false);
    else state.tDist = clamp(next, 3.1, 8.2);
  }
};

$("#btn-minus").onclick = () => {
  if (state.view === "dive") place.swim(-1.6);
  else if (state.view === "map") reefMap.zoomBy(-1.2);
  else if (state.view === "specimen") (state.useFallback3D ? zoomModel : factor=>livingStage.zoomBy(factor))(0.84);
  else state.tDist = clamp(state.tDist * 1.25, 3.1, 8.2);
};

$("#btn-home").onclick = () => {
  if (state.view === "dive") place.resetView();
  else if (state.view === "specimen") {resetModel(); livingStage.resetView();}
  else if (state.view === "map" && state.activeSiteId) openSite(state.activeSiteId);
  else {
    clearRangeMap();
    switchToGlobe(20.2, -156.6, 4.7);
  }
};

$("#sound").onclick = () => {
  const on = soundscape.toggle();
  const btn = $("#sound");
  btn.classList.toggle("active", on);
  btn.setAttribute("aria-pressed", String(on));
  showToast(on ? "Ocean soundscape on" : "Ocean soundscape muted");
};

$("#about-btn").onclick = () => $("#about-dialog").showModal();

// ============================================================================
// Resize & Animation Loop
// ============================================================================
function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, true);
  globeCam.aspect = w / h;
  globeCam.fov=2*Math.atan(Math.tan(21*Math.PI/180)*Math.max(1,h/w))*180/Math.PI;
  globeCam.updateProjectionMatrix();
  fallback3dCam.aspect = w / h;
  fallback3dCam.updateProjectionMatrix();
  diveScene.resize(w, h);
  landScene?.resize(w, h);
  livingStage.resize(w, h);
  reefMap.resize();
  updateMapPanelOffset();
}
window.addEventListener("resize", onResize);
onResize();
buildRegionalList();
updateMapSwitcherUI();

{
  const opening = arrival;
  flyGlobeTo(20.2, -156.6, 7.0);
  arrival = opening;
}

let prevTime = performance.now();
const projVec = new THREE.Vector3();

function updatePinLabels(w, h, elapsed) {
  const activePins = state.biome === "ocean" ? pinObjects : biomePinObjects;
  const camDir = globeCam.position.clone().normalize();
  const placed = [];
  const pinScale = clamp((state.gDist - 1.6) / 3.2, 0.42, 1.0);

  activePins.forEach((p, idx) => {
    p.group.scale.setScalar(pinScale);
    const pulse = 1 + 0.3 * Math.sin(elapsed * 2.2 + idx * 0.7);
    p.halo.scale.setScalar(pulse);
    p.halo.material.opacity = 0.65 - 0.32 * ((pulse - 0.7) / 0.6);

    const facing = p.normal.dot(camDir);
    if (facing < EARTH_R/state.gDist+.02) {
      p.labelEl.style.visibility = "hidden";
      return;
    }

    projVec.copy(p.pos).project(globeCam);
    if (projVec.z > 1) {
      p.labelEl.style.visibility = "hidden";
      return;
    }

    const sx = (projVec.x * 0.5 + 0.5) * w;
    const sy = (-projVec.y * 0.5 + 0.5) * h;

    const leftSafe = w > 960 ? 276 : 20;
    const rightSafe = 60;
    if (sx < leftSafe || sx > w - rightSafe) {
      p.labelEl.style.visibility = "hidden";
      return;
    }

    const hideOrbitOverlap =
      state.gDist > 3.8 &&
      (p.item.id === "kona-manta" || p.item.id === "kealakekua-bay") &&
      !state.rangeSpeciesId;
    if (hideOrbitOverlap) {
      p.labelEl.style.visibility = "hidden";
      return;
    }

    if(!state.rangeSpeciesId && state.gDist>5.3 && placed.some(pt=>Math.hypot(sx-pt.x,sy-pt.y)<55)){
      p.labelEl.style.visibility="hidden";
      return;
    }
    let finalY = sy;
    for (const prev of placed) {
      if (Math.abs(sx - prev.x) < 151 && Math.abs(finalY - prev.y) < 28) {
        finalY = prev.y - 30;
      }
    }

    const halfWidth=p.labelEl.offsetWidth/2+6;
    const labelX=clamp(sx,(w>960?248:0)+halfWidth,w-halfWidth);
    if (finalY < 92 || finalY > h - 50) {
      p.labelEl.style.visibility = "hidden";
      return;
    }

    placed.push({ x: sx, y: finalY });
    p.labelEl.style.visibility = "visible";
    p.labelEl.style.transform = `translate(${labelX.toFixed(1)}px, ${finalY.toFixed(1)}px) translate(-50%, -140%)`;
  });
}

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - prevTime) * 0.001);
  prevTime = now;
  const elapsed = now * 0.001;

  if (state.view === "globe") {
    const smooth = 1 - Math.exp(-dt * 6.5);
    state.gYaw = lerp(state.gYaw, state.tYaw, smooth);
    state.gPitch = lerp(state.gPitch, state.tPitch, smooth);
    state.gDist = lerp(state.gDist, state.tDist, smooth);
    if (arrival) {
      if (earthReady() || elapsed > 6) arrival.t += dt / ARRIVAL.seconds;
      const left = Math.pow(1 - Math.min(1, arrival.t), 3);
      state.gYaw = state.tYaw + ARRIVAL.turn * left;
      state.gDist = state.tDist + ARRIVAL.back * left;
      if (arrival.t >= 1) endArrival();
    }

    const u = earthMat.uniforms;
    u.uFade.value = Math.min(1, u.uFade.value + dt / 1.2);
    u.uLights.value = lerp(u.uLights.value, wantedEarth ? 0 : 1, smooth);
    const cosP = Math.cos(state.gPitch);
    globeCam.position.set(
      Math.sin(state.gYaw) * cosP * state.gDist,
      Math.sin(state.gPitch) * state.gDist,
      Math.cos(state.gYaw) * cosP * state.gDist
    );
    globeCam.lookAt(0, 0, 0);

    const inset=innerWidth>960 && !$("#list").hidden ? 248 : 0;
    // The ancient Earth is centered in the space its card leaves free
    const past=wantedEarth?1:0,wide=innerWidth>960;
    pastShift=lerp(pastShift,past,smooth);
    globeCam.setViewOffset(innerWidth,innerHeight,-inset/2-(wide?170*pastShift:0),-27+(wide?0:innerHeight*.23*pastShift),innerWidth,innerHeight);
    sunDir.set(-.75,.53,.49).normalize().applyQuaternion(globeCam.quaternion);
    renderer.render(globeScene, globeCam);
    updatePinLabels(window.innerWidth, window.innerHeight, elapsed);
  } else if (state.view === "map") {
    reefMap.render(dt);
  } else if (state.view === "dive") {
    place.update(dt);
    place.render(renderer);

    // Floating hover tag above whichever swimming fish is under the cursor
    if (place.hovered) {
      const spPos = place.screenPosition(place.hovered, window.innerWidth, window.innerHeight, projVec);
      if (spPos) {
        diveHoverTag.hidden = false;
        diveHoverTag.innerHTML = `<strong>${place.hovered.sp.shortName}</strong><span>Click to inspect</span>`;
        diveHoverTag.style.left = `${spPos.x.toFixed(1)}px`;
        diveHoverTag.style.top = `${spPos.y.toFixed(1)}px`;
      } else {
        diveHoverTag.hidden = true;
      }
    } else {
      diveHoverTag.hidden = true;
    }
  } else {
    if (!$("#field-photo").hidden) return;
    if (state.useFallback3D) {
      frameModel(fallback3dStage,fallback3dCam,state.journalCollapsed);
      if(!fallback3dStage.paused) fallback3dStage.update(dt);
      fallback3dStage.render(renderer, fallback3dCam);
    } else {
      livingStage.update(dt, !state.journalCollapsed);
      renderer.render(livingStage.scene, livingStage.camera);
    }
  }
}

requestAnimationFrame(animate);

// Shareable entry into an existing dive site.
const requestedDive = new URLSearchParams(location.search).get("dive");
const requestedAnimal = new URLSearchParams(location.search).get("inspect");
if (requestedAnimal && DIVE_SITES.some(s=>s.id===requestedDive && s.species.some(e=>e.id===requestedAnimal))) {
  openSpecimen(requestedAnimal,requestedDive,"dive");
} else if (isLand(requestedDive)) {
  chosenLand = siteById(requestedDive);
  setBiome("dinosaurs", false);
  enterDive(requestedDive);
} else if (requestedDive) enterDive(requestedDive);
else if (new URLSearchParams(location.search).has("dinosaurs")) setBiome("dinosaurs", false);
