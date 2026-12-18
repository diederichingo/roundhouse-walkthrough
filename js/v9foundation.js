/**
 * v9 Foundation & Rebar 3D module (rev2026-12-17v9, Option B, Patch 6).
 * Builds all 8 concrete elements (F1–F8, 18.748 m³ net), blinding & gravel beds,
 * all 9 confirmed rebar groups (R1–R9, 592.4 kg), optional provisional rebar
 * (S1–S3 shed trench, E1–E2 east starters), hollow/see-through concrete X-ray mode,
 * 3D floating labels with leader lines, and tap/click inspection.
 *
 * Drawing coords (x east, y north, z up) mm -> Three.js world (x/1000, z/1000, -y/1000) m.
 * Polar angle th_deg: 0° = S (0, -R), 90° = E (+R, 0), 180° = N (0, +R), 270° = W (-R, 0).
 */
import * as THREE from 'three';

const MM = 0.001;
const DEG = Math.PI / 180;
const BAR_VIS_SCALE = 1.35; // gentle visual boost so Ø8..Ø16 bars read crisply from orbit

function wPt(xMm, yMm, zMm) {
  return new THREE.Vector3(xMm * MM, zMm * MM, -yMm * MM);
}
function polarPt(thDeg, rMm, zMm) {
  const rad = thDeg * DEG;
  return new THREE.Vector3(rMm * Math.sin(rad) * MM, zMm * MM, rMm * Math.cos(rad) * MM);
}

/** Build an annular ring sector [rIn, rOut], [th0Deg, th1Deg], [zBot, zTop] in metres. */
function makeRingSectorGeo(rIn, rOut, th0Deg, th1Deg, zBot, zTop, segs = 48) {
  const span = th1Deg - th0Deg;
  const full = Math.abs(span - 360) < 0.01;
  const n = Math.max(4, Math.round(segs * Math.abs(span) / 360));
  const pos = [];
  const idx = [];
  const pushV = (x, y, z) => { pos.push(x, y, z); return (pos.length / 3) - 1; };

  const rings = [];
  for (let i = 0; i <= n; i++) {
    const a = (th0Deg + span * (i / n)) * DEG;
    const sa = Math.sin(a), ca = Math.cos(a);
    rings.push({
      ib: pushV(rIn * sa, zBot, rIn * ca),
      ob: pushV(rOut * sa, zBot, rOut * ca),
      ot: pushV(rOut * sa, zTop, rOut * ca),
      it: pushV(rIn * sa, zTop, rIn * ca),
    });
  }
  for (let i = 0; i < n; i++) {
    const A = rings[i], B = rings[i + 1];
    // outer face
    idx.push(A.ob, B.ob, B.ot, A.ob, B.ot, A.ot);
    // inner face
    idx.push(A.ib, B.it, B.ib, A.ib, A.it, B.it);
    // top face
    idx.push(A.it, A.ot, B.ot, A.it, B.ot, B.it);
    // bottom face
    idx.push(A.ib, B.ob, A.ob, A.ib, B.ib, B.ob);
  }
  if (!full) {
    const S = rings[0], E = rings[n];
    idx.push(S.ib, S.ob, S.ot, S.ib, S.ot, S.it);
    idx.push(E.ib, E.ot, E.ob, E.ib, E.it, E.ot);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/** Build an extruded 2D drawing polygon [[xMm, yMm], ...] from zBotM to zTopM. */
function makePolySlabGeo(ptsMm, zBotM, zTopM) {
  const shape = new THREE.Shape();
  ptsMm.forEach(([x, y], i) => {
    if (i === 0) shape.moveTo(x * MM, y * MM);
    else shape.lineTo(x * MM, y * MM);
  });
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: zTopM - zBotM, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2); // (x, y_draw, depth) -> (x, depth, -y_draw)
  geo.translate(0, zBotM, 0);
  return geo;
}

/** Build a curved ribbon polygon from centerline ptsMm (N -> S), width wMm, shifted +offLivingMm toward living side (WNW). */
function ribbonPolyFromCL(clMm, wMm, offLivingMm = 0) {
  const left = [], right = [];
  const half = wMm / 2;
  for (let i = 0; i < clMm.length; i++) {
    const a = clMm[Math.max(0, i - 1)];
    const b = clMm[Math.min(clMm.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const L = Math.hypot(dx, dy) || 1;
    // N -> S tangent is roughly (-, -); living side (WNW) normal is (+dy, -dx)/L
    const nx = dy / L, ny = -dx / L;
    const cx = clMm[i][0] + nx * offLivingMm;
    const cy = clMm[i][1] + ny * offLivingMm;
    left.push([cx + nx * half, cy + ny * half]);
    right.push([cx - nx * half, cy - ny * half]);
  }
  return left.concat(right.reverse());
}

/** Create a straight cylinder bar between two Vector3 points. */
function makeBarMesh(p0, p1, radiusM, mat) {
  const dir = new THREE.Vector3().subVectors(p1, p0);
  const len = dir.length();
  if (len < 1e-5) return null;
  const geo = new THREE.CylinderGeometry(radiusM, radiusM, len, 7, 1, false);
  const m = new THREE.Mesh(geo, mat);
  m.position.copy(p0).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return m;
}

/** Create a continuous tube along an array of Vector3 points. */
function makeTubeMesh(pts, radiusM, mat, closed = false, radialSegs = 7) {
  const curve = new THREE.CatmullRomCurve3(pts, closed, 'centripetal', 0.05);
  const tubularSegs = Math.max(pts.length * 2, 16);
  const geo = new THREE.TubeGeometry(curve, tubularSegs, radiusM, radialSegs, closed);
  return new THREE.Mesh(geo, mat);
}

/** Build a closed rectangular loop mesh from 4 Vector3 corners (merged 4 tubes/cylinders). */
function makeLoopSegments(corners, radiusM) {
  const parts = [];
  for (let i = 0; i < corners.length; i++) {
    const a = corners[i], b = corners[(i + 1) % corners.length];
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    if (len < 1e-5) continue;
    const g = new THREE.CylinderGeometry(radiusM, radiusM, len + radiusM * 1.4, 6, 1, false);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    const mat4 = new THREE.Matrix4().compose(
      a.clone().addScaledVector(dir, 0.5),
      q,
      new THREE.Vector3(1, 1, 1)
    );
    g.applyMatrix4(mat4);
    parts.push(g);
  }
  return parts;
}

/** Merge an array of non-indexed or indexed BufferGeometries (positions + normals only). */
function mergeGeos(geos) {
  let totalV = 0, totalI = 0;
  const nonEmpty = geos.filter(Boolean);
  for (const g of nonEmpty) {
    totalV += g.attributes.position.count;
    totalI += g.index ? g.index.count : g.attributes.position.count;
  }
  const pos = new Float32Array(totalV * 3);
  const norm = new Float32Array(totalV * 3);
  const idx = new Uint32Array(totalI);
  let vOff = 0, iOff = 0;
  for (const g of nonEmpty) {
    if (!g.attributes.normal) g.computeVertexNormals();
    const p = g.attributes.position.array;
    const n = g.attributes.normal.array;
    pos.set(p, vOff * 3);
    norm.set(n, vOff * 3);
    if (g.index) {
      const gi = g.index.array;
      for (let k = 0; k < gi.length; k++) idx[iOff + k] = gi[k] + vOff;
      iOff += gi.length;
    } else {
      const c = g.attributes.position.count;
      for (let k = 0; k < c; k++) idx[iOff + k] = vOff + k;
      iOff += c;
    }
    vOff += g.attributes.position.count;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

/** Create a crisp floating pill label sprite + leader line to anchorPt. */
function makeCallout(text, dotColor, anchorPt, labelPt) {
  const grp = new THREE.Group();
  // Leader line
  const lineGeo = new THREE.BufferGeometry().setFromPoints([anchorPt, labelPt]);
  const lineMat = new THREE.LineBasicMaterial({ color: dotColor, transparent: true, opacity: 0.9, depthTest: false });
  const line = new THREE.Line(lineGeo, lineMat);
  line.renderOrder = 19;
  grp.add(line);

  // Anchor dot
  const dotGeo = new THREE.SphereGeometry(0.032, 8, 8);
  const dotMat = new THREE.MeshBasicMaterial({ color: dotColor, depthTest: false });
  const dot = new THREE.Mesh(dotGeo, dotMat);
  dot.position.copy(anchorPt);
  dot.renderOrder = 20;
  grp.add(dot);

  // Pill canvas texture
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  const font = '600 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.font = font;
  const tw = Math.ceil(ctx.measureText(text).width);
  const padX = 16, dotR = 7, gap = 10;
  const w = padX * 2 + dotR * 2 + gap + tw;
  const h = 42;
  c.width = w; c.height = h;
  ctx.font = font;
  ctx.fillStyle = 'rgba(18, 20, 24, 0.88)';
  ctx.strokeStyle = dotColor;
  ctx.lineWidth = 2.5;
  const r = 10;
  ctx.beginPath();
  ctx.moveTo(r, 1.5); ctx.lineTo(w - r, 1.5); ctx.quadraticCurveTo(w - 1.5, 1.5, w - 1.5, r);
  ctx.lineTo(w - 1.5, h - r); ctx.quadraticCurveTo(w - 1.5, h - 1.5, w - r, h - 1.5);
  ctx.lineTo(r, h - 1.5); ctx.quadraticCurveTo(1.5, h - 1.5, 1.5, h - r);
  ctx.lineTo(1.5, r); ctx.quadraticCurveTo(1.5, 1.5, r, 1.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = dotColor;
  ctx.beginPath();
  ctx.arc(padX + dotR, h / 2, dotR, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f5f6f8';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, padX + dotR * 2 + gap, h / 2 + 1);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  const smat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sp = new THREE.Sprite(smat);
  sp.position.copy(labelPt);
  const scaleH = 0.25;
  sp.scale.set(scaleH * (w / h), scaleH, 1);
  sp.renderOrder = 21;
  grp.add(sp);
  return grp;
}

/** Build a straight cylinder BufferGeometry between p0 and p1 for batch merging. */
function makeBarGeo(p0, p1, radiusM) {
  const dir = new THREE.Vector3().subVectors(p1, p0);
  const len = dir.length();
  if (len < 1e-5) return null;
  const g = new THREE.CylinderGeometry(radiusM, radiusM, len, 6, 1, false);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  const mat4 = new THREE.Matrix4().compose(
    p0.clone().addScaledVector(dir, 0.5),
    q,
    new THREE.Vector3(1, 1, 1)
  );
  g.applyMatrix4(mat4);
  return g;
}

export async function buildV9Foundation(houseGroup, dataUrl) {
  const resp = await fetch(dataUrl);
  if (!resp.ok) throw new Error('Failed to load ' + dataUrl);
  const D = await resp.json();

  // Hide old v8/o1 shedSlab so v9 F8 (11.50 m²) replaces it cleanly
  houseGroup.traverse((m) => {
    if (m.isMesh && m.userData && m.userData.shedSlab) {
      m.visible = false;
      m.userData._replacedByV9Found = true;
    }
  });

  const root = new THREE.Group();
  root.name = 'v9foundationDetailed';

  // Concrete materials: solid (normal/structure), xray (hollow see-through), wireframe edges
  const matSolid = new THREE.MeshStandardMaterial({ color: 0xb5b0a6, roughness: 0.92, metalness: 0.02 });
  const matXray = new THREE.MeshPhysicalMaterial({
    color: 0xcfd6de,
    roughness: 0.35,
    metalness: 0.0,
    transparent: true,
    opacity: 0.20,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEdgeSolid = new THREE.LineBasicMaterial({ color: 0x6c6860, transparent: true, opacity: 0.35 });
  const matEdgeXray = new THREE.LineBasicMaterial({ color: 0x2d3748, transparent: true, opacity: 0.72 });
  const matBlinding = new THREE.MeshStandardMaterial({ color: 0x8f8a82, roughness: 0.98, transparent: true, opacity: 0.45, depthWrite: false });
  const matGravel = new THREE.MeshStandardMaterial({ color: 0x9c8c74, roughness: 1.0, transparent: true, opacity: 0.35, depthWrite: false });

  const concreteGroup = new THREE.Group(); concreteGroup.name = 'v9Concrete';
  const blindingGroup = new THREE.Group(); blindingGroup.name = 'v9Blinding';
  const rebarGroup = new THREE.Group(); rebarGroup.name = 'v9Rebar';
  const provRebarGroup = new THREE.Group(); provRebarGroup.name = 'v9RebarProv';
  const labelsGroup = new THREE.Group(); labelsGroup.name = 'v9FoundLabels';

  root.add(concreteGroup, blindingGroup, rebarGroup, provRebarGroup, labelsGroup);

  const concreteMeshes = [];
  const concreteEdges = [];
  const aboveGradeMeshes = []; // meshes whose top > 0 that overlap old app.js plinth in Normal view
  const rebarByKey = {};
  const concreteByKey = {};
  const pickTargets = [];

  function addConcrete(key, meta, geo, opts = {}) {
    const m = new THREE.Mesh(geo, matSolid);
    m.receiveShadow = true;
    m.castShadow = false;
    m.userData.viewLayer = 'v9found';
    m.userData.v9 = true;
    m.userData.foundPick = { kind: 'concrete', key, meta };
    if (opts.aboveGradePlinth) m.userData._aboveGradePlinth = true;
    concreteGroup.add(m);
    concreteMeshes.push(m);
    pickTargets.push(m);
    if (opts.aboveGradePlinth) aboveGradeMeshes.push(m);
    if (!concreteByKey[key]) concreteByKey[key] = [];
    concreteByKey[key].push(m);

    const eGeo = new THREE.EdgesGeometry(geo, 22);
    const eLine = new THREE.LineSegments(eGeo, matEdgeSolid);
    eLine.userData.viewLayer = 'v9found';
    eLine.userData.v9 = true;
    if (opts.aboveGradePlinth) eLine.userData._aboveGradePlinth = true;
    concreteGroup.add(eLine);
    concreteEdges.push(eLine);
    return m;
  }

  function addBlinding(geo, isGravel = false) {
    const m = new THREE.Mesh(geo, isGravel ? matGravel : matBlinding);
    m.userData.viewLayer = 'v9found';
    m.userData.v9 = true;
    blindingGroup.add(m);
    return m;
  }

  // =========================================================================
  // 1. CONCRETE ELEMENTS F1–F8 (18.748 m³ net) + BLINDING / GRAVEL
  // =========================================================================
  const C = D.concrete;

  // F1: House ring 30 × 110 (-700..+400), notched to 0 at back door & garden door
  {
    const f1 = C.F1_ring;
    const rIn = (f1.r_cl_mm - f1.w_mm / 2) * MM;
    const rOut = (f1.r_cl_mm + f1.w_mm / 2) * MM;
    // Below-grade continuous ring trench (-0.700..0.000)
    addConcrete('F1_ring', f1, makeRingSectorGeo(rIn, rOut, 0, 360, -0.700, 0.000, 72));
    // Above-grade ring plinth (0.000..+0.400) split around the 2 door notches
    const cuts = f1.doors.slice().sort((a, b) => a.th0_deg - b.th0_deg);
    const arcs = [];
    let cur = 0;
    for (const d of cuts) {
      if (d.th0_deg > cur + 0.1) arcs.push([cur, d.th0_deg]);
      cur = d.th1_deg;
    }
    if (cur < 359.9) arcs.push([cur, 360]);
    for (const [a0, a1] of arcs) {
      addConcrete('F1_ring', f1, makeRingSectorGeo(rIn, rOut, a0, a1, 0.000, 0.400, 72), { aboveGradePlinth: true });
    }
    // 50 mm lean blinding (-0.750..-0.700)
    addBlinding(makeRingSectorGeo(rIn, rOut, 0, 360, -0.750, -0.700, 72));
  }

  // F2: 4 Ring-post widenings 80 × 80 × 40 (-700..-300) + 50 mm blinding
  {
    const f2 = C.F2_widenings;
    const xy = f2.xy_mm * MM;
    for (const p of f2.positions_mm) {
      const g = new THREE.BoxGeometry(xy, 0.400, xy);
      g.translate(p.x * MM, -0.500, -p.y * MM);
      addConcrete('F2_widenings', f2, g);
      const gb = new THREE.BoxGeometry(xy, 0.050, xy);
      gb.translate(p.x * MM, -0.725, -p.y * MM);
      addBlinding(gb);
    }
  }

  // F3: 4 Corner pads (60×60×60, -550..+50) + Centre pad (80×80×60, -600..0) + 150 mm gravel
  {
    const f3 = C.F3_pads;
    const cxy = f3.corner.xy_mm * MM;
    for (const p of f3.corner.positions_mm) {
      const g = new THREE.BoxGeometry(cxy, 0.600, cxy);
      g.translate(p.x * MM, -0.250, -p.y * MM); // -0.550..+0.050
      addConcrete('F3_pads', f3, g);
      const gg = new THREE.BoxGeometry(cxy + 0.06, 0.150, cxy + 0.06);
      gg.translate(p.x * MM, -0.625, -p.y * MM); // -0.700..-0.550
      addBlinding(gg, true);
    }
    const mxy = f3.centre.xy_mm * MM;
    for (const p of f3.centre.positions_mm) {
      const g = new THREE.BoxGeometry(mxy, 0.600, mxy);
      g.translate(p.x * MM, -0.300, -p.y * MM); // -0.600..0.000
      addConcrete('F3_pads', f3, g);
      const gg = new THREE.BoxGeometry(mxy + 0.06, 0.150, mxy + 0.06);
      gg.translate(p.x * MM, -0.675, -p.y * MM); // -0.750..-0.600
      addBlinding(gg, true);
    }
  }

  // F4: Inner cob wall footing (550×400 strip -400..0 + 350×200 plinth 0..+200)
  {
    const f4 = C.F4_inner_wall;
    const stripPoly = ribbonPolyFromCL(f4.strip_cl_mm, f4.strip_w_mm, f4.strip_offset_living_mm);
    addConcrete('F4_inner_wall', f4, makePolySlabGeo(stripPoly, -0.400, 0.000));
    const plinthPoly = ribbonPolyFromCL(f4.plinth_cl_mm, f4.plinth_w_mm, f4.plinth_offset_living_mm);
    addConcrete('F4_inner_wall', f4, makePolySlabGeo(plinthPoly, 0.000, 0.200), { aboveGradePlinth: true });
  }

  // F5: Kitchen rim at N post (projects 150 mm inward from R 4850 to R 4700 chord, 0..+400)
  {
    const f5 = C.F5_kitchen_rim;
    const pts = [];
    const nArc = 16;
    for (let i = 0; i <= nArc; i++) {
      const th = (f5.th0_deg + (f5.th1_deg - f5.th0_deg) * (i / nArc)) * DEG;
      pts.push([f5.r_out_mm * Math.sin(th), -f5.r_out_mm * Math.cos(th)]);
    }
    for (let i = nArc; i >= 0; i--) {
      const th = (f5.th0_deg + (f5.th1_deg - f5.th0_deg) * (i / nArc)) * DEG;
      pts.push([f5.front_r_mm * Math.sin(th), -f5.front_r_mm * Math.cos(th)]);
    }
    addConcrete('F5_kitchen_rim', f5, makePolySlabGeo(pts, 0.000, 0.400), { aboveGradePlinth: true });
  }

  // F6: East veranda 3 pads (80×80×70, -700..0) + 3 pedestals (40×40×40, 0..+400) + 50 mm blinding
  {
    const f6 = C.F6_east_pads;
    for (const p of f6.positions_mm) {
      const gp = new THREE.BoxGeometry(0.800, 0.700, 0.800);
      gp.translate(p.x * MM, -0.350, -p.y * MM);
      addConcrete('F6_east_pads', f6, gp);
      const gped = new THREE.BoxGeometry(0.400, 0.400, 0.400);
      gped.translate(p.x * MM, 0.200, -p.y * MM);
      addConcrete('F6_east_pads', f6, gped);
      const gb = new THREE.BoxGeometry(0.800, 0.050, 0.800);
      gb.translate(p.x * MM, -0.725, -p.y * MM);
      addBlinding(gb);
    }
  }

  // F7: Shed trench-fill 30 × 110 (-700..+400) with 880 mm door notch on E leg (y -1180..-300)
  {
    const f7 = C.F7_shed_trench;
    const dn = f7.door_notch_e_mm;
    for (const [k, rect] of Object.entries(f7.legs_mm)) {
      const [x0, x1, y0, y1] = rect.map((v) => v * MM);
      const w = x1 - x0, d = y1 - y0;
      const cx = (x0 + x1) / 2, cz = -(y0 + y1) / 2;
      // Blinding 50 mm
      const gb = new THREE.BoxGeometry(w, 0.050, d);
      gb.translate(cx, -0.725, cz);
      addBlinding(gb);
      if (k !== 'E') {
        const g = new THREE.BoxGeometry(w, 1.100, d);
        g.translate(cx, -0.150, cz); // -0.700..+0.400
        addConcrete('F7_shed_trench', f7, g);
      } else {
        // E leg: continuous trench -0.700..0.000
        const gt = new THREE.BoxGeometry(w, 0.700, d);
        gt.translate(cx, -0.350, cz);
        addConcrete('F7_shed_trench', f7, gt);
        // E leg plinth 0.000..+0.400 south of door notch (y0 .. door_y0)
        const dy0 = dn.y0 * MM, dy1 = dn.y1 * MM;
        if (dy0 > y0 + 0.01) {
          const gpS = new THREE.BoxGeometry(w, 0.400, dy0 - y0);
          gpS.translate(cx, 0.200, -(y0 + dy0) / 2);
          addConcrete('F7_shed_trench', f7, gpS);
        }
        // E leg plinth 0.000..+0.400 north of door notch (door_y1 .. y1)
        if (y1 > dy1 + 0.01) {
          const gpN = new THREE.BoxGeometry(w, 0.400, y1 - dy1);
          gpN.translate(cx, 0.200, -(dy1 + y1) / 2);
          addConcrete('F7_shed_trench', f7, gpN);
        }
      }
    }
  }

  // F8: Shed slab 100 mm (-100..0) on 120 mm gravel (-220..-100), 11.50 m²
  {
    const f8 = C.F8_shed_slab;
    addConcrete('F8_shed_slab', f8, makePolySlabGeo(f8.poly_mm, -0.100, 0.000));
    addBlinding(makePolySlabGeo(f8.poly_mm, -0.220, -0.100), true);
  }

  // =========================================================================
  // 2. REBAR GROUPS R1–R9 (592.4 kg) + PROVISIONAL S1–S3, E1–E2
  // =========================================================================
  const RB = D.rebar;
  const rebarMats = {};
  function getRebarMat(key) {
    if (!rebarMats[key]) {
      rebarMats[key] = new THREE.MeshStandardMaterial({
        color: new THREE.Color(RB[key].color),
        roughness: 0.32,
        metalness: 0.62,
        emissive: new THREE.Color(0x000000)
      });
    }
    return rebarMats[key];
  }

  function registerRebarMesh(key, mesh, targetGroup = rebarGroup) {
    mesh.userData.viewLayer = 'v9rebar';
    mesh.userData.v9 = true;
    mesh.userData.foundPick = { kind: 'rebar', key, meta: RB[key] };
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    targetGroup.add(mesh);
    if (!rebarByKey[key]) rebarByKey[key] = [];
    rebarByKey[key].push(mesh);
    pickTargets.push(mesh);
    return mesh;
  }

  // Helper: build ring longitudinal bar with step-downs at door notches
  function buildRingLongBar(rMm, zNormMm, zNotchMm, doors, radiusM, mat, key) {
    const pts = [];
    const N = 180;
    const rampDeg = 2.0;
    for (let i = 0; i < N; i++) {
      const th = (360 * i) / N;
      let z = zNormMm;
      if (zNotchMm !== null) {
        for (const dr of doors) {
          if (th >= dr.th0_deg && th <= dr.th1_deg) {
            z = zNotchMm;
            break;
          } else if (th > dr.th0_deg - rampDeg && th < dr.th0_deg) {
            const t = (th - (dr.th0_deg - rampDeg)) / rampDeg;
            z = zNormMm + (zNotchMm - zNormMm) * t;
            break;
          } else if (th > dr.th1_deg && th < dr.th1_deg + rampDeg) {
            const t = 1 - (th - dr.th1_deg) / rampDeg;
            z = zNormMm + (zNotchMm - zNormMm) * t;
            break;
          }
        }
      }
      pts.push(polarPt(th, rMm, z));
    }
    registerRebarMesh(key, makeTubeMesh(pts, radiusM, mat, true, 7));
  }

  // R1: 2 Ø16 top + 2 Ø16 bottom + staggered 600 mm laps
  {
    const r1 = RB.R1;
    const rad = (r1.dia_mm / 2) * MM * BAR_VIS_SCALE;
    const mat = getRebarMat('R1');
    const doors = C.F1_ring.doors;
    buildRingLongBar(r1.r_in_mm, r1.z_bot_mm, null, doors, rad, mat, 'R1');
    buildRingLongBar(r1.r_out_mm, r1.z_bot_mm, null, doors, rad, mat, 'R1');
    buildRingLongBar(r1.r_in_mm, r1.z_top_mm, r1.z_notch_top_mm, doors, rad, mat, 'R1');
    buildRingLongBar(r1.r_out_mm, r1.z_top_mm, r1.z_notch_top_mm, doors, rad, mat, 'R1');

    // Visible staggered 600 mm laps (3 per line)
    const lapDeg = (r1.lap_mm / 5000) * (180 / Math.PI); // ~6.88°
    const lines = [
      [r1.r_in_mm + 20, r1.z_bot_mm],
      [r1.r_out_mm - 20, r1.z_bot_mm],
      [r1.r_in_mm + 20, r1.z_top_mm],
      [r1.r_out_mm - 20, r1.z_top_mm],
    ];
    lines.forEach(([rLap, zLap], li) => {
      for (const ang of r1.lap_angles_deg[li]) {
        // skip if inside door notch on top bars
        if (zLap > 0 && doors.some((d) => ang > d.th0_deg - 4 && ang < d.th1_deg + 4)) continue;
        const lpts = [];
        for (let k = 0; k <= 8; k++) {
          lpts.push(polarPt(ang - lapDeg / 2 + lapDeg * (k / 8), rLap, zLap));
        }
        registerRebarMesh('R1', makeTubeMesh(lpts, rad * 1.05, mat, false, 6));
      }
    });
  }

  // R2: 4 Ø10 mid-height side bars (2 pairs)
  {
    const r2 = RB.R2;
    const rad = (r2.dia_mm / 2) * MM * BAR_VIS_SCALE;
    const mat = getRebarMat('R2');
    const doors = C.F1_ring.doors;
    buildRingLongBar(r2.r_in_mm, r2.z_low_mm, null, doors, rad, mat, 'R2');
    buildRingLongBar(r2.r_out_mm, r2.z_low_mm, null, doors, rad, mat, 'R2');
    buildRingLongBar(r2.r_in_mm, r2.z_high_mm, r2.z_high_notch_mm, doors, rad, mat, 'R2');
    buildRingLongBar(r2.r_out_mm, r2.z_high_mm, r2.z_high_notch_mm, doors, rad, mat, 'R2');
  }

  // R3: 143 Ø8 closed stirrups (merged into 1 single draw call!)
  {
    const r3 = RB.R3;
    const rad = (r3.dia_mm / 2) * MM * BAR_VIS_SCALE;
    const mat = getRebarMat('R3');
    const geos = [];
    for (const s of r3.stirrups) {
      const zTop = s.notch ? r3.z_top_notch_mm : r3.z_top_mm;
      const c = [
        polarPt(s.th_deg, r3.r_in_mm, r3.z_bot_mm),
        polarPt(s.th_deg, r3.r_out_mm, r3.z_bot_mm),
        polarPt(s.th_deg, r3.r_out_mm, zTop),
        polarPt(s.th_deg, r3.r_in_mm, zTop),
      ];
      geos.push(...makeLoopSegments(c, rad));
    }
    registerRebarMesh('R3', new THREE.Mesh(mergeGeos(geos), mat));
  }

  // Helper: build an N+N bottom or top rebar mat centred at (cxMm, cyMm, zMm)
  function addMatGeos(geos, cxMm, cyMm, zMm, nPerDir, lenMm, diaMm) {
    const rad = (diaMm / 2) * MM * BAR_VIS_SCALE;
    const half = lenMm / 2;
    const step = nPerDir > 1 ? (lenMm - 60) / (nPerDir - 1) : 0;
    const start = -(lenMm - 60) / 2;
    // X-running bars
    for (let i = 0; i < nPerDir; i++) {
      const oy = start + i * step;
      geos.push(makeBarGeo(wPt(cxMm - half, cyMm + oy, zMm), wPt(cxMm + half, cyMm + oy, zMm), rad));
    }
    // Y-running bars (resting directly on top of X bars)
    const z2 = zMm + diaMm;
    for (let i = 0; i < nPerDir; i++) {
      const ox = start + i * step;
      geos.push(makeBarGeo(wPt(cxMm + ox, cyMm - half, z2), wPt(cxMm + ox, cyMm + half, z2), rad));
    }
  }

  // R4: 4 Ring-post widening bottom mats (5+5 Ø12 × 700 mm)
  {
    const r4 = RB.R4;
    const geos = [];
    for (const p of C.F2_widenings.positions_mm) {
      addMatGeos(geos, p.x, p.y, r4.z_bot_mm, r4.n_per_dir, r4.len_mm, r4.dia_mm);
    }
    registerRebarMesh('R4', new THREE.Mesh(mergeGeos(geos), getRebarMat('R4')));
  }

  // R5: 3 East veranda pad bottom mats (5+5 Ø12 × 700 mm)
  {
    const r5 = RB.R5;
    const geos = [];
    for (const p of C.F6_east_pads.positions_mm) {
      addMatGeos(geos, p.x, p.y, r5.z_bot_mm, r5.n_per_dir, r5.len_mm, r5.dia_mm);
    }
    registerRebarMesh('R5', new THREE.Mesh(mergeGeos(geos), getRebarMat('R5')));
  }

  // R6 & R7: Inner cob wall footing longitudinal bars (4 Ø12 strip + 2 Ø12 plinth) & links (Ø8 @ 250 c/c)
  {
    const r6 = RB.R6, r7 = RB.R7;
    const f4 = C.F4_inner_wall;
    const rad12 = (r6.dia_mm / 2) * MM * BAR_VIS_SCALE;
    const rad8 = (r7.dia_mm / 2) * MM * BAR_VIS_SCALE;
    const mat6 = getRebarMat('R6');
    const mat7 = getRebarMat('R7');

    function clOffsetPts(clMm, offNormalMm, zMm, addHooks = false) {
      const pts = [];
      for (let i = 0; i < clMm.length; i++) {
        const a = clMm[Math.max(0, i - 1)];
        const b = clMm[Math.min(clMm.length - 1, i + 1)];
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const L = Math.hypot(dx, dy) || 1;
        const nx = dy / L, ny = -dx / L;
        pts.push(wPt(clMm[i][0] + nx * offNormalMm, clMm[i][1] + ny * offNormalMm, zMm));
      }
      if (addHooks) {
        // 150 mm vertical hooks into the cage at both ends
        const hookDz = zMm < -200 ? 0.150 : -0.150;
        pts.unshift(pts[0].clone().add(new THREE.Vector3(0, hookDz, 0)));
        pts.push(pts[pts.length - 1].clone().add(new THREE.Vector3(0, hookDz, 0)));
      }
      return pts;
    }

    // 4 Ø12 in strip (550×400, living offset +75 mm, cage width 450 → ±225 mm around offset)
    const sHalf = r6.strip_cage_w_mm / 2;
    for (const side of [-sHalf, sHalf]) {
      for (const z of [r6.strip_z_bot_mm, r6.strip_z_top_mm]) {
        const pts = clOffsetPts(f4.strip_cl_mm, f4.strip_offset_living_mm + side, z, true);
        registerRebarMesh('R6', makeTubeMesh(pts, rad12, mat6, false, 6));
      }
    }
    // 2 Ø12 in plinth (350×200, living offset +75 mm, cage width 250 → ±125 mm)
    const pHalf = r6.plinth_cage_w_mm / 2;
    for (const side of [-pHalf, pHalf]) {
      const pts = clOffsetPts(f4.plinth_cl_mm, f4.plinth_offset_living_mm + side, r6.plinth_z_top_mm, false);
      registerRebarMesh('R6', makeTubeMesh(pts, rad12, mat6, false, 6));
    }

    // R7: 27 strip stirrups + 26 plinth links
    const linkGeos = [];
    function sampleCL(clMm, n) {
      const cum = [0];
      for (let i = 1; i < clMm.length; i++) {
        cum.push(cum[i - 1] + Math.hypot(clMm[i][0] - clMm[i - 1][0], clMm[i][1] - clMm[i - 1][1]));
      }
      const tot = cum[cum.length - 1];
      const out = [];
      for (let k = 0; k < n; k++) {
        const target = tot * ((k + 0.5) / n);
        let idx = 1;
        while (idx < cum.length - 1 && cum[idx] < target) idx++;
        const segLen = cum[idx] - cum[idx - 1] || 1;
        const t = (target - cum[idx - 1]) / segLen;
        const x = clMm[idx - 1][0] + (clMm[idx][0] - clMm[idx - 1][0]) * t;
        const y = clMm[idx - 1][1] + (clMm[idx][1] - clMm[idx - 1][1]) * t;
        const dx = clMm[idx][0] - clMm[idx - 1][0], dy = clMm[idx][1] - clMm[idx - 1][1];
        const L = Math.hypot(dx, dy) || 1;
        out.push({ x, y, nx: dy / L, ny: -dx / L });
      }
      return out;
    }
    for (const st of sampleCL(f4.strip_cl_mm, r7.n_strip)) {
      const oA = f4.strip_offset_living_mm - sHalf, oB = f4.strip_offset_living_mm + sHalf;
      const c = [
        wPt(st.x + st.nx * oA, st.y + st.ny * oA, -350),
        wPt(st.x + st.nx * oB, st.y + st.ny * oB, -350),
        wPt(st.x + st.nx * oB, st.y + st.ny * oB, -50),
        wPt(st.x + st.nx * oA, st.y + st.ny * oA, -50),
      ];
      linkGeos.push(...makeLoopSegments(c, rad8));
    }
    for (const st of sampleCL(f4.plinth_cl_mm, r7.n_plinth)) {
      const oA = f4.plinth_offset_living_mm - pHalf, oB = f4.plinth_offset_living_mm + pHalf;
      const c = [
        wPt(st.x + st.nx * oA, st.y + st.ny * oA, -50),
        wPt(st.x + st.nx * oB, st.y + st.ny * oB, -50),
        wPt(st.x + st.nx * oB, st.y + st.ny * oB, 150),
        wPt(st.x + st.nx * oA, st.y + st.ny * oA, 150),
      ];
      linkGeos.push(...makeLoopSegments(c, rad8));
    }
    registerRebarMesh('R7', new THREE.Mesh(mergeGeos(linkGeos), mat7));
  }

  // R8: 4 Corner pads (4+4 top & 4+4 bot × 500 mm) + Centre pad (5+5 top & 5+5 bot × 700 mm) = 84 Ø12 bars
  {
    const r8 = RB.R8;
    const geos = [];
    for (const p of C.F3_pads.corner.positions_mm) {
      addMatGeos(geos, p.x, p.y, -494, r8.corner_n_per_dir, r8.corner_len_mm, r8.dia_mm); // bottom mat
      addMatGeos(geos, p.x, p.y, -18, r8.corner_n_per_dir, r8.corner_len_mm, r8.dia_mm);  // top mat
    }
    for (const p of C.F3_pads.centre.positions_mm) {
      addMatGeos(geos, p.x, p.y, -544, r8.centre_n_per_dir, r8.centre_len_mm, r8.dia_mm); // bottom mat
      addMatGeos(geos, p.x, p.y, -68, r8.centre_n_per_dir, r8.centre_len_mm, r8.dia_mm);  // top mat
    }
    registerRebarMesh('R8', new THREE.Mesh(mergeGeos(geos), getRebarMat('R8')));
  }

  // R9: 12 Shed slab radial dowels Ø12 × 600 mm along R 5,200 curve
  {
    const r9 = RB.R9;
    const rad = (r9.dia_mm / 2) * MM * BAR_VIS_SCALE;
    const geos = [];
    for (const dw of r9.dowels) {
      const ca = Math.cos(dw.ang_rad), sa = Math.sin(dw.ang_rad);
      const p0 = wPt(dw.r0_mm * ca, dw.r0_mm * sa, dw.z_mm);
      const p1 = wPt(dw.r1_mm * ca, dw.r1_mm * sa, dw.z_mm);
      geos.push(makeBarGeo(p0, p1, rad));
    }
    registerRebarMesh('R9', new THREE.Mesh(mergeGeos(geos), getRebarMat('R9')));
  }

  // PROVISIONAL S1–S3: Shed trench-fill cage (to confirm — engineer)
  {
    const f7 = C.F7_shed_trench;
    const dn = f7.door_notch_e_mm;
    const matS = getRebarMat('S1_prov');
    const r16 = 8 * MM * BAR_VIS_SCALE, r10 = 5 * MM * BAR_VIS_SCALE, r8 = 4 * MM * BAR_VIS_SCALE;
    const geos = [];
    for (const [k, rect] of Object.entries(f7.legs_mm)) {
      const [x0, x1, y0, y1] = rect;
      if (k === 'S' || k === 'N') {
        const ym = (y0 + y1) / 2;
        for (const oy of [-88, 88]) {
          for (const z of [-609, 334]) geos.push(makeBarGeo(wPt(x0 + 50, ym + oy, z), wPt(x1 - 50, ym + oy, z), r16));
          for (const z of [-286, 40]) geos.push(makeBarGeo(wPt(x0 + 50, ym + oy, z), wPt(x1 - 50, ym + oy, z), r10));
        }
        const nSt = Math.max(4, Math.round((x1 - x0 - 150) / 250));
        for (let i = 0; i <= nSt; i++) {
          const x = x0 + 75 + (x1 - x0 - 150) * (i / nSt);
          geos.push(...makeLoopSegments([wPt(x, ym - 100, -625), wPt(x, ym + 100, -625), wPt(x, ym + 100, 350), wPt(x, ym - 100, 350)], r8));
        }
      } else {
        const xm = (x0 + x1) / 2;
        for (const ox of [-88, 88]) {
          // bottom 2 Ø16 continuous
          geos.push(makeBarGeo(wPt(xm + ox, y0 + 50, -609), wPt(xm + ox, y1 - 50, -609), r16));
          // top 2 Ø16 stepping down at E door notch
          geos.push(makeBarGeo(wPt(xm + ox, y0 + 50, 334), wPt(xm + ox, dn.y0 - 40, 334), r16));
          geos.push(makeBarGeo(wPt(xm + ox, dn.y0 - 40, 334), wPt(xm + ox, dn.y0 + 20, -66), r16));
          geos.push(makeBarGeo(wPt(xm + ox, dn.y0 + 20, -66), wPt(xm + ox, dn.y1 - 20, -66), r16));
          geos.push(makeBarGeo(wPt(xm + ox, dn.y1 - 20, -66), wPt(xm + ox, dn.y1 + 40, 334), r16));
          geos.push(makeBarGeo(wPt(xm + ox, dn.y1 + 40, 334), wPt(xm + ox, y1 - 50, 334), r16));
          // lower Ø10 continuous
          geos.push(makeBarGeo(wPt(xm + ox, y0 + 50, -286), wPt(xm + ox, y1 - 50, -286), r10));
        }
        const nSt = Math.max(6, Math.round((y1 - y0 - 150) / 250));
        for (let i = 0; i <= nSt; i++) {
          const y = y0 + 75 + (y1 - y0 - 150) * (i / nSt);
          const inNotch = y > dn.y0 + 20 && y < dn.y1 - 20;
          const zT = inNotch ? -50 : 350;
          geos.push(...makeLoopSegments([wPt(xm - 100, y, -625), wPt(xm + 100, y, -625), wPt(xm + 100, y, zT), wPt(xm - 100, y, zT)], r8));
        }
      }
    }
    registerRebarMesh('S1_prov', new THREE.Mesh(mergeGeos(geos), matS), provRebarGroup);
  }

  // PROVISIONAL E1–E2: East pedestal vertical starters + ties (to confirm — Connections)
  {
    const matE = getRebarMat('E1_prov');
    const r12 = 6 * MM * BAR_VIS_SCALE, r8 = 4 * MM * BAR_VIS_SCALE;
    const geos = [];
    for (const p of C.F6_east_pads.positions_mm) {
      for (const ox of [-115, 115]) {
        for (const oy of [-115, 115]) {
          geos.push(makeBarGeo(wPt(p.x + ox, p.y + oy, -450), wPt(p.x + ox, p.y + oy, 350), r12));
        }
      }
      for (const z of [100, 280]) {
        geos.push(...makeLoopSegments([
          wPt(p.x - 130, p.y - 130, z), wPt(p.x + 130, p.y - 130, z),
          wPt(p.x + 130, p.y + 130, z), wPt(p.x - 130, p.y + 130, z),
        ], r8));
      }
    }
    registerRebarMesh('E1_prov', new THREE.Mesh(mergeGeos(geos), matE), provRebarGroup);
  }

  // =========================================================================
  // 3. 3D FLOATING CALLOUT LABELS (rebar groups + key depths)
  // =========================================================================
  const callouts = [
    ['R1 · 2+2 Ø16 ring (top/bot, laps ≥60, door step)', RB.R1.color, polarPt(255, 5088, -66), polarPt(255, 6500, 750)],
    ['R2 · 4 Ø10 mid-height (~33 cm)', RB.R2.color, polarPt(315, 5091, -286), polarPt(315, 6500, -150)],
    ['R3 · Ø8 stirrups @250 (@150 at posts, 143 pcs)', RB.R3.color, polarPt(180, 5100, 100), polarPt(180, 6400, 800)],
    ['R4 · 5+5 Ø12×700 (4 post widenings 80×80×40)', RB.R4.color, wPt(0, -5000, -625), wPt(-800, -6500, -900)],
    ['R5 · 5+5 Ø12×700 (3 east pads 80×80×70)', RB.R5.color, wPt(7250, -5000, -625), wPt(8700, -5800, -800)],
    ['R6+R7 · 4+2 Ø12 & Ø8@250 (inner wall 55×40+35×20)', RB.R6.color, wPt(-640, -1800, -200), wPt(-2500, -2100, 850)],
    ['R8 · Ø12 top+bot mats (4 corner + centre, 84 bars)', RB.R8.color, wPt(-5000, -5000, -494), wPt(-6400, -6000, -700)],
    ['R9 · 12×Ø12×600 dowels @383 (shed slab 100)', RB.R9.color, wPt(5200, 600, -50), wPt(6700, 2200, 750)],
    ['F1 · Ring 30×110 (-700..+400, C25/30)', '#94a3b8', polarPt(35, 5150, -700), polarPt(35, 6500, -1050)],
    ['F7 · Shed trench 30×110 (-700..+400, 880 notch)', '#94a3b8', wPt(7355, -740, -350), wPt(9000, -740, 650)],
  ];
  for (const [text, color, aPt, lPt] of callouts) {
    labelsGroup.add(makeCallout(text, color, aPt, lPt));
  }

  houseGroup.add(root);

  // =========================================================================
  // 4. STATE & API (solid / xray / wire, rebar, provisional, labels, highlight, pick)
  // =========================================================================
  const state = {
    mode: 'solid',       // 'solid' | 'xray' | 'wire'
    showRebar: false,
    showProv: false,
    showLabels: false,
    showBlinding: false,
    aboveGradeVisible: false, // hidden in Normal view (app.js plinth covers it), shown in Structure/Foundation
    highlightKey: null,
  };

  function applyState() {
    const isWire = state.mode === 'wire';
    const isXray = state.mode === 'xray';
    for (const m of concreteMeshes) {
      const showThis = !m.userData._aboveGradePlinth || state.aboveGradeVisible;
      m.visible = showThis && !isWire;
      m.material = isXray ? matXray : matSolid;
      m.renderOrder = isXray ? 5 : 0;
    }
    for (const e of concreteEdges) {
      const showThis = !e.userData._aboveGradePlinth || state.aboveGradeVisible;
      e.visible = showThis;
      e.material = (isXray || isWire) ? matEdgeXray : matEdgeSolid;
      e.renderOrder = (isXray || isWire) ? 6 : 0;
    }
    blindingGroup.visible = state.showBlinding;
    rebarGroup.visible = state.showRebar;
    provRebarGroup.visible = state.showRebar && state.showProv;
    labelsGroup.visible = state.showRebar && state.showLabels;

    // Apply rebar highlight
    for (const [k, mat] of Object.entries(rebarMats)) {
      if (!state.highlightKey) {
        mat.emissive.setHex(0x000000);
        mat.opacity = 1.0;
        mat.transparent = false;
      } else if (k === state.highlightKey) {
        mat.emissive.set(RB[k].color).multiplyScalar(0.55);
        mat.opacity = 1.0;
        mat.transparent = false;
      } else {
        mat.emissive.setHex(0x000000);
        mat.opacity = 0.22;
        mat.transparent = true;
      }
    }
  }

  applyState();

  function pick(raycaster) {
    const active = pickTargets.filter((m) => {
      let cur = m;
      while (cur) { if (!cur.visible) return false; cur = cur.parent; }
      return true;
    });
    const hits = raycaster.intersectObjects(active, false);
    if (!hits.length) return null;
    // Prefer rebar hit over translucent concrete if both hit close together
    const rebarHit = hits.find((h) => h.object.userData.foundPick && h.object.userData.foundPick.kind === 'rebar');
    const chosen = (state.mode !== 'solid' && rebarHit) ? rebarHit : hits[0];
    return { ...chosen.object.userData.foundPick, point: chosen.point, distance: chosen.distance };
  }

  function formatInfoHtml(hit) {
    const m = hit.meta;
    if (hit.kind === 'rebar') {
      const provBadge = m.provisional ? ' <span style="background:#ffb703;color:#111;padding:1px 5px;border-radius:4px;font-size:11px;font-weight:700">PROVISIONAL</span>' : '';
      return '<div style="border-left:4px solid ' + m.color + ';padding-left:8px">'
        + '<div style="font-weight:700;font-size:14px">' + m.mark + ' · ' + m.name + provBadge + '</div>'
        + '<div style="margin-top:4px;font-size:12.5px"><b>Spec:</b> ' + m.spec + '</div>'
        + '<div style="font-size:12.5px"><b>Diameter:</b> Ø' + m.dia_mm + ' mm'
        + (m.count ? ' · <b>Count:</b> ' + m.count + ' pcs' : '')
        + (m.m ? ' · <b>Length:</b> ' + m.m + ' m' : '')
        + ' · <b>Mass:</b> ' + m.kg + ' kg</div>'
        + '<div style="font-size:12px;opacity:.85;margin-top:4px">' + m.note + '</div>'
        + '<div style="font-size:11px;opacity:.65;margin-top:4px">Drawing ref: ' + m.sheet + ' · rev2026-12-17v9</div>'
        + '</div>';
    }
    return '<div style="border-left:4px solid #94a3b8;padding-left:8px">'
      + '<div style="font-weight:700;font-size:14px">' + m.mark + ' · ' + m.name + '</div>'
      + '<div style="margin-top:4px;font-size:12.5px"><b>Net concrete:</b> ' + m.m3 + ' m³ (C25/30)</div>'
      + '<div style="font-size:12px;opacity:.85;margin-top:4px">' + m.note + '</div>'
      + '<div style="font-size:11px;opacity:.65;margin-top:4px">Drawing ref: ' + m.sheet + ' · rev2026-12-17v9 (total 18.748 m³)</div>'
      + '</div>';
  }

  return {
    root,
    data: D,
    state,
    setMode(m) { state.mode = m; applyState(); },
    setShowRebar(v) { state.showRebar = !!v; applyState(); },
    setShowProv(v) { state.showProv = !!v; applyState(); },
    setShowLabels(v) { state.showLabels = !!v; applyState(); },
    setShowBlinding(v) { state.showBlinding = !!v; applyState(); },
    setAboveGradeVisible(v) { state.aboveGradeVisible = !!v; applyState(); },
    highlight(key) { state.highlightKey = (state.highlightKey === key) ? null : key; applyState(); return state.highlightKey; },
    pick,
    formatInfoHtml,
    applyState,
  };
}
