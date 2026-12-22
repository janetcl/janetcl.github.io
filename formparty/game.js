import * as T from "./three.module.min.js";
const $ = (s) => document.querySelector(s),
  click = (id, f) => ($("#" + id).onclick = f);
document
  .querySelectorAll("[data-i]")
  .forEach((e) => e.insertAdjacentHTML("afterbegin", icons[e.dataset.i]));
const canvas = $("canvas"),
  renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true }),
  scene = new T.Scene(),
  camera = new T.OrthographicCamera(-10, 10, 10, -10, 0.1, 100);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
let az = 0.63,
  el = 0.49,
  scale = 1;
function draw() {
  let w = canvas.clientWidth,
    h = canvas.clientHeight,
    d = Math.max(9, ((w <= 620 ? 11 : 14) * h) / w) / scale;
  Object.assign(camera, {
    top: d,
    bottom: -d,
    left: (-d * w) / h,
    right: (d * w) / h,
  });
  camera.position
    .set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el))
    .multiplyScalar(40);
  let y = w <= 620 && !document.body.classList.contains("training") ? 0.9 : 2.3;
  camera.position.y += y;
  camera.lookAt(0, y, 0);
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
onresize = () => {
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  draw();
};
const light = new T.DirectionalLight(0xfff7e8, 2.05);
light.position.set(-6, 14, 9);
light.castShadow = true;
Object.assign(light.shadow.camera, {
  left: -14,
  right: 14,
  top: 14,
  bottom: -14,
  far: 45,
});
light.shadow.mapSize.set(2048, 2048);
light.shadow.normalBias = 0.025;
scene.add(light, new T.HemisphereLight(0xffffff, 0xdddaca, 1.73));
const geo = [
  new T.BoxGeometry(),
  new T.SphereGeometry(0.5, 32, 24),
  new T.CylinderGeometry(0.5, 0.5, 1, 32),
  new T.ConeGeometry(0.5, 1, 32),
  new T.TorusGeometry(0.35, 0.15, 16, 40),
];
function mesh(g, m, p, s) {
  let a = new T.Mesh(g, m);
  a.position.fromArray(p);
  a.scale.fromArray(s);
  scene.add(a);
  a.receiveShadow = true;
  return a;
}
const base = mesh(
  geo[0],
  new T.MeshStandardMaterial({ color: 0xfffaf0 }),
  [0, -0.25, 0],
  [13, 0.5, 13],
);
mesh(
  geo[0],
  new T.MeshStandardMaterial({ color: 0xb49358 }),
  [0, -0.58, 0],
  [12.9, 0.22, 12.9],
);
let grid = new T.GridHelper(13, 13, 0xcbc5b6, 0xcbc5b6);
grid.position.y = 0.004;
scene.add(grid);
const colors =
  "c84d39 e88335 f7c448 95ac60 29785a 66b6ad 5897bb 21486a 863f32 cd7969 f0aa90 916143 fffdf6 c2beb1 626e69 202c27"
    .split(" ")
    .map((c) => "#" + c);
let drawing = false,
  orbitOnly = false;
let mode = 0,
  c = 2,
  f = 0,
  size = 2,
  shape = 1,
  objects = [],
  past = [],
  future = [],
  pieces = [],
  can = true;
const textures = [
  null,
  ...[1, 2, 3].map((k) => {
    let t = document.createElement("canvas");
    t.width = t.height = 128;
    let ctx = t.getContext("2d");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = "#aaa";
    for (let i = 0; i < 128; i++) {
      if (k === 1)
        for (let j = 0; j < 128; j++) {
          ctx.fillStyle = "rgba(0,0,0," + Math.random() * 0.27 + ")";
          ctx.fillRect(i, j, 1, 1);
        }
      if (k === 2 && i % 32 === 0)
        for (let j = 0; j < 128; j += 32) {
          ctx.beginPath();
          ctx.arc(i + 16, j + 16, 8, 0, 7);
          ctx.fill();
        }
      if (k === 3) {
        for (let j = -128; j < 256; j += 32) ctx.fillRect(j + i, i, 13, 1);
      }
    }
    let map = new T.CanvasTexture(t);
    map.colorSpace = T.SRGBColorSpace;
    return map;
  }),
];
const mats = colors.map((color) =>
  textures.map(
    (map, i) =>
      new T.MeshStandardMaterial({
        color,
        map,
        bumpMap: map,
        bumpScale: 0.08,
        roughness: i ? 0.75 : 0.32,
      }),
  ),
);
function knead(pulls) {
  const g = geo[1].clone(),
    v = g.attributes.position,
    point = new T.Vector3();
  for (const [x, y, z, dx, dy, dz, width] of pulls) {
    const center = new T.Vector3(x, y, z),
      delta = new T.Vector3(dx, dy, dz);
    for (let i = 0; i < v.count; i++) {
      point.fromBufferAttribute(v, i);
      const amount = Math.exp(
        -point.distanceToSquared(center) / (width * width),
      );
      point.addScaledVector(delta, amount);
      v.setXYZ(i, point.x, point.y, point.z);
    }
  }
  g.computeVertexNormals();
  return g;
}
function lump() {
  change(() => {
    objects = [[1, [0, 2.35, 0], [4.7, 4.7, 4.7], 9, 1]];
  });
  $("#reset").click();
}
function grab(e, hit) {
  let index = pieces.indexOf(hit.object);
  if (objects[index]?.[0] !== 1) {
    if (mode === 1) {
      start.brush = false;
      return;
    }
    if (objects.length >= 450) return;
    let p = hit.point.clone().addScaledVector(hit.face.normal, size / 2);
    index = objects.length;
    change(() => add(1, p.toArray(), [size, size, size]));
    start.recorded = true;
  }
  const gesture = start;
  let original = objects[index],
    at = original[2][0],
    center = pieces[index].worldToLocal(hit.point.clone());
  if (gesture.recorded) center.set(0, 0, 0.5);
  function replace(item) {
    if (!gesture.recorded) {
      change(() => (objects[index] = item));
      gesture.recorded = true;
    } else {
      objects[index] = item;
      sync();
    }
  }
  gesture.pull = (dx, dy) => {
    if (mode === 1 || !can) return;
    let pulls = original[5] || [];
    const width = 0.15 + 0.086 * size;
    let delta = new T.Vector3(dx, -dy, 0)
      .applyQuaternion(camera.quaternion)
      .multiplyScalar((camera.top * 2) / canvas.clientHeight / at)
      .clampLength(0, width * 0.96);
    delta.addScaledVector(center.clone().normalize(), delta.length() * 0.35);
    replace([
      ...original.slice(0, 5),
      [...pulls.slice(-63), [...center.toArray(), ...delta.toArray(), width]],
    ]);
    success("pull");
  };
  // Anchor growth to the starting base, independent of frame rate.
  const [x, initialY, z] = original[1];
  const bottom = initialY - at / 2;
  let begin = performance.now();
  function grow(now) {
    if (start !== gesture || gesture.drag || !can) return;
    let d = Math.min(9, at + Math.max(0, now - begin - 250) * 0.002);
    if (d > at) {
      let item = original.slice();
      item[1] = [x, bottom + d / 2, z];
      item[2] = [d, d, d];
      replace(item);
      original = item;
      success("grow");
    }
    if (d < 9) requestAnimationFrame(grow);
  }
  requestAnimationFrame(grow);
}
function show() {
  pieces.forEach((a) => {
    scene.remove(a);
    if (a.userData.clay) a.geometry.dispose();
  });
  pieces = objects.map(([g, p, s, color, finish, pulls]) => {
    let a = mesh(
      pulls?.length ? knead(pulls) : geo[g],
      mats[color][finish],
      p,
      s,
    );
    a.userData.clay = !!pulls?.length;
    a.castShadow = true;
    return a;
  });
  draw();
}
function add(g, p, s, color = c, finish = f) {
  objects.push([g, p, s, color, finish]);
}
for (let x of [-1, 1]) {
  add(0, [x, 0.25, 1], [1.45, 0.5, 2], 1);
  add(0, [x * 2, 2, 0], [0.9, 1.5, 2.6], 2);
}
add(0, [0, 1.85, 0], [3.8, 2.7, 4], 2);
add(0, [0, 2.6, -2], [2, 1.2, 1.5], 2);
add(0, [0, 4.65, 0.65], [4.5, 3.5, 3.8], 2);
for (let x of [-1, 1]) {
  add(0, [x * 1.22, 4.95, 2.58], [0.48, 0.62, 0.18], 15);
  add(0, [x * 1.22 - 0.08, 5.09, 2.69], [0.15, 0.15, 0.08], 12);
  add(0, [x * 1.68, 4.38, 2.58], [0.64, 0.32, 0.12], 10);
}
add(0, [0, 4.35, 3], [1.75, 0.5, 1.1], 1);
add(0, [0, 6.67, 0.4], [0.32, 0.68, 0.32], 4);
for (let x of [-1, 1])
  add(1, [x * 0.49, 7, 0.4], [1.17, 0.56, 0.65], x < 0 ? 4 : 3);
onresize();
show();
function choices(id, arr, fn, index) {
  let box = $("#" + id);
  arr.forEach((html, i) => {
    let b = document.createElement("button");
    b.innerHTML = html;
    b.onclick = () => {
      box.querySelector(".on")?.classList.remove("on");
      b.className = "on";
      fn(i);
    };
    box.append(b);
    if (i === index) b.click();
  });
}
choices(
  "tools",
  ["box", "shapes", "blend", "paint-bucket", "eraser"].map(
    (k, i) => icons[k] + ["Voxel", "Shape", "Sculpt", "Paint", "Erase"][i],
  ),
  (i) => {
    mode = i;
    orbitOnly = drawing = false;
    canvas.style.cursor = i === 2 ? "grab" : "auto";
    $("#extra").innerHTML =
      (i === 1
        ? "<select id=shape><option>Sphere</option><option>Cylinder</option><option>Cone</option><option>Ring</option></select>"
        : "") +
      (i === 1 || i === 2
        ? "<input aria-label=Size type=range min=1 max=4 step=.5 value=" +
          size +
          ">"
        : "");
    if (i === 1 || i === 2) {
      const slider = $("#extra input");
      slider.insertAdjacentHTML(
        "beforebegin",
        "<span>" + (i === 2 ? "Width" : "Size") + "</span>",
      );
      if (i === 2) {
        $("#extra").insertAdjacentHTML(
          "afterbegin",
          '<div id="gesture"><button class="on">Clay</button><button>Draw</button><button>Orbit</button></div><button id="lump">Fresh clay</button>',
        );
        click("lump", () => {
          lump();
          $("#gesture button").click();
        });
        const buttons = [...$("#gesture").children];
        buttons.forEach(
          (b, j) =>
            (b.onclick = () => {
              orbitOnly = j === 2;
              drawing = j === 1;
              buttons.forEach((x) => x.classList.toggle("on", x === b));
              $("#hint").textContent = [
                "Hold to grow · Drag to pull · Fresh clay resets the board",
                "Drag on a surface to draw a stroke",
                "Drag to turn · Select Clay to shape",
              ][j];
            }),
        );
      }
    }
    if ($("#shape")) {
      $("#shape").selectedIndex = shape - 1;
      $("#shape").onchange = (e) => (shape = e.target.selectedIndex + 1);
    }
    if ($("#extra input"))
      $("#extra input").oninput = (e) => (size = +e.target.value);
    $("#hint").textContent =
      [
        "Click to place",
        "Tap to place · Hold a ball to grow",
        "Hold to grow · Drag to pull · Fresh clay resets the board",
        "Click to paint",
        "Click to erase",
      ][i] +
      "　 ·　 " +
      (i === 2 ? "" : "Drag to orbit　 ·　 ") +
      "Scroll to zoom";
  },
  0,
);
choices(
  "colors",
  colors.map(() => ""),
  (i) => (c = i),
  2,
);
choices(
  "finish",
  textures.map(() => ""),
  (i) => (f = i),
  0,
);
for (let id of ["colors", "finish"])
  Array.from($("#" + id).children).forEach((b, i) => {
    b.title =
      id === "colors" ? colors[i] : ["Smooth", "Grain", "Dots", "Stripes"][i];
    b.style.background =
      id === "colors"
        ? colors[i]
        : i
          ? "url(" + textures[i].image.toDataURL() + ") center/64px"
          : "#e0dbcc";
  });
function change(fn) {
  if (!can) return;
  past.push(objects);
  if (past.length > 70) past.shift();
  objects = objects.slice();
  future = [];
  fn();
  sync();
}
function sync() {
  show();
  if (active) broadcast();
}
click("undo", () => {
  if (can && past.length) {
    success("undo");
    future.push(objects);
    objects = past.pop();
    sync();
  }
});
click("redo", () => {
  if (can && future.length) {
    past.push(objects);
    objects = future.pop();
    sync();
  }
});
click("clearAll", () => change(() => (objects = [])));
function zoom(n) {
  success("zoom");
  scale = T.MathUtils.clamp(scale * n, 0.55, 3);
  draw();
}
click("zoom", () => zoom(1.18));
click("out", () => zoom(0.85));
click("reset", () => {
  az = 0.63;
  el = 0.49;
  scale = 1;
  draw();
});
canvas.onwheel = (e) => {
  e.preventDefault();
  zoom(e.deltaY > 0 ? 0.9 : 1.1);
};
const ray = new T.Raycaster();
let start, plane, last;
function edit(e) {
  const r = canvas.getBoundingClientRect();
  ray.setFromCamera(
    {
      x: (2 * (e.clientX - r.left)) / r.width - 1,
      y: 1 - (2 * (e.clientY - r.top)) / r.height,
    },
    camera,
  );
  let hit = ray.intersectObjects([...pieces, base], false)[0];
  if (!hit && !plane) return;
  if (start.brush && !drawing) {
    if (hit) grab(e, hit);
    return;
  }
  if (mode >= 3) {
    let i = pieces.indexOf(hit.object);
    if (i < 0) return;
    success(mode === 4 ? "erase" : "paint");
    change(() => {
      if (mode === 4) objects.splice(i, 1);
      else
        objects[i] = [...objects[i].slice(0, 3), c, f, ...objects[i].slice(5)];
    });
    return;
  }
  if (objects.length >= 450) return;
  let s = mode === 0 ? 1 : mode === 2 ? size * 0.55 : size;
  let p = plane
    ? ray.ray.intersectPlane(plane, new T.Vector3())
    : hit.point.clone().addScaledVector(hit.face.normal, s * 0.5);
  if (!p) return;
  if (mode === 0)
    p.set(Math.round(p.x), Math.floor(p.y) + 0.5, Math.round(p.z));
  p.y = Math.max(p.y, s / 2);
  if (Math.abs(p.x) > 6.1 || Math.abs(p.z) > 6.1 || p.y > 12) return;
  if (mode === 2) {
    if (last && p.distanceTo(last) < s * 0.25) return;
    if (!plane)
      plane = new T.Plane().setFromNormalAndCoplanarPoint(
        camera.getWorldDirection(new T.Vector3()),
        p,
      );
    if (last) {
      const count = Math.ceil(last.distanceTo(p) / (s * 0.25));
      for (let j = 1; j < count && objects.length < 449; j++)
        add(
          1,
          last
            .clone()
            .lerp(p, j / count)
            .toArray(),
          [s, s, s],
        );
      success("stroke");
    }
    last = p;
  }
  const place = () =>
    add(mode === 0 ? 0 : mode === 1 ? shape : 1, p.toArray(), [s, s, s]);
  if (mode === 2 && start.stroke) {
    place();
    sync();
  } else {
    change(place);
    if (mode !== 2) success(mode === 0 ? "voxel" : "shape");
    start.stroke = true;
  }
}
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  start = {
    x: e.clientX,
    y: e.clientY,
    a: az,
    b: el,
    brush:
      !orbitOnly &&
      can &&
      (mode === 2 || (mode === 1 && shape === 1)) &&
      !e.shiftKey &&
      e.button === 0,
  };
  if (start.brush) {
    canvas.style.cursor = "grabbing";
    edit(e);
  }
};
canvas.onpointermove = (e) => {
  if (!start) return;
  if (start.brush && can && drawing) return edit(e);
  let dx = e.clientX - start.x,
    dy = e.clientY - start.y;
  if (Math.hypot(dx, dy) > 4) start.drag = true;
  if (start.pull && mode === 2) {
    if (start.drag) start.pull(dx, dy);
    return;
  }
  if (start.drag) {
    success("orbit");
    az = start.a - dx * 0.009;
    el = T.MathUtils.clamp(start.b + dy * 0.009, 0.08, 1.54);
    draw();
  }
};
canvas.onpointerup = (e) => {
  if (
    !orbitOnly &&
    start &&
    can &&
    !start.drag &&
    (!start.brush || (mode === 1 && !start.recorded))
  ) {
    start.brush = false;
    edit(e);
  }
  canvas.style.cursor = mode === 2 ? "grab" : "auto";
  start = plane = last = null;
};
canvas.onpointercancel = () => (start = plane = last = null);
canvas.oncontextmenu = (e) => e.preventDefault();
const dialog = $("dialog"),
  article = $("article");
function modal(html) {
  article.innerHTML = html;
  dialog.showModal();
}
const lessons = [
  [
    "Look around",
    "Drag across the board to turn it. Drag up or down to change your viewing angle.",
    0,
    "orbit",
  ],
  [
    "Move closer",
    "Scroll or use + and − to zoom. The button between them restores the starting view.",
    0,
    "zoom",
  ],
  [
    "Stack a block",
    "Voxel is selected. Tap a grid square to place a cube. Tap its top or side to attach another.",
    0,
    "voxel",
  ],
  [
    "Add a shape",
    "Pick a shape from the menu, adjust Size, then tap the board or a block to set it down.",
    1,
    "shape",
  ],
  [
    "Grow the clay",
    "Hold the ball still for a second. It swells under your hand. Release to stop. Undo reverses the whole gesture.",
    2,
    "grow",
  ],
  [
    "Pull a peak",
    "Grab just inside the top edge and immediately drag upward. Release, then pull again. Width sets how much clay follows your hand.",
    2,
    "pull",
  ],
  [
    "See the other side",
    "Choose Orbit and drag. Switch back to Clay to pull from this angle. Fresh clay replaces the board with one ball. Undo brings it back.",
    2,
    "orbit",
  ],
  [
    "Draw a coil",
    "Choose Draw. Press on the clay and trace a curve. Release to end the stroke. Each stroke follows a flat plane facing you.",
    2,
    "stroke",
  ],
  [
    "Paint a piece",
    "Pick a color and a finish, then tap a piece. Each rounded dab of clay can be painted separately.",
    3,
    "paint",
  ],
  [
    "Erase a piece",
    "Tap a piece to remove it. On a clay stroke this removes just one dab.",
    4,
    "erase",
  ],
  [
    "Bring it back",
    "Press the left curved arrow to undo. The right arrow redoes it. Undo right after drawing to remove a whole stroke.",
    0,
    "undo",
  ],
];
let step = -1,
  saved;
const guide = document.createElement("aside");
guide.id = "guide";
guide.hidden = true;
$("main").append(guide);
function success(action) {
  if (step >= 0 && lessons[step][3] === action) {
    $("#mark").textContent = "✓ Done";
    $("#mark").style.color = "#196348";
  }
}
function finish() {
  if (!saved) return;
  ({ objects, past, future, az, el, scale, size, shape } = saved);
  const old = saved;
  saved = null;
  step = -1;
  guide.hidden = true;
  document.body.classList.remove("training");
  onresize();
  $("#tools").children[old.mode].click();
  $("#colors").children[old.c].click();
  $("#finish").children[old.f].click();
  show();
}
function teach(n) {
  if (active) return;
  if (!saved) {
    saved = { objects, past, future, az, el, scale, size, shape, mode, c, f };
    past = [];
    future = [];
    objects = objects.slice();
    $("#reset").click();
    document.body.classList.add("training");
    onresize();
  }
  step = n;
  const [title, note, tool] = lessons[n];
  if (n === 4 || ((n === 5 || n === 6) && !objects.some((a) => a[0] === 1)))
    lump();
  $("#tools").children[tool].click();
  $("#colors").children[[2, 2, 4, 1, 9, 9, 9, 2, 0, 0, 0][n]].click();
  guide.hidden = false;
  guide.innerHTML =
    "<div><small>STUDIO LESSON　" +
    (n + 1) +
    " / " +
    lessons.length +
    '</small><span role="status" id="mark">Try it</span><button id="exitGuide" aria-label="Exit and restore board">×</button></div><h2>' +
    title +
    "</h2><p>" +
    note +
    '</p><div><button id="back">← Back</button><button id="clayHelp">Sculpt lesson</button><button class="primary" id="next">' +
    (n === lessons.length - 1 ? "Finish & restore" : "Next →") +
    "</button></div>";
  $("#back").disabled = !n;
  click("back", () => teach(n - 1));
  click("next", () => (n === lessons.length - 1 ? finish() : teach(n + 1)));
  click("exitGuide", finish);
  click("clayHelp", () => teach(4));
}
click("help", () => {
  if (active)
    return modal(
      "<h2>Party rules</h2>Choose a word and build it in 90 seconds. Everyone else can rotate the board and type guesses. Faster guesses earn more points. Keep the host tab open.<p>In Sculpt, hold a ball to grow it or drag to pull the clay. Select Orbit to rotate, then Clay to shape again.</p>",
    );
  if (saved) return finish();
  modal(
    '<h2>Learn the tools</h2>Practice on a copy of your board. When you leave the lesson, your original build returns.<button class="primary" id="allLessons">Start the walkthrough</button><button id="justClay">Show me how to sculpt</button><p>For a game, choose Play with friends and share the room link. Each player gets 90 seconds to build a secret word.</p>',
  );
  click("allLessons", () => {
    dialog.close();
    teach(0);
  });
  click("justClay", () => {
    dialog.close();
    teach(4);
  });
});
$("#play").addEventListener("click", finish, true);
class Local extends EventTarget {
  on(name, f) {
    this.addEventListener(name, (e) => f(e.detail));
  }
  emit(name, detail) {
    this.dispatchEvent(new CustomEvent(name, { detail }));
  }
  constructor() {
    super();
    this.id = "local-" + crypto.randomUUID();
    this.links = new Map();
    addEventListener("pagehide", () => this.destroy());
    this.channel = new BroadcastChannel("formparty-local");
    this.channel.onmessage = ({ data: d }) => {
      if (d.to !== this.id) return;
      if (d.init) {
        let link = this.make(d.from);
        this.links.set(d.from, link);
        this.emit("connection", link);
      } else
        this.links.get(d.from)?.emit(d.closed ? "close" : "data", d.payload);
    };
    setTimeout(() => this.emit("open", this.id), 50);
  }
  make(to) {
    let x = new EventTarget();
    x.peer = to;
    x.emit = this.emit;
    x.on = this.on;
    x.send = (payload) =>
      this.channel.postMessage({ to, payload, from: this.id });
    x.close = () =>
      this.channel.postMessage({ to, closed: true, from: this.id });
    return x;
  }
  destroy() {
    for (let link of this.links.values()) link.close();
    this.links.clear();
    this.channel.close();
  }
  connect(to) {
    this.channel.postMessage({ to, init: true, from: this.id });
    this.link = this.make(to);
    this.links.set(to, this.link);
    setTimeout(() => this.link.emit("open"), 30);
    return this.link;
  }
}

const invite = location.hash.slice(1),
  host = !invite,
  links = new Map(),
  words =
    "rocket banana whale castle pizza penguin carrot guitar cactus airplane robot apple snowman sailboat hammer flower dinosaur chair jellyfish elephant turtle mushroom volcano octopus lighthouse watermelon camera rainbow bicycle crocodile pineapple donut spider sunflower crown tornado bridge duck train helicopter icecream butterfly panda shark piano mermaid dragon submarine sandwich hotdog".split(
      " ",
    );
let peer,
  server,
  active = false,
  players = [],
  messages = [],
  phase = "lobby",
  turn = 0,
  deadline = 0,
  answer = "",
  options = [],
  state,
  queue = [],
  me = "";
function lobby() {
  if (active) return details();
  modal(
    "<h2>" +
      (host ? "Play with friends" : "Join room") +
      '</h2><form id=signup><input required maxlength=16 placeholder="Your name"><button class=primary>' +
      (host ? "Create online room" : "Join game") +
      "</button>" +
      (host ? "<button id=local>Practice in two tabs</button>" : "") +
      "</form><p id=notice>Rooms use a direct peer connection. The host must stay online.</p>",
  );
  $("#signup").onsubmit = (e) => {
    e.preventDefault();
    let name = $("#signup input").value.trim();
    if (!name) return;
    $("#notice").textContent = "Connecting…";
    $("#signup")
      .querySelectorAll("button")
      .forEach((b) => (b.disabled = true));
    peer =
      invite.startsWith("local-") || e.submitter?.id === "local"
        ? new Local()
        : new Peer();
    let fail = () => {
      if (active) return;
      peer.destroy();
      if ($("#notice")) {
        $("#notice").textContent =
          "Connection failed. Check the link or try another network.";
        $("#signup")
          .querySelectorAll("button")
          .forEach((b) => (b.disabled = false));
      }
    };
    let timer = setTimeout(fail, 18000);
    peer.on("error", () => {
      if (!active) {
        clearTimeout(timer);
        fail();
      }
    });
    peer.on("open", (id) => {
      me = id;
      if (host) {
        clearTimeout(timer);
        active = true;
        players = [{ id, name, score: 0 }];
        broadcast();
        details();
      } else {
        server = peer.connect(invite, { reliable: true });
        server.on("open", () => server.send({ name }));
        server.on("data", (s) => {
          clearTimeout(timer);
          if (!active) dialog.close();
          active = true;
          display(s);
        });
        server.on("close", () => {
          if (active)
            modal('<h2>Room closed</h2><a href="./">Return to free build</a>');
          else fail();
        });
      }
    });
    if (host)
      peer.on("connection", (link) => {
        let id = link.peer;
        link.on("data", (d) => {
          if (!d || typeof d !== "object") return;
          if (!links.has(id)) {
            if (typeof d.name !== "string" || players.length >= 10)
              return link.close();
            links.set(id, link);
            players.push({ id, name: d.name.slice(0, 16), score: 0 });
            broadcast();
          } else handle(id, d);
        });
        link.on("close", () => {
          if (!links.delete(id)) return;
          players = players.filter((p) => p.id !== id);
          if (players.length < 2) {
            phase = "lobby";
            answer = "";
            deadline = 0;
          } else if (queue[turn] === id && ["choose", "build"].includes(phase))
            end();
          broadcast();
        });
      });
  };
}
click("play", lobby);
function details() {
  modal(
    "<h2>Party room</h2><input readonly id=url><button id=copy>Copy invite link</button><p id=list></p>" +
      (host
        ? "<button class=primary id=start>Start game</button>"
        : "Waiting for the host") +
      '<p><a href="./">Leave room</a></p>',
  );
  $("#url").value = location.href.split("#")[0] + "#" + (host ? me : invite);
  if (me.startsWith("local-")) {
    $("#copy").textContent = "Open second tab";
    click("copy", () => window.open($("#url").value, "_blank", "noopener"));
  } else
    click("copy", async () => {
      try {
        await navigator.clipboard.writeText($("#url").value);
        $("#copy").textContent = "Copied!";
      } catch {
        $("#url").select();
      }
    });
  if (host)
    click("start", () => {
      if (players.length < 2) return;
      players.forEach((p) => (p.score = 0));
      queue = players.map((p) => p.id);
      turn = 0;
      messages = [];
      next();
    });
  roster();
}
function roster() {
  if (!$("#list")) return;
  $("#list").textContent = state.players.map((p) => p.name).join(", ");
  if (host) {
    $("#start").disabled =
      state.players.length < 2 || !["done", "lobby"].includes(state.phase);
    $("#start").textContent =
      state.players.length < 2
        ? "Waiting for friends…"
        : state.phase === "done"
          ? "Play again"
          : "Start game";
  }
}
function next() {
  while (turn < queue.length && !players.some((p) => p.id === queue[turn]))
    turn++;
  objects = [];
  answer = "";
  players.forEach((p) => (p.solved = false));
  if (turn >= queue.length) {
    phase = "done";
    deadline = 0;
  } else {
    phase = "choose";
    options = words
      .slice()
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    deadline = Date.now() + 15000;
  }
  broadcast();
}
function end() {
  phase = "reveal";
  deadline = Date.now() + 5000;
  broadcast();
}
function handle(id, d) {
  let p = players.find((x) => x.id === id);
  if (!p) return;
  if (id === queue[turn]) {
    if (phase === "choose" && options.includes(d.word)) {
      phase = "build";
      answer = d.word;
      deadline = Date.now() + 90000;
    } else if (
      phase === "build" &&
      Array.isArray(d.board) &&
      d.board.length <= 450 &&
      d.board.every(
        (a) =>
          Array.isArray(a) &&
          Number.isInteger(a[0]) &&
          geo[a[0]] &&
          [1, 2].every(
            (i) =>
              Array.isArray(a[i]) &&
              a[i].length === 3 &&
              a[i].every((n) => Number.isFinite(n) && Math.abs(n) < 20),
          ) &&
          Number.isInteger(a[3]) &&
          Number.isInteger(a[4]) &&
          mats[a[3]]?.[a[4]] &&
          (a.length === 5 ||
            (a.length === 6 &&
              a[0] === 1 &&
              Array.isArray(a[5]) &&
              a[5].length <= 64 &&
              a[5].every(
                (q) =>
                  Array.isArray(q) &&
                  q.length === 7 &&
                  q.every((v) => Number.isFinite(v) && Math.abs(v) < 20) &&
                  q[6] > 0,
              ))),
      )
    )
      objects = d.board;
    else return;
  } else if (phase === "build" && !p.solved && typeof d.text === "string") {
    let text = d.text.trim().slice(0, 60);
    if (text.toLowerCase().replace(/\s/g, "") === answer) {
      p.solved = true;
      p.score += 10 + Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      players.find((x) => x.id === queue[turn]).score += 20;
      messages.push(p.name + " guessed it!");
      if (players.every((x) => x.solved || x.id === queue[turn])) return end();
    } else messages.push(p.name + " · " + text);
  } else return;
  broadcast();
}
function send(d) {
  if (host) handle(me, d);
  else server.send(d);
}
function broadcast() {
  if (!host) return send({ board: objects });
  messages = messages.slice(-18);
  for (let p of players) {
    let builder = p.id === queue[turn],
      s = {
        phase,
        turn,
        players,
        messages,
        deadline,
        builder,
        artist: players.find((x) => x.id === queue[turn])?.name,
        board: objects,
        choices: builder && phase === "choose" ? options : [],
        word:
          builder || phase === "reveal" ? answer : "_ ".repeat(answer.length),
      };
    if (p.id === me) display(s);
    else links.get(p.id)?.send(s);
  }
}
function display(s) {
  let changed = state?.phase !== s.phase || state?.turn !== s.turn;
  state = s;
  roster();
  if (changed) {
    past = [];
    future = [];
    if (s.phase !== "lobby") dialog.close();
  }
  can = s.builder && s.phase === "build";
  if (!can || changed) {
    objects = s.board;
    show();
  }
  $("#play").textContent = "Party room";
  for (let id of ["tools", "palette", "history", "hint"])
    $("#" + id).hidden = !can;
  $("#room").hidden = can;
  $("#scores").textContent = s.players
    .map((p) => p.name + "   " + p.score)
    .join("\n");
  $("#chat").textContent = s.messages.join("\n");
  $("#chat").scrollTop = 99999;
  $("#guess").hidden =
    s.phase !== "build" || s.players.find((p) => p.id === me)?.solved;
  let box = $("#prompt");
  box.textContent =
    s.phase === "lobby"
      ? "Waiting for host"
      : s.phase === "choose"
        ? s.artist + " is choosing…"
        : s.phase === "done"
          ? "Winner · " +
            s.players.slice().sort((a, b) => b.score - a.score)[0].name
          : s.phase === "reveal"
            ? "Answer · " + s.word
            : (can ? "Build · " : s.artist + " · ") + s.word;
  if (s.choices.length) {
    box.textContent = "";
    box.style.display = "flex";
    for (let word of s.choices) {
      let b = document.createElement("button");
      b.textContent = word;
      b.onclick = () => send({ word });
      box.append(b);
    }
  } else box.style.display = "";
}
$("#guess").onsubmit = (e) => {
  e.preventDefault();
  send({ text: $("#guess input").value });
  $("#guess input").value = "";
};
setInterval(() => {
  if (!active) return;
  $("#status").textContent = state.deadline
    ? "Turn " +
      (state.turn + 1) +
      " · " +
      Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000)) +
      "s"
    : "Party room";
  if (!host || !deadline || Date.now() < deadline) return;
  if (phase === "choose") handle(queue[turn], { word: options[0] });
  else if (phase === "build") end();
  else if (phase === "reveal") {
    turn++;
    next();
  }
}, 250);
if (invite) lobby();
else if (location.search.includes("tutorial"))
  teach(location.search.includes("sculpt") ? 4 : 0);
