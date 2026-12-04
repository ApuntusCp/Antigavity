// Generador procedural del vehículo original "Colina GT" (GCA).
// Sin assets de terceros: toda la geometría se calcula aquí. Ejecutar: node scripts/generate-colina-gt.mjs
// Salida: public/models/colina-gt.glb  (ver docs/colina-gt/PROVENANCE.md)
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('public/models/colina-gt.glb');

// ── Utilidades de malla ─────────────────────────────────────────────────────
class Mesh {
  constructor() { this.pos = []; this.idx = []; }
  addVertex(x, y, z) { this.pos.push(x, y, z); return this.pos.length / 3 - 1; }
  tri(a, b, c) { this.idx.push(a, b, c); }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
  normals() {
    const n = new Array(this.pos.length).fill(0);
    for (let i = 0; i < this.idx.length; i += 3) {
      const [a, b, c] = [this.idx[i], this.idx[i + 1], this.idx[i + 2]];
      const ax = this.pos[a * 3], ay = this.pos[a * 3 + 1], az = this.pos[a * 3 + 2];
      const ux = this.pos[b * 3] - ax, uy = this.pos[b * 3 + 1] - ay, uz = this.pos[b * 3 + 2] - az;
      const vx = this.pos[c * 3] - ax, vy = this.pos[c * 3 + 1] - ay, vz = this.pos[c * 3 + 2] - az;
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      for (const k of [a, b, c]) { n[k * 3] += nx; n[k * 3 + 1] += ny; n[k * 3 + 2] += nz; }
    }
    for (let i = 0; i < n.length; i += 3) {
      const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1;
      n[i] /= l; n[i + 1] /= l; n[i + 2] /= l;
    }
    return n;
  }
}

// Sistema: X = largo (frente +X), Y = alto, Z = ancho.
// Loft de secciones superelípticas a lo largo de X.
function loft(stations, ring = 28, power = 2.6) {
  const m = new Mesh();
  const rows = [];
  for (const s of stations) {
    const row = [];
    for (let j = 0; j < ring; j++) {
      const a = (j / ring) * Math.PI * 2;
      const c = Math.cos(a), sn = Math.sin(a);
      const ex = Math.sign(c) * Math.pow(Math.abs(c), 2 / power);
      const ey = Math.sign(sn) * Math.pow(Math.abs(sn), 2 / power);
      const cy = (s.top + s.bottom) / 2, hy = (s.top - s.bottom) / 2;
      row.push(m.addVertex(s.x, cy + ey * hy, ex * s.halfW));
    }
    rows.push(row);
  }
  for (let i = 0; i < rows.length - 1; i++) {
    for (let j = 0; j < ring; j++) {
      const j2 = (j + 1) % ring;
      m.quad(rows[i][j], rows[i][j2], rows[i + 1][j2], rows[i + 1][j]);
    }
  }
  // tapas
  const cap = (row, flip) => {
    const st = flip ? stations[stations.length - 1] : stations[0];
    const cy = (st.top + st.bottom) / 2;
    const c = m.addVertex(st.x, cy, 0);
    for (let j = 0; j < ring; j++) {
      const j2 = (j + 1) % ring;
      flip ? m.tri(c, row[j2], row[j]) : m.tri(c, row[j], row[j2]);
    }
  };
  cap(rows[0], false);
  cap(rows[rows.length - 1], true);
  return m;
}

function cylinderX(radius, length, seg = 32, cx = 0, cy = 0, cz = 0) {
  // cilindro con eje en Z (ruedas), centrado
  const m = new Mesh();
  const ring = (z) => Array.from({ length: seg }, (_, i) => {
    const a = (i / seg) * Math.PI * 2;
    return m.addVertex(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, cz + z);
  });
  const f = ring(length / 2), b = ring(-length / 2);
  for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; m.quad(b[i], b[j], f[j], f[i]); }
  const cf = m.addVertex(cx, cy, cz + length / 2), cb = m.addVertex(cx, cy, cz - length / 2);
  for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; m.tri(cf, f[i], f[j]); m.tri(cb, b[j], b[i]); }
  return m;
}

function box(w, h, d, cx, cy, cz) {
  const m = new Mesh();
  const v = [];
  for (const dx of [-1, 1]) for (const dy of [-1, 1]) for (const dz of [-1, 1]) v.push(m.addVertex(cx + dx * w / 2, cy + dy * h / 2, cz + dz * d / 2));
  const q = (a, b, c, d2) => m.quad(v[a], v[b], v[c], v[d2]);
  q(0, 1, 3, 2); q(4, 6, 7, 5); q(0, 4, 5, 1); q(2, 3, 7, 6); q(0, 2, 6, 4); q(1, 5, 7, 3);
  return m;
}

// ── Diseño de Colina GT ─────────────────────────────────────────────────────
const L = 2.3; // semilargo
// Carrocería baja y ancha, nariz redondeada, cola corta (proporciones caricaturescas)
function bodyStations() {
  const st = [];
  const N = 40;
  for (let i = 0; i <= N; i++) {
    const t = i / N; // 0 = cola, 1 = frente
    const x = -L + t * 2 * L;
    const end = Math.pow(Math.sin(Math.PI * Math.min(Math.max(t, 0.001), 0.999)), 0.42);
    const halfW = 0.92 * end;
    const bottom = 0.22 + 0.06 * (1 - end);
    const hood = 0.62 - 0.14 * Math.pow(Math.max(0, t - 0.62) / 0.38, 1.6); // capó desciende al frente
    const tail = 0.70 - 0.10 * Math.pow(Math.max(0, 0.3 - t) / 0.3, 1.4); // cola con spoiler suave
    const top = Math.max(bottom + 0.08, t < 0.45 ? tail : hood);
    st.push({ x, halfW: Math.max(halfW, 0.05), bottom, top: Math.max(top * end + bottom * (1 - end), bottom + 0.05) });
  }
  return st;
}

function cabinStations() {
  const st = [];
  const N = 24;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = -0.95 + t * 1.75; // cabina desplazada hacia atrás
    const bell = Math.pow(Math.sin(Math.PI * Math.min(Math.max(t, 0.001), 0.999)), 0.55);
    st.push({ x, halfW: 0.62 * bell + 0.02, bottom: 0.58, top: 0.58 + 0.52 * bell + 0.02 });
  }
  return st;
}

const body = loft(bodyStations(), 32, 3.2);
const cabin = loft(cabinStations(), 28, 2.4);
const stripe = box(3.6, 0.012, 0.16, 0, 0.745, 0); // franja dorada superior
const lampL = box(0.08, 0.07, 0.34, 2.18, 0.46, 0.5);
const lampR = box(0.08, 0.07, 0.34, 2.18, 0.46, -0.5);
const tailBar = box(0.06, 0.06, 1.3, -2.18, 0.55, 0);
const underglow = box(3.8, 0.02, 1.5, 0, 0.17, 0);
const spoiler = box(0.35, 0.05, 1.5, -2.0, 0.92, 0);
const spoilerL = box(0.08, 0.2, 0.06, -2.0, 0.8, 0.6);
const spoilerR = box(0.08, 0.2, 0.06, -2.0, 0.8, -0.6);

const tires = new Mesh();
const rims = new Mesh();
const wheelPos = [[1.38, 0.42, 0.88], [1.38, 0.42, -0.88], [-1.35, 0.42, 0.88], [-1.35, 0.42, -0.88]];
function merge(target, src) {
  const off = target.pos.length / 3;
  target.pos.push(...src.pos);
  for (const i of src.idx) target.idx.push(i + off);
}
for (const [x, y, z] of wheelPos) {
  const sign = Math.sign(z);
  merge(tires, cylinderX(0.42, 0.34, 36, x, y, z));
  merge(rims, cylinderX(0.27, 0.355, 24, x, y, z + sign * 0.005));
}

// ── GLB ─────────────────────────────────────────────────────────────────────
const parts = [
  { name: 'Carroceria', mesh: body, mat: 0 },
  { name: 'Cabina_Vidrio', mesh: cabin, mat: 1 },
  { name: 'Franja_Dorada', mesh: stripe, mat: 2 },
  { name: 'Faro_Izq', mesh: lampL, mat: 4 },
  { name: 'Faro_Der', mesh: lampR, mat: 4 },
  { name: 'Luz_Trasera', mesh: tailBar, mat: 4 },
  { name: 'Underglow', mesh: underglow, mat: 4 },
  { name: 'Alerón', mesh: spoiler, mat: 2 },
  { name: 'Alerón_Soporte_I', mesh: spoilerL, mat: 5 },
  { name: 'Alerón_Soporte_D', mesh: spoilerR, mat: 5 },
  { name: 'Llantas', mesh: tires, mat: 3 },
  { name: 'Rines_Dorados', mesh: rims, mat: 2 },
];
const materials = [
  { name: 'Verde_Lima_GCA', pbrMetallicRoughness: { baseColorFactor: [0.55, 0.84, 0.0, 1], metallicFactor: 0.35, roughnessFactor: 0.28 } },
  { name: 'Vidrio_Oscuro', pbrMetallicRoughness: { baseColorFactor: [0.04, 0.07, 0.06, 1], metallicFactor: 0.9, roughnessFactor: 0.08 } },
  { name: 'Dorado_GCA', pbrMetallicRoughness: { baseColorFactor: [0.91, 0.72, 0.19, 1], metallicFactor: 1.0, roughnessFactor: 0.25 } },
  { name: 'Caucho', pbrMetallicRoughness: { baseColorFactor: [0.05, 0.05, 0.05, 1], metallicFactor: 0.0, roughnessFactor: 0.85 } },
  { name: 'Luz_Lima', pbrMetallicRoughness: { baseColorFactor: [0.78, 1.0, 0.18, 1], metallicFactor: 0, roughnessFactor: 0.4 }, emissiveFactor: [0.78, 1.0, 0.18] },
  { name: 'Crema_Oscuro', pbrMetallicRoughness: { baseColorFactor: [0.95, 0.91, 0.8, 1], metallicFactor: 0.1, roughnessFactor: 0.5 } },
];

const bin = [];
const bufferViews = [], accessors = [], meshes = [], nodes = [];
function pushBuf(arr, Type, target) {
  const buf = Buffer.from(new Type(arr).buffer);
  const pad = (4 - (buf.length % 4)) % 4;
  const start = bin.reduce((a, b) => a + b.length, 0);
  bin.push(buf, Buffer.alloc(pad));
  bufferViews.push({ buffer: 0, byteOffset: start, byteLength: buf.length, target });
  return bufferViews.length - 1;
}
for (const p of parts) {
  const nrm = p.mesh.normals();
  const xs = p.mesh.pos.filter((_, i) => i % 3 === 0), ys = p.mesh.pos.filter((_, i) => i % 3 === 1), zs = p.mesh.pos.filter((_, i) => i % 3 === 2);
  const bvP = pushBuf(p.mesh.pos, Float32Array, 34962);
  accessors.push({ bufferView: bvP, componentType: 5126, count: p.mesh.pos.length / 3, type: 'VEC3', min: [Math.min(...xs), Math.min(...ys), Math.min(...zs)], max: [Math.max(...xs), Math.max(...ys), Math.max(...zs)] });
  const aP = accessors.length - 1;
  const bvN = pushBuf(nrm, Float32Array, 34962);
  accessors.push({ bufferView: bvN, componentType: 5126, count: nrm.length / 3, type: 'VEC3' });
  const aN = accessors.length - 1;
  const bvI = pushBuf(p.mesh.idx, Uint32Array, 34963);
  accessors.push({ bufferView: bvI, componentType: 5125, count: p.mesh.idx.length, type: 'SCALAR' });
  const aI = accessors.length - 1;
  meshes.push({ name: p.name, primitives: [{ attributes: { POSITION: aP, NORMAL: aN }, indices: aI, material: p.mat }] });
  nodes.push({ name: p.name, mesh: meshes.length - 1 });
}
const gltf = {
  asset: { version: '2.0', generator: 'GCA generate-colina-gt.mjs (procedural, original)', copyright: 'La Gran Colina Arquitectos / APONTE S.A.S.' },
  scene: 0,
  scenes: [{ nodes: [nodes.length] }],
  nodes: [...nodes, { name: 'Colina_GT', children: nodes.map((_, i) => i) }],
  meshes, materials, accessors, bufferViews,
  buffers: [{ byteLength: Buffer.concat(bin).length }],
};
const jsonBuf = Buffer.from(JSON.stringify(gltf));
const jpad = (4 - (jsonBuf.length % 4)) % 4;
const jsonChunk = Buffer.concat([jsonBuf, Buffer.alloc(jpad, 0x20)]);
const binChunk = Buffer.concat(bin);
const total = 12 + 8 + jsonChunk.length + 8 + binChunk.length;
const header = Buffer.alloc(12); header.writeUInt32LE(0x46546c67, 0); header.writeUInt32LE(2, 4); header.writeUInt32LE(total, 8);
const jh = Buffer.alloc(8); jh.writeUInt32LE(jsonChunk.length, 0); jh.writeUInt32LE(0x4e4f534a, 4);
const bh = Buffer.alloc(8); bh.writeUInt32LE(binChunk.length, 0); bh.writeUInt32LE(0x004e4942, 4);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, Buffer.concat([header, jh, jsonChunk, bh, binChunk]));
console.log(`OK ${OUT} (${total} bytes), partes=${parts.length}`);
