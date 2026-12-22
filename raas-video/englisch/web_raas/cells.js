// Folge 1 (English): RAAS. Zeichnung und Engine der deutschen Folge, übersetzt; Zeiten auf dem Takt (148 bpm).
// ================= anatomical drawings =================
function polyFromPath(d, n = 500) {
  const tmp = el('path', { d }, stage); const L = tmp.getTotalLength(); const out = [];
  for (let i = 0; i < n; i++) { const q = tmp.getPointAtLength(L * i / n); out.push([q.x, q.y]); }
  tmp.remove(); return out;
}
function rayDist(poly, cx, cy, deg) {
  const dx = Math.cos(deg * Math.PI / 180), dy = Math.sin(deg * Math.PI / 180); let best = 1e9;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length];
    const ex = x2 - x1, ey = y2 - y1, den = dx * ey - dy * ex; if (Math.abs(den) < 1e-9) continue;
    const t = ((x1 - cx) * ey - (y1 - cy) * ex) / den, u = ((x1 - cx) * dy - (y1 - cy) * dx) / den;
    if (t > 0 && u >= 0 && u <= 1) best = Math.min(best, t);
  }
  return best;
}
// tube drawn with layered strokes: outer ink, wall, lumen outline, lumen
function Tube(p, d, o = {}) {
  const g = G(p);
  const W = o.w || 40, L = o.l || 18;
  el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': W + 3.5, 'stroke-linecap': o.cap || 'butt', 'stroke-linejoin': 'round' }, g);
  const wall = el('path', { d, fill: 'none', stroke: o.wall || C.rosaL, 'stroke-width': W, 'stroke-linecap': o.cap || 'butt', 'stroke-linejoin': 'round' }, g);
  if (o.wallHatch) el('path', { d, fill: 'none', stroke: 'url(#' + o.wallHatch + ')', 'stroke-width': W, opacity: .35, 'stroke-linecap': o.cap || 'butt' }, g);
  if (L > 0) {
    el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': L + 2.4, 'stroke-linecap': o.cap || 'butt', 'stroke-linejoin': 'round', opacity: .9 }, g);
    g.lumen = el('path', { d, fill: 'none', stroke: o.lumen || '#D98E7F', 'stroke-width': L, 'stroke-linecap': o.cap || 'butt', 'stroke-linejoin': 'round' }, g);
  }
  g.wall = wall; g.d = d;
  return g;
}
// put small elements along a path, offset to both sides
function alongPath(p, d, step, fn, u0 = 0, u1 = 1) {
  const tmp = el('path', { d }, stage); const L = tmp.getTotalLength();
  for (let s = L * u0; s <= L * u1; s += step) {
    const a = tmp.getPointAtLength(s), b = tmp.getPointAtLength(Math.min(L, s + 1)), c = tmp.getPointAtLength(Math.max(0, s - 1));
    const ang = Math.atan2(b.y - c.y, b.x - c.x);
    fn(p, a.x, a.y, ang, s / L);
  }
  tmp.remove();
}

// ---------------- KIDNEY (frontal section) ----------------
const KIDNEY_OUT = 'M150 15 C70 15 22 110 20 250 C18 390 70 490 160 492 C245 494 292 430 280 360 C272 322 240 300 238 250 C236 200 272 180 280 140 C292 70 235 15 150 15Z';
const KIDNEY_SINUS = 'M280 140 C236 150 178 180 172 250 C168 322 230 352 280 360 C272 322 240 300 238 250 C236 200 272 180 280 140Z';
function Kidney(p, o = {}) {
  const g = G(p, { transform: `translate(${o.x || 0},${o.y || 0}) scale(${o.s || 1})` });
  const R = RNG(o.seed || 5);
  const parts = {};
  // back rim (3D thickness)
  parts.rim = G(g);
  el('path', { d: KIDNEY_OUT, transform: 'translate(10,8)', fill: '#B9806C', stroke: C.ink, 'stroke-width': 1.8 }, parts.rim);
  el('path', { d: KIDNEY_OUT, transform: 'translate(10,8)', fill: 'url(#hInkF)', opacity: .45 }, parts.rim);
  // cut face (cortex colour)
  parts.face = G(g);
  el('path', { d: KIDNEY_OUT, fill: '#E8BFAE', stroke: C.ink, 'stroke-width': 2.4 }, parts.face);
  el('path', { d: KIDNEY_OUT, fill: 'url(#stip)', opacity: .32 }, parts.face);
  el('path', { d: KIDNEY_OUT, fill: 'none', stroke: C.ink2, 'stroke-width': .9, transform: 'translate(150,250) scale(.972) translate(-150,-250)' }, parts.face);
  const outPoly = polyFromPath(KIDNEY_OUT, 420), sinPoly = polyFromPath(KIDNEY_SINUS, 300);
  const cx = 212, cy = 252;
  // pyramids
  parts.pyr = G(g); parts.vessels = G(g); parts.calyx = G(g);
  const angs = [-108, -76, -42, -8, 26, 60, 94, 122];
  const pyrInfo = [];
  angs.forEach((a, i) => {
    const ro = rayDist(outPoly, cx, cy, 180 + a), rs = rayDist(sinPoly, cx, cy, 180 + a);
    const base = ro - 40, apex = Math.min(rs, ro * .5) - 6, w = 13.5;
    const A = 180 + a;
    const P1 = pol(cx, cy, A - w, base), P2 = pol(cx, cy, A + w, base), Bm = pol(cx, cy, A, base + 10);
    const ctrlB = [2 * Bm[0] - (P1[0] + P2[0]) / 2, 2 * Bm[1] - (P1[1] + P2[1]) / 2];
    const Ac1 = pol(cx, cy, A - 4.5, apex + 9), Ac2 = pol(cx, cy, A + 4.5, apex + 9), Ap = pol(cx, cy, A, apex - 4);
    const S1 = pol(cx, cy, A - w * .55, (base + apex) / 2), S2 = pol(cx, cy, A + w * .55, (base + apex) / 2);
    const pd = `M${P1[0]},${P1[1]} Q${ctrlB[0]},${ctrlB[1]} ${P2[0]},${P2[1]} Q${S2[0]},${S2[1]} ${Ac2[0]},${Ac2[1]} Q${Ap[0]},${Ap[1]} ${Ac1[0]},${Ac1[1]} Q${S1[0]},${S1[1]} ${P1[0]},${P1[1]}Z`;
    el('path', { d: pd, fill: '#C97767', stroke: C.ink, 'stroke-width': 1.5 }, parts.pyr);
    // striations
    for (let j = 1; j < 9; j++) {
      const f = j / 9, s0 = pol(cx, cy, A - w + 2 * w * f, base - 3), s1 = pol(cx, cy, A + (f - .5) * 6, apex + 12);
      el('line', { x1: s0[0], y1: s0[1], x2: s1[0], y2: s1[1], stroke: C.rustD, 'stroke-width': .8, opacity: .55 }, parts.pyr);
    }
    pyrInfo.push({ A, base, apex, w, ro });
  });
  // sinus fat
  parts.sinus = G(g);
  el('path', { d: KIDNEY_SINUS, fill: C.fat, stroke: C.ink, 'stroke-width': 1.4 }, parts.sinus);
  el('path', { d: KIDNEY_SINUS, fill: 'url(#fatP)', opacity: .9 }, parts.sinus);
  // re-draw papillae tips over sinus
  pyrInfo.forEach(({ A, apex }) => {
    const Ac1 = pol(cx, cy, A - 7, apex + 14), Ac2 = pol(cx, cy, A + 7, apex + 14), Ap = pol(cx, cy, A, apex - 8);
    el('path', { d: `M${Ac1[0]},${Ac1[1]} Q${Ap[0]},${Ap[1]} ${Ac2[0]},${Ac2[1]}Z`, fill: '#C97767', stroke: 'none' }, parts.sinus);
  });
  // calyces + pelvis (urine spaces)
  const pelvis = [252, 262];
  const calyxPaths = [];
  pyrInfo.forEach(({ A, apex }) => {
    const cup0 = pol(cx, cy, A - 11, apex + 6), cup1 = pol(cx, cy, A + 11, apex + 6), cupB = pol(cx, cy, A, apex - 22);
    const neck = pol(cx, cy, A, apex - 18);
    calyxPaths.push(`M${neck[0]},${neck[1]} Q${(neck[0] + pelvis[0]) / 2 + (A > 180 ? 6 : -6)},${(neck[1] + pelvis[1]) / 2} ${pelvis[0]},${pelvis[1]}`);
    el('path', { d: `M${cup0[0]},${cup0[1]} Q${cupB[0]},${cupB[1]} ${cup1[0]},${cup1[1]}`, fill: 'none', stroke: C.ink, 'stroke-width': 9, 'stroke-linecap': 'round' }, parts.calyx);
    el('path', { d: `M${cup0[0]},${cup0[1]} Q${cupB[0]},${cupB[1]} ${cup1[0]},${cup1[1]}`, fill: 'none', stroke: C.urine, 'stroke-width': 6, 'stroke-linecap': 'round' }, parts.calyx);
  });
  const ureter = `M${pelvis[0]},${pelvis[1]} C 285 285, 300 320, 300 360 C 300 420, 288 470, 292 ${o.ureterEnd || 535}`;
  calyxPaths.forEach(d => el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': 14, 'stroke-linecap': 'round' }, parts.calyx));
  el('path', { d: ureter, fill: 'none', stroke: C.ink, 'stroke-width': 21, 'stroke-linecap': 'round' }, parts.calyx);
  el('ellipse', { cx: pelvis[0] + 4, cy: pelvis[1] + 6, rx: 30, ry: 40, fill: C.ink }, parts.calyx);
  calyxPaths.forEach(d => el('path', { d, fill: 'none', stroke: C.urine, 'stroke-width': 10.5, 'stroke-linecap': 'round' }, parts.calyx));
  el('path', { d: ureter, fill: 'none', stroke: C.urine, 'stroke-width': 17.5, 'stroke-linecap': 'round' }, parts.calyx);
  el('ellipse', { cx: pelvis[0] + 4, cy: pelvis[1] + 6, rx: 28, ry: 38, fill: C.urine }, parts.calyx);
  el('path', { d: ureter, fill: 'none', stroke: C.ochre, 'stroke-width': 1, 'stroke-dasharray': '2 5', opacity: .8 }, parts.calyx);
  // arteries: interlobar between pyramids, arcuate along bases, cortical radiate
  const art = parts.vessels;
  const artPaths = [];
  for (let i = 0; i < pyrInfo.length - 1; i++) {
    const a = (pyrInfo[i].A + pyrInfo[i + 1].A) / 2, rb = Math.min(pyrInfo[i].base, pyrInfo[i + 1].base);
    const s0 = [262, 236], m = pol(cx, cy, a, rb * .62), e = pol(cx, cy, a, rb + 2);
    artPaths.push(`M${s0[0]},${s0[1]} Q${m[0]},${m[1]} ${e[0]},${e[1]}`);
  }
  pyrInfo.forEach(({ A, base, w, ro }) => {
    const a0 = pol(cx, cy, A - w - 3, base + 4), a1 = pol(cx, cy, A + w + 3, base + 4), am = pol(cx, cy, A, base + 14);
    artPaths.push(`M${a0[0]},${a0[1]} Q${2 * am[0] - (a0[0] + a1[0]) / 2},${2 * am[1] - (a0[1] + a1[1]) / 2} ${a1[0]},${a1[1]}`);
    [-.6, 0, .6].forEach(f => { const s = pol(cx, cy, A + f * w, base + 9), e = pol(cx, cy, A + f * w + (R() - .5) * 4, ro - 9); artPaths.push(`M${s[0]},${s[1]} L${e[0]},${e[1]}`); });
  });
  artPaths.forEach((d, i) => el('path', { d, fill: 'none', stroke: C.rust, 'stroke-width': i < pyrInfo.length - 1 ? 3.2 : 2, 'stroke-linecap': 'round' }, art));
  // renal artery & vein at hilum
  el('path', { d: 'M262 236 C 300 228, 330 222, 380 214', fill: 'none', stroke: C.ink, 'stroke-width': 17, 'stroke-linecap': 'round' }, art);
  el('path', { d: 'M262 236 C 300 228, 330 222, 380 214', fill: 'none', stroke: C.rust, 'stroke-width': 13.5, 'stroke-linecap': 'round' }, art);
  el('path', { d: 'M266 256 C 305 252, 340 254, 384 252', fill: 'none', stroke: C.ink, 'stroke-width': 20, 'stroke-linecap': 'round' }, art);
  el('path', { d: 'M266 256 C 305 252, 340 254, 384 252', fill: 'none', stroke: C.vein, 'stroke-width': 16.5, 'stroke-linecap': 'round' }, art);
  el('path', { d: 'M266 256 C 305 252, 340 254, 384 252', fill: 'none', stroke: '#fff', 'stroke-width': 3, opacity: .25 }, art);
  // adrenal
  if (o.adrenal !== false) {
    parts.adrenal = G(g);
    const ad = 'M112 44 C 128 -6, 196 -44, 246 -12 C 268 4, 268 34, 248 56 C 214 40, 160 32, 112 44Z';
    el('path', { d: ad, transform: 'translate(7,6)', fill: '#A87E3E', stroke: C.ink, 'stroke-width': 1.4 }, parts.adrenal);
    el('path', { d: ad, fill: '#DDB66A', stroke: C.ink, 'stroke-width': 2 }, parts.adrenal);
    el('path', { d: ad, fill: 'url(#hInkF)', opacity: .25 }, parts.adrenal);
    el('path', { d: 'M136 36 C 160 6, 200 -14, 236 -2', fill: 'none', stroke: C.ink2, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, parts.adrenal);
  }
  g.parts = parts; g.pyr = pyrInfo; g.cx = cx; g.cy = cy;
  return g;
}

// ---------------- GLOMERULUS + JUXTAGLOMERULAR APPARATUS ----------------
function Glomerulus(p, o = {}) {
  const g = G(p, { transform: `translate(${o.x || 0},${o.y || 0}) scale(${o.s || 1})` });
  const R = RNG(o.seed || 21); const H = {};
  const bc = [0, 70], rOut = 192, rIn = 178;
  // proximal tubule at urinary pole (behind)
  H.pt = Tube(g, 'M -30 255 C -60 300, -120 330, -200 350 C -260 365, -320 380, -420 380', { w: 74, l: 30, wall: '#EDD3BE', lumen: C.urine });
  alongPath(g, 'M -30 255 C -60 300, -120 330, -200 350 C -260 365, -320 380, -420 380', 10, (pp, x, y, a) => {
    [-1, 1].forEach(sd => { const nx = -Math.sin(a) * sd, ny = Math.cos(a) * sd; el('line', { x1: x + nx * 15, y1: y + ny * 15, x2: x + nx * 9, y2: y + ny * 9, stroke: C.ink2, 'stroke-width': .9 }, pp); });
  }, .05, 1);
  alongPath(g, 'M -30 255 C -60 300, -120 330, -200 350 C -260 365, -320 380, -420 380', 34, (pp, x, y, a) => {
    [-1, 1].forEach(sd => { const nx = -Math.sin(a) * sd, ny = Math.cos(a) * sd; el('circle', { cx: x + nx * 27, cy: y + ny * 27, r: 4.5, fill: C.ink2 }, pp); el('line', { x1: x + nx * 17 + Math.cos(a) * 17, y1: y + ny * 17 + Math.sin(a) * 17, x2: x + nx * 37 + Math.cos(a) * 17, y2: y + ny * 37 + Math.sin(a) * 17, stroke: C.ink, 'stroke-width': .8 }, pp); });
  }, .08, 1);
  // Bowman capsule
  H.capsule = G(g);
  el('circle', { cx: bc[0], cy: bc[1], r: rOut + 2, fill: C.ink }, H.capsule);
  el('circle', { cx: bc[0], cy: bc[1], r: rOut, fill: '#EAD9BF' }, H.capsule);
  el('circle', { cx: bc[0], cy: bc[1], r: rIn, fill: C.urine, stroke: C.ink, 'stroke-width': 1.6 }, H.capsule);
  for (let a = 0; a < 360; a += 24) { const q = pol(bc[0], bc[1], a + 7, (rIn + rOut) / 2); el('ellipse', { cx: q[0], cy: q[1], rx: 7.5, ry: 2.4, fill: C.ink2, transform: `rotate(${a + 97} ${q[0]} ${q[1]})` }, H.capsule); }
  // capillary tuft: loops
  H.tuft = G(g);
  const loops = [];
  for (let i = 0; i < 17; i++) {
    const ang = i * 137.5 + 20, rr = 18 + R() * 92;
    const c = pol(bc[0], bc[1] + 4, ang, rr);
    const rx = 30 + R() * 22, ry = 14 + R() * 9, rot = R() * 180;
    const pp = []; for (let k = 0; k < 9; k++) { const t = k / 9 * Math.PI * 2; const j = 1 + (R() - .5) * .25; pp.push([c[0] + Math.cos(rot) * Math.cos(t) * rx * j - Math.sin(rot) * Math.sin(t) * ry * j, c[1] + Math.sin(rot) * Math.cos(t) * rx * j + Math.cos(rot) * Math.sin(t) * ry * j]); }
    let d = ''; // closed catmull-rom
    for (let k = 0; k < 9; k++) { const p0 = pp[(k + 8) % 9], p1 = pp[k], p2 = pp[(k + 1) % 9], p3 = pp[(k + 2) % 9]; if (!k) d += `M${p1[0].toFixed(1)},${p1[1].toFixed(1)}`; d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`; }
    loops.push(d + 'Z');
  }
  loops.forEach(d => {
    el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': 16 }, H.tuft);
    el('path', { d, fill: 'none', stroke: '#F0C6B9', 'stroke-width': 13.2 }, H.tuft);
    el('path', { d, fill: 'none', stroke: '#D8897A', 'stroke-width': 6.5 }, H.tuft);
  });
  // podocyte & mesangial nuclei
  for (let i = 0; i < 22; i++) { const q = pol(bc[0], bc[1], R() * 360, 30 + R() * 110); el('ellipse', { cx: q[0], cy: q[1], rx: 4.2, ry: 3, fill: C.ink2, transform: `rotate(${R() * 180} ${q[0]} ${q[1]})` }, H.tuft); }
  // arterioles
  const affD = 'M -420 -262 C -300 -232, -160 -186, -36 -120 C -12 -106, -6 -70, -4 -40';
  const effD = 'M 4 -40 C 6 -76, 12 -104, 36 -118 C 150 -176, 290 -222, 420 -256';
  H.aff = Tube(g, affD, { w: 62, l: 28, wall: '#F1D0C3', lumen: '#D98E7F' });
  H.eff = Tube(g, effD, { w: 46, l: 17, wall: '#F1D0C3', lumen: '#D98E7F' });
  H.affD = affD; H.effD = effD;
  [[affD, 30, 0, .97], [effD, 30, .04, 1]].forEach(([dd, st, u0, u1]) => alongPath(g, dd, st, (pp, x, y, a) => { const rot = a * 180 / Math.PI + (R() - .5) * 50; el('ellipse', { cx: x + (R() - .5) * 6, cy: y + (R() - .5) * 6, rx: 6.5, ry: 4, fill: '#B9604F', stroke: C.rustD, 'stroke-width': .6, transform: `rotate(${rot} ${x} ${y})` }, pp); el('ellipse', { cx: x, cy: y, rx: 3, ry: 1.6, fill: '#D48474', transform: `rotate(${rot} ${x} ${y})` }, pp); }, u0, u1));
  // smooth muscle nuclei across walls
  const smc = (pp, x, y, a, sideOff, len) => [-1, 1].forEach(sd => { const nx = -Math.sin(a) * sd, ny = Math.cos(a) * sd; const cxp = x + nx * sideOff, cyp = y + ny * sideOff; el('ellipse', { cx: cxp, cy: cyp, rx: len, ry: 2.2, fill: C.rustD, opacity: .75, transform: `rotate(${a * 180 / Math.PI + 90} ${cxp} ${cyp})` }, pp); });
  H.smc = G(g);
  alongPath(H.smc, affD, 13, (pp, x, y, a) => smc(pp, x, y, a, 23, 6.5), 0, .5);
  alongPath(H.smc, effD, 13, (pp, x, y, a) => smc(pp, x, y, a, 17, 5), .25, 1);
  // JG cells (granular) in afferent wall near the pole
  H.jg = G(g);
  alongPath(H.jg, affD, 21, (pp, x, y, a) => {
    [-1, 1].forEach(sd => {
      const nx = -Math.sin(a) * sd, ny = Math.cos(a) * sd; const cxp = x + nx * 22.5, cyp = y + ny * 22.5;
      const cg = G(pp, { transform: `translate(${cxp},${cyp}) rotate(${a * 180 / Math.PI})` });
      el('rect', { x: -10, y: -8, width: 20, height: 16, rx: 5, fill: '#F2C98F', stroke: C.ink, 'stroke-width': 1.1 }, cg);
      for (let k = 0; k < 5; k++) el('circle', { cx: -6 + R() * 12, cy: -5 + R() * 10, r: 1.5, fill: C.orange }, cg);
    });
  }, .52, .86);
  // distal tubule cross-section (macula densa)
  const dt = [0, -238], dtr = 72;
  H.dt = G(g);
  el('circle', { cx: dt[0], cy: dt[1], r: dtr + 2, fill: C.ink }, H.dt);
  el('circle', { cx: dt[0], cy: dt[1], r: dtr, fill: '#EBD7C2' }, H.dt);
  el('circle', { cx: dt[0], cy: dt[1], r: 30, fill: C.urine, stroke: C.ink, 'stroke-width': 1.4 }, H.dt);
  for (let a = 0; a < 360; a += 20) { const q0 = pol(dt[0], dt[1], a, 30), q1 = pol(dt[0], dt[1], a, dtr); el('line', { x1: q0[0], y1: q0[1], x2: q1[0], y2: q1[1], stroke: C.ink, 'stroke-width': .8 }, H.dt); }
  for (let a = 10; a < 360; a += 20) { const md = a > 45 && a < 135; const q = pol(dt[0], dt[1], a, md ? 48 : 55); el('ellipse', { cx: q[0], cy: q[1], rx: md ? 5.5 : 6, ry: md ? 9 : 5, fill: md ? C.ink : C.ink2, transform: `rotate(${a} ${q[0]} ${q[1]})` }, H.dt); }
  H.md = G(g); // macula densa highlight arc
  const m0 = pol(dt[0], dt[1], 45, dtr + 7), m1 = pol(dt[0], dt[1], 135, dtr + 7);
  H.mdArc = el('path', { d: `M${m0[0]},${m0[1]} A ${dtr + 7} ${dtr + 7} 0 0 1 ${m1[0]},${m1[1]}`, fill: 'none', stroke: C.rust, 'stroke-width': 6, 'stroke-linecap': 'round' }, H.md);
  H.dtc = dt; H.dtr = dtr;
  // extraglomerular mesangium (lacis cells)
  H.lacis = G(g);
  for (let i = 0; i < 9; i++) { const x = -26 + (i % 3) * 26 + (R() - .5) * 6, y = -150 + Math.floor(i / 3) * 14 + (R() - .5) * 4; el('ellipse', { cx: x, cy: y, rx: 12, ry: 7, fill: '#E6CDB4', stroke: C.ink, 'stroke-width': .9 }, H.lacis); el('circle', { cx: x, cy: y, r: 2.8, fill: C.ink2 }, H.lacis); }
  // sympathetic nerve fibre
  const nD = 'M -400 -40 C -330 -70, -300 -20, -250 -70 C -210 -110, -190 -110, -150 -150';
  H.nerveD = nD;
  H.nerve = G(g);
  el('path', { d: nD, fill: 'none', stroke: C.ink, 'stroke-width': 6.5, 'stroke-linecap': 'round' }, H.nerve);
  el('path', { d: nD, fill: 'none', stroke: '#E9D9A8', 'stroke-width': 4, 'stroke-linecap': 'round' }, H.nerve);
  alongPath(H.nerve, nD, 38, (pp, x, y) => { el('ellipse', { cx: x, cy: y, rx: 7, ry: 5.5, fill: '#E9D9A8', stroke: C.ink, 'stroke-width': 1.2 }, pp); }, .12, .98);
  g.H = H; g.bc = bc;
  return g;
}

window.SCENES = [];
const defScene = o => window.SCENES.push(o);

// small gauge icon (manometer); returns group with .needle
function Gauge(p, x, y, r = 24) {
  const g = G(p, { transform: `translate(${x},${y})` });
  el('circle', { r: r + 3, fill: C.paper, stroke: C.ink, 'stroke-width': 2 }, g);
  for (let a = -210; a <= 30; a += 30) { const q0 = pol(0, 0, a, r - 6), q1 = pol(0, 0, a, r); el('line', { x1: q0[0], y1: q0[1], x2: q1[0], y2: q1[1], stroke: C.ink, 'stroke-width': 1.4 }, g); }
  const a0 = pol(0, 0, -210, r - 2), a1 = pol(0, 0, -150, r - 2);
  el('path', { d: `M${a0[0]},${a0[1]} A ${r - 2} ${r - 2} 0 0 1 ${a1[0]},${a1[1]}`, fill: 'none', stroke: C.red, 'stroke-width': 4 }, g);
  const nd = G(g); el('line', { x1: 0, y1: 0, x2: r - 7, y2: 0, stroke: C.rust, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, nd); el('circle', { r: 3.5, fill: C.ink }, g);
  g.needle = nd; return g;
}
function Hex(p, x, y, r, fill = C.orange) {
  const q = []; for (let i = 0; i < 6; i++) q.push(pol(x, y, i * 60 + 30, r));
  return el('polygon', { points: pts(q), fill, stroke: C.ink, 'stroke-width': 1 }, p);
}
// label with leader for margin placement; side: 'L' (text right-aligned at x) or 'R'
function MLabel(p, ax, ay, x, y, str, o = {}) {
  const g = G(p);
  const side = o.side || (x < ax ? 'L' : 'R');
  const fs = o.size || 22;
  const nl = String(str).split('\n').length;
  const yMid = y + (nl - 1) * fs * 1.15 / 2 - fs * .32;
  const ex = side === 'L' ? x + 8 : x - 8;
  el('polyline', { points: pts([[ax, ay], [ex + (side === 'L' ? 16 : -16), yMid], [ex, yMid]]), fill: 'none', stroke: o.color || C.ink, 'stroke-width': 1.3 }, g);
  el('circle', { cx: ax, cy: ay, r: 3.6, fill: o.color || C.ink, stroke: C.paper, 'stroke-width': 1.2 }, g);
  T(g, x, y, str, { size: fs, weight: o.weight || 500, anchor: side === 'L' ? 'end' : 'start', fill: o.fill || C.ink, halo: o.halo || 5, lh: fs * 1.15 });
  return g;
}

// ======================= TAFEL 01: TITLE =======================
defScene({
  segs: ['a1', 'a2'], title: 'THE RAAS AT A GLANCE', sub: 'Renin-Angiotensin-Aldosterone System',
  build(g, A) {
    const tg = G(g);
    const letters = [['R', 'Renin', 'enzyme'], ['A', 'Angiotensin', 'peptide'], ['A', 'Aldosterone', 'steroid'], ['S', 'System', 'control loop']];
    const lx0 = 64, lw = 152;
    const r0 = W('a1', 'Renin');
    const cues = [r0, r0 + .45, r0 + .9, r0 + 1.35];
    letters.forEach(([L, word, sub], i) => {
      const x = lx0 + i * lw;
      const lg = G(tg);
      el('rect', { x, y: 284, width: lw - 16, height: 166, fill: i === 0 ? C.rust : (i === 3 ? C.ink : 'none'), stroke: C.ink, 'stroke-width': 2.4 }, lg);
      if (i === 1 || i === 2) el('rect', { x, y: 284, width: lw - 16, height: 166, fill: 'url(#hRust)', opacity: .35 }, lg);
      T(lg, x + (lw - 16) / 2, 418, L, { size: 150, weight: 600, anchor: 'middle', fill: i === 0 || i === 3 ? C.paper : C.ink });
      T(lg, x + 2, 484, word, { size: 27, weight: 600, fill: i === 3 ? C.ink : C.rust });
      T(lg, x + 2, 512, sub, { size: 17, font: F.mono, fill: C.ink2 });
      A.slide(lg, cues[i], .6, 0, 24);
    });
    const fb = G(g);
    Box(fb, 690, 284, 326, 236, { title: 'FUNCTION', th: 36, tsize: 19 });
    T(fb, 706, 356, 'Keeps blood pressure\nand extracellular volume\nstable, above all when\nvolume is low or\npressure drops.', { size: 24, lh: 30 });
    A.fade(fb, W('a1', 'steuert'), .6);
    // kidney hero
    const KX = 136, KY = 640, KS = 1.08;
    const kid = Kidney(g, { x: KX, y: KY, s: KS, ureterEnd: 520 });
    A.draw(kid, -.7, 2.6, { fillAt: .3 });
    const kx = x => KX + x * KS, ky = y => KY + y * KS;
    const callouts = [
      [kx(190), ky(8), 640, 590, 'Glandula suprarenalis', 'adrenal gland → aldosterone'],
      [kx(238), ky(74), 640, 676, 'Cortex renalis', 'renal cortex'],
      [kx(222), ky(118), 640, 762, 'Pyramis renalis', 'renal medulla'],
      [kx(366), ky(216), 640, 896, 'A. renalis', 'renal artery'],
      [kx(268), ky(282), 640, 990, 'Pelvis renalis', 'renal pelvis'],
      [kx(297), ky(470), 640, 1120, 'Ureter', 'carries urine out'],
    ];
    callouts.forEach(([ax, ay, lx, ly, lat, de], i) => {
      const c = G(g);
      el('polyline', { points: pts([[ax, ay], [lx - 30, ly - 9], [lx - 6, ly - 9]]), fill: 'none', stroke: C.ink, 'stroke-width': 1.3 }, c);
      el('circle', { cx: ax, cy: ay, r: 4, fill: C.ink, stroke: C.paper, 'stroke-width': 1.2 }, c);
      T(c, lx, ly, lat, { size: 26, font: F.serif, italic: true, weight: 500 });
      T(c, lx, ly + 27, de, { size: 20, font: F.mono, fill: C.ink2 });
      A.fade(c, 2.4 + i * .35, .5);
    });
    const dm = Dim(g, 96, ky(15), 96, ky(492), 'L ≈ 11 cm', { off: 14, size: 19 });
    A.fade(dm, 3.6, .6);
    // drug classes stamp (a2)
    const st = G(g);
    Box(st, 64, 1220, 952, 168, { stroke: C.blue, sw: 2.4, fill: 'rgba(221,231,238,.95)', title: 'DRUG TARGETS IN THE RAAS', tfill: C.blue, th: 38, tsize: 20 });
    const drugs = ['ACE inhibitors', 'Sartans', 'Aliskiren', 'MRAs', 'Diuretics', 'Beta blockers'];
    drugs.forEach((d, i) => {
      const x = 80 + (i % 3) * 312, y = 1296 + Math.floor(i / 3) * 52;
      const dg = G(st);
      el('rect', { x, y: y - 30, width: 296, height: 42, fill: C.paper, stroke: C.blue, 'stroke-width': 1.6 }, dg);
      el('rect', { x, y: y - 30, width: 10, height: 42, fill: C.blue }, dg);
      T(dg, x + 24, y + 0, d, { size: 27, weight: 600, fill: C.blue });
      T(dg, x + 284, y + 0, '⊣', { size: 26, anchor: 'end', fill: C.blue, font: F.mono });
      A.fade(dg, S('a2') + .3 + i * .16, .35);
    });
    A.fade(st, S('a2'), .5);
  }
});

// ======================= TAFEL 02: TRIGGERS / JGA =======================
defScene({
  segs: ['b1', 'b2', 'b3', 'b4'], title: 'WHAT TRIGGERS RENIN RELEASE', sub: 'Juxtaglomerular apparatus · detail A',
  build(g, A) {
    const t0 = S('b1');
    const KX = 70, KY = 300, KS = .56;
    const kid = Kidney(g, { x: KX, y: KY, s: KS });
    A.draw(kid, t0 - .2, 1.6, { fillAt: .3 });
    const kl = T(g, 70, 640, 'Kidney, frontal section', { size: 22, font: F.serif, italic: true, fill: C.ink2 });
    A.fade(kl, t0, .5);
    // detail
    const CX = 560, CY = 985, CR = 352;
    const D = Detail(g, KX + 46 * KS, KY + 330 * KS, 12, CX, CY, CR, 'DETAIL A', { labAng: -1.22 });
    A.fade(D, t0 + .7, .7);
    const GS = .82, GX = 560, GY = 1005;
    const gl = Glomerulus(D.inner, { x: GX, y: GY, s: GS });
    const H = gl.H; const gx = x => GX + x * GS, gy = y => GY + y * GS;
    A.fade(gl, t0 + 1.0, .8);
    // margin labels
    const labs = [
      MLabel(g, gx(-300), gy(-226), 196, 770, 'incoming\narteriole'),
      MLabel(g, gx(300), gy(-215), 924, 780, 'outgoing\narteriole'),
      MLabel(g, gx(-60), gy(100), 196, 1070, 'glomerular\ncapillaries'),
      MLabel(g, gx(176), gy(160), 924, 1128, 'Bowman’s\ncapsule'),
      MLabel(g, gx(-200), gy(352), 196, 1258, 'prox.\ntubule'),
      MLabel(g, gx(58), gy(-298), 924, 668, 'dist.\ntubule'),
    ];
    labs.forEach((c, i) => A.fade(c, t0 + 1.6 + i * .18, .5));
    const dmg = Dim(g, 690, 1372, 868, 1372, 'Ø glomerulus ≈ 0.2 mm', { off: -10, size: 17 });
    A.fade(dmg, t0 + 1.6, .5);
    // trigger panel
    const pnl = G(g);
    Box(pnl, 320, 280, 696, 320, { title: 'TRIGGERS', th: 38, tsize: 20 });
    A.fade(pnl, S('b2'), .5);
    const rows = [
      ['Druck', 'Perfusion pressure ↓', 'sensor in the incoming arteriole'],
      ['Kochsalz', 'NaCl at the macula densa ↓', 'sensor in the distal tubule'],
      ['Sympathikus', 'Sympathetic activity ↑', 'β₁ receptors on JG cells'],
    ];
    rows.forEach(([w, a, b], i) => {
      const y = 354 + i * 68; const rg = G(pnl);
      Badge(rg, 356, y, i + 1, { r: 20, fill: C.rust });
      T(rg, 390, y - 2, a, { size: 29, weight: 600 });
      T(rg, 390, y + 25, b, { size: 20, font: F.mono, fill: C.ink2 });
      A.slide(rg, W('b3', w), .5, 30, 0);
    });
    const gauge = Gauge(pnl, 966, 354, 24); A.fade(gauge, W('b3', 'Druck'), .4);
    A.add(t => { const p = eIO(P(t, W('b3', 'Druck') + .2, 1.4)); gauge.needle.setAttribute('transform', `rotate(${lerp(-45, -192, p)})`); });
    // result strip
    const res = G(pnl);
    el('rect', { x: 336, y: 548, width: 664, height: 40, fill: C.orange, stroke: C.ink, 'stroke-width': 1.5 }, res);
    T(res, 352, 576, '⇒  RENIN RELEASE ↑', { size: 24, weight: 700, fill: C.paper, ls: 1.5 });
    T(res, 988, 576, 'aspartyl protease → blood', { size: 19, font: F.mono, fill: C.paper, anchor: 'end' });
    A.slide(res, W('b4', 'Renin'), .5, -30, 0);
    // badges inside detail
    const bpos = [[-262, -300, 'Druck'], [100, -330, 'Kochsalz'], [-330, -110, 'Sympathikus']];
    bpos.forEach(([x, y, w], i) => { const b = Badge(D.inner, gx(x), gy(y), i + 1, { r: 21, fill: C.rust }); A.pop(b, W('b3', w), .45, gx(x), gy(y)); });
    // top labels: macula densa
    const mdl = MLabel(D.inner, gx(0), gy(-163), 760, 940, 'Macula\ndensa', { side: 'R', fill: C.rust, color: C.rust, weight: 600, size: 23 });
    A.fade(mdl, W('b3', 'Macula'), .5);
    A.add(t => { H.mdArc.style.opacity = P(t, W('b3', 'Kochsalz'), .5); });
    // NaCl ions in DT lumen
    const dtc = H.dtc;
    const ionPos = [[-12, -10, 'na'], [12, 8, 'cl'], [8, -16, 'na'], [-14, 12, 'cl'], [0, 0, 'na'], [16, -2, 'cl']];
    const ions = ionPos.map(([x, y, k]) => Ion(gl, dtc[0] + x, dtc[1] + y, k, { r: 7.5, label: false }));
    A.add(t => {
      const tk = W('b3', 'Kochsalz');
      ions.forEach((ig, i) => { const o = i < 2 ? 1 : 1 - sstep(P(t, tk + .3 + i * .2, .4)); ig.style.opacity = o; ig.setAttribute('transform', `translate(${dtc[0] + ionPos[i][0] + Math.sin(t * 3 + i * 2) * 2.5},${dtc[1] + ionPos[i][1] + Math.cos(t * 2.4 + i) * 2.5})`); });
    });
    const nacl = T(gl, 0, -340, 'NaCl ↓', { size: 26, weight: 700, fill: C.rust, anchor: 'middle', halo: 5 });
    A.fade(nacl, W('b3', 'Kochsalz') + .4, .4);
    // nerve impulses
    const ns = samplePath(H.nerveD);
    const pulses = [0, 1, 2].map(() => el('circle', { r: 7, fill: C.orange, stroke: C.ink, 'stroke-width': 1 }, gl));
    A.add(t => { const ts = W('b3', 'Sympathikus'); pulses.forEach((c, i) => { const u = (t - ts) * .55 - i * .33; const uu = ((u % 1) + 1) % 1; const q = ns.at(uu); c.setAttribute('cx', q[0]); c.setAttribute('cy', q[1]); c.style.opacity = t > ts && u > 0 ? Math.sin(uu * Math.PI) : 0; }); });
    const nl = MLabel(g, gx(-340), gy(-44), 196, 960, 'sympathetic\nnerve fiber', { size: 21 });
    A.fade(nl, W('b3', 'Sympathikus'), .5);
    const beta = T(gl, -175, -232, 'β₁', { size: 34, weight: 700, fill: C.rust, halo: 6 });
    A.fade(beta, W('b3', 'Beta'), .4);
    // JG cells
    const jgl = MLabel(g, gx(-110), gy(-168), 196, 868, 'JG cells\n(renin)', { fill: C.orange, color: C.orange, weight: 700, size: 22 });
    A.fade(jgl, W('b4', 'juxtaglomerulären'), .5);
    A.add(t => { const p = P(t, W('b4', 'juxtaglomerulären'), .4); const pulse = .5 + .5 * Math.sin((t - S('b4')) * 6); H.jg.style.filter = p > 0 ? `drop-shadow(0 0 ${(3 + 5 * pulse * p).toFixed(1)}px rgba(210,122,60,.95))` : ''; });
    // renin particles: along afferent towards pole, then out via efferent
    const affS = samplePath(H.affD), effS = samplePath(H.effD);
    const rens = []; for (let i = 0; i < 16; i++) rens.push(Hex(gl, 0, 0, 8));
    A.add(t => {
      const ts = W('b4', 'Renin');
      rens.forEach((h, i) => {
        const u = (t - ts) * .36 - i * .1;
        if (t < ts || u <= 0) { h.style.opacity = 0; return; }
        const uu = u % 1.5; let q;
        if (uu < .5) q = affS.at(.6 + uu / .5 * .4); else q = effS.at(Math.min(1, (uu - .5)));
        const side = ((i % 3) - 1) * 5;
        h.setAttribute('transform', `translate(${q[0]},${q[1] + side})`);
        h.style.opacity = Math.min(1, u * 3) * (uu > 1.35 ? Math.max(0, (1.5 - uu) / .15) : 1);
      });
    });
  }
});

// ================= additional drawings =================
function Liver(p, o = {}) {
  const g = G(p, { transform: `translate(${o.x || 0},${o.y || 0}) scale(${o.s || 1})` });
  const out = 'M 22 96 C 26 44, 104 10, 196 16 C 262 20, 326 30, 340 62 C 348 82, 322 102, 292 120 C 252 146, 196 172, 146 196 C 112 212, 80 226, 58 212 C 30 194, 18 146, 22 96 Z';
  // gallbladder (behind)
  el('path', { d: 'M 118 176 C 112 200, 116 226, 132 232 C 148 238, 160 222, 158 200 C 156 186, 150 176, 140 170Z', fill: '#9C9A5C', stroke: C.ink, 'stroke-width': 1.6 }, g);
  el('path', { d: out, transform: 'translate(8,7)', fill: '#7E4A37', stroke: C.ink, 'stroke-width': 1.5 }, g);
  el('path', { d: out, fill: '#B5654C', stroke: C.ink, 'stroke-width': 2.2 }, g);
  const cid = 'lv' + Math.random().toString(36).slice(2, 7);
  const cp = el('clipPath', { id: cid }, g); el('path', { d: out }, cp);
  const sh = G(g, { 'clip-path': `url(#${cid})` });
  el('path', { d: 'M 0 150 C 100 120, 220 120, 360 40 L 360 260 L 0 260Z', fill: 'url(#hInk)', opacity: .45 }, sh);
  el('ellipse', { cx: 150, cy: 70, rx: 120, ry: 40, fill: '#fff', opacity: .12 }, sh);
  el('path', { d: out, fill: 'url(#stipL)', opacity: .35 }, g);
  // falciform ligament & ligamentum teres
  el('path', { d: 'M 214 17 C 206 70, 196 120, 178 172', fill: 'none', stroke: C.ink, 'stroke-width': 1.6 }, g);
  el('path', { d: 'M 220 18 C 212 70, 202 120, 184 170', fill: 'none', stroke: C.ink2, 'stroke-width': .8 }, g);
  return g;
}
function Lungs(p, o = {}) {
  const g = G(p, { transform: `translate(${o.x || 0},${o.y || 0}) scale(${o.s || 1})` });
  const R = RNG(17);
  const rl = 'M 128 62 C 98 62, 58 112, 44 172 C 30 232, 34 268, 60 280 C 92 292, 126 276, 136 254 C 142 204, 140 122, 128 62 Z';
  const ll = 'M 192 62 C 222 62, 262 112, 276 172 C 290 232, 286 268, 260 280 C 230 290, 202 276, 194 258 C 208 236, 212 214, 198 194 C 190 152, 188 102, 192 62 Z';
  [rl, ll].forEach(d => { el('path', { d, transform: 'translate(6,6)', fill: '#A87466', stroke: C.ink, 'stroke-width': 1.3 }, g); });
  [rl, ll].forEach(d => {
    el('path', { d, fill: '#E7B8AA', stroke: C.ink, 'stroke-width': 2.2 }, g);
    el('path', { d, fill: 'url(#stip)', opacity: .3 }, g);
  });
  const cid = 'lu' + Math.random().toString(36).slice(2, 7);
  const cp = el('clipPath', { id: cid }, g); el('path', { d: rl }, cp); el('path', { d: ll }, cp);
  const sh = G(g, { 'clip-path': `url(#${cid})` });
  el('rect', { x: 0, y: 0, width: 70, height: 300, fill: 'url(#hInk)', opacity: .4 }, sh);
  el('rect', { x: 250, y: 0, width: 70, height: 300, fill: 'url(#hInkR)', opacity: .4 }, sh);
  // bronchial tree
  const br = G(sh);
  const branch = (x, y, ang, len, w, depth) => {
    if (depth === 0 || len < 6) return;
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    el('line', { x1: x, y1: y, x2, y2, stroke: C.rustD, 'stroke-width': w, opacity: .75, 'stroke-linecap': 'round' }, br);
    const sp = .45 + R() * .2;
    branch(x2, y2, ang - sp, len * .72, w * .7, depth - 1); branch(x2, y2, ang + sp, len * .72, w * .7, depth - 1);
  };
  branch(134, 100, Math.PI * .66, 40, 3.2, 5); branch(186, 100, Math.PI * .34, 40, 3.2, 5);
  branch(128, 92, Math.PI * .85, 30, 2.4, 4); branch(192, 92, Math.PI * .15, 30, 2.4, 4);
  // fissures
  el('path', { d: 'M 130 118 C 110 160, 80 210, 52 252', fill: 'none', stroke: C.ink, 'stroke-width': 1.5 }, g);
  el('path', { d: 'M 92 166 C 108 164, 122 164, 136 166', fill: 'none', stroke: C.ink, 'stroke-width': 1.5 }, g);
  el('path', { d: 'M 194 108 C 222 150, 248 200, 266 246', fill: 'none', stroke: C.ink, 'stroke-width': 1.5 }, g);
  // trachea + main bronchi
  const tr = 'M 160 0 L 160 52 M 160 52 C 152 64, 142 80, 132 98 M 160 52 C 168 64, 178 80, 188 98';
  el('path', { d: tr, fill: 'none', stroke: C.ink, 'stroke-width': 17, 'stroke-linecap': 'round' }, g);
  el('path', { d: tr, fill: 'none', stroke: '#EAD9BF', 'stroke-width': 13, 'stroke-linecap': 'round' }, g);
  for (let y = 4; y < 48; y += 7) el('line', { x1: 154, y1: y, x2: 166, y2: y, stroke: C.ink2, 'stroke-width': 1.2 }, g);
  return g;
}
// peptide bead (group at origin)
function Bead(p, letter, fill, r = 21) {
  const g = G(p);
  el('circle', { r, fill, stroke: C.ink, 'stroke-width': 1.5 }, g);
  el('circle', { r, fill: 'url(#gBall)' }, g);
  const c = g.firstChild;
  T(g, 0, r * .36, letter, { size: r * .95, weight: 600, anchor: 'middle', font: F.mono, fill: C.ink });
  g.circ = c;
  return g;
}
// membrane-anchored ACE (two catalytic domains)
function ACEglyph(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('line', { x1: 0, y1: 0, x2: 0, y2: -16, stroke: C.ink, 'stroke-width': 3 }, g);
  el('ellipse', { cx: -13, cy: -32, rx: 15, ry: 19, fill: C.ochreL, stroke: C.ink, 'stroke-width': 1.6 }, g);
  el('ellipse', { cx: 13, cy: -32, rx: 15, ry: 19, fill: '#E3BE76', stroke: C.ink, 'stroke-width': 1.6 }, g);
  el('ellipse', { cx: -13, cy: -32, rx: 15, ry: 19, fill: 'url(#hInkF)', opacity: .25 }, g);
  el('circle', { cx: 13, cy: -40, r: 3.2, fill: C.ink2 }, g);
  return g;
}
// simplified steroid skeleton (aldosterone)
function Steroid(p, x, y, s = 1, o = {}) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const b = 14, h = Math.sqrt(3) / 2 * b;
  const hex = (cx, cy) => { const q = []; for (let k = 0; k < 6; k++) q.push(pol(cx, cy, 90 + k * 60, b)); return q; };
  const A = [0, 0], B = [2 * h, 0], Cc = [3 * h, -1.5 * b];
  const rings = [hex(...A), hex(...B), hex(...Cc)];
  const x0 = Cc[0] + h, y0 = Cc[1];
  const pent = [[x0, y0 - b / 2], [x0 + b * .95, y0 - b * .82], [x0 + b * 1.5, y0], [x0 + b * .95, y0 + b * .82], [x0, y0 + b / 2]];
  const col = o.color || C.ink;
  rings.forEach(q => el('polygon', { points: pts(q), fill: o.fill || 'none', stroke: col, 'stroke-width': 2 }, g));
  el('polygon', { points: pts(pent), fill: o.fill || 'none', stroke: col, 'stroke-width': 2 }, g);
  // C3 =O
  const c3 = rings[0][2]; el('line', { x1: c3[0], y1: c3[1], x2: c3[0] - 12, y2: c3[1] + 6, stroke: col, 'stroke-width': 2 }, g);
  el('line', { x1: c3[0] - 1, y1: c3[1] + 4, x2: c3[0] - 13, y2: c3[1] + 10, stroke: col, 'stroke-width': 2 }, g);
  if (o.labels !== false) {
    T(g, c3[0] - 22, c3[1] + 16, 'O', { size: 13, fill: col, anchor: 'middle', font: F.mono });
    T(g, Cc[0] - 24, Cc[1] - 12, 'HO', { size: 12, fill: col, anchor: 'middle', font: F.mono });
    T(g, x0 + 2, y0 - 22, 'OHC', { size: 12, fill: col, anchor: 'middle', font: F.mono });
    T(g, x0 + 36, y0 - 10, 'COCH₂OH', { size: 12, fill: col, font: F.mono });
  }
  el('line', { x1: pent[2][0], y1: pent[2][1], x2: pent[2][0] + 12, y2: pent[2][1] - 8, stroke: col, 'stroke-width': 2 }, g);
  el('line', { x1: x0, y1: y0 - b / 2, x2: x0, y2: y0 - b / 2 - 12, stroke: col, 'stroke-width': 2 }, g);
  return g;
}
function SteroidIcon(p, s = 1) { // compact molecule token for animation
  const g = G(p);
  el('circle', { r: 20 * s, fill: C.ochreL, stroke: C.ink, 'stroke-width': 1.2 }, g);
  Steroid(g, -15 * s, 6 * s, .48 * s, { labels: false, color: C.rustD });
  return g;
}

// ======================= TAFEL 03: CASCADE =======================
defScene({
  segs: ['c1', 'c2', 'c3', 'c4'], title: 'CASCADE: ANGIOTENSIN I → II', sub: 'liver · plasma · lung endothelium',
  build(g, A, sc) {
    const tIn = E('b4') + .15;
    const liv = Liver(g, { x: 70, y: 292, s: 1 });
    A.draw(liv, tIn + .2, 1.2, { fillAt: .3 });
    const ll = T(g, 70, 548, 'Liver', { size: 22, font: F.serif, italic: true, fill: C.ink2 });
    A.fade(ll, tIn + .5, .5);
    // info box
    const ib = G(g);
    Box(ib, 452, 284, 564, 176, { title: 'ANGIOTENSINOGEN', th: 36, tsize: 19 });
    T(ib, 470, 350, 'α_{2} globulin from liver cells', { size: 25, weight: 500 });
    T(ib, 470, 384, '452 amino acids · released constantly', { size: 21, font: F.mono, fill: C.ink2 });
    T(ib, 470, 418, 'Renin cuts off the N-terminal decapeptide', { size: 21, font: F.mono, fill: C.ink2 });
    T(ib, 470, 448, '→ the rate-limiting step', { size: 21, font: F.mono, fill: C.rust });
    A.fade(ib, WX('c1', 'Angiotensinogen'), .5);
    // arrow liver -> chain
    const la = Arrow(g, 'M 230 520 C 236 560, 200 580, 120 604', { sw: 1.6, len: 12 });
    A.draw(la, tIn + .9, .6);
    // peptide chain
    const seq = 'DRVYIHPFHLVIHN'.split('');
    const names = { D: 'Asp', R: 'Arg', V: 'Val', Y: 'Tyr', I: 'Ile', H: 'His', P: 'Pro', F: 'Phe', L: 'Leu', N: 'Asn' };
    const chainG = G(g);
    const bonds = G(chainG);
    const beads = seq.map(c => Bead(chainG, c, C.beige, 21));
    const dots = T(chainG, 952, 650, '…', { size: 40, weight: 700 });
    const nterm = T(g, 70, 646, 'N', { size: 22, font: F.mono, weight: 600 });
    A.fade(nterm, tIn + .9, .4, WX('c1', 'zehn') - .3, .3);
    const r1 = i => [96 + i * 61, 640];
    const r2 = i => [430 + i * 58, 884];
    const tR = WX('c1', 'Renin'), tZu = WX('c1', 'zu'), tA1 = WX('c1', 'Angiotensin'), tZehn = WX('c1', 'zehn');
    const tTr = WX('c3', 'trennt'), tA2 = WX('c3', 'Angiotensin');
    const bondLines = seq.map(() => el('line', { stroke: C.ink, 'stroke-width': 3 }, bonds));
    A.add(t => {
      const appear = tIn + .9;
      const pDown = eIO(P(t, tZehn - .3, 1.1));
      const pCut2 = eIO(P(t, tTr + .35, 1.0));
      const pos = [];
      beads.forEach((b, i) => {
        let [x, y] = r1(i);
        if (i < 10) { const [x2, y2] = r2(i); x = lerp(x, x2, pDown); y = lerp(y, y2, pDown); }
        else { const pr = eIO(P(t, tZu, 1.0)), fo = eIO(P(t, tZu + .8, 1.5)); x += 50 * pr + 40 * fo; b.style.opacity = (1 - .6 * pr) * (1 - fo) * sstep(P(t, appear + i * .05, .3)); }
        if (i >= 8 && i < 10) { x += 30 * pCut2; y += 52 * pCut2; }
        if (i < 10) {
          let op = sstep(P(t, appear + i * .05, .3));
          if (i >= 8) op *= 1 - .8 * sstep(P(t, tTr + 1.0, .8));
          b.style.opacity = op;
        }
        b.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
        // colour
        let fill = C.beige;
        if (i < 10 && t > tA1) fill = C.orange;
        if (i < 8 && t > tA2) fill = '#C2543A';
        if (i >= 8 && i < 10 && t > tTr + .5) fill = C.ink4;
        b.circ.setAttribute('fill', fill);
        pos.push([x, y]);
      });
      bondLines.forEach((l, i) => {
        if (i >= pos.length - 1) { l.style.display = 'none'; return; }
        const broken = (i === 9 && t > tZu) || (i === 7 && t > tTr + .3);
        l.style.display = broken ? 'none' : '';
        l.setAttribute('x1', pos[i][0]); l.setAttribute('y1', pos[i][1]); l.setAttribute('x2', pos[i + 1][0]); l.setAttribute('y2', pos[i + 1][1]);
        l.style.opacity = beads[i + 1].style.opacity;
      });
      dots.style.opacity = sstep(P(t, appear + .8, .3)) * (1 - .6 * eIO(P(t, tZu, 1))) * (1 - eIO(P(t, tZu + .8, 1.5)));
      dots.setAttribute('transform', `translate(${50 * eIO(P(t, tZu, 1)) + 40 * eIO(P(t, tZu + .8, 1.5))},0)`);
    });
    // residue labels (3-letter) under row 1 (fade out when moving)
    const resL = G(g);
    seq.forEach((c, i) => { const [x, y] = r1(i); T(resL, x, y + 40, names[c] + '^{' + (i + 1) + '}', { size: 15, font: F.mono, anchor: 'middle', fill: C.ink2 }); });
    A.fade(resL, tIn + 1.4, .5, tZehn - .4, .4);
    // renin enzyme
    const ren = G(g);
    el('path', { d: 'M -46 -8 C -50 -40, -10 -58, 18 -50 C 48 -42, 58 -10, 44 10 C 34 24, 14 18, 6 6 C 0 -4, -8 -2, -12 8 C -20 22, -42 18, -46 -8Z', fill: C.orange, stroke: C.ink, 'stroke-width': 2 }, ren);
    el('path', { d: 'M -46 -8 C -50 -40, -10 -58, 18 -50 C 48 -42, 58 -10, 44 10 C 34 24, 14 18, 6 6 C 0 -4, -8 -2, -12 8 C -20 22, -42 18, -46 -8Z', fill: 'url(#hInkF)', opacity: .3 }, ren);
    T(ren, 2, -24, 'Renin', { size: 22, weight: 700, anchor: 'middle', fill: C.paper });
    const cutX = 96 + 9.5 * 61;
    A.add(t => { const p = eOut(P(t, tR, 1.0)); const x = lerp(1060, cutX, p), y = 586; ren.setAttribute('transform', `translate(${x},${y})`); ren.style.opacity = sstep(P(t, tR, .3)) * (1 - sstep(P(t, tZehn + .6, .5))); ren.style.display = t < tR ? 'none' : ''; });
    const rsrc = T(g, 1000, 540, 'from the kidney →', { size: 20, font: F.mono, anchor: 'end', fill: C.orange });
    A.fade(rsrc, tR + .2, .4, tZehn + .6, .4);
    // cut marker 1
    const cut1 = G(g);
    el('line', { x1: cutX, y1: 604, x2: cutX, y2: 690, stroke: C.rust, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, cut1);
    T(cut1, cutX, 712, 'Leu^{10} | Val^{11}', { size: 19, font: F.mono, anchor: 'middle', fill: C.rust, halo: 4 });
    A.fade(cut1, WX('c1', 'Angiotensinogen'), .3, tZehn - .3, .3);
    // Ang I label + bracket
    const a1l = G(g);
    el('path', { d: 'M 408 846 L 408 834 L 974 834 L 974 846', fill: 'none', stroke: C.ink, 'stroke-width': 1.4 }, a1l);
    const a1t = T(a1l, 420, 824, 'ANGIOTENSIN I · decapeptide · 1296 Da', { size: 22, weight: 600, fill: C.orange });
    A.fade(a1l, tZehn + .5, .4, tA2 - .1, .2);
    const kaum = G(g);
    T(kaum, 1000, 746, 'barely active', { size: 19, font: F.mono, anchor: 'end', fill: C.ink2 });
    A.fade(kaum, WX('c1', 'kaum'), .4, tA2 - .1, .2);
    // lung
    const lung = Lungs(g, { x: 66, y: 820, s: .98 });
    A.draw(lung, S('c2') - .2, 1.3, { fillAt: .3 });
    const lul = T(g, 70, 1134, 'Lung', { size: 22, font: F.serif, italic: true, fill: C.ink2 });
    A.fade(lul, S('c2'), .5);
    // capillary detail box
    const cb = G(g);
    const BX = 392, BY = 760, BW = 624, BH = 352;
    el('rect', { x: BX, y: BY, width: BW, height: BH, fill: 'rgba(243,238,227,.6)', stroke: C.ink, 'stroke-width': 2 }, cb);
    el('rect', { x: BX, y: BY, width: 296, height: 32, fill: C.ink }, cb);
    T(cb, BX + 12, BY + 23, 'DETAIL B · LUNG CAPILLARY', { size: 18, weight: 600, fill: C.paper, ls: 1.2 });
    // plasma tint
    el('rect', { x: BX + 2, y: BY + 34, width: BW - 4, height: 176, fill: '#F0D9CF', opacity: .45 }, cb);
    T(cb, BX + 14, 952, 'Plasma', { size: 18, font: F.mono, fill: C.ink2 });
    // endothelium
    const ey = 968;
    el('rect', { x: BX + 2, y: ey, width: BW - 4, height: 46, fill: '#EFCFC2' }, cb);
    el('line', { x1: BX, y1: ey, x2: BX + BW, y2: ey, stroke: C.ink, 'stroke-width': 2 }, cb);
    for (let x = BX + 70; x < BX + BW; x += 150) { el('line', { x1: x, y1: ey, x2: x + 10, y2: ey + 46, stroke: C.ink, 'stroke-width': 1 }, cb); el('ellipse', { cx: x + 70, cy: ey + 24, rx: 34, ry: 9, fill: C.ink2 }, cb); }
    el('rect', { x: BX + 2, y: ey + 46, width: BW - 4, height: 7, fill: C.beigeD }, cb);
    el('rect', { x: BX + 2, y: ey + 53, width: BW - 4, height: 12, fill: '#EBD7C2', stroke: C.ink, 'stroke-width': .8 }, cb);
    el('rect', { x: BX + 2, y: ey + 65, width: BW - 4, height: BH - (ey + 65 - BY) - 2, fill: '#DDE6EA' }, cb);
    T(cb, BX + 14, ey + 100, 'alveolar space (air)', { size: 18, font: F.mono, fill: C.ink2 });
    T(cb, BX + 14, ey + 30, 'Endothelium', { size: 18, font: F.mono, fill: C.ink, halo: 4 });
    T(cb, BX + BW - 12, ey + 100, 'basement membrane · type I cell', { size: 15, font: F.mono, anchor: 'end', fill: C.ink2 });
    A.fade(cb, WX('c2', 'Endothelium') - .6, .6);
    // dashed link lung -> box
    const lk = el('path', { d: `M 280 960 L ${BX} ${BY + 40} M 280 990 L ${BX} ${BY + BH - 10}`, stroke: C.ink2, 'stroke-width': 1.1, 'stroke-dasharray': '6 5', fill: 'none' }, g);
    const lsrc = el('circle', { cx: 268, cy: 975, r: 16, fill: 'none', stroke: C.ink, 'stroke-width': 2 }, g);
    A.fade(lk, WX('c2', 'Endothelium') - .3, .5); A.fade(lsrc, WX('c2', 'Endothelium') - .3, .5);
    // ACE molecules
    const aces = [520, 700, 430 + 7.5 * 58].map(x => ACEglyph(g, x, ey, 1.1));
    aces.forEach((a, i) => A.pop(a, WX('c2', 'ACE') + i * .15, .45, [520, 700, 430 + 7.5 * 58][i], ey));
    const acel = G(g); T(acel, 1004, 852, 'ACE (Zn^{2+})', { size: 19, font: F.mono, anchor: 'end', fill: C.ink, halo: 4 }); el('polyline', { points: '1000,860 1000,900 900,930', fill: 'none', stroke: C.ink, 'stroke-width': 1.2 }, acel);
    A.fade(acel, WX('c2', 'ACE') + .4, .4);
    // ACE highlight + cut 2
    const hiAce = aces[2];
    A.add(t => { const p = P(t, tTr - .2, .3) * (1 - P(t, tTr + 1.6, .4)); hiAce.style.filter = p > 0 ? `drop-shadow(0 0 ${(6 * p).toFixed(1)}px rgba(210,122,60,1))` : ''; });
    const cut2 = G(g); const cx2 = 430 + 7.5 * 58;
    el('line', { x1: cx2, y1: 856, x2: cx2, y2: 912, stroke: C.rust, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, cut2);
    T(cut2, cx2 + 4, 818, 'Phe^{8} | His^{9}', { size: 19, font: F.mono, anchor: 'middle', fill: C.rust, halo: 4 });
    A.fade(cut2, tTr - .1, .3, tA2 + .6, .4);
    // Ang II label
    const a2l = G(g);
    el('path', { d: 'M 408 846 L 408 834 L 856 834 L 856 846', fill: 'none', stroke: C.rust, 'stroke-width': 1.6 }, a2l);
    T(a2l, 420, 824, 'ANGIOTENSIN II · octapeptide · 1046 Da', { size: 22, weight: 700, fill: C.rust });
    A.fade(a2l, tA2, .4);
    const stamp = G(g, {});
    el('rect', { x: 0, y: -24, width: 206, height: 40, fill: 'none', stroke: C.rust, 'stroke-width': 3 }, stamp);
    T(stamp, 103, 6, 'ACTIVE', { size: 25, weight: 700, fill: C.rust, anchor: 'middle', ls: 3 });
    stamp.setAttribute('transform', 'translate(800,716) rotate(-4)');
    const stW = G(g); stW.appendChild(stamp);
    A.pop(stW, WX('c3', 'Wirkhormon'), .4, 903, 710);
    g.appendChild(chainG); g.appendChild(cut2); g.appendChild(acel);
    // bradykinin box
    const bk = G(g);
    Box(bk, 64, 1150, 952, 238, { title: 'SIDE REACTION · ACE = KININASE II', th: 36, tsize: 19 });
    A.fade(bk, S('c4') - .1, .5);
    const bseq = 'RPPGFSPFR'.split('');
    const bbeads = bseq.map(c => Bead(g, c, C.rosa, 19));
    const bbonds = bseq.map(() => el('line', { stroke: C.ink, 'stroke-width': 3 }, g));
    bbonds.forEach(b => g.insertBefore(b, bbeads[0]));
    const bACE = ACEglyph(g, 100 + 6.5 * 50, 1336, 1);
    const bmem = el('line', { x1: 80, y1: 1336, x2: 560, y2: 1336, stroke: C.ink, 'stroke-width': 3 }, g);
    A.fade(bmem, S('c4'), .4); A.pop(bACE, S('c4') + .2, .4, 425, 1336);
    const tBaut = WX('c4', 'baut');
    A.add(t => {
      const pos = [];
      bbeads.forEach((b, i) => {
        let x = 100 + i * 50, y = 1240;
        const pc = eIO(P(t, tBaut + .2, .9));
        if (i >= 7) { x += 30 * pc; y += 60 * pc; }
        b.setAttribute('transform', `translate(${x},${y})`);
        let op = sstep(P(t, S('c4') + i * .06, .3)); if (i >= 7) op *= 1 - .7 * sstep(P(t, tBaut + 1, .5));
        b.style.opacity = op; b.style.display = t < S('c4') ? 'none' : '';
        b.circ.setAttribute('fill', t > tBaut + .9 ? C.ink4 : C.rosa);
        pos.push([x, y]);
      });
      bbonds.forEach((l, i) => { if (i >= 8) { l.style.display = 'none'; return; } l.style.display = (i === 6 && t > tBaut + .15) || t < S('c4') ? 'none' : ''; l.setAttribute('x1', pos[i][0]); l.setAttribute('y1', pos[i][1]); l.setAttribute('x2', pos[i + 1][0]); l.setAttribute('y2', pos[i + 1][1]); l.style.opacity = bbeads[i + 1].style.opacity; });
    });
    const bkt = G(g);
    T(bkt, 600, 1226, 'Bradykinin · nonapeptide', { size: 25, weight: 600, fill: C.rosaD });
    T(bkt, 600, 1260, 'widens vessels (B_{2} receptor)', { size: 21, font: F.mono, fill: C.ink2 });
    T(bkt, 600, 1288, '(NO, prostacyclin)', { size: 21, font: F.mono, fill: C.ink2 });
    T(bkt, 600, 1330, 'ACE cuts → inactive fragments', { size: 22, weight: 600, fill: C.ink });
    A.fade(bkt, WX('c4', 'gefäßerweiternde'), .5);
  }
});

// ======================= TAFEL 04: ANG II EFFECTS =======================
function Panel(p, x, y, w, h, n, title, o = {}) {
  const g = G(p);
  el('rect', { x, y, width: w, height: h, fill: 'rgba(243,238,227,.7)', stroke: C.ink, 'stroke-width': 1.8 }, g);
  el('rect', { x, y, width: w, height: 42, fill: o.tfill || C.ink }, g);
  if (n != null) Badge(g, x + 24, y + 21, n, { r: 15, fill: o.bfill || C.rust });
  T(g, x + (n != null ? 48 : 14), y + 29, title, { size: 21, weight: 600, fill: C.paper, ls: 1.2 });
  return g;
}
defScene({
  segs: ['d1', 'd2'], title: 'WHAT ANGIOTENSIN II DOES', sub: 'AT₁ receptor · target organs',
  build(g, A) {
    const tIn = E('c4') + .15;
    // membrane section
    const mem = G(g);
    T(mem, 70, 336, 'OUTSIDE', { size: 17, font: F.mono, fill: C.ink2, ls: 2 });
    T(mem, 70, 548, 'INSIDE', { size: 17, font: F.mono, fill: C.ink2, ls: 2 });
    el('rect', { x: 64, y: 448, width: 952, height: 60, fill: 'url(#lipid)' }, mem);
    el('line', { x1: 64, y1: 448, x2: 1016, y2: 448, stroke: C.ink, 'stroke-width': .8 }, mem);
    el('line', { x1: 64, y1: 508, x2: 1016, y2: 508, stroke: C.ink, 'stroke-width': .8 }, mem);
    T(mem, 1010, 440, 'cell membrane (lipid bilayer)', { size: 16, font: F.mono, anchor: 'end', fill: C.ink2 });
    A.fade(mem, tIn + .2, .6);
    // receptor: 7 helices
    const rc = G(g); const RX = 400;
    const hx = k => RX + (k - 3) * 36;
    // loops
    for (let k = 0; k < 6; k++) {
      const top = k % 2 === 1; const x1 = hx(k), x2 = hx(k + 1), y = top ? 422 : 534;
      el('path', { d: `M ${x1} ${y} C ${x1} ${top ? y - 34 : y + 34}, ${x2} ${top ? y - 34 : y + 34}, ${x2} ${y}`, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, rc);
    }
    el('path', { d: `M ${hx(0)} 422 C ${hx(0)} 380, ${hx(0) - 40} 380, ${hx(0) - 60} 350`, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, rc);
    el('path', { d: `M ${hx(6)} 534 C ${hx(6)} 556, ${hx(6) + 16} 570, ${hx(6) + 34} 578`, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, rc);
    T(rc, hx(0) - 64, 342, 'N', { size: 18, font: F.mono, weight: 600 });
    T(rc, hx(6) + 40, 586, 'C', { size: 18, font: F.mono, weight: 600 });
    for (let k = 0; k < 7; k++) {
      el('rect', { x: hx(k) - 15, y: 416, width: 30, height: 124, rx: 13, fill: k % 2 ? '#D9B48A' : '#E6C9A1', stroke: C.ink, 'stroke-width': 1.8 }, rc);
      el('rect', { x: hx(k) - 15, y: 416, width: 30, height: 124, rx: 13, fill: 'url(#gTube)' }, rc);
      for (let y = 428; y < 535; y += 12) el('line', { x1: hx(k) - 13, y1: y, x2: hx(k) + 13, y2: y + 6, stroke: C.ink, 'stroke-width': .7, opacity: .5 }, rc);
      T(rc, hx(k), 532, String(k + 1), { size: 14, font: F.mono, anchor: 'middle', fill: C.ink2 });
    }
    A.fade(rc, tIn + .4, .6);
    const rlab = MLabel(g, hx(0) - 16, 470, 236, 404, 'AT_{1} receptor', { side: 'L', size: 26, weight: 700 });
    A.fade(rlab, WX('d1', 'AT1-Rezeptor'), .4);
    // Ang II peptide docking
    const pep = G(g); const pb = [];
    for (let i = 0; i < 8; i++) pb.push(Bead(pep, 'DRVYIHPF'[i], '#C2543A', 14));
    const tB = WX('d1', 'bindet');
    A.add(t => {
      const p = eIO(P(t, S('d1') - .2, 1.6));
      pb.forEach((b, i) => {
        const a = Math.PI * (1.05 - i / 7 * 1.1);
        const fx = RX + Math.cos(a) * 54, fy = 400 - Math.sin(a) * 22 + 10;
        const sx = 160 + i * 30, sy = 300;
        b.setAttribute('transform', `translate(${lerp(sx, fx, p)},${lerp(sy, fy, p)})`);
      });
      pep.style.opacity = sstep(P(t, S('d1') - .4, .4));
    });
    const al = T(g, 120, 290, 'Angiotensin II', { size: 22, weight: 700, fill: C.rust });
    A.fade(al, S('d1') - .4, .4);
    // Gq protein
    const gq = G(g);
    el('ellipse', { cx: RX - 30, cy: 600, rx: 46, ry: 28, fill: '#C9D6B6', stroke: C.ink, 'stroke-width': 1.6 }, gq);
    el('ellipse', { cx: RX + 38, cy: 596, rx: 30, ry: 24, fill: '#DCE3C8', stroke: C.ink, 'stroke-width': 1.6 }, gq);
    el('ellipse', { cx: RX + 70, cy: 574, rx: 14, ry: 11, fill: '#E6EAD6', stroke: C.ink, 'stroke-width': 1.4 }, gq);
    T(gq, RX - 30, 608, 'Gα_{q}', { size: 20, anchor: 'middle', weight: 600 });
    T(gq, RX + 38, 603, 'β', { size: 19, anchor: 'middle' }); T(gq, RX + 70, 579, 'γ', { size: 14, anchor: 'middle' });
    A.fade(gq, tB + .3, .5);
    const sig = G(g);
    const sa = Arrow(sig, `M ${RX + 100} 610 L 590 610`, { sw: 2 });
    T(sig, 602, 604, 'PLC → IP_{3} → Ca^{2+} ↑', { size: 23, weight: 600 });
    T(sig, 602, 632, 'contraction · secretion · growth', { size: 18, font: F.mono, fill: C.ink2 });
    A.fade(sig, tB + .7, .5);
    // info box right
    const ib = G(g);
    Box(ib, 640, 282, 376, 128, { title: 'AT₁ RECEPTOR', th: 32, tsize: 18 });
    T(ib, 656, 342, 'G protein-coupled (G_{q})', { size: 22, weight: 500 });
    T(ib, 656, 372, '7 transmembrane helices', { size: 19, font: F.mono, fill: C.ink2 });
    T(ib, 656, 398, 'carries the main effects', { size: 19, font: F.mono, fill: C.ink2 });
    A.fade(ib, WX('d1', 'AT1-Rezeptor') + .2, .5);

    // --- three effect panels ---
    const PY = 668, PH = 718, PW = 306;
    const px = [64, 387, 710];
    // 1: arteriole
    const p1 = Panel(g, px[0], PY, PW, PH, 1, 'ARTERIOLE');
    A.fade(p1, WX('d2', 'Arteriolen') - .3, .5);
    const ac = [px[0] + PW / 2, PY + 210];
    const art = G(p1);
    el('circle', { cx: ac[0], cy: ac[1], r: 118, fill: '#EBDCC0', stroke: C.ink, 'stroke-width': 2 }, art);
    const R2 = RNG(4);
    for (let i = 0; i < 26; i++) { const a = i * 360 / 26; const q0 = pol(ac[0], ac[1], a, 104), q1 = pol(ac[0], ac[1], a + 6, 114); el('path', { d: `M${q0[0]},${q0[1]} Q${pol(ac[0], ac[1], a + 3, 106)} ${q1[0]},${q1[1]}`.replace(/(\d),(\d)/, '$1 $2'), fill: 'none', stroke: C.ochre, 'stroke-width': 1 }, art); }
    const media = el('circle', { cx: ac[0], cy: ac[1], r: 98, fill: '#E9AE9C', stroke: C.ink, 'stroke-width': 1.6 }, art);
    el('circle', { cx: ac[0], cy: ac[1], r: 98, fill: 'url(#hRust)', opacity: .25 }, art);
    const nuc = []; for (let ring = 0; ring < 3; ring++) for (let k = 0; k < 16; k++) { nuc.push([ring, k * 22.5 + ring * 7, el('ellipse', { rx: 7, ry: 2.4, fill: C.rustD, opacity: .8 }, art)]); }
    const endo = el('circle', { cx: ac[0], cy: ac[1], fill: '#F5D9CF', stroke: C.ink, 'stroke-width': 1.2 }, art);
    const lumen = el('circle', { cx: ac[0], cy: ac[1], fill: '#C9705F', stroke: C.ink, 'stroke-width': 1.2 }, art);
    const rbc = []; for (let i = 0; i < 7; i++) rbc.push([R2() * 360, R2() * .7, el('ellipse', { rx: 9, ry: 5.5, fill: '#A84A3B', stroke: C.rustD, 'stroke-width': .6 }, art)]);
    const dimG = G(p1); const dl = el('line', { stroke: C.ink, 'stroke-width': 1.2 }, dimG); const dt = T(dimG, 0, 0, 'r', { size: 22, font: F.mono, weight: 600, anchor: 'middle', halo: 4 });
    const tV = WX('d2', 'verengen');
    A.add(t => {
      const p = eIO(P(t, tV - .1, 1.2));
      const rl = lerp(62, 30, p), re = rl + 7;
      lumen.setAttribute('r', rl); endo.setAttribute('r', re);
      nuc.forEach(([ring, a, e]) => { const f = [.22, .52, .82][ring]; const r = re + f * (98 - re); const q = pol(ac[0], ac[1], a, r); e.setAttribute('cx', q[0]); e.setAttribute('cy', q[1]); e.setAttribute('transform', `rotate(${a + 90} ${q[0]} ${q[1]})`); e.setAttribute('ry', lerp(2.4, 3.6, p)); });
      rbc.forEach(([a, f, e]) => { const q = pol(ac[0], ac[1], a, f * (rl - 8)); e.setAttribute('cx', q[0]); e.setAttribute('cy', q[1]); e.style.opacity = rl > 34 || f < .5 ? 1 : 0; });
      dl.setAttribute('x1', ac[0]); dl.setAttribute('y1', ac[1]); dl.setAttribute('x2', ac[0] + rl); dl.setAttribute('y2', ac[1]);
      dt.setAttribute('transform', `translate(${(ac[0] + rl / 2).toFixed(1)},${(ac[1] - 8).toFixed(1)})`);
    });
    const p1t = G(p1);
    T(p1t, px[0] + 18, PY + 380, 'Vasoconstriction', { size: 29, weight: 700, fill: C.rust });
    T(p1t, px[0] + 18, PY + 418, 'lumen ↓ → resistance ↑', { size: 23, weight: 500 });
    T(p1t, px[0] + 18, PY + 470, 'R ∝ 1/r^{4}', { size: 30, font: F.mono, weight: 500 });
    T(p1t, px[0] + 18, PY + 500, '(Hagen-Poiseuille)', { size: 17, font: F.mono, fill: C.ink2 });
    T(p1t, px[0] + 18, PY + 556, 'half the radius ≈', { size: 21, fill: C.ink2 });
    T(p1t, px[0] + 18, PY + 586, '16 × the resistance', { size: 23, weight: 600 });
    T(p1t, px[0] + 18, PY + 650, 'Tunica media:', { size: 18, font: F.mono, fill: C.ink2 });
    T(p1t, px[0] + 18, PY + 674, 'smooth muscle cells', { size: 18, font: F.mono, fill: C.ink2 });
    A.fade(p1t, tV, .5);
    // 2: adrenal cortex zones
    const p2 = Panel(g, px[1], PY, PW, PH, 2, 'ADRENAL CORTEX');
    A.fade(p2, WX('d2', 'adrenal cortex') - .3, .5);
    const zx = px[1] + 18, zw = 150; let zy = PY + 58;
    const zones = [
      ['Capsula', 16, '#D9CBB4', 'hInk'], ['Zona glomerulosa', 70, '#E7A58F', null], ['Zona fasciculata', 150, '#EED9A8', null], ['Zona reticularis', 60, '#D7A77A', null], ['Medulla', 70, '#C8C9C4', null]];
    const zg = G(p2); const zpos = {};
    zones.forEach(([nm, h, col, hat], i) => {
      el('rect', { x: zx, y: zy, width: zw, height: h, fill: col, stroke: C.ink, 'stroke-width': 1.2 }, zg);
      if (hat) el('rect', { x: zx, y: zy, width: zw, height: h, fill: `url(#${hat})`, opacity: .5 }, zg);
      if (i === 1) { for (let k = 0; k < 5; k++) { const cx = zx + 15 + k * 30; el('path', { d: `M ${cx - 13} ${zy + h - 4} C ${cx - 14} ${zy + 8}, ${cx + 14} ${zy + 8}, ${cx + 13} ${zy + h - 4}`, fill: 'none', stroke: C.rustD, 'stroke-width': 1.3 }, zg); for (let m = 0; m < 3; m++) el('circle', { cx: cx - 6 + m * 6, cy: zy + 30 + (m % 2) * 12, r: 2.4, fill: C.ink2 }, zg); } }
      if (i === 2) { for (let k = 0; k < 6; k++) { const cx = zx + 13 + k * 25; el('line', { x1: cx, y1: zy + 3, x2: cx, y2: zy + h - 3, stroke: C.ochre, 'stroke-width': 1 }, zg); for (let m = 0; m < 7; m++) el('circle', { cx: cx + 6, cy: zy + 12 + m * 20, r: 2.3, fill: C.ink2 }, zg); } }
      if (i === 3) { for (let k = 0; k < 14; k++) el('circle', { cx: zx + 10 + (k % 7) * 22, cy: zy + 16 + Math.floor(k / 7) * 26, r: 7, fill: 'none', stroke: C.rustD, 'stroke-width': 1 }, zg); }
      if (i === 4) { for (let k = 0; k < 12; k++) el('circle', { cx: zx + 12 + (k % 6) * 25, cy: zy + 18 + Math.floor(k / 6) * 30, r: 3, fill: C.ink2 }, zg); }
      zpos[i] = zy + h / 2; zy += h;
    });
    const zlab = G(p2);
    [['Capsula', 0], ['Z. glomerulosa', 1], ['Z. fasciculata', 2], ['Z. reticularis', 3], ['Medulla', 4]].forEach(([nm, i]) => {
      el('line', { x1: zx + zw, y1: zpos[i], x2: zx + zw + 14, y2: zpos[i], stroke: C.ink, 'stroke-width': 1 }, zlab);
      T(zlab, zx + zw + 18, zpos[i] + 6, nm, { size: 17, font: F.serif, italic: true, weight: i === 1 ? 500 : 400, fill: i === 1 ? C.rust : C.ink });
    });
    const zgHi = el('rect', { x: zx - 4, y: PY + 58 + 16 - 2, width: zw + 8, height: 74, fill: 'none', stroke: C.rust, 'stroke-width': 3.5 }, p2);
    const tAl = WX('d2', 'Aldosterone');
    A.fade(zgHi, tAl - .2, .3);
    // aldosterone molecules emitted
    const alds = []; for (let i = 0; i < 4; i++) alds.push(SteroidIcon(p2, .8));
    A.add(t => { alds.forEach((m, i) => { const u = (t - tAl) * .4 - i * .27; if (t < tAl || u < 0) { m.style.opacity = 0; return; } const uu = u % 1.1; const x = zx + 30 + (i % 3) * 45, y = PY + 116 + uu * 250; m.setAttribute('transform', `translate(${x},${y})`); m.style.opacity = Math.min(1, uu * 4) * (uu > .9 ? Math.max(0, (1.1 - uu) * 5) : 1); }); });
    const p2t = G(p2);
    T(p2t, px[1] + 18, PY + 460, 'Aldosterone ↑', { size: 29, weight: 700, fill: C.rust });
    T(p2t, px[1] + 18, PY + 494, 'from the zona glomerulosa', { size: 21, weight: 500 });
    Steroid(p2t, px[1] + 62, PY + 600, 1.25);
    T(p2t, px[1] + 18, PY + 680, 'C_{21}H_{28}O_{5} · 360.4 g/mol', { size: 17, font: F.mono, fill: C.ink2 });
    A.fade(p2t, tAl, .5);
    // 3: hypothalamus / pituitary
    const p3 = Panel(g, px[2], PY, PW, PH, 3, 'HYPOTHALAMUS');
    A.fade(p3, WX('d2', 'Durst') - .4, .5);
    const hx0 = px[2] + PW / 2, hy0 = PY + 70;
    const hyp = G(p3);
    el('path', { d: `M ${hx0 - 130} ${hy0 + 10} C ${hx0 - 80} ${hy0 + 60}, ${hx0 + 80} ${hy0 + 60}, ${hx0 + 130} ${hy0 + 10} L ${hx0 + 130} ${hy0 - 10} L ${hx0 - 130} ${hy0 - 10}Z`, fill: '#E9CDBF', stroke: C.ink, 'stroke-width': 1.8 }, hyp);
    el('path', { d: `M ${hx0 - 130} ${hy0 + 10} C ${hx0 - 80} ${hy0 + 60}, ${hx0 + 80} ${hy0 + 60}, ${hx0 + 130} ${hy0 + 10} L ${hx0 + 130} ${hy0 - 10} L ${hx0 - 130} ${hy0 - 10}Z`, fill: 'url(#stipL)', opacity: .4 }, hyp);
    // nuclei
    el('ellipse', { cx: hx0 - 40, cy: hy0 + 22, rx: 22, ry: 12, fill: '#D49A86', stroke: C.ink, 'stroke-width': 1.2 }, hyp);
    el('ellipse', { cx: hx0 + 30, cy: hy0 + 14, rx: 20, ry: 11, fill: '#D49A86', stroke: C.ink, 'stroke-width': 1.2 }, hyp);
    // stalk + pituitary
    el('path', { d: `M ${hx0 - 14} ${hy0 + 50} C ${hx0 - 10} ${hy0 + 90}, ${hx0 - 4} ${hy0 + 120}, ${hx0} ${hy0 + 150} L ${hx0 + 20} ${hy0 + 150} C ${hx0 + 16} ${hy0 + 120}, ${hx0 + 12} ${hy0 + 90}, ${hx0 + 14} ${hy0 + 50}Z`, fill: '#EBD7C2', stroke: C.ink, 'stroke-width': 1.6 }, hyp);
    el('path', { d: `M ${hx0 - 95} ${hy0 + 210} C ${hx0 - 100} ${hy0 + 160}, ${hx0 - 40} ${hy0 + 140}, ${hx0 + 2} ${hy0 + 148} C ${hx0 + 6} ${hy0 + 190}, ${hx0} ${hy0 + 230}, ${hx0 - 20} ${hy0 + 244} C ${hx0 - 50} ${hy0 + 256}, ${hx0 - 90} ${hy0 + 240}, ${hx0 - 95} ${hy0 + 210}Z`, fill: '#E3A99A', stroke: C.ink, 'stroke-width': 1.8 }, hyp);
    el('path', { d: `M ${hx0 + 2} ${hy0 + 148} C ${hx0 + 50} ${hy0 + 140}, ${hx0 + 92} ${hy0 + 170}, ${hx0 + 88} ${hy0 + 210} C ${hx0 + 84} ${hy0 + 244}, ${hx0 + 30} ${hy0 + 254}, ${hx0 - 20} ${hy0 + 244} C ${hx0} ${hy0 + 230}, ${hx0 + 6} ${hy0 + 190}, ${hx0 + 2} ${hy0 + 148}Z`, fill: '#EEDDB8', stroke: C.ink, 'stroke-width': 1.8 }, hyp);
    // sella turcica bone
    el('path', { d: `M ${hx0 - 130} ${hy0 + 200} C ${hx0 - 120} ${hy0 + 290}, ${hx0 + 120} ${hy0 + 290}, ${hx0 + 130} ${hy0 + 200} L ${hx0 + 130} ${hy0 + 236} C ${hx0 + 110} ${hy0 + 320}, ${hx0 - 110} ${hy0 + 320}, ${hx0 - 130} ${hy0 + 236}Z`, fill: '#E8E1D3', stroke: C.ink, 'stroke-width': 1.6 }, hyp);
    el('path', { d: `M ${hx0 - 130} ${hy0 + 200} C ${hx0 - 120} ${hy0 + 290}, ${hx0 + 120} ${hy0 + 290}, ${hx0 + 130} ${hy0 + 200} L ${hx0 + 130} ${hy0 + 236} C ${hx0 + 110} ${hy0 + 320}, ${hx0 - 110} ${hy0 + 320}, ${hx0 - 130} ${hy0 + 236}Z`, fill: 'url(#xInk)', opacity: .35 }, hyp);
    // axons
    const ax1 = `M ${hx0 - 40} ${hy0 + 30} C ${hx0 - 10} ${hy0 + 80}, ${hx0 + 8} ${hy0 + 120}, ${hx0 + 30} ${hy0 + 190}`;
    const ax2 = `M ${hx0 + 30} ${hy0 + 22} C ${hx0 + 14} ${hy0 + 80}, ${hx0 + 12} ${hy0 + 130}, ${hx0 + 50} ${hy0 + 200}`;
    [ax1, ax2].forEach(d => el('path', { d, fill: 'none', stroke: C.ink2, 'stroke-width': 1.4, 'stroke-dasharray': '1 0' }, hyp));
    const adhS = [samplePath(ax1), samplePath(ax2)];
    const adh = []; for (let i = 0; i < 10; i++) adh.push(el('circle', { r: 3.6, fill: C.blue, stroke: C.ink, 'stroke-width': .6 }, hyp));
    const tAdh = WX('d2', 'ADH-Ausschüttung');
    A.add(t => { adh.forEach((c, i) => { const u = ((t - tAdh) * .5 + i * .1) % 1; const q = adhS[i % 2].at(u); c.setAttribute('cx', q[0]); c.setAttribute('cy', q[1]); c.style.opacity = t > tAdh ? 1 : 0; }); });
    const hl = G(p3);
    T(hl, hx0 + 48, hy0 + 64, 'Hypothalamus', { size: 14.5, font: F.serif, italic: true });
    T(hl, hx0 - 70, hy0 + 296 + 40, 'ant.', { size: 17, font: F.mono, anchor: 'middle', fill: C.ink2 });
    T(hl, hx0 + 60, hy0 + 296 + 40, 'post.', { size: 17, font: F.mono, anchor: 'middle', fill: C.ink2 });
    const p3t = G(p3);
    T(p3t, px[2] + 18, PY + 460, 'Thirst ↑', { size: 29, weight: 700, fill: C.rust });
    T(p3t, px[2] + 18, PY + 504, 'ADH (Vasopressin) ↑', { size: 25, weight: 700, fill: C.blue });
    T(p3t, px[2] + 18, PY + 538, 'from the posterior', { size: 21 });
    T(p3t, px[2] + 18, PY + 564, 'pituitary lobe', { size: 21 });
    T(p3t, px[2] + 18, PY + 616, '→ water reabsorption', { size: 21, weight: 600 });
    T(p3t, px[2] + 18, PY + 642, '   (V_{2} receptor, AQP2)', { size: 19, font: F.mono, fill: C.ink2 });
    A.fade(p3t, WX('d2', 'Durst'), .5);
  }
});

// ======================= TAFEL 05: ALDOSTERONE IN COLLECTING DUCT =======================
defScene({
  segs: ['d3', 'd4', 'd5', 'd6'], title: 'ALDOSTERONE IN THE KIDNEY', sub: 'collecting duct · principal cell · detail C',
  build(g, A) {
    const tIn = E('d2') + .15;
    const LX0 = 64, CX0 = 236, CX1 = 724, IX1 = 856, TOP = 300, BOT = 930;
    const base = G(g);
    // lumen
    el('rect', { x: LX0, y: TOP, width: CX0 - LX0, height: BOT - TOP, fill: C.urine, stroke: C.ink, 'stroke-width': 1.2 }, base);
    T(base, 150, 330, 'LUMEN', { size: 18, font: F.mono, anchor: 'middle', weight: 600, ls: 2 });
    T(base, 150, 352, '(urine)', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    // interstitium + capillary
    el('rect', { x: CX1, y: TOP, width: IX1 - CX1, height: BOT - TOP, fill: '#EFE4CF', stroke: C.ink, 'stroke-width': 1.2 }, base);
    for (let i = 0; i < 14; i++) el('path', { d: `M ${CX1 + 10} ${TOP + 20 + i * 45} q 30 -10 60 4 t 50 -4`, fill: 'none', stroke: C.beigeD, 'stroke-width': 1 }, base);
    el('rect', { x: IX1, y: TOP, width: 1016 - IX1, height: BOT - TOP, fill: '#E5A898', stroke: C.ink, 'stroke-width': 1.2 }, base);
    el('rect', { x: IX1 + 10, y: TOP, width: 1016 - IX1 - 20, height: BOT - TOP, fill: '#D27F6E' }, base);
    for (let i = 0; i < 9; i++) el('ellipse', { cx: IX1 + 40 + (i % 3) * 38, cy: TOP + 60 + i * 66, rx: 14, ry: 8, fill: '#A84A3B', stroke: C.rustD, 'stroke-width': .6 }, base);
    T(base, 936, 330, 'BLOOD', { size: 18, font: F.mono, anchor: 'middle', weight: 600, ls: 2, fill: C.paper });
    T(base, 790, 330, 'interstitium', { size: 15, font: F.mono, anchor: 'middle', fill: C.ink2 });
    // neighbour cells
    el('path', { d: `M ${CX0} ${TOP} L ${CX1} ${TOP} L ${CX1} ${TOP + 26} C ${(CX0 + CX1) / 2} ${TOP + 34}, ${CX0} ${TOP + 30}, ${CX0} ${TOP + 26}Z`, fill: '#EAC4B6', stroke: C.ink, 'stroke-width': 1.4 }, base);
    el('path', { d: `M ${CX0} ${BOT} L ${CX1} ${BOT} L ${CX1} ${BOT - 26} C ${(CX0 + CX1) / 2} ${BOT - 34}, ${CX0} ${BOT - 30}, ${CX0} ${BOT - 26}Z`, fill: '#EAC4B6', stroke: C.ink, 'stroke-width': 1.4 }, base);
    // principal cell
    el('rect', { x: CX0, y: TOP + 44, width: CX1 - CX0, height: BOT - TOP - 88, rx: 22, fill: '#F2D3C8', stroke: C.ink, 'stroke-width': 2.6 }, base);
    el('rect', { x: CX0, y: TOP + 44, width: CX1 - CX0, height: BOT - TOP - 88, rx: 22, fill: 'url(#stipL)', opacity: .25 }, base);
    // tight junctions
    [[CX0, TOP + 44], [CX0, BOT - 44]].forEach(([x, y]) => el('rect', { x: x - 4, y: y - 6, width: 10, height: 12, fill: C.ink }, base));
    // nucleus
    el('ellipse', { cx: 520, cy: 700, rx: 92, ry: 66, fill: '#D9A496', stroke: C.ink, 'stroke-width': 2 }, base);
    el('ellipse', { cx: 520, cy: 700, rx: 92, ry: 66, fill: 'url(#stip)', opacity: .5 }, base);
    el('circle', { cx: 548, cy: 690, r: 13, fill: '#B56F61', stroke: C.ink, 'stroke-width': 1 }, base);
    T(base, 520, 790, 'nucleus', { size: 17, font: F.mono, anchor: 'middle', fill: C.ink2 });
    // mitochondria near basolateral
    for (let i = 0; i < 4; i++) { const y = TOP + 120 + i * 130; el('ellipse', { cx: 676, cy: y, rx: 26, ry: 11, fill: '#E4B7A0', stroke: C.ink, 'stroke-width': 1.1 }, base); el('path', { d: `M ${656} ${y} q 6 -8 12 0 t 12 0 t 12 0 t 6 0`, fill: 'none', stroke: C.ink2, 'stroke-width': .9 }, base); }
    T(base, 480, TOP + 72, 'PRINCIPAL CELL', { size: 19, font: F.mono, anchor: 'middle', weight: 600, ls: 2 });
    T(base, CX0 + 16, TOP + 104, 'apical', { size: 16, font: F.mono, fill: C.ink2 });
    T(base, CX1 - 16, TOP + 104, 'basolateral', { size: 16, font: F.mono, fill: C.ink2, anchor: 'end' });
    A.fade(base, tIn + .2, .6);
    // channels: ENaC (apical), ROMK (apical), AQP2, pump (basolateral)
    const chan = (x, y, col, w = 30, h = 46) => { const c = G(g, { transform: `translate(${x},${y})` }); el('rect', { x: -w / 2, y: -h / 2, width: w / 2 - 3, height: h, rx: 7, fill: col, stroke: C.ink, 'stroke-width': 1.5 }, c); el('rect', { x: 3, y: -h / 2, width: w / 2 - 3, height: h, rx: 7, fill: col, stroke: C.ink, 'stroke-width': 1.5 }, c); return c; };
    const enacY = [420, 520, 610, 830];
    const enac = enacY.map((y, i) => chan(CX0, y, '#E7A35E'));
    enac.forEach((c, i) => { if (i < 2) A.fade(c, tIn + .5, .4); else A.pop(c, WX('d3', 'Natriumkanäle') + (i - 2) * .25, .45, CX0, enacY[i]); });
    const romk = [470, 880].map(y => chan(CX0, y, '#A9BE8A', 24, 36));
    romk.forEach(c => A.fade(c, tIn + .6, .4));
    const aqp = chan(CX0, 690, '#9DB9CC', 26, 40); A.fade(aqp, tIn + .6, .4);
    const pumpY = [520, 760];
    const pumps = pumpY.map(y => { const c = G(g, { transform: `translate(${CX1},${y})` }); el('circle', { r: 27, fill: '#E3BE76', stroke: C.ink, 'stroke-width': 1.8 }, c); el('circle', { r: 27, fill: 'url(#gBall)' }, c); T(c, 0, 6, 'ATP', { size: 15, font: F.mono, weight: 600, anchor: 'middle' }); return c; });
    pumps.forEach((c, i) => A.fade(c, tIn + .6, .4));
    // labels
    const lab = G(g);
    MLabel(lab, CX0 - 16, 420, 104, 400, 'ENaC', { side: 'L', weight: 700, fill: C.orange, color: C.orange, size: 22 });
    MLabel(lab, CX0 - 12, 470, 104, 468, 'ROMK', { side: 'L', weight: 700, fill: C.k, color: C.k, size: 22 });
    MLabel(lab, CX0 - 13, 690, 104, 668, 'AQP2', { side: 'L', weight: 700, fill: C.h2o, color: C.h2o, size: 22 });
    MLabel(lab, CX1 + 28, 520, 790, 400, 'Na^{+}/K^{+}-\nATPase', { side: 'R', weight: 600, size: 19 });
    A.fade(lab, tIn + .9, .5);
    // MR receptor
    const mr = G(g, { transform: 'translate(560,470)' });
    el('path', { d: 'M -40 -10 C -44 -36, -10 -44, 0 -26 C 10 -44, 44 -36, 40 -10 C 38 16, 14 26, 0 26 C -14 26, -38 16, -40 -10Z', fill: '#C6D3B0', stroke: C.ink, 'stroke-width': 1.8 }, mr);
    el('path', { d: 'M -10 -18 C -6 -6, 6 -6, 10 -18', fill: 'none', stroke: C.ink, 'stroke-width': 1.4 }, mr);
    T(mr, 0, 14, 'MR', { size: 18, weight: 700, anchor: 'middle' });
    A.fade(mr, tIn + .7, .4);
    const mrl = T(g, 688, 532, 'mineralocorticoid receptor', { size: 18, font: F.mono, fill: C.ink2, anchor: 'end' });
    A.fade(mrl, tIn + .9, .4, WX('d3', 'collecting duct'), .4);
    // aldosterone path: blood -> MR -> nucleus
    const tAld = WX('d3', 'Aldosterone'), tSam = WX('d3', 'collecting duct');
    const ald = SteroidIcon(g, 1.1);
    A.add(t => {
      const p1 = eIO(P(t, tAld - .3, 1.3)), p2 = eIO(P(t, tSam, 1.0));
      let x = lerp(960, 560, p1), y = lerp(420, 456, p1);
      x = lerp(x, 520, p2); y = lerp(y, 690, p2);
      ald.setAttribute('transform', `translate(${x},${y})`); ald.style.opacity = sstep(P(t, tAld - .5, .3)); ald.style.display = t < tAld - .5 ? 'none' : '';
      mr.setAttribute('transform', `translate(${lerp(560, 520, p2)},${lerp(470, 706, p2)})`);
    });
    const tr = G(g);
    Arrow(tr, 'M 430 720 C 380 740, 330 700, 300 640', { sw: 2.2, color: C.rust });
    T(tr, 300, 600, 'transcription ↑', { size: 22, weight: 700, fill: C.rust, halo: 4 });
    T(tr, 300, 624, 'ENaC · SGK1 · Na^{+}/K^{+}-ATPase', { size: 16, font: F.mono, fill: C.ink2, halo: 4 });
    A.fade(tr, tSam + .8, .5);
    // ion flows
    const naPaths = enacY.map((y, i) => samplePath(`M 120 ${y + (i % 2 ? 10 : -10)} L ${CX0} ${y} C 400 ${y}, 560 ${pumpY[i % 2]}, ${CX1} ${pumpY[i % 2]} L 930 ${pumpY[i % 2] + 20}`));
    const kPaths = [0, 1].map(i => samplePath(`M 930 ${pumpY[i] - 30} L ${CX1} ${pumpY[i]} C 560 ${pumpY[i]}, 400 ${[470, 880][i]}, ${CX0} ${[470, 880][i]} L 110 ${[470, 880][i] + 14}`));
    const h2oPath = samplePath(`M 120 700 L ${CX0} 690 C 400 660, 600 650, ${CX1} 640 L 930 650`);
    const naI = [], kI = [], wI = [];
    for (let i = 0; i < 16; i++) naI.push(Ion(g, 0, 0, 'na', { r: 11 }));
    for (let i = 0; i < 8; i++) kI.push(Ion(g, 0, 0, 'k', { r: 11 }));
    for (let i = 0; i < 6; i++) { const w = G(g); el('path', { d: 'M 0 -11 C 6 -3, 9 2, 9 5 C 9 11, -9 11, -9 5 C -9 2, -6 -3, 0 -11Z', fill: C.h2o, stroke: C.ink, 'stroke-width': .9 }, w); wI.push(w); }
    const tNa = WX('d3', 'Natriumkanäle'), tK = WX('d4', 'Kalium'), tW = WX('d4', 'Wasser');
    A.add(t => {
      const rate = 1 + sstep(P(t, tNa, 1.5));
      naI.forEach((ion, i) => {
        const path = naPaths[i % 4]; const active = (i % 4 < 2) || t > tNa + .3;
        const u = ((t - tAld) * .16 * rate + i * .37) % 1;
        if (t < tAld || !active) { ion.style.opacity = 0; return; }
        const q = path.at(u); ion.setAttribute('transform', `translate(${q[0]},${q[1]})`); ion.style.opacity = Math.min(1, (t - tAld) * 2) * Math.min(1, u * 8, (1 - u) * 8);
      });
      kI.forEach((ion, i) => { const u = ((t - tK) * .17 + i * .25) % 1; if (t < tK - .2) { ion.style.opacity = 0; return; } const q = kPaths[i % 2].at(u); ion.setAttribute('transform', `translate(${q[0]},${q[1]})`); ion.style.opacity = Math.min(1, (t - tK + .2) * 2) * Math.min(1, u * 8, (1 - u) * 8); });
      wI.forEach((w, i) => { const u = ((t - tW) * .15 + i * .17) % 1; if (t < tW) { w.style.opacity = 0; return; } const q = h2oPath.at(u); w.setAttribute('transform', `translate(${q[0]},${q[1]})`); w.style.opacity = Math.min(1, (t - tW) * 2) * Math.min(1, u * 8, (1 - u) * 8); });
    });
    // flow summary tags
    const fsum = G(g);
    const tagbox = (x, y, txt, col) => { el('rect', { x, y, width: 176, height: 40, fill: col, stroke: C.ink, 'stroke-width': 1.4 }, fsum); T(fsum, x + 88, y + 28, txt, { size: 22, weight: 700, fill: C.paper, anchor: 'middle' }); };
    tagbox(840, 860, 'Na^{+} ↑  into blood', C.orange);
    A.fade(fsum, S('d4'), .4);
    const ksum = G(g);
    el('rect', { x: 72, y: 760, width: 156, height: 40, fill: C.k, stroke: C.ink, 'stroke-width': 1.4 }, ksum);
    T(ksum, 150, 788, 'K^{+} → urine', { size: 22, weight: 700, fill: C.paper, anchor: 'middle' });
    A.fade(ksum, tK, .4);
    const wnote = T(g, 480, 918, 'H_{2}O follows by osmosis (AQP2, needs ADH)', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(wnote, tW, .4);
    // --- result panel ---
    const rp = Panel(g, 64, 960, 560, 428, null, 'RESULT · HEMODYNAMICS');
    A.fade(rp, S('d5') - .2, .5);
    const fm = G(rp);
    T(fm, 84, 1048, 'MAP = CO × TPR', { size: 44, font: F.mono, weight: 500 });
    T(fm, 84, 1078, 'mean pressure = cardiac output × peripheral resistance', { size: 15, font: F.mono, fill: C.ink2 });
    const rows = [['Volume', 'Volume ↑ → CO ↑'], ['Gefäßwiderstand', 'Vasoconstriction → TPR ↑'], ['Blood pressure', '⇒ Blood pressure ↑']];
    rows.forEach(([w, s], i) => { const rg = G(rp); T(rg, 84, 1140 + i * 52, s, { size: i === 2 ? 32 : 28, weight: i === 2 ? 700 : 600, fill: i === 2 ? C.rust : C.ink }); A.slide(rg, WX('d5', w), .45, 20, 0); });
    A.fade(fm, S('d5'), .4);
    const bg = Gauge(rp, 520, 1250, 62);
    A.fade(bg, S('d5'), .4);
    A.add(t => { const p = eIO(P(t, WX('d5', 'Volume'), 2.6)); bg.needle.setAttribute('transform', `rotate(${lerp(-200, -10, p)})`); });
    T(rp, 520, 1346, 'BP', { size: 18, font: F.mono, anchor: 'middle', fill: C.ink2 });
    // --- long-term panel ---
    const lp = Panel(g, 640, 960, 376, 428, null, 'LONG TERM · REMODELING');
    A.fade(lp, S('d6') - .2, .5);
    const lv = G(lp); const lc = [828, 1140];
    const outer = el('circle', { cx: lc[0], cy: lc[1], fill: '#C9786A', stroke: C.ink, 'stroke-width': 2 }, lv);
    const outerH = el('circle', { cx: lc[0], cy: lc[1], fill: 'url(#hRust)', opacity: .35 }, lv);
    const inner = el('circle', { cx: lc[0], cy: lc[1], fill: '#F3E5DE', stroke: C.ink, 'stroke-width': 1.6 }, lv);
    const fib = G(lv); const R3 = RNG(9);
    for (let i = 0; i < 9; i++) { const a = R3() * 360, r = 70 + R3() * 18; const q = pol(lc[0], lc[1], a, r); el('path', { d: `M ${q[0] - 9} ${q[1] - 4} q 6 -8 14 -2 t 6 10 q -8 6 -16 2z`, fill: '#EFE6D6', stroke: C.ink, 'stroke-width': .9 }, fib); el('path', { d: `M ${q[0] - 7} ${q[1] - 2} l 12 4 M ${q[0] - 5} ${q[1] + 2} l 10 3`, stroke: C.ink2, 'stroke-width': .8 }, fib); }
    const tF = WX('d6', 'Fibrose');
    A.add(t => { const p = eIO(P(t, S('d6') + .3, 2)); const ro = lerp(92, 104, p), ri = lerp(58, 42, p); outer.setAttribute('r', ro); outerH.setAttribute('r', ro); inner.setAttribute('r', ri); fib.style.opacity = sstep(P(t, tF, .6)); });
    T(lp, 828, 1278, 'left ventricle · short axis', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    const lt = G(lp);
    T(lt, 656, 1316, 'Hypertrophy & fibrosis', { size: 25, weight: 700, fill: C.rust });
    T(lt, 656, 1350, 'heart · vessels · kidneys', { size: 21, weight: 500 });
    A.fade(lt, tF, .5);
  }
});

// ================= helpers for schematic sheets =================
function NodeBox(p, x, y, w, h, txt, o = {}) {
  const g = G(p);
  el('rect', { x, y, width: w, height: h, fill: o.fill || C.paper, stroke: o.stroke || C.ink, 'stroke-width': o.sw || 2 }, g);
  if (o.hatch) el('rect', { x, y, width: w, height: h, fill: `url(#${o.hatch})`, opacity: .22 }, g);
  if (o.bar) el('rect', { x, y, width: 8, height: h, fill: o.bar }, g);
  const tx = x + (o.bar ? 20 : 14);
  T(g, tx, y + (o.sub ? h / 2 - 1 : h / 2 + 9), txt, { size: o.size || 25, weight: 600, fill: o.color || C.ink });
  if (o.sub) T(g, tx, y + h / 2 + 21, o.sub, { size: 16, font: F.mono, fill: C.ink2 });
  g.b = { x, y, w, h };
  return g;
}
function Enzyme(p, cx, cy, rx, ry, txt, col) {
  const g = G(p);
  el('ellipse', { cx, cy, rx, ry, fill: col, stroke: C.ink, 'stroke-width': 1.8 }, g);
  el('ellipse', { cx, cy, rx, ry, fill: 'url(#hInkF)', opacity: .2 }, g);
  T(g, cx, cy + 8, txt, { size: 23, weight: 700, anchor: 'middle', fill: C.paper });
  return g;
}
function DrugTag(p, x, y, n, name, ex, o = {}) {
  const g = G(p); const w = o.w || 270, h = o.h || 68;
  const bg = el('rect', { x, y, width: w, height: h, fill: C.paper, stroke: C.blue, 'stroke-width': 2.4 }, g);
  if (String(n).length > 1) { el('rect', { x: x + 8, y: y + h / 2 - 15, width: 38, height: 30, rx: 15, fill: C.blue }, g); T(g, x + 27, y + h / 2 + 6, String(n), { size: 15, font: F.mono, weight: 600, anchor: 'middle', fill: C.paper }); }
  else Badge(g, x + 26, y + h / 2, n, { r: 16, fill: C.blue });
  const nm = T(g, x + 52, y + 30, name, { size: 25, weight: 700, fill: C.blue });
  T(g, x + 52, y + 54, ex, { size: 16, font: F.mono, fill: C.ink2 });
  g.bg = bg; g.nm = nm;
  return g;
}
function StateBadge(p, x, y) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const r = el('rect', { x: 0, y: 0, width: 36, height: 36, rx: 4, fill: C.blue, stroke: C.ink, 'stroke-width': 1.2 }, g);
  const t = T(g, 18, 28, '↓', { size: 28, weight: 700, anchor: 'middle', fill: C.paper });
  g.r = r; g.t = t; return g;
}
function setState(b, s) {
  if (!s) { b.style.opacity = 0; return; }
  b.style.opacity = 1;
  b.t.textContent = s; b.r.setAttribute('fill', s === '↑' ? C.rust : (s === '↓' ? C.blue : C.ink3));
}
function Stamp(p, x, y, txt, col, o = {}) {
  const g = G(p);
  const w = o.w || (txt.length * 15 + 40);
  const inner = G(g, { transform: `translate(${x},${y}) rotate(${o.rot == null ? -3 : o.rot})` });
  el('rect', { x: -w / 2, y: -22, width: w, height: 44, fill: o.fill || 'rgba(243,238,227,.9)', stroke: col, 'stroke-width': 3.2 }, inner);
  el('rect', { x: -w / 2 + 5, y: -17, width: w - 10, height: 34, fill: 'none', stroke: col, 'stroke-width': 1 }, inner);
  let tx = 0;
  if (o.icon) {
    const ic = G(inner, { transform: `translate(${-w / 2 + 28},0)` }); tx = 14;
    const sp = { fill: 'none', stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    if (o.icon === 'check') el('path', Object.assign({ d: 'M -9 0 L -3 7 L 10 -9' }, sp), ic);
    if (o.icon === 'cross') el('path', Object.assign({ d: 'M -8 -8 L 8 8 M 8 -8 L -8 8' }, sp), ic);
    if (o.icon === 'warn') { el('path', Object.assign({ d: 'M 0 -12 L 12 10 L -12 10 Z' }, sp, { 'stroke-width': 2.6 }), ic); el('path', { d: 'M 0 -4 L 0 3', stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round' }, ic); el('circle', { cx: 0, cy: 7, r: 1.8, fill: col }, ic); }
  }
  T(inner, tx, 9, txt, { size: o.size || 24, weight: 700, anchor: 'middle', fill: col, ls: 2 });
  return g;
}
// flow dots along a set of paths
function FlowDots(p, d, n, col, r = 5) {
  const s = samplePath(d); const dots = [];
  for (let i = 0; i < n; i++) dots.push(el('circle', { r, fill: col, stroke: C.ink, 'stroke-width': .8 }, p));
  return { s, dots, update(t, speed, act) { dots.forEach((c, i) => { const u = ((t * speed + i / n) % 1 + 1) % 1; const q = s.at(u); c.setAttribute('cx', q[0]); c.setAttribute('cy', q[1]); c.style.opacity = act * Math.min(1, u * 6, (1 - u) * 6); }); } };
}

// ======================= TAFEL 06: DRUG TARGETS =======================
defScene({
  segs: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9'], title: 'WHERE THE DRUGS ACT', sub: 'pathway · targets 1–5',
  build(g, A) {
    const tIn = E('d6') + .15;
    const nodes = G(g);
    const N = {};
    N.sym = NodeBox(nodes, 380, 284, 320, 56, 'Sympathetic nerves', { sub: 'β₁ receptor', bar: C.ink });
    N.jg = NodeBox(nodes, 380, 384, 320, 56, 'JG cells (kidney)', { sub: 'Renin release', bar: C.orange });
    N.agt = NodeBox(nodes, 740, 500, 230, 56, 'Angiotensinogen', { sub: 'liver', bar: C.beigeD });
    N.a1 = NodeBox(nodes, 380, 600, 320, 56, 'Angiotensin I', { bar: C.orange });
    N.bk = NodeBox(nodes, 740, 600, 230, 56, 'Bradykinin', { sub: 'widens vessels', bar: C.rosa });
    N.frag = NodeBox(nodes, 740, 784, 230, 56, 'inactive fragments', { size: 23, bar: C.ink4 });
    N.a2 = NodeBox(nodes, 380, 784, 320, 56, 'Angiotensin II', { bar: C.rust });
    N.at1 = NodeBox(nodes, 380, 896, 320, 56, 'AT₁ receptor', { bar: C.rust });
    N.vaso = NodeBox(nodes, 740, 1008, 230, 56, 'Vasoconstriction', { sub: 'Thirst · ADH ↑', bar: C.rust });
    N.aldo = NodeBox(nodes, 380, 1008, 320, 56, 'Aldosterone', { sub: 'adrenal cortex', bar: C.ochre });
    N.mr = NodeBox(nodes, 380, 1120, 320, 56, 'Mineralocorticoid rec.', { sub: 'collecting duct', bar: C.ochre });
    N.ret = NodeBox(nodes, 380, 1232, 320, 56, 'Na^{+}/H₂O retention', { sub: 'K^{+} excretion', bar: C.na });
    N.bp = NodeBox(nodes, 740, 1232, 230, 56, 'Blood pressure', { bar: C.rust, color: C.rust });
    const enz = G(g);
    const eRen = Enzyme(enz, 540, 528, 62, 24, 'Renin', C.orange);
    const eAce1 = Enzyme(enz, 540, 712, 52, 22, 'ACE', C.ochre);
    const eAce2 = Enzyme(enz, 855, 712, 52, 22, 'ACE', C.ochre);
    const con = el('line', { x1: 594, y1: 712, x2: 801, y2: 712, stroke: C.ink2, 'stroke-width': 1.4, 'stroke-dasharray': '2 5' }, enz);
    T(enz, 767, 752, 'same\nenzyme', { size: 15, font: F.mono, anchor: 'middle', fill: C.ink2, halo: 4, lh: 17 });
    const ar = G(g); const AR = {};
    const mk = (k, d, o = {}) => { AR[k] = Arrow(ar, d, Object.assign({ sw: 2 }, o)); AR[k].d = d; };
    mk('a1', 'M540 340 L540 382'); mk('a2', 'M540 440 L540 502'); mk('a3', 'M740 528 L604 528'); mk('a4', 'M540 552 L540 598');
    mk('a5', 'M540 656 L540 688'); mk('a6', 'M540 734 L540 782'); mk('a7', 'M855 656 L855 688'); mk('a8', 'M855 734 L855 782');
    mk('a9', 'M540 840 L540 894'); mk('a10', 'M540 952 L540 1006'); mk('a11', 'M700 924 L855 924 L855 1006'); mk('a12', 'M540 1064 L540 1118');
    mk('a13', 'M540 1176 L540 1230'); mk('a14', 'M700 1260 L738 1260'); mk('a15', 'M855 1064 L855 1230');
    const fb = Arrow(ar, 'M700 800 C 728 800, 724 760, 724 700 L 724 470 C 724 430, 728 424, 702 418', { sw: 1.8, dash: '7 5', color: C.ink2 });
    const fbl = G(ar); el('circle', { cx: 724, cy: 610, r: 13, fill: C.paper, stroke: C.ink2, 'stroke-width': 1.6 }, fbl); T(fbl, 724, 617, '–', { size: 22, weight: 700, anchor: 'middle', fill: C.ink2 });
    A.fade(nodes, tIn + .2, .7); A.fade(enz, tIn + .5, .6); A.fade(ar, tIn + .7, .6);
    const fbt = T(g, 734, 470, 'neg. feedback', { size: 15, font: F.mono, fill: C.ink2, halo: 4 });
    A.fade(fbt, tIn + 1, .5);
    // flows
    const flowG = G(g);
    const order = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9', 'a10', 'a11', 'a12', 'a13', 'a14', 'a15'];
    const flows = {}; order.forEach(k => flows[k] = FlowDots(flowG, AR[k].d, 2, k === 'a7' || k === 'a8' ? C.rosa : C.orange, 4.5));
    // drugs
    const drugs = [
      { k: 'bb', n: 1, name: 'Beta blockers', ex: 'e.g. bisoprolol', y: 280, tx: 380, ty: 312, cue: WX('e2', 'Beta blockers'), win: [S('e2'), S('e3')] },
      { k: 'ali', n: 2, name: 'Aliskiren', ex: 'direct renin inhibitor', y: 494, tx: 476, ty: 528, cue: WX('e3', 'Aliskiren'), win: [S('e3'), S('e4')] },
      { k: 'ace', n: 3, name: 'ACE inhibitors', ex: 'e.g. ramipril', y: 678, tx: 486, ty: 712, cue: WX('e4', 'ACE inhibitors'), win: [S('e4'), S('e6')] },
      { k: 'arb', n: 4, name: 'Sartans (ARB)', ex: 'e.g. candesartan', y: 890, tx: 380, ty: 924, cue: WX('e6', 'Sartans'), win: [S('e6'), S('e9')] },
      { k: 'mra', n: 5, name: 'MRAs', ex: 'e.g. spironolactone', y: 1114, tx: 380, ty: 1148, cue: WX('e9', 'mineralocorticoid receptor antagonists'), win: [S('e9'), 1e9] },
    ];
    drugs.forEach(d => {
      d.tag = DrugTag(g, 64, d.y, d.n, d.name, d.ex);
      A.slide(d.tag, d.cue, .5, -40, 0);
      d.inh = Inhib(g, `M334 ${d.y + 34} L ${d.tx - 4} ${d.ty}`, { sw: 3.2, bar: 18 });
      A.draw(d.inh, d.cue + .35, .5, { fillAt: 0 });
      A.add(t => { const act = t >= d.win[0] && t < d.win[1]; d.tag.bg.setAttribute('fill', act ? C.blueBg : C.paper); d.tag.bg.setAttribute('stroke-width', act ? 3.6 : 2.4); });
    });
    // state badges
    const SB = {}; ['jg', 'a1', 'a2', 'aldo', 'bk', 'bp', 'ret'].forEach(k => { const b = N[k].b; SB[k] = StateBadge(g, b.x + b.w - 46, b.y + 10); SB[k].style.opacity = 0; });
    const tE5 = WX('e5', 'Bradykinin'), tE7 = WX('e7', 'vorhanden'), tE8 = WX('e8', 'Bradykinin');
    const states = (t) => {
      if (t >= S('e9') && t >= WX('e9', 'blockieren') - .2) return { aldo: '↑', ret: '↓', jg: '↑', a2: '↑', bp: '↓' };
      if (t >= S('e9')) return {};
      if (t >= WX('e6', 'blockieren')) { const s = { jg: '↑', a1: '↑', aldo: '↓', bp: '↓' }; if (t >= tE7) s.a2 = '↑'; if (t >= tE8) s.bk = '↔'; return s; }
      if (t >= S('e6')) return {};
      if (t >= WX('e4', 'weniger')) { const s = { jg: '↑', a1: '↑', a2: '↓', aldo: '↓', bp: '↓' }; if (t >= tE5) s.bk = '↑'; return s; }
      if (t >= S('e4')) return {};
      if (t >= WX('e3', 'hemmt')) return { jg: '↑', a1: '↓', a2: '↓', aldo: '↓', bp: '↓' };
      if (t >= S('e3')) return {};
      if (t >= WX('e2', 'drosseln')) return { jg: '↓', a1: '↓', a2: '↓', aldo: '↓', bp: '↓' };
      return {};
    };
    const blocked = {
      bb: { a2: .35, a4: .35, a6: .35, a9: .35, a10: .35, a11: .35, a12: .35, a13: .35, a14: .35, a15: .35 },
      ali: { a4: .15, a6: .15, a9: .15, a10: .15, a11: .15, a12: .15, a13: .15, a14: .15, a15: .15 },
      ace: { a6: .15, a8: 0, a9: .15, a10: .15, a11: .15, a12: .15, a13: .15, a14: .15, a15: .15 },
      arb: { a10: .1, a11: .1, a12: .1, a13: .1, a14: .1, a15: .1 },
      mra: { a13: .1, a14: .1 },
    };
    A.add(t => {
      const st = states(t);
      Object.keys(SB).forEach(k => setState(SB[k], st[k]));
      let cur = null; drugs.forEach(d => { if (t >= d.cue + .3 && t < d.win[1]) cur = d.k; });
      const act0 = sstep(P(t, tIn + 1, .6));
      order.forEach(k => { const f = cur && blocked[cur][k] != null ? blocked[cur][k] : 1; flows[k].update(t, .55, act0 * f); });
    });
    // cough notes
    const n1 = G(g);
    el('rect', { x: 736, y: 858, width: 234, height: 122, fill: 'rgba(250,232,226,.95)', stroke: C.red, 'stroke-width': 2 }, n1);
    T(n1, 752, 890, 'Bradykinin ↑ →', { size: 22, weight: 700, fill: C.red });
    T(n1, 752, 920, 'dry cough', { size: 21, weight: 600 });
    T(n1, 752, 944, '(common)', { size: 16, font: F.mono, fill: C.ink2 });
    T(n1, 752, 968, 'angioedema (rare)', { size: 19, weight: 600, fill: C.red });
    A.fade(n1, WX('e5', 'Reizhusten'), .4, S('e6'), .4);
    const n2 = G(g);
    el('rect', { x: 736, y: 858, width: 234, height: 122, fill: 'rgba(221,231,238,.95)', stroke: C.blue, 'stroke-width': 2 }, n2);
    T(n2, 752, 892, 'Sartans:', { size: 22, weight: 700, fill: C.blue });
    T(n2, 752, 922, 'bradykinin unchanged', { size: 20, weight: 600 });
    T(n2, 752, 952, '→ cough is rare', { size: 21, weight: 600 });
    A.fade(n2, tE8, .4, S('e9'), .4);
    // legend
    const lg = G(g);
    el('rect', { x: 64, y: 1214, width: 290, height: 170, fill: 'rgba(243,238,227,.9)', stroke: C.ink, 'stroke-width': 1.2 }, lg);
    T(lg, 78, 1240, 'KEY', { size: 16, font: F.mono, weight: 600, ls: 2 });
    Inhib(lg, 'M80 1268 L120 1268', { sw: 3, bar: 12 }); T(lg, 134, 1275, 'blocked', { size: 19 });
    const l1 = StateBadge(lg, 80, 1290); setState(l1, '↑'); l1.setAttribute('transform', 'translate(80,1290) scale(.7)');
    const l2 = StateBadge(lg, 108, 1290); setState(l2, '↓'); l2.setAttribute('transform', 'translate(108,1290) scale(.7)');
    T(lg, 140, 1310, 'level / activity', { size: 19 });
    el('circle', { cx: 92, cy: 1352, r: 11, fill: C.paper, stroke: C.ink2, 'stroke-width': 1.5 }, lg); T(lg, 92, 1358, '–', { size: 19, weight: 700, anchor: 'middle', fill: C.ink2 });
    T(lg, 112, 1359, 'neg. feedback', { size: 19 });
    A.fade(lg, tIn + 1.2, .5);
  }
});

// ======================= TAFEL 07: DIURETICS IN THE NEPHRON =======================
function CellDetail(p, y, o) {
  const g = G(p); const X0 = 620, X1 = 1016, H = 286;
  el('rect', { x: X0, y, width: X1 - X0, height: H, fill: 'rgba(243,238,227,.92)', stroke: C.ink, 'stroke-width': 1.8 }, g);
  el('rect', { x: X0, y, width: X1 - X0, height: 36, fill: C.blue }, g);
  Badge(g, X0 + 20, y + 18, o.n, { r: 14, fill: C.paper, color: C.blue });
  T(g, X0 + 42, y + 26, o.title, { size: 20, weight: 700, fill: C.paper, ls: 1 });
  const dy = y + 42, dh = 136;
  el('rect', { x: X0 + 2, y: dy, width: 96, height: dh, fill: C.urine }, g);
  el('rect', { x: X0 + 98, y: dy, width: 184, height: dh, rx: 10, fill: '#F2D3C8', stroke: C.ink, 'stroke-width': 2 }, g);
  el('rect', { x: X0 + 282, y: dy, width: X1 - X0 - 284, height: dh, fill: '#EFE4CF' }, g);
  el('ellipse', { cx: X0 + 200, cy: dy + 92, rx: 32, ry: 20, fill: '#D9A496', stroke: C.ink, 'stroke-width': 1.4 }, g);
  T(g, X0 + 10, dy + 18, 'Lumen', { size: 14, font: F.mono, fill: C.ink2 });
  T(g, X0 + 372, dy + 18, 'Blood', { size: 14, font: F.mono, fill: C.ink2, anchor: 'end' });
  const tr = G(g, { transform: `translate(${X0 + 98},${dy + 50})` });
  el('rect', { x: -15, y: -28, width: 30, height: 56, rx: 13, fill: o.tcol || '#E7A35E', stroke: C.ink, 'stroke-width': 1.8 }, tr);
  el('rect', { x: -15, y: -28, width: 30, height: 56, rx: 13, fill: 'url(#gTube)' }, tr);
  T(g, X0 + 124, dy + 20, o.tname, { size: 17, weight: 700, fill: C.ink });
  const pm = G(g, { transform: `translate(${X0 + 282},${dy + 50})` });
  el('circle', { r: 17, fill: '#E3BE76', stroke: C.ink, 'stroke-width': 1.5 }, pm); T(pm, 0, 5, 'ATP', { size: 11, font: F.mono, anchor: 'middle', weight: 600 });
  o.lines.forEach((l, i) => T(g, X0 + 14, y + 206 + i * 28, l[0], { size: l[1] || 20, weight: l[2] || 500, fill: l[3] || C.ink, font: l[4] }));
  g.X0 = X0; g.dy = dy; g.tr = tr;
  return g;
}
defScene({
  segs: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7'], title: 'DIURETICS IN THE NEPHRON', sub: 'transporters · targets 6–8',
  build(g, A) {
    const tIn = E('e9') + .15;
    // cortex / medulla zones
    const zn = G(g);
    el('rect', { x: 64, y: 270, width: 540, height: 490, fill: '#EBCFC3', opacity: .35 }, zn);
    el('rect', { x: 64, y: 760, width: 540, height: 630, fill: '#D69B8C', opacity: .22 }, zn);
    el('line', { x1: 64, y1: 760, x2: 604, y2: 760, stroke: C.ink2, 'stroke-width': 1.4, 'stroke-dasharray': '10 6' }, zn);
    T(zn, 76, 748, 'CORTEX', { size: 17, font: F.mono, fill: C.ink2, ls: 1 });
    T(zn, 76, 786, 'MEDULLA', { size: 17, font: F.mono, fill: C.ink2, ls: 1 });
    A.fade(zn, tIn + .2, .5);
    const neph = G(g);
    // glomerulus with vascular pole on top
    const gc = [220, 420];
    Tube(neph, 'M 76 318 C 130 318, 190 322, 206 364', { w: 14, l: 6 });
    Tube(neph, 'M 232 364 C 240 330, 252 300, 292 288', { w: 11, l: 4 });
    el('circle', { cx: gc[0], cy: gc[1], r: 58, fill: '#EAD9BF', stroke: C.ink, 'stroke-width': 2 }, neph);
    el('circle', { cx: gc[0], cy: gc[1], r: 50, fill: C.urine, stroke: C.ink, 'stroke-width': 1.2 }, neph);
    const R = RNG(5);
    for (let i = 0; i < 9; i++) { const q = pol(gc[0], gc[1] + 2, i * 40, 16 + R() * 16); const rot = R() * 180; el('ellipse', { cx: q[0], cy: q[1], rx: 16, ry: 9, fill: 'none', stroke: C.ink, 'stroke-width': 7.5, transform: `rotate(${rot} ${q[0]} ${q[1]})` }, neph); el('ellipse', { cx: q[0], cy: q[1], rx: 16, ry: 9, fill: 'none', stroke: '#D8897A', 'stroke-width': 5, transform: `rotate(${rot} ${q[0]} ${q[1]})` }, neph); }
    const SEGS = {
      pt: 'M 220 478 C 220 512, 160 510, 150 546 C 140 584, 200 600, 236 580 C 272 560, 300 574, 300 612 L 300 760',
      tdl: 'M 300 760 L 300 1290 C 300 1340, 390 1340, 390 1290',
      tal_thin: 'M 390 1290 L 390 1060',
      tal: 'M 390 1060 L 390 452 C 390 404, 344 378, 258 372',
      dct: 'M 258 372 C 270 346, 300 334, 330 340 C 366 347, 384 310, 422 304 C 458 298, 470 326, 500 322 C 530 318, 548 300, 578 300',
      cd: 'M 578 300 L 578 1340',
    };
    const segStyle = { pt: [30, 12, '#EDD3BE'], tdl: [14, 7, '#F2DFD3'], tal_thin: [14, 7, '#F2DFD3'], tal: [24, 10, '#E3BBA8'], dct: [24, 10, '#E8C8B6'], cd: [36, 16, '#EAD2BE'] };
    ['cd', 'pt', 'tdl', 'tal_thin', 'tal', 'dct'].forEach(k => { const [w, l, wall] = segStyle[k]; Tube(neph, SEGS[k], { w, l, wall, lumen: C.urine }); });
    el('path', { d: 'M 560 1340 L 596 1340', stroke: C.ink, 'stroke-width': 2 }, neph);
    el('circle', { cx: 258, cy: 372, r: 7, fill: C.rust, stroke: C.ink, 'stroke-width': 1 }, neph);
    A.draw(neph, tIn + .3, 2.4, { fillAt: 0 });
    // segment labels
    const sl = G(g);
    const lab = (x, y, s, o = {}) => T(sl, x, y, s, Object.assign({ size: 19, font: F.mono, fill: C.ink2, halo: 4 }, o));
    lab(70, 470, 'Glomerulus', { size: 17 });
    lab(80, 652, 'prox. tubule'); lab(80, 676, '≈ 65% Na^{+}', { fill: C.ink, weight: 600 });
    lab(412, 404, 'dist. tubule', { size: 17 }); lab(412, 428, '≈ 5–10%', { fill: C.ink, weight: 600 });
    lab(412, 600, 'TAL', { weight: 600, fill: C.ink }); lab(412, 624, '≈ 25%', { weight: 600, fill: C.ink });
    lab(286, 1040, 'loop of', { anchor: 'end' }); lab(286, 1064, 'Henle', { anchor: 'end' });
    lab(598, 1374, 'collecting duct ≈ 2–5%', { anchor: 'end', size: 17 });
    A.fade(sl, tIn + 1.8, .6);
    // highlight overlays per segment (under the tubes)
    const hl = G(g);
    const HL = { tal: el('path', { d: SEGS.tal, fill: 'none', stroke: C.blue, 'stroke-width': 40, opacity: 0, 'stroke-linecap': 'round' }, hl), dct: el('path', { d: SEGS.dct, fill: 'none', stroke: C.blue, 'stroke-width': 40, opacity: 0, 'stroke-linecap': 'round' }, hl), cd: el('path', { d: 'M 578 820 L 578 1340', fill: 'none', stroke: C.blue, 'stroke-width': 52, opacity: 0 }, hl) };
    g.insertBefore(hl, neph);
    // filtrate flow
    const flowD = [SEGS.pt, SEGS.tdl, SEGS.tal_thin, SEGS.tal, SEGS.dct].join(' ').replace(/M /g, 'L ').replace(/^L /, 'M ');
    const fl = G(g); const flow = FlowDots(fl, flowD, 22, C.na, 5);
    const cdFlow = FlowDots(fl, 'M 578 300 L 578 1340', 7, C.na, 5);
    // detail boxes
    const tF2 = WX('f2', 'Loop diuretics'), tF4 = WX('f4', 'Thiazides'), tF5 = WX('f5', 'Kaliumsparende');
    const tB2 = WX('f2', 'hemmen'), tB4 = WX('f4', 'hemmen'), tB5 = WX('f5', 'blockieren');
    const D1 = CellDetail(g, 284, { n: 6, title: 'LOOP DIURETICS', tname: 'NKCC2', lines: [['thick ascending limb', 19, 600], ['Na^{+}-K^{+}-2Cl^{–} cotransporter', 17, 400, C.ink2, F.mono], ['furosemide, torsemide', 20, 700, C.blue]] });
    const D2 = CellDetail(g, 584, { n: 7, title: 'THIAZIDES', tname: 'NCC', tcol: '#E9B86E', lines: [['distal tubule', 19, 600], ['Na^{+}-Cl^{–} cotransporter', 17, 400, C.ink2, F.mono], ['HCTZ, chlorthalidone, indapamide', 20, 700, C.blue]] });
    const D3 = CellDetail(g, 884, { n: 8, title: 'POTASSIUM-SPARING DIURETICS', tname: 'ENaC', tcol: '#E7A35E', lines: [['collecting duct (principal cell)', 19, 600], ['epithelial Na^{+} channel', 17, 400, C.ink2, F.mono], ['amiloride, triamterene', 20, 700, C.blue]] });
    A.slide(D1, tF2, .5, 40, 0); A.slide(D2, tF4, .5, 40, 0); A.slide(D3, tF5, .5, 40, 0);
    // K+ secretion via ROMK in the collecting-duct cell (drawn before the ions)
    const romk = G(D3, { transform: `translate(${D3.X0 + 98},${D3.dy + 112})` }); el('rect', { x: -9, y: -14, width: 18, height: 28, rx: 8, fill: '#A9BE8A', stroke: C.ink, 'stroke-width': 1.4 }, romk);
    T(D3, D3.X0 + 114, D3.dy + 128, 'ROMK', { size: 13, font: F.mono, fill: C.k, weight: 600 });
    const D3k = []; for (let i = 0; i < 3; i++) D3k.push(Ion(D3, 0, 0, 'k', { r: 9 }));
    const kPath = samplePath(`M ${D3.X0 + 330} ${D3.dy + 112} L ${D3.X0 + 200} ${D3.dy + 116} L ${D3.X0 + 98} ${D3.dy + 112} L ${D3.X0 + 76} ${D3.dy + 106}`);
    const det = [[D1, tB2, ['na', 'k', 'cl']], [D2, tB4, ['na', 'cl']], [D3, tB5, ['na']]];
    const detIons = det.map(([D, tb, kinds]) => {
      const X0 = D.X0, dy = D.dy;
      const inPath = samplePath(`M ${X0 + 20} ${dy + 50} L ${X0 + 98} ${dy + 50} C ${X0 + 170} ${dy + 50}, ${X0 + 220} ${dy + 50}, ${X0 + 282} ${dy + 50} L ${X0 + 380} ${dy + 50}`);
      const urPath = samplePath(`M ${X0 + 24} ${dy + 34} L ${X0 + 40} ${dy + 84}`);
      const ions = []; for (let i = 0; i < 6; i++) ions.push(Ion(D, 0, 0, kinds[i % kinds.length], { r: 9 }));
      const pill = G(D); el('rect', { x: X0 + 8, y: dy + 100, width: 64, height: 26, rx: 13, fill: C.blue, stroke: C.ink, 'stroke-width': 1.2 }, pill); el('rect', { x: X0 + 40, y: dy + 100, width: 32, height: 26, fill: C.blueL, stroke: C.ink, 'stroke-width': 1.2 }, pill); el('rect', { x: X0 + 8, y: dy + 100, width: 64, height: 26, rx: 13, fill: 'none', stroke: C.ink, 'stroke-width': 1.2 }, pill);
      const inh = Inhib(D, `M ${X0 + 56} ${dy + 100} L ${X0 + 80} ${dy + 66}`, { sw: 3, bar: 12 });
      A.pop(pill, tb, .4, X0 + 40, dy + 113); A.draw(inh, tb + .25, .4, { fillAt: 0 });
      const xmark = G(D); el('path', { d: `M ${X0 + 86} ${dy + 22} l 24 24 M ${X0 + 110} ${dy + 22} l -24 24`, stroke: C.red, 'stroke-width': 4, 'stroke-linecap': 'round' }, xmark);
      A.fade(xmark, tb + .5, .3);
      return { ions, inPath, urPath, tb };
    });
    A.add(t => {
      const act = sstep(P(t, tIn + 1.6, .6));
      HL.tal.setAttribute('opacity', (.3 * sstep(P(t, tF2, .4)) * (1 - sstep(P(t, tF4, .4)))).toFixed(3));
      HL.dct.setAttribute('opacity', (.3 * sstep(P(t, tF4, .4)) * (1 - sstep(P(t, tF5, .4)))).toFixed(3));
      HL.cd.setAttribute('opacity', (.24 * sstep(P(t, tF5, .4)) * (1 - sstep(P(t, S('f6'), .4)))).toFixed(3));
      flow.update(t, .05, act); cdFlow.update(t, .09 + .05 * sstep(P(t, tB2, 1)), act);
      detIons.forEach(({ ions, inPath, urPath, tb }) => {
        const blocked = t > tb + .4;
        ions.forEach((ion, i) => {
          const u = ((t * .28 + i / ions.length) % 1);
          const q = blocked ? urPath.at(u) : inPath.at(u);
          ion.setAttribute('transform', `translate(${q[0] + (blocked ? (i % 3) * 14 : 0)},${q[1] + (blocked ? 0 : ((i % 3) - 1) * 9)})`);
          ion.style.opacity = Math.min(1, u * 6, (1 - u) * 6);
        });
      });
      const kAct = t < tB5 + .4 ? 1 : .15;
      D3k.forEach((ion, i) => { const u = (t * .25 + i / 3) % 1; const q = kPath.at(u); ion.setAttribute('transform', `translate(${q[0]},${q[1]})`); ion.style.opacity = kAct * Math.min(1, u * 6, (1 - u) * 6); });
    });
    // "strongest" tag next to the TAL label
    const sn = G(g);
    el('rect', { x: 410, y: 642, width: 132, height: 62, fill: C.blueBg, stroke: C.blue, 'stroke-width': 2.4 }, sn);
    T(sn, 476, 668, 'STRONGEST', { size: 19, weight: 700, anchor: 'middle', fill: C.blue, ls: 1.5 });
    T(sn, 476, 692, 'EFFECT', { size: 19, weight: 700, anchor: 'middle', fill: C.blue, ls: 1.5 });
    A.pop(sn, S('f3'), .4, 476, 673);
    // numbered badges on the nephron
    [[390, 860, tF2, 6], [422, 304, tF4, 7], [578, 1000, tF5, 8]].forEach(([x, y, tc, n]) => { const bg = Badge(g, x, y, n, { r: 17, fill: C.blue, stroke: C.paper }); A.pop(bg, tc + .2, .4, x, y); });
    // comparison chart: share of filtered Na+ reabsorbed per segment
    const bc = G(g);
    el('rect', { x: 76, y: 1096, width: 206, height: 238, fill: 'rgba(243,238,227,.92)', stroke: C.ink, 'stroke-width': 1.4 }, bc);
    T(bc, 88, 1122, 'Na^{+} REABSORPTION', { size: 16, font: F.mono, weight: 600, ls: 1 });
    T(bc, 88, 1142, '% of filtrate', { size: 14, font: F.mono, fill: C.ink2 });
    const rowsB = [['PT', 65, 65, null], ['TAL', 25, 25, 6], ['DCT', 5, 10, 7], ['CD', 2, 5, 8]];
    const k = 1.5, bx = 128;
    const barEls = rowsB.map(([nm, v0, v1, n], i) => {
      const y = 1162 + i * 42;
      T(bc, 88, y + 18, nm, { size: 15, font: F.mono, weight: 600 });
      const r0 = el('rect', { x: bx, y, width: v0 * k, height: 22, fill: n ? C.blueL : C.ink4, stroke: C.ink, 'stroke-width': 1 }, bc);
      if (v1 > v0) el('rect', { x: bx + v0 * k, y, width: (v1 - v0) * k, height: 22, fill: 'url(#hInk)', stroke: C.ink, 'stroke-width': 1 }, bc);
      T(bc, bx + v1 * k + 6, y + 17, v1 > v0 ? `${v0}–${v1}` : `${v0}`, { size: 14, font: F.mono, fill: C.ink2 });
      return [r0, n];
    });
    A.fade(bc, S('f1') + .6, .5);
    A.add(t => { barEls.forEach(([r, n]) => { const on = (n === 6 && t >= tF2 && t < tF4) || (n === 7 && t >= tF4 && t < tF5) || (n === 8 && t >= tF5 && t < S('f6')); r.setAttribute('fill', on ? C.blue : (n ? C.blueL : C.ink4)); }); });
    // consequences box
    const fx = G(g);
    el('rect', { x: 620, y: 1186, width: 396, height: 200, fill: 'rgba(243,238,227,.95)', stroke: C.ink, 'stroke-width': 1.8 }, fx);
    el('rect', { x: 620, y: 1186, width: 396, height: 34, fill: C.ink }, fx);
    T(fx, 634, 1210, 'EFFECTS', { size: 19, weight: 700, fill: C.paper, ls: 2 });
    A.fade(fx, S('f6') - .3, .4);
    const c1 = T(g, 634, 1254, 'Na^{+} & H_{2}O excretion ↑', { size: 22, weight: 600 }); A.fade(c1, S('f6') - .1, .4);
    const c2 = G(g); T(c2, 634, 1290, 'K^{+} loss ↑', { size: 23, weight: 700, fill: C.red }); T(c2, 634, 1314, 'loop & thiazide → low potassium', { size: 16, font: F.mono, fill: C.ink2 }); A.fade(c2, WX('f6', 'Kaliumverlust'), .4);
    const c3 = G(g); T(c3, 634, 1352, 'Volume ↓ → Renin ↑ → RAAS ↑', { size: 23, weight: 700, fill: C.orange }); T(c3, 634, 1376, 'reflex counter-response', { size: 16, font: F.mono, fill: C.ink2 }); A.fade(c3, WX('f7', 'Volumenverlust'), .4);
  }
});

// ======================= TAFEL 08: COMBINATIONS I =======================
function Card(p, y, h, letter, title) {
  const g = G(p);
  el('rect', { x: 64, y, width: 952, height: h, fill: 'rgba(243,238,227,.9)', stroke: C.ink, 'stroke-width': 2 }, g);
  el('rect', { x: 64, y, width: 952, height: 44, fill: C.ink }, g);
  el('rect', { x: 64, y, width: 50, height: 44, fill: C.rust }, g);
  T(g, 89, y + 33, letter, { size: 28, weight: 700, anchor: 'middle', fill: C.paper });
  T(g, 128, y + 31, title, { size: 22, weight: 700, fill: C.paper, ls: 1 });
  return g;
}
defScene({
  segs: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6'], title: 'COMBINATIONS I', sub: 'synergy vs. dual RAS blockade',
  build(g, A) {
    const tIn = E('f7') + .15;
    // ---- card A
    const cA = Card(g, 272, 560, 'A', 'RAS BLOCKER + THIAZIDE');
    A.fade(cA, tIn + .2, .5);
    const nA = G(g);
    const b = (x, y, w, txt, sub, col, o = {}) => NodeBox(nA, x, y, w, 58, txt, Object.assign({ sub, bar: col, size: 22 }, o));
    const th = b(84, 340, 186, 'Thiazide', 'Diuretic', C.blue, { color: C.blue });
    const nl = b(300, 340, 200, 'Na^{+}/H₂O loss', 'natriuresis', C.na);
    const vl = b(530, 340, 170, 'Volume ↓', 'BP ↓', C.blue);
    const rn = b(530, 470, 170, 'Renin ↑', 'by reflex', C.orange);
    const ag = b(300, 470, 200, 'Ang II ↑ · Aldo ↑', 'RAAS activated', C.rust);
    const gr = b(84, 470, 186, 'BP ↑ again', 'counter-response', C.rust);
    const arA = G(g);
    Arrow(arA, 'M270 369 L298 369', { sw: 2 }); Arrow(arA, 'M500 369 L528 369', { sw: 2 });
    Arrow(arA, 'M615 398 L615 468', { sw: 2, color: C.orange }); Arrow(arA, 'M530 499 L502 499', { sw: 2, color: C.orange }); Arrow(arA, 'M300 499 L272 499', { sw: 2, color: C.orange });
    A.fade(arA, S('g2') - .2, .4);
    A.fade(th, WX('g1', 'Diuretics'), .4);
    [nl, vl].forEach((n, i) => A.fade(n, WX('g2', 'Diuretic') + i * .15, .3));
    [rn, ag, gr].forEach((n, i) => A.fade(n, WX('g2', 'RAAS') + i * .2, .3));
    // RAS blocker tag + inhibition onto Ang II
    const rb = DrugTag(g, 300, 586, '3·4', 'RAS blocker', 'ACE-I or sartan', { w: 250, h: 64 });
    const rbi = Inhib(g, 'M400 586 L400 532', { sw: 3.4, bar: 18 });
    const tGeg = WX('g2', 'counter-response');
    A.slide(rb, WX('g1', 'RAS blocker'), .5, 0, 30); A.draw(rbi, WX('g2', 'blockiert'), .4, { fillAt: 0 });
    const xg = G(g); el('path', { d: 'M 92 474 L 262 524', stroke: C.blue, 'stroke-width': 4, 'stroke-linecap': 'round' }, xg); el('path', { d: 'M 92 524 L 262 474', stroke: C.blue, 'stroke-width': 4, 'stroke-linecap': 'round' }, xg);
    A.fade(xg, tGeg, .4, null, .4, .8);
    A.add(t => { gr.style.opacity = t >= tGeg ? (1 - .5 * sstep(P(t, tGeg, .5))).toFixed(3) : gr.style.opacity; });
    // potassium balance
    const kb = G(g); const pv = [858, 474], BL = 96;
    T(kb, pv[0], 358, 'POTASSIUM BALANCE', { size: 18, font: F.mono, weight: 600, anchor: 'middle', ls: 2 });
    el('path', { d: `M ${pv[0] - 22} 604 L ${pv[0]} ${pv[1]} L ${pv[0] + 22} 604 Z`, fill: C.beigeD, stroke: C.ink, 'stroke-width': 2 }, kb);
    el('rect', { x: pv[0] - 62, y: 604, width: 124, height: 12, fill: C.ink }, kb);
    const beam = G(kb);
    el('rect', { x: pv[0] - BL - 8, y: pv[1] - 4, width: 2 * BL + 16, height: 8, fill: C.ink2, stroke: C.ink, 'stroke-width': 1 }, beam);
    const panL = G(beam), panR = G(beam);
    [[panL, -BL, 'Thiazide', 'K^{+} ↓', C.blue], [panR, BL, 'RAS blocker', 'K^{+} ↑', C.rust]].forEach(([pg, dx, nm, kk, col]) => {
      const ax = pv[0] + dx;
      el('line', { x1: ax, y1: pv[1], x2: ax - 28, y2: pv[1] + 56, stroke: C.ink, 'stroke-width': 1.2 }, pg);
      el('line', { x1: ax, y1: pv[1], x2: ax + 28, y2: pv[1] + 56, stroke: C.ink, 'stroke-width': 1.2 }, pg);
      el('path', { d: `M ${ax - 38} ${pv[1] + 56} Q ${ax} ${pv[1] + 80} ${ax + 38} ${pv[1] + 56}Z`, fill: C.beige, stroke: C.ink, 'stroke-width': 1.6 }, pg);
      T(pg, ax, pv[1] - 40, kk, { size: 26, weight: 700, anchor: 'middle', fill: col });
      T(pg, ax, pv[1] - 16, nm, { size: 15, font: F.mono, anchor: 'middle', fill: C.ink2 });
    });
    el('circle', { cx: pv[0], cy: pv[1], r: 6, fill: C.ink }, kb);
    A.fade(kb, WX('g2', 'Kaliumverlust') - .6, .5);
    const tK = WX('g2', 'Kaliumverlust');
    A.add(t => { const p = eIO(P(t, tK, 1.4)); const ang = lerp(-14, -4, p); beam.setAttribute('transform', `rotate(${ang} ${pv[0]} ${pv[1]})`); panL.setAttribute('transform', `rotate(${-ang} ${pv[0] - BL} ${pv[1]})`); panR.setAttribute('transform', `rotate(${-ang} ${pv[0] + BL} ${pv[1]})`); });
    const bal = T(g, pv[0], 652, 'partly balanced', { size: 19, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(bal, tK + 1.2, .4);
    // guideline evidence strip
    const ev = G(g);
    el('rect', { x: 84, y: 684, width: 912, height: 132, fill: C.greenL, stroke: C.green, 'stroke-width': 2 }, ev);
    el('rect', { x: 84, y: 684, width: 10, height: 132, fill: C.green }, ev);
    T(ev, 108, 716, 'EVIDENCE · GUIDELINES ESH 2023 / ESC 2024', { size: 18, font: F.mono, weight: 600, fill: C.green, ls: 1 });
    T(ev, 108, 752, 'Usually start with two drugs: RAS blocker +', { size: 23, weight: 600 });
    T(ev, 108, 782, 'thiazide(-like) diuretic or calcium blocker', { size: 23, weight: 600 });
    T(ev, 108, 808, 'preferably as a fixed combination (one pill)', { size: 18, font: F.mono, fill: C.ink2 });
    A.fade(ev, S('g3'), .5);
    const sA = Stamp(g, 880, 294, 'RECOMMENDED', C.green, { size: 22, w: 250, icon: 'check' });
    A.pop(sA, WX('g3', 'Leitlinien'), .45, 880, 294);
    // ---- card B
    const cB = Card(g, 850, 538, 'B', 'ACE INHIBITOR + SARTAN · DUAL BLOCKADE');
    A.fade(cB, S('g4') - .3, .5);
    // double block diagram
    const db = G(g);
    const dbn = (x, y, txt, col) => NodeBox(db, x, y, 170, 52, txt, { bar: col, size: 22 });
    dbn(84, 916, 'Ang I', C.orange); dbn(84, 1016, 'Ang II', C.rust); dbn(84, 1116, 'AT₁', C.rust);
    Arrow(db, 'M140 968 L140 1014', { sw: 2 }); Arrow(db, 'M140 1068 L140 1114', { sw: 2 });
    Inhib(db, 'M300 991 L 148 991', { sw: 3, bar: 12 }); Inhib(db, 'M300 1142 L 256 1142', { sw: 3, bar: 12 });
    T(db, 306, 998, 'ACE inhibitors', { size: 21, weight: 700, fill: C.blue }); T(db, 306, 1149, 'Sartan', { size: 21, weight: 700, fill: C.blue });
    A.fade(db, S('g4'), .5);
    // ONTARGET panel
    const ot = G(g);
    el('rect', { x: 440, y: 900, width: 516, height: 300, fill: 'rgba(243,238,227,.95)', stroke: C.ink, 'stroke-width': 1.5 }, ot);
    T(ot, 456, 930, 'ONTARGET · NEJM 2008', { size: 20, font: F.mono, weight: 600 });
    T(ot, 944, 930, 'n = 25,620', { size: 20, font: F.mono, weight: 600, anchor: 'end' });
    T(ot, 456, 962, 'primary endpoint¹ after a median of 56 months', { size: 17, font: F.mono, fill: C.ink2 });
    const bars = [['Ramipril', 16.5, C.ink2], ['Telmisartan', 16.7, C.ink2], ['Combination', 16.3, C.blue]];
    const barG = G(ot);
    const bRects = bars.map(([nm, v, col], i) => { const y = 986 + i * 40; T(barG, 456, y + 22, nm, { size: 19 }); const r = el('rect', { x: 576, y, width: 0, height: 28, fill: col }, barG); T(barG, 944, y + 22, v.toFixed(1) + '%', { size: 19, font: F.mono, anchor: 'end', weight: 600 }); return [r, v]; });
    T(ot, 456, 1132, '→ no extra benefit', { size: 24, weight: 700, fill: C.ink });
    T(ot, 456, 1160, '¹ CV death, heart attack, stroke, HF hospitalization', { size: 14, font: F.mono, fill: C.ink2 });
    T(ot, 456, 1184, '  (ONTARGET Investigators, NEJM 2008;358:1547)', { size: 14, font: F.mono, fill: C.ink2 });
    A.fade(ot, WX('g4', 'ONTARGET-Studie') - .2, .5);
    A.add(t => { const p = eIO(P(t, WX('g4', 'Patienten'), 1.2)); bRects.forEach(([r, v]) => r.setAttribute('width', (v / 18 * 270 * p).toFixed(1))); });
    // adverse events
    const ae = G(g);
    T(ae, 84, 1236, 'More often with the combination:', { size: 20, font: F.mono, fill: C.ink2 });
    const aes = [['High potassium', 'High potassium'], ['Low blood pressure', 'Low blood pressure'], ['Nierenfunktionsstörungen', 'Kidney problems']];
    aes.forEach(([w, txt], i) => { const ag2 = G(ae); el('rect', { x: 84 + i * 292, y: 1252, width: 280, height: 48, fill: 'rgba(250,232,226,.95)', stroke: C.red, 'stroke-width': 1.8 }, ag2); T(ag2, 98 + i * 292, 1284, txt + ' ↑', { size: 22, weight: 700, fill: C.red }); A.fade(ag2, WX('g5', w), .35); });
    A.fade(ae, S('g5'), .3);
    const al = G(g);
    T(al, 84, 1336, 'Also not recommended: aliskiren + ACE inhibitor/sartan', { size: 21, weight: 700 });
    T(al, 84, 1364, 'ALTITUDE 2012 stopped · contraindicated: diabetes, eGFR < 60', { size: 17, font: F.mono, fill: C.ink2 });
    A.fade(al, WX('g6', 'Aliskiren'), .4);
    const sB = Stamp(g, 840, 872, 'NOT RECOMMENDED', C.red, { size: 22, w: 290, icon: 'cross' });
    A.pop(sB, WX('g6', 'empfohlen'), .45, 840, 872);
  }
});

// ======================= TAFEL 09: COMBINATIONS II =======================
defScene({
  segs: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7'], title: 'COMBINATIONS II', sub: 'MRA in HFrEF · triple whammy',
  build(g, A) {
    const tIn = E('g6') + .15;
    // ---- card C
    const cC = Card(g, 272, 420, 'C', 'RAS BLOCKER + MRA · HEART FAILURE (HFrEF)');
    A.fade(cC, tIn + .2, .5);
    // dilated LV section
    const lv = G(g); const lc = [196, 480];
    el('circle', { cx: lc[0], cy: lc[1], r: 104, fill: '#C9786A', stroke: C.ink, 'stroke-width': 2 }, lv);
    el('circle', { cx: lc[0], cy: lc[1], r: 104, fill: 'url(#hRust)', opacity: .3 }, lv);
    el('circle', { cx: lc[0], cy: lc[1], r: 84, fill: '#F3E5DE', stroke: C.ink, 'stroke-width': 1.6 }, lv);
    Dim(lv, lc[0] - 84, lc[1], lc[0] + 84, lc[1], 'dilated', { off: -10, size: 16 });
    T(lv, lc[0], 612, 'LV · reduced EF', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(lv, tIn + .5, .5);
    const evC = G(g);
    T(evC, 330, 350, 'EVIDENCE', { size: 17, font: F.mono, weight: 600, fill: C.green, ls: 2 });
    T(evC, 330, 386, 'RALES 1999 · spironolactone', { size: 22, weight: 700 });
    T(evC, 330, 414, 'all-cause mortality −30%', { size: 22, weight: 600, fill: C.green });
    T(evC, 330, 454, 'EMPHASIS-HF 2011 · eplerenone', { size: 22, weight: 700 });
    T(evC, 330, 482, 'CV death / HF hospitalization ↓', { size: 22, weight: 600, fill: C.green });
    const rr = G(evC); el('rect', { x: 330, y: 504, width: 260, height: 18, fill: C.ink4 }, rr); const rrb = el('rect', { x: 330, y: 504, width: 0, height: 18, fill: C.green }, rr); T(rr, 330, 546, 'relative risk 0.70 (RALES)', { size: 15, font: F.mono, fill: C.ink2 });
    A.fade(evC, WX('h1', 'MRAs') - .2, .5);
    A.add(t => rrb.setAttribute('width', (182 * eIO(P(t, WX('h1', 'Sterblichkeit'), 1))).toFixed(1)));
    // potassium gauge
    const kg = G(g); const kc = [850, 520], kr = 110;
    const kArc = (v0, v1, col) => { const a0 = 180 + (v0 - 3) / 4 * 180, a1 = 180 + (v1 - 3) / 4 * 180; const p0 = pol(kc[0], kc[1], a0, kr), p1 = pol(kc[0], kc[1], a1, kr); el('path', { d: `M ${p0[0]} ${p0[1]} A ${kr} ${kr} 0 0 1 ${p1[0]} ${p1[1]}`, fill: 'none', stroke: col, 'stroke-width': 18 }, kg); };
    kArc(3, 3.5, C.blueL); kArc(3.5, 5.0, C.green); kArc(5.0, 5.5, C.orange); kArc(5.5, 7, C.red);
    for (let v = 3; v <= 7; v += .5) { const a = 180 + (v - 3) / 4 * 180; const q0 = pol(kc[0], kc[1], a, kr - 14), q1 = pol(kc[0], kc[1], a, kr + 12); el('line', { x1: q0[0], y1: q0[1], x2: q1[0], y2: q1[1], stroke: C.ink, 'stroke-width': v % 1 ? 1 : 2 }, kg); if (v % 1 === 0) { const q = pol(kc[0], kc[1], a, kr + 30); T(kg, q[0], q[1] + 6, String(v), { size: 16, font: F.mono, anchor: 'middle' }); } }
    const kn = G(kg); el('line', { x1: kc[0], y1: kc[1], x2: kc[0] + kr - 24, y2: kc[1], stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }, kn); el('circle', { cx: kc[0], cy: kc[1], r: 8, fill: C.ink }, kg);
    T(kg, kc[0], kc[1] + 40, 'Serum K^{+} (mmol/l)', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    T(kg, kc[0], kc[1] + 70, 'Check K^{+} & creatinine', { size: 20, weight: 700, anchor: 'middle', fill: C.orange });
    T(kg, kc[0], kc[1] + 96, 'normal range 3.5–5.0 mmol/l', { size: 15, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(kg, S('h2') - .2, .5);
    A.add(t => { const p = eIO(P(t, WX('h2', 'Kalium'), 1.6)); const v = lerp(4.2, 5.3, p) + .06 * Math.sin(t * 3) * p; const a = 180 + (v - 3) / 4 * 180; kn.setAttribute('transform', `rotate(${a} ${kc[0]} ${kc[1]})`); });
    const sC = Stamp(g, 860, 294, 'BENEFIT', C.green, { size: 21, w: 240, icon: 'check' });
    A.pop(sC, WX('h1', 'Sterblichkeit'), .45, 860, 294);
    // ---- card D: triple whammy
    const cD = Card(g, 710, 678, 'D', 'TRIPLE WHAMMY · RAS BLOCKER + DIURETIC + NSAID');
    A.fade(cD, S('h3') - .3, .5);
    const gl = G(g); const GC = [540, 990];
    // afferent / efferent tubes with variable widths
    const affD = `M 84 ${GC[1]} L ${GC[0] - 100} ${GC[1]}`, effD = `M ${GC[0] + 100} ${GC[1]} L 996 ${GC[1]}`;
    const aOut = el('path', { d: affD, stroke: C.ink, fill: 'none' }, gl), aWall = el('path', { d: affD, stroke: '#F1D0C3', fill: 'none' }, gl), aLum = el('path', { d: affD, stroke: '#D27F6E', fill: 'none' }, gl);
    const eOut = el('path', { d: effD, stroke: C.ink, fill: 'none' }, gl), eWall = el('path', { d: effD, stroke: '#F1D0C3', fill: 'none' }, gl), eLum = el('path', { d: effD, stroke: '#D27F6E', fill: 'none' }, gl);
    el('circle', { cx: GC[0], cy: GC[1], r: 112, fill: '#EAD9BF', stroke: C.ink, 'stroke-width': 2.2 }, gl);
    el('circle', { cx: GC[0], cy: GC[1], r: 100, fill: C.urine, stroke: C.ink, 'stroke-width': 1.4 }, gl);
    const R = RNG(31);
    for (let i = 0; i < 10; i++) { const q = pol(GC[0], GC[1], i * 36, 30 + R() * 30); const rot = R() * 180; el('ellipse', { cx: q[0], cy: q[1], rx: 30, ry: 15, fill: 'none', stroke: C.ink, 'stroke-width': 12, transform: `rotate(${rot} ${q[0]} ${q[1]})` }, gl); el('ellipse', { cx: q[0], cy: q[1], rx: 30, ry: 15, fill: 'none', stroke: '#D8897A', 'stroke-width': 8.5, transform: `rotate(${rot} ${q[0]} ${q[1]})` }, gl); }
    // primary urine outflow
    const gfrA = Arrow(gl, `M ${GC[0]} ${GC[1] + 112} L ${GC[0]} ${GC[1] + 190}`, { sw: 10, color: C.ochre, len: 24, w: 14 });
    T(gl, GC[0] + 22, GC[1] + 172, 'GFR', { size: 24, weight: 700 });
    T(gl, 96, GC[1] - 52, 'incoming', { size: 20, font: F.mono }); T(gl, 950, GC[1] - 52, 'outgoing', { size: 20, font: F.mono, anchor: 'end' });
    A.fade(gl, S('h3') - .1, .5);
    // blood cells in afferent (volume)
    const rbcs = []; for (let i = 0; i < 9; i++) rbcs.push(el('ellipse', { rx: 9, ry: 5.5, fill: '#A84A3B', stroke: C.rustD, 'stroke-width': .6 }, gl));
    // pressure gauge
    const pgG = G(g); const pg = Gauge(pgG, GC[0] + 230, GC[1] + 150, 46);
    T(pgG, GC[0] + 230, GC[1] + 226, 'filtration pressure', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(pgG, S('h3') + .3, .4);
    // modifiers
    const tN = WX('h4', 'Prostaglandine'), tAff = WX('h4', 'Arteriole'), tR = WX('h5', 'RAS blocker'), tD = WX('h5', 'Diuretic'), tF = WX('h6', 'filtration pressure');
    const m1 = G(g); el('rect', { x: 84, y: 830, width: 320, height: 82, fill: 'rgba(250,232,226,.95)', stroke: C.red, 'stroke-width': 1.8 }, m1);
    T(m1, 98, 862, 'NSAIDs (ibuprofen, diclofenac)', { size: 19, weight: 700, fill: C.red }); T(m1, 98, 890, 'prostaglandins ↓ → incoming narrow', { size: 14, font: F.mono, fill: C.ink2 });
    A.slide(m1, S('h3') + .4, .5, 0, -20);
    const m2 = G(g); el('rect', { x: 636, y: 830, width: 320, height: 82, fill: 'rgba(221,231,238,.95)', stroke: C.blue, 'stroke-width': 1.8 }, m2);
    T(m2, 650, 862, 'RAS blocker', { size: 19, weight: 700, fill: C.blue }); T(m2, 650, 890, 'Ang II effect ↓ → outgoing one wide', { size: 14, font: F.mono, fill: C.ink2 });
    A.slide(m2, tR, .5, 0, -20);
    const m3 = G(g); el('rect', { x: 84, y: 1100, width: 340, height: 82, fill: 'rgba(221,231,238,.95)', stroke: C.blue, 'stroke-width': 1.8 }, m3);
    T(m3, 98, 1132, 'Diuretic', { size: 19, weight: 700, fill: C.blue }); T(m3, 98, 1160, 'volume ↓ → less inflow', { size: 16, font: F.mono, fill: C.ink2 });
    A.slide(m3, tD, .5, 0, 20);
    A.add(t => {
      const pa = eIO(P(t, tAff - .3, 1.2)), pe = eIO(P(t, tR + .2, 1.2)), pv = eIO(P(t, tD + .2, 1.2));
      const aw = lerp(64, 34, pa), al2 = lerp(36, 12, pa), ew = lerp(46, 72, pe), el2 = lerp(18, 44, pe);
      aOut.setAttribute('stroke-width', aw + 4); aWall.setAttribute('stroke-width', aw); aLum.setAttribute('stroke-width', al2);
      eOut.setAttribute('stroke-width', ew + 4); eWall.setAttribute('stroke-width', ew); eLum.setAttribute('stroke-width', el2);
      rbcs.forEach((r, i) => { const u = ((t * .22 + i / 9) % 1); const vis = i < Math.round(lerp(9, 4, pv)); r.setAttribute('cx', 90 + u * (GC[0] - 200)); r.setAttribute('cy', GC[1] + ((i % 3) - 1) * al2 * .25); r.setAttribute('ry', Math.min(5.5, al2 * .3)); r.style.opacity = vis ? Math.min(1, u * 6, (1 - u) * 6) : 0; });
      const pdrop = Math.max(pa * .35 + pe * .3 + pv * .2, eIO(P(t, tF, 1)) * .95);
      pg.needle.setAttribute('transform', `rotate(${lerp(-60, -205, pdrop)})`);
      gfrA.style.opacity = 1 - .75 * pdrop;
    });
    const ak = Stamp(g, 770, 1268, 'ACUTE KIDNEY FAILURE', C.red, { size: 21, w: 330, rot: -3 });
    A.pop(ak, WX('h7', 'Nierenversagen'), .45, 770, 1268);
    const gd = T(g, GC[0] + 82, GC[1] + 172, '↓↓', { size: 28, weight: 700, fill: C.red }); A.fade(gd, tF + .4, .4);
    const ev = G(g);
    T(ev, 84, 1316, 'EVIDENCE · Lapi et al., BMJ 2013', { size: 18, font: F.mono, weight: 600, fill: C.red });
    T(ev, 84, 1346, 'All three: AKI rate ↑ (RR 1.31),', { size: 20, weight: 600 });
    T(ev, 84, 1372, 'highest in the first 30 days (RR 1.82)', { size: 20, weight: 600 });
    A.fade(ev, S('h7'), .4);
    const sD = Stamp(g, 860, 732, 'AVOID', C.red, { size: 21, w: 210, icon: 'warn' });
    A.pop(sD, WX('h7', 'Triple'), .45, 860, 732);
  }
});

// ======================= TAFEL 10: OVERVIEW TABLE =======================
defScene({
  segs: ['i1', 'i2'], title: 'OVERVIEW · DRUG PROFILES', sub: 'targets 1–8 compared',
  build(g, A) {
    const tIn = E('h7') + .15;
    const cols = [[64, 50, '#'], [114, 270, 'Class · example'], [384, 196, 'Target'], [580, 94, 'Renin*'], [674, 94, 'Ang II'], [768, 94, 'Aldo'], [862, 94, 'K^{+}']];
    const tb = G(g);
    el('rect', { x: 64, y: 276, width: 892, height: 56, fill: C.ink }, tb);
    cols.forEach(([x, w, h]) => T(tb, x + (x >= 580 ? w / 2 : 12), 312, h, { size: 21, weight: 700, fill: C.paper, anchor: x >= 580 ? 'middle' : 'start' }));
    A.fade(tb, tIn + .2, .4);
    const rows = [
      ['1', 'Beta blockers', 'Bisoprolol', 'β₁ (JG cells)', '↓', '↓', '↓', '–'],
      ['2', 'Renin inhibitor', 'Aliskiren', 'Renin', '↓', '↓', '↓', '↑'],
      ['3', 'ACE inhibitors', 'Ramipril', 'ACE', '↑', '↓', '↓', '↑'],
      ['4', 'Sartans', 'Candesartan', 'AT₁ receptor', '↑', '↑', '↓', '↑'],
      ['5', 'MRAs', 'Spironolactone', 'MR', '↑', '↑', '↑', '↑'],
      ['6', 'Loop diuretics', 'Furosemide', 'NKCC2 (TAL)', '↑', '↑', '↑', '↓'],
      ['7', 'Thiazides', 'HCTZ', 'NCC (DCT)', '↑', '↑', '↑', '↓'],
      ['8', 'K^{+}-sparing', 'Amiloride', 'ENaC (CD)', '↑', '↑', '↑', '↑'],
    ];
    const RH = 98;
    rows.forEach((r, i) => {
      const y = 332 + i * RH; const rg = G(g);
      el('rect', { x: 64, y, width: 892, height: RH, fill: i % 2 ? 'rgba(230,211,179,.35)' : 'rgba(243,238,227,.9)', stroke: C.ink, 'stroke-width': 1 }, rg);
      cols.slice(1).forEach(([x]) => el('line', { x1: x, y1: y, x2: x, y2: y + RH, stroke: C.ink, 'stroke-width': .8 }, rg));
      Badge(rg, 89, y + RH / 2, r[0], { r: 17, fill: C.blue });
      T(rg, 126, y + 42, r[1], { size: 26, weight: 700, fill: C.blue });
      T(rg, 126, y + 72, r[2], { size: 18, font: F.mono, fill: C.ink2 });
      T(rg, 396, y + 58, r[3], { size: 22, weight: 600 });
      r.slice(4).forEach((v, k) => { const [x, w] = cols[3 + k]; T(rg, x + w / 2, y + 66, v, { size: 40, weight: 700, anchor: 'middle', fill: v === '↑' ? C.rust : (v === '↓' ? C.blue : C.ink3) }); });
      A.slide(rg, S('i1') + .2 + i * .28, .4, 30, 0);
    });
    const ft = G(g);
    T(ft, 64, 1144, '* Plasma renin activity. Aliskiren: renin level ↑, activity ↓.', { size: 16, font: F.mono, fill: C.ink2 });
    T(ft, 64, 1168, 'Arrows = typical direction; varies by person. ACE inhibitors also: bradykinin ↑.', { size: 16, font: F.mono, fill: C.ink2 });
    A.fade(ft, S('i1') + 2.4, .5);
    const ds = G(g);
    el('rect', { x: 64, y: 1196, width: 892, height: 192, fill: 'rgba(250,232,226,.95)', stroke: C.red, 'stroke-width': 2.4 }, ds);
    el('rect', { x: 64, y: 1196, width: 12, height: 192, fill: C.red }, ds);
    T(ds, 94, 1234, 'IMPORTANT', { size: 22, font: F.mono, weight: 600, fill: C.red, ls: 3 });
    T(ds, 94, 1272, 'Not treatment advice. Never stop, combine or dose', { size: 25, weight: 600 });
    T(ds, 94, 1304, 'medication on your own. Talk to a doctor', { size: 25, weight: 600 });
    T(ds, 94, 1336, 'or pharmacist first.', { size: 25, weight: 600 });
    T(ds, 94, 1370, 'Sources: ESH 2023 · ESC 2024 · ONTARGET 2008 · ALTITUDE 2012 · RALES 1999 · EMPHASIS-HF 2011 · Lapi BMJ 2013', { size: 13, font: F.mono, fill: C.ink2 });
    A.fade(ds, S('i2'), .5);
  }
});
