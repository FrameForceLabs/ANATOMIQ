// =============== Video 3 · Row A: hook/poster (A1) · the power plant (A2) ===============
window.CELLS = window.CELLS || [];
window.OUTRO_ID = 'g3'; window.CTA_ID = 'g3';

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
// small reactive-oxygen spark
function Spark(p, x, y, r = 14, col = C.red) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const pp = []; for (let i = 0; i < 16; i++) pp.push(pol(0, 0, i * 22.5, i % 2 ? r * .42 : r));
  el('polygon', { points: pts(pp), fill: C.orange, stroke: col, 'stroke-width': 1.6 }, g);
  return g;
}
// molecule token (rounded pill with label)
function Token(p, x, y, label, o = {}) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const size = o.size || 24, w = o.w || label.length * size * .5 + 26, h = size * 1.5;
  el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill: o.fill || C.ochreL, stroke: o.stroke || C.ink, 'stroke-width': 2 }, g);
  T(g, 0, size * .36, label, { size, weight: 700, anchor: 'middle', fill: o.color || C.ink, font: o.font || F.cond });
  g.w = w; return g;
}
// check / cross marks
function Mark(p, x, y, ok, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('circle', { r: 30, fill: ok ? C.greenL : '#F1D5CF', stroke: ok ? C.green : C.red, 'stroke-width': 4 }, g);
  if (ok) el('path', { d: 'M-15,1 L-4,13 L17,-12', fill: 'none', stroke: C.green, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  else el('path', { d: 'M-12,-12 L12,12 M12,-12 L-12,12', stroke: C.red, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  return g;
}
// proton glyph
function Proton(p, x, y, r = 12) { const g = G(p, { transform: `translate(${x},${y})` }); el('circle', { r, fill: C.red, stroke: C.ink, 'stroke-width': 1.4 }, g); T(g, 0, r * .42, 'H^{+}', { size: r * 1.05, weight: 700, anchor: 'middle', fill: '#fff' }); return g; }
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
// electron glyph
function Electron(p, x, y, r = 11) { const g = G(p, { transform: `translate(${x},${y})` }); el('circle', { r, fill: C.blue, stroke: C.ink, 'stroke-width': 1.5 }, g); T(g, 0, r * .45, 'e⁻', { size: r * 1.1, weight: 700, anchor: 'middle', fill: '#fff' }); return g; }

// chapter punch cards (engine HUD)
window.FLASH = [
  { t0: S('c1'), t1: W('c1', 'Der') - .12, text: 'UND ANABOLIKA?', col: C.red, size: 96 },
  { t0: S('e1'), t1: W('e1', 'NMN') - .15, text: 'FAKTENCHECK', col: C.blue, size: 104 },
];

// ---------------- A1: hook (EU-Zulassung NMN) + poster ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'NMN · NEU IN DER EU', build(g, A) {
  section(0, 0, 'NEU IN DER EU · NMN');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  // poster title (appears once the hook headline has gone; big in the outro)
  const poster = G(g);
  T(poster, 80, 200, 'MITOCHONDRIEN', { size: 104, weight: 700, ls: 3 });
  T(poster, 84, 250, 'Kraftwerke, Anabolika und NAD⁺ – was stimmt wirklich?', { size: 33, font: F.serif, italic: true, fill: C.ink2 });
  T(poster, 1000, 120, 'DATENBLATT 03', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  el('line', { x1: 80, y1: 274, x2: 1000, y2: 274, stroke: C.ink, 'stroke-width': 3 }, poster);
  A.fade(poster, S('h2') + .5, .5);
  // --- regulation card (left) ---
  const card = G(g);
  Box(card, 80, 300, 450, 400, { title: 'RECHTSLAGE · EU', th: 46, tsize: 24 });
  const rows = [
    ['Verordnung (EU) 2026/2732', F.mono, 22, C.ink, 600],
    ['β-Nicotinamid-', F.cond, 32, C.ink, 700],
    ['Mononukleotid (NMN)', F.cond, 32, C.ink, 700],
    ['neuartiges Lebensmittel', F.cond, 26, C.ink2, 500],
    ['Nahrungsergänzung · Erwachsene', F.cond, 26, C.ink, 500],
  ];
  rows.forEach(([s, f, sz, col, w], i) => { const r = T(card, 100, 386 + i * 48 + (i > 2 ? 14 : 0), s, { size: sz, font: f, fill: col, weight: w }); A.fade(r, .25 + i * .09, .3); });
  A.draw(card, .05, .5, { fillAt: .1 });
  const st = Stamp(g, 330, 650, 'AB 04.01.2027', C.red, { size: 40, w: 340, rot: -7 });
  popStamp(A, st, W('h1', 'erlaubt') - .05, 330, 650, 1);
  // --- NMN molecule (right): pyridinium ring (N1, CONH₂ at C3) – N-glycosidic bond – ribose – 5'-phosphate ---
  const mol = G(g);
  T(mol, 580, 345, 'NMN', { size: 72, weight: 700, fill: C.blue });
  T(mol, 584, 380, 'Vorstufe von NAD⁺', { size: 26, weight: 500, fill: C.ink2 });
  const rc = [800, 470], ring = []; for (let i = 0; i < 6; i++) ring.push(pol(rc[0], rc[1], i * 60 - 90, 62));
  el('polygon', { points: pts(ring), fill: 'rgba(232,207,149,.5)', stroke: C.ink, 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, mol);
  const inR = ring.map(([x, y]) => [rc[0] + (x - rc[0]) * .74, rc[1] + (y - rc[1]) * .74]);
  [[0, 1], [2, 3], [4, 5]].forEach(([a, b]) => el('line', { x1: inR[a][0], y1: inR[a][1], x2: inR[b][0], y2: inR[b][1], stroke: C.ink, 'stroke-width': 3.5 }, mol));
  T(mol, ring[3][0] + 26, ring[3][1] - 6, 'N⁺', { size: 30, weight: 700, fill: C.blue, halo: 5 });
  el('line', { x1: ring[1][0], y1: ring[1][1], x2: ring[1][0] + 52, y2: ring[1][1] - 30, stroke: C.ink, 'stroke-width': 4.5 }, mol);
  T(mol, ring[1][0] + 54, ring[1][1] - 34, 'CONH₂', { size: 30, weight: 600, fill: C.red });
  const rib = [-90, -18, 54, 126, 198].map(a => pol(800, 610, a, 50));   // C1' top, O right, C4', C3', C2'
  el('line', { x1: ring[3][0], y1: ring[3][1], x2: rib[0][0], y2: rib[0][1], stroke: C.ink, 'stroke-width': 4.5 }, mol);
  el('polygon', { points: pts(rib), fill: 'rgba(169,195,214,.5)', stroke: C.ink, 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, mol);
  T(mol, rib[1][0] + 10, rib[1][1] + 6, 'O', { size: 28, weight: 600, fill: C.red, halo: 5 });
  [rib[3], rib[4]].forEach(v => { el('line', { x1: v[0], y1: v[1], x2: v[0] - 34, y2: v[1] + 20, stroke: C.ink, 'stroke-width': 3.5 }, mol); T(mol, v[0] - 38, v[1] + 30, 'OH', { size: 22, weight: 600, anchor: 'end', fill: C.red }); });
  el('line', { x1: rib[2][0], y1: rib[2][1], x2: rib[2][0] + 46, y2: rib[2][1] + 26, stroke: C.ink, 'stroke-width': 4.5 }, mol);
  const ph = G(mol, { transform: `translate(${rib[2][0] + 76},${rib[2][1] + 40})` });
  el('circle', { r: 32, fill: C.ochre, stroke: C.ink, 'stroke-width': 3.5 }, ph); T(ph, 0, 11, 'P', { size: 32, weight: 700, anchor: 'middle', fill: '#fff' });
  A.draw(mol, .3, 1.1, { fillAt: .35 }); sfx(.35, 'rise', .7);
  // h2: the promise — old dim plant → bright young plant
  const prom = G(g);
  Box(prom, 560, 720, 450, 200, { title: 'DAS VERSPRECHEN', th: 40, tsize: 22, tfill: C.rust });
  Mito(prom, 660, 832, 72, 38, { sick: true, cristae: 3 });
  const newM = Mito(prom, 900, 832, 72, 38, { cristae: 4 });
  Arrow(prom, 'M745,832 L818,832', { color: C.rust, sw: 4, len: 16, w: 7 });
  T(prom, 660, 902, 'alt', { size: 22, anchor: 'middle', fill: C.ink2, font: F.mono });
  T(prom, 900, 902, 'wieder jung?', { size: 22, anchor: 'middle', fill: C.rust, font: F.mono, weight: 600 });
  A.fade(prom, S('h2') - .1, .35); sfx(S('h2'), 'pop', .6);
  A.pop(newM, W('h2', 'jung') - .15, .4, 900, 832); sfx(W('h2', 'jung') - .1, 'chime', .55);
  // h3: big question mark stamp over the molecule
  const q = Stamp(g, 930, 420, '?', C.red, { size: 120, w: 140, h: 170, rot: 8 });
  popStamp(A, q, W('h3', 'Stimmt') + .05, 930, 420, .9);
  A.fade(q, -1, .01, S('a1') - .3, .3);
  // h3 second half: "Anabolika" tag
  const an = Tag(g, 330, 760, 'und Anabolika?', { size: 34, fill: C.red, w: 300 });
  A.pop(an, W('h3', 'Anabolika') - .1, .35, 330, 760); sfx(W('h3', 'Anabolika') - .05, 'stamp', .6);
  // camera
  shot(0, 0, 0, 545, 520, 1.06, { d: .01 });
  shot(W('h1', 'erlaubt') - .45, 0, 0, 420, 560, 1.22, { d: .6 });
  shot(S('h2') - .15, 0, 0, 780, 700, 1.28, { d: .75 });
  shot(S('h3') - .1, 0, 0, 540, 520, 1.06, { d: .8 });
}});

// ---------------- A2: the power plant ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'DAS KRAFTWERK · MITOCHONDRIUM', build(g, A) {
  section(S('a1') - .35, 1, '01 · DAS KRAFTWERK');
  const M = Mito(g, 470, 300, 300, 150, { cristae: 9, dna: true, ribo: true });
  A.draw(M, S('a1') - .1, 1.1, { fillAt: .35 }); sfx(S('a1'), 'rise', .8);
  const lab = G(g);
  Callout(lab, 700, 200, 800, 150, 'Außenmembran', { size: 26 });
  Callout(lab, 618, 262, 800, 210, 'Innenmembran', { size: 26 });
  Callout(lab, 610, 330, 800, 270, 'Matrix', { size: 26 });
  Callout(lab, 621, 291, 800, 330, 'mtDNA', { size: 26, color: C.blue });
  A.fade(lab, S('a1') + .7, .5);
  // per-cell count
  const cnt = G(g);
  Box(cnt, 742, 380, 270, 88, { fill: 'rgba(243,238,227,.96)' });
  T(cnt, 758, 412, 'pro Zelle', { size: 22, font: F.mono, fill: C.ink2 });
  const cn = txt(cnt, 758, 450, '', { size: 31, weight: 700, fill: C.rust });
  A.add(t => { const t0 = W('a1', 'hunderte') - .1, k = eOut(P(t, t0, 1.5)); cn.textContent = t < t0 ? '' : (k < .6 ? String(Math.round(lerp(100, 1000, k / .6))) : 'Hunderte – Tausende'); });
  A.fade(cnt, W('a1', 'hunderte') - .2, .3); sfx(W('a1', 'hunderte') - .1, 'tick', .5); sfx(W('a1', 'tausende') - .1, 'tick', .6);
  // a2: food + O2 in → ATP out
  const io = G(g);
  T(io, 62, 236, 'Nahrung', { size: 26, weight: 600 });
  Arrow(io, 'M66,252 L168,276', { color: C.ink, sw: 4, len: 16, w: 7 });
  T(io, 62, 330, 'O₂', { size: 30, weight: 700, fill: C.blue });
  Arrow(io, 'M66,346 L170,326', { color: C.blue, sw: 4, len: 16, w: 7 });
  A.fade(io, W('a2', 'Nahrung') - .15, .35);
  const atpPos = [[480, 505], [560, 520], [640, 505], [400, 520], [720, 520], [320, 505]];
  atpPos.forEach(([x, y], i) => { const tk = Token(g, x, y, 'ATP', { size: 22, fill: C.orange, color: '#fff', w: 70 }); A.pop(tk, W('a2', 'ATP') + i * .08, .3, x, y); });
  sfx(W('a2', 'ATP'), 'pop', .8); sfx(W('a2', 'ATP') + .25, 'pop', .5);
  const ew = T(g, 520, 568, 'ATP = Energiewährung der Zelle', { size: 28, weight: 700, anchor: 'middle', fill: C.rust });
  A.fade(ew, W('a2', 'Energiewährung') - .1, .3);
  // a3/a4: respiratory chain strip + NAD+ shuttle
  const strip = G(g);
  el('line', { x1: 60, y1: 600, x2: 1020, y2: 600, stroke: C.ink, 'stroke-width': 1.5, 'stroke-dasharray': '6 6' }, strip);
  T(strip, 62, 634, 'ATMUNGSKETTE · INNENMEMBRAN (vergrößert)', { size: 23, font: F.mono, weight: 600, fill: C.rust });
  const rc = RespChain(strip, 60, 720, 960);
  A.fade(strip, S('a3') - .4, .5);
  const yN = rc.y + 140, xN = 150;
  const nad = Token(g, 0, 0, 'NAD⁺', { size: 28, fill: C.ochreL, w: 104 });
  const nadh = Token(g, 0, 0, 'NADH', { size: 28, fill: C.orange, color: '#fff', w: 104 });
  const e1 = Electron(g, 0, 0), e2 = Electron(g, 0, 0);
  const dock = [rc.pos.I - 4, rc.y + 96];
  const pathIn = samplePath(`M${xN},${yN} C${xN + 60},${yN} ${dock[0] - 70},${dock[1] + 20} ${dock[0]},${dock[1]}`);
  const pathBack = samplePath(`M${dock[0]},${dock[1]} C${dock[0] - 50},${dock[1] + 50} ${xN + 40},${yN + 10} ${xN},${yN}`);
  const tA = S('a3') + .1, tB = W('a4', 'Shuttle') - .25, tC = W('a4', 'bringt');
  A.add(t => {
    const showNad = (t >= tA && t < tB + .35) || (t >= tC + .7);
    nad.style.display = showNad && t < E('a4') + 3 ? '' : 'none'; nadh.style.display = (t >= tB + .35 && t < tC + .7) ? '' : 'none';
    let x = xN, y = yN;
    if (t >= tB + .35 && t < tC + .5) [x, y] = pathIn.at(eIO(P(t, tB + .35, tC + .5 - tB - .35)));
    else if (t >= tC + .5 && t < tC + .9) [x, y] = dock;
    else if (t >= tC + .9) [x, y] = pathBack.at(eIO(P(t, tC + .9, 1.0)));
    nad.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); nadh.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
    const hop = [[rc.pos.I, rc.y + 10], [rc.qx, rc.y + 4], [rc.pos.III, rc.y], [rc.cx, rc.y - 42], [rc.pos.IV, rc.y], [rc.pos.IV + 26, rc.y + 74]];
    [e1, e2].forEach((e, j) => {
      let ex = x + (j ? 26 : -26), ey = y - 34; const on = t >= tB + .35 && t < tC + 2.6;
      if (t >= tC + .5) { const u = clamp((t - tC - .5 - j * .3) / 1.5) * (hop.length - 1), i = Math.min(hop.length - 2, Math.floor(u)), f = u - i; [ex, ey] = [lerp(hop[i][0], hop[i + 1][0], f), lerp(hop[i][1], hop[i + 1][1], f)]; }
      e.style.display = on ? '' : 'none'; e.setAttribute('transform', `translate(${ex.toFixed(1)},${ey.toFixed(1)})`);
    });
  });
  const o2 = T(g, rc.pos.IV + 46, rc.y + 100, 'O₂ → H₂O', { size: 22, weight: 600, fill: C.blue }); A.fade(o2, tC + 1.6, .3);
  sfx(tB + .35, 'pop', .6); sfx(tC + .5, 'tick', .8); sfx(tC + .85, 'tick', .6); sfx(tC + 1.2, 'tick', .6);
  // protons pumped up through I, III, IV; flow back down through ATP synthase (rotor spins)
  const prot = []; [rc.pos.I, rc.pos.III, rc.pos.IV].forEach((px, k) => { for (let j = 0; j < 2; j++) prot.push([Proton(g, 0, 0, 11), px + (j ? 16 : -16), k * .25 + j * .4, 1]); });
  for (let j = 0; j < 3; j++) prot.push([Proton(g, 0, 0, 11), rc.pos.V, j * .45, -1]);
  const tP = tC + .8;
  A.add(t => prot.forEach(([pg, px, d, dir]) => { const on = t > tP + d && t < E('a4') + 2.2; pg.style.display = on ? '' : 'none'; if (!on) return; const u = ((t - tP - d) * .7) % 1; const y0 = rc.y + 62, y1 = rc.y - 66; pg.setAttribute('transform', `translate(${px},${(dir > 0 ? lerp(y0, y1, u) : lerp(y1, y0 + 10, u)).toFixed(1)})`); pg.style.opacity = sstep(Math.min(u, 1 - u) * 6).toFixed(2); }));
  A.add(t => { const sp = t > tP ? (t - tP) * 240 : 0; rc.parts.head.setAttribute('transform', `translate(${rc.pos.V},${rc.y + 106}) rotate(${sp.toFixed(1)})`); });
  const atpS = Token(g, rc.pos.V - 112, rc.y + 136, 'ATP', { size: 22, fill: C.orange, color: '#fff', w: 66 }); A.pop(atpS, tP + 1.0, .3, rc.pos.V - 112, rc.y + 136); sfx(tP + 1.0, 'pop', .5);
  // labels: kein Treibstoff / ein Shuttle (drawn marks, no font glyphs)
  const k1 = G(g); T(k1, 380, 905, 'kein !{Treibstoff}', { size: 32, weight: 600, anchor: 'middle', accent: C.red }); Mark(k1, 505, 894, false, .62);
  const k2 = G(g); T(k2, 690, 905, 'ein !{Shuttle}', { size: 32, weight: 600, anchor: 'middle', accent: C.green }); Mark(k2, 790, 894, true, .62);
  A.fade(k1, W('a4', 'Treibstoff') - .1, .3); A.fade(k2, W('a4', 'Shuttle') - .1, .3);
  sfx(W('a4', 'Treibstoff'), 'stamp', .5);
  // camera
  shot(S('a1') - .35, 1, 0, 500, 330, 1.12, { d: .9 });
  shot(W('a1', 'hunderte') - .3, 1, 0, 700, 360, 1.25, { d: .7 });
  shot(S('a2') - .1, 1, 0, 536, 400, 1.04, { d: .8 });
  shot(S('a3') - .35, 1, 0, 536, 740, 1.04, { d: .85 });
  shot(W('a4', 'bringt') - .2, 1, 0, 560, 740, 1.02, { d: .8 });
}});
