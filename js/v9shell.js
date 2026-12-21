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
// Patch 5 (18 Dec 2026): the assumed 10–12 cm timber edge curb on N / E / W is replaced by the
// roof-edge boeiboorden BB-* (28 mm treated DF, drawn from timber_v9.json as tappable frame pieces).
const BB_T = 0.028;      // boeiboord thickness
const UPSTAND = 0.100;   // N / E / W boeiboord top 100 above the OSB deck top

function mats() {
  return {
    tng: new THREE.MeshStandardMaterial({ color: 0xdcb98a, roughness: 0.85 }),
    osb: new THREE.MeshStandardMaterial({ color: 0xc9a36a, roughness: 0.9 }),
    epdm: new THREE.MeshStandardMaterial({ color: 0x2b2d30, roughness: 0.8 }),
    sedum: new THREE.MeshStandardMaterial({ color: 0x6f9a45, roughness: 0.95 }),
    gravel: new THREE.MeshStandardMaterial({ color: 0xb9b2a4, roughness: 1.0 }),
    coping: new THREE.MeshStandardMaterial({ color: 0x7d8489, roughness: 0.38, metalness: 0.65 }),
    trim: new THREE.MeshStandardMaterial({ color: 0xb8bec2, roughness: 0.35, metalness: 0.7 }),
    epdmUp: new THREE.MeshStandardMaterial({ color: 0x232527, roughness: 0.85 }),
    meshBack: new THREE.MeshStandardMaterial({ color: 0x8e959a, roughness: 0.6, metalness: 0.4 }),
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
  // Patch 5: T&G, deck and gravel stop at the inner face of the 28 mm boeiboorden (outer board face on the edge line)
  const I = { x0: R.x0 + BB_T, x1: R.x1 - BB_T, y0: R.y0 + BB_T, y1: R.y1 - BB_T };
  g.add(slopedSlab(I.x0, I.x1, I.y0, I.y1, tgUnder, 0.028, M.tng, 'ceiling', 'T&G 28 ceiling'));

  // ---- roof deck: 18 OSB/3 + 1.5 EPDM (drawn as one 19.5 mm deck on the rafter tops)
  const deckBottom = (y) => slopeZ(y, L.rafterTop5S);
  g.add(slopedSlab(I.x0, I.x1, I.y0, I.y1, deckBottom, 0.0195, M.osb, 'roofCover', 'OSB/3 18 + EPDM'));
  const epdmTop = (y) => slopeZ(y, L.osbTop5S) + 0.0015 / COS5;

  // ---- gravel border 75 cm on all edges; sedum trays inside, less the solar zone
  const ix0 = R.x0 + BORDER, ix1 = R.x1 - BORDER, iy0 = R.y0 + BORDER, iy1 = R.y1 - BORDER; // -5.0, 7.25, -5.0, 5.0
  const layerGap = 0.012 / COS5;
  const roofTop = (y) => epdmTop(y) + layerGap;
  const GI = 0.010; // 10 mm clearance inside EPDM upstand & boeiboorden to prevent mobile z-fighting
  g.add(slopedSlab(I.x0 + GI, I.x1 - GI, I.y0 + GI, iy0 - 0.002, roofTop, GRAVEL_T, M.gravel, 'roofCover', 'gravel border S'));
  g.add(slopedSlab(I.x0 + GI, I.x1 - GI, iy1 + 0.002, I.y1 - GI, roofTop, GRAVEL_T, M.gravel, 'roofCover', 'gravel border N'));
  g.add(slopedSlab(I.x0 + GI, ix0 - 0.002, iy0, iy1, roofTop, GRAVEL_T, M.gravel, 'roofCover', 'gravel border W'));
  g.add(slopedSlab(ix1 + 0.002, I.x1 - GI, iy0, iy1, roofTop, GRAVEL_T, M.gravel, 'roofCover', 'gravel border E'));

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
  g.add(slopedSlab(ix0, ix1, zy1, iy1, roofTop, SEDUM_T, M.sedum, 'roofCover', 'sedum N of solar'));
  g.add(slopedSlab(ix0, zx0, iy0, zy1, roofTop, SEDUM_T, M.sedum, 'roofCover', 'sedum W of solar'));
  g.add(slopedSlab(zx1, ix1, iy0, zy1, roofTop, SEDUM_T, M.sedum, 'roofCover', 'sedum E of solar'));
  g.add(slopedSlab(zx0, zx1, iy0, zy0, roofTop, SEDUM_T, M.sedum, 'roofCover', 'sedum S of solar'));
  // ballast slabs under the solar row (3 cm concrete slabs) + frame + panels
  g.add(slopedSlab(zx0, zx1, zy0, zy1, roofTop, 0.03, M.ballast, 'roofCover', 'solar ballast'));
  const frameTop = (y) => roofTop(y) + 0.032 / COS5;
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


  // ---- Patch 5 roof edges: metal drip coping on N / E / W, S drainage trim D-15, N / S vent mesh D-06
  const edge = new THREE.Group(); edge.name = 'v9RoofEdgesP5';
  const tag = (m, name) => { m.userData.viewLayer = 'roofEdge'; m.userData.v9 = true; m.name = name; m.castShadow = true; m.receiveShadow = true; edge.add(m); return m; };
  const boeiTop = (y) => osbTop(y) + UPSTAND / COS5;   // vertical +100 above OSB top
  // EPDM upstand: deck EPDM folds up the inner face of the N / E / W boards (drawn 2 mm on the inner face)
  const EU = 0.002;
  tag(slopedSlab(I.x0, I.x1, I.y1 - EU, I.y1, epdmTop, UPSTAND, M.epdmUp, 'roofEdge', 'EPDM upstand N'), 'EPDM upstand N');
  tag(slopedSlab(I.x0, I.x0 + EU, I.y0, I.y1, epdmTop, UPSTAND, M.epdmUp, 'roofEdge', 'EPDM upstand W'), 'EPDM upstand W');
  tag(slopedSlab(I.x1 - EU, I.x1, I.y0, I.y1, epdmTop, UPSTAND, M.epdmUp, 'roofEdge', 'EPDM upstand E'), 'EPDM upstand E');
  // metal drip coping strip over the EPDM, capping the 28 mm board top: 44 mm wide (8 mm overhang each side,
  // profile ASSUMED - profile to confirm by Materials), 6 mm thick, 20 mm drip lips down both faces.
  const CAP_T = 0.006, LIP_H = 0.020, LIP_T = 0.003, OVER = 0.008;
  function capRun(axis, f0, f1, a0, a1, name) {
    // axis 'x': run along x, board band northing f0..f1; axis 'y': run along y, board band easting f0..f1
    const parts = [];
    if (axis === 'x') {
      const top = () => boeiTop(R.y1);
      parts.push(slopedSlab(a0, a1, f0 - OVER, f1 + OVER, top, CAP_T, M.coping, 'roofEdge', name));
      parts.push(slopedSlab(a0, a1, f1 + OVER - LIP_T, f1 + OVER, () => top() - LIP_H / COS5, LIP_H, M.coping, 'roofEdge', name + ' outer lip'));
      parts.push(slopedSlab(a0, a1, f0 - OVER, f0 - OVER + LIP_T, () => top() - LIP_H / COS5, LIP_H, M.coping, 'roofEdge', name + ' inner lip'));
    } else {
      const east = f1 > 0;
      parts.push(slopedSlab(f0 - OVER, f1 + OVER, a0, a1, (y) => boeiTop(y), CAP_T, M.coping, 'roofEdge', name));
      const oL = east ? [f1 + OVER - LIP_T, f1 + OVER] : [f0 - OVER, f0 - OVER + LIP_T];
      const iL = east ? [f0 - OVER, f0 - OVER + LIP_T] : [f1 + OVER - LIP_T, f1 + OVER];
      parts.push(slopedSlab(oL[0], oL[1], a0, a1, (y) => boeiTop(y) - LIP_H / COS5, LIP_H, M.coping, 'roofEdge', name + ' outer lip'));
      parts.push(slopedSlab(iL[0], iL[1], a0, a1, (y) => boeiTop(y) - LIP_H / COS5, LIP_H, M.coping, 'roofEdge', name + ' inner lip'));
    }
    parts.forEach((m) => tag(m, m.name));
  }
  // Boeiboorden sit 30 mm outside the purlin/rafter edge line (zero coplanar z-fighting with purlins/beams)
  const BB_OUT = 0.030;
  const BO = { x0: R.x0 - BB_OUT, x1: R.x1 + BB_OUT, y0: R.y0 - BB_OUT, y1: R.y1 + BB_OUT };
  const BI = { x0: BO.x0 + BB_T, x1: BO.x1 - BB_T, y0: BO.y0 + BB_T, y1: BO.y1 - BB_T };
  // N coping runs the full width incl. the corners; E / W coping runs from the S edge up to the N board outer face
  capRun('x', BI.y1, BO.y1, BO.x0 - OVER, BO.x1 + OVER, 'metal drip coping N');
  capRun('y', BI.x1, BO.x1, BO.y0 - OVER, BI.y1, 'metal drip coping E');
  capRun('y', BO.x0, BI.x0, BO.y0 - OVER, BI.y1, 'metal drip coping W');

  // South: perforated aluminium drainage trim D-15 over the flush fascia top, projecting into the gutter
  tag(slopedSlab(BO.x0, BO.x1, BO.y0 - 0.040, I.y0 + 0.001, (y) => osbTop(Math.max(y, R.y0)) + 0.008 / COS5, 0.005, M.trim, 'roofEdge', 'drainage trim D-15 south'), 'drainage trim D-15 south');

  // Ventilation: continuous slot(s) in the rafter channel zone, S intake / N exhaust, stainless mesh D-06.
  // Slot height is to confirm (Timber): drawn 60 mm high, centred in the 100 mm channel zone (ASSUMED).
  const SLOT_H = 0.060;
  const meshTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 32;
    const g2 = c.getContext('2d');
    g2.fillStyle = '#d5dadd'; g2.fillRect(0, 0, 32, 32);
    g2.fillStyle = '#6d7378';
    for (let i = 0; i < 32; i += 8) { g2.fillRect(i + 3, 0, 3, 32); g2.fillRect(0, i + 3, 32, 3); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 0.024, 1 / 0.024);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const meshMat = new THREE.MeshStandardMaterial({ map: meshTex, roughness: 0.4, metalness: 0.35, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const chanMidS = 3.328507708802372, chanMidN = 4.334627339350498; // master channel_s_aff / channel_n_aff centres
  for (const [side, zc, nm] of [['S', chanMidS, 'intake ventilation mesh D-06 south'], ['N', chanMidN, 'exhaust ventilation mesh D-06 north']]) {
    const out = side === 'S' ? -1 : 1;            // outward northing direction
    const yFace = side === 'S' ? BO.y0 : BO.y1;
    // Single clean stainless mesh strip 6 mm proud of the boeiboord outer face (no dual coplanar slot+mesh)
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(BO.x1 - BO.x0 - 0.008, SLOT_H, 0.004), meshMat);
    mesh.position.set((BO.x0 + BO.x1) / 2, zc, -(yFace + out * 0.006));
    tag(mesh, nm);
  }
  g.add(edge);

  // ---- 13.75 m gutter on the SOUTH low eave (half-round 150, ASSUMED profile), hung below the deck edge
  {
    const shape = new THREE.Shape();
    const ro = 0.077, ri = 0.073;
    shape.absarc(0, 0, ro, Math.PI, 2 * Math.PI, false);
    shape.lineTo(ri, 0);
    shape.absarc(0, 0, ri, 2 * Math.PI, Math.PI, true);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: BO.x1 - BO.x0, bevelEnabled: false, curveSegments: 12 });
    geo.rotateY(Math.PI / 2); // extrude along +x
    const m = new THREE.Mesh(geo, M.gutter);
    const yEdgeTop = epdmTop(R.y0);
    m.position.set(BO.x0, yEdgeTop - 0.055, -BO.y0 + ro + 0.016); // cleanly clear of BB-S fascia & D-06 vent mesh
    m.userData.viewLayer = 'roofCover';
    m.userData.v9 = true;
    m.name = 'south gutter 13.75 m';
    m.castShadow = true;
    g.add(m);
  }

  // ---- foundation: moved to js/v9foundation.js (detailed v9 foundation + rebar, B-19 / B-14)

  // ---- post bases: 15 clickable PB-9 bases + 60 M16 anchors + 30 M16 cheek bolts are modelled in data/timber_v9.json
  houseGroup.add(g);
  out.solar = solar;
  return out;
}
