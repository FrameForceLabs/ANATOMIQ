// Folge 3 (English): Mitochondria. Zeichnung der deutschen Folge, übersetzt; Zeiten auf dem Takt (148 bpm).
window.HOOK = { l1: '!{LEGAL IN THE EU} FROM JAN 4', l2: 'Does NMN make your cells younger?' };
window.CTA = { head: 'NEXT VIDEO · YOU DECIDE', l1: 'Which supplement', l2: 'is next? !{↓ Comments}' };
window.KW = {
  phys: /^(mitochondria|cells|cell|body|ATP|energy|oxygen|food|NAD\+|electrons|shuttle|chain|respiratory|power|plants|enzyme|enzymes|CD38|NAMPT|muscle|heart|hearts|liver|blood|PGC-1α|calcium|memory|metabolism|exercise|insulin|longevity)$/,
  drug: /^(NMN|NR|steroids|steroid|nandrolone|testosterone|Nicotinamide|nicotinamide|niacin|B3|vitamin|supplement|precursors|doses|dose)$/,
  warn: /^(fade|Broken|broken|drops|eats|radicals|vicious|damage|death|weaker|blocks|die|worse|risk|4PY|attacks|strokes|inflammation|flood|maximum|slows|quieter|Fewer)$/,
  evid: /^(unclear|lab|studies|human|humans|proof|no|third|quarter|reliably|proven|linked|Myth|finding|2020|January|fourth|true|adults)$/ };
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
  if (o.top !== '') T(g, x + 6, y - h / 2 - 30, o.top || 'Intermembrane space', { size: 18, font: F.mono, fill: C.ink2 });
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
  T(V, vx, y - 48, 'ATP synthase', { size: 22, weight: 600, anchor: 'middle' });
  parts.V = V; parts.head = head;
  const qx = (pos.I + pos.III) / 2 + 8, q = G(g); el('circle', { cx: qx, cy: y + 4, r: 13, fill: C.ochre, stroke: C.ink, 'stroke-width': 2 }, q); T(q, qx, y + 11, 'Q', { size: 18, weight: 700, anchor: 'middle' });
  const cxx = (pos.III + pos.IV) / 2, cy_ = G(g); el('circle', { cx: cxx, cy: y - 42, r: 12, fill: C.red, stroke: C.ink, 'stroke-width': 2 }, cy_); T(cy_, cxx, y - 36, 'c', { size: 17, weight: 700, anchor: 'middle', fill: '#fff' });
  return { g, pos, parts, y, h, qx, cx: cxx };
}
// electron glyph
function Electron(p, x, y, r = 11) { const g = G(p, { transform: `translate(${x},${y})` }); el('circle', { r, fill: C.blue, stroke: C.ink, 'stroke-width': 1.5 }, g); T(g, 0, r * .45, 'e⁻', { size: r * 1.1, weight: 700, anchor: 'middle', fill: '#fff' }); return g; }

// chapter punch cards (engine HUD)
window.FLASH = [
  { t0: S('c1'), t1: W('c1', 'The') - .12, text: 'AND STEROIDS?', col: C.red, size: 96 },
  { t0: S('e1'), t1: W('e1', 'NMN') - .15, text: 'FACT CHECK', col: C.blue, size: 104 },
];

// ---------------- A1: hook (EU-Zulassung NMN) + poster ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'NMN · NEW IN THE EU', build(g, A) {
  section(0, 0, 'NEW IN THE EU · NMN');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  // poster title (appears once the hook headline has gone; big in the outro)
  const poster = G(g);
  T(poster, 80, 200, 'MITOCHONDRIA', { size: 104, weight: 700, ls: 3 });
  T(poster, 84, 250, 'Power plants, steroids and NAD⁺: what’s really true?', { size: 33, font: F.serif, italic: true, fill: C.ink2 });
  T(poster, 1000, 120, 'DATA SHEET 03', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  el('line', { x1: 80, y1: 274, x2: 1000, y2: 274, stroke: C.ink, 'stroke-width': 3 }, poster);
  A.fade(poster, S('h3') - .3, .5);
  // --- regulation card (left) ---
  const card = G(g);
  Box(card, 80, 300, 450, 400, { title: 'LEGAL STATUS · EU', th: 46, tsize: 24 });
  const rows = [
    ['Regulation (EU) 2026/2732', F.mono, 22, C.ink, 600],
    ['β-Nicotinamide', F.cond, 32, C.ink, 700],
    ['mononucleotide (NMN)', F.cond, 32, C.ink, 700],
    ['novel food', F.cond, 26, C.ink2, 500],
    ['food supplement · adults', F.cond, 26, C.ink, 500],
  ];
  rows.forEach(([s, f, sz, col, w], i) => { const r = T(card, 100, 386 + i * 48 + (i > 2 ? 14 : 0), s, { size: sz, font: f, fill: col, weight: w }); A.fade(r, .25 + i * .09, .3); });
  A.draw(card, .05, .5, { fillAt: .1 });
  const st = Stamp(g, 330, 650, 'JAN 4, 2027', C.red, { size: 40, w: 340, rot: -7 });
  popStamp(A, st, W('h1', 'allowed') - .05, 330, 650, 1);
  // --- NMN molecule (right): pyridinium ring (N1, CONH₂ at C3) – N-glycosidic bond – ribose – 5'-phosphate ---
  const mol = G(g);
  T(mol, 580, 345, 'NMN', { size: 72, weight: 700, fill: C.blue });
  T(mol, 584, 380, 'precursor of NAD⁺', { size: 26, weight: 500, fill: C.ink2 });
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
  Box(prom, 560, 720, 450, 200, { title: 'THE PROMISE', th: 40, tsize: 22, tfill: C.rust });
  Mito(prom, 660, 832, 72, 38, { sick: true, cristae: 3 });
  const newM = Mito(prom, 900, 832, 72, 38, { cristae: 4 });
  Arrow(prom, 'M745,832 L818,832', { color: C.rust, sw: 4, len: 16, w: 7 });
  T(prom, 660, 902, 'old', { size: 22, anchor: 'middle', fill: C.ink2, font: F.mono });
  T(prom, 900, 902, 'young again?', { size: 22, anchor: 'middle', fill: C.rust, font: F.mono, weight: 600 });
  A.fade(prom, S('h2') - .1, .35); sfx(S('h2'), 'pop', .6);
  A.pop(newM, W('h2', 'young') - .15, .4, 900, 832); sfx(W('h2', 'young') - .1, 'chime', .55);
  // h3: big question mark stamp over the molecule
  const q = Stamp(g, 930, 420, '?', C.red, { size: 120, w: 140, h: 170, rot: 8 });
  popStamp(A, q, W('h3', 'Is') + .05, 930, 420, .9);
  A.fade(q, -1, .01, S('a1') - .3, .3);
  // h3 second half: "Anabolika" tag
  const an = Tag(g, 330, 760, 'and steroids?', { size: 34, fill: C.red, w: 300 });
  A.pop(an, W('h3', 'steroids') - .1, .35, 330, 760); sfx(W('h3', 'steroids') - .05, 'stamp', .6);
  // camera
  shot(0, 0, 0, 545, 520, 1.06, { d: .01 });
  shot(W('h1', 'allowed') - .45, 0, 0, 510, 550, 1.1, { d: .6 });
  shot(S('h2') - .15, 0, 0, 780, 700, 1.28, { d: .75 });
  shot(S('h3') - .1, 0, 0, 540, 506, 1.05, { d: .8 });
}});

// ---------------- A2: the power plant ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'THE POWER PLANT · MITOCHONDRION', build(g, A) {
  section(S('a1') - .35, 1, '01 · THE POWER PLANT');
  const M = Mito(g, 470, 300, 300, 150, { cristae: 9, dna: true, ribo: true });
  A.draw(M, S('a1') - .1, 1.1, { fillAt: .35 }); sfx(S('a1'), 'rise', .8);
  const lab = G(g);
  Callout(lab, 700, 200, 800, 150, 'outer membrane', { size: 26 });
  Callout(lab, 618, 262, 800, 210, 'inner membrane', { size: 26 });
  Callout(lab, 610, 330, 800, 270, 'Matrix', { size: 26 });
  Callout(lab, 621, 291, 800, 330, 'mtDNA', { size: 26, color: C.blue });
  A.fade(lab, S('a1') + .7, .5);
  // per-cell count
  const cnt = G(g);
  Box(cnt, 742, 380, 270, 88, { fill: 'rgba(243,238,227,.96)' });
  T(cnt, 758, 412, 'per cell', { size: 22, font: F.mono, fill: C.ink2 });
  const cn = txt(cnt, 758, 450, '', { size: 26, weight: 700, fill: C.rust });
  A.add(t => { const t0 = W('a1', 'hundreds') - .1, k = eOut(P(t, t0, 1.5)); cn.textContent = t < t0 ? '' : (k < .6 ? String(Math.round(lerp(100, 1000, k / .6))) : 'hundreds – thousands'); });
  A.fade(cnt, W('a1', 'hundreds') - .2, .3); sfx(W('a1', 'hundreds') - .1, 'tick', .5); sfx(W('a1', 'thousands') - .1, 'tick', .6);
  // a2: food + O2 in → ATP out
  const io = G(g);
  T(io, 62, 236, 'Food', { size: 26, weight: 600 });
  Arrow(io, 'M66,252 L168,276', { color: C.ink, sw: 4, len: 16, w: 7 });
  T(io, 62, 330, 'O₂', { size: 30, weight: 700, fill: C.blue });
  Arrow(io, 'M66,346 L170,326', { color: C.blue, sw: 4, len: 16, w: 7 });
  A.fade(io, W('a2', 'food') - .15, .35);
  const atpPos = [[480, 505], [560, 520], [640, 505], [400, 520], [720, 520], [320, 505]];
  atpPos.forEach(([x, y], i) => { const tk = Token(g, x, y, 'ATP', { size: 22, fill: C.orange, color: '#fff', w: 70 }); A.pop(tk, W('a2', 'ATP') + i * .08, .3, x, y); });
  sfx(W('a2', 'ATP'), 'pop', .8); sfx(W('a2', 'ATP') + .25, 'pop', .5);
  const ew = T(g, 520, 568, 'ATP = energy currency of the cell', { size: 28, weight: 700, anchor: 'middle', fill: C.rust });
  A.fade(ew, W('a2', 'energy') - .1, .3);
  // a3/a4: respiratory chain strip + NAD+ shuttle
  const strip = G(g);
  el('line', { x1: 60, y1: 600, x2: 1020, y2: 600, stroke: C.ink, 'stroke-width': 1.5, 'stroke-dasharray': '6 6' }, strip);
  T(strip, 62, 634, 'RESPIRATORY CHAIN · INNER MEMBRANE (enlarged)', { size: 23, font: F.mono, weight: 600, fill: C.rust });
  const rc = RespChain(strip, 60, 720, 960);
  A.fade(strip, S('a3') - .4, .5);
  const yN = rc.y + 140, xN = 150;
  const nad = Token(g, 0, 0, 'NAD⁺', { size: 28, fill: C.ochreL, w: 104 });
  const nadh = Token(g, 0, 0, 'NADH', { size: 28, fill: C.orange, color: '#fff', w: 104 });
  const e1 = Electron(g, 0, 0), e2 = Electron(g, 0, 0);
  const dock = [rc.pos.I - 4, rc.y + 96];
  const pathIn = samplePath(`M${xN},${yN} C${xN + 60},${yN} ${dock[0] - 70},${dock[1] + 20} ${dock[0]},${dock[1]}`);
  const pathBack = samplePath(`M${dock[0]},${dock[1]} C${dock[0] - 50},${dock[1] + 50} ${xN + 40},${yN + 10} ${xN},${yN}`);
  const tA = S('a3') + .1, tB = W('a4', 'shuttle') - .25, tC = W('a4', 'carries');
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
  const k1 = G(g); T(k1, 380, 905, 'not !{fuel}', { size: 32, weight: 600, anchor: 'middle', accent: C.red }); Mark(k1, 505, 894, false, .62);
  const k2 = G(g); T(k2, 690, 905, 'a !{shuttle}', { size: 32, weight: 600, anchor: 'middle', accent: C.green }); Mark(k2, 790, 894, true, .62);
  A.fade(k1, W('a4', 'fuel') - .1, .3); A.fade(k2, W('a4', 'shuttle') - .1, .3);
  sfx(W('a4', 'fuel'), 'stamp', .5);
  // camera
  shot(S('a1') - .35, 1, 0, 524, 330, 1.1, { d: .9 });
  shot(W('a1', 'hundreds') - .3, 1, 0, 700, 360, 1.18, { d: .7 });
  shot(S('a2') - .1, 1, 0, 536, 400, 1.04, { d: .8 });
  shot(S('a3') - .35, 1, 0, 536, 740, 1.04, { d: .85 });
  shot(W('a4', 'carries') - .2, 1, 0, 560, 740, 1.02, { d: .8 });
}});

// =============== Video 3 · Row B: aging (B1 mitophagy + PGC-1α) · (B2 NAD⁺ decline, CD38, ROS loop) ===============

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
// macrophage (immune cell) with kidney nucleus
function Macrophage(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: blobPath(0, 0, 86, [[5, .1, 0], [9, .05, 1.3], [3, .06, .4]]), fill: '#D9E3D2', stroke: C.ink, 'stroke-width': 3 }, g);
  el('path', { d: 'M-34,-20 C-30,-46 22,-50 30,-22 C36,-2 18,4 8,0 C-2,-4 -8,8 -2,22 C-14,36 -40,10 -34,-20Z', fill: '#9DB39A', stroke: C.ink, 'stroke-width': 2.4 }, g);
  [[40, 30], [-44, 40], [30, -52], [-60, -14]].forEach(([dx, dy]) => el('circle', { cx: dx, cy: dy, r: 6, fill: '#B9CDB4', stroke: C.ink2, 'stroke-width': 1.2 }, g));
  return g;
}
// CD38 ecto-enzyme glyph (stalk + two-lobed head), pointing up from membrane at (x,y)
function CD38(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -6, y: -34, width: 12, height: 40, fill: C.rosaD, stroke: C.ink, 'stroke-width': 2 }, g);
  const head = G(g, { transform: 'translate(0,-58)' });
  el('path', { d: 'M-34,6 C-44,-24 -10,-34 -2,-14 L2,-14 C10,-34 44,-24 34,6 C24,22 -24,22 -34,6Z', fill: C.rosa, stroke: C.ink, 'stroke-width': 2.6 }, head);
  el('path', { d: 'M-8,-6 L0,4 L8,-6', fill: 'none', stroke: C.ink, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, head); // active cleft
  g.head = head; return g;
}

// ---------------- B1: Mitophagie (Müllabfuhr) + PGC-1α (Neubau-Schalter) ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'AGING · CLEANUP & NEW BUILDS', build(g, A) {
  section(S('b1') - .35, 2, '02 · AGING');
  // header: young → old mitochondrion + three reasons
  const hd = G(g);
  const young = Mito(hd, 185, 195, 108, 54, { cristae: 6 });
  const old = Mito(hd, 520, 195, 108, 54, { sick: true, cristae: 4 });
  Arrow(hd, 'M308,195 L392,195', { color: C.ink, sw: 5, len: 18, w: 8 });
  T(hd, 350, 172, 'Age', { size: 28, weight: 700, anchor: 'middle', font: F.mono });
  T(hd, 185, 286, 'young', { size: 26, anchor: 'middle', font: F.mono, fill: C.ink2 });
  T(hd, 520, 286, 'old', { size: 26, anchor: 'middle', font: F.mono, fill: C.ink2 });
  A.draw(young, S('b1') - .2, .6, { fillAt: .3 });
  A.draw(old, W('b1', 'fade') - .25, .6, { fillAt: .3 }); sfx(W('b1', 'fade') - .2, 'plot', .6);
  A.fade(hd.querySelector('.arrow'), W('b1', 'plants') - .1, .3);
  const reasons = [['1', 'Cleanup', C.rust], ['2', 'New builds', C.blue], ['3', 'NAD⁺', C.ochre]];
  reasons.forEach(([n, s, col], i) => {
    const rg = G(g, { transform: `translate(700,${128 + i * 66})` });
    Badge(rg, 0, 0, n, { r: 24, fill: col });
    T(rg, 40, 11, s, { size: 32, weight: 700 });
    A.pop(rg, W('b1', 'three') + i * .16, .35, 700, 128 + i * 66); sfx(W('b1', 'three') + i * .16, 'pop', .6);
  });
  el('line', { x1: 60, y1: 305, x2: 1020, y2: 305, stroke: C.ink, 'stroke-width': 1.5, 'stroke-dasharray': '6 6' }, g);

  // ---- panel 1: mitophagy as process line ----
  const p1 = G(g);
  Box(p1, 60, 318, 960, 284, { title: '① MITOPHAGY · THE CELL’S CLEANUP CREW', th: 42, tsize: 23, tfill: C.rust });
  A.fade(p1, S('b1') + .5, .4);
  const st = G(g); const yS = 448;
  const s1 = Mito(st, 170, yS, 66, 34, { sick: true, cristae: 3 });
  const s2 = G(st); el('circle', { cx: 425, cy: yS, r: 66, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, s2); el('circle', { cx: 425, cy: yS, r: 56, fill: 'rgba(242,211,200,.35)', stroke: C.ink, 'stroke-width': 2 }, s2); Mito(s2, 425, yS, 40, 22, { sick: true, cristae: 2, sw: 2 });
  const s3 = G(st); el('circle', { cx: 680, cy: yS, r: 64, fill: 'rgba(211,226,207,.9)', stroke: C.green, 'stroke-width': 3.5 }, s3); el('ellipse', { cx: 680, cy: yS, rx: 34, ry: 18, fill: 'none', stroke: C.ink3, 'stroke-width': 2, 'stroke-dasharray': '5 5' }, s3);
  const s4 = G(st); const rr = RNG(5); for (let i = 0; i < 9; i++) { const [bx, by] = pol(915, yS, i * 40 + rr() * 20, 18 + rr() * 26); el('circle', { cx: bx, cy: by, r: 7 + rr() * 4, fill: [C.ochreL, C.rosaL, C.blueL][i % 3], stroke: C.ink, 'stroke-width': 1.4 }, s4); }
  const labs = [[170, 'broken'], [425, 'wrapped'], [680, 'digested'], [915, 'recycled']];
  const arrs = [[245, 352], [498, 608], [752, 860]].map(([a, b]) => Arrow(st, `M${a},${yS} L${b},${yS}`, { color: C.ink, sw: 3.5, len: 15, w: 7 }));
  [s1, s2, s3, s4].forEach((s, i) => { A.fade(s, S('b2') + .05 + i * .22, .3); A.fade(arrs[i] || s, S('b2') + .17 + i * .22, .25); });
  labs.forEach(([x, s], i) => { const l = T(g, x, yS + 84, s, { size: 25, anchor: 'middle', font: F.mono, fill: C.ink2 }); A.fade(l, S('b2') + .1 + i * .22, .3); });
  [0, 1, 2, 3].forEach(i => sfx(S('b2') + .05 + i * .22, 'tick', .5));
  // tempo bar: shrinks at "langsamer"
  const tb = G(g);
  T(tb, 90, 584, 'Speed', { size: 24, font: F.mono, weight: 600 });
  el('rect', { x: 180, y: 566, width: 600, height: 22, fill: 'none', stroke: C.ink, 'stroke-width': 1.5 }, tb);
  const bar = el('rect', { x: 180, y: 566, width: 600, height: 22, fill: C.green }, tb);
  const bl = txt(tb, 800, 585, 'young', { size: 24, font: F.mono, weight: 600, fill: C.green });
  A.fade(tb, S('b2') + .9, .3);
  const tL = W('b2', 'slows') - .1;
  A.add(t => { const k = eIO(P(t, tL, .7)); bar.setAttribute('width', (600 * (1 - .62 * k)).toFixed(1)); bar.setAttribute('fill', k > .5 ? C.red : C.green); bl.textContent = k > .5 ? 'old' : 'young'; bl.setAttribute('fill', k > .5 ? C.red : C.green); bl.setAttribute('x', (800 - 372 * k).toFixed(1)); });
  sfx(tL, 'whip', .6);
  // the conveyor slows: dashes crawl, a damaged mito queue builds up at station 1
  const queue = [[128, 400, -16], [214, 398, 14], [120, 494, 10], [222, 500, -12]];
  queue.forEach(([x, y, rot], i) => { const q = Mito(g, x, y, 48, 25, { sick: true, cristae: 2, sw: 2.4, rot }); A.pop(q, W('b2', 'Broken') + i * .2, .35, x, y); });
  sfx(W('b2', 'Broken'), 'pop', .5); sfx(W('b2', 'Broken') + .4, 'pop', .5);
  const stau = Stamp(g, 300, 392, 'JAM', C.red, { size: 34, w: 150, rot: -8 });
  popStamp(A, stau, W('b2', 'cleared') - .2, 300, 392, .8);

  // ---- panel 2: PGC-1α dimmer + new mitochondria ----
  const p2 = G(g);
  Box(p2, 60, 614, 960, 302, { title: '② BIOGENESIS · THE BUILD SWITCH', th: 42, tsize: 23, tfill: C.blue });
  A.fade(p2, S('b1') + .65, .4);
  const kn = G(g); const kx = 215, ky = 788;
  // scale arc
  for (let i = 0; i <= 10; i++) { const a = 150 + i * 24, [x1, y1] = pol(kx, ky, a, 96), [x2, y2] = pol(kx, ky, a, i % 5 ? 108 : 116); el('line', { x1, y1, x2, y2, stroke: C.ink, 'stroke-width': i % 5 ? 2 : 3.5 }, kn); }
  T(kn, kx - 112, ky + 92, 'quiet', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  T(kn, kx + 112, ky + 92, 'loud', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  el('circle', { cx: kx, cy: ky, r: 82, fill: C.blueBg, stroke: C.ink, 'stroke-width': 4 }, kn);
  el('circle', { cx: kx, cy: ky, r: 66, fill: 'url(#gBall)', stroke: C.ink2, 'stroke-width': 1.5 }, kn);
  const needle = el('line', { x1: kx, y1: ky - 48, x2: kx, y2: ky - 78, stroke: C.blue, 'stroke-width': 9, 'stroke-linecap': 'round' }, kn);
  T(kn, kx, ky + 12, 'PGC-1α', { size: 34, weight: 700, anchor: 'middle', halo: 6, haloColor: C.blueBg });
  A.fade(kn, S('b3') - .05, .35);
  const tLe = W('b3', 'quieter') - .15;
  A.add(t => { const a = lerp(62, -72, eIO(P(t, tLe, .9))); needle.setAttribute('transform', `rotate(${a.toFixed(1)},${kx},${ky})`); });
  sfx(tLe, 'whip', .55); sfx(tLe + .5, 'tick', .6);
  // new mitochondria field (6 → 2)
  T(p2, 410, 690, 'new power plants', { size: 26, weight: 600 });
  const cnt = txt(p2, 980, 690, '', { size: 34, weight: 700, anchor: 'end', fill: C.blue });
  const fieldT = G(g); A.fade(fieldT, S('b3') + .2, .3);
  const nm = [[470, 752], [620, 744], [770, 756], [920, 746], [545, 852], [700, 862], [855, 852]];
  const mitos = nm.map(([x, y], i) => { const m = Mito(g, x, y, 56, 28, { cristae: 3, sw: 2.4, rot: (i % 3 - 1) * 8 }); A.pop(m, S('b3') + .3 + i * .1, .35, x, y); return m; });
  const keep = [0, 3, 5];
  A.add(t => {
    const k = P(t, W('b3', 'Fewer') - .1, 1.0);
    mitos.forEach((m, i) => { if (keep.includes(i)) return; const fk = sstep(clamp(k * 1.6 - i * .08)); m.style.opacity = t < S('b3') + .3 ? m.style.opacity : (1 - .82 * fk).toFixed(3); });
    const n = Math.round(lerp(7, 3, sstep(k))); cnt.textContent = t < S('b3') + .5 ? '' : n + (k > .9 ? ' ↓' : '');
  });
  [S('b3') + .3, S('b3') + .6].forEach(tt => sfx(tt, 'pop', .4));
  sfx(W('b3', 'Fewer') - .1, 'plot', .6);
  // camera
  shot(S('b1') - .35, 0, 1, 540, 300, 1.12, { d: .9 });
  shot(S('b2') - .15, 0, 1, 540, 440, 1.11, { d: .75 });
  shot(W('b2', 'Broken') - .35, 0, 1, 520, 450, 1.13, { d: .7 });
  shot(S('b3') - .25, 0, 1, 540, 760, 1.1, { d: .85 });
  shot(W('b3', 'Fewer') - .3, 0, 1, 545, 775, 1.12, { d: .7 });
}});

// ---------------- B2: NAD⁺ sinkt · CD38 · Teufelskreis ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'AGING · NAD⁺ & INFLAMMATION', build(g, A) {
  // ---- panel 3: NAD⁺ decline chart + senescent cell → SASP → macrophage
  const p3 = G(g);
  Box(p3, 60, 100, 960, 360, { title: '③ NAD⁺ DROPS', th: 42, tsize: 23, tfill: C.ochre });
  A.fade(p3, S('b4') - .3, .35);
  const ch = G(g); const X0 = 110, Y0 = 410, Wd = 300, Ht = 220;
  el('path', { d: `M${X0},${Y0 - Ht - 10} L${X0},${Y0} L${X0 + Wd + 10},${Y0}`, fill: 'none', stroke: C.ink, 'stroke-width': 2.5 }, ch);
  T(ch, X0 - 10, Y0 - Ht - 18, 'NAD⁺', { size: 26, weight: 700 });
  T(ch, X0 + Wd + 10, Y0 + 32, 'Age →', { size: 24, font: F.mono, anchor: 'end' });
  T(ch, X0 + Wd, Y0 - Ht + 6, 'schematic', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 });
  const curveD = `M${X0 + 6},${Y0 - Ht + 30} C${X0 + 110},${Y0 - Ht + 40} ${X0 + 170},${Y0 - 90} ${X0 + Wd},${Y0 - 50}`;
  const curve = el('path', { d: curveD, fill: 'none', stroke: C.ochre, 'stroke-width': 6, 'stroke-linecap': 'round' }, ch);
  A.fade(ch, S('b4') - .1, .3);
  A.draw(curve, W('b4', 'drops') - .35, 1.0); sfx(W('b4', 'drops') - .3, 'plot', .7);
  const look = samplePath(curveD); const dot = el('circle', { r: 11, fill: C.red, stroke: C.ink, 'stroke-width': 2 }, ch);
  A.add(t => { const [x, y] = look.at(eIO(P(t, W('b4', 'drops') - .35, 1.0))); dot.setAttribute('cx', x.toFixed(1)); dot.setAttribute('cy', y.toFixed(1)); });
  // senescent cell
  const sen = G(g);
  el('path', { d: blobPath(640, 300, 105, [[2, .22, .3], [5, .07, 0], [7, .04, 2]], 0, 1.15, .82), fill: C.beige, stroke: C.ink, 'stroke-width': 3 }, sen);
  el('ellipse', { cx: 625, cy: 296, rx: 50, ry: 38, fill: C.beigeD, stroke: C.ink, 'stroke-width': 2.4 }, sen);
  el('ellipse', { cx: 625, cy: 296, rx: 50, ry: 38, fill: 'url(#stipL)', opacity: .35 }, sen);
  T(sen, 640, 412, 'aged cell', { size: 25, weight: 600, anchor: 'middle' });
  T(sen, 640, 440, '(senescent)', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  A.draw(sen, W('b4', 'Aged') - .2, .6, { fillAt: .3 }); sfx(W('b4', 'Aged') - .2, 'pop', .5);
  // macrophage moves in
  const mac = Macrophage(g, 0, 0, .72);
  const macLab = T(g, 925, 420, 'immune cell', { size: 25, weight: 600, anchor: 'middle' });
  const tAn = W('b4', 'attract') - .1;
  A.add(t => { const k = eOut(P(t, tAn, 1.1)); const x = lerp(985, 925, k), y = lerp(250, 300, k); mac.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(.72)`); mac.style.opacity = sstep(P(t, tAn, .4)); });
  A.fade(macLab, tAn + .5, .3);
  // SASP particles stream from cell to the right
  const sasp = []; for (let i = 0; i < 10; i++) sasp.push(el('path', { d: 'M-7,5 L0,-7 L7,5Z', fill: C.red, stroke: C.ink, 'stroke-width': 1 }, g));
  const tSig = W('b4', 'inflammation') - .15;
  A.add(t => sasp.forEach((e, i) => {
    const u = ((t - tSig) * .55 + i / 10) % 1; const on = t > tSig + i * .06 && t < S('b5') + 1.5;
    e.style.display = on ? '' : 'none'; if (!on) return;
    const x = 740 + u * 140, y = 300 + Math.sin(i * 2.1 + u * 6) * 40 - 20 + (i % 3) * 18;
    e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(u * 200 + i * 40).toFixed(0)})`); e.style.opacity = (1 - u * .6).toFixed(2);
  }));
  const sl = T(g, 810, 186, 'inflammation signals', { size: 24, weight: 600, anchor: 'middle', fill: C.red }); A.fade(sl, tSig, .3);
  sfx(tSig, 'rise', .5);

  // ---- panel 4: CD38 on immune cells degrades NAD⁺ and NMN
  const p4 = G(g);
  Box(p4, 60, 475, 960, 215, { title: 'CD38 · BREAKS DOWN NAD⁺ AND NMN', th: 40, tsize: 22, tfill: C.rosaD });
  A.fade(p4, S('b4') + .25, .4);
  const mem = G(g);
  el('rect', { x: 80, y: 640, width: 920, height: 34, fill: 'url(#lipid)', stroke: C.ink, 'stroke-width': 1.2 }, mem);
  T(mem, 670, 630, 'immune cell membrane', { size: 17, font: F.mono, anchor: 'middle', fill: C.ink2, halo: 5 });
  const enz = [280, 540, 800].map(x => CD38(mem, x, 640, .95));
  T(mem, 92, 566, 'CD38', { size: 34, weight: 700, fill: C.rosaD });
  A.fade(mem, S('b5') - .1, .35); sfx(W('b5', 'CD38') - .1, 'pop', .6);
  // tokens fall onto enzymes and get cut
  const toks = [['NAD⁺', 280, 0], ['NMN', 540, .35], ['NAD⁺', 800, .7], ['NMN', 280, 1.25], ['NAD⁺', 540, 1.6]];
  const tF = W('b5', 'eats') - .45;
  toks.forEach(([lab, x, d], i) => {
    const tk = Token(g, 0, 0, lab, { size: 22, fill: lab === 'NMN' ? C.blueL : C.ochreL, w: 84 });
    const fA = G(g), fB = G(g);
    el('rect', { x: -22, y: -13, width: 40, height: 26, rx: 12, fill: lab === 'NMN' ? C.blueL : C.ochreL, stroke: C.ink, 'stroke-width': 1.5 }, fA);
    el('rect', { x: -18, y: -13, width: 36, height: 26, rx: 12, fill: lab === 'NMN' ? C.blueL : C.ochreL, stroke: C.ink, 'stroke-width': 1.5 }, fB);
    const t0 = tF + d;
    A.add(t => {
      const fall = P(t, t0, .55), cut = P(t, t0 + .55, .8);
      tk.style.display = (t >= t0 && t < t0 + .6) ? '' : 'none';
      tk.setAttribute('transform', `translate(${x},${lerp(520, 568, eIn(fall)).toFixed(1)})`);
      const on = t >= t0 + .55 && t < t0 + 1.5; [fA, fB].forEach((f, j) => { f.style.display = on ? '' : 'none'; const dx = (j ? 1 : -1) * (24 + 60 * eOut(cut)), dy = 570 - 30 * eOut(cut) + (j ? 10 : -6); f.setAttribute('transform', `translate(${(x + dx).toFixed(1)},${dy.toFixed(1)}) rotate(${((j ? 1 : -1) * 70 * cut).toFixed(0)})`); f.style.opacity = (1 - sstep(P(t, t0 + 1.0, .5))).toFixed(2); });
    });
    sfx(t0 + .55, 'tick', .7);
  });
  const ms = T(g, 1004, 502, 'Mouse studies · Nature Metabolism 2020', { size: 18, font: F.mono, anchor: 'end', fill: C.paper });
  A.fade(ms, S('b5') + .4, .3);

  // ---- panel 5: ROS vicious cycle (hypothesis)
  const p5 = G(g);
  Box(p5, 60, 705, 960, 210, { title: 'FREE RADICALS', th: 40, tsize: 22, tfill: C.red });
  A.fade(p5, S('b5') - .1, .4);
  const mA = Mito(g, 330, 830, 84, 42, { sick: true, cristae: 3 });
  const mB = Mito(g, 760, 830, 84, 42, { cristae: 3 });
  const mB2 = Mito(g, 760, 830, 84, 42, { sick: true, cristae: 3 });
  A.fade(mA, S('b6') - .1, .35); A.fade(mB, S('b6') + .1, .35, W('b6', 'damage') + .3, .5); A.fade(mB2, W('b6', 'damage') + .3, .5);
  T(g, 330, 896, 'broken', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  const sparks = []; for (let i = 0; i < 7; i++) sparks.push(Spark(g, 0, 0, 13));
  const tR = W('b6', 'radicals') - .3;
  A.add(t => sparks.forEach((s, i) => {
    const u = ((t - tR) * .6 + i / 7) % 1, on = t > tR + i * .05 && t < E('b6') + 1.6;
    s.style.display = on ? '' : 'none'; if (!on) return;
    const x = lerp(420, 670, u), y = 830 + Math.sin(u * Math.PI * 2 + i) * 30 - Math.sin(u * Math.PI) * 40;
    s.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(u * 360).toFixed(0)})`);
  }));
  const rosL = T(g, 545, 770, 'free radicals (ROS)', { size: 24, weight: 600, anchor: 'middle', fill: C.red });
  A.fade(rosL, tR, .3); sfx(tR, 'rise', .55);
  // loop arrow back
  const loop = Arrow(g, 'M850,800 C960,740 960,920 850,870 M840,872 C760,930 420,930 340,880', { color: C.red, sw: 4, len: 16, w: 7 });
  A.draw(loop, W('b6', 'vicious') - .45, .8);
  const tk = Stamp(g, 545, 850, 'VICIOUS CIRCLE', C.red, { size: 32, w: 290, rot: -4 });
  popStamp(A, tk, W('b6', 'vicious') - .1, 545, 850, .9);
  const hyp = T(g, 990, 752, 'Hypothesis · mixed evidence', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 });
  A.fade(hyp, W('b6', 'vicious') + .2, .3);
  // camera
  shot(S('b4') - .3, 1, 1, 330, 290, 1.25, { d: .85 });
  shot(W('b4', 'Aged') - .35, 1, 1, 700, 300, 1.22, { d: .8 });
  shot(S('b5') - .3, 1, 1, 540, 590, 1.1, { d: .8 });
  shot(S('b6') - .3, 1, 1, 540, 810, 1.1, { d: .8 });
  shot(W('b6', 'vicious') - .3, 1, 1, 558, 830, 1.14, { d: .6, bump: .03 });
}});

// =============== Video 3 · Row C: Anabolika (C1 muscle/heart) · (C2 liver/brain/memory) ===============

// anatomical heart silhouette (front view, simplified): ventricles + atria + aorta/pulmonary trunk
function iconHeart(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-18,-62 C-20,-96 6,-112 30,-104 C52,-98 58,-74 48,-60', fill: 'none', stroke: C.ink, 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-18,-62 C-20,-96 6,-112 30,-104 C52,-98 58,-74 48,-60', fill: 'none', stroke: C.red, 'stroke-width': 11, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M4,-64 L10,-92 C14,-104 34,-110 40,-96', fill: 'none', stroke: C.ink, 'stroke-width': 13, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M4,-64 L10,-92 C14,-104 34,-110 40,-96', fill: 'none', stroke: C.blueL, 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-56,-40 C-72,-70 -30,-80 -14,-60 C0,-76 40,-74 54,-52 C80,-24 74,24 40,58 C20,78 4,92 -6,100 C-30,72 -66,40 -72,4 C-76,-18 -66,-32 -56,-40Z', fill: C.rosaD, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('path', { d: 'M-8,-50 C4,-10 10,40 -6,100', fill: 'none', stroke: C.ink, 'stroke-width': 2, opacity: .7 }, g);
  el('path', { d: 'M-62,-36 C-50,-46 -30,-50 -16,-48 M22,-56 C38,-56 50,-50 58,-40', fill: 'none', stroke: C.ink, 'stroke-width': 1.6, opacity: .6 }, g);
  return g;
}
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

// ---------------- C1: Muskel unklar · Herz (Labor + Mensch) ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'STEROIDS · MUSCLE & HEART', build(g, A) {
  section(S('c1') - .3, 3, '03 · STEROIDS');
  sfx(S('c1') - .05, 'boom', .9); shake(S('c1'), 6, .4);
  // ---- muscle grows, its mitochondria: unclear
  const pm = G(g); Box(pm, 60, 100, 960, 300, { title: 'MUSCLE', th: 40, tsize: 22 });
  A.fade(pm, S('c1') - .2, .35);
  const mus = iconMuscle(g, 0, 0, 1);
  A.add(t => { const k = eOut(P(t, W('c1', 'grows') - .25, .8)); const s = 1.35 + .45 * k; mus.setAttribute('transform', `translate(250,262) scale(${s.toFixed(3)})`); mus.style.opacity = sstep(P(t, S('c1') - .1, .3)); });
  sfx(W('c1', 'grows') - .25, 'rise', .7);
  [[110, 170], [395, 175], [120, 350], [390, 352]].forEach(([x, y], i) => { const tm = TMol(g, x, y, 17, { label: 'A' }); A.pop(tm, S('c1') + .2 + i * .12, .35, x, y); });
  const ta = T(g, 250, 388, 'A = anabolic steroid', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 }); A.fade(ta, S('c1') + .6, .3);
  const det = Detail(g, 290, 262, 26, 740, 255, 118, 'MITOCHONDRIA', { labAng: -2.5 });
  [[690, 215, -12], [790, 230, 10], [700, 300, 8], [800, 305, -6]].forEach(([x, y, r]) => Mito(det.inner, x, y, 46, 22, { cristae: 2, sw: 2, rot: r }));
  A.fade(det, W('c1', 'Whether') - .2, .4);
  const q = T(g, 740, 290, '?', { size: 120, weight: 700, anchor: 'middle', fill: C.ochre, halo: 8 }); A.pop(q, W('c1', 'suffer') - .1, .35, 740, 255);
  const un = Stamp(g, 905, 360, 'UNCLEAR', C.ochre, { size: 32, w: 170, rot: 6 });
  popStamp(A, un, W('c1', 'unclear') - .1, 905, 360, .8);

  // ---- heart: lab (rat cardiomyocytes) → apoptosis
  const ph = G(g); Box(ph, 60, 415, 960, 330, { title: 'HEART', th: 40, tsize: 22, tfill: C.red });
  A.fade(ph, S('c1') + .3, .4);
  const hrt = iconHeart(g, 180, 590, 1.05);
  A.add(t => { const b = t > S('c2') ? 1 + .05 * Math.max(0, Math.sin((t - S('c2')) * 7.5)) ** 8 : 1; hrt.setAttribute('transform', `translate(180,590) scale(${(1.05 * b).toFixed(4)})`); hrt.style.opacity = sstep(P(t, S('c2') - .15, .35)); });
  sfx(W('c2', 'heart') - .05, 'boom', .45);
  const lab = Tag(g, 600, 482, 'LAB · rat heart muscle cells', { size: 23, fill: C.ink, w: 470 });
  A.fade(lab, W('c2', 'lab') - .1, .3); sfx(W('c2', 'lab') - .05, 'tick', .6);
  const cm = Cardiomyocyte(g, 600, 590, 360, 130);
  A.fade(cm, W('c2', 'cells') - .2, .4);
  const hd = Tag(g, 600, 700, 'high doses', { size: 23, fill: C.rust, w: 170 });
  A.fade(hd, W('c2', 'high') - .1, .3);
  // apoptosis: shrink + blebs → fragments
  const tD = W('c2', 'doses') + .15;
  A.add(t => { const k = eIO(P(t, tD, .9)); cm.setAttribute('transform', `translate(600,590) scale(${(1 - .22 * k).toFixed(3)})`); cm.style.opacity = t < W('c2', 'cells') - .2 ? cm.style.opacity : (1 - sstep(P(t, tD + .9, .25))).toFixed(3); });
  const frags = [[-120, -18, 34], [-40, 26, 30], [40, -26, 36], [118, 10, 28], [0, 0, 22]];
  const fr = frags.map(([dx, dy, r], i) => { const f = G(g); el('circle', { r, fill: C.rosaL, stroke: C.ink, 'stroke-width': 2.4 }, f); el('ellipse', { rx: r * .5, ry: r * .22, fill: C.ochre, stroke: C.ink, 'stroke-width': 1, transform: `rotate(${i * 40})` }, f); if (i === 4) el('circle', { r: r * .55, fill: C.blueL, stroke: C.ink, 'stroke-width': 1.5 }, f); return [f, dx, dy]; });
  A.add(t => { const k = eOut(P(t, tD + .85, .9)); fr.forEach(([f, dx, dy]) => { f.style.display = t < tD + .85 ? 'none' : ''; f.setAttribute('transform', `translate(${(600 + dx * (.55 + .55 * k)).toFixed(1)},${(590 + dy * (.55 + .7 * k)).toFixed(1)})`); f.style.opacity = sstep(P(t, tD + .85, .2)); }); });
  sfx(tD + .85, 'stamp', .55); shake(tD + .9, 4, .3);
  const ap = T(g, 990, 560, 'Apoptosis =\nprogrammed\ncell death', { size: 26, weight: 600, anchor: 'end', fill: C.red, lh: 30 });
  A.fade(ap, W('c2', 'programmed') - .15, .35);
  const zr = T(g, 990, 730, 'Zaugg 2001 · cell culture', { size: 19, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(zr, W('c2', 'programmed'), .3);

  // ---- humans: LVEF bars
  const pl = G(g); Box(pl, 60, 760, 960, 160, { title: 'HUMANS · PUMPING POWER OF THE HEART (EF)', th: 38, tsize: 21, tfill: C.blue });
  A.fade(pl, S('c2') - .1, .4);
  const bars = [['no steroids', 63, C.green, 838], ['long-term users', 52, C.red, 884]];
  bars.forEach(([lab_, v, col, y], i) => {
    T(pl, 300, y + 9, lab_, { size: 25, weight: 600, anchor: 'end' });
    el('rect', { x: 320, y: y - 14, width: 560, height: 28, fill: 'none', stroke: C.ink3, 'stroke-width': 1 }, pl);
    const b = el('rect', { x: 320, y: y - 14, width: 0, height: 28, fill: col }, pl);
    const vt = txt(pl, 0, y + 10, '', { size: 28, weight: 700, fill: col });
    const t0 = (i ? W('c3', 'hearts') - .1 : S('c3') + .05);
    A.add(t => { const k = eOut(P(t, t0, .7)); const wv = 560 * (v / 70) * k; b.setAttribute('width', wv.toFixed(1)); vt.setAttribute('x', (330 + wv).toFixed(1)); vt.textContent = k > 0 ? Math.round(v * k) + '%' : ''; });
    sfx(t0, 'plot', .6);
  });
  const bs = T(pl, 1000, 908, 'Baggish 2017', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(bs, S('c3') + .3, .3);
  // camera
  shot(S('c1') - .3, 0, 2, 520, 255, 1.12, { d: .85 });
  shot(W('c1', 'Whether') - .25, 0, 2, 560, 300, 1.16, { d: .7 });
  shot(S('c2') - .3, 0, 2, 540, 585, 1.08, { d: .85 });
  shot(tD - .35, 0, 2, 545, 600, 1.12, { d: .6 });
  shot(S('c3') - .1, 0, 2, 540, 840, 1.11, { d: .7 });
}});

// ---------------- C2: Leber (Labor) · Gehirn (Labor) · Gedächtnis (Mensch) ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'STEROIDS · LIVER & BRAIN', build(g, A) {
  // ---- liver: nandrolone blocks complex I and III
  const pv = G(g); Box(pv, 60, 100, 960, 330, { title: 'LIVER', th: 40, tsize: 22, tfill: '#7E3B28' });
  A.fade(pv, S('c4') - .3, .35);
  const lv = iconLiver(g, 185, 250, 1.0); A.fade(lv, S('c4') - .15, .35);
  const lb = Tag(g, 188, 345, 'LAB · HepG2', { size: 21, fill: C.ink, w: 190 }); A.fade(lb, S('c4') + .2, .3);
  const lb3 = T(g, 188, 384, 'liver cancer cell line', { size: 18, font: F.mono, anchor: 'middle', fill: C.ink2 }); A.fade(lb3, S('c4') + .3, .3);
  const rc = RespChain(g, 320, 245, 680, { top: '', bottom: '' });
  A.fade(rc.g, W('c4', 'nandrolone') - .4, .4);
  const nan = Token(g, 560, 152, 'Nandrolone', { size: 26, fill: C.rust, color: '#fff', w: 160 });
  A.pop(nan, W('c4', 'nandrolone') - .1, .35, 560, 152); sfx(W('c4', 'nandrolone') - .05, 'pop', .6);
  const ib1 = Inhib(g, `M500,166 C440,170 ${rc.pos.I},150 ${rc.pos.I},178`, { color: C.red, sw: 5, bar: 24 });
  const ib2 = Inhib(g, `M620,166 C660,168 ${rc.pos.III},150 ${rc.pos.III},186`, { color: C.red, sw: 5, bar: 24 });
  const tZ = W('c4', 'two') - .2;
  A.draw(ib1, tZ, .45); A.draw(ib2, tZ + .3, .45); sfx(tZ + .4, 'stamp', .6); sfx(tZ + .7, 'stamp', .6);
  [[rc.pos.I, 'I'], [rc.pos.III, 'III']].forEach(([x], i) => { const xg = G(g); el('path', { d: `M${x - 28},${245 - 28} L${x + 28},${245 + 28} M${x + 28},${245 - 28} L${x - 28},${245 + 28}`, stroke: C.red, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .9 }, xg); A.pop(xg, tZ + .4 + i * .3, .3, x, 245); });
  // ROS rising from the blocked chain
  const ros = []; for (let i = 0; i < 9; i++) ros.push(Spark(g, 0, 0, 12));
  const tS = W('c4', 'radicals') - .25;
  A.add(t => ros.forEach((s, i) => { const u = ((t - tS) * .55 + i / 9) % 1, on = t > tS + i * .05 && t < E('c4') + 1.6; s.style.display = on ? '' : 'none'; if (!on) return; const x0 = i % 2 ? rc.pos.I : rc.pos.III, a = (i * 137 + 20) % 360, r = 34 + u * 70; s.setAttribute('transform', `translate(${(x0 + Math.cos(a * Math.PI / 180) * r).toFixed(1)},${(245 + Math.sin(a * Math.PI / 180) * r * .8).toFixed(1)}) scale(${(.6 + u * .5).toFixed(2)})`); s.style.opacity = (1 - u * .8).toFixed(2); }));
  const rl = T(g, 780, 402, 'free radicals ↑', { size: 28, weight: 700, anchor: 'end', fill: C.red }); A.fade(rl, W('c4', 'up') - .2, .3);
  sfx(W('c4', 'up') - .2, 'rise', .6);
  const sr = T(g, 1000, 140, 'Sci Rep 2020', { size: 18, font: F.mono, anchor: 'end', fill: C.paper }); A.fade(sr, S('c4') + .3, .3);

  // ---- brain: excess testosterone → Ca²⁺ overload → cell death (lab)
  const pb = G(g); Box(pb, 60, 445, 960, 290, { title: 'BRAIN', th: 40, tsize: 22, tfill: C.rosaD });
  A.fade(pb, S('c4') + .3, .4);
  const br = iconBrain(g, 160, 590, 1.05); A.fade(br, S('c5') - .1, .35);
  const nr = Neuron(g, 470, 610, .9); A.fade(nr, W('c5', 'testosterone') - .3, .4);
  // ER store inside soma
  const er = el('path', { d: 'M440,640 C450,620 480,624 494,640 C504,652 492,662 478,654', fill: 'none', stroke: C.blue, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  A.fade(er, W('c5', 'testosterone'), .3);
  const tms = [[330, 520], [345, 690], [600, 520]].map(([x, y], i) => { const tm = TMol(g, x, y, 15); A.pop(tm, W('c5', 'testosterone') - .05 + i * .1, .3, x, y); return tm; });
  sfx(W('c5', 'testosterone'), 'pop', .5);
  const cas = []; const rr = RNG(21);
  for (let i = 0; i < 16; i++) { const a = rr() * 360, d = 20 + rr() * 140, [tx, ty] = pol(470, 612, a, d * (i < 10 ? .45 : 1)); cas.push([Ion(g, 0, 0, 'ca', { r: 11 }), tx, ty, i * .07]); }
  const tF = W('c5', 'flood') - .15;
  A.add(t => cas.forEach(([c, tx, ty, d]) => { const k = eOut(P(t, tF + d, .8)); c.style.display = t < tF + d ? 'none' : ''; c.setAttribute('transform', `translate(${lerp(470, tx, k).toFixed(1)},${lerp(645, ty, k).toFixed(1)})`); c.style.opacity = (1 - .75 * sstep(P(t, W('c5', 'die') + .4, .6))).toFixed(2); }));
  sfx(tF, 'rise', .6);
  const cal = T(g, 760, 520, 'Ca^{2+} from the\ncell’s store (ER)', { size: 24, weight: 600, fill: C.blue, lh: 28 }); A.fade(cal, W('c5', 'calcium') - .1, .3);
  const tDie = W('c5', 'die') - .1;
  A.add(t => { const k = sstep(P(t, tDie, .7)); nr.style.filter = k > 0 ? `grayscale(${k.toFixed(2)})` : ''; if (t > W('c5', 'testosterone') - .3) nr.style.opacity = (1 - .55 * k).toFixed(2); nr.den.style.strokeDasharray = k > .5 ? '14 10' : ''; });
  const xx = Stamp(g, 830, 650, 'CELL DEATH', C.red, { size: 30, w: 190, rot: -6 }); popStamp(A, xx, tDie + .2, 830, 650, .8);
  const lb2 = Tag(g, 830, 712, 'LAB · Estrada 2006', { size: 20, fill: C.ink, w: 240 }); A.fade(lb2, W('c5', 'lab') - .2, .3);
  sfx(W('c5', 'lab') - .15, 'tick', .6);

  // ---- humans: memory vs lifetime dose (schematic)
  const pg = G(g); Box(pg, 60, 750, 960, 170, { title: 'HUMANS · SPATIAL MEMORY', th: 38, tsize: 21, tfill: C.blue });
  A.fade(pg, S('c5') - .1, .4);
  const X0 = 330, Y0 = 900, Wd = 560, Ht = 92;
  el('path', { d: `M${X0},${Y0 - Ht} L${X0},${Y0} L${X0 + Wd},${Y0}`, fill: 'none', stroke: C.ink, 'stroke-width': 2.2 }, pg);
  T(pg, X0 - 12, Y0 - Ht + 22, 'Memory', { size: 22, weight: 600, anchor: 'end' });
  T(pg, X0 - 12, Y0 - 4, 'test score', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2 });
  T(pg, X0 + Wd, Y0 + 23, 'Lifetime dose →', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2, halo: 5 });
  const rp = RNG(7); const dots = [];
  for (let i = 0; i < 22; i++) { const u = rp(), x = X0 + 30 + u * (Wd - 60), y = Y0 - Ht + 14 + u * (Ht - 40) + (rp() - .5) * 34; const d = el('circle', { cx: x.toFixed(1), cy: clamp(y, Y0 - Ht + 6, Y0 - 8).toFixed(1), r: 6, fill: C.rust, stroke: C.ink, 'stroke-width': 1 }, g); dots.push(d); A.fade(d, W('c6', 'lifetime') - .3 + u * .5, .2); }
  const tr = el('line', { x1: X0 + 20, y1: Y0 - Ht + 8, x2: X0 + Wd - 30, y2: Y0 - 26, stroke: C.red, 'stroke-width': 4, 'stroke-dasharray': '10 7' }, g);
  A.draw(tr, W('c6', 'worse') - .3, .7); sfx(W('c6', 'worse') - .3, 'plot', .7);
  const kn = T(g, 1000, 790, 'Kanayama 2013 · 31 users · schematic', { size: 18, font: F.mono, anchor: 'end', fill: C.paper }); A.fade(kn, S('c6') + .2, .3);
  const kz = T(g, 1000, 838, 'a link,\nnot proof', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2, lh: 22 }); A.fade(kz, W('c6', 'memory') - .2, .3);
  // camera
  shot(S('c4') - .3, 1, 2, 540, 265, 1.06, { d: .85 });
  shot(tZ - .25, 1, 2, 540, 262, 1.12, { d: .65 });
  shot(S('c5') - .3, 1, 2, 540, 590, 1.07, { d: .85 });
  shot(tDie - .4, 1, 2, 545, 600, 1.12, { d: .6 });
  shot(S('c6') - .3, 1, 2, 540, 835, 1.1, { d: .8 });
}});

// =============== Video 3 · Rows D/E: NAD⁺ precursors (D1) · evidence (D2) · myth & risk (E1) · law & verdict (E2) ===============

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
// test tube (upright), liquid level, returns group
function TestTube(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-34,-120 L-34,70 A34,34 0 0 0 34,70 L34,-120', fill: 'rgba(255,255,255,.5)', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('path', { d: 'M-31,-20 L-31,70 A31,31 0 0 0 31,70 L31,-20Z', fill: 'rgba(169,195,214,.55)' }, g);
  el('path', { d: 'M-44,-122 L44,-122', stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  return g;
}

// ---------------- D1: Vorstufen & Recyclingweg & Training ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'REFILLING NAD⁺ · PRECURSORS', build(g, A) {
  section(S('d1') - .3, 4, '04 · REFILLING NAD⁺');
  // tank + three precursors
  const tank = G(g, { transform: 'translate(905,175)' });
  el('rect', { x: -58, y: -70, width: 116, height: 140, rx: 14, fill: 'rgba(255,255,255,.4)', stroke: C.ink, 'stroke-width': 3.5 }, tank);
  const lvl = el('rect', { x: -54, y: 0, width: 108, height: 66, rx: 10, fill: C.ochre }, tank);
  T(tank, 0, -84, 'NAD⁺', { size: 32, weight: 700, anchor: 'middle' });
  A.fade(tank, S('d1') - .15, .35);
  A.add(t => { const k = eIO(P(t, W('d1', 'refill') - .2, .9)) * (1 - eIO(P(t, W('d1', 'precursors'), .6))) ; const h = 44 + 70 * k; lvl.setAttribute('y', (66 - h).toFixed(1)); lvl.setAttribute('height', h.toFixed(1)); });
  sfx(W('d1', 'refill') - .2, 'rise', .6);
  const qq = T(g, 905, 190, '?', { size: 90, weight: 700, anchor: 'middle', fill: C.rust, halo: 6 }); A.pop(qq, W('d1', 'refill') + .3, .3, 905, 160);
  const pre = [
    ['Nicotinamide', 'Vitamin B3 · NAM', C.ochreL, 'Nicotinamide'],
    ['NR', 'Nicotinamide\nriboside', C.greenL, 'NR'],
    ['NMN', 'Nicotinamide\nmononucleotide', C.blueL, 'NMN'],
  ];
  pre.forEach(([lab, sub, col, word], i) => {
    const x = 180 + i * 245, pg = G(g);
    el('rect', { x: x - 112, y: 118, width: 224, height: 118, rx: 10, fill: col, stroke: C.ink, 'stroke-width': 3 }, pg);
    T(pg, x, 168, lab, { size: lab.length > 4 ? 34 : 44, weight: 700, anchor: 'middle' });
    T(pg, x, sub.includes('\n') ? 200 : 212, sub, { size: 18, font: F.mono, anchor: 'middle', fill: C.ink2, lh: 22 });
    Badge(pg, x - 112, 118, i + 1, { r: 17 });
    A.pop(pg, W('d1', 'three') - .05 + i * .15, .35, x, 177); sfx(W('d1', 'three') + i * .15, 'pop', .55);
    // highlight when named
    const hl = el('rect', { x: x - 118, y: 112, width: 236, height: 130, rx: 13, fill: 'none', stroke: C.rust, 'stroke-width': 7 }, g);
    const tw = W('d2', word) - .15;
    A.add(t => { const k = sstep(P(t, tw, .15)) * (1 - sstep(P(t, tw + .9, .3))); hl.style.opacity = k.toFixed(2); hl.style.display = k <= 0 ? 'none' : ''; });
    sfx(tw, 'tick', .5);
  });
  // ---- salvage pathway (recycling loop)
  const pw = G(g); Box(pw, 60, 268, 960, 452, { title: 'THE RECYCLING (SALVAGE) PATHWAY', th: 40, tsize: 22, tfill: C.green });
  A.fade(pw, S('d1') + .4, .4);
  const net = G(g); A.fade(net, S('d3') - .1, .4);
  const yM = 470, yB = 650;
  // loop track
  const loopD = `M175,${yM} L505,${yM} L835,${yM} C935,${yM} 935,${yB} 835,${yB} L175,${yB} C75,${yB} 75,${yM} 175,${yM}`;
  el('path', { d: loopD, fill: 'none', stroke: C.ink4, 'stroke-width': 16, 'stroke-linejoin': 'round' }, net);
  Arrow(net, `M640,${yM} L700,${yM}`, { color: C.ink, sw: 4, len: 16, w: 8 });
  Arrow(net, `M520,${yB} L460,${yB}`, { color: C.ink, sw: 4, len: 16, w: 8 });
  // NAMPT bottleneck: narrowing pipe between NAM and NMN
  const bot = G(net);
  el('path', { d: `M250,${yM - 30} C300,${yM - 30} 310,${yM - 9} 340,${yM - 9} C370,${yM - 9} 380,${yM - 30} 420,${yM - 30} M250,${yM + 30} C300,${yM + 30} 310,${yM + 9} 340,${yM + 9} C370,${yM + 9} 380,${yM + 30} 420,${yM + 30}`, fill: 'none', stroke: C.ink, 'stroke-width': 4 }, bot);
  T(bot, 335, yM - 44, 'NAMPT', { size: 28, weight: 700, anchor: 'middle', fill: C.ink });
  const eng = T(g, 335, yM + 66, 'Bottleneck', { size: 28, weight: 700, anchor: 'middle', fill: C.red }); A.fade(eng, W('d3', 'bottleneck') - .15, .3);
  A.add(t => { const k = Math.max(0, Math.sin((t - W('d3', 'bottleneck')) * 9)) * (t > W('d3', 'bottleneck') - .1 && t < E('d3') + .5 ? 1 : 0); bot.setAttribute('transform', `translate(335,${yM}) scale(${(1 + .06 * k).toFixed(3)}) translate(-335,${-yM})`); });
  sfx(W('d3', 'bottleneck') - .1, 'stamp', .55);
  const node = (x, y, lab, sub, col) => { const n = G(net); el('circle', { cx: x, cy: y, r: 56, fill: col, stroke: C.ink, 'stroke-width': 3.5 }, n); T(n, x, y + (sub ? 2 : 11), lab, { size: lab.length > 3 ? 30 : 34, weight: 700, anchor: 'middle' }); if (sub) T(n, x, y + 26, sub, { size: 17, font: F.mono, anchor: 'middle', fill: C.ink2 }); return n; };
  node(175, yM, 'NAM', 'B3', C.ochreL); node(505, yM, 'NMN', '', C.blueL); node(835, yM, 'NAD⁺', '', C.ochre);
  T(net, 670, yM - 22, 'NMNAT', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  // consumers box on the return track
  const cons = G(net);
  el('rect', { x: 560, y: yB - 40, width: 300, height: 80, rx: 8, fill: C.paper, stroke: C.ink, 'stroke-width': 2.5 }, cons);
  T(cons, 710, yB - 8, 'Consumers', { size: 24, weight: 700, anchor: 'middle' });
  T(cons, 710, yB + 24, 'Sirtuins · PARP · CD38', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 });
  T(net, 330, yB + 44, 'NAM gets recycled', { size: 22, font: F.mono, anchor: 'middle', fill: C.green });
  // NR and NMN enter at NMN: bypassing NAMPT
  const byp = G(g);
  const nr = G(byp); el('rect', { x: 230, y: 330, width: 104, height: 52, rx: 26, fill: C.greenL, stroke: C.ink, 'stroke-width': 3 }, nr); T(nr, 282, 366, 'NR', { size: 30, weight: 700, anchor: 'middle' });
  const nm = G(byp); el('rect', { x: 640, y: 330, width: 120, height: 52, rx: 26, fill: C.blueL, stroke: C.ink, 'stroke-width': 3 }, nm); T(nm, 700, 366, 'NMN', { size: 30, weight: 700, anchor: 'middle' });
  const a1 = Arrow(byp, `M336,360 C400,368 440,392 466,428`, { color: C.green, sw: 6, len: 20, w: 10 });
  const a2 = Arrow(byp, `M660,384 C620,400 570,410 546,426`, { color: C.green, sw: 6, len: 20, w: 10 });
  A.fade(byp, W('d3', 'NR') - .2, .3); A.draw(a1, W('d3', 'skip') - .2, .45); A.draw(a2, W('d3', 'skip') + .05, .45);
  const ug = T(g, 505, 348, 'skip the bottleneck', { size: 23, weight: 600, anchor: 'middle', fill: C.green, halo: 5 }); A.fade(ug, W('d3', 'skip'), .3);
  sfx(W('d3', 'skip') - .1, 'whip', .5);
  // flowing tokens around the loop (slow in the NAMPT section)
  const lk = samplePath(loopD); const dots = [];
  for (let i = 0; i < 14; i++) dots.push(el('circle', { r: 9, fill: C.ochre, stroke: C.ink, 'stroke-width': 1.5 }, g));
  const warp = ph => ph < .3 ? ph / .3 * .14 : .14 + (ph - .3) / .7 * .86;
  A.add(t => dots.forEach((d, i) => { const on = t > W('d3', 'recycling') - .2 && t < E('d4') + 2; d.style.display = on ? '' : 'none'; if (!on) return; const ph = ((t - S('d3')) * .16 + i / 14) % 1; const [x, y] = lk.at(warp(ph)); d.setAttribute('cx', x.toFixed(1)); d.setAttribute('cy', y.toFixed(1)); }));
  sfx(W('d3', 'recycling') - .1, 'rise', .5);
  // ---- training raises NAMPT
  const tp = G(g); Box(tp, 60, 735, 960, 180, { title: 'EXERCISE · NAMPT IN MUSCLE (OLDER ADULTS)', th: 38, tsize: 21, tfill: C.rust });
  A.fade(tp, S('d3') - .1, .4);
  const db = iconDumbbell(g, 150, 845, 1.3); A.pop(db, W('d4', 'exercise') - .15, .35, 150, 845); sfx(W('d4', 'exercise') - .1, 'stamp', .6);
  [['Endurance', 28, 820], ['Strength', 30, 878]].forEach(([lab, v, y], i) => {
    T(g, 470, y + 9, lab, { size: 24, weight: 600, anchor: 'end' });
    const b = el('rect', { x: 490, y: y - 15, width: 0, height: 30, fill: C.green }, g);
    const vt = txt(g, 0, y + 10, '', { size: 28, weight: 700, fill: C.green });
    const t0 = W('d4', 'NAMPT') - .1 + i * .25;
    A.add(t => { const k = eOut(P(t, t0, .8)); const w = 10 * v * k; b.setAttribute('width', w.toFixed(1)); vt.setAttribute('x', (500 + w).toFixed(1)); vt.textContent = k > 0 ? '+' + Math.round(v * k) + '%' : ''; });
    sfx(t0, 'plot', .55);
  });
  const dt = Stamp(g, 945, 850, '≈ ⅓', C.green, { size: 40, w: 120, rot: -5 }); popStamp(A, dt, W('d4', 'third') - .1, 945, 850, .7);
  const dg = T(g, 1000, 908, 'de Guia 2019', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(dg, W('d4', 'third'), .3);
  // camera
  shot(S('d1') - .3, 0, 3, 540, 300, 1.08, { d: .85 });
  shot(S('d3') - .3, 0, 3, 540, 470, 1.09, { d: .85 });
  shot(W('d3', 'skip') - .4, 0, 3, 520, 470, 1.18, { d: .7 });
  shot(S('d4') - .3, 0, 3, 540, 830, 1.1, { d: .8 });
}});

// ---------------- D2: Studienlage am Menschen (ledger) ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'THE EVIDENCE · HUMANS', build(g, A) {
  section(S('e1') - .3, 5, '05 · THE EVIDENCE');
  const rows = [
    { y: 175, t: W('e1', 'NMN') - .4, mk: W('e1', 'reliably') - .1, ok: true, a: 'NAD⁺ in the blood rises', b: 'NMN and NR · several controlled trials' },
    { y: 300, t: W('e2', 'men') - .3, mk: W('e2', 'metabolism') + .1, ok: true, a: 'NAD metabolism in muscle changed', b: 'NR · 12 older men · 3 weeks · Elhassan 2019' },
    { y: 425, t: W('e2', 'inflammation') - .3, mk: W('e2', 'fell') - .1, ok: true, a: 'Inflammation markers fell', b: 'same study' },
    { y: 550, t: S('e3') - .1, mk: W('e3', 'work') - .1, ok: false, a: 'Mitochondria work better', b: 'unchanged' },
    { y: 675, t: W('e4', 'women') - .3, mk: W('e4', 'quarter') - .1, ok: true, a: 'Insulin action in muscle +25%', b: 'NMN · 25 women with prediabetes · 10 weeks · Yoshino 2021' },
    { y: 800, t: W('e5', 'extends') - .4, mk: W('e5', 'no') - .05, ok: false, a: 'Longer life · steroid damage repaired', b: 'not proven in humans' },
  ];
  rows.forEach((r, i) => {
    const rg = G(g);
    el('rect', { x: 64, y: r.y - 56, width: 952, height: 112, fill: i % 2 ? 'rgba(233,225,208,.55)' : 'rgba(243,238,227,.7)', stroke: C.ink3, 'stroke-width': 1 }, rg);
    T(rg, 90, r.y - 6, r.a, { size: r.a.length > 36 ? 32 : 36, weight: 700 });
    T(rg, 92, r.y + 32, r.b, { size: r.b.length > 48 ? 19 : 21, font: F.mono, fill: C.ink2 });
    A.slide(rg, r.t, .45, -40, 0); sfx(r.t, 'tick', .5);
    const m = Mark(g, 945, r.y, r.ok, 1.25); A.pop(m, r.mk, .35, 945, r.y); sfx(r.mk + .05, r.ok ? 'chime' : 'stamp', r.ok ? .5 : .65);
  });
  const nb = Stamp(g, 600, 860, 'NO PROOF', C.red, { size: 44, w: 330, rot: -6 });
  popStamp(A, nb, W('e5', 'proof') - .15, 600, 860, 1); shake(W('e5', 'proof') - .05, 5, .35);
  // camera: follow ledger
  shot(S('e1') - .3, 1, 3, 540, 260, 1.12, { d: .9 });
  shot(S('e2') - .3, 1, 3, 540, 360, 1.1, { d: .8 });
  shot(S('e3') - .3, 1, 3, 540, 520, 1.1, { d: .6 });
  shot(S('e4') - .3, 1, 3, 540, 640, 1.1, { d: .8 });
  shot(S('e5') - .3, 1, 3, 540, 760, 1.1, { d: .8 });
  shot(W('e5', 'proof') - .4, 1, 3, 540, 800, 1.13, { d: .45, bump: .04 });
}});

// ---------------- E1: Mythos (SIRT1) · echtes Risiko (4PY) ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'MYTH & RISK · VITAMIN B3', build(g, A) {
  section(S('f1') - .3, 6, '06 · MYTH & RISK');
  // ---- myth: test tube vs. living cell
  const pm = G(g); Box(pm, 60, 100, 960, 390, { title: 'MYTH · “NICOTINAMIDE BLOCKS SIRTUINS”', th: 40, tsize: 22, tfill: C.ink2 });
  A.fade(pm, S('f1') - .3, .35);
  const my = Stamp(g, 880, 200, 'MYTH', C.red, { size: 38, w: 220, rot: 7 }); popStamp(A, my, W('f1', 'Myth') - .05, 880, 200, 1);
  const tube = TestTube(g, 200, 330, 1.05); A.fade(tube, W('f1', 'blocks') - .45, .35);
  const s1 = Token(g, 200, 350, 'SIRT1', { size: 22, fill: C.greenL, w: 92 });
  const n1 = Token(g, 200, 254, 'NAM', { size: 22, fill: C.ochreL, w: 74 });
  A.fade(s1, W('f1', 'blocks') - .2, .3); A.fade(n1, W('f1', 'blocks') - .1, .3);
  const ih = Inhib(g, 'M200,272 L200,322', { color: C.red, sw: 5, bar: 22 }); A.draw(ih, W('f1', 'blocks'), .35); sfx(W('f1', 'blocks'), 'tick', .6);
  const lt = T(g, 330, 250, 'Test tube:', { size: 28, weight: 700 }); const lt2 = T(g, 330, 286, 'NAM inhibits SIRT1', { size: 26, fill: C.red, weight: 600 });
  A.fade(lt, W('f1', 'test') - .2, .3); A.fade(lt2, W('f1', 'test'), .3);
  const lt3 = T(g, 330, 324, '(“longevity enzyme”)', { size: 21, font: F.mono, fill: C.ink2 }); A.fade(lt3, W('f1', 'enzymes') - .1, .3);
  // in the cell: NAM → NAD⁺ → SIRT1 active
  const cell = G(g);
  el('path', { d: blobPath(700, 400, 70, [[3, .06, .2], [5, .04, 1]], 0, 3.6, 1.05), fill: 'rgba(242,211,200,.55)', stroke: C.ink, 'stroke-width': 3 }, cell);
  const cc = [[525, 400, 'NAM', C.ochreL], [700, 400, 'NAD⁺', C.ochre], [880, 400, 'SIRT1', C.greenL]].map(([x, y, l, c]) => Token(cell, x, y, l, { size: 24, fill: c, w: l === 'SIRT1' ? 98 : 84 }));
  Arrow(cell, 'M570,400 L652,400', { color: C.green, sw: 5, len: 18, w: 9 }); Arrow(cell, 'M748,400 L826,400', { color: C.green, sw: 5, len: 18, w: 9 });
  T(cell, 787, 384, 'activates', { size: 18, font: F.mono, anchor: 'middle', fill: C.green });
  T(cell, 700, 455, 'in the cell', { size: 24, weight: 700, anchor: 'middle' });
  A.fade(cell, S('f2') - .2, .4); sfx(S('f2'), 'whoosh', .4); sfx(W('f2', 'NAD') - .1, 'chime', .55);
  const hs = T(g, 1000, 478, 'Hwang & Song 2017', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(hs, S('f2') + .3, .3);
  // ---- real risk: excess B3 → 4PY
  const pr = G(g); Box(pr, 60, 505, 960, 410, { title: 'REAL RISK · TOO MUCH B3', th: 40, tsize: 22, tfill: C.red });
  A.fade(pr, S('f1') + .4, .4);
  const er = Stamp(g, 860, 600, 'REAL RISK', C.red, { size: 30, w: 270, rot: -5 }); popStamp(A, er, W('f3', 'risk') - .1, 860, 600, .9);
  // overflowing beaker of B3
  const bk = G(g, { transform: 'translate(170,690)' });
  el('path', { d: 'M-60,-70 L-50,70 L50,70 L60,-70', fill: 'rgba(255,255,255,.45)', stroke: C.ink, 'stroke-width': 3.5 }, bk);
  el('path', { d: 'M-57,-62 L-49,66 L49,66 L57,-62Z', fill: 'rgba(232,207,149,.8)' }, bk);
  T(bk, 0, 20, 'B3', { size: 36, weight: 700, anchor: 'middle' });
  A.fade(bk, W('f3', 'B3') - .3, .3); sfx(W('f3', 'B3') - .2, 'pop', .6);
  const drops = []; for (let i = 0; i < 6; i++) drops.push(Token(g, 0, 0, 'B3', { size: 16, fill: C.ochreL, w: 44 }));
  A.add(t => drops.forEach((d, i) => { const u = ((t - W('f3', 'B3')) * .7 + i / 6) % 1, on = t > W('f3', 'B3') && t < E('f4') + 1; d.style.display = on ? '' : 'none'; if (!on) return; d.setAttribute('transform', `translate(${(230 + u * 120).toFixed(1)},${(624 + Math.sin(u * 3) * -20 + u * 50).toFixed(1)})`); d.style.opacity = (1 - u).toFixed(2); }));
  const lv = iconLiver(g, 430, 690, .8); A.fade(lv, W('f3', 'niacin') - .2, .35);
  const ab = G(g); T(ab, 430, 770, 'breakdown', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 });
  Arrow(ab, 'M520,690 L580,690', { color: C.ink, sw: 4, len: 15, w: 7 }); A.fade(ab, W('f3', 'niacin') - .1, .35);
  const p4 = Token(g, 650, 690, '4PY', { size: 34, fill: C.red, color: '#fff', w: 120 }); A.pop(p4, W('f3', '4PY') - .1, .35, 650, 690); sfx(W('f3', '4PY'), 'stamp', .7);
  const p2 = Token(g, 650, 760, '2PY', { size: 22, fill: C.rosaL, w: 80 }); A.fade(p2, W('f3', '4PY') + .2, .3);
  // association with heart attack + stroke
  const as = G(g);
  iconHeart(as, 790, 700, .5); iconBrain(as, 900, 700, .5);
  A.fade(as, W('f4', 'attacks') - .2, .3);
  const hr = G(g);
  T(hr, 540, 832, 'high vs. low 4PY levels:', { size: 24, weight: 600, anchor: 'middle' });
  T(hr, 540, 878, 'Risk ≈ !{×1.9} (US) · !{×2.0} (Europe)', { size: 34, weight: 700, anchor: 'middle', accent: C.red });
  A.fade(hr, W('f4', 'levels') - .1, .35); sfx(W('f4', 'levels'), 'plot', .6);
  const fn = T(g, 1000, 908, 'Observational · Ferrell 2024', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(fn, W('f4', 'linked') - .2, .3);
  // camera
  shot(S('f1') - .3, 0, 4, 540, 280, 1.12, { d: .85 });
  shot(W('f1', 'test') - .4, 0, 4, 330, 300, 1.32, { d: .65 });
  shot(S('f2') - .25, 0, 4, 690, 400, 1.3, { d: .6 });
  shot(S('f3') - .3, 0, 4, 540, 690, 1.08, { d: .85 });
  shot(W('f4', 'levels') - .3, 0, 4, 545, 790, 1.12, { d: .7 });
}});

// ---------------- E2: Rechtslage · Fazit · CTA zoom-out ----------------
CELLS.push({ c: 1, r: 4, code: 'E2', title: 'LAW & BOTTOM LINE', build(g, A) {
  section(S('g1') - .3, 7, '07 · LAW & BOTTOM LINE');
  const pt = G(g); Box(pt, 60, 100, 960, 400, { title: 'LEGAL STATUS · EU', th: 40, tsize: 22, tfill: C.ink });
  A.fade(pt, S('g1') - .3, .35);
  // NR row
  const r1 = G(g);
  el('rect', { x: 80, y: 160, width: 920, height: 92, fill: 'rgba(211,226,207,.6)', stroke: C.ink3, 'stroke-width': 1 }, r1);
  T(r1, 110, 220, 'NR', { size: 44, weight: 700 });
  T(r1, 240, 200, 'approved since 2020', { size: 32, weight: 700 });
  T(r1, 240, 236, 'food supplement · Regulation (EU) 2020/16', { size: 20, font: F.mono, fill: C.ink2 });
  A.slide(r1, W('g1', 'NR') - .2, .45, -40, 0); sfx(W('g1', 'NR') - .2, 'tick', .55);
  // NMN row
  const r2 = G(g);
  el('rect', { x: 80, y: 268, width: 920, height: 214, fill: 'rgba(221,231,238,.7)', stroke: C.ink3, 'stroke-width': 1 }, r2);
  T(r2, 110, 330, 'NMN', { size: 44, weight: 700 });
  T(r2, 240, 312, 'from Jan 4, 2027 · Regulation (EU) 2026/2732', { size: 26, weight: 700 });
  A.slide(r2, W('g1', 'NMN') - .2, .45, -40, 0); sfx(W('g1', 'NMN') - .2, 'tick', .55);
  const cond = [['adults only', 'adults'], ['maximum amount set by law', 'maximum'], ['5 years of data protection → 1 manufacturer at first', 'one']];
  cond.forEach(([s, w], i) => { const c = G(g); T(c, 250, 362 + i * 40, '▸ ' + s, { size: 26, weight: 600 }); A.fade(c, W('g1', w) - .2, .3); sfx(W('g1', w) - .2, 'pop', .45); });
  const nf = T(g, 990, 478, 'maximum = legal upper limit, not a recommendation', { size: 17, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(nf, W('g1', 'maximum') + .2, .3);
  // ---- Fazit
  const pf = G(g); Box(pf, 60, 520, 960, 395, { title: 'BOTTOM LINE', th: 40, tsize: 24, tfill: C.rust });
  A.fade(pf, S('g1') + .4, .4);
  const can = Can(g, 210, 720, 1.05); A.fade(can, W('g2', 'proven') - .2, .35);
  const cx = G(g); el('path', { d: 'M130,640 L290,800 M290,640 L130,800', stroke: C.red, 'stroke-width': 11, 'stroke-linecap': 'round', opacity: .85 }, cx);
  A.pop(cx, W('g2', 'can') - .05, .3, 210, 720); sfx(W('g2', 'can'), 'stamp', .8);
  const nb2 = T(g, 210, 880, 'new power plants?\nnot proven', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2, lh: 26 }); A.fade(nb2, W('g2', 'can') + .1, .3);
  // training → PGC-1α → biogenesis
  const tr = G(g);
  iconDumbbell(tr, 440, 650, 1.4);
  Arrow(tr, 'M510,650 L590,650', { color: C.green, sw: 5, len: 18, w: 9 });
  const pk = G(tr); el('circle', { cx: 660, cy: 650, r: 52, fill: C.blueBg, stroke: C.ink, 'stroke-width': 3 }, pk); T(pk, 660, 660, 'PGC-1α', { size: 24, weight: 700, anchor: 'middle' }); T(pk, 714, 612, '↑', { size: 40, weight: 700, fill: C.green });
  Arrow(tr, 'M720,650 L790,650', { color: C.green, sw: 5, len: 18, w: 9 });
  [[860, 600], [940, 640], [860, 690], [950, 720]].forEach(([x, y], i) => Mito(tr, x, y, 40, 20, { cristae: 2, sw: 2, rot: i * 12 - 10 }));
  T(tr, 650, 760, 'Exercise → more new mitochondria', { size: 26, weight: 700, anchor: 'middle', fill: C.green });
  T(tr, 650, 790, 'well proven, in older adults too', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 });
  A.fade(tr, W('g2', 'exercise') - .35, .4);
  const ts = Stamp(g, 650, 860, 'EXERCISE', C.green, { size: 40, w: 280, rot: -4 }); popStamp(A, ts, W('g2', 'exercise') - .05, 650, 860, 1);
  const tm = Mark(g, 820, 846, true, 1); A.pop(tm, W('g2', 'exercise') + .15, .3, 820, 846);
  sfx(W('g2', 'exercise'), 'chime', .7);
  // camera
  shot(S('g1') - .3, 1, 4, 540, 300, 1.1, { d: .85 });
  shot(W('g1', 'NMN') - .3, 1, 4, 540, 380, 1.12, { d: .7 });
  shot(S('g2') - .3, 1, 4, 540, 720, 1.12, { d: .8 });
  shot(W('g2', 'exercise') - .45, 1, 4, 560, 720, 1.13, { d: .6 });
  // CTA: whole sheet
  wshot(S('g3') + .35, 1080, 1795, .39, { d: 1.5 });
  sfx(S('g3') + .4, 'whoosh', .8);
}});
