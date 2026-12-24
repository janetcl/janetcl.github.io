import * as THREE from "./three.js";
import { ANIMAL_GRADE, loadPhotoAnimal, mountPhotoAnimal } from "./photoFish.js?v=1";

// Stations in the 400 x 225 field plates: longitudinal coordinate, dorsal
// and ventral contours, half-thickness. Separate rays describe fin margins.
const profiles = {
  morayEel: {
    eye: [357, 110, 5],
    eel: true,
    fins: [],
    body: [
      [17, 142, 144, 0],
      [32, 124, 138, 4],
      [57, 101, 128, 7],
      [90, 87, 121, 10],
      [120, 81, 121, 12],
      [152, 86, 134, 14],
      [182, 100, 148, 16],
      [211, 99, 150, 17],
      [246, 90, 144, 18],
      [278, 79, 140, 18],
      [306, 82, 141, 18],
      [331, 89, 138, 16],
      [347, 98, 122, 13],
      [364, 104, 119, 10],
      [380, 111, 118, 5],
      [382, 114, 116, 0],
    ],
    jaw: [
      [313, 120, 134, 5],
      [334, 119, 137, 12],
      [355, 127, 138, 9],
      [374, 130, 136, 6],
      [379, 130, 132, 0],
    ],
  },
  moorishIdol: {
    eye: [277, 104, 8],
    tail: [116, 87, 125, 120, 118, 152],
    pec: [254, 130, 225, 100, 233, 137],
    body: [
      [149, 112, 132, 1],
      [162, 111, 130, 6],
      [174, 102, 145, 9],
      [186, 82, 158, 14],
      [199, 62, 169, 17],
      [215, 56, 177, 19],
      [234, 56, 178, 18],
      [252, 63, 175, 16],
      [271, 81, 163, 13],
      [285, 99, 146, 9],
      [300, 122, 139, 5],
      [322, 127, 135, 1],
    ],
    fins: [
      [
        [161, 104],
        [166, 91],
        [184, 70],
        [197, 51],
        [218, 45],
        [239, 55],
      ],
      [
        [161, 139],
        [165, 186],
        [168, 194],
        [198, 183],
        [216, 175],
      ],
      [
        [222, 206],
        [242, 192],
        [255, 174],
      ],
    ],
    streamer: [
      [55, 35, 36],
      [80, 34, 35],
      [127, 23, 26],
      [160, 25, 29],
      [182, 29, 34],
      [197, 34, 55],
      [218, 41, 62],
      [240, 55, 63],
    ],
  },
  longnoseButterfly: {
    eye: [270, 115, 9],
    tail: [59, 83, 62, 119, 62, 155],
    pec: [230, 134, 174, 106, 189, 144],
    body: [
      [91, 111, 128, 1],
      [111, 109, 132, 6],
      [139, 82, 154, 12],
      [177, 63, 170, 17],
      [203, 59, 169, 20],
      [239, 64, 165, 19],
      [257, 78, 157, 13],
      [275, 101, 144, 10],
      [295, 117, 136, 6],
      [312, 124, 131, 4],
      [350, 125, 129, 1],
    ],
    fins: [
      [
        [106, 105],
        [116, 66],
        [143, 46],
        [171, 35],
        [202, 21],
        [232, 36],
        [241, 62],
      ],
      [
        [104, 142],
        [105, 176],
        [127, 188],
        [165, 169],
      ],
      [
        [188, 205],
        [211, 191],
        [225, 167],
      ],
    ],
  },
  convictTang: {
    eye: [319, 95, 8],
    tail: [36, 67, 50, 116, 37, 159],
    pec: [287, 132, 231, 100, 253, 150],
    body: [
      [94, 104, 128, 1],
      [109, 101, 130, 7],
      [127, 98, 134, 10],
      [153, 73, 153, 15],
      [189, 55, 169, 20],
      [232, 46, 176, 24],
      [268, 48, 174, 24],
      [296, 56, 162, 21],
      [318, 72, 149, 16],
      [338, 93, 143, 11],
      [352, 115, 139, 7],
      [361, 128, 134, 1],
    ],
    fins: [
      [
        [109, 98],
        [120, 72],
        [147, 49],
        [199, 31],
        [242, 24],
        [273, 35],
        [290, 54],
      ],
      [
        [111, 137],
        [129, 165],
        [165, 187],
        [209, 177],
      ],
      [
        [226, 201],
        [245, 195],
        [270, 174],
      ],
    ],
  },
  achillesTang: {
    eye: [318, 91, 8],
    tail: [27, 66, 57, 116, 28, 165],
    pec: [288, 134, 234, 98, 251, 143],
    body: [
      [95, 105, 125, 1],
      [117, 101, 130, 6],
      [140, 88, 143, 11],
      [177, 65, 164, 17],
      [223, 51, 176, 23],
      [265, 49, 177, 25],
      [291, 51, 169, 22],
      [317, 66, 155, 18],
      [338, 86, 145, 13],
      [350, 110, 138, 7],
      [360, 124, 131, 1],
    ],
    fins: [
      [
        [109, 91],
        [126, 66],
        [165, 43],
        [208, 29],
        [248, 29],
        [278, 37],
        [293, 53],
      ],
      [
        [107, 141],
        [133, 169],
        [172, 185],
        [208, 184],
        [226, 175],
      ],
      [
        [227, 203],
        [246, 196],
        [273, 174],
      ],
    ],
  },
  humuhumu: {
    eye: [280, 84, 9],
    tail: [48, 69, 38, 113, 48, 159],
    pec: [259, 136, 223, 117, 232, 151],
    body: [
      [86, 105, 124, 1],
      [102, 103, 128, 7],
      [116, 98, 132, 10],
      [138, 80, 149, 15],
      [170, 64, 165, 20],
      [209, 59, 182, 26],
      [245, 58, 181, 27],
      [274, 66, 172, 23],
      [304, 82, 157, 17],
      [330, 101, 144, 12],
      [351, 115, 139, 7],
      [360, 123, 129, 1],
    ],
    fins: [
      [
        [106, 94],
        [115, 74],
        [141, 45],
        [157, 39],
        [181, 59],
      ],
      [
        [209, 59],
        [226, 29],
        [254, 58],
      ],
      [
        [104, 138],
        [119, 162],
        [148, 187],
        [173, 171],
      ],
      [
        [199, 192],
        [225, 188],
        [255, 178],
      ],
    ],
  },
  parrotfish: {
    eye: [328, 99, 7],
    tail: [22, 65, 47, 111, 22, 159],
    pec: [285, 130, 229, 102, 244, 143],
    body: [
      [80, 100, 124, 2],
      [99, 93, 130, 9],
      [131, 92, 133, 14],
      [165, 76, 147, 21],
      [211, 62, 159, 28],
      [258, 59, 163, 32],
      [295, 65, 159, 30],
      [328, 79, 147, 24],
      [349, 90, 137, 18],
      [365, 102, 127, 11],
      [371, 112, 118, 1],
    ],
    fins: [
      [
        [117, 88],
        [144, 64],
        [185, 48],
        [245, 41],
        [275, 60],
      ],
      [
        [115, 142],
        [138, 156],
        [173, 168],
        [193, 156],
      ],
      [
        [241, 196],
        [260, 186],
        [278, 161],
      ],
    ],
  },
  yellowTang: {
    eye: [279, 101, 7],
    tail: [87, 80, 81, 115, 88, 150],
    pec: [263, 134, 218, 101, 233, 141],
    body: [
      [119, 109, 123, 1],
      [137, 106, 126, 6],
      [154, 94, 137, 10],
      [180, 72, 157, 16],
      [211, 58, 171, 19],
      [242, 57, 169, 19],
      [265, 63, 157, 16],
      [284, 83, 146, 13],
      [297, 111, 141, 8],
      [316, 129, 137, 1],
    ],
    fins: [
      [
        [131, 100],
        [146, 63],
        [170, 35],
        [197, 30],
        [235, 40],
        [262, 62],
      ],
      [
        [129, 135],
        [141, 169],
        [164, 187],
        [194, 184],
        [214, 171],
      ],
      [
        [214, 196],
        [236, 183],
        [250, 166],
      ],
    ],
  },
};

const cache = new Map();
// Photographed skins first; the painted plates remain as a fallback.
export function loadReefFish(id) {
  const photo = loadPhotoAnimal(id);
  if (photo) return photo.then((template) => template || loadPlate(id));
  return loadPlate(id);
}

function loadPlate(id) {
  const profile = profiles[id];
  if (!profile) return null;
  if (!cache.has(id)) {
    cache.set(
      id,
      new THREE.TextureLoader()
        .loadAsync("sprites/" + id + ".jpg")
        .then((tex) => makeTemplate(profile, tex))
        .catch((error) => {
          console.warn("Fish texture unavailable", id, error);
          return null;
        }),
    );
  }
  return cache.get(id);
}

function sample(rows, x) {
  const i = rows.findIndex((row) => row[0] >= x);
  if (i < 0) return rows.at(-1);
  if (!i) return rows[0];
  const a = rows[i - 1],
    b = rows[i],
    u = (x - a[0]) / (b[0] - a[0]);
  const prev = rows[Math.max(0, i - 2)],
    next = rows[Math.min(rows.length - 1, i + 1)];
  return a.map((v, k) => {
    const span = b[0] - a[0];
    const left = (span * (b[k] - prev[k])) / (b[0] - prev[0]);
    const right = (span * (next[k] - v)) / (next[0] - a[0]);
    return THREE.MathUtils.lerp(v, b[k], u * u * (3 - 2 * u)) + u * (1 - u) * ((1 - u) * left - u * right);
  });
}

function makeTemplate(profile, tex) {
  // Remove the registration background from the material before mipmapping.
  const canvas = document.createElement("canvas");
  canvas.width = tex.image.width;
  canvas.height = tex.image.height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(tex.image, 0, 0);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = pixels.data;
  for (let i = 0; i < data.length; i += 4) {
    const spill = Math.min(data[i], data[i + 2]) - data[i + 1];
    if (spill > 80) data[i + 3] = 0;
    if (spill > 22) data[i] = data[i + 2] = data[i + 1];
  }
  ctx.putImageData(pixels, 0, 0);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  tex.dispose();
  const { body, tail, eye, pec } = profile;
  const start = profile.eel ? body[0][0] : tail[0];
  const length = body.at(-1)[0] - start;
  const center = start + length / 2;
  const point = (x, y, z) => new THREE.Vector3((x - center) / length, (115 - y) / length, z / length);
  const skin = new THREE.MeshStandardMaterial({
    map,
    roughness: 0.51,
    metalness: 0.025,
    bumpMap: map,
    bumpScale: 0.0016,
  });
  const membrane = new THREE.MeshStandardMaterial({
    map,
    side: THREE.DoubleSide,
    roughness: 0.6,
    transparent: true,
    opacity: 0.86,
    alphaTest: 0.28,
    depthWrite: false,
  });
  const group = new THREE.Group();
  function sheet(nx, ny, location, material) {
    const vertices = [],
      uv = [],
      indices = [];
    for (let i = 0; i <= nx; i++)
      for (let j = 0; j <= ny; j++) {
        const [x, y, z] = location(i / nx, j / ny);
        // Straighten the eel's curved spine in model space, retaining its flank UVs.
        const offset = profile.eel
          ? (sample(body, Math.min(x, 330))[1] + sample(body, Math.min(x, 330))[2]) * 0.5 - 115
          : 0;
        vertices.push(...point(x, y - offset, z).toArray());
        uv.push(x / 400, 1 - y / 225);
        if (i < nx && j < ny) {
          const a = i * (ny + 1) + j,
            b = a + ny + 1;
          indices.push(a, a + 1, b, b, a + 1, b + 1);
        }
      }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    group.add(new THREE.Mesh(geo, material));
  }
  function loft(body, jaw = false) {
    const first = group.children.length;
    sheet(
      jaw ? 40 : 112,
      48,
      (u, v) => {
        const x = THREE.MathUtils.lerp(body[0][0], body.at(-1)[0], u);
        const [, top, base, width] = sample(body, x);
        const angle = v * 2 * Math.PI;
        const taper = Math.min(1, Math.sqrt(90 * Math.min(u, 1 - u)));
        return [
          x,
          (top + base) / 2 - Math.cos(angle) * (base - top) * 0.5 * taper,
          Math.sin(angle) * width * taper,
        ];
      },
      skin,
    );
    if (jaw) group.children[first].userData.jaw = true;
  }
  loft(body);
  if (profile.jaw) loft(profile.jaw, true);
  for (const edge of profile.fins) {
    sheet(
      56,
      12,
      (u, v) => {
        const x = THREE.MathUtils.lerp(edge[0][0], edge.at(-1)[0], u);
        const [, top, base] = sample(body, x);
        const margin = sample(edge, x)[1];
        const root = margin < (top + base) / 2 ? top + 4 : base - 4;
        return [x, THREE.MathUtils.lerp(root, margin, v), Math.sin(u * 5) * v * 2 + .46*v*v*Math.sin(u*100)];
      },
      membrane,
    );
  }
  if (profile.streamer) {
    sheet(
      52,
      6,
      (u, v) => {
        const x = THREE.MathUtils.lerp(55, 240, u);
        const [, top, bottom] = sample(profile.streamer, x);
        return [x, THREE.MathUtils.lerp(top, bottom, v), 5 * Math.sin(6 * u) * (1 - u)];
      },
      membrane,
    );
  }
  if (tail)
    sheet(
      12,
      40,
      (u, v) => {
        const t = v * 2 - 1;
        const x = tail[2] + t * t * ((t < 0 ? tail[0] : tail[4]) - tail[2]);
        const y = tail[3] + Math.abs(t) * ((t < 0 ? tail[1] : tail[5]) - tail[3]);
        const [bx, by, bb] = body[1];
        return [
          THREE.MathUtils.lerp(bx, x, u),
          THREE.MathUtils.lerp(by + v * (bb - by), y, u),
          u*(3*Math.sin(v*3)+.48*Math.sin(v*16*Math.PI)),
        ];
      },
      membrane,
    );
  function thickness(x, y) {
    const [, a, b, w] = sample(body, x);
    return w * Math.sqrt(Math.max(0, 1 - ((2 * y - a - b) / (b - a)) ** 2));
  }
  for (const side of [-1, 1]) {
    const [x, y, r] = eye;
    const lens = new THREE.Mesh(
      new THREE.SphereGeometry(r / length, 20, 14),
      new THREE.MeshPhysicalMaterial({
        color: 0x12160e,
        roughness: 0.16,
        clearcoat: 1,
        clearcoatRoughness: 0.09,
      }),
    );
    lens.scale.set(0.67, 0.67, 0.4);
    const [, top, base] = sample(body, Math.min(x, 330));
    lens.position.copy(point(x, profile.eel ? y - (top + base) / 2 + 115 : y, side * thickness(x, y)));
    group.add(lens);
    // Preserve the iris on the field plate under a small convex corneal highlight.
    const highlight = new THREE.Mesh(new THREE.SphereGeometry(.12*r/length,8,6),
      new THREE.MeshBasicMaterial({color:0xe1fbff}));
    highlight.position.copy(lens.position).addScaledVector(
      new THREE.Vector3(.15,.25,side*.36),r/length);
    group.add(highlight);
    if (!pec) continue;
    const [px, py, tx, ty, bx, by] = pec;
    sheet(
      12,
      14,
      (u, v) => {
        const x = THREE.MathUtils.lerp(px, THREE.MathUtils.lerp(tx, bx, v) - Math.sin(v * Math.PI) * 7, u);
        const y = THREE.MathUtils.lerp(py + (v - 0.5) * 9, THREE.MathUtils.lerp(ty, by, v), u);
        return [x, y, side * (thickness(x, y) + 0.3 + u * 13)];
      },
      membrane,
    );
    group.children.at(-1).userData.pectoral = side;
  }
  return {
    group,
    skin,
    membrane,
    eel: profile.eel,
    hinge: pec && point(pec[0], pec[1], thickness(pec[0], pec[1])),
  };
}

export function mountReefFish(actor, template, enhance) {
  if (template.photo) return mountPhotoAnimal(actor, template, enhance);
  const group = template.group.clone();
  const id=actor.sp.id;
  const skin = template.skin.clone(),
    fin = template.membrane.clone();
  // Fine, matte surgeonfish skin and larger reflective parrotfish scales.
  const [rough,relief,density,glint]=({
    yellowTang:[.5,.11,63,.038], convictTang:[.48,.12,55,.045],
    achillesTang:[.58,.105,61,.03], humuhumu:[.61,.19,39,.018],
    parrotfish:[.41,.2,29,.088], longnoseButterfly:[.48,.095,59,.05],
    morayEel:[.36,0,1,.015], moorishIdol:[.48,.115,54,.042]
  })[id]||[.51,.12,52,.05];
  skin.roughness=rough;
  skin.bumpScale=id==="morayEel"?.00065:.0013;
  fin.opacity=id==="moorishIdol"?.93:id==="yellowTang"?.75:.84;
  const swim = {
    phase: actor.phase,
    freq: 5.4 + actor.speed * 2,
    amp: 0.083,
    maxX: 0.5,
    spanX: 1,
    halfY: 0.25,
  };
  // Tail frequency, amplitude, wavelength and paired-fin cadence.
  const [rate,stroke,lag,row] = ({
    yellowTang:[4.8,.054,4.4,7.2],convictTang:[5.2,.065,4.6,6.3],
    achillesTang:[5.7,.072,4.3,6.8],humuhumu:[3.1,.028,5.1,4.8],
    parrotfish:[3.8,.049,4,5.9],moorishIdol:[4.1,.061,5,5.6],
    longnoseButterfly:[5.5,.041,4.8,8.2],morayEel:[2.7,.16,8.4,0]
  })[actor.sp.id] || [5,.07,4.6,5];
  Object.assign(swim,{freq:rate*(.94+.1*actor.speed),amp:stroke,wave:lag});
  if (template.eel) Object.assign(swim, { freq: 2.7, amp: 0.16, wave: 8.4 });
  for (const mat of [skin, fin]) {
    const body = mat === skin;
    enhance(mat, {
      ...ANIMAL_GRADE,
      key: body ? "reef-skin" : "reef-fin",
      swim: {...swim, finWave:body ? 0 : actor.sp.id==="humuhumu" ? .024 : .006},
      scaleStrength: body ? relief : 0,
      scaleFreq: density,
      iridStrength: body ? glint : 0,
      causticStrength: 0.22,
      sssStrength: body ? 0.06 : 0.18,
      grimeStrength: 0,
    });
  }
  const flippers = [];
  for (const child of group.children) {
    if (child.material === template.skin) child.material = skin;
    if (child.material === template.membrane) child.material = fin;
    if (child.userData.pectoral) flippers.push(child);
  }
  group.scale.setScalar(actor.length);
  actor.wrapper.add(group);
  const jaw = group.children.find((c) => c.userData.jaw);
  actor.animate = (t) => {
    if (jaw) {
      jaw.rotation.z = -.044-.058*Math.sin(t*2.15+.18*Math.sin(t*.63));
      jaw.position.y = -0.36 * Math.sin(jaw.rotation.z);
    }
    for (const fin of flippers) {
      const side = fin.userData.pectoral;
      const hinge = template.hinge;
      fin.rotation.y = side * (0.29 + 0.24 * Math.sin(t * row + .32*Math.sin(1.7*t) + side*.16));
      fin.position
        .set(hinge.x, 0, side * hinge.z)
        .applyQuaternion(fin.quaternion)
        .negate();
      fin.position.x += hinge.x;
      fin.position.z += side * hinge.z;
    }
  };
  actor.ready = true;
}
