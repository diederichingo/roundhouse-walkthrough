/**
 * v8 local: carpenter-accurate timber frame from data/timber_v9.json
 * (Roundhouse rev2026-12-08v8c centrelines + Timber v29 numbers / cuts + Connections v8.6 fixings).
 * Drawing coords (x east, y north, z up) → world (x, z, −y).
 * Nothing is labelled until a piece or fixing is tapped.
 */
import * as THREE from 'three';

const W = (p) => new THREE.Vector3(p[0], p[2], -p[1]);

export const FRAME_CATS = [
  { key: 'found', label: 'Shoes + bolts', step: 1 },
  { key: 'post', label: 'Posts', step: 2 },
  { key: 'beam', label: 'Main beams (glulam)', step: 3 },
  { key: 'purlin', label: 'Purlins (glulam)', step: 4 },
  { key: 'brace', label: 'Knee braces', step: 5 },
  { key: 'rafter', label: 'Rafters', step: 5 },
  { key: 'ring', label: 'Round wall frame', step: 6 },
  { key: 'upper', label: 'Upper closing', step: 7 },
  { key: 'interior', label: 'Interior walls', step: 8 },
  { key: 'shed', label: 'Shed frame', step: 9 },
  { key: 'fascia', label: 'Roof-edge boeiboorden', step: 9 }
];

function catOf(p) {
  const m = p.mark;
  if (m.startsWith('BB-')) return 'fascia'; // Patch 5 roof-edge boeiboorden
  if (/^P\d/.test(m)) return 'post';
  if (m.startsWith('UP')) return 'shed';
  if (m.startsWith('B-')) return 'beam';
  if (m.startsWith('PU-')) return 'purlin';
  if (m.startsWith('KB-') || m.startsWith('KB9')) return 'brace';
  if (m.startsWith('RF-')) return 'rafter';
  const g = p.group || '';
  if (g.startsWith('5') || m.startsWith('SMF') || m.startsWith('U')) return 'shed';
  if (g.startsWith('7')) return 'upper';
  if (g.startsWith('6')) return 'ring';
  return 'interior';
}
function memberOf(p, cat) {
  if (cat === 'post' || p.mark.startsWith('UP')) return 'post';
  if (cat === 'beam') return 'beam';
  if (cat === 'purlin') return 'purlin';
  if (cat === 'brace') return 'brace';
  if (cat === 'rafter') return 'rafter';
  if (/^(SP|HP|UT-|USP|UTP|UUT|SPK|HPK|TH|SR-K)/.test(p.mark)) return 'plate';
  return 'stud';
}

// Timber is drawn 1 mm inside its true faces (0.5–1 mm, well inside the 2 mm fit tolerance) so a
// skin, plate or neighbouring piece that sits exactly on a face never shares a plane with it
// (no z-fighting / shimmer). Fixings are drawn at their true size.
function insetLocal(g, d) {
  g.computeBoundingBox();
  const b = g.boundingBox, c = new THREE.Vector3(), sz = new THREE.Vector3();
  b.getCenter(c); b.getSize(sz);
  const k = (v) => (v > 4 * d ? (v - 2 * d) / v : 1);
  g.translate(-c.x, -c.y, -c.z);
  g.scale(k(sz.x), k(sz.y), k(sz.z));
  g.translate(c.x, c.y, c.z);
}
/** convex slab / hex: n bottom points then n top points (drawing coords); plumb or sloped ends, flat faces */
function slabGeometry(pts, inset) {
  const n = pts.length / 2;
  let V = pts.map(W);
  const c = new THREE.Vector3(); V.forEach((v) => c.add(v)); c.multiplyScalar(1 / V.length);
  if (inset) V = V.map((v) => { const d = c.clone().sub(v); const l = d.length(); return l > 4 * inset ? v.clone().addScaledVector(d, inset / l) : v.clone(); });
  const faces = [];
  faces.push([...Array(n).keys()]);
  faces.push([...Array(n).keys()].map((i) => n + i));
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; faces.push([i, j, n + j, n + i]); }
  const pos = [];
  for (const f of faces) {
    const fc = new THREE.Vector3(); f.forEach((i) => fc.add(V[i])); fc.multiplyScalar(1 / f.length);
    // orient outward: normal of the first non-degenerate triangle vs the centroid
    let nrm = null;
    for (let k = 1; k + 1 < f.length && !nrm; k++) {
      const a = V[f[0]], b = V[f[k]], d = V[f[k + 1]];
      const nn = new THREE.Vector3().crossVectors(b.clone().sub(a), d.clone().sub(a));
      if (nn.lengthSq() > 1e-14) nrm = nn;
    }
    if (!nrm) continue;
    const ff = nrm.dot(fc.clone().sub(c)) < 0 ? f.slice().reverse() : f;
    for (let k = 1; k + 1 < ff.length; k++) {
      for (const i of [ff[0], ff[k], ff[k + 1]]) pos.push(V[i].x, V[i].y, V[i].z);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
function solidGeometry(s, inset = 0) {
  let g, m = new THREE.Matrix4();
  if (s.type === 'slab' || s.type === 'hex') return slabGeometry(s.pts, inset);
  if (s.type === 'box') {
    g = new THREE.BoxGeometry(Math.max(0.001, s.L - 2 * inset), Math.max(0.001, s.w - 2 * inset), Math.max(0.001, s.d - 2 * inset));
    const ex = W(s.ex), ey = W(s.ey), ez = new THREE.Vector3().crossVectors(ex, ey).normalize();
    m.makeBasis(ex, ey, ez).setPosition(W(s.c));
  } else if (s.type === 'prism') {
    const sh = new THREE.Shape(s.poly.map((q) => new THREE.Vector2(q[0], q[1])));
    g = new THREE.ExtrudeGeometry(sh, { depth: s.t, bevelEnabled: false, curveSegments: 1 });
    if (!s.base) g.translate(0, 0, -s.t / 2);
    if (inset) insetLocal(g, inset);
    const ex = W(s.ex), ey = W(s.ey);
    let ez = W(s.ez);
    const cz = new THREE.Vector3().crossVectors(ex, ey);
    if (s.base) {
      // vertical plan prism: profile in (x, y_north); keep the real extrude direction and fix the winding
      if (cz.dot(ez) < 0) {
        // mirrored basis: flip by reversing the polygon order instead
        const sh2 = new THREE.Shape(s.poly.slice().reverse().map((q) => new THREE.Vector2(q[0], q[1])));
        g.dispose();
        g = new THREE.ExtrudeGeometry(sh2, { depth: s.t, bevelEnabled: false, curveSegments: 1 });
        // build directly in world: x stays, profile y (north) → world −z, extrude → world +y
        const pos = g.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          pos.setXYZ(i, x, z, -y);
        }
        g.computeVertexNormals();
        m.makeTranslation(0, s.o[2], 0);
        g.applyMatrix4(m);
        return g;
      }
    } else {
      ez = cz.normalize();
    }
    m.makeBasis(ex, ey, ez).setPosition(W(s.o));
  } else if (s.type === 'cyl') {
    const a = W(s.a), b = W(s.b);
    const len = a.distanceTo(b);
    g = new THREE.CylinderGeometry(s.r - inset, s.r - inset, Math.max(0.001, len - 2 * inset), 12, 1);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    m.compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
  }
  g.applyMatrix4(m);
  return g;
}

function mergeGeoms(list) {
  let n = 0;
  const parts = list.map((g) => { const ng = g.index ? g.toNonIndexed() : g; n += ng.attributes.position.count; return ng; });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
  let o = 0;
  for (const g of parts) {
    if (!g.attributes.normal) g.computeVertexNormals();
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    o += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.computeBoundingSphere();
  out.computeBoundingBox();
  return out;
}


/* ---------- exploded joint: local cut-away stubs (CEO round 1 fix 12) ---------- */
// Clip a closed convex solid (world-space triangles) to an axis-aligned box and cap every cut.
// All v8 solids are convex (box, convex prism, slab/hex, cyl), so each cap is the convex hull of
// the section points.
function hull2(pts) {
  const P = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 1e-12) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 1e-12) up.pop(); up.push(p); }
  up.pop(); lo.pop();
  return lo.concat(up);
}
function clipToBox(geom, bmin, bmax) {
  const g = geom.index ? geom.toNonIndexed() : geom;
  const a = g.attributes.position.array;
  let polys = [];
  for (let i = 0; i < a.length; i += 9) polys.push([[a[i], a[i + 1], a[i + 2]], [a[i + 3], a[i + 4], a[i + 5]], [a[i + 6], a[i + 7], a[i + 8]]]);
  const planes = [];
  for (let k = 0; k < 3; k++) { planes.push([k, bmin[k], -1]); planes.push([k, bmax[k], 1]); }
  for (const [k, v, sg] of planes) {
    const out = [], cap = [];
    const inside = (p) => sg * (p[k] - v) <= 1e-9;
    for (const poly of polys) {
      const res = [];
      for (let i = 0; i < poly.length; i++) {
        const P = poly[i], Q = poly[(i + 1) % poly.length];
        const pin = inside(P), qin = inside(Q);
        if (pin) res.push(P);
        if (pin !== qin) {
          const t = (v - P[k]) / (Q[k] - P[k]);
          const X = [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t, P[2] + (Q[2] - P[2]) * t];
          X[k] = v;
          res.push(X); cap.push(X);
        }
      }
      if (res.length >= 3) out.push(res);
    }
    polys = out;
    if (cap.length >= 3) {
      const i1 = (k + 1) % 3, i2 = (k + 2) % 3;
      const h = hull2(cap.map((p) => [p[i1], p[i2]]));
      if (h.length >= 3) {
        // CCW in (i1, i2) means a normal along +k; the cap must face +sg along k
        let poly = h.map((q) => { const p = [0, 0, 0]; p[k] = v; p[i1] = q[0]; p[i2] = q[1]; return p; });
        if (sg < 0) poly = poly.reverse();
        polys.push(poly);
      }
    }
  }
  const pos = [];
  for (const poly of polys) for (let i = 1; i + 1 < poly.length; i++) pos.push(...poly[0], ...poly[i], ...poly[i + 1]);
  if (pos.length < 9) return null;
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.computeVertexNormals();
  out.computeBoundingBox();
  return out;
}
/** clip a closed convex solid to the half-spaces n.p <= d (world coords) and cap every cut */
function clipToPlanes(geom, planes) {
  const g = geom.index ? geom.toNonIndexed() : geom;
  const a = g.attributes.position.array;
  let polys = [];
  for (let i = 0; i < a.length; i += 9) polys.push([[a[i], a[i + 1], a[i + 2]], [a[i + 3], a[i + 4], a[i + 5]], [a[i + 6], a[i + 7], a[i + 8]]]);
  for (const { n, d } of planes) {
    const out = [], cap = [];
    const f = (p) => n.x * p[0] + n.y * p[1] + n.z * p[2] - d;
    for (const poly of polys) {
      const res = [];
      for (let i = 0; i < poly.length; i++) {
        const P = poly[i], Q = poly[(i + 1) % poly.length];
        const fp = f(P), fq = f(Q);
        if (fp <= 1e-9) res.push(P);
        if ((fp <= 1e-9) !== (fq <= 1e-9)) {
          const t = fp / (fp - fq);
          const X = [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t, P[2] + (Q[2] - P[2]) * t];
          res.push(X); cap.push(X);
        }
      }
      if (res.length >= 3) out.push(res);
    }
    polys = out;
    if (cap.length >= 3) {
      const u = new THREE.Vector3(Math.abs(n.x) < 0.9 ? 1 : 0, Math.abs(n.x) < 0.9 ? 0 : 1, 0);
      u.addScaledVector(n, -u.dot(n)).normalize();
      const v = new THREE.Vector3().crossVectors(n, u);
      const h = hull2(cap.map((p) => [p[0] * u.x + p[1] * u.y + p[2] * u.z, p[0] * v.x + p[1] * v.y + p[2] * v.z]));
      if (h.length >= 3) polys.push(h.map((q) => [n.x * d + u.x * q[0] + v.x * q[1], n.y * d + u.y * q[0] + v.y * q[1], n.z * d + u.z * q[0] + v.z * q[1]]));
    }
    if (!polys.length) return null;
  }
  const pos = [];
  for (const poly of polys) for (let i = 1; i + 1 < poly.length; i++) pos.push(...poly[0], ...poly[i], ...poly[i + 1]);
  if (pos.length < 9) return null;
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.computeVertexNormals();
  return out;
}
/** outward face planes of a convex solid geometry (world coords) */
function solidPlanes(geom) {
  const g = geom.index ? geom.toNonIndexed() : geom;
  const a = g.attributes.position.array, out = [];
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
  for (let i = 0; i < a.length; i += 9) {
    A.set(a[i], a[i + 1], a[i + 2]); B.set(a[i + 3], a[i + 4], a[i + 5]); C.set(a[i + 6], a[i + 7], a[i + 8]);
    const n = new THREE.Vector3().crossVectors(B.clone().sub(A), C.clone().sub(A));
    if (n.lengthSq() < 1e-14) continue;
    n.normalize();
    const d = n.dot(A);
    if (!out.some((q) => q.n.dot(n) > 1 - 1e-6 && Math.abs(q.d - d) < 1e-5)) out.push({ n, d });
  }
  return out;
}
/** the kerf / hole a fixing needs in the timber: a little larger than the fixing itself */
function cavitySolid(s) {
  const c = JSON.parse(JSON.stringify(s));
  if (c.type === 'cyl') c.r += 0.001;
  else if (c.type === 'box') {
    const k = [['L', c.L], ['w', c.w], ['d', c.d]].sort((p, q) => p[1] - q[1])[0][0];
    c[k] += 0.002;   // 8 mm plate -> 10 mm kerf
  }
  return c;
}

/** axis of a fixing: bolt/peg/dowel = its shank; plate/strap/washer = its thinnest direction */
function fixingAxis(s) {
  if (s.type === 'cyl') return W(s.b).sub(W(s.a)).normalize();
  if (s.type === 'box') {
    const ex = W(s.ex), ey = W(s.ey), ez = new THREE.Vector3().crossVectors(ex, ey).normalize();
    const dims = [[s.L, ex], [s.w, ey], [s.d, ez]].sort((p, q) => p[0] - q[0]);
    return dims[0][1].clone().normalize();
  }
  return new THREE.Vector3(0, 1, 0);
}

export class V8Frame {
  constructor(data, houseGroup) {
    this.data = data;
    this.house = houseGroup;
    this.group = new THREE.Group();
    this.group.name = 'v8frame';
    this.overlay = new THREE.Group();
    this.overlay.name = 'v8overlay';
    this.mats = {
      glulam: new THREE.MeshStandardMaterial({ color: 0xe9cf9b, roughness: 0.62, metalness: 0.0 }),
      df: new THREE.MeshStandardMaterial({ color: 0xa8653a, roughness: 0.78, metalness: 0.0 }),
      oak: new THREE.MeshStandardMaterial({ color: 0x6e5232, roughness: 0.7, metalness: 0.0 }),
      hardwood: new THREE.MeshStandardMaterial({ color: 0x7c4a2c, roughness: 0.7, metalness: 0.0 }),
      steel: new THREE.MeshStandardMaterial({ color: 0xb4babe, roughness: 0.5, metalness: 0.25 }),
      hi: new THREE.MeshStandardMaterial({ color: 0xff4fd8, emissive: 0x6a0057, emissiveIntensity: 0.6, roughness: 0.5,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
      hiSteel: new THREE.MeshStandardMaterial({ color: 0x3fa9ff, emissive: 0x0b3d66, emissiveIntensity: 0.6, roughness: 0.4, metalness: 0.3 }),
      cavity: new THREE.MeshStandardMaterial({ color: 0x1c130c, roughness: 0.95, metalness: 0.0 })
    };
    this.pieces = [];
    this.byId = new Map();
    this.fixings = [];
    this.hidden = new Set();       // piece ids hidden by the user
    this.catOff = new Set();       // categories switched off
    this.selected = null;
    this.exploded = null;
    this.structureView = false;    // set by the app: wall-hidden pieces are pickable only then
    this.roofOff = false;          // set by the app: roof-edge boeiboorden hide with the roof
    for (const p of data.pieces) {
      const cat = catOf(p);
      const geos = (p.solids || []).map((q) => solidGeometry(q, p.inset != null ? p.inset : 0.001));
      if (!geos.length) continue;
      const geom = geos.length === 1 ? geos[0] : mergeGeoms(geos);
      geom.computeBoundingBox();
      const proxy = new THREE.Mesh(geom, this.mats.df);
      proxy.userData.pieceId = p.id;
      proxy.updateMatrixWorld(true);
      const rec = { p, cat, member: memberOf(p, cat), species: p.species || 'df', geom, proxy, box: geom.boundingBox.clone() };
      // CEO round 2 item 5: the ring sill / head plates and packers are inside the cob wall (the mid-bay
      // chord stands 6-7 mm proud of the curved inner skin), so they show in the structure view only
      // The N1 frame (HW-*) and the upper closing (group 7: UT, US, UBP, BZS, headers) are inside the
      // wall too; HW-H / HW-T are chords that stand proud of the curved skin above N1, and the US
      // studs showed through the skin joints as dotted seams (CEO round 2 items 5 + 11).
      rec.inWall = (/^(SP|HP|SPK|HPK|HW)-/.test(p.mark) && (p.group || '').startsWith('6')) || (p.group || '').startsWith('7');
      rec.roofEdge = cat === 'fascia';
      this.pieces.push(rec);
      this.byId.set(p.id, rec);
    }
    for (const f of data.fixings || []) {
      const geos = f.solids.map((q) => solidGeometry(q, 0));
      const geom = geos.length === 1 ? geos[0] : mergeGeoms(geos);
      geom.computeBoundingBox();
      const isOak = f.kind === 'peg' || f.kind === 'wedge';
      const proxy = new THREE.Mesh(geom, isOak ? this.mats.oak : this.mats.steel);
      proxy.userData.fixing = true;
      proxy.updateMatrixWorld(true);
      const fid = f.id || '';
      const cat = (f.kind === 'shoe' || fid.startsWith('ANC-PB9') || fid.startsWith('BOLT-PB9')) ? 'found'
        : (fid.startsWith('KBS') || fid.startsWith('BOLT-KBS')) ? 'brace'
        : (fid.startsWith('RFSPL') || fid.startsWith('BOLT-RFSPL')) ? 'rafter'
        : (fid.startsWith('SPL9') || fid.startsWith('BOLT-SPL9') || fid.startsWith('SCR-SPL9') || fid.startsWith('SCR-PX') || fid.startsWith('ABR90')) ? 'purlin'
        : (fid.startsWith('SAD9') || fid.startsWith('BOLT-SAD9') || fid.startsWith('SCR-PH')) ? 'beam'
        : (fid.startsWith('ANC-SP') || fid.startsWith('HPSTRAP')) ? 'ring'
        : (fid.startsWith('ANC-USP') || fid.startsWith('LSTRAP') || fid.startsWith('SCR-SHED')) ? 'shed'
        : (this.byId.get(f.pieces[0]) ? this.byId.get(f.pieces[0]).cat : 'brace');
      const rec = { f, geom, proxy, oak: isOak, cat, box: geom.boundingBox.clone() };
      proxy.userData.fixRec = rec;
      this.fixings.push(rec);
    }
    this.rebuild();
  }

  /** (re)build the merged display meshes from what is visible */
  rebuild() {
    for (const c of [...this.group.children]) { this.group.remove(c); if (c.geometry) c.geometry.dispose(); }
    const buckets = new Map();
    for (const r of this.pieces) {
      if (this.hidden.has(r.p.id) || this.catOff.has(r.cat)) continue;
      const k = r.member + '|' + r.species + '|' + (r.inWall ? 'w' : (r.roofEdge ? 'r' : ''));
      if (!buckets.has(k)) buckets.set(k, []);
      buckets.get(k).push(r.geom);
    }
    for (const [k, list] of buckets) {
      const [member, species, inWall] = k.split('|');
      const mesh = new THREE.Mesh(mergeGeoms(list), this.mats[species] || this.mats.df);
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.userData.viewLayer = inWall === 'w' ? 'timberWall' : (inWall === 'r' ? 'roofEdge' : 'timber');
      mesh.userData.member = member;
      mesh.userData.v8frame = true;
      this.group.add(mesh);
    }
    const steel = [], oak = [];
    for (const r of this.fixings) {
      if (this.catOff.has(r.cat)) continue;
      if (r.f.pieces.some((id) => this.hidden.has(id))) continue;
      (r.oak ? oak : steel).push(r.geom);
    }
    if (steel.length) {
      const m = new THREE.Mesh(mergeGeoms(steel), this.mats.steel);
      m.userData.viewLayer = 'steel'; m.userData.member = 'steel'; m.userData.v8frame = true;
      m.castShadow = false; m.receiveShadow = true;
      this.group.add(m);
    }
    if (oak.length) {
      const m = new THREE.Mesh(mergeGeoms(oak), this.mats.oak);
      m.userData.viewLayer = 'timber'; m.userData.member = 'peg'; m.userData.v8frame = true;
      this.group.add(m);
    }
    if (this.onRebuild) this.onRebuild();
  }

  setCategory(cat, on) { if (on) this.catOff.delete(cat); else this.catOff.add(cat); this.rebuild(); }
  setStep(n) {
    this.catOff.clear();
    for (const c of FRAME_CATS) if (c.step > n) this.catOff.add(c.key);
    this.rebuild();
  }
  hidePiece(id) { this.hidden.add(id); this.clearSelection(); this.rebuild(); }
  showAll() { this.hidden.clear(); this.catOff.clear(); this.rebuild(); }

  /** raycast visible pieces and fixings; returns {kind, rec, point} or null */
  pick(raycaster) {
    const objs = [];
    for (const r of this.pieces) if (!this.hidden.has(r.p.id) && !this.catOff.has(r.cat) && (this.structureView || !r.inWall) && !(this.roofOff && r.roofEdge)) objs.push(r.proxy);
    for (const r of this.fixings) if (!this.catOff.has(r.cat) && !r.f.pieces.some((id) => this.hidden.has(id))) objs.push(r.proxy);
    const hits = raycaster.intersectObjects(objs, false);
    if (!hits.length) return null;
    const h = hits[0];
    if (h.object.userData.fixRec) return { kind: 'fixing', rec: h.object.userData.fixRec, point: h.point, distance: h.distance };
    return { kind: 'piece', rec: this.byId.get(h.object.userData.pieceId), point: h.point, distance: h.distance };
  }

  select(rec) {
    this.clearSelection();
    if (!rec) return;
    const m = new THREE.Mesh(rec.geom, rec.f ? this.mats.hiSteel : this.mats.hi);
    m.scale.setScalar(1.0);
    m.renderOrder = 2;
    m.userData.viewLayer = 'overlay';
    this.selMesh = m;
    this.selected = rec;
    this.overlay.add(m);
  }
  clearSelection() {
    if (this.selMesh) { this.overlay.remove(this.selMesh); this.selMesh = null; }
    this.selected = null;
  }

  /** pieces + fixings around a joint centre (world point) */
  jointSet(center, seedIds, radius = 0.42) {
    const sphere = new THREE.Sphere(center, radius);
    const pcs = this.pieces.filter((r) => !this.hidden.has(r.p.id) && !this.catOff.has(r.cat) && (seedIds.includes(r.p.id) || r.box.intersectsSphere(sphere)));
    const ids = new Set(pcs.map((r) => r.p.id));
    const fx = this.fixings.filter((r) => r.box.intersectsSphere(sphere) && r.f.pieces.some((id) => ids.has(id)));
    return { pcs, fx };
  }

  /** exploded view (CEO round 1 fix 12): a local cut-away. Every timber within a 0.6 m cube around
   *  the joint is cut to a short stub (its modelled mortises, tenons, notches, seats and scarfs
   *  stay), the stubs part a little from the joint centre and the fixings slide out along their own
   *  axes. Whole members are never moved. */
  explode(center, seedIds, half = 0.30) {
    this.unexplode();
    // snap to the joint: the nearest fixing on a seed piece (within 1.5 m of the tap)
    const c0 = center.clone();
    let best = null;
    for (const r of this.fixings) {
      if (!r.f.pieces.some((id) => seedIds.includes(id))) continue;
      const fc = new THREE.Vector3(); r.box.getCenter(fc);
      const d = fc.distanceTo(c0);
      if (d < 1.5 && (!best || d < best.d)) best = { d, fc };
    }
    if (best) center = best.fc;
    const bmin = [center.x - half, center.y - half, center.z - half];
    const bmax = [center.x + half, center.y + half, center.z + half];
    const cube = new THREE.Box3(new THREE.Vector3(...bmin), new THREE.Vector3(...bmax));
    const g = new THREE.Group();
    const items = [], pcs = [];
    // at a main-frame joint show only the main frame (posts, beams, purlins, braces): the closing
    // studs and plates around it would hide the cuts
    const PRIMARY = new Set(['post', 'beam', 'purlin', 'brace', 'rafter']);
    const primaryJoint = seedIds.some((id) => this.byId.get(id) && PRIMARY.has(this.byId.get(id).cat));
    for (const r of this.pieces) {
      if (this.hidden.has(r.p.id) || this.catOff.has(r.cat)) continue;
      if (!r.box.intersectsBox(cube)) continue;
      if (primaryJoint && !PRIMARY.has(r.cat) && !seedIds.includes(r.p.id)) continue;
      const parts = (r.p.solids || []).map((q) => clipToBox(solidGeometry(q, 0.001), bmin, bmax)).filter(Boolean);
      if (!parts.length) continue;
      const geom = parts.length === 1 ? parts[0] : mergeGeoms(parts);
      geom.computeBoundingBox();
      const sc = new THREE.Vector3(); geom.boundingBox.getCenter(sc);
      // A member that ends in the joint backs out toward its own body (the scarf halves part
      // along the beam, the post drops, a brace slides down its axis). A member that runs through
      // the cube moves off sideways / vertically only.
      const fc = new THREE.Vector3(); r.box.getCenter(fc);
      // through = the member continues past the cut on both ends along its own axis
      const ax = r.p.axes && r.p.axes.e ? W(r.p.axes.e).normalize() : null;
      let thru = false;
      if (ax) {
        const span = (gg) => { const q = gg.attributes.position.array; let lo = Infinity, hi = -Infinity;
          for (let i = 0; i < q.length; i += 3) { const t = q[i] * ax.x + q[i + 1] * ax.y + q[i + 2] * ax.z; if (t < lo) lo = t; if (t > hi) hi = t; } return [lo, hi]; };
        if (!r.span) r.span = span(r.geom);
        const st = span(geom);
        thru = r.span[0] < st[0] - 0.05 && r.span[1] > st[1] + 0.05; // a tip that just pokes out of the cube is still an end
      }
      let dir;
      if (thru) {
        dir = sc.clone().sub(center);
        dir.addScaledVector(ax, -dir.dot(ax));
        if (dir.lengthSq() < 1e-4) dir.set(0, sc.y >= center.y ? 1 : -1, 0);
      } else {
        dir = fc.clone().sub(center);
        if (dir.lengthSq() < 1e-6) dir = sc.clone().sub(center);
        if (dir.lengthSq() < 1e-6) dir.set(0, 1, 0);
      }
      dir.normalize();
      const m = new THREE.Mesh(geom, this.mats[r.species] || this.mats.df);
      m.userData.viewLayer = 'overlay';
      m.userData.stub = r.p.id;
      g.add(m);
      items.push({ m, dir, amount: 0.16, rec: r, stub: true });
      pcs.push(r);
    }
    const ids = new Set(pcs.map((r) => r.p.id));
    const fx = [];
    for (const r of this.fixings) {
      if (this.catOff.has(r.cat)) continue;
      if (!r.box.intersectsBox(cube) || !r.f.pieces.some((id) => ids.has(id))) continue;
      const s0 = r.f.solids[0];
      const ax = fixingAxis(s0);
      const fc = new THREE.Vector3(); r.box.getCenter(fc);
      // out along its own axis, away from the joint centre (pegs/bolts toward their head side)
      if (ax.dot(fc.clone().sub(center)) < 0) ax.negate();
      const L = s0.type === 'cyl' ? W(s0.a).distanceTo(W(s0.b)) : 0.10;
      const m = new THREE.Mesh(r.geom, r.oak ? this.mats.oak : this.mats.hiSteel);
      m.userData.viewLayer = 'overlay';
      g.add(m);
      items.push({ m, dir: ax, amount: Math.min(0.45, Math.max(0.16, 0.6 * L + 0.08)), rec: r, axis: true });
      fx.push(r);
    }
    // CEO round 2 item 10 / round 4 item 5: the stubs show the bolt / peg holes (dark), cut where the fixings were;
    // they travel with their stub while the fixings slide out. No kerf for the flitch plates: Connections v8.6 has
    // the pair on the brace side faces, bolted through the brace only, with no kerf or housing.
    const stubOf = new Map(items.filter((it) => it.stub).map((it) => [it.rec.p.id, it]));
    const cmin = bmin.map((v) => v - 0.001), cmax = bmax.map((v) => v + 0.001);
    let nCav = 0;
    for (const r of fx) {
      if (!['bolt', 'peg'].includes(r.f.kind)) continue;
      for (const s0 of r.f.solids) {
        const cg = clipToBox(solidGeometry(cavitySolid(s0), 0), cmin, cmax);
        if (!cg) continue;
        for (const id of r.f.pieces) {
          const it = stubOf.get(id);
          if (!it) continue;
          for (const ps of it.rec.p.solids || []) {
            const cav = clipToPlanes(cg, solidPlanes(solidGeometry(ps, 0)));
            if (!cav) continue;
            const cm = new THREE.Mesh(cav, this.mats.cavity);
            cm.userData.viewLayer = 'overlay';
            cm.userData.cavity = 'hole';
            cm.renderOrder = 1;
            it.m.add(cm);
            nCav++;
          }
        }
      }
    }
    this.exploded = { g, items, t: 0, center: center.clone(), tap: c0, half, pcs, fx, nCav };
    if (this.selMesh) this.selMesh.visible = false; // never show a whole member in the cut-away
    this.overlay.add(g);
    this.group.visible = false;
    return this.exploded;
  }
  unexplode() {
    if (!this.exploded) return;
    this.overlay.remove(this.exploded.g);
    for (const it of this.exploded.items) if (it.stub && it.m.geometry) { it.m.geometry.dispose(); for (const c of it.m.children) c.geometry && c.geometry.dispose(); }
    this.exploded = null;
    if (this.selMesh) this.selMesh.visible = true;
    this.group.visible = true;
  }
  tick(dt) {
    const e = this.exploded;
    if (!e) return;
    e.t = Math.min(1, e.t + dt / 0.6);
    const k = e.t * e.t * (3 - 2 * e.t);
    for (const it of e.items) it.m.position.copy(it.dir).multiplyScalar(it.amount * k);
  }
}

/* ---------- info text ---------- */
const esc = (s) => String(s == null ? '' : s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
function list(s) {
  if (!s || s === '-') return '';
  return '<ul>' + String(s).split(/;\s+(?=[A-Z0-9][A-Za-z0-9+\-.]*:)/).map((x) => `<li>${esc(x)}</li>`).join('') + '</ul>';
}
function summarizeFixings(fxList) {
  if (!fxList || !fxList.length) return '';
  const groups = new Map();
  for (const r of fxList) {
    const f = r.f || r;
    const key = (f.mark || f.kind || 'metal') + '|' + (f.spec || f.label || '');
    if (!groups.has(key)) groups.set(key, { mark: f.mark || f.kind, spec: f.spec || f.label, count: 0 });
    groups.get(key).count++;
  }
  let out = '<div class="joint-hw"><b>v9 hardware at this joint (' + fxList.length + ' items):</b><ul>';
  for (const g of groups.values()) {
    out += '<li><b>' + g.count + ' × ' + esc(g.mark) + '</b> — ' + esc(g.spec) + '</li>';
  }
  out += '</ul></div>';
  return out;
}
export function pieceHtml(rec, fit, jointInfo) {
  const p = rec.p;
  const sp = rec.roofEdge ? 'Treated Douglas fir, 28 mm boards (Patch 5)' : ({ glulam: 'GL24h glulam', df: 'KVH C24 / local Douglas fir', treated: 'Class 3/4 treated Douglas fir / pine', oak: 'Oak', hardwood: 'Hardwood' }[rec.species] || rec.species);
  const fmt = (v) => Number(v).toLocaleString('en', { maximumFractionDigits: 1 }).replace(/,/g, ' ');
  let h = '<h3>' + esc(p.mark) + ' <small>' + esc(p.id) + '</small></h3>';
  h += '<p class="muted">Locked v9 · ' + esc(p.group) + '</p>';
  h += '<p><b>' + esc(sp) + '</b> · section ' + esc(p.section) + (p.section_note ? ' — ' + esc(p.section_note) : '') + '</p>';
  const drawn = p.drawn_length_mm != null ? p.drawn_length_mm : null;
  h += '<p>Cut length <b>' + fmt(p.cut) + ' mm</b>' + (drawn != null && Math.abs(drawn - p.cut) > 2 ? ' <span class="muted">(drawn ' + fmt(drawn) + ' mm)</span>' : '') + '</p>';
  if (p.a && p.b) h += '<p class="muted">A (' + p.a.map((v) => v.toFixed(3)).join(', ') + ') → B (' + p.b.map((v) => v.toFixed(3)).join(', ') + ') m</p>';
  if (jointInfo && jointInfo.fx && jointInfo.fx.length) {
    h += summarizeFixings(jointInfo.fx);
  }
  if (p.notes) h += '<details><summary>v9 notes</summary><p class="muted">' + esc(p.notes) + '</p></details>';
  if (p.edge_trim_note) h += '<p class="muted">' + esc(p.edge_trim_note) + '</p>';
  return h;
}
export function fixingHtml(rec, jointInfo) {
  const f = rec.f;
  let h = '<h3>' + esc(f.mark ? f.mark + ' — ' + f.label : f.label) + '</h3>';
  h += '<p class="muted">Locked v9 Connections (File 03) · ' + esc(f.kind) + ' · connects ' + f.pieces.map(esc).join(', ') + '</p>';
  if (f.spec) h += '<p>' + esc(f.spec) + '</p>';
  if (jointInfo && jointInfo.pcs && jointInfo.pcs.length) {
    h += '<p class="muted"><b>Timber in joint:</b> ' + jointInfo.pcs.map((r) => esc(r.p.mark + ' (' + r.p.id + ')')).join(', ') + '</p>';
  }
  if (jointInfo && jointInfo.fx && jointInfo.fx.length) {
    h += summarizeFixings(jointInfo.fx);
  }
  return h;
}
