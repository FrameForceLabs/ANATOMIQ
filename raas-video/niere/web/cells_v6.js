// =============== Video 6 · Niere (Serie Teil 3/3) ===============
window.CELLS = window.CELLS || [];
window.FLASH = [
  { t0: S('d1') - .05, t1: W('d1', 'Eine') - .1, text: 'ANABOLIKA & NIERE', col: C.red, size: 80 },
];
// glatte Kurve durch Punkte (Catmull-Rom → Bézier)
const crPath = pp => { let d = `M${pp[0][0]},${pp[0][1]}`; for (let i = 0; i < pp.length - 1; i++) { const p0 = pp[Math.max(0, i - 1)], p1 = pp[i], p2 = pp[i + 1], p3 = pp[Math.min(pp.length - 1, i + 2)]; d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]},${p2[1]}`; } return d; };
const Krea = (p, x, y, s = 1) => Token(p, x, y, 'Krea', { size: 20 * s, fill: C.ochreL });

// Mensch als Piktogramm: m = 0 Durchschnitt, m = 1 viel Muskeln (Doppelbizeps). g.setCol(c) färbt um
function Body(p, x, y, s = 1, m = 0, col = C.ink2) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const sh = 36 + 24 * m, wa = 24 + 4 * m, aw = 13 + 9 * m, lw = 15 + 7 * m;
  const st = [], fl = [];
  st.push(el('path', { d: 'M-13,40 L-17,112 M13,40 L17,112', fill: 'none', stroke: col, 'stroke-width': lw, 'stroke-linecap': 'round' }, g));
  if (m > .5) {
    st.push(el('path', { d: `M${-sh + 8},-42 L${-sh - 30},-46 L${-sh - 34},-92 M${sh - 8},-42 L${sh + 30},-46 L${sh + 34},-92`, fill: 'none', stroke: col, 'stroke-width': aw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g));
    fl.push(el('ellipse', { cx: -sh - 12, cy: -58, rx: 17, ry: 14, fill: col }, g), el('ellipse', { cx: sh + 12, cy: -58, rx: 17, ry: 14, fill: col }, g));
  } else st.push(el('path', { d: `M${-sh - 2},-44 L${-sh - 10},30 M${sh + 2},-44 L${sh + 10},30`, fill: 'none', stroke: col, 'stroke-width': aw, 'stroke-linecap': 'round' }, g));
  const tor = el('path', { d: `M${-sh},-50 L${sh},-50 L${wa},44 L${-wa},44Z`, fill: col, stroke: col, 'stroke-width': 10, 'stroke-linejoin': 'round' }, g);
  st.push(tor); fl.push(tor);
  fl.push(el('circle', { cx: 0, cy: -82, r: 22, fill: col }, g));
  let cur = col; g.setCol = c => { if (c === cur) return; cur = c; st.forEach(e => e.setAttribute('stroke', c)); fl.forEach(e => e.setAttribute('fill', c)); };
  return g;
}
// Dose mit Pulver
function PowderTub(p, x, y, s = 1, label = 'Kreatin') {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -52, y: -60, width: 104, height: 120, rx: 10, fill: '#F7F3EA', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('rect', { x: -52, y: -24, width: 104, height: 46, fill: C.blueL }, g);
  el('rect', { x: -52, y: -60, width: 104, height: 120, rx: 10, fill: 'none', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('rect', { x: -58, y: -78, width: 116, height: 26, rx: 6, fill: C.ink2, stroke: C.ink, 'stroke-width': 3 }, g);
  T(g, 0, 7, label, { size: 24, weight: 700, anchor: 'middle' });
  return g;
}
// Steak
function Steak(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-70,-20 C-70,-52 -20,-60 20,-50 C64,-40 80,-10 66,20 C54,46 10,54 -30,46 C-64,38 -70,12 -70,-20Z', fill: '#9E3B32', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('path', { d: 'M-52,-16 C-30,-36 10,-38 42,-22', fill: 'none', stroke: C.fat, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-40,14 C-20,4 0,8 16,22', fill: 'none', stroke: C.fat, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .8 }, g);
  el('circle', { cx: 34, cy: 6, r: 12, fill: C.fat, stroke: C.ink, 'stroke-width': 2 }, g);
  return g;
}
// Shaker (Eiweiß-Shake)
function Shaker(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-34,-40 L34,-40 L28,60 L-28,60Z', fill: '#F7F3EA' }, g);
  el('path', { d: 'M-32,-4 L32,-4 L28,60 L-28,60Z', fill: '#C9A27A', opacity: .95 }, g);
  el('path', { d: 'M-34,-40 L34,-40 L28,60 L-28,60Z', fill: 'none', stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  el('rect', { x: -38, y: -62, width: 76, height: 24, rx: 6, fill: C.ink2, stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x: -10, y: -78, width: 20, height: 18, rx: 4, fill: C.ink2, stroke: C.ink, 'stroke-width': 2.5 }, g);
  return g;
}
// Wasserglas, fast leer
function WaterGlass(p, x, y, s = 1, lvl = .15) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const hw = yy => 34 - 6 * (yy + 50) / 100, ly = 50 - 100 * lvl;
  el('path', { d: `M${-hw(ly) + 3},${ly} L${hw(ly) - 3},${ly} L25,47 L-25,47Z`, fill: C.h2o, opacity: .85 }, g);
  el('path', { d: 'M-34,-50 L34,-50 L28,50 L-28,50Z', fill: 'none', stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  el('path', { d: 'M-22,-40 L-18,30', stroke: '#fff', 'stroke-width': 5, opacity: .5, 'stroke-linecap': 'round' }, g);
  return g;
}
// Teller mit kleiner Portion (harte Diät)
function Plate(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('ellipse', { rx: 70, ry: 30, fill: '#F7F3EA', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('ellipse', { rx: 46, ry: 18, fill: 'none', stroke: C.ink3, 'stroke-width': 2 }, g);
  el('ellipse', { cx: 6, cy: -2, rx: 12, ry: 7, fill: C.green, stroke: C.ink, 'stroke-width': 2 }, g);
  el('path', { d: 'M-96,-34 L-96,32 M-104,-34 L-104,-12 M-88,-34 L-88,-12 M-104,-12 L-88,-12', stroke: C.ink, 'stroke-width': 3, 'stroke-linecap': 'round', fill: 'none' }, g);
  return g;
}
// Schilddrüse (Schmetterling vor der Luftröhre)
function Thyroid(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -9, y: -60, width: 18, height: 112, rx: 8, fill: C.beige, stroke: C.ink, 'stroke-width': 2.5 }, g);
  [-44, -26, -8, 10, 28].forEach(yy => el('line', { x1: -9, y1: yy, x2: 9, y2: yy, stroke: C.ink3, 'stroke-width': 2 }, g));
  el('path', { d: 'M-8,-4 C-20,-42 -62,-50 -68,-10 C-72,28 -40,46 -14,24 C-8,18 8,18 14,24 C40,46 72,28 68,-10 C62,-50 20,-42 8,-4Z', fill: C.rosa, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  return g;
}
// Flamme (Entzündung)
function Flame(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M0,-62 C22,-32 44,-14 40,18 C36,46 16,58 0,58 C-16,58 -40,46 -40,16 C-40,-8 -22,-18 -14,-36 C-8,-22 -4,-14 4,-10 C8,-28 4,-46 0,-62Z', fill: C.orange, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  el('path', { d: 'M0,10 C10,22 16,30 14,40 C12,50 4,54 0,54 C-8,54 -16,48 -14,38 C-12,28 -4,22 0,10Z', fill: C.ochreL }, g);
  return g;
}
// Dialysegerät
function DialysisIcon(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M50,-30 C92,-30 92,40 60,60', fill: 'none', stroke: C.ink, 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M50,-30 C92,-30 92,40 60,60', fill: 'none', stroke: C.red, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  el('rect', { x: -50, y: -72, width: 100, height: 144, rx: 8, fill: '#E8EEF2', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('rect', { x: -36, y: -58, width: 72, height: 40, rx: 4, fill: C.blueL, stroke: C.ink, 'stroke-width': 2 }, g);
  el('path', { d: 'M-28,-38 L-14,-38 L-8,-48 L0,-28 L6,-38 L28,-38', fill: 'none', stroke: C.ink, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
  el('circle', { cx: -16, cy: 16, r: 16, fill: '#F7F3EA', stroke: C.ink, 'stroke-width': 2.5 }, g);
  el('path', { d: 'M-16,4 L-16,28 M-28,16 L-4,16', stroke: C.ink3, 'stroke-width': 2.5 }, g);
  el('rect', { x: 18, y: -8, width: 16, height: 56, rx: 6, fill: '#F7F3EA', stroke: C.ink, 'stroke-width': 2.5 }, g);
  return g;
}
// Leitlinien-Dokument mit markierter Zeile
function DocIcon(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-50,-66 L28,-66 L50,-44 L50,66 L-50,66Z', fill: '#FBF8F1', stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  el('path', { d: 'M28,-66 L28,-44 L50,-44', fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  el('rect', { x: -40, y: 8, width: 80, height: 18, fill: C.ochreL }, g);
  [-34, -18, -2, 17, 36].forEach((yy, i) => el('line', { x1: -34, y1: yy, x2: i === 4 ? 6 : 34, y2: yy, stroke: i === 3 ? C.ink : C.ink3, 'stroke-width': 4, 'stroke-linecap': 'round' }, g));
  return g;
}
// verschiedene Körperzellen
function BodyCell(p, x, y, kind, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  if (kind === 'blut') { el('circle', { r: 46, fill: '#EDE3F0', stroke: C.ink, 'stroke-width': 3 }, g); el('path', { d: 'M-20,-8 C-28,8 -8,20 0,8 C8,22 28,8 20,-8 C12,-24 -12,-24 -20,-8Z', fill: '#8E6AA3', stroke: C.ink, 'stroke-width': 2 }, g); }
  else if (kind === 'leber') { const pp = []; for (let i = 0; i < 6; i++) pp.push(pol(0, 0, i * 60 - 90, 50)); el('polygon', { points: pts(pp), fill: '#D9A08A', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g); el('circle', { cx: -6, cy: -4, r: 13, fill: '#9C5A49', stroke: C.ink, 'stroke-width': 2 }, g); }
  else if (kind === 'muskel') { el('rect', { x: -62, y: -24, width: 124, height: 48, rx: 24, fill: C.rosa, stroke: C.ink, 'stroke-width': 3 }, g); [-34, -16, 2, 20, 38].forEach(dx => el('line', { x1: dx, y1: -20, x2: dx, y2: 20, stroke: C.rosaD, 'stroke-width': 3 }, g)); el('ellipse', { cx: -46, cy: 0, rx: 8, ry: 6, fill: '#9C5A49' }, g); }
  else if (kind === 'nerv') { el('path', { d: 'M0,-46 L12,-16 L44,-22 L20,2 L40,32 L8,20 L0,50 L-8,20 L-40,32 L-20,2 L-44,-22 L-12,-16Z', fill: C.ochreL, stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g); el('circle', { r: 11, fill: '#A07A3A', stroke: C.ink, 'stroke-width': 2 }, g); }
  else if (kind === 'haut') { el('rect', { x: -44, y: -40, width: 88, height: 80, rx: 12, fill: C.beige, stroke: C.ink, 'stroke-width': 3 }, g); el('circle', { cx: 4, cy: 2, r: 13, fill: '#B48A5A', stroke: C.ink, 'stroke-width': 2 }, g); }
  else { el('circle', { r: 46, fill: '#FBF3DA', stroke: C.ink, 'stroke-width': 3 }, g); el('circle', { cx: 6, cy: 4, r: 30, fill: C.fat, stroke: C.ochre, 'stroke-width': 2 }, g); el('circle', { cx: -30, cy: -24, r: 7, fill: '#B4945A' }, g); }
  return g;
}
// Urinbecher
function Cup(p, x, y, s = 1, col = C.urine) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-40,-50 L40,-50 L32,56 L-32,56Z', fill: '#F7F3EA' }, g);
  el('path', { d: 'M-37,-8 L37,-8 L32,56 L-32,56Z', fill: col }, g);
  [[-12, 20], [8, 34], [14, 8]].forEach(([cx, cy]) => el('circle', { cx, cy, r: 5, fill: '#fff', stroke: C.ink3, 'stroke-width': 1.5 }, g));
  el('path', { d: 'M-40,-50 L40,-50 L32,56 L-32,56Z', fill: 'none', stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  el('rect', { x: -46, y: -64, width: 92, height: 18, rx: 4, fill: C.ink2, stroke: C.ink, 'stroke-width': 2 }, g);
  return g;
}
// wachsender Balken (Basis y0, Ziel yTop)
function riseBar(A, p, x, w, y0, yTop, col, t, d = .7) {
  const b = el('rect', { x: x - w / 2, y: y0, width: w, height: 0, fill: col, stroke: C.ink, 'stroke-width': 2.5 }, p);
  A.add(tt => { const k = eOut(P(tt, t, d)); const y = lerp(y0, yTop, k); b.setAttribute('y', y.toFixed(1)); b.setAttribute('height', (y0 - y).toFixed(1)); b.style.display = k <= 0 ? 'none' : ''; });
  return b;
}

// ---------------- A1: Hook ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'NIERENWERTE · TEIL 3/3', build(g, A) {
  section(0, 0, 'NIERENWERTE · TEIL 3/3');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  const poster = G(g);
  T(poster, 80, 200, 'NIERENWERTE', { size: 110, weight: 700, ls: 4 });
  T(poster, 84, 250, 'Kreatinin, Cystatin C und Harnstoff · Teil 3/3', { size: 33, font: F.serif, italic: true, fill: C.ink2 });
  T(poster, 1000, 120, 'DATENBLATT 06', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  el('line', { x1: 80, y1: 274, x2: 1000, y2: 274, stroke: C.ink, 'stroke-width': 3 }, poster);
  A.fade(poster, S('h2') + .5, .5);
  // Befund
  const ls = LabSheet(g, 80, 330, 560, [{ name: 'Kreatinin', unit: 'mg/dl' }, { name: 'eGFR', unit: 'ml/min' }, { name: 'Cystatin C', unit: 'mg/l' }], { title: 'BEFUND · NIERE', rh: 84, fs: 40, ux: 270, vx: 80 });
  A.fade(ls, .1, .35);
  const tH = W('h1', 'hoch') - .3;
  [['hoch', C.red, 1], ['niedrig', C.red, -1], ['?', C.rust, 0]].forEach(([v, c, d], i) => {
    const r = ls.rows[i]; r.val.textContent = v; r.val.setAttribute('fill', c);
    A.fade(r.val, tH + i * .16, .2); sfx(tH + i * .16, 'tick', .5);
    if (d) { const tr = Trend(g, 604, r.y, d, C.red, 1.1); A.pop(tr, tH + i * .16, .3, 604, r.y); }
  });
  // Niere „kaputt?“
  const kd = G(g); Kidney(kd, 800, 480, .9);
  const tN = W('h1', 'Nieren') - .25; A.pop(kd, tN, .35, 800, 480); sfx(tN + .05, 'pop', .6);
  const ck = el('path', { d: 'M736,420 L766,452 L748,478 L784,512 L770,540', fill: 'none', stroke: C.red, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  const tK = W('h1', 'kaputt') - .12; A.draw(ck, tK, .25); sfx(tK, 'whip', .5); shake(tK + .05, 4, .3);
  const kq = T(g, 790, 345, 'kaputt?', { size: 46, weight: 700, anchor: 'middle', fill: C.red }); A.fade(kq, tK, .25);
  // h2: Kraftsportler · lügt · versteckt
  const tL = W('h2', 'Kraftsportlern') - .2;
  const lf = G(g); Body(lf, 190, 820, .6, 1);
  T(lf, 290, 818, 'Kraftsportler', { size: 40, weight: 700 });
  T(lf, 292, 856, 'viel Muskelmasse', { size: 24, font: F.mono, fill: C.ink2 });
  A.pop(lf, tL, .35, 190, 820); sfx(tL + .05, 'pop', .7);
  const tLu = W('h2', 'lügt') - .1;
  const st = Stamp(g, 360, 600, 'FEHLALARM?', C.rust, { size: 46, w: 380, rot: -7 });
  popStamp(A, st, tLu, 360, 600, .9);
  const tV = W('h2', 'versteckt') - .25;
  const det = Detail(g, 760, 520, 26, 800, 790, 100, 'VERSTECKT', { labAng: -2.6 });
  const gl = Glomerulus(det.inner, 800, 796, 60, { scar: true, seed: 7 });
  A.fade(det, tV, .35); sfx(tV + .05, 'whoosh', .6);
  A.fade(gl.scar, W('h2', 'Schäden') - .2, .3);
  const es = T(g, 800, 936, 'echte Schäden', { size: 34, weight: 700, anchor: 'middle', fill: C.red });
  A.fade(es, W('h2', 'Schäden') - .2, .3); sfx(W('h2', 'Schäden') - .15, 'stamp', .6);
  // Kamera
  shot(0, 0, 0, 380, 560, 1.22, { d: .01 });
  shot(tN - .35, 0, 0, 545, 520, 1.14, { d: .5 });   // Befund ganz + Niere im Bild
  shot(S('h2') - .15, 0, 0, 540, 521, 1.0, { d: .6 });
  shot(tV - .2, 0, 0, 620, 600, 1.12, { d: .7 });
}});

// ---------------- A2: Filter · Kreatinin ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'FILTER · KREATININ', build(g, A) {
  section(S('a1') - .3, 1, '01 · KREATININ');
  const t0 = S('a1') - .15;
  const kd = G(g); Kidney(kd, 200, 290, 1.15); T(kd, 160, 478, 'Niere', { size: 32, weight: 700, anchor: 'middle' });
  A.pop(kd, t0, .4, 200, 290); sfx(t0 + .05, 'pop', .6);
  const bl = T(g, 300, 214, 'Blut', { size: 28, weight: 700, fill: C.red }); A.fade(bl, t0 + .2, .3);
  // Lupe: Nierenkörperchen
  const tF = W('a1', 'filtern') - .2;
  const det = Detail(g, 112, 232, 22, 560, 280, 150, 'FILTER', { labAng: -1.95 });
  Glomerulus(det.inner, 560, 292, 92, { seed: 3 });
  const flow = G(det.inner);
  const bd = [0, 1, 2].map(() => el('circle', { r: 7, fill: C.red, stroke: C.ink, 'stroke-width': 1.5 }, flow));
  const sp = samplePath('M624,356 C661,393 680,393 720,394');
  const fd = [0, 1, 2].map(() => el('circle', { r: 7, fill: C.urine, stroke: C.ink, 'stroke-width': 1.5 }, flow));
  A.add(t => {
    const on = t > tF + .3;
    bd.forEach((c, i) => { const u = (((t - tF) * 1.1 + i / 3) % 1 + 1) % 1; c.setAttribute('cx', lerp(538, 548, u).toFixed(1)); c.setAttribute('cy', lerp(118, 246, u).toFixed(1)); c.style.opacity = on ? Math.min(1, u * 5, (1 - u) * 5).toFixed(2) : 0; });
    fd.forEach((c, i) => { const u = (((t - tF) * .9 + i / 3) % 1 + 1) % 1; const [x, y] = sp.at(u); c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.style.opacity = on ? Math.min(1, u * 5, (1 - u) * 5).toFixed(2) : 0; });
  });
  A.fade(det, tF, .4); sfx(tF + .05, 'whoosh', .5);
  // 180 Liter pro Tag
  const tN = W('a1', '180') - .25;
  const ft = T(g, 880, 192, 'Filterleistung', { size: 30, weight: 700, anchor: 'middle' });
  const cn = Counter(g, 880, 270, { label: 'Liter pro Tag' });
  A.fade(ft, tN - .3, .3); A.pop(cn, tN - .3, .35, 880, 270);
  counter(A, cn.num, tN, .9, 0, 180, v => String(Math.round(v)));
  sfx(tN, 'tick', .5); sfx(tN + .3, 'tick', .5); sfx(tN + .6, 'tick', .5); sfx(tN + .9, 'chime', .5);
  const un = G(g); T(un, 880, 404, 'davon werden nur', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  T(un, 880, 442, '≈ 1–2 l Urin', { size: 34, weight: 700, anchor: 'middle', fill: C.ochre });
  A.fade(un, W('a1', 'Liter') + .1, .35);
  // So schätzt das Labor
  const tB = S('a2') - .3;
  const bx = G(g); Box(bx, 60, 500, 960, 430, { title: 'SO SCHÄTZT DAS LABOR', th: 40, tsize: 22 });
  const ms = G(g); iconMuscle(ms, 190, 640, 1.0); T(ms, 190, 715, 'Muskeln', { size: 30, weight: 700, anchor: 'middle' });
  const vs = G(g);
  el('rect', { x: 300, y: 615, width: 450, height: 52, fill: '#F2D3C8' }, vs);
  el('line', { x1: 300, y1: 615, x2: 750, y2: 615, stroke: C.ink, 'stroke-width': 3.5 }, vs);
  el('line', { x1: 300, y1: 667, x2: 750, y2: 667, stroke: C.ink, 'stroke-width': 3.5 }, vs);
  T(vs, 525, 600, 'Blut', { size: 26, weight: 700, anchor: 'middle', fill: C.red });
  const k2 = G(g); Kidney(k2, 840, 640, .6, { flip: true });
  T(k2, 850, 770, 'Niere filtert', { size: 24, font: F.mono, anchor: 'middle', fill: C.ink2 });
  A.fade(bx, tB, .35); A.fade(ms, tB + .1, .35); A.fade(vs, tB + .15, .35); A.fade(k2, tB + .2, .35);
  // Kreatinin-Strom: Muskel → Blut → Niere
  const tKr = W('a2', 'Kreatinin') - .2;
  const toks = [0, 1, 2, 3].map(() => { const w = G(g); Krea(w, 0, 0, 1); return w; });
  A.add(t => toks.forEach((w, i) => {
    const k = t - tKr; if (k < 0) { w.style.opacity = 0; return; }
    const u = (k * .32 + i / 4) % 1, x = lerp(285, 790, u), y = 641 - Math.max(0, x - 740) * .25;
    w.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
    w.style.opacity = (Math.min(1, k / .3) * Math.min(1, u * 8, (1 - u) * 6)).toFixed(2);
  }));
  sfx(tKr, 'pop', .5);
  const kl = T(g, 525, 716, 'Kreatinin', { size: 32, weight: 700, anchor: 'middle', fill: C.ochre }); A.fade(kl, tKr, .3);
  const ab = T(g, 525, 748, '= Abfallprodukt der Muskeln', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  A.fade(ab, W('a2', 'Abfallprodukt') - .2, .35);
  const tMu = W('a2', 'Muskeln') - .2;
  const msO = ms.getAttribute('transform') || '';
  A.add(t => { const k = P(t, tMu, .55); const sc = 1 + .14 * Math.sin(Math.PI * k); ms.setAttribute('transform', `translate(190,640) scale(${sc.toFixed(3)}) translate(-190,-640) ${msO}`); });
  sfx(tMu, 'pop', .5);
  // Labor
  const tLb = W('a2', 'Labor') - .25;
  const lb = G(g);
  Tube(lb, 150, 852, 44, 104, { frac: .5, cap: C.red });
  T(lb, 214, 848, 'Labor misst Kreatinin im Blut', { size: 34, weight: 700 });
  T(lb, 216, 888, '→ rechnet daraus die Filterleistung: eGFR', { size: 22, font: F.mono, fill: C.ink2 });
  A.fade(lb, tLb, .35); sfx(tLb + .05, 'tick', .6);
  // Kamera
  shot(S('a1') - .25, 1, 0, 540, 300, 1.12, { d: .8 });
  shot(W('a2', 'Wie') - .25, 1, 0, 540, 700, 1.12, { d: .7 });
}});

// ---------------- B1: Das Problem ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'DAS PROBLEM', build(g, A) {
  const t0 = S('a3') - .25;
  const hd = T(g, 80, 132, 'DAS PROBLEM', { size: 38, weight: 700, ls: 2, fill: C.rust });
  const tPr = W('a3', 'Problem') - .2; A.fade(hd, tPr, .3); sfx(tPr + .05, 'whoosh', .5);
  const nl = G(g); el('line', { x1: 300, y1: 225, x2: 1000, y2: 225, stroke: C.green, 'stroke-width': 3, 'stroke-dasharray': '12 8' }, nl);
  T(nl, 300, 212, 'Normgrenze', { size: 20, font: F.mono, fill: C.green });
  A.fade(nl, t0 + .1, .4);
  const person = (x, m, lab, top, vt, vcol, tp, tb) => {
    const pg = G(g); Body(pg, x, 320, .78, m); T(pg, x, 470, lab, { size: 32, weight: 700, anchor: 'middle' });
    A.pop(pg, tp, .35, x, 320); sfx(tp + .05, 'pop', .6);
    const bx = x + 185, fr = G(g);
    el('line', { x1: bx - 50, y1: 414, x2: bx + 50, y2: 414, stroke: C.ink, 'stroke-width': 3 }, fr);
    T(fr, bx, 446, 'Kreatinin', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(fr, tp, .3);
    riseBar(A, g, bx, 68, 414, top, C.ochreL, tb);
    const vl = T(g, bx, top - 14, vt, { size: 30, weight: 700, anchor: 'middle', fill: vcol }); A.fade(vl, tb + .55, .3);
  };
  person(180, 0, 'Durchschnitt', 290, 'normal', C.green, t0 + .15, t0 + .4);
  const tMm = W('a3', 'Mehr') - .2, tMk = W('a3', 'mehr') - .15;
  person(680, 1, 'viel Muskeln', 160, 'hoch', C.red, tMm, tMk);
  sfx(tMk + .1, 'rise', .6);
  // die Formel
  const tF = W('a3', 'Formel') - .25;
  const fb = G(g); Box(fb, 60, 490, 960, 200, { title: 'DIE eGFR-FORMEL RECHNET MIT', th: 40, tsize: 22 });
  A.fade(fb, tF, .35); sfx(tF + .05, 'whoosh', .5);
  [[170, 'Kreatinin', C.ochreL], [360, 'Alter', '#FBF8F1'], [545, 'Geschlecht', '#FBF8F1']].forEach(([x, s, f], i) => { const c = G(g); Token(c, x, 578, s, { size: 28, fill: f }); A.pop(c, tF + .2 + i * .12, .3, x, 578); });
  const pl = G(g); T(pl, 270, 590, '+', { size: 36, weight: 700, anchor: 'middle' }); T(pl, 448, 590, '+', { size: 36, weight: 700, anchor: 'middle' }); A.fade(pl, tF + .3, .3);
  const ar = Arrow(g, 'M642,578 L712,578', { sw: 4, len: 16, w: 7 }); A.draw(ar, tF + .5, .3);
  const eg = G(g); Token(eg, 772, 578, 'eGFR', { size: 32, fill: C.blueL }); A.pop(eg, tF + .65, .3, 772, 578);
  const tG = W('a3', 'glaubt') - .2;
  const mm = G(g); Token(mm, 180, 650, 'Muskelmasse', { size: 26, fill: C.paperD, color: C.ink3 });
  Mark(mm, 300, 650, false, .55); T(mm, 336, 661, 'kommt nicht vor', { size: 30, weight: 700, fill: C.red });
  A.fade(mm, tG, .35); sfx(tG + .05, 'tick', .6);
  const tNi = W('a3', 'Nieren') - .2;
  const tr = Trend(g, 852, 578, -1, C.red, 1.1); A.pop(tr, tNi, .3, 852, 578);
  const ns = T(g, 800, 662, '„Niere schwach“', { size: 30, weight: 700, anchor: 'middle', fill: C.red }); A.fade(ns, tNi, .3);
  const tS = W('a3', 'schlechter') - .1;
  const st = Stamp(g, 795, 648, 'FEHLALARM', C.rust, { size: 44, w: 320, rot: -6 });
  popStamp(A, st, tS, 795, 648, .9); shake(tS + .05, 5, .3);
  // a4: Kreatin-Pulver und Fleisch
  const t4 = S('a4') - .3;
  const ab = G(g); Box(ab, 60, 710, 960, 230, { title: 'AUCH DAS HEBT KREATININ', th: 38, tsize: 22 });
  A.fade(ab, t4, .35);
  const tP = W('a4', 'Kreatin-Pulver') - .2, tFl = W('a4', 'Fleisch') - .2, tHe = W('a4', 'heben') - .2, tOk = W('a4', 'ohne') - .1;
  const pw = G(g); PowderTub(pw, 180, 818, .72); T(pw, 180, 914, 'Kreatin-Pulver', { size: 28, weight: 700, anchor: 'middle' });
  A.pop(pw, tP, .35, 180, 818); sfx(tP + .05, 'pop', .7);
  const sk = G(g); Steak(sk, 420, 820, .85); T(sk, 420, 914, 'viel Fleisch', { size: 28, weight: 700, anchor: 'middle' });
  A.pop(sk, tFl, .35, 420, 820); sfx(tFl + .05, 'pop', .7);
  const up = G(g); Arrow(up, 'M528,820 L588,820', { sw: 4, len: 16, w: 7 });
  Token(up, 680, 820, 'Kreatinin', { size: 28, fill: C.ochreL }); Trend(up, 792, 820, 1, C.red, 1.2);
  T(up, 690, 914, 'Wert steigt', { size: 28, weight: 700, anchor: 'middle', fill: C.red });
  A.fade(up, tHe, .35); sfx(tHe + .05, 'rise', .5);
  const ok = G(g); Kidney(ok, 898, 812, .42, { vessels: false }); Mark(ok, 966, 786, true, .55);
  T(ok, 905, 914, 'Niere ok', { size: 28, weight: 700, anchor: 'middle', fill: C.green });
  A.pop(ok, tOk, .35, 898, 812); sfx(tOk + .05, 'chime', .5);
  // Kamera
  shot(t0 - .05, 0, 1, 540, 300, 1.15, { d: .8 });
  shot(tF - .2, 0, 1, 540, 521, 1.0, { d: .7 });
  shot(t4 - .1, 0, 1, 540, 700, 1.15, { d: .7 });
}});

// ---------------- B2: Cystatin C ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'CYSTATIN C', build(g, A) {
  section(S('b1') - .3, 2, '02 · CYSTATIN C');
  const t0 = S('b1') - .2;
  const tC = W('b1', 'Cystatin') - .2;
  const sub = T(g, 84, 258, 'der bessere Wert bei viel Muskeln', { size: 34, font: F.serif, italic: true, fill: C.ink2 });
  A.fade(sub, t0 + .1, .35);
  const ti = T(g, 80, 205, 'CYSTATIN C', { size: 118, weight: 700, ls: 4, fill: C.green });
  A.pop(ti, tC, .4, 380, 170); sfx(tC + .05, 'boom', .6); shake(tC + .1, 5, .3);
  const mk = Mark(g, 880, 172, true, 1.5); A.pop(mk, W('b1', 'bessere') - .15, .35, 880, 172); sfx(W('b1', 'bessere') - .1, 'chime', .5);
  // fast alle Körperzellen
  const tK = W('b2', 'Körperzellen') - .35, cy = 440;
  const kinds = [['blut', 'Blut'], ['leber', 'Leber'], ['muskel', 'Muskel'], ['nerv', 'Nerv'], ['haut', 'Haut'], ['fett', 'Fett']];
  const xs = kinds.map(([k, lab], i) => { const x = 135 + i * 162, c = G(g); BodyCell(c, x, cy, k, .95); T(c, x, cy + 84, lab, { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 }); A.pop(c, tK + i * .08, .3, x, cy); return x; });
  sfx(tK, 'pop', .5); sfx(tK + .25, 'pop', .4);
  const em = [];
  xs.forEach(x => { for (let j = 0; j < 2; j++) { const w = G(g); Token(w, 0, 0, 'Cys C', { size: 17, fill: C.greenL }); em.push({ w, x, j }); } });
  const tE0 = tK + .35;
  A.add(t => em.forEach(({ w, x, j }) => {
    const k = t - tE0; if (k < 0) { w.style.opacity = 0; return; }
    const u = (k * .8 + j * .5) % 1, y = cy - 62 - u * 72;   // gleicher Takt in allen Zellen
    w.setAttribute('transform', `translate(${x},${y.toFixed(1)})`);
    w.style.opacity = (Math.min(1, k / .3) * Math.min(1, u * 6, (1 - u) * 4)).toFixed(2);
  }));
  const gm = Tag(g, 540, 590, 'gleichmäßig – im selben Takt', { size: 26, fill: C.green });
  A.pop(gm, W('b2', 'gleichmäßig') - .2, .3, 540, 590); sfx(W('b2', 'gleichmäßig') - .15, 'tick', .6);
  // egal wie viel Muskeln
  const tE = W('b2', 'egal') - .25;
  const cmp = G(g); Box(cmp, 60, 640, 960, 295, { title: 'CYSTATIN C IM BLUT', th: 38, tsize: 22, tfill: C.green });
  A.fade(cmp, tE - .1, .3);
  const p1 = G(g); Body(p1, 170, 800, .62, 0); T(p1, 170, 920, 'Durchschnitt', { size: 26, weight: 700, anchor: 'middle' }); A.pop(p1, tE, .3, 170, 800);
  const tMu = W('b2', 'Muskeln') - .2;
  const p2 = G(g); Body(p2, 640, 800, .62, 1); T(p2, 640, 920, 'viel Muskeln', { size: 26, weight: 700, anchor: 'middle' }); A.pop(p2, tMu, .3, 640, 800);
  sfx(tE + .05, 'pop', .5); sfx(tMu + .05, 'pop', .6);
  [[315, tE + .15], [785, tMu + .15]].forEach(([x, tb]) => {
    const b = G(g); el('line', { x1: x - 46, y1: 880, x2: x + 46, y2: 880, stroke: C.ink, 'stroke-width': 3 }, b); A.fade(b, tb - .1, .25);
    riseBar(A, g, x, 64, 880, 728, C.greenL, tb, .6);
  });
  const eq = G(g); T(eq, 478, 835, '=', { size: 96, weight: 700, anchor: 'middle', fill: C.green }); T(eq, 478, 880, 'gleich', { size: 24, font: F.mono, anchor: 'middle', fill: C.green });
  A.pop(eq, W('b2', 'hast') - .25, .3, 478, 810); sfx(W('b2', 'hast') - .2, 'chime', .6);
  const ok = Mark(g, 930, 790, true, .9); A.pop(ok, W('b2', 'hast') - .1, .3, 930, 790);
  // Kamera
  shot(t0 - .2, 1, 1, 540, 330, 1.12, { d: .8 });
  shot(tE - .4, 1, 1, 540, 640, 1.12, { d: .7 });
}});

// ---------------- C1: Studie · Leitlinie · Störfaktoren ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'STUDIE · LEITLINIE', build(g, A) {
  const t0 = S('b3') - .25;
  const sb = G(g); Box(sb, 60, 70, 960, 410, { title: 'STUDIE: MUSKELMASSE GEGEN BLUTWERT', th: 40, tsize: 22 });
  A.fade(sb, t0, .35); sfx(t0 + .05, 'whoosh', .5);
  const plot = (x0, lab, col, rising, tDots, tLine) => {
    const pg = G(g);
    el('path', { d: `M${x0},140 L${x0},390 L${x0 + 380},390`, fill: 'none', stroke: C.ink, 'stroke-width': 2.5 }, pg);
    T(pg, x0 + 380, 418, 'Muskelmasse →', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 });
    T(pg, x0 + 14, 152, lab, { size: 30, weight: 700, fill: col });
    A.fade(pg, t0 + .1, .3);
    const rr = RNG(rising ? 11 : 23), dots = G(g);
    for (let i = 0; i < 22; i++) { const u = .04 + .92 * rr(); const x = x0 + 22 + u * 340; const base = rising ? 362 - u * 168 : 280; const y = base + (rr() - .5) * (rising ? 62 : 74); el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 7.5, fill: col, opacity: .8, stroke: C.ink, 'stroke-width': 1.2 }, dots); }
    A.fade(dots, tDots, .45); sfx(tDots + .05, 'tick', .5);
    const ln = el('path', { d: rising ? `M${x0 + 20},362 L${x0 + 372},190` : `M${x0 + 20},280 L${x0 + 372},280`, fill: 'none', stroke: col === C.green ? '#2F5A37' : '#8A6420', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
    A.draw(ln, tLine, .5);
  };
  plot(110, 'Kreatinin', C.ochre, true, W('b3', 'Kreatinin') - .2, W('b3', 'zusammen') - .35);
  plot(590, 'Cystatin C', C.green, false, W('b3', 'Cystatin') - .2, W('b3', 'nicht') - .25);
  const l1 = T(g, 130, 205, 'klarer Zusammenhang', { size: 24, weight: 700, fill: '#8A6420' }); A.fade(l1, W('b3', 'zusammen') - .1, .3);
  const l2 = T(g, 960, 215, 'kein Zusammenhang', { size: 24, weight: 700, anchor: 'end', fill: '#2F5A37' }); A.fade(l2, W('b3', 'nicht') - .1, .3);
  sfx(W('b3', 'nicht') - .1, 'chime', .5);
  const sm = T(g, 960, 152, 'schematisch', { size: 18, font: F.mono, anchor: 'end', fill: C.ink3 }); A.fade(sm, t0 + .2, .3);
  const sy = StudyTag(g, 80, 455, 'Baxmann 2008 · 206 Gesunde', { size: 17 }); A.fade(sy, W('b3', 'Studie') - .15, .3);
  // b4: Leitlinie
  const tL = S('b4') - .25;
  const lb = G(g); Box(lb, 60, 500, 960, 210, { title: 'INTERNATIONALE NIEREN-LEITLINIE · KDIGO 2024', th: 40, tsize: 22 });
  DocIcon(lb, 150, 614, .76);
  T(lb, 232, 584, 'Cystatin C nutzen, wenn Kreatinin täuscht:', { size: 27, weight: 600 });
  T(lb, 1004, 698, 'Leitlinie, Tabelle 8', { size: 18, font: F.mono, anchor: 'end', fill: C.ink3 });
  A.fade(lb, tL, .35); sfx(tL + .05, 'whoosh', .5);
  const tA = W('b4', 'ausdrücklich') - .2;
  const hl = el('rect', { x: 226, y: 614, width: 0, height: 48, fill: C.ochreL, opacity: .9 }, g);
  A.add(t => hl.setAttribute('width', (472 * eOut(P(t, tA, .5))).toFixed(1)));
  sfx(tA + .05, 'whip', .4);
  const bb = T(g, 240, 650, 'Bodybuilder · Extremsport', { size: 36, weight: 700 }); A.fade(bb, W('b4', 'Cystatin') - .2, .3);
  const tBo = W('b4', 'Bodybuilder') - .25;
  const bp = G(g); Body(bp, 770, 646, .4, 1); A.pop(bp, tBo, .3, 770, 646);
  const bm = Mark(g, 872, 640, true, .8); A.pop(bm, tBo + .15, .3, 872, 640); sfx(tBo + .1, 'chime', .6);
  // b5: Störfaktoren
  const tW = S('b5') - .25;
  const wb = G(g); Box(wb, 60, 730, 960, 210, { title: 'ACHTUNG · AUCH CYSTATIN C HAT STÖRFAKTOREN', th: 40, tsize: 22, tfill: C.red });
  A.fade(wb, tW, .35); sfx(W('b5', 'Achtung') - .1, 'stamp', .6);
  const it = [[190, 'Kortison', W('b5', 'Kortison') - .2, p => Pill(p, 190, 828, 1.1, { c1: C.ochre })],
              [440, 'Schilddrüse', W('b5', 'Schilddrüse') - .2, p => Thyroid(p, 440, 828, .82)],
              [690, 'Entzündungen', W('b5', 'Entzündungen') - .2, p => Flame(p, 690, 826, .8)]];
  it.forEach(([x, lab, t, draw]) => { const c = G(g); draw(c); T(c, x, 916, lab, { size: 28, weight: 700, anchor: 'middle' }); A.pop(c, t, .3, x, 828); sfx(t + .05, 'pop', .6); });
  const tVf = W('b5', 'verfälschen') - .25;
  const vf = G(g); Trend(vf, 875, 815, 1, C.red, 1.2); Trend(vf, 925, 829, -1, C.blue, 1.2);
  T(vf, 900, 916, 'verfälscht', { size: 28, weight: 700, anchor: 'middle', fill: C.red });
  A.pop(vf, tVf, .3, 900, 822); sfx(tVf + .05, 'whip', .5);
  // Kamera
  shot(t0 - .05, 0, 2, 540, 280, 1.15, { d: .8 });
  shot(tL - .15, 0, 2, 540, 566, 1.12, { d: .7 });
  shot(tW - .1, 0, 2, 540, 720, 1.2, { d: .7 });
}});

// ---------------- C2: Harnstoff ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'HARNSTOFF', build(g, A) {
  section(S('c1') - .3, 3, '03 · HARNSTOFF');
  const t0 = S('c1') - .2;
  const tH = W('c1', 'Harnstoff') - .2;
  const ti = T(g, 80, 190, 'HARNSTOFF', { size: 104, weight: 700, ls: 4, fill: C.blue });
  A.pop(ti, tH, .4, 330, 160); sfx(tH + .05, 'boom', .5);
  const tEn = W('c1', 'entsteht') - .2;
  const sub = T(g, 84, 240, 'entsteht beim Abbau von Eiweiß', { size: 32, font: F.serif, italic: true, fill: C.ink2 }); A.fade(sub, tEn, .35);
  // Eiweiß-Kette → Abbau → Leber → Harnstoff → Niere
  const tAb = W('c1', 'Abbau') - .2;
  const cols = [C.rosaD, C.ochre, C.green, C.blue, C.rust, C.ochre];
  const lk = el('path', { d: 'M140,360 L330,360', stroke: C.ink, 'stroke-width': 5 }, g);
  A.fade(lk, tEn, .3, tAb, .25);
  const beads = cols.map((c, i) => { const b = el('circle', { cx: 140 + i * 38, cy: 360, r: 16, fill: c, stroke: C.ink, 'stroke-width': 2.5 }, g); A.fade(b, tEn, .3, tAb + 1.0, .3); return b; });
  A.add(t => beads.forEach((b, i) => {
    const k1 = eOut(P(t, tAb, .45)), k2 = eIO(P(t, tAb + .5, .6));
    const x1 = lerp(140 + i * 38, 118 + i * 52, k1), y1 = 360 + (i % 2 ? -14 : 12) * k1;
    b.setAttribute('cx', lerp(x1, 470 + (i % 3) * 18, k2).toFixed(1)); b.setAttribute('cy', lerp(y1, 352 + (i % 2) * 14, k2).toFixed(1));
  }));
  sfx(tAb, 'whip', .5);
  const gh = G(g); el('path', { d: 'M140,360 L330,360', stroke: C.ink, 'stroke-width': 5 }, gh); cols.forEach((c, i) => el('circle', { cx: 140 + i * 38, cy: 360, r: 16, fill: c, stroke: C.ink, 'stroke-width': 2.5 }, gh));
  A.fade(gh, tAb + .1, .4, null, .4, .3);
  const ew = T(g, 235, 420, 'Eiweiß', { size: 30, weight: 700, anchor: 'middle' }); A.fade(ew, W('c1', 'Eiweiß') - .2, .3);
  const lv = G(g); iconLiver(lv, 520, 360, 1.0); T(lv, 520, 432, 'Leber', { size: 26, weight: 700, anchor: 'middle' });
  A.fade(lv, tAb + .2, .35);
  const a1 = Arrow(g, 'M612,360 L670,360', { sw: 4, len: 14, w: 7 }); A.draw(a1, tAb + .95, .25);
  const hs = G(g); Token(hs, 760, 360, 'Harnstoff', { size: 26, fill: C.blueL }); A.pop(hs, tAb + 1.1, .3, 760, 360); sfx(tAb + 1.15, 'pop', .6);
  const a2 = Arrow(g, 'M840,360 L878,360', { sw: 4, len: 14, w: 7 }); A.draw(a2, tAb + 1.3, .2);
  const kd = G(g); Kidney(kd, 935, 350, .42, { vessels: false }); T(kd, 940, 432, 'Urin', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  A.fade(kd, tAb + 1.4, .3);
  // c2: was Harnstoff steigen lässt
  const tV = W('c2', 'Viel') - .2;
  const box = G(g); Box(box, 60, 490, 960, 310, { title: 'HARNSTOFF STEIGT BEI', th: 40, tsize: 22, tfill: C.blue });
  A.fade(box, tV - .1, .35);
  const drv = [[170, 'viel Protein', 'mehr Eiweiß-Abbau', W('c2', 'Protein') - .25, p => Shaker(p, 170, 618, .9)],
               [410, 'wenig Trinken', 'Niere spart Wasser', W('c2', 'Trinken') - .25, p => WaterGlass(p, 410, 618, .95, .12)],
               [650, 'harte Diät', 'Muskelabbau', W('c2', 'Diät') - .25, p => Plate(p, 662, 628, .95)]];
  drv.forEach(([x, lab, sub2, t, draw]) => { const c = G(g); draw(c); T(c, x, 718, lab, { size: 32, weight: 700, anchor: 'middle' }); T(c, x, 750, sub2, { size: 18, font: F.mono, anchor: 'middle', fill: C.ink2 }); A.pop(c, t, .3, x, 640); sfx(t + .05, 'pop', .6); });
  const tSt = W('c2', 'steigt') - .3;
  const gb = G(g); el('rect', { x: 830, y: 540, width: 70, height: 220, rx: 14, fill: '#FBF8F1', stroke: C.ink, 'stroke-width': 3 }, gb);
  T(gb, 865, 788, 'Harnstoff', { size: 26, weight: 700, anchor: 'middle', fill: C.blue });
  const lvl = el('rect', { x: 836, y: 0, width: 58, height: 0, rx: 10, fill: C.blueL, stroke: C.blue, 'stroke-width': 2 }, gb);
  A.add(t => { const f = .3 + .62 * eOut(P(t, tSt, .8)); const h = 208 * f; lvl.setAttribute('y', (754 - h).toFixed(1)); lvl.setAttribute('height', h.toFixed(1)); });
  A.fade(gb, tV, .35);
  const ga = Trend(g, 955, 600, 1, C.red, 1.4); A.pop(ga, tSt + .25, .3, 955, 600); sfx(tSt, 'rise', .6);
  // allein wenig Aussage
  const tAl = W('c2', 'Allein') - .2;
  const al = G(g); Kidney(al, 140, 868, .42, { vessels: false });
  T(al, 208, 896, '?', { size: 70, weight: 700, fill: C.rust });
  T(al, 262, 872, 'allein: wenig Aussage', { size: 40, weight: 700 }); T(al, 264, 910, 'über die Niere', { size: 26, font: F.mono, fill: C.ink2 });
  A.fade(al, tAl, .35); sfx(tAl + .05, 'tick', .6);
  // Kamera
  shot(t0 - .05, 1, 2, 540, 300, 1.15, { d: .8 });
  shot(tV - .2, 1, 2, 540, 700, 1.15, { d: .7 });
}});

// ---------------- D1: Fallserie · Narben ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'FALLSERIE · NARBEN', build(g, A) {
  section(S('d1') - .3, 4, '04 · ANABOLIKA & NIERE');
  const t0 = S('d1') - .2;
  const tFs = W('d1', 'Fallserie') - .25;
  const fb = G(g); Box(fb, 60, 70, 960, 410, { title: 'FALLSERIE · 10 KRAFTSPORTLER', th: 44, tsize: 24, tfill: C.rustD });
  T(fb, 1004, 100, 'Herlitz 2010 · J Am Soc Nephrol', { size: 18, font: F.mono, anchor: 'end', fill: C.paper });
  A.fade(fb, tFs, .35); sfx(tFs + .05, 'whoosh', .6);
  const tZ = W('d1', 'zehn') - .2, tNs = W('d1', 'Nierenschaden') - .2, tNe = W('d2', 'Neun') - .15;
  const ppl = [];
  for (let i = 0; i < 10; i++) { const x = 150 + (i % 5) * 125, y = 195 + Math.floor(i / 5) * 165, w = G(g); const b = Body(w, x, y, .5, 1); A.pop(w, tZ + i * .06, .25, x, y); ppl.push({ w, b, x, y }); }
  sfx(tZ, 'pop', .6); sfx(tZ + .3, 'pop', .5);
  A.add(t => ppl.forEach(({ b }, i) => b.setCol(t < tNs ? C.ink2 : (i === 9 && t > tNe ? C.ink4 : C.rust))));
  sfx(tNs + .05, 'stamp', .5);
  const tg1 = Tag(g, 300, 452, 'alle mit Nierenschaden', { size: 24, fill: C.red }); A.pop(tg1, tNs, .3, 300, 452, tNe - .1);
  const tg2 = Tag(g, 300, 452, '9 × Narben in den Filtern', { size: 24, fill: C.rustD }); A.pop(tg2, tNe, .3, 300, 452);
  const one = T(g, 650, 458, '1 × vergrößerte Filter', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink3 }); A.fade(one, tNe + .2, .3);
  sfx(tNe + .05, 'stamp', .7);
  const tJ = W('d1', 'jahrelangem') - .2;
  const jk = G(g); Syringe(jk, 860, 180, .8); Pill(jk, 880, 250, .9);
  T(jk, 870, 330, 'jahrelanger', { size: 30, weight: 700, anchor: 'middle' }); T(jk, 870, 366, 'Konsum', { size: 30, weight: 700, anchor: 'middle' });
  A.fade(jk, tJ, .35); sfx(tJ + .05, 'tick', .6);
  // Nierenfilter: gesund → vernarbt
  const gw = G(g);
  const gh = Glomerulus(gw, 300, 700, 130, { seed: 5 });
  const gs = Glomerulus(gw, 300, 700, 130, { seed: 5, scar: true });
  A.fade(gw, S('d2') - .25, .35);
  const tNa = W('d2', 'Narben') - .2;
  A.fade(gs, tNa, .5); sfx(tNa + .05, 'whip', .6); shake(tNa + .1, 4, .3);
  const lbl = G(g); T(lbl, 300, 902, 'Narben im Filter (FSGS)', { size: 32, weight: 700, anchor: 'middle', fill: C.rustD });
  T(lbl, 300, 934, 'fokal-segmentale Glomerulosklerose', { size: 18, font: F.mono, anchor: 'middle', fill: C.ink2 });
  A.fade(lbl, tNa + .2, .35);
  // d3: vermuteter Mechanismus
  const tVm = W('d3', 'Vermutlich') - .2;
  const vt = Tag(g, 790, 540, 'VERMUTUNG', { size: 24, fill: '#FBF8F1', stroke: C.rust, color: C.rust }); A.pop(vt, tVm, .3, 790, 540); sfx(tVm + .05, 'tick', .6);
  const tMm = W('d3', 'Muskelmasse') - .25, tHo = W('d3', 'Hormone') - .25;
  const r1 = G(g); Body(r1, 625, 655, .42, 1); T(r1, 686, 648, 'mehr Muskelmasse', { size: 30, weight: 700 }); T(r1, 688, 680, 'Filter arbeiten am Limit', { size: 18, font: F.mono, fill: C.ink2 });
  A.pop(r1, tMm, .3, 625, 655); sfx(tMm + .05, 'pop', .6);
  const r2 = G(g); TMol(r2, 625, 795, 30); T(r2, 686, 790, 'Hormone', { size: 30, weight: 700 }); T(r2, 688, 822, 'wirken direkt auf die Filter?', { size: 18, font: F.mono, fill: C.ink2 });
  A.pop(r2, tHo, .3, 625, 795); sfx(tHo + .05, 'pop', .6);
  const ar1 = Arrow(g, 'M570,650 L448,672', { color: C.red, sw: 5, len: 18, w: 9 }); A.draw(ar1, tMm + .2, .35);
  const ar2 = Arrow(g, 'M570,792 L448,752', { color: C.red, sw: 5, len: 18, w: 9 }); A.draw(ar2, tHo + .2, .35);
  // Überlastung: Filter pulsiert
  const tUe = W('d3', 'überlasten') - .15;
  A.add(t => { const k = P(t, tUe, 2.2); const sc = k > 0 && k < 1 ? 1 + .045 * Math.sin(k * Math.PI * 7) * Math.sin(k * Math.PI) : 1; gw.setAttribute('transform', `translate(300,700) scale(${sc.toFixed(4)}) translate(-300,-700)`); });
  sfx(tUe, 'rise', .5);
  // Kamera
  shot(t0 - .05, 0, 3, 540, 270, 1.15, { d: .8 });
  shot(S('d2') - .35, 0, 3, 540, 521, 1.0, { d: .7 });
  shot(S('d3') - .25, 0, 3, 560, 700, 1.12, { d: .7 });
}});

// ---------------- D2: spät erkannt · Verlauf ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'SPÄT ERKANNT · VERLAUF', build(g, A) {
  const t0 = S('d4') - .25;
  const cb = G(g); Box(cb, 60, 70, 960, 410, { title: 'WARUM DER SCHADEN SPÄT AUFFÄLLT', th: 40, tsize: 22 });
  A.fade(cb, t0, .35); sfx(t0 + .05, 'whoosh', .5);
  const ax = G(g);
  el('rect', { x: 132, y: 250, width: 828, height: 90, fill: 'url(#hGrey)', opacity: .5 }, ax);
  el('path', { d: 'M130,140 L130,420 L960,420', fill: 'none', stroke: C.ink, 'stroke-width': 2.5 }, ax);
  T(ax, 960, 448, 'Jahre →', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 });
  T(ax, 144, 152, 'Kreatinin', { size: 26, weight: 700, fill: C.ochre });
  T(ax, 960, 152, 'schematisch', { size: 18, font: F.mono, anchor: 'end', fill: C.ink3 });
  el('line', { x1: 130, y1: 340, x2: 960, y2: 340, stroke: C.green, 'stroke-width': 2.5, 'stroke-dasharray': '10 7' }, ax);
  T(ax, 950, 362, 'Normgrenze', { size: 18, font: F.mono, anchor: 'end', fill: C.green });
  T(ax, 950, 272, 'erhöht durch Muskeln', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2 });
  A.fade(ax, t0 + .1, .35);
  const tKc = W('d4', 'Kreatinin') - .2;
  const cv = el('path', { d: crPath([[150, 300], [280, 296], [420, 298], [540, 290], [640, 272], [740, 246], [840, 214], [950, 176]]), fill: 'none', stroke: C.ochre, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  A.draw(cv, tKc, 2.6); sfx(tKc + .1, 'rise', .4);
  const tSc = W('d4', 'Schaden') - .25;
  const m1 = G(g); el('line', { x1: 420, y1: 160, x2: 420, y2: 418, stroke: C.red, 'stroke-width': 3, 'stroke-dasharray': '8 6' }, m1);
  T(m1, 428, 180, 'Schaden beginnt', { size: 24, weight: 700, fill: C.red });
  A.fade(m1, tSc, .3); sfx(tSc + .05, 'tick', .6);
  const tSp = W('d4', 'spät') - .25;
  const m2 = G(g); el('circle', { cx: 740, cy: 246, r: 15, fill: 'none', stroke: C.ink, 'stroke-width': 3.5 }, m2);
  T(m2, 726, 222, 'fällt erst hier auf', { size: 24, weight: 700, anchor: 'end' });
  Dim(m2, 420, 398, 740, 398, 'lange unbemerkt', { off: -12, size: 18 });
  A.fade(m2, tSp, .3); sfx(tSp + .05, 'stamp', .6);
  // d5: nach dem Absetzen
  const t5 = S('d5') - .3;
  const bot = G(g); A.fade(bot, 0, .01, S('e2') - .6, .4);
  const ob = G(bot); Box(ob, 60, 500, 960, 440, { title: 'NACH DEM ABSETZEN · 8 VON 10 NACHBEOBACHTET', th: 40, tsize: 22 });
  A.fade(ob, t5, .35); sfx(t5 + .05, 'whoosh', .5);
  const pp = [];
  for (let i = 0; i < 8; i++) { const x = 130 + i * 100, w = G(bot); const b = Body(w, x, 652, .45, 1); A.pop(w, t5 + .15 + i * .04, .25, x, 652); pp.push({ b, x }); }
  const tBe = W('d5', 'besserten') - .2, tEi = W('d5', 'Einer') - .2, tDi = W('d5', 'Dialyse') - .25;
  pp.slice(0, 7).forEach(({ x }, i) => { const m = Mark(bot, x, 570, true, .45); A.pop(m, tBe + i * .07, .25, x, 570); });
  A.add(t => pp.forEach(({ b }, i) => b.setCol(i < 7 ? (t > tBe ? C.green : C.ink2) : (t > tEi ? C.red : C.ink2))));
  sfx(tBe, 'chime', .5); sfx(tEi + .05, 'tick', .6);
  const l1 = T(bot, 90, 780, '7 × Werte stabil oder besser', { size: 34, weight: 700, fill: C.green }); A.fade(l1, W('d5', 'meisten') - .25, .3);
  const dl = G(bot); DialysisIcon(dl, 945, 652, .65); A.pop(dl, tDi, .3, 945, 652); sfx(tDi + .05, 'stamp', .7);
  const l2 = T(bot, 1000, 780, '1 × Dialyse', { size: 34, weight: 700, fill: C.red, anchor: 'end' }); A.fade(l2, tDi, .3);
  const sy = StudyTag(bot, 80, 868, 'Herlitz 2010 · Ø 2,2 Jahre beobachtet\nplus RAAS-Hemmer, weniger Eiweiß & Training\n1 Rückfall nach erneutem Konsum', { size: 17 });
  A.fade(sy, W('d5', 'meisten') + .1, .35);
  // Kamera
  shot(t0 - .05, 1, 3, 540, 290, 1.12, { d: .8 });
  shot(t5 - .1, 1, 3, 540, 720, 1.12, { d: .7 });
}});

// ---------------- E1: Merke ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'MERKE', build(g, A) {
  section(S('e1') - .3, 5, '05 · MERKE');
  const t0 = S('e1') - .2;
  const cd = G(g); Card(cd, 70, 100, 940, 700, 'MERKE · BEI VIEL MUSKELN', { th: 66, tsize: 36 });
  A.fade(cd, t0, .35); sfx(W('e1', 'Merke') - .05, 'stamp', .8);
  [330, 520].forEach(y => { const ln = el('line', { x1: 100, y1: y, x2: 980, y2: y, stroke: C.ink4, 'stroke-width': 2, 'stroke-dasharray': '8 6' }, g); A.fade(ln, t0 + .2, .3); });
  const row = (y, ok, head, hcol, s1, s2, t, extra) => {
    const r = G(g); Mark(r, 150, y - 18, ok, 1.15);
    T(r, 214, y, head, { size: 62, weight: 700, fill: hcol });
    T(r, 216, y + 46, s1, { size: 23, font: F.mono, fill: C.ink2 });
    if (s2) T(r, 216, y + 78, s2, { size: 23, font: F.mono, fill: ok ? C.ink2 : C.rust });
    if (extra) extra(r);
    A.pop(r, t, .35, 540, y - 20); sfx(t + .05, ok ? 'chime' : 'tick', .6);
  };
  row(236, true, 'Cystatin C', C.green, 'hängt kaum von der Muskelmasse ab', 'Leitlinie: oft mit Kreatinin kombiniert', W('e1', 'Cystatin') - .25);
  row(426, true, 'Eiweiß im Urin', C.blue, 'früher Hinweis auf Schäden an den Filtern', '(Albumin im Urin)', W('e1', 'Eiweiß') - .2, r => Cup(r, 905, 410, .8));
  row(616, false, 'Kreatinin allein', C.ink3, 'bei viel Muskeln oft falsch hoch', 'nicht direkt nach hartem Training messen', W('e1', 'mehr') - .15);
  shot(S('e1') - .25, 0, 4, 540, 450, 1.08, { d: .8 });
}});

// ---------------- E2: Serie komplett · Quellen (Outro) ----------------
CELLS.push({ c: 1, r: 4, code: 'E2', title: 'SERIE · QUELLEN', build(g, A) {
  const t0 = S('e2') - .4;
  // oben (sichtbar über der CTA-Karte)
  const sr = G(g);
  T(sr, 80, 150, 'SERIE BLUTWERTE · KOMPLETT', { size: 26, font: F.mono, weight: 600, fill: C.rust, ls: 2 });
  [['1', 'Blut', 'Blutbild · Fette · ApoB', C.red], ['2', 'Leber', 'ALT · AST · GGT', C.ochre], ['3', 'Niere', 'Kreatinin · Cystatin C', C.blue]].forEach(([n, head, sub, col], i) => {
    const x = 80 + i * 310;
    el('rect', { x, y: 176, width: 290, height: 156, fill: '#FBF8F1', stroke: C.ink, 'stroke-width': 3 }, sr);
    el('rect', { x, y: 176, width: 10, height: 156, fill: col }, sr);
    Badge(sr, x + 46, 214, n, { r: 20, fill: col });
    T(sr, x + 76, 222, 'TEIL ' + n, { size: 20, font: F.mono, weight: 600, fill: C.ink2, ls: 2 });
    T(sr, x + 26, 286, head, { size: 46, weight: 700 });
    T(sr, x + 26, 318, sub, { size: 18, font: F.mono, fill: C.ink2 });
  });
  Mark(sr, 80 + 2 * 310 + 250, 214, true, .55);
  A.fade(sr, t0, .4);
  // unten (sichtbar unter der CTA-Karte)
  const q = G(g); Box(q, 60, 662, 960, 262, { title: 'QUELLEN (AUSWAHL)', th: 36, tsize: 20 });
  ['Baxmann 2008 · Clin J Am Soc Nephrol (206 Gesunde)', 'KDIGO 2024 · CKD-Leitlinie, Tabelle 8 (Cystatin C)', 'Herlitz 2010 · J Am Soc Nephrol (10 Fälle)', 'NIDDK · Factors Affecting eGFR Accuracy', 'Fallserie = Zusammenhang, kein Beweis'].forEach((s, i) => T(q, 82, 730 + i * 38, s, { size: 21, font: F.mono, fill: i === 4 ? C.rust : C.ink2 }));
  A.fade(q, t0, .4);
  shot(S('e2') + .2, 1, 4, 540, 521, 1.0, { d: .7 });
  sfx(S('e2') + .2, 'whoosh', .8);
}});
