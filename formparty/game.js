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
  let y = w <= 620 ? 0.9 : 2.3;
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
scene.add(light, new T.HemisphereLight(0xffffff, 0xc2bbff, 1.73));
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
  new T.MeshStandardMaterial({ color: 0xfaf9ff }),
  [0, -0.25, 0],
  [13, 0.5, 13],
);
mesh(
  geo[0],
  new T.MeshStandardMaterial({ color: 0xa496eb }),
  [0, -0.58, 0],
  [12.9, 0.22, 12.9],
);
let grid = new T.GridHelper(13, 13, 0xcac3e5, 0xcac3e5);
grid.position.y = 0.004;
scene.add(grid);
const colors =
  "ff515d ff9033 ffce24 96df43 27c789 28d4d8 408aff 604ee9 9854ef ef66bc ff939d a56642 ffffff bbbaca 63637a 242039"
    .split(" ")
    .map((c) => "#" + c);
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
function show() {
  pieces.forEach((a) => scene.remove(a));
  pieces = objects.map(([g, p, s, color, finish]) => {
    let a = mesh(geo[g], mats[color][finish], p, s);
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
    $("#extra").innerHTML =
      (i === 1
        ? "<select id=shape><option>Sphere</option><option>Cylinder</option><option>Cone</option><option>Ring</option></select>"
        : "") +
      (i === 1 || i === 2
        ? "<input aria-label=Size type=range min=1 max=4 step=.5 value=" +
          size +
          ">"
        : "");
    if ($("#shape")) {
      $("#shape").selectedIndex = shape - 1;
      $("#shape").onchange = (e) => (shape = e.target.selectedIndex + 1);
    }
    if ($("#extra input"))
      $("#extra input").oninput = (e) => (size = +e.target.value);
    $("#hint").textContent =
      [
        "Click to place",
        "Click to place",
        "Drag to sculpt · Shift-drag to orbit",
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
          : "#dad5fa";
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
  if (mode >= 3) {
    let i = pieces.indexOf(hit.object);
    if (i < 0) return;
    change(() => {
      if (mode === 4) objects.splice(i, 1);
      else objects[i] = [...objects[i].slice(0, 3), c, f];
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
    last = p;
  }
  const place = () =>
    add(mode === 0 ? 0 : mode === 1 ? shape : 1, p.toArray(), [s, s, s]);
  if (mode === 2 && start.stroke) {
    place();
    sync();
  } else {
    change(place);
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
    brush: can && mode === 2 && !e.shiftKey && e.button === 0,
  };
  if (start.brush) edit(e);
};
canvas.onpointermove = (e) => {
  if (!start) return;
  if (start.brush && can) return edit(e);
  let dx = e.clientX - start.x,
    dy = e.clientY - start.y;
  if (Math.hypot(dx, dy) > 4) start.drag = true;
  if (start.drag) {
    az = start.a - dx * 0.009;
    el = T.MathUtils.clamp(start.b + dy * 0.009, 0.08, 1.54);
    draw();
  }
};
canvas.onpointerup = (e) => {
  if (start && can && !start.drag && !start.brush) edit(e);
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
click("help", () =>
  modal(
    "<h2>How to play</h2>Click a surface to add a block or shape. Drag to orbit and scroll to zoom. In Sculpt, drag to draw a clay stroke and Shift-drag or right-drag to orbit. Paint changes both color and finish.<p>Invite friends and take turns building a secret word. Guess sooner to earn more points. Each player builds once. Keep the host tab open.</p>",
  ),
);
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
      '</h2><form id=signup><input required maxlength=16 placeholder="Your name"><button class=purple>' +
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
        ? "<button class=purple id=start>Start game</button>"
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
          mats[a[3]]?.[a[4]],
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
