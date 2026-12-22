// ---------- timing access ----------
const TM = window.TIMING; const SEG = {}; TM.segments.forEach(s => SEG[s.id] = s);
const S = id => SEG[id].start, E = id => SEG[id].end;
const clean = w => w.replace(/[.,:;!?–„“"]/g, '');
function W(id, word, occ = 0) { const s = SEG[id]; let c = 0; for (const w of s.words) { if (w[0].includes(word)) { if (c === occ) return w[1]; c++; } } console.warn('word?', id, word); return s.start; }
function WE(id, word, occ = 0) { const s = SEG[id]; let c = 0; for (const w of s.words) { if (w[0].includes(word)) { if (c === occ) return w[2]; c++; } } console.warn('wordE?', id, word); return s.end; }

// ---------- registries: sound effects, camera shots, sections ----------
const SFX = []; window.SFX = SFX;
// Takt eines Songs (nur wenn der Text ein Feld „musik“ hat): Geräusche auf Sechzehntel, Schnitte auf Schläge
const TAKT = TM.takt || null, aufTakt = (t, teile = 1) => { const r = TAKT.schlag / teile; return Math.round(t / r) * r; };
const sfx = (t, type, gain = 1, dur = null) => { if (TAKT) t = Math.max(0, aufTakt(t, 4)); SFX.push({ t: +(+t).toFixed(3), type, gain, dur }); return t; };
const CW = 1080, CH = 960, WORLD_W = 2160, WORLD_H = (window.ROWS || 5) * 960;
const VX = 540, VY = 725;                       // centre of the camera window on screen
const SHOTS = [];
// camera shot to a point in cell (c,r) local coords
function shot(t, c, r, x, y, s, o = {}) {
  if (!o.free) { // window (screen y 292..1150, full width) stays inside the cell
    const yT = 14 + (VY - 292) / s, yB = 946 - (1150 - VY) / s; y = yT <= yB ? clamp(y, yT, yB) : (yT + yB) / 2;
    const xL = VX / s - 18, xR = CW - (1080 - VX) / s + 18; x = xL <= xR ? clamp(x, xL, xR) : CW / 2;
  }
  return wshot(t, c * CW + x, r * CH + y, s, o);
}
// Mit Takt: Eine Fahrt zu Beginn einer Szene kommt genau mit der ersten Silbe an, jede andere auf dem nächsten Schlag.
const SZENENSTART = TM.segments.filter((s, i, a) => !i || a[i - 1].scene !== s.scene).map(s => s.start + .04);
function imTakt(t, d) {
  const z = SZENENSTART.find(s => t < s && s - t < .65); if (z != null) return [z - .85 * Math.min(d, .5), Math.min(d, .5)];
  return [aufTakt(t + .75 * d) - .75 * d, d];
}
function wshot(t, cx, cy, s, o = {}) { let d = o.d || .85; if (TAKT && t > .1) [t, d] = imTakt(t, d); SHOTS.push({ t, d, to: { cx, cy, s }, bump: o.bump || 0, ease: o.ease || eIO, drift: o.drift == null ? .006 : o.drift, quiet: o.quiet }); }
const SECTIONS = [];
const section = (t, n, label) => SECTIONS.push({ t, n, label });

// ---------- small drawing kit ----------
// Auftritt mit Ton in einem Aufruf: auf(A, e, t, ton, laut, { art, d, aus }). pop/stamp/chime/boom springen auf, alles andere blendet ein.
// Die Mitte für das Aufspringen wird selbst gemessen. vor('a1', 'Wort') = kurz vor dem Wort.
const vor = (id, wort, n = 0, v = .22) => W(id, wort, n) - v;
function mitte(e) { const b = e.getBBox(), k = e.transform.baseVal.consolidate(), m = k ? k.matrix : { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }, x = b.x + b.width / 2, y = b.y + b.height / 2; return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; }
function auf(A, e, t, ton = 'pop', laut = .6, o = {}) {
  const art = o.art || (/^(pop|stamp|chime|boom)$/.test(ton) ? 'pop' : 'fade'), d = o.d || .3;
  if (art === 'pop') { const [x, y] = mitte(e); A.pop(e, t, d, +x.toFixed(1), +y.toFixed(1), o.aus == null ? null : o.aus); }
  else if (art === 'draw') A.draw(e, t, o.d || .5); else A.fade(e, t, d, o.aus == null ? null : o.aus);
  if (ton) sfx(t + .05, ton, laut);
  return e;
}
function txt(p, x, y, s, o = {}) { // plain single text node (for counters)
  const e = el('text', { x, y, 'font-size': o.size || 30, 'font-family': o.font || F.cond, 'font-weight': o.weight || 400, fill: o.fill || C.ink, 'text-anchor': o.anchor || 'start', 'letter-spacing': o.ls }, p);
  if (o.halo) { e.setAttribute('stroke', C.paper); e.setAttribute('stroke-width', o.halo); e.setAttribute('paint-order', 'stroke'); e.setAttribute('stroke-linejoin', 'round'); }
  e.textContent = s; return e;
}
// count-up number
function counter(A, e, t0, d, v0, v1, fmt) { A.add(t => { const k = eOut(P(t, t0, d)); e.textContent = fmt(lerp(v0, v1, k)); }); }
const fmtDE = (v, dec = 0, sign = false) => (sign && v > 0.0001 ? '+' : (v < -0.0001 ? '−' : '')) + Math.abs(v).toFixed(dec).replace('.', ',');

// stamp: rotated double-frame label
function Stamp(p, x, y, str, col, o = {}) {
  const g = G(p, { transform: `translate(${x},${y}) rotate(${o.rot == null ? -6 : o.rot})` });
  const size = o.size || 40, w = o.w || 360, h = o.h || size * 1.75;
  el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 6, fill: o.fill || 'rgba(243,238,227,.9)', stroke: col, 'stroke-width': 5 }, g);
  el('rect', { x: -w / 2 + 8, y: -h / 2 + 8, width: w - 16, height: h - 16, rx: 3, fill: 'none', stroke: col, 'stroke-width': 1.6 }, g);
  T(g, 0, size * .36 + (o.dy || 0), str, { size, weight: 700, fill: col, anchor: 'middle', ls: 1.5, lh: size * 1.05 });
  return g;
}
function popStamp(A, g, t, x, y, gain = 1) { A.pop(g, t, .32, x, y); sfx(t + .05, 'stamp', gain); return g; }
// pill tag
function Tag(p, x, y, str, o = {}) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const size = o.size || 26, w = o.w || (str.length * size * .52 + 30), h = size * 1.45;
  el('rect', { x: o.anchor === 'start' ? 0 : -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill: o.fill || C.ink, stroke: o.stroke || 'none', 'stroke-width': 2 }, g);
  T(g, o.anchor === 'start' ? w / 2 : 0, size * .35, str, { size, weight: o.weight || 600, fill: o.color || C.paper, anchor: 'middle', font: o.font || F.cond, ls: o.ls });
  g.w = w; return g;
}
// card with ink header strip
function Card(p, x, y, w, h, title, o = {}) {
  const g = G(p, { class: 'card' });
  el('rect', { x, y, width: w, height: h, fill: o.fill || 'rgba(243,238,227,.94)', stroke: C.ink, 'stroke-width': 3 }, g);
  const th = o.th || 54;
  el('rect', { x, y, width: w, height: th, fill: o.tfill || C.ink }, g);
  if (o.num != null) { el('rect', { x, y, width: th, height: th, fill: o.ncol || C.rust }, g); T(g, x + th / 2, y + th * .7, String(o.num), { size: th * .62, font: F.mono, weight: 600, fill: C.paper, anchor: 'middle' }); }
  T(g, x + (o.num != null ? th + 16 : 18), y + th * .7, title, { size: o.tsize || 30, weight: 700, fill: C.paper, ls: 1.2 });
  return g;
}
// testosterone particle: small rust hexagon with "T"
function TMol(p, x, y, r = 16, o = {}) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const pp = []; for (let i = 0; i < 6; i++) pp.push(pol(0, 0, i * 60 - 90, r));
  el('polygon', { points: pts(pp), fill: o.fill || C.rust, stroke: C.ink, 'stroke-width': 1.5 }, g);
  T(g, 0, r * .38, o.label || 'T', { size: r * 1.05, weight: 700, fill: '#fff', anchor: 'middle' });
  return g;
}
// steroid skeleton (testosterone); returns group, origin = centre of ring A
function Testosterone(p, x, y, L = 48, o = {}) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const sw = o.sw || 4, col = o.col || C.ink;
  const hex = (cx, cy) => [-90, -30, 30, 90, 150, 210].map(a => pol(cx, cy, a, L));
  const A_ = hex(0, 0), B_ = hex(1.732 * L, 0), C_ = hex(2.598 * L, -1.5 * L);
  const Pc = [4.152 * L, -1.5 * L], R = .8507 * L;
  const D_ = [216, 144, 72, 0, -72].map(a => pol(Pc[0], Pc[1], a, R));
  const ring = pp => el('polygon', { points: pts(pp), fill: o.fill || 'rgba(232,207,149,.35)', stroke: col, 'stroke-width': sw, 'stroke-linejoin': 'round' }, g);
  [A_, B_, C_, D_].forEach(ring);
  const ln = (a, b, w = sw, c = col) => el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' }, g);
  // C4=C5 double bond (inside ring A, bottom -> lower right)
  const c4 = A_[3], c5 = A_[2]; const k = .2; const inA = (q) => [q[0] * (1 - k), q[1] * (1 - k)];
  ln(inA(c4), inA(c5), sw * .8);
  // C3 = O ketone (lower-left vertex)
  const c3 = A_[4]; const oPos = pol(c3[0], c3[1], 150, L * .95);
  ln(c3, oPos); const off = [Math.cos((150 + 90) * Math.PI / 180) * 6, Math.sin((150 + 90) * Math.PI / 180) * 6];
  ln([c3[0] + off[0], c3[1] + off[1]], [oPos[0] + off[0], oPos[1] + off[1]], sw * .8);
  T(g, oPos[0] - 14, oPos[1] + 14, 'O', { size: L * .62, weight: 600, anchor: 'middle', fill: C.red });
  // methyl groups C19 (on C10) and C18 (on C13)
  const c10 = A_[1], c13 = C_[1];
  ln(c10, [c10[0], c10[1] - L * .95], sw * 1.5); ln(c13, [c13[0], c13[1] - L * .95], sw * 1.5);
  // C17 - OH
  const c17 = D_[4]; const ohPos = pol(c17[0], c17[1], -40, L * .85);
  ln(c17, ohPos, sw * 1.5);
  T(g, ohPos[0] + 4, ohPos[1] - 2, 'OH', { size: L * .62, weight: 600, fill: C.red });
  g.L = L; return g;
}

// ---------- icons (centre-based, size ~ 120) ----------
function iconMuscle(p, x, y, s = 1, col = C.rosa) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-70,0 C-55,-34 55,-34 70,0 C55,34 -55,34 -70,0Z', fill: col, stroke: C.ink, 'stroke-width': 3 }, g);
  for (let i = -3; i <= 3; i++) el('path', { d: `M${i * 15 - 6},-24 C${i * 15 - 2},-8 ${i * 15 - 2},8 ${i * 15 - 6},24`, fill: 'none', stroke: C.rosaD, 'stroke-width': 1.6 }, g);
  el('path', { d: 'M-70,0 L-92,0 M70,0 L92,0', stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  return g;
}
function iconBone(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s}) rotate(-20)` });
  el('path', { d: 'M-62,-10 L62,-10 C70,-34 96,-30 92,-10 C104,-4 104,4 92,10 C96,30 70,34 62,10 L-62,10 C-70,34 -96,30 -92,10 C-104,4 -104,-4 -92,-10 C-96,-30 -70,-34 -62,-10Z', fill: C.beige, stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x: -58, y: -5, width: 116, height: 10, fill: 'url(#hInkF)', opacity: .5 }, g);
  return g;
}
function iconRBC(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  [[-34, 8, -15], [16, -14, 10], [40, 20, 25]].forEach(([dx, dy, r]) => {
    const e = G(g, { transform: `translate(${dx},${dy}) rotate(${r})` });
    el('ellipse', { rx: 30, ry: 22, fill: C.red, stroke: C.ink, 'stroke-width': 2.5 }, e);
    el('ellipse', { rx: 15, ry: 10, fill: '#D9705F', stroke: 'none' }, e);
  });
  return g;
}
function iconSkin(p, x, y, s = 1) { // skin block with hair + sebaceous gland
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -80, y: -40, width: 160, height: 90, fill: C.beige, stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x: -80, y: -40, width: 160, height: 18, fill: C.rosaL, stroke: C.ink, 'stroke-width': 2 }, g);
  el('path', { d: 'M8,50 L8,-62', stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  el('ellipse', { cx: 8, cy: 36, rx: 12, ry: 16, fill: C.rosaD, stroke: C.ink, 'stroke-width': 2 }, g);
  [[-14, 8], [-24, 0], [-18, 18]].forEach(([dx, dy]) => el('circle', { cx: dx, cy: dy, r: 9, fill: C.ochreL, stroke: C.ink, 'stroke-width': 1.8 }, g));
  return g;
}
function iconFollicle(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -70, y: -30, width: 140, height: 80, fill: C.beige, stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x: -70, y: -30, width: 140, height: 14, fill: C.rosaL, stroke: C.ink, 'stroke-width': 2 }, g);
  [-34, 0, 34].forEach((dx, i) => {
    el('path', { d: `M${dx},38 L${dx + (i - 1) * 6},-66`, stroke: C.ink, 'stroke-width': i === 1 ? 2 : 5, 'stroke-linecap': 'round', opacity: i === 1 ? .5 : 1 }, g);
    el('ellipse', { cx: dx, cy: 38, rx: 9, ry: 12, fill: C.rosaD, stroke: C.ink, 'stroke-width': 2 }, g);
  });
  return g;
}
function iconProstate(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-40,-70 C-40,-100 40,-100 40,-70 L36,-40 L-36,-40Z', fill: C.ochreL, stroke: C.ink, 'stroke-width': 2.5 }, g);
  el('path', { d: 'M-56,-36 C-70,10 -30,46 0,46 C30,46 70,10 56,-36 C30,-46 -30,-46 -56,-36Z', fill: C.rosa, stroke: C.ink, 'stroke-width': 3 }, g);
  el('path', { d: 'M0,-40 L0,72', stroke: C.ink, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M0,-40 L0,72', stroke: C.urine, 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  return g;
}
function iconBreast(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-70,-50 L-70,50 M-70,-50 C10,-50 64,-24 64,0 C64,24 10,50 -70,50', fill: C.rosaL, stroke: C.ink, 'stroke-width': 3 }, g);
  [[-30, -26], [-36, 0], [-30, 26], [-6, -14], [-8, 14]].forEach(([dx, dy]) => { el('circle', { cx: dx, cy: dy, r: 10, fill: C.rosa, stroke: C.ink, 'stroke-width': 1.6 }, g); el('path', { d: `M${dx + 10},${dy} Q${30},${dy * .4} 58,0`, fill: 'none', stroke: C.rosaD, 'stroke-width': 1.6 }, g); });
  el('circle', { cx: 64, cy: 0, r: 7, fill: C.rosaD, stroke: C.ink, 'stroke-width': 2 }, g);
  return g;
}
function iconBrain(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-70,10 C-84,-40 -40,-72 0,-66 C46,-76 86,-40 74,4 C84,30 52,50 26,40 C10,58 -24,56 -34,40 C-64,48 -82,30 -70,10Z', fill: C.rosaL, stroke: C.ink, 'stroke-width': 3 }, g);
  ['M-50,-20 C-36,-30 -20,-10 -6,-26', 'M10,-40 C20,-20 40,-36 52,-18', 'M-40,16 C-24,4 -8,22 8,10 C20,0 36,18 50,8', 'M-4,-56 C-8,-40 4,-30 -2,-14'].forEach(d => el('path', { d, fill: 'none', stroke: C.rosaD, 'stroke-width': 2.2 }, g));
  return g;
}
function iconLiver(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-86,-24 C-60,-52 40,-60 84,-40 C96,-30 80,-6 50,8 C10,28 -30,52 -60,40 C-90,28 -100,-6 -86,-24Z', fill: '#A9573F', stroke: C.ink, 'stroke-width': 3 }, g);
  el('path', { d: 'M-10,-52 C-14,-20 -20,10 -30,46', fill: 'none', stroke: C.ink, 'stroke-width': 1.6, opacity: .7 }, g);
  el('ellipse', { cx: 10, cy: 22, rx: 16, ry: 9, fill: C.green, stroke: C.ink, 'stroke-width': 2 }, g);
  return g;
}
function iconLarynx(p, x, y, s = 1) { // vocal folds seen from above
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('ellipse', { rx: 62, ry: 70, fill: C.rosaL, stroke: C.ink, 'stroke-width': 3 }, g);
  el('path', { d: 'M0,-56 L-30,52 L-12,52 L0,-40 L12,52 L30,52Z', fill: '#F7F0E4', stroke: C.ink, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
  el('path', { d: 'M0,-56 L-30,52 M0,-56 L30,52', stroke: C.rosaD, 'stroke-width': 7, opacity: .8 }, g);
  return g;
}
function iconLoop(p, x, y, s = 1, col = C.red) { // dependence loop
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const a = Arrow(g, 'M-40,-30 A52,52 0 1 1 -52,16', { color: col, sw: 7, len: 22, w: 11 });
  T(g, 0, 14, '↻', { size: 1, fill: 'none' });
  return g;
}
// dumbbell glyph (training) with optional strike-through
function iconDumbbell(p, x, y, s = 1, strike = false) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -34, y: -4, width: 68, height: 8, fill: C.ink }, g);
  [[-46, 26], [-36, 18], [36, 18], [46, 26]].forEach(([dx, h], i) => el('rect', { x: dx - 5, y: -h / 2 - 6, width: 10, height: h + 12, rx: 2, fill: C.ink }, g));
  if (strike) el('line', { x1: -50, y1: 26, x2: 50, y2: -26, stroke: C.red, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  return g;
}
