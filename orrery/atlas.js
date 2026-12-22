import * as T from "./three.js";
const A = window.Astronomy,
  $ = (s) => document.querySelector(s),
  on = (s, f) => ($(s).onclick = f),
  V = T.Vector3,
  rad = Math.PI / 180,
  tau = 2 * Math.PI,
  AU = 149597870.7,
  day = 86400000,
  clamp = T.MathUtils.clamp;
const data = [
  [
    "Sun",
    "Yellow dwarf",
    1392700,
    0,
    0,
    0,
    1.18,
    "#ffad46",
    "Our star turns hydrogen into helium at its core. The glowing granules on its visible surface trace hot plasma rising and cooler plasma sinking.",
  ],
  [
    "Mercury",
    "Rocky planet",
    4879,
    0.3871,
    87.969,
    2.55,
    0.31,
    "#c9b4a0",
    "One sunrise to the next takes 176 Earth days here. Despite the fierce sunlight, permanently shadowed polar craters shelter water ice.",
  ],
  [
    "Venus",
    "Rocky planet",
    12104,
    0.7233,
    224.701,
    4.35,
    0.47,
    "#f5c783",
    "Sulfuric acid clouds hide a rocky landscape. A thick blanket of carbon dioxide keeps the ground hot enough to melt lead. Venus spins backward.",
  ],
  [
    "Earth",
    "Ocean world",
    12742,
    1,
    365.256,
    6.25,
    0.54,
    "#61baff",
    "Liquid water covers about 71% of Earth. Follow the line between daylight and darkness to see sunlight glint off the ocean and city lights emerge.",
  ],
  [
    "Mars",
    "Rocky planet",
    6779,
    1.5237,
    686.98,
    8.25,
    0.4,
    "#dd7642",
    "Oxidized iron gives Mars its rust color. Ancient river valleys cut through the highlands, and the volcano Olympus Mons rises more than 20 km above its surroundings.",
  ],
  [
    "Jupiter",
    "Gas giant",
    139820,
    5.2026,
    4332.59,
    11.65,
    1.01,
    "#efc7a0",
    "Bands of ammonia clouds race in opposing directions. The Great Red Spot is a vast anticyclone that astronomers have watched for over 150 years.",
  ],
  [
    "Saturn",
    "Gas giant",
    116460,
    9.5549,
    10759.22,
    15.55,
    0.87,
    "#ecd39f",
    "The bright rings are countless pieces of water ice. Look for the Cassini Division, a wide gap sculpted in part by the gravity of the moon Mimas.",
  ],
  [
    "Uranus",
    "Ice giant",
    50724,
    19.2184,
    30688.5,
    19.65,
    0.7,
    "#93dfeb",
    "Uranus rolls around the Sun on its side. Its extreme axial tilt lets each pole spend about 42 Earth years in continuous sunlight, then 42 in darkness.",
  ],
  [
    "Neptune",
    "Ice giant",
    49244,
    30.11,
    60182,
    23.8,
    0.68,
    "#639afe",
    "Sunlight here is about 900 times fainter than on Earth. Yet winds can reach more than 2,000 km/h, the fastest measured on any planet.",
  ],
];
const stars = [
  [
    32349,
    "Sirius",
    "Main sequence",
    8.6,
    9940,
    "#d6eaff",
    "The brightest star in our night sky has a faint companion, Sirius B. This white dwarf packs roughly the mass of the Sun into a sphere about the size of Earth.",
  ],
  [
    27989,
    "Betelgeuse",
    "Red supergiant",
    550,
    3500,
    "#ff7734",
    "The ruddy shoulder of Orion is a pulsating supergiant. Its outer atmosphere sheds material into space, where cooling gas can form dust.",
  ],
  [
    24436,
    "Rigel",
    "Blue supergiant",
    860,
    12100,
    "#a4caff",
    "Orion’s blue foot shines across hundreds of light-years. Its high surface temperature shifts much of its output into ultraviolet light.",
  ],
  [
    11767,
    "Polaris",
    "Yellow supergiant",
    447,
    6000,
    "#fff1ca",
    "Earth’s rotation axis points close to Polaris today. It is also a Cepheid variable, gently expanding and contracting every four days.",
  ],
  [
    91262,
    "Vega",
    "Main sequence",
    25,
    9600,
    "#c7e1ff",
    "Vega spins so fast that its equator bulges. From Earth we see it almost pole-on, looking toward a region hotter than its equator.",
  ],
  [
    71683,
    "Alpha Centauri A",
    "Main sequence",
    4.37,
    5790,
    "#ffdb91",
    "This Sun-like star and Alpha Centauri B orbit each other in about 80 years. The smaller Proxima Centauri is the nearest star to our Sun.",
  ],
  [
    69673,
    "Arcturus",
    "Orange giant",
    36.7,
    4290,
    "#ffa650",
    "Follow the curve of the Big Dipper’s handle to Arcturus. After using up the hydrogen in its core, this star expanded into an orange giant.",
  ],
  [
    80763,
    "Antares",
    "Red supergiant",
    550,
    3660,
    "#ff7937",
    "The red heart of Scorpius is so large that, placed at the center of our system, its visible surface would extend beyond the orbit of Mars.",
  ],
  [
    30438,
    "Canopus",
    "Bright giant",
    310,
    7400,
    "#fff4dd",
    "A beacon in the southern sky, Canopus is the second-brightest star seen at night. Spacecraft have used it as a reference for navigation.",
  ],
];
const canvas = $("#space"),
  renderer = new T.WebGLRenderer({ canvas, antialias: true }),
  scene = new T.Scene(),
  sky = new T.Scene(),
  cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 500),
  scam = new T.PerspectiveCamera(68, 1, 0.01, 100);
renderer.autoClear = false;
renderer.setClearColor(0x03070e);
const loader = new T.TextureLoader(),
  load = (f) => {
    let t = loader.load(f);
    t.wrapS = T.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  };
const tex = data.map(([n]) =>
    load(
      ({ Venus: "venus_atmosphere", Earth: "earth_daymap" }[n] ||
        n.toLowerCase()) + ".jpg",
    ),
  ),
  cloud = load("earth_clouds.jpg"),
  night = load("earth_nightmap.jpg");
const vertexShader = `
varying vec3 normalV;varying vec2 coord;
void main(){coord=uv;normalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`;
const fragmentShader = `
varying vec3 normalV;varying vec2 coord;
uniform sampler2D surface,cloud,night;
uniform vec3 sun,tint;
uniform float tick,body,star;
void main(){
vec3 n=normalize(normalV);vec2 uv0=coord;
float facing=max(n.z,0.),rim=pow(1.-facing,3.);
if(star>0.){
vec3 a=texture2D(surface,uv0+vec2(tick*.003,0.)).rgb;
float b=texture2D(surface,uv0*vec2(3.,2.)-vec2(tick*.005,0.)).g;
float heat=a.g*.85+b*.44+.075*sin(tick+26.*a.r+10.*b);
float fire=smoothstep(.28,1.22,heat);
vec3 light=tint*(.66+fire*.69)+pow(fire,4.)*.26;
if(body==0.)light=mix(vec3(.82,.16,.025),vec3(1.3,.89,.32),fire)+vec3(.04,.12,.42)*pow(fire,5.);
gl_FragColor=vec4(light*(.65+.35*sqrt(facing))+rim*tint*.35,1.);return;
}
if(body>=5. || body==2.)uv0.x+=.002*tick*sin(uv0.y*55.)*.23;
vec3 base=texture2D(surface,uv0).rgb;
float incidence=dot(n,sun);
float day=smoothstep(-.1,.2,incidence);
vec3 col=base*(.055+.99*pow(max(incidence,0.),.54));
if(body==3.){
float water=smoothstep(.015,.15,base.b-base.r);
float cover=texture2D(cloud,coord+vec2(.00065*tick,0.)).r;
float spec=pow(max(0.,dot(reflect(-sun,n),vec3(0.,0.,1.))),58.);
col+=water*spec*vec3(.95,.86,.66)*day;
col+=texture2D(night,coord).rgb*(1.-day)*1.3;
col=mix(col,vec3(.12+.98*sqrt(max(incidence,0.))),cover*.96);
col+=vec3(.18,.51,1.)*pow(1.-facing,2.)*(.23+.85*day);
}
if(body>1.)col+=tint*rim*(.11+.28*day);
gl_FragColor=vec4(col,1.);
}`;
function glowTexture() {
  let c = document.createElement("canvas");
  c.width = c.height = 512;
  let ctx = c.getContext("2d"),
    g = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
  for (let [x, a] of [
    [0, 1],
    [0.158, 1],
    [0.174, 0.58],
    [0.21, 0.36],
    [0.34, 0.12],
    [0.6, 0.035],
    [1, 0],
  ])
    g.addColorStop(x, "rgba(255,255,255," + a + ")");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  return new T.CanvasTexture(c);
}
const halo = glowTexture(),
  sphere = new T.SphereGeometry(1, 128, 80);
function body(i, color) {
  let stellar = i === 0,
    group = new T.Group(),
    uniforms = {
      surface: { value: tex[i] },
      cloud: { value: cloud },
      night: { value: night },
      sun: { value: new V() },
      tick: { value: 0 },
      body: { value: i },
      star: { value: +stellar },
      tint: { value: new T.Color(color).convertLinearToSRGB() },
    };
  let globe = new T.Mesh(
    sphere,
    new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms }),
  );
  group.add(globe);
  if (stellar || i === 3) {
    let sprite = new T.Sprite(
      new T.SpriteMaterial({
        map: halo,
        color,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        opacity: stellar ? 1 : 0.17,
      }),
    );
    sprite.scale.setScalar(stellar ? 7 : 6);
    group.add(sprite);
  }
  if (i === 6) {
    let ring = new T.RingGeometry(1.17, 2.32, 256),
      attr = ring.attributes;
    for (let j = 0; j < attr.position.count; j++)
      attr.uv.setXY(
        j,
        (new V().fromBufferAttribute(attr.position, j).length() - 1.17) / 1.15,
        0.5,
      );
    let map = load("ring.png");
    map.colorSpace = T.SRGBColorSpace;
    let rings = new T.Mesh(
      ring,
      new T.MeshBasicMaterial({
        map,
        side: T.DoubleSide,
        transparent: true,
        depthWrite: false,
        color: 0xe4d4b7,
      }),
    );
    rings.rotation.x = -Math.PI / 2;
    group.add(rings);
  }
  scene.add(group);
  return { group, globe, uniforms };
}
let worlds = data.map((d, i) => body(i, d[7])),
  stellar = body(0, "#ffd895");
stellar.uniforms.body.value = -1;
let time = Date.now(),
  live = true,
  run = true,
  sign = 1,
  rate = 1,
  lo = Date.UTC(1900, 0),
  hi = Date.UTC(2101, 0) - 1;
let skyMode = false,
  focus = -1,
  trueScale = false,
  paths = true,
  zoom = 1,
  yaw = 0.38,
  pitch = 0.65,
  W,
  H,
  mobile,
  lastOrbit = -Infinity,
  labels = [],
  targetLight = new V(),
  lastUpdate = 0;
function eq(v) {
  return new V(v.x, v.z, -v.y).applyAxisAngle(new V(1, 0, 0), -23.43928 * rad);
}
const helio = (i, ms) => eq(A.HelioVector(data[i][0], new Date(ms)));
function factor(i) {
  return trueScale ? 0.79 : data[i][5] / data[i][3];
}
const tracks = data.map((d, i) => {
  if (!i) return;
  let line = new T.Line(
    new T.BufferGeometry(),
    new T.LineBasicMaterial({
      color: 0x96b1cf,
      transparent: true,
      opacity: 0.28,
    }),
  );
  scene.add(line);
  return line;
});
function orbits() {
  lastOrbit = time;
  for (let i = 1; i < 9; i++) {
    const pts = [];
    for (let j = 0; j <= 220; j++)
      pts.push(helio(i, time + day * data[i][4] * (j / 220 - 0.5)));
    tracks[i].geometry.dispose();
    tracks[i].geometry = new T.BufferGeometry().setFromPoints(pts);
  }
}
const catalog = await (await fetch("stars.json")).json();
const coords = [],
  rgb = [],
  bright = [];
for (let [id, ra, dec, mag, bv] of catalog) {
  let v = eq({
    x: Math.cos(dec * rad) * Math.cos(ra * rad),
    y: Math.cos(dec * rad) * Math.sin(ra * rad),
    z: Math.sin(dec * rad),
  });
  let s = stars.find((x) => x[0] === id);
  if (s) s.dir = v.clone();
  coords.push(...v.multiplyScalar(20).toArray());
  rgb.push(
    ...new T.Color(bv > 1 ? "#ffca91" : bv < 0.15 ? "#bedbff" : "#fff6ed")
      .convertLinearToSRGB()
      .toArray(),
  );
  bright.push(mag);
}
let points = new T.BufferGeometry();
for (let [k, a, n] of [
  ["position", coords, 3],
  ["color", rgb, 3],
  ["mag", bright, 1],
])
  points.setAttribute(k, new T.Float32BufferAttribute(a, n));
const sm = new T.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: T.AdditiveBlending,
  uniforms: { power: { value: 1 }, px: { value: 1 } },
  vertexShader: `
attribute float mag;attribute vec3 color;varying vec3 c;uniform float power,px;
void main(){c=color*power*clamp(1.3-mag*.15,.23,1.4);gl_PointSize=px*(2.+pow(max(0.,6.-mag),2.)*.36);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader: `
varying vec3 c;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c,exp(-45.*r*r)+.2*exp(-10.*r*r));}`,
});
sky.add(new T.Points(points, sm));
const dust = new T.Mesh(
  new T.SphereGeometry(40, 72, 48),
  new T.MeshBasicMaterial({
    map: load("stars_milky_way.jpg"),
    side: T.BackSide,
    transparent: true,
    opacity: 0.13,
    depthWrite: false,
  }),
);
dust.material.map.colorSpace = T.SRGBColorSpace;
dust.renderOrder = -1;
sky.add(dust);
function axis(i, date) {
  let rot = A.RotationAxis(data[i][0], date),
    up = eq(rot.north).normalize(),
    node = eq({ x: 0, y: 0, z: 1 }).cross(up);
  if (node.length() < 0.00001) node.set(1, 0, 0);
  node.normalize().applyAxisAngle(up, rot.spin * rad);
  if (i === 3) {
    const h = A.SiderealTime(date) * 15 * rad;
    node = eq(
      A.RotateVector(
        A.Rotation_EQD_EQJ(date),
        new A.Vector(Math.cos(h), Math.sin(h), 0, new A.AstroTime(date)),
      ),
    ).normalize();
  }
  worlds[i].group.quaternion.setFromRotationMatrix(
    new T.Matrix4().makeBasis(node, up, new V().crossVectors(node, up)),
  );
}
const list = $("#list"),
  panel = $("article"),
  clock = $("#stamp"),
  slider = $("#time"),
  fmt = (x) => x.toLocaleString("en-US", { maximumFractionDigits: 1 });
let entering = 0;
const selected = () => (skyMode ? stars : data),
  name = (i) => selected()[i][skyMode ? 1 : 0];
function menu() {
  list.replaceChildren();
  $("#labels").replaceChildren();
  labels = selected().map((d, i) => {
    let b = document.createElement("button"),
      label = document.createElement("button");
    b.innerHTML = "<i></i>" + name(i);
    label.textContent = name(i);
    let dot = b.firstChild;
    if (skyMode)
      dot.style.cssText =
        "background:" +
        d[5] +
        ";width:10px;height:10px;box-shadow:0 0 10px " +
        d[5];

    if (!skyMode)
      dot.style.backgroundImage =
        "url(" +
        (({ Venus: "venus_atmosphere", Earth: "earth_daymap" }[d[0]] ||
          d[0].toLowerCase()) +
          ".jpg") +
        ")";
    b.onclick = label.onclick = () => visit(i);
    list.append(b);
    $("#labels").append(label);
    return label;
  });
}
function direction(v) {
  yaw = Math.atan2(v.x, v.z);
  pitch = Math.asin(v.y / v.length());
}
function reset() {
  zoom = 1;
  if (focus >= 0) {
    if (skyMode || !focus) {
      yaw = 0.7;
      pitch = 0.12;
    } else {
      direction(helio(focus, time).negate());
      yaw += 0.94;
      pitch = clamp(pitch + 0.16, -1.35, 1.35);
    }
  } else if (skyMode) {
    direction(
      eq({ x: Math.cos(87 * rad), y: Math.sin(87 * rad), z: -0.08 }).negate(),
    );
  } else {
    yaw = 0.67;
    pitch = mobile ? 1.12 : 0.72;
  }
}
function visit(i) {
  focus = i;
  let close = i >= 0;
  entering = close ? performance.now() : 0;
  panel.hidden = !close;
  list.hidden = close;
  $("#labels").hidden = close;
  $("#modes").hidden = close || skyMode;
  document.body.classList.toggle("close", close);
  $("#tip").textContent = close
    ? "Drag to rotate　 ·　 Pinch or scroll to zoom　 ·　 Esc to return"
    : skyMode
      ? "Drag to scan the sky　 ·　 Select a star"
      : "Drag to orbit　 ·　 Scroll to zoom　 ·　 Select a world";
  if (close) {
    let d = selected()[i];
    $("#back").textContent = skyMode ? "←  All stars" : "←  Solar system";
    $("#kind").textContent = skyMode ? d[2] : d[1];
    $("h1").textContent = name(i);
    $("#copy").textContent = d[skyMode ? 6 : 8];
    $("#more").href = skyMode
      ? "https://simbad.cds.unistra.fr/simbad/sim-id?Ident=HIP+" + d[0]
      : "https://science.nasa.gov/" + d[0].toLowerCase() + "/";
    panel.scrollTop = 0;
  }
  reset();
  lastUpdate = -Infinity;
}
function switchMap(isSky) {
  skyMode = isSky;
  $("#sky").classList.toggle("active", skyMode);
  $("#system").classList.toggle("active", !skyMode);
  menu();
  visit(-1);
}
on("#system", () => switchMap(false));
on("#sky", () => switchMap(true));
on("#back", () => visit(-1));
on("#about", () => $("#info").showModal());
on("#scale", () => {
  trueScale = !trueScale;
  $("#scale").textContent = trueScale
    ? "Scale · True distance"
    : "Scale · Compact";
  reset();
});
on("#paths", () => {
  paths = !paths;
  $("#paths").textContent = "Orbits · " + (paths ? "On" : "Off");
});
function magnify(k) {
  if (focus >= 0 && zoom * k < 0.36) {
    visit(-1);
    return;
  }
  zoom = clamp(
    zoom * k,
    0.36,
    skyMode && focus < 0 ? 6 : focus >= 0 ? 3.5 : trueScale ? 85 : 9,
  );
}
on("#plus", () => magnify(1.32));
on("#minus", () => magnify(1 / 1.32));
on("#home", reset);
canvas.onwheel = (e) => {
  e.preventDefault();
  if (focus < 0 && e.deltaY < 0 && zoom >= 1.4) {
    const hit = nearest(e.x, e.y);
    if (hit) {
      visit(hit.i);
      return;
    }
  }
  magnify(Math.exp(-clamp(e.deltaY, -180, 180) * 0.0016));
};
let fingers = new Map(),
  travel = 0;
const gap = () => {
  let [a, b] = [...fingers.values()];
  return Math.hypot(a.x - b.x, a.y - b.y);
};
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  if (!fingers.size) travel = 0;
  fingers.set(e.pointerId, e);
};
canvas.onpointermove = (e) => {
  let old = fingers.get(e.pointerId);
  if (!old) return;
  let dx = e.x - old.x,
    dy = e.y - old.y,
    g = fingers.size === 2 ? gap() : 0;
  fingers.set(e.pointerId, e);
  travel += Math.hypot(dx, dy);
  if (g) {
    magnify(gap() / g);
    travel = 100;
  } else {
    yaw -= (dx * 0.006) / (skyMode ? zoom : 1);
    pitch = clamp(pitch + (dy * 0.006) / (skyMode ? zoom : 1), -1.56, 1.56);
  }
};
let hits = [];
function nearest(x, y) {
  return hits
    .map((h) => ({ ...h, dist: Math.hypot(h.x - x, h.y - y) }))
    .filter((h) => h.dist < h.r + 12)
    .sort((a, b) => a.dist - b.dist)[0];
}
canvas.onpointerup = (e) => {
  fingers.delete(e.pointerId);
  if (focus < 0 && travel < 6) {
    let h = nearest(e.x, e.y);
    if (h) visit(h.i);
  }
};
canvas.onpointercancel = (e) => fingers.delete(e.pointerId);
canvas.ondblclick = (e) => {
  if (focus >= 0) magnify(1.45);
};
function tickControls() {
  $("#play").textContent = run ? "❚❚" : "▶";
  $("#now").classList.toggle("active", live);
  $("#reverse").classList.toggle("active", sign < 0 && run);
  $("#forward").classList.toggle("active", sign > 0 && run && !live);
  $("#speed").value = rate;
}
function toggle() {
  live = false;
  run = !run;
  tickControls();
}
on("#play", toggle);
on("#now", () => {
  live = run = true;
  rate = sign = 1;
  time = Date.now();
  tickControls();
});
function move(s) {
  sign = s;
  run = true;
  live = false;
  if (rate === 1) rate = 86400;
  tickControls();
}
on("#reverse", () => move(-1));
on("#forward", () => move(1));
$("#speed").onchange = (e) => {
  rate = +e.target.value;
  live = false;
  run = true;
  tickControls();
};
function jump(t) {
  if (!Number.isFinite(t)) return;
  time = clamp(t, lo, hi);
  live = run = false;
  tickControls();
  lastUpdate = -Infinity;
}
slider.min = lo / day;
slider.max = hi / day;
slider.oninput = () => jump(+slider.value * day);
on("#stamp", () => {
  $("#date").value = new Date(time).toISOString().slice(0, 16);
  $("#datebox").showModal();
});
$("form").onsubmit = (e) => {
  e.preventDefault();
  jump(Date.parse($("#date").value + "Z"));
  $("#datebox").close();
};
window.onkeydown = (e) => {
  if ($("dialog[open]") || e.target.matches("input,select")) return;
  if (e.key === "Escape") visit(-1);
  if (e.key === " " && !e.target.matches("button")) {
    e.preventDefault();
    toggle();
  }
  if (e.key === "+" || e.key === "=") magnify(1.2);
  if (e.key === "-") magnify(0.83);
};
function resize() {
  W = innerWidth;
  H = innerHeight;
  mobile = W <= 650;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
  renderer.setSize(W, H);
  sm.uniforms.px.value = renderer.getPixelRatio();
  scam.aspect = W / H;
}
window.onresize = resize;
resize();
switchMap(false);
tickControls();
const query = new URLSearchParams(location.search);
if (query.has("star")) switchMap(true);
let first = selected().findIndex(
  (d, i) =>
    name(i).toLowerCase() ===
    (query.get("planet") || query.get("star") || "").toLowerCase(),
);
if (first >= 0) visit(first);
let prior = performance.now(),
  positions = [],
  previous = "";
function info(date) {
  let d = selected()[focus],
    rows;
  if (skyMode)
    rows = [
      ["Distance", "≈ " + fmt(d[3]) + " light-years"],
      ["Temperature", "≈ " + fmt(d[4]) + " K"],
      ["Catalog", "HIP " + d[0]],
    ];
  else {
    rows = [["Mean diameter", fmt(d[2]) + " km"]];
    if (focus) {
      let v = A.HelioState(d[0], date);
      rows.push(
        [
          "From the Sun",
          fmt((Math.hypot(v.x, v.y, v.z) * AU) / 1e6) + " million km",
        ],
        [
          "Orbital speed",
          ((Math.hypot(v.vx, v.vy, v.vz) * AU) / 86400).toFixed(2) + " km/s",
        ],
        [
          "Orbit",
          d[4] < 730 ? fmt(d[4]) + " days" : fmt(d[4] / 365.256) + " years",
        ],
      );
    } else
      rows.push(
        ["Surface temperature", "≈ 5,772 K"],
        ["Age", "4.6 billion years"],
      );
  }
  let s = rows
    .map(([k, v]) => "<div><span>" + k + "</span>" + v + "</div>")
    .join("");
  if (s !== previous) $("#stats").innerHTML = previous = s;
}
function update(date) {
  if (!skyMode) {
    if (focus < 0 && Math.abs(time - lastOrbit) > day * 365 * 5) orbits();
    worlds.forEach((w, i) => {
      if (focus >= 0 && focus !== i) return;
      positions[i] = i ? helio(i, time) : new V();
      axis(i, date);
    });
  }
  if (focus >= 0) info(date);
}
function layout() {
  let used = [];
  for (let { i, x, y, r } of hits) {
    let l = labels[i],
      w = l.textContent.length * 3.6 + 7;
    let yy = y + r + 4;
    for (let d of [r + 4, -r - 25, r + 24, -r - 45, r + 45, -r - 66, r + 66]) {
      yy = y + d;
      if (
        !used.some(
          (u) => Math.abs(u.x - x) < w + u.w && Math.abs(u.yy - yy) < 19,
        ) &&
        !hits.some(
          (o) =>
            o.i !== i &&
            Math.abs(o.x - x) < w + o.r &&
            Math.abs(o.y - yy - 10) < o.r + 9,
        )
      )
        break;
    }
    used.push({ x, yy, w });
    l.style.left = x + "px";
    l.style.top = yy + "px";
    l.hidden = x < 0 || x > W || yy < 0 || yy > H;
  }
}
function frame(now) {
  const dt = Math.max(0, now - prior);
  prior = now;
  if (live) time = Date.now();
  else if (run) {
    time += dt * sign * rate;
    if (time > hi || time < lo) jump(time);
  }
  const date = new Date(time),
    close = focus >= 0;
  const str = date.toISOString().slice(0, 19).replace("T", "  ") + " UTC";
  if (clock.textContent !== str) {
    clock.textContent = str;
    slider.value = time / day;
  }
  if (
    Math.abs(time - lastUpdate) > (rate === 1 ? 500 : 0) ||
    lastUpdate === -Infinity
  ) {
    update(date);
    lastUpdate = time;
  }
  let dist = close
    ? (focus === 6 && !skyMode ? 2.98 : 1.55) *
      (mobile
        ? Math.max(1.65, (H / W) * (focus === 6 && !skyMode ? 0.89 : 0.82))
        : Math.max(1, (H / W) * 1.45))
    : Math.max(18, ((mobile ? 25.6 : 28) * H) / W);
  if (close)
    dist *= 1 + 1.6 * Math.pow(Math.max(0, 1 - (now - entering) / 650), 3);
  let half = dist / zoom,
    wide = (half * W) / H,
    ox = close && !mobile ? -0.36 * wide : 0,
    oy =
      close && mobile
        ? -0.38 * half
        : !close && mobile
          ? 0.04 * half
          : !close
            ? 0.045 * half
            : 0;
  Object.assign(cam, {
    left: -wide + ox,
    right: wide + ox,
    top: half + oy,
    bottom: -half + oy,
  });
  cam.position
    .set(
      Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      Math.cos(yaw) * Math.cos(pitch),
    )
    .multiplyScalar(160);
  cam.lookAt(0, 0, 0);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  scam.quaternion.copy(cam.quaternion);
  scam.fov = clamp(
    (mobile ? 92 : 68) / (skyMode && !close ? zoom : 1),
    10,
    118,
  );
  scam.updateProjectionMatrix();
  scam.updateMatrixWorld();
  sm.uniforms.power.value = skyMode && !close ? 1.85 : 1.06;
  dust.visible = !skyMode;
  hits = [];
  worlds.forEach(({ group, uniforms }, i) => {
    if (i) {
      tracks[i].visible = paths && !skyMode && !close;
      tracks[i].scale.setScalar(factor(i));
    }
    group.visible = !skyMode && (!close || i === focus);
    if (!group.visible) return;
    group.position
      .copy(positions[i])
      .multiplyScalar(close || !i ? 0 : factor(i));
    let size = close
      ? 1
      : data[i][6] * (trueScale ? 0.125 : mobile && i ? 1.48 : 1);
    if (!close) size = Math.max(size, (half * (mobile ? 10 : 9)) / H);
    group.scale.setScalar(size);
    uniforms.tick.value = now / 1000;
    uniforms.sun.value
      .copy(positions[i])
      .negate()
      .transformDirection(cam.matrixWorldInverse);
    if (!close) {
      let v = group.position.clone().project(cam);
      hits.push({
        x: ((v.x + 1) * W) / 2,
        y: ((1 - v.y) * H) / 2,
        r: (size * H) / (2 * half),
        i,
      });
    }
  });
  stellar.group.visible = skyMode && close;
  if (skyMode && close) {
    stellar.uniforms.tick.value = now / 1000;
    stellar.uniforms.tint.value.set(stars[focus][5]).convertLinearToSRGB();
    stellar.group.children[1].material.color.set(stars[focus][5]);
  }
  if (skyMode && !close)
    stars.forEach((s, i) => {
      let v = s.dir.clone().multiplyScalar(20).project(scam);
      if (v.z > 1 || v.z < 0) {
        labels[i].hidden = true;
        return;
      }
      hits.push({ x: ((v.x + 1) * W) / 2, y: ((1 - v.y) * H) / 2, r: 7, i });
    });
  if (!close) layout();
  renderer.clear();
  renderer.render(sky, scam);
  renderer.clearDepth();
  renderer.render(scene, cam);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
