// Run from biota with Node after installing @gltf-transform/core and
// @gltf-transform/extensions 4.5.1 and meshoptimizer 1.3.0.
// node tools/coral-lod.mjs models/corals/*.glb
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { MeshoptDecoder, MeshoptSimplifier } from "meshoptimizer";
import { writeFileSync } from "node:fs";

await Promise.all([MeshoptDecoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ "meshopt.decoder": MeshoptDecoder });

for (const file of process.argv.slice(2)) {
  const doc = await io.read(file);
  const primitives = doc.getRoot().listMeshes().flatMap(mesh => mesh.listPrimitives());
  if (primitives.length !== 1) throw new Error("Expected one coral primitive in " + file);
  const primitive = primitives[0];
  const position = primitive.getAttribute("POSITION");
  if (position.getCount() > 65536) throw new Error("Index exceeds uint16 in " + file);
  // Keep UV boundaries intact. The original quantized positions use uniform scale.
  const [indices] = MeshoptSimplifier.simplify(
    primitive.getIndices().getArray(), Float32Array.from(position.getArray()), 3, 30000, 0.01, []
  );
  writeFileSync(file + ".lod", new Uint16Array(indices));
}
