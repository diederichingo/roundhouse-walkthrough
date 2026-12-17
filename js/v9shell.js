/**
 * v9-lightweight (local): v9 roof build-up, roof edges and v9 foundation, as simple solids.
 * All levels / sizes from master_geometry_B_rev2026-12-17v9.json, delta v8c -> v9 and sheets B-18 / B-19.
 * Drawing coords (x east, y north, z up) -> world (x, z, -y).
 */
import * as THREE from 'three';

const DEG5 = 5 * Math.PI / 180;
const TAN5 = Math.tan(DEG5);
const COS5 = Math.cos(DEG5);
// roof plan (master roof W 13 750, D 11 500; v8 roof edges kept: x -5.750..+8.000, y ±5.750)
export const ROOF = { x0: -5.750, x1: 8.000, y0: -5.750, y1: 5.750 };
// levels AFF at the beam lines y = ±5.000 (master levels), extended along the 5° slope
const L = {
  tgUnder5S: 3.030,          // T&G underside at y -5.000
  beamSoffit5S: 2.750,
  osbTop5S: 3.4621242064468147,
  rafterTop5S: 3.4441242064468147
};
const slopeZ = (y, atY5S) => atY5S + (y + 5.0) * TAN5;   // vertical level at northing y
export const tgUnder = (y) => slopeZ(y, L.tgUnder5S);
export const osbTop = (y) => slopeZ(y, L.osbTop5S);

const SEDUM_T = 0.080;   // ASSUMED sedum tray depth (not given in the v9 files)
const GRAVEL_T = 0.050;  // ASSUMED gravel depth in the 75 cm border (not given)
const BORDER = 0.750;    // 75 cm gravel border (B-18)
const CURB_H = 0.110;    // 10–12 cm timber edge curb (B-18): 11 cm drawn, ASSUMED within the range
const CURB_T = 0.040;    // ASSUMED curb thickness

function mats() {
  return {
    tng: new THREE.MeshStandardMaterial({ color: 0xdcb98a, roughness: 0.85 }),
    osb: new THREE.MeshStandardMaterial({ color: 0xc9a36a, roughness: 0.9 }),
    epdm: new THREE.MeshStandardMaterial({ color: 0x2b2d30, roughness: 0.8 }),
    sedum: new THREE.MeshStandardMaterial({ color: 0x6f9a45, roughness: 0.95 }),
    gravel: new THREE.MeshStandardMaterial({ color: 0xb9b2a4, roughness: 1.0 }),
    curb: new THREE.MeshStandardMaterial({ color: 0x9a6a3e, roughness: 0.8 }),
    gutter: new THREE.MeshStandardMaterial({ color: 0x8d9499, roughness: 0.45, metalness: 0.4 }),
    solar: new THREE.MeshStandardMaterial({ color: 0x1d2c55, roughness: 0.3, metalness: 0.35 }),
    solarFrame: new THREE.MeshStandardMaterial({ color: 0xbfc4c8, roughness: 0.4, metalness: 0.5 }),
    ballast: new THREE.MeshStandardMaterial({ color: 0xa9a9a4, roughness: 0.95 }),
    concrete: new THREE.MeshStandardMaterial({ color: 0xb5b0a6, roughness: 0.95 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x9aa1a6, roughness: 0.45, metalness: 0.5 })
  };
}

/** sloped box: plan rectangle, vertical thickness t, bottom face on the given level function (at its centre) */
function slopedSlab(x0, x1, y0, y1, levelBottomAt, t, mat, layer, name) {
  const yc = (y0 + y1) / 2;
  const planLen = y1 - y0;
  const g = new THREE.BoxGeometry(x1 - x0, t, planLen / COS5);
  const m = new THREE.Mesh(g, mat);
  m.rotation.x = DEG5; // local +z (north) rises
  // centre of the box: middle of the thickness measured vertically? Box is rotated, so thickness is normal.
  const yMid = levelBottomAt(yc) + (t / 2) / COS5;
  m.position.set((x0 + x1) / 2, yMid, -yc);
  m.castShadow = layer === 'roofCover';
  m.receiveShadow = true;
  m.userData.viewLayer = layer;
  m.name = name || '';
  m.userData.v9 = true;
  return m;
}

export function buildV9Shell(houseGroup, ctx) {
  const M = mats();
  const out = { hidden: [], added: [] };
  // ---- remove the v8 roof covering, ceiling (T&G + joists), south gutter / rainwater and the east strip
  const kill = [];
  houseGroup.traverse((m) => {
    if (!m.isMesh) return;
    const l = m.userData.viewLayer;
    if (l === 'roofCover' || l === 'ceiling' || l === 'rainwater') kill.push(m);
  });
  // east strip: the flat stone box at x 7.25 spanning y ±5.75 (v8 extStrip)
  houseGroup.children.forEach((m) => {
    if (!m.isMesh || !m.geometry || !m.geometry.parameters) return;
    const p = m.geometry.parameters;
    if (Math.abs(m.position.x - 7.25) < 0.01 && p.width && Math.abs(p.width - 0.7) < 0.01 && p.depth > 10 && m.position.y < 0.1) kill.push(m);
  });
  kill.forEach((m) => { if (m.parent) m.parent.remove(m); out.hidden.push(m.name || m.userData.viewLayer); });
  // leftover v8 gutter brackets (small steel pieces at the N/S eaves, z > 2.8) — the v8 gutter is gone
  const brk = [];
  const bb = new THREE.Box3();
  houseGroup.updateMatrixWorld(true);
  houseGroup.traverse((m) => {
    if (!m.isMesh || m.userData.viewLayer !== 'steel' || m.userData.v9) return;
    bb.setFromObject(m);
    if (bb.min.y > 2.8 && (bb.min.z > 5.4 || bb.max.z < -5.4) && (bb.max.x - bb.min.x) < 0.2) brk.push(m);
  });
  brk.forEach((m) => { if (m.parent) m.parent.remove(m); out.hidden.push('gutter bracket'); });
  out.bracketsRemoved = brk.length;

  const g = new THREE.Group();
  g.name = 'v9shell';
  const R = ROOF;

  // ---- 28 mm T&G ceiling, continuous everywhere (underside 3 030 S / 3 905 N at y ±5)
  g.add(slopedSlab(R.x0, R.x1, R.y0, R.y1, tgUnder, 0.028, M.tng, 'ceiling', 'T&G 28 ceiling'));

  // ---- roof deck: 18 OSB/3 + 1.5 EPDM (drawn as one 19.5 mm deck on the rafter tops)
  const deckBottom = (y) => slopeZ(y, L.rafterTop5S);
  g.add(slopedSlab(R.x0, R.x1, R.y0, R.y1, deckBottom, 0.0195, M.osb, 'roofCover', 'OSB/3 18 + EPDM'));
  const epdmTop = (y) => slopeZ(y, L.osbTop5S) + 0.0015 / COS5;

  // ---- gravel border 75 cm on all edges; sedum trays inside, less the solar zone
  const ix0 = R.x0 + BORDER, ix1 = R.x1 - BORDER, iy0 = R.y0 + BORDER, iy1 = R.y1 - BORDER; // -5.0, 7.25, -5.0, 5.0
  const gravelLevel = epdmTop;
  g.add(slopedSlab(R.x0, R.x1, R.y0, iy0, gravelLevel, GRAVEL_T, M.gravel, 'roofCover', 'gravel border S'));
  g.add(slopedSlab(R.x0, R.x1, iy1, R.y1, gravelLevel, GRAVEL_T, M.gravel, 'roofCover', 'gravel border N'));
  g.add(slopedSlab(R.x0, ix0, iy0, iy1, gravelLevel, GRAVEL_T, M.gravel, 'roofCover', 'gravel border W'));
  g.add(slopedSlab(ix1, R.x1, iy0, iy1, gravelLevel, GRAVEL_T, M.gravel, 'roofCover', 'gravel border E'));

  // ~25 m² solar: 8 × 600 W panels, 1.30 m (W–E) × 2.38 m (N–S) portrait each (ASSUMED panel size, materials v9),
  // 20 mm gaps → 8 × 1.30 + 7 × 0.02 = 10.54 m wide, 2.38 m deep; area 8 × 1.30 × 2.38 = 24.75 m².
  // Tom (17 Dec 2026): ONE single W–E row of 8 along the south (front, lower) part of the roof, slightly inset
  // from the south edge, centred on the roof's E–W midpoint x = (-5.75 + 8.00) / 2 = +1.125.
  // N–S (ASSUMED): south edge 100 mm north of the south gravel border inner edge (y −5.000) → y −4.900 … −2.520.
  // Support: the row spans purlin line B (y −5.000) and purlin line C (y −3.333), both 140 wide.
  const PW = 1.30, PD = 2.38, PGAP = 0.02, N = 8;
  const ROWW = N * PW + (N - 1) * PGAP;
  const szcx = (R.x0 + R.x1) / 2; // +1.125 roof midpoint
  const solar = { x0: szcx - ROWW / 2, x1: szcx + ROWW / 2, y0: iy0 + 0.100, y1: iy0 + 0.100 + PD, assumed: true, layout: '1 row × 8 W–E', centre_x: szcx };
  // zone incl. frame margin (50 mm)
  const zx0 = solar.x0 - 0.05, zx1 = solar.x1 + 0.05, zy0 = solar.y0 - 0.05, zy1 = solar.y1 + 0.05;
  // sedum inside the border, split around the solar row (no overlaps)
  g.add(slopedSlab(ix0, ix1, zy1, iy1, epdmTop, SEDUM_T, M.sedum, 'roofCover', 'sedum N of solar'));
  g.add(slopedSlab(ix0, zx0, iy0, zy1, epdmTop, SEDUM_T, M.sedum, 'roofCover', 'sedum W of solar'));
  g.add(slopedSlab(zx1, ix1, iy0, zy1, epdmTop, SEDUM_T, M.sedum, 'roofCover', 'sedum E of solar'));
  g.add(slopedSlab(zx0, zx1, iy0, zy0, epdmTop, SEDUM_T, M.sedum, 'roofCover', 'sedum S of solar'));
  // ballast slabs under the solar row (3 cm concrete slabs) + frame + panels
  g.add(slopedSlab(zx0, zx1, zy0, zy1, epdmTop, 0.03, M.ballast, 'roofCover', 'solar ballast'));
  const frameTop = (y) => epdmTop(y) + 0.03 / COS5;
  // two W–E rails (30×30) under the row, near the south and north panel edges
  for (const yr of [solar.y0 + 0.30, solar.y1 - 0.30]) {
    g.add(slopedSlab(zx0, zx1, yr - 0.015, yr + 0.015, frameTop, 0.03, M.solarFrame, 'roofCover', 'solar rail W–E'));
  }
  // N–S sleepers at every panel joint and both ends
  for (let i = 0; i <= N; i++) {
    const x = i === 0 ? solar.x0 + 0.015 : (i === N ? solar.x1 - 0.015 : solar.x0 + i * PW + (i - 0.5) * PGAP);
    g.add(slopedSlab(x - 0.015, x + 0.015, zy0, zy1, frameTop, 0.03, M.solarFrame, 'roofCover', 'solar sleeper'));
  }
  const panelBase = (y) => frameTop(y) + 0.03 / COS5 + 0.10 / COS5; // ASSUMED 100 mm frame height
  for (let c = 0; c < N; c++) {
    const xa = solar.x0 + c * (PW + PGAP);
    g.add(slopedSlab(xa, xa + PW, solar.y0, solar.y1, panelBase, 0.035, M.solar, 'roofCover', 'solar panel'));
  }

  // ---- timber edge curb 10–12 cm on N / E / W, standing on the deck
  const curbBase = epdmTop;
  const curbN = slopedSlab(R.x0, R.x1, R.y1 - CURB_T, R.y1, curbBase, CURB_H, M.curb, 'roofCover', 'curb N');
  const curbW = slopedSlab(R.x0, R.x0 + CURB_T, R.y0, R.y1 - CURB_T, curbBase, CURB_H, M.curb, 'roofCover', 'curb W');
  const curbE = slopedSlab(R.x1 - CURB_T, R.x1, R.y0, R.y1 - CURB_T, curbBase, CURB_H, M.curb, 'roofCover', 'curb E');
  g.add(curbN, curbW, curbE);

  // ---- 13.75 m gutter on the SOUTH low eave (half-round 150, ASSUMED profile), hung below the deck edge
  {
    const shape = new THREE.Shape();
    const ro = 0.077, ri = 0.073;
    shape.absarc(0, 0, ro, Math.PI, 2 * Math.PI, false);
    shape.lineTo(ri, 0);
    shape.absarc(0, 0, ri, 2 * Math.PI, Math.PI, true);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: R.x1 - R.x0, bevelEnabled: false, curveSegments: 12 });
    geo.rotateY(Math.PI / 2); // extrude along +x
    const m = new THREE.Mesh(geo, M.gutter);
    const yEdgeTop = epdmTop(R.y0);
    m.position.set(R.x0, yEdgeTop - 0.030, -R.y0 + ro - 0.010);
    m.userData.viewLayer = 'roofCover';
    m.userData.v9 = true;
    m.name = 'south gutter 13.75 m';
    m.castShadow = true;
    g.add(m);
  }

  // ---- foundation (structure view + orbit see it only where above grade)
  // East veranda: 3 separate pads 80 × 80 × 70 + pedestals 40 × 40 × 40 at x 7.250, y −5 / 0 / +5 (master east_pads).
  // Pad top level: ASSUMED at grade (0). Pedestal 400 high on the pad → top 400; post foot 430 = 30 stand-off.
  const F = new THREE.Group(); F.name = 'v9foundation';
  for (const y of [-5.0, 0.0, 5.0]) {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.70, 0.80), M.concrete);
    pad.position.set(7.25, -0.35 + 0.012, -y); // lifted 12 mm so the 80x80 pad outline reads at grade (ASSUMED display offset)
    const ped = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.40, 0.40), M.concrete);
    ped.position.set(7.25, 0.20, -y);
    F.add(pad, ped);
  }
  // 4 ring-post widenings 80 × 80 × 40 at the trench bottom (−70 to −30): below grade, drawn for the structure view
  for (const [x, y] of [[0, -5], [5, 0], [0, 5], [-5, 0]]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.40, 0.80), M.concrete);
    w.position.set(x, -0.50, -y);
    F.add(w);
  }
  // shed trench-fill 30 × 110 (S, N, E legs), master shed_footing.legs [x0, x1, y0, y1] mm; below grade
  const legs = { S: [4460.03, 7205.0, -2725.0, -2425.0], N: [5145.08, 7205.0, -375.0, -75.0], E: [7205.0, 7505.0, -2725.0, -75.0] };
  for (const k of Object.keys(legs)) {
    const [x0, x1, y0, y1] = legs[k].map((v) => v / 1000);
    const t = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 1.10, y1 - y0), M.concrete);
    t.position.set((x0 + x1) / 2, 0.40 - 0.55, -(y0 + y1) / 2); // top at the 400 plinth level? trench-fill is below grade: top at grade
    t.position.y = -0.55;
    F.add(t);
  }
  F.traverse((m) => { if (m.isMesh) { m.userData.viewLayer = 'v9found'; m.userData.v9 = true; m.receiveShadow = true; m.castShadow = false; } });
  g.add(F);

  // ---- post bases: lifted HDG bases, 30 mm stand-off (posts start at 80 / 430 / 30 AFF)
  if (ctx && ctx.posts) {
    for (const p of ctx.posts) {
      const z0 = p.kind === 'corner' ? 0.05 : (p.kind === 'central' ? 0.0 : 0.40);
      const z1 = p.foot;
      if (z1 - z0 < 0.005) continue;
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, z1 - z0, 0.16), M.steel);
      b.position.set(p.x, (z0 + z1) / 2, -p.y);
      b.userData.viewLayer = 'steel'; b.userData.member = 'steel'; b.userData.v9 = true;
      g.add(b);
    }
  }
  houseGroup.add(g);
  out.solar = solar;
  return out;
}
