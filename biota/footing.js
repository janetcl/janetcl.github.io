// What an octopus can feel: the true top of everything solid around it, sand, rock, coral and sponge.
import * as THREE from "./three.js";

const N = 232, STEEPEST = 1.9;

// `at` is the surface itself. `over` is a gentler skin lying on it, with no slope too steep to drape an arm down.
export function feelGround(decor, floor, cx, cz, half) {
  const step = (2 * half) / (N - 1), x0 = cx - half, z0 = cz - half, top = new Float32Array(N * N).fill(-99);
  const v = new THREE.Vector3(), m = new THREE.Matrix4(), ball = new THREE.Sphere();

  const draw = (geo, matrix) => {
    if (!geo.boundingSphere) geo.computeBoundingSphere();
    ball.copy(geo.boundingSphere).applyMatrix4(matrix);
    if (Math.abs(ball.center.x - cx) > half + ball.radius || Math.abs(ball.center.z - cz) > half + ball.radius) return;
    const p = geo.attributes.position, index = geo.index?.array, count = index ? index.length : p.count, at = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(matrix);
      at[i * 3] = (v.x - x0) / step; at[i * 3 + 1] = v.y; at[i * 3 + 2] = (v.z - z0) / step;
    }
    for (let i = 0; i < count; i += 3) {
      const a = (index ? index[i] : i) * 3, b = (index ? index[i + 1] : i + 1) * 3, c = (index ? index[i + 2] : i + 2) * 3;
      const ax = at[a], az = at[a + 2], bx = at[b], bz = at[b + 2], dx = at[c], dz = at[c + 2];
      const left = Math.max(0, Math.ceil(Math.min(ax, bx, dx))), right = Math.min(N - 1, Math.floor(Math.max(ax, bx, dx)));
      const near = Math.max(0, Math.ceil(Math.min(az, bz, dz))), far = Math.min(N - 1, Math.floor(Math.max(az, bz, dz)));
      if (left > right || near > far) {
        // smaller than a cell: its corner still counts
        const x = Math.round(ax), z = Math.round(az);
        if (x >= 0 && z >= 0 && x < N && z < N && at[a + 1] > top[z * N + x]) top[z * N + x] = at[a + 1];
        continue;
      }
      const area = (bx - ax) * (dz - az) - (dx - ax) * (bz - az);
      if (Math.abs(area) < 1e-7) continue;
      for (let z = near; z <= far; z++) for (let x = left; x <= right; x++) {
        const u = ((x - ax) * (dz - az) - (dx - ax) * (z - az)) / area, w = ((bx - ax) * (z - az) - (x - ax) * (bz - az)) / area;
        if (u < 0 || w < 0 || u + w > 1) continue;
        const y = at[a + 1] + u * (at[b + 1] - at[a + 1]) + w * (at[c + 1] - at[a + 1]);
        if (y > top[z * N + x]) top[z * N + x] = y;
      }
    }
  };

  floor.updateWorldMatrix(true, false);
  draw(floor.geometry, floor.matrixWorld);
  decor.updateMatrixWorld(true);
  decor.traverse((o) => {
    if (!o.isMesh || o.userData.soft) return;
    const { aLeaf, aHang } = o.geometry.attributes;
    if (aLeaf || aHang || o.geometry.type === "PlaneGeometry") return; // weed gives way
    if (!o.isInstancedMesh) return draw(o.geometry, o.matrixWorld);
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m);
      draw(o.geometry, m.premultiply(o.matrixWorld));
    }
  });

  const over = top.slice();
  const side = step * STEEPEST, corner = side * Math.SQRT2;
  const sweep = (from, to, by) => {
    for (let j = from; j !== to; j += by) for (let i = from; i !== to; i += by) {
      const k = j * N + i, a = i - by, b = j - by, c = i + by;
      let y = over[k];
      if (a >= 0 && a < N) y = Math.max(y, over[j * N + a] - side);
      if (b >= 0 && b < N) {
        y = Math.max(y, over[b * N + i] - side);
        if (a >= 0 && a < N) y = Math.max(y, over[b * N + a] - corner);
        if (c >= 0 && c < N) y = Math.max(y, over[b * N + c] - corner);
      }
      over[k] = y;
    }
  };
  sweep(0, N, 1);
  sweep(N - 1, -1, -1);

  const read = (grid) => (x, z) => {
    const u = Math.min(N - 1.001, Math.max(0, (x - x0) / step)), w = Math.min(N - 1.001, Math.max(0, (z - z0) / step));
    const i = u | 0, k = (w | 0) * N + i, f = u - i, g = w - (w | 0);
    return (grid[k] * (1 - f) + grid[k + 1] * f) * (1 - g) + (grid[k + N] * (1 - f) + grid[k + N + 1] * f) * g;
  };
  return { at: read(top), over: read(over) };
}
