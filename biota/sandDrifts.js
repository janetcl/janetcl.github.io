// Sand banked against the reef. The rocks are drawn into a height grid, the sand piles up
// around whatever stands out of it, and the same grid tells rock and coral where the sand is.
import * as THREE from "./three.js";

export const DRIFT_SPAN = 40; // metres covered, centred on the dive
const N = 400, CELL = DRIFT_SPAN / N;
const START = (CELL - DRIFT_SPAN) / 2; // middle of the first cell
const cellOf = (v) => (v - START) / CELL;

// Running average along rows then columns, twice, for a soft round falloff.
function soften(src, reach) {
  let from = src, to = new Float32Array(N * N);
  const r = Math.max(1, Math.round(reach / CELL)), share = 1 / (2 * r + 1);
  for (let pass = 0; pass < 4; pass++) {
    const step = pass % 2 ? N : 1, line = pass % 2 ? 1 : N;
    for (let a = 0; a < N; a++) {
      let sum = 0;
      const start = a * line;
      for (let i = -r; i <= r; i++) sum += from[start + Math.max(0, i) * step];
      for (let i = 0; i < N; i++) {
        to[start + i * step] = sum * share;
        sum += from[start + Math.min(N - 1, i + r + 1) * step] - from[start + Math.max(0, i - r) * step];
      }
    }
    if (from === src) from = new Float32Array(N * N);
    [from, to] = [to, from];
  }
  return from;
}

// Highest rock over each point of an n by n grid that starts at (x0, z0).
export function rockTops(rocks, n = N, step = CELL, x0 = START, z0 = START) {
  const top = new Float32Array(n * n).fill(-99), v = new THREE.Vector3();
  for (const rock of rocks) {
    rock.updateWorldMatrix(true, false);
    const { position } = rock.geometry.attributes, index = rock.geometry.index.array;
    const at = new Float32Array(position.count * 3);
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(rock.matrixWorld);
      at.set([(v.x - x0) / step, v.y, (v.z - z0) / step], i * 3);
    }
    for (let i = 0; i < index.length; i += 3) {
      const a = index[i] * 3, b = index[i + 1] * 3, c = index[i + 2] * 3;
      const ax = at[a], az = at[a + 2], bx = at[b], bz = at[b + 2], cx = at[c], cz = at[c + 2];
      const area = (bx - ax) * (cz - az) - (cx - ax) * (bz - az);
      if (area > -1e-6) continue; // facing down
      const x1 = Math.min(n - 1, Math.floor(Math.max(ax, bx, cx))), z1 = Math.min(n - 1, Math.floor(Math.max(az, bz, cz)));
      for (let z = Math.max(0, Math.ceil(Math.min(az, bz, cz))); z <= z1; z++) {
        for (let x = Math.max(0, Math.ceil(Math.min(ax, bx, cx))); x <= x1; x++) {
          const u = ((x - ax) * (cz - az) - (cx - ax) * (z - az)) / area;
          const w = ((bx - ax) * (z - az) - (x - ax) * (bz - az)) / area;
          if (u < 0 || w < 0 || u + w > 1) continue;
          const y = at[a + 1] + u * (at[b + 1] - at[a + 1]) + w * (at[c + 1] - at[a + 1]);
          if (y > top[z * n + x]) top[z * n + x] = y;
        }
      }
    }
  }
  return top;
}

let bareOf;
let bare; // sand without drifts, kept until the shape of the floor changes

// Returns the banked height and a texture: sand height, rock height, banked height.
export function pileSand(rocks, sandAt, floor, keep) {
  const data = new Uint16Array(N * N * 4).fill(15360), half = THREE.DataUtils.toHalfFloat;
  const texture = new THREE.DataTexture(data, N, N, THREE.RGBAFormat, THREE.HalfFloatType);
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  if (!bare || bareOf !== floor) {
    bareOf = floor;
    bare = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      bare[j * N + i] = sandAt(START + i * CELL, START + j * CELL);
    }
  }
  const proud = new Float32Array(N * N), top = rockTops(rocks);
  for (let k = 0; k < N * N; k++) {
    proud[k] = Math.max(0, Math.min(0.8, top[k] - bare[k]));
  }
  // A steep bank at the foot, and a long low tail on the side away from the current.
  const foot = soften(proud, 0.16), tail = soften(proud, 0.42), bank = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i, lee = Math.max(0, j - 3) * N + Math.max(0, i - 4);
    const uneven = 0.8 + 0.28 * Math.sin(i * 0.13 + 2 * Math.sin(j * 0.07)) * Math.cos(j * 0.17 + 1.3 * Math.sin(i * 0.05));
    bank[k] = Math.min(0.24, (foot[k] * 0.3 + tail[lee] * 0.26) * uneven);
    if (keep) bank[k] *= keep(START + i * CELL, START + j * CELL);
    data[k * 4] = half(bare[k] + bank[k]);
    data[k * 4 + 1] = half(Math.max(-50, top[k]));
    data[k * 4 + 2] = half(bank[k]);
  }
  texture.needsUpdate = true;
  const heightAt = (x, z) => {
    const u = cellOf(x), v = cellOf(z), i = Math.floor(u), j = Math.floor(v);
    if (i < 0 || j < 0 || i >= N - 1 || j >= N - 1) return 0;
    const k = j * N + i, fu = u - i, fv = v - j;
    return (bank[k] * (1 - fu) + bank[k + 1] * fu) * (1 - fv) + (bank[k + N] * (1 - fu) + bank[k + N + 1] * fu) * fv;
  };
  return { texture, heightAt };
}
