// =============== Bibliothek: wiederverwendbare Piktogramme aus den Folgen 1–6 (nach kit.js / kit_lab.js laden) ===============
// Herkunft steht über jeder Funktion. Größen und Aufrufe: siehe katalog_*.png und API.md.
// --- aus niere: crPath ---
// glatte Kurve durch Punkte (Catmull-Rom → Bézier)
const crPath = pp => { let d = `M${pp[0][0]},${pp[0][1]}`; for (let i = 0; i < pp.length - 1; i++) { const p0 = pp[Math.max(0, i - 1)], p1 = pp[i], p2 = pp[i + 1], p3 = pp[Math.min(pp.length - 1, i + 2)]; d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]},${p2[1]}`; } return d; };

// --- aus niere: riseBar ---
// wachsender Balken (Basis y0, Ziel yTop)
function riseBar(A, p, x, w, y0, yTop, col, t, d = .7) {
  const b = el('rect', { x: x - w / 2, y: y0, width: w, height: 0, fill: col, stroke: C.ink, 'stroke-width': 2.5 }, p);
  A.add(tt => { const k = eOut(P(tt, t, d)); const y = lerp(y0, yTop, k); b.setAttribute('y', y.toFixed(1)); b.setAttribute('height', (y0 - y).toFixed(1)); b.style.display = k <= 0 ? 'none' : ''; });
  return b;
}

// --- aus niere: Body ---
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

// --- aus niere: PowderTub ---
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

// --- aus niere: Steak ---
// Steak
function Steak(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-70,-20 C-70,-52 -20,-60 20,-50 C64,-40 80,-10 66,20 C54,46 10,54 -30,46 C-64,38 -70,12 -70,-20Z', fill: '#9E3B32', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('path', { d: 'M-52,-16 C-30,-36 10,-38 42,-22', fill: 'none', stroke: C.fat, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-40,14 C-20,4 0,8 16,22', fill: 'none', stroke: C.fat, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .8 }, g);
  el('circle', { cx: 34, cy: 6, r: 12, fill: C.fat, stroke: C.ink, 'stroke-width': 2 }, g);
  return g;
}

// --- aus niere: Shaker ---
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

// --- aus niere: WaterGlass ---
// Wasserglas, fast leer
function WaterGlass(p, x, y, s = 1, lvl = .15) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const hw = yy => 34 - 6 * (yy + 50) / 100, ly = 50 - 100 * lvl;
  el('path', { d: `M${-hw(ly) + 3},${ly} L${hw(ly) - 3},${ly} L25,47 L-25,47Z`, fill: C.h2o, opacity: .85 }, g);
  el('path', { d: 'M-34,-50 L34,-50 L28,50 L-28,50Z', fill: 'none', stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  el('path', { d: 'M-22,-40 L-18,30', stroke: '#fff', 'stroke-width': 5, opacity: .5, 'stroke-linecap': 'round' }, g);
  return g;
}

// --- aus niere: Plate ---
// Teller mit kleiner Portion (harte Diät)
function Plate(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('ellipse', { rx: 70, ry: 30, fill: '#F7F3EA', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('ellipse', { rx: 46, ry: 18, fill: 'none', stroke: C.ink3, 'stroke-width': 2 }, g);
  el('ellipse', { cx: 6, cy: -2, rx: 12, ry: 7, fill: C.green, stroke: C.ink, 'stroke-width': 2 }, g);
  el('path', { d: 'M-96,-34 L-96,32 M-104,-34 L-104,-12 M-88,-34 L-88,-12 M-104,-12 L-88,-12', stroke: C.ink, 'stroke-width': 3, 'stroke-linecap': 'round', fill: 'none' }, g);
  return g;
}

// --- aus niere: Thyroid ---
// Schilddrüse (Schmetterling vor der Luftröhre)
function Thyroid(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -9, y: -60, width: 18, height: 112, rx: 8, fill: C.beige, stroke: C.ink, 'stroke-width': 2.5 }, g);
  [-44, -26, -8, 10, 28].forEach(yy => el('line', { x1: -9, y1: yy, x2: 9, y2: yy, stroke: C.ink3, 'stroke-width': 2 }, g));
  el('path', { d: 'M-8,-4 C-20,-42 -62,-50 -68,-10 C-72,28 -40,46 -14,24 C-8,18 8,18 14,24 C40,46 72,28 68,-10 C62,-50 20,-42 8,-4Z', fill: C.rosa, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  return g;
}

// --- aus niere: Flame ---
// Flamme (Entzündung)
function Flame(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M0,-62 C22,-32 44,-14 40,18 C36,46 16,58 0,58 C-16,58 -40,46 -40,16 C-40,-8 -22,-18 -14,-36 C-8,-22 -4,-14 4,-10 C8,-28 4,-46 0,-62Z', fill: C.orange, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  el('path', { d: 'M0,10 C10,22 16,30 14,40 C12,50 4,54 0,54 C-8,54 -16,48 -14,38 C-12,28 -4,22 0,10Z', fill: C.ochreL }, g);
  return g;
}

// --- aus niere: DialysisIcon ---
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

// --- aus niere: DocIcon ---
// Leitlinien-Dokument mit markierter Zeile
function DocIcon(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-50,-66 L28,-66 L50,-44 L50,66 L-50,66Z', fill: '#FBF8F1', stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  el('path', { d: 'M28,-66 L28,-44 L50,-44', fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  el('rect', { x: -40, y: 8, width: 80, height: 18, fill: C.ochreL }, g);
  [-34, -18, -2, 17, 36].forEach((yy, i) => el('line', { x1: -34, y1: yy, x2: i === 4 ? 6 : 34, y2: yy, stroke: i === 3 ? C.ink : C.ink3, 'stroke-width': 4, 'stroke-linecap': 'round' }, g));
  return g;
}

// --- aus niere: BodyCell ---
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

// --- aus niere: UrineCup ---
// Urinbecher
function UrineCup(p, x, y, s = 1, col = C.urine) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-40,-50 L40,-50 L32,56 L-32,56Z', fill: '#F7F3EA' }, g);
  el('path', { d: 'M-37,-8 L37,-8 L32,56 L-32,56Z', fill: col }, g);
  [[-12, 20], [8, 34], [14, 8]].forEach(([cx, cy]) => el('circle', { cx, cy, r: 5, fill: '#fff', stroke: C.ink3, 'stroke-width': 1.5 }, g));
  el('path', { d: 'M-40,-50 L40,-50 L32,56 L-32,56Z', fill: 'none', stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  el('rect', { x: -46, y: -64, width: 92, height: 18, rx: 4, fill: C.ink2, stroke: C.ink, 'stroke-width': 2 }, g);
  return g;
}

// --- aus leber: Hepato ---
// Leberzelle (Sechseck) mit Kern
function Hepato(p, x, y, r) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const pp = []; for (let i = 0; i < 6; i++) pp.push(pol(0, 0, i * 60 - 90, r));
  g.body = el('polygon', { points: pts(pp), fill: '#D9A08A', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  g.dmg = el('polygon', { points: pts(pp), fill: C.paper, opacity: 0 }, g);
  el('circle', { cx: -r * .2, cy: -r * .14, r: r * .22, fill: '#9C5A49', stroke: C.ink, 'stroke-width': 2 }, g);
  el('circle', { cx: -r * .26, cy: -r * .2, r: r * .06, fill: C.ink, opacity: .5 }, g);
  return g;
}

// --- aus leber: Gut ---
// Dünndarm als Schlinge
function Gut(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const d = 'M-200,-30 C-200,-100 -120,-100 -120,-30 C-120,40 -40,40 -40,-30 C-40,-100 40,-100 40,-30 C40,40 120,40 120,-30 C120,-100 200,-100 200,-30 C200,30 200,70 150,70 L-150,70';
  el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': 42, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  el('path', { d, fill: 'none', stroke: C.rosa, 'stroke-width': 34, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  el('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': 6, opacity: .25, 'stroke-linecap': 'round', transform: 'translate(-3,-7)' }, g);
  return g;
}

// --- aus leber: Tubeway ---
// Gefäß als dicke Linie mit Kontur
function Tubeway(p, d, col, w = 18, o = {}) {
  const g = G(p);
  el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': o.dash }, g);
  el('path', { d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': o.dash }, g);
  return g;
}

// --- aus leber: Eye ---
// Auge (Lederhaut farbig: gelb = Gelbsucht)
function Eye(p, x, y, s = 1, scl = '#E6CF4A') {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-80,0 C-50,-48 50,-48 80,0 C50,48 -50,48 -80,0Z', fill: scl, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('circle', { r: 30, fill: '#6B4A2E', stroke: C.ink, 'stroke-width': 2.5 }, g);
  el('circle', { r: 13, fill: C.ink }, g);
  el('circle', { cx: -9, cy: -10, r: 6, fill: '#fff', opacity: .85 }, g);
  return g;
}

// --- aus leber: CoffeeCup ---
// Urinbecher
function CoffeeCup(p, x, y, s = 1, col = '#8A5A1E') {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-40,-50 L40,-50 L32,56 L-32,56Z', fill: '#F7F3EA' }, g);
  el('path', { d: 'M-37,-8 L37,-8 L32,56 L-32,56Z', fill: col, opacity: .92 }, g);
  el('path', { d: 'M-40,-50 L40,-50 L32,56 L-32,56Z', fill: 'none', stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  el('rect', { x: -46, y: -64, width: 92, height: 18, rx: 4, fill: C.ink2, stroke: C.ink, 'stroke-width': 2 }, g);
  return g;
}

// --- aus leber: Person ---
// Person (Piktogramm)
function Person(p, x, y, s = 1, col = C.ink2) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('circle', { cx: 0, cy: -40, r: 20, fill: col }, g);
  el('path', { d: 'M-34,32 C-34,-6 -18,-14 0,-14 C18,-14 34,-6 34,32Z', fill: col }, g);
  return g;
}

// --- aus leber: BileDuct ---
// Gallengang mit Pfropf (Stau)
function BileDuct(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-130,-60 C-80,-60 -60,-40 -30,-20', fill: 'none', stroke: C.ink, 'stroke-width': 46, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-130,-60 C-80,-60 -60,-40 -30,-20', fill: 'none', stroke: '#5E8A4E', 'stroke-width': 38, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-30,-20 C10,6 60,30 130,40', fill: 'none', stroke: C.ink, 'stroke-width': 24, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-30,-20 C10,6 60,30 130,40', fill: 'none', stroke: C.greenL, 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
  g.plug = el('ellipse', { cx: -22, cy: -15, rx: 24, ry: 18, fill: '#4A3A2A', stroke: C.ink, 'stroke-width': 2.5, transform: 'rotate(32,-22,-15)' }, g);
  return g;
}

// --- aus blutwerte: Marrow ---
// Knochenmark: Knochen mit aufgeschnittenem, rotem Mark
function Marrow(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s}) rotate(-12)` });
  el('path', { d: 'M-88,-16 L88,-16 C96,-44 130,-40 124,-14 C138,-6 138,6 124,14 C130,40 96,44 88,16 L-88,16 C-96,44 -130,40 -124,14 C-138,6 -138,-6 -124,-14 C-130,-40 -96,-44 -88,-16Z', fill: C.beige, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('rect', { x: -78, y: -9, width: 156, height: 18, rx: 9, fill: '#B84A3B', stroke: C.ink, 'stroke-width': 2 }, g);
  for (let i = 0; i < 7; i++) el('circle', { cx: -66 + i * 22, cy: (i % 2 ? -2 : 2), r: 4.5, fill: '#E58A78' }, g);
  return g;
}

// --- aus mitochondrien: Mito ---
// ---------- shared glyphs for this video ----------
// mitochondrion: outer membrane, inner membrane with finger-like cristae alternating from top and bottom, matrix
function Mito(p, cx, cy, rx, ry, o = {}) {
  const g = G(p, { transform: `translate(${cx},${cy}) rotate(${o.rot || 0})` });
  const sick = o.sick, sw = o.sw || 3;
  const col = o.fill || (sick ? '#C9B8A6' : C.rosa), inner = o.inner || (sick ? '#E6DCCF' : C.rosaL);
  g.outer = el('ellipse', { rx, ry, fill: col, stroke: C.ink, 'stroke-width': sw }, g);
  const gap = Math.max(4, Math.min(rx, ry) * .14), ix = rx - gap, iy = ry - gap;
  const n = o.cristae || Math.max(3, Math.round(rx / 34));
  const sp = 1.64 * ix / n, w = Math.max(2.5, sp * .21);
  const yA = x => iy * Math.sqrt(Math.max(0, 1 - (x / ix) ** 2));
  const folds = []; for (let i = 0; i < n; i++) folds.push({ x: -ix * .82 + sp * (i + .5), top: i % 2 === 0 });
  let d = `M${-ix},0`;
  const arc = (x0, x1, sgn) => { const N = Math.max(3, Math.ceil(Math.abs(x1 - x0) / 5)); for (let k = 1; k <= N; k++) { const x = x0 + (x1 - x0) * k / N; d += ` L${x.toFixed(1)},${(sgn * yA(x)).toFixed(1)}`; } };
  const dep = f => 2 * yA(f.x) * (sick ? .32 : .74);
  let xc = -ix;
  for (const f of folds.filter(f => f.top)) {
    arc(xc, f.x - w, -1); const tip = -yA(f.x) + dep(f);
    d += ` L${(f.x - w).toFixed(1)},${(tip - w).toFixed(1)} Q${f.x.toFixed(1)},${(tip + w * 1.3).toFixed(1)} ${(f.x + w).toFixed(1)},${(tip - w).toFixed(1)} L${(f.x + w).toFixed(1)},${(-yA(f.x + w)).toFixed(1)}`;
    xc = f.x + w;
  }
  arc(xc, ix, -1); xc = ix;
  for (const f of folds.filter(f => !f.top).reverse()) {
    arc(xc, f.x + w, 1); const tip = yA(f.x) - dep(f);
    d += ` L${(f.x + w).toFixed(1)},${(tip + w).toFixed(1)} Q${f.x.toFixed(1)},${(tip - w * 1.3).toFixed(1)} ${(f.x - w).toFixed(1)},${(tip + w).toFixed(1)} L${(f.x - w).toFixed(1)},${yA(f.x - w).toFixed(1)}`;
    xc = f.x - w;
  }
  arc(xc, -ix, 1); d += 'Z';
  g.inner = el('path', { d, fill: inner, stroke: C.ink, 'stroke-width': sw * .7, 'stroke-linejoin': 'round' }, g);
  if (sick) {
    el('path', { d: `M${-rx * .12},${-ry} L${-rx * .02},${-ry * .5} L${-rx * .16},${-ry * .22}`, fill: 'none', stroke: C.ink, 'stroke-width': Math.max(1.6, sw * .75) }, g);
    el('ellipse', { rx, ry, fill: 'url(#hGrey)', opacity: .45 }, g);
  }
  if (o.dna) [[-.5, .02], [.46, -.06]].forEach(([fx, fy]) => el('circle', { cx: fx * rx, cy: fy * ry, r: Math.max(5, rx * .045), fill: 'none', stroke: C.blue, 'stroke-width': 2.2 }, g));
  if (o.ribo) { const rr = RNG(3); for (let i = 0; i < 14; i++) { const x = (rr() - .5) * 1.5 * ix, y = (rr() - .5) * 1.2 * iy; if ((x / ix) ** 2 + (y / iy) ** 2 < .75) el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 2.2, fill: C.ink2 }, g); } }
  return g;
}

// --- aus mitochondrien: Spark ---
// small reactive-oxygen spark
function Spark(p, x, y, r = 14, col = C.red) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const pp = []; for (let i = 0; i < 16; i++) pp.push(pol(0, 0, i * 22.5, i % 2 ? r * .42 : r));
  el('polygon', { points: pts(pp), fill: C.orange, stroke: col, 'stroke-width': 1.6 }, g);
  return g;
}

// --- aus mitochondrien: Proton ---
// proton glyph
function Proton(p, x, y, r = 12) { const g = G(p, { transform: `translate(${x},${y})` }); el('circle', { r, fill: C.red, stroke: C.ink, 'stroke-width': 1.4 }, g); T(g, 0, r * .42, 'H^{+}', { size: r * 1.05, weight: 700, anchor: 'middle', fill: '#fff' }); return g; }

// --- aus mitochondrien: RespChain ---
// respiratory chain strip in the inner membrane: complexes I–IV + ATP synthase. Returns {g, pos, parts, y}
function RespChain(p, x, y, w, o = {}) {
  const g = G(p); const h = 60;
  el('rect', { x, y: y - h / 2, width: w, height: h, fill: 'url(#lipid)', stroke: C.ink, 'stroke-width': 1.5 }, g);
  if (o.top !== '') T(g, x + 6, y - h / 2 - 26, o.top || 'Intermembranraum', { size: 20, font: F.mono, fill: C.ink2 });
  if (o.bottom !== '') T(g, x + 6, y + h / 2 + 24, o.bottom || 'Matrix', { size: 20, font: F.mono, fill: C.ink2 });
  const pos = { I: x + w * .2, II: x + w * .33, III: x + w * .46, IV: x + w * .64, V: x + w * .86 };
  const box = (k, cx, bw, bh, dy, fill, fs = 30) => { const b = G(g); el('rect', { x: cx - bw / 2, y: y - bh / 2 + dy, width: bw, height: bh, rx: 16, fill, stroke: C.ink, 'stroke-width': 2.5 }, b); T(b, cx, y + dy + fs * .33, k, { size: fs, weight: 700, anchor: 'middle', font: F.mono, fill: C.ink }); return b; };
  const parts = {};
  parts.I = box('I', pos.I, 88, 120, 14, '#E8B9A6');
  parts.II = box('II', pos.II, 56, 62, 22, '#E3D2B4', 22);
  parts.III = box('III', pos.III, 84, 104, 0, '#E7C98F');
  parts.IV = box('IV', pos.IV, 78, 100, 0, '#BFD3C0');
  const V = G(g); const vx = pos.V;
  el('rect', { x: vx - 40, y: y - 36, width: 80, height: 72, rx: 12, fill: '#C9D6E2', stroke: C.ink, 'stroke-width': 2.5 }, V);
  el('rect', { x: vx - 9, y: y + 34, width: 18, height: 40, fill: '#C9D6E2', stroke: C.ink, 'stroke-width': 2 }, V);
  const head = G(V, { transform: `translate(${vx},${y + 106})` });
  for (let i = 0; i < 6; i++) { const [hx, hy] = pol(0, 0, i * 60, 26); el('circle', { cx: hx, cy: hy, r: 19, fill: i % 2 ? '#9FB8CC' : '#C9D6E2', stroke: C.ink, 'stroke-width': 2 }, head); }
  T(V, vx, y - 48, 'ATP-Synthase', { size: 22, weight: 600, anchor: 'middle' });
  parts.V = V; parts.head = head;
  const qx = (pos.I + pos.III) / 2 + 8, q = G(g); el('circle', { cx: qx, cy: y + 4, r: 13, fill: C.ochre, stroke: C.ink, 'stroke-width': 2 }, q); T(q, qx, y + 11, 'Q', { size: 18, weight: 700, anchor: 'middle' });
  const cxx = (pos.III + pos.IV) / 2, cy_ = G(g); el('circle', { cx: cxx, cy: y - 42, r: 12, fill: C.red, stroke: C.ink, 'stroke-width': 2 }, cy_); T(cy_, cxx, y - 36, 'c', { size: 17, weight: 700, anchor: 'middle', fill: '#fff' });
  return { g, pos, parts, y, h, qx, cx: cxx };
}

// --- aus mitochondrien: Electron ---
// electron glyph
function Electron(p, x, y, r = 11) { const g = G(p, { transform: `translate(${x},${y})` }); el('circle', { r, fill: C.blue, stroke: C.ink, 'stroke-width': 1.5 }, g); T(g, 0, r * .45, 'e⁻', { size: r * 1.1, weight: 700, anchor: 'middle', fill: '#fff' }); return g; }

// --- aus mitochondrien: blobPath ---
// irregular cell blob (polar noise)
function blobPath(cx, cy, R, amps, seed = 0, sx = 1, sy = 1) {
  const n = 72, pp = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2; let r = R;
    amps.forEach(([k, amp, ph]) => r += R * amp * Math.sin(k * a + ph + seed));
    pp.push([cx + Math.cos(a) * r * sx, cy + Math.sin(a) * r * sy]);
  }
  // smooth closed path through points (Catmull-Rom → Bézier)
  let d = `M${pp[0][0].toFixed(1)},${pp[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pp[(i - 1 + n) % n], p1 = pp[i], p2 = pp[(i + 1) % n], p3 = pp[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
}

// --- aus mitochondrien: Macrophage ---
// macrophage (immune cell) with kidney nucleus
function Macrophage(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: blobPath(0, 0, 86, [[5, .1, 0], [9, .05, 1.3], [3, .06, .4]]), fill: '#D9E3D2', stroke: C.ink, 'stroke-width': 3 }, g);
  el('path', { d: 'M-34,-20 C-30,-46 22,-50 30,-22 C36,-2 18,4 8,0 C-2,-4 -8,8 -2,22 C-14,36 -40,10 -34,-20Z', fill: '#9DB39A', stroke: C.ink, 'stroke-width': 2.4 }, g);
  [[40, 30], [-44, 40], [30, -52], [-60, -14]].forEach(([dx, dy]) => el('circle', { cx: dx, cy: dy, r: 6, fill: '#B9CDB4', stroke: C.ink2, 'stroke-width': 1.2 }, g));
  return g;
}

// --- aus mitochondrien: CD38 ---
// CD38 ecto-enzyme glyph (stalk + two-lobed head), pointing up from membrane at (x,y)
function CD38(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -6, y: -34, width: 12, height: 40, fill: C.rosaD, stroke: C.ink, 'stroke-width': 2 }, g);
  const head = G(g, { transform: 'translate(0,-58)' });
  el('path', { d: 'M-34,6 C-44,-24 -10,-34 -2,-14 L2,-14 C10,-34 44,-24 34,6 C24,22 -24,22 -34,6Z', fill: C.rosa, stroke: C.ink, 'stroke-width': 2.6 }, head);
  el('path', { d: 'M-8,-6 L0,4 L8,-6', fill: 'none', stroke: C.ink, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, head); // active cleft
  g.head = head; return g;
}

// --- aus mitochondrien: Cardiomyocyte ---
// cardiomyocyte: striated rectangle with intercalated discs, myofibrils, rows of mitochondria, nuclei
function Cardiomyocyte(p, x, y, w = 360, h = 130) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const zig = (x0, k) => { let d = `M${x0},${-h / 2}`; for (let i = 1; i <= 6; i++) d += ` L${x0 + (i % 2 ? k : 0)},${-h / 2 + i * h / 6}`; return d; };
  el('path', { d: `M${-w / 2},${-h / 2} L${w / 2},${-h / 2} L${w / 2 + 12},${-h / 2 + h / 3} L${w / 2},${h / 2} L${-w / 2},${h / 2} L${-w / 2 - 12},${h / 2 - h / 3}Z`, fill: C.rosaL, stroke: C.ink, 'stroke-width': 3 }, g);
  for (let r = 0; r < 4; r++) { // myofibrils with sarcomere stripes
    const yy = -h / 2 + 14 + r * (h - 28) / 3.2;
    el('rect', { x: -w / 2 + 14, y: yy, width: w - 28, height: 14, fill: C.rosa, stroke: 'none' }, g);
    for (let k = -w / 2 + 22; k < w / 2 - 14; k += 22) el('line', { x1: k, y1: yy, x2: k, y2: yy + 14, stroke: C.rosaD, 'stroke-width': 2 }, g);
  }
  for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) { // mitochondria between fibrils
    const yy = -h / 2 + 35 + r * (h - 28) / 3.2, xx = -w / 2 + 34 + k * (w - 60) / 8.6;
    el('ellipse', { cx: xx, cy: yy, rx: 13, ry: 5.5, fill: C.ochre, stroke: C.ink, 'stroke-width': 1.2 }, g);
  }
  el('ellipse', { cx: -30, cy: 0, rx: 26, ry: 13, fill: C.blueL, stroke: C.ink, 'stroke-width': 2 }, g);
  el('path', { d: zig(-w / 2 + 2, 8), fill: 'none', stroke: C.ink, 'stroke-width': 2.4 }, g);
  return g;
}

// --- aus mitochondrien: Neuron ---
// neuron: soma + dendrites + axon; returns group with .soma
function Neuron(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const dd = ['M-50,-30 L-110,-80 L-150,-84 M-110,-80 L-130,-118', 'M-56,10 L-130,20 L-166,4 M-130,20 L-160,50', 'M-30,48 L-70,104 L-60,140 M-70,104 L-108,120', 'M-10,-58 L-20,-118 L4,-150 M-20,-118 L-56,-140', 'M30,-48 L66,-104 L104,-112'];
  const den = G(g); dd.forEach(d => { el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, den); el('path', { d, fill: 'none', stroke: C.beige, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, den); });
  const ax = 'M58,12 C120,20 180,0 250,12 C290,18 330,10 360,14';
  el('path', { d: ax, fill: 'none', stroke: C.ink, 'stroke-width': 11, 'stroke-linecap': 'round' }, g);
  el('path', { d: ax, fill: 'none', stroke: C.beige, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  [130, 200, 270].forEach(px => el('rect', { x: px, y: 2, width: 40, height: 22, rx: 11, fill: C.ochreL, stroke: C.ink, 'stroke-width': 1.6 }, g)); // myelin
  const soma = el('path', { d: blobPath(0, 0, 64, [[3, .08, .5], [5, .05, 1]]), fill: C.beige, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('circle', { cx: -8, cy: -6, r: 22, fill: C.beigeD, stroke: C.ink, 'stroke-width': 2 }, g);
  g.soma = soma; g.den = den; return g;
}

// --- aus mitochondrien: Can ---
// supplement can (cylinder) with label
function Can(p, x, y, s = 1, label = 'NAD⁺') {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-60,-80 L-60,80 A60,16 0 0 0 60,80 L60,-80', fill: C.paperD, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('ellipse', { cx: 0, cy: -80, rx: 60, ry: 16, fill: C.beige, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('rect', { x: -60, y: -96, width: 120, height: 16, fill: C.ink2, stroke: C.ink, 'stroke-width': 2 }, g);
  el('ellipse', { cx: 0, cy: -96, rx: 60, ry: 16, fill: C.ink3, stroke: C.ink, 'stroke-width': 2.5 }, g);
  el('rect', { x: -60, y: -30, width: 120, height: 66, fill: C.ochreL, stroke: C.ink, 'stroke-width': 2 }, g);
  T(g, 0, 12, label, { size: 30, weight: 700, anchor: 'middle' });
  el('rect', { x: -52, y: -70, width: 10, height: 140, fill: '#fff', opacity: .35 }, g);
  return g;
}

// --- aus mitochondrien: TestTube ---
// test tube (upright), liquid level, returns group
function TestTube(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-34,-120 L-34,70 A34,34 0 0 0 34,70 L34,-120', fill: 'rgba(255,255,255,.5)', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('path', { d: 'M-31,-20 L-31,70 A31,31 0 0 0 31,70 L31,-20Z', fill: 'rgba(169,195,214,.55)' }, g);
  el('path', { d: 'M-44,-122 L44,-122', stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  return g;
}
