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
