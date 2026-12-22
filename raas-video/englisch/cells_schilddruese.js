// Folge 7 (English): Thyroid. Zeichnung der deutschen Folge, übersetzt; Zeiten auf dem Takt (148 bpm).
window.HOOK = { l1: 'BLAME YOUR !{THYROID}?', l2: 'Same food, but one gains weight' };
window.CTA = { head: 'MYTH CHECK · YOUR TURN', l1: 'Which thyroid myth', l2: 'bugs you? !{↓ Comments}' };
window.KW = {
  phys: /^(thyroid|pituitary|gland|lean|mass|mitochondria|heat|rhythm|water|tissues|heart|bones|genes|metabolism)$/,
  drug: /^(T3|T4|TSH|enzymes|reserve|hormone)$/,
  warn: /^(not|hardly|missing|slows|peaks|valleys|racing|failure|deaths|atrial|fibrillation|fractures|misuse|rarely|swing)$/,
  evid: /^(Remember|percent|study|studies|cross-sectional|guideline|case|reports|treatment|choice|link|proof|comments)$/ };
// =============== Folge 07 · Schilddrüse ===============
window.CELLS = window.CELLS || [];
window.FLASH = [];
const WHITE = '#FBF8F1';
// ---------- eigene Bausteine ----------
const zeig = (g, A, t, x, y, fn, snd = 'pop', vol = .6) => { const k = G(g); fn(k); A.pop(k, t, .32, x, y); if (snd) sfx(t + .05, snd, vol); return k; };
const blend = (g, A, t, fn, snd, vol = .5) => { const k = G(g); fn(k); A.fade(k, t, .32); if (snd) sfx(t + .05, snd, vol); return k; };
// Schilddrüsenhormon schematisch: zwei Ringe, Sauerstoffbrücke, Jod in Ortho-Stellung. n = 4 (T4) oder 3 (T3, ein Jod am äußeren Ring fehlt)
function JodHormon(p, x, y, s, n) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const ring = cx => { const a = []; for (let k = 0; k < 6; k++) a.push(pol(cx, 0, k * 60, 40)); el('polygon', { points: pts(a), fill: C.blueBg, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g); el('circle', { cx, cy: 0, r: 23, fill: 'none', stroke: C.ink3, 'stroke-width': 2 }, g); };
  el('path', { d: 'M-30,0 L30,0 M-110,0 L-128,0 M110,0 L126,-14 L142,0 L158,-14', fill: 'none', stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
  ring(-70); ring(70);
  el('circle', { cx: 0, cy: 0, r: 14, fill: WHITE, stroke: C.ink, 'stroke-width': 2.5 }, g); T(g, 0, 8, 'O', { size: 22, weight: 700, anchor: 'middle' });
  T(g, -132, 8, 'HO', { size: 22, weight: 700, anchor: 'end' });
  g.jod = [[-90, -34.6, -108, -66], [-90, 34.6, -108, 66], [50, -34.6, 32, -66], [50, 34.6, 32, 66]].map(([x1, y1, x2, y2], i) => {
    if (n === 3 && i === 0) return null;
    const j = G(g); el('line', { x1, y1, x2, y2, stroke: C.ink, 'stroke-width': 3.5 }, j);
    el('circle', { cx: x2, cy: y2, r: 18, fill: C.ochre, stroke: C.ink, 'stroke-width': 3 }, j); T(j, x2, y2 + 9, 'I', { size: 25, weight: 700, anchor: 'middle' });
    return j;
  });
  return g;
}
function Zahnrad(p, x, y, r, n, col) {
  const o = G(p, { transform: `translate(${x},${y})` }), g = G(o); let d = '';
  for (let i = 0; i < n; i++) { const a = 360 / n; [[0, r * .8], [.14, r], [.42, r], [.56, r * .8]].forEach(([f, rr], k) => { const q = pol(0, 0, (i + f) * a, rr); d += `${i || k ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)} `; }); }
  el('path', { d: d + 'Z', fill: col, stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  el('circle', { r: r * .3, fill: WHITE, stroke: C.ink, 'stroke-width': 3 }, g);
  o.dreh = a => g.setAttribute('transform', `rotate(${a.toFixed(2)})`); return o;
}
function WaageFlach(p, x, y, s, label) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -120, y: -26, width: 240, height: 60, rx: 12, fill: C.beige, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('rect', { x: -66, y: -14, width: 132, height: 36, rx: 5, fill: WHITE, stroke: C.ink, 'stroke-width': 2.5 }, g);
  g.t = T(g, 0, 13, label, { size: 26, weight: 600, font: F.mono, anchor: 'middle' }); return g;
}
function Hypophyse(p, x, y, s) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M0,-52 L0,-20', stroke: C.ink, 'stroke-width': 14, 'stroke-linecap': 'round' }, g); el('path', { d: 'M0,-54 L0,-16', stroke: C.rosa, 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-30,2 C-32,-22 -8,-24 0,-16 C8,-24 32,-22 30,2 C28,26 8,26 0,18 C-8,26 -28,26 -30,2Z', fill: C.rust, stroke: C.ink, 'stroke-width': 3.5 }, g); return g;
}
// Tank mit Pegel: .set(0..1)
function HormonTank(p, x, y, w, h, col) {
  const g = G(p), f = el('rect', { x: x - w / 2 + 4, width: w - 8, fill: col }, g);
  el('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 14, fill: 'none', stroke: C.ink, 'stroke-width': 4 }, g);
  [.25, .5, .75].forEach(k => el('line', { x1: x + w / 2 - (k === .5 ? 34 : 20), y1: y + h / 2 - k * h, x2: x + w / 2, y2: y + h / 2 - k * h, stroke: C.ink, 'stroke-width': 2.5 }, g));
  g.set = v => { const hh = Math.max(0, (h - 8) * v); f.setAttribute('y', (y + h / 2 - 4 - hh).toFixed(1)); f.setAttribute('height', hh.toFixed(1)); };
  g.set(.95); return g;
}
const ekgPfad = (x0, y, xs, w, a, x1) => { let d = `M${x0},${y}`; xs.forEach(x => { d += ` L${x - w},${y} L${x - w * .4},${y - a} L${x + w * .2},${y + a * .5} L${x + w * .7},${y}`; }); return d + ` L${x1},${y}`; };

// ---------------- A1: Hook ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'THYROID', build(g, A) {
  section(0, 0, 'THYROID');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  const poster = G(g);
  T(poster, 80, 200, 'THYROID', { size: 96, weight: 700, ls: 3 });
  T(poster, 84, 250, 'How T4 and T3 set your metabolism', { size: 33, font: F.serif, italic: true, fill: C.ink2 });
  T(poster, 1000, 120, 'DATA SHEET 07', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  el('line', { x1: 80, y1: 274, x2: 1000, y2: 274, stroke: C.ink, 'stroke-width': 3 }, poster);
  A.fade(poster, S('h2') + .5, .5);
  const tZu = W('h1', 'gains') - .15, tNi = W('h1', 'other') - .15, tG = W('h1', 'weight') - .2, tE = W('h1', 'food') - .25;
  const l = G(g), r = G(g); const bl = Body(l, 230, 575, 1.6, 0), br = Body(r, 850, 575, 1.6, 0);
  A.add(t => { const k = eOut(P(t, tZu, .8)); l.setAttribute('transform', `translate(230,0) scale(${(1 + .32 * k).toFixed(4)},1) translate(-230,0)`); bl.setCol(k > .05 ? C.rust : C.ink2); br.setCol(t > tNi ? C.green : C.ink2); });
  const wl = WaageFlach(g, 230, 800, 1.1, 'same'), wr = WaageFlach(g, 850, 800, 1.1, 'same');
  A.add(t => { wl.t.textContent = t > tZu + .3 ? 'more' : 'same'; });
  zeig(g, A, tG, 540, 800, k => T(k, 540, 826, '=', { size: 90, weight: 700, anchor: 'middle' }), 'tick');
  [230, 850].forEach((x, i) => zeig(g, A, tE + i * .12, x, 895, k => { Plate(k, x, 895, .8); }, i ? null : 'pop'));
  zeig(g, A, tE + .1, 540, 895, k => T(k, 540, 905, 'same food', { size: 34, weight: 700, anchor: 'middle' }), null);
  zeig(g, A, tZu, 408, 440, k => { Trend(k, 408, 440, 1, C.red, 1.9); }, 'rise', .7);
  zeig(g, A, tNi, 690, 440, k => { Trend(k, 690, 440, 0, C.green, 1.7); }, 'tick', .7);
  const tS = W('h1', 'thyroid') - .3;
  zeig(g, A, tS, 540, 600, k => { Thyroid(k, 540, 600, 1.5); T(k, 540, 480, '?', { size: 100, weight: 700, anchor: 'middle', fill: C.rust }); }, 'boom', .7);
  const tM = W('h2', 'Usually') - .1;
  popStamp(A, Stamp(g, 540, 610, 'USUALLY NOT', C.red, { size: 50, w: 360, rot: -7 }), tM, 540, 610, .9); shake(tM + .05, 5, .3);
  zeig(g, A, W('h2', 'else') - .2, 540, 712, k => Tag(k, 540, 712, 'Then what?', { size: 36, fill: C.ink }), 'pop', .6);
  shot(0, 0, 0, 540, 620, 1.04, { d: .01 });
  shot(tZu - .2, 0, 0, 540, 600, 1.1, { d: .5 });
  shot(tS - .3, 0, 0, 540, 580, 1.08, { d: .5 });
  shot(S('h2') - .1, 0, 0, 540, 521, 1.0, { d: .6 });
}});

// ---------------- A2: Regelkreis ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'THE CONTROL LOOP', build(g, A) {
  section(S('a1') - .3, 1, '01 · THE CONTROL LOOP');
  const t0 = S('a1') - .25, tT = W('a1', 'TSH') - .2, tSt = W('a1', 'control') - .1, tSd = W('a1', 'thyroid') - .3;
  zeig(g, A, t0, 260, 210, k => { iconBrain(k, 260, 200, 1.25); Hypophyse(k, 260, 322, 1); });
  blend(g, A, W('a1', 'pituitary') - .1, k => { Callout(k, 292, 322, 400, 205, 'Pituitary gland', { size: 40, weight: 700 }); T(k, 402, 252, 'just below the brain', { size: 22, font: F.mono, fill: C.ink2 }); }, 'tick');
  A.draw(Arrow(g, 'M260,366 L260,548', { color: C.blue, sw: 7, len: 24, w: 12 }), tT, .5); sfx(tT, 'whoosh', .5);
  blend(g, A, tT, k => T(k, 300, 440, 'TSH', { size: 56, weight: 700, fill: C.blue }));
  blend(g, A, tSt, k => T(k, 302, 474, 'control hormone', { size: 22, font: F.mono, fill: C.ink2 }), 'tick');
  const tk = [0, 1].map(() => { const q = G(g); Token(q, 0, 0, 'TSH', { size: 22, fill: C.blueL }); return q; });
  const tBr = W('a3', 'slows') - .2;
  A.add(t => tk.forEach((q, i) => { const sp = t > tBr ? .16 : .55, base = t > tBr ? (tBr - tT) * .55 + (t - tBr) * sp : (t - tT) * sp, u = ((base + i * .5) % 1 + 1) % 1; q.setAttribute('transform', `translate(260,${(385 + 140 * u).toFixed(1)})`); q.setAttribute('opacity', t < tT + .4 ? 0 : (Math.sin(u * Math.PI) * (t > tBr + .3 && i ? 0 : 1)).toFixed(2)); }));
  const sd = zeig(g, A, tSd, 260, 640, k => Thyroid(k, 260, 640, 1.6));
  blend(g, A, tSd + .1, k => T(k, 260, 772, 'Thyroid', { size: 40, weight: 700, anchor: 'middle' }));
  // Blutgefäß mit T4
  const t4 = W('a2', 'T4') - .25, tV = W('a2', 'hormone') - .2, tJ = W('a2', 'four') - .2;
  blend(g, A, S('a2') - .1, k => { Vessel(k, 560, 640, 440, 120, { wall: 20 }); T(k, 990, 752, 'Blood', { size: 30, weight: 700, anchor: 'end', fill: C.red }); }, 'whoosh');
  A.draw(Arrow(g, 'M382,640 L545,640', { color: C.rust, sw: 7, len: 24, w: 12 }), t4 - .1, .4);
  const tSti = W('a3', 'rises') - .1, hs = [];
  for (let i = 0; i < 10; i++) { const q = G(g); Token(q, 0, 0, 'T4', { size: 24, fill: C.ochreL }); hs.push(q); }
  A.add(t => hs.forEach((q, i) => { const u = (((t - t4) * .16 + i * .1) % 1 + 1) % 1, on = i % 2 ? P(t, tSti + i * .05, .3) : P(t, t4 + i * .08, .3); q.setAttribute('transform', `translate(${(595 + 370 * u).toFixed(1)},${640 + [-32, 24, 4, -20, 34][i % 5]})`); q.setAttribute('opacity', (on * clamp(Math.min(u, 1 - u) * 12)).toFixed(2)); }));
  sfx(t4 + .05, 'pop', .7);
  zeig(g, A, tV, 740, 850, k => { k.m = JodHormon(k, 740, 850, .86, 4); }, 'pop');
  [[-108, -66], [-108, 66], [32, -66], [32, 66]].forEach(([dx, dy], i) => { const cx = 740 + dx * .86, cy = 850 + dy * .86, c = el('circle', { cx, cy, r: 24, fill: 'none', stroke: C.red, 'stroke-width': 5 }, g); A.pop(c, tJ + i * .13, .25, cx, cy); sfx(tJ + i * .13, 'tick', .5); });
  blend(g, A, tJ, k => { T(k, 540, 842, 'T4', { size: 60, weight: 700, anchor: 'end', fill: C.ochre }); T(k, 540, 878, '4 × iodine (I)', { size: 24, font: F.mono, anchor: 'end', fill: C.ink2 }); });
  // Rückkopplung
  zeig(g, A, tSti, 1000, 540, k => Trend(k, 985, 535, 1, C.red, 1.5), 'rise');
  A.draw(Inhib(g, 'M780,552 L780,335 L325,335', { color: C.red, sw: 7, bar: 24 }), W('a3', 'hormone') - .1, .6);
  zeig(g, A, tBr, 640, 335, k => Tag(k, 640, 335, 'slows it', { size: 36, fill: C.red }), 'stamp', .8);
  blend(g, A, tBr + .3, k => T(k, 640, 392, '→ less TSH', { size: 28, weight: 700, anchor: 'middle', fill: C.red }));
  shot(t0 - .05, 1, 0, 540, 400, 1.08, { d: .8 });
  shot(S('a2') - .2, 1, 0, 540, 545, 1.03, { d: .7 });
  shot(S('a3') - .2, 1, 0, 540, 500, 1.04, { d: .6 });
}});

// ---------------- B1: Aus T4 wird T3 ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'T4 TURNS INTO T3', build(g, A) {
  section(S('b1') - .3, 2, '02 · T4 TURNS INTO T3');
  const t0 = S('b1') - .25, t8 = W('b1', '80') - .1, tGw = W('b1', 'tissues') - .25;
  blend(g, A, t0, k => Box(k, 60, 100, 960, 270, { title: 'WHERE DOES ACTIVE T3 COME FROM?', th: 40, tsize: 22 }), 'whoosh');
  const num = txt(g, 90, 262, '', { size: 104, weight: 700, fill: C.blue }); A.fade(num, t8, .2); counter(A, num, t8, .9, 0, 80, v => fmtDE(v, 0) + '%'); sfx(t8 + .05, 'rise', .6);
  blend(g, A, t8 + .1, k => T(k, 92, 305, 'about', { size: 24, font: F.mono, fill: C.ink2 }));
  for (let i = 0; i < 10; i++) { const x = 385 + i * 66; zeig(g, A, t8 + i * .08, x, 205, k => Token(k, x, 205, 'T3', { size: 30, w: 58, fill: i < 8 ? C.blueL : C.rosa }), i % 3 ? null : 'tick', .4); }
  blend(g, A, tGw, k => { el('path', { d: 'M356,242 L356,256 L876,256 L876,242', fill: 'none', stroke: C.blue, 'stroke-width': 3.5 }, k); T(k, 616, 300, 'made in tissues from T4', { size: 34, weight: 700, anchor: 'middle', fill: C.blue }); T(k, 616, 334, 'e.g. liver, muscle', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 }); }, 'pop');
  blend(g, A, tGw + .5, k => { el('path', { d: 'M886,242 L886,256 L1006,256 L1006,242', fill: 'none', stroke: C.rust, 'stroke-width': 3.5 }, k); T(k, 946, 300, 'direct', { size: 30, weight: 700, anchor: 'middle', fill: C.rust }); Thyroid(k, 946, 335, .42); });
  // Umbau
  const tU = W('b1', 'out') - .1, tEn = W('b2', 'enzymes') - .2, tSn = W('b2', 'cut') - .05, tAb = W('b2', 'off', 0) - .1;
  let mol; zeig(g, A, tU, 270, 510, k => { mol = JodHormon(k, 270, 510, 1.05, 4); T(k, 270, 645, 'T4', { size: 48, weight: 700, anchor: 'middle', fill: C.ochre }); });
  const en = G(g), ez = Enzyme(en, 0, 0, 44, '', C.green); A.fade(en, tEn, .25); sfx(tEn, 'pop', .6);
  const jx = 270 - 108 * 1.05, jy = 510 - 66 * 1.05;
  const frei = G(g); el('circle', { r: 19, fill: C.ochre, stroke: C.ink, 'stroke-width': 3 }, frei); T(frei, 0, 9, 'I', { size: 25, weight: 700, anchor: 'middle' });
  const tCut = tSn + .55;
  A.add(t => {
    const k = eIO(P(t, tEn, tSn + .3 - tEn)), z = eIO(P(t, tCut + .1, .8));
    const ex = lerp(lerp(540, jx + 68, k), 540, z), ey = lerp(lerp(440, jy - 8, k), 480, z);
    en.setAttribute('transform', `translate(${ex.toFixed(1)},${ey.toFixed(1)}) scale(-1,1)`); ez.setMouth(t < tCut ? 14 + 26 * Math.abs(Math.sin((t - tEn) * 7)) : 30);
    frei.setAttribute('opacity', t < tCut ? 0 : 1); frei.setAttribute('transform', `translate(${lerp(jx, 460, z).toFixed(1)},${(lerp(jy, 450, z) - 60 * Math.sin(z * Math.PI)).toFixed(1)})`);
    mol.jod[0].setAttribute('opacity', t < tCut ? 1 : 0);
  });
  sfx(tCut, 'whip', .8); shake(tCut, 4, .25);
  blend(g, A, tCut + .7, k => { T(k, 520, 420, 'iodine off', { size: 30, weight: 700, anchor: 'middle', fill: C.ochre }); T(k, 540, 612, 'Deiodinase', { size: 28, weight: 700, anchor: 'middle', fill: C.green }); T(k, 540, 640, 'enzyme', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 }); });
  A.draw(Arrow(g, 'M450,560 L625,560', { sw: 5, len: 20, w: 10 }), tCut + .4, .35);
  zeig(g, A, tCut + .6, 815, 510, k => { JodHormon(k, 815, 510, 1.05, 3); T(k, 790, 645, 'T3', { size: 48, weight: 700, anchor: 'end', fill: C.blue }); T(k, 806, 643, 'active · 3 × iodine', { size: 22, font: F.mono, fill: C.ink2 }); }, 'chime', .6);
  // Zelle
  const t3 = S('b3') - .2, tGe = W('b3', 'genes') - .25, tMi = W('b3', 'mitochondria') - .35, tWa = W('b3', 'heat') - .3;
  blend(g, A, t3, k => { Box(k, 60, 670, 960, 270, { title: 'INSIDE THE CELL', th: 38, tsize: 22 }); el('circle', { cx: 210, cy: 825, r: 95, fill: '#EDE3EE', stroke: C.ink, 'stroke-width': 3.5 }, k); DNA(k, 175, 825, 140); T(k, 316, 925, 'Nucleus', { size: 24, weight: 700 }); }, 'whoosh');
  const tr = G(g); Token(tr, 0, 0, 'T3', { size: 30, fill: C.blueL });
  A.add(t => { const k = eIO(P(t, t3 + .1, .7)); tr.setAttribute('opacity', P(t, t3, .2)); tr.setAttribute('transform', `translate(${lerp(430, 246, k).toFixed(1)},825)`); });
  zeig(g, A, tGe, 365, 790, k => Tag(k, 365, 780, 'genes on', { size: 30, fill: C.green }), 'chime');
  A.draw(Arrow(g, 'M316,840 L425,840', { color: C.green, sw: 6, len: 20, w: 10 }), tGe + .1, .3);
  [[520, 770], [665, 770], [592, 845]].forEach(([x, y], i) => zeig(g, A, tMi + i * .14, x, y, k => Mito(k, x, y, 64, 33), 'pop', .5));
  blend(g, A, tMi, k => T(k, 592, 918, 'more mitochondria', { size: 32, weight: 700, anchor: 'middle' }));
  const fl = G(g); zeig(fl, A, tWa, 885, 795, k => Flame(k, 885, 795, 1.15), 'rise');
  A.add(t => { const z = 1 + .04 * Math.sin(t * 9); fl.setAttribute('transform', `translate(885,860) scale(1,${z.toFixed(3)}) translate(-885,-860)`); });
  blend(g, A, tWa, k => T(k, 885, 918, 'more heat', { size: 32, weight: 700, anchor: 'middle', fill: C.orange }));
  shot(t0 - .05, 0, 1, 540, 330, 1.06, { d: .8 });
  shot(S('b2') - .25, 0, 1, 540, 500, 1.05, { d: .6 });
  shot(S('b3') - .3, 0, 1, 540, 690, 1.05, { d: .6 });
}});

// ---------------- B2: Was wirklich zählt ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'WHAT REALLY COUNTS', build(g, A) {
  section(S('c1') - .3, 3, '03 · WHAT REALLY COUNTS');
  const t0 = S('c1') - .25, tGw = W('c1', 'same') - .2, tM = W('c1', 'lean') - .3, tF = W('c1', 'everything') - .1;
  blend(g, A, t0, k => { Box(k, 60, 100, 960, 300, { title: 'HEALTHY PEOPLE · SAME WEIGHT, DIFFERENT BODY', th: 40, tsize: 22 }); T(k, 1004, 386, 'schematic', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 }); }, 'whoosh');
  const paar = (x, bx, lean, t) => {
    zeig(g, A, t, x, 268, k => Body(k, x, 268, .98, lean > .8 ? .45 : 0));
    const H = 210, y1 = 375, k = G(g); A.fade(k, tGw, .3);
    const fett = el('rect', { x: bx, y: y1 - H, width: 86, height: H * (1 - lean), fill: C.fat, stroke: C.ink, 'stroke-width': 3 }, k), ma = el('rect', { x: bx, y: y1 - H * lean, width: 86, height: H * lean, fill: C.beige, stroke: C.ink, 'stroke-width': 3 }, k);
    A.add(q => { ma.setAttribute('fill', q > tM ? C.rust : C.beige); fett.setAttribute('fill', q > tF ? C.ochreL : C.fat); });
  };
  paar(150, 230, .84, t0 + .15); paar(470, 550, .64, t0 + .3);
  zeig(g, A, tGw + .1, 368, 270, k => { T(k, 362, 268, '=', { size: 64, weight: 700, anchor: 'middle' }); T(k, 362, 298, 'same', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 }); T(k, 362, 322, 'weight', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 }); }, 'tick');
  blend(g, A, tM, k => { el('rect', { x: 690, y: 266, width: 30, height: 30, fill: C.rust, stroke: C.ink, 'stroke-width': 2.5 }, k); T(k, 736, 294, 'Lean mass', { size: 42, weight: 700, fill: C.rust }); T(k, 738, 326, 'muscle, organs,', { size: 22, font: F.mono, fill: C.ink2 }); T(k, 738, 352, 'bone, water', { size: 22, font: F.mono, fill: C.ink2 }); }, 'pop', .8);
  blend(g, A, tF + .3, k => { el('rect', { x: 690, y: 186, width: 30, height: 30, fill: C.ochreL, stroke: C.ink, 'stroke-width': 2.5 }, k); T(k, 736, 213, 'Fat', { size: 36, weight: 700, fill: C.ochre }); }, 'tick');
  // Studie
  const t2 = S('c2') - .25, t63 = W('c2', '63') - .15, tUn = W('c2', 'differences') - .2, tGr = W('c2', 'basal') - .2;
  blend(g, A, t2, k => { Box(k, 60, 420, 960, 290, { title: 'WHAT EXPLAINS DIFFERENCES IN BASAL METABOLISM?', th: 40, tsize: 22 }); el('line', { x1: 296, y1: 472, x2: 296, y2: 690, stroke: C.ink, 'stroke-width': 3 }, k); }, 'whoosh');
  blend(g, A, W('c2', 'cross-sectional') - .1, k => StudyTag(k, 1004, 680, 'Johnstone 2005 · cross-sectional', { size: 20, anchor: 'end' }), 'tick');
  [['Lean mass', 63, C.rust, t63], ['Fat mass', 6, C.ochre, tUn], ['Age', 2, C.ink3, tUn + .25], ['unexplained', 26, C.ink4, tGr]].forEach(([lab, v, col, t], i) => {
    const y = 500 + i * 54, b = el('rect', { x: 298, y: y - 20, width: 0, height: 40, fill: col, stroke: C.ink, 'stroke-width': 2.5, 'stroke-dasharray': i === 3 ? '7 5' : null }, g);
    A.add(q => { const k = eOut(P(q, t, .7)); b.setAttribute('width', (v * 9 * k).toFixed(1)); b.setAttribute('opacity', k > 0 ? 1 : 0); });
    blend(g, A, i ? t : t2 + .3, k => T(k, 284, y + 11, lab, { size: 32, weight: 700, anchor: 'end', fill: i === 3 ? C.ink2 : C.ink }));
    const n = txt(g, 298 + v * 9 + 14, y + 13, '', { size: i ? 32 : 46, weight: 700, fill: i ? C.ink2 : C.rust }); A.fade(n, t + .1, .2); counter(A, n, t, .7, 0, v, q => fmtDE(q, 0) + '%'); sfx(t + .05, i ? 'tick' : 'rise', i ? .5 : .8);
  });
  // Unterfunktion
  const t3 = S('c3') - .25, tK = W('c3', 'few') - .2, tW = W('c3', 'water') - .35;
  blend(g, A, t3, k => Box(k, 60, 730, 960, 210, { title: 'WITH AN UNDERACTIVE THYROID', th: 40, tsize: 22 }), 'whoosh');
  zeig(g, A, t3 + .15, 170, 855, k => { Thyroid(k, 160, 855, 1); Trend(k, 262, 850, -1, C.blue, 1.4); });
  zeig(g, A, tK, 480, 850, k => { T(k, 330, 850, '+ a few kilos', { size: 50, weight: 700 }); T(k, 332, 888, 'usually about 2 to 5 kg', { size: 24, font: F.mono, fill: C.ink2 }); }, 'pop');
  zeig(g, A, tW, 820, 855, k => { WaterGlass(k, 730, 855, 1.3, .7); T(k, 790, 850, 'lots of water', { size: 38, weight: 700, fill: C.blue }); T(k, 792, 886, 'and salt', { size: 24, font: F.mono, fill: C.ink2 }); }, 'chime');
  shot(t0 - .05, 1, 1, 540, 340, 1.05, { d: .8 });
  shot(S('c2') - .25, 1, 1, 540, 521, 1.04, { d: .6 });
  shot(S('c3') - .25, 1, 1, 540, 690, 1.05, { d: .6 });
}});

// ---------------- C1: Warum nicht T3 allein? ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'WHY NOT T3 ALONE?', build(g, A) {
  section(S('d1') - .3, 4, '04 · WHY NOT T3 ALONE?');
  const t0 = S('d1') - .25, tP = W('d1', 'T4') - .2, tL = W('d1', 'guideline') - .2, tMi = W('d1', 'treatment') - .2;
  blend(g, A, t0, k => { Box(k, 60, 100, 960, 210, { title: 'TREATING AN UNDERACTIVE THYROID', th: 40, tsize: 22 }); Thyroid(k, 150, 225, .9); Trend(k, 235, 220, -1, C.blue, 1.1); }, 'whoosh');
  zeig(g, A, tP, 350, 215, k => { Pill(k, 340, 215, 1.1, { c1: C.ochre }); T(k, 402, 238, 'T4', { size: 60, weight: 700, fill: C.ochre }); });
  zeig(g, A, tL, 530, 220, k => DocIcon(k, 540, 222, .85), 'tick');
  zeig(g, A, tMi, 780, 215, k => { T(k, 604, 220, 'First choice', { size: 48, weight: 700, fill: C.green }); T(k, 606, 256, 'ATA guideline 2014', { size: 22, font: F.mono, fill: C.ink2 }); Mark(k, 960, 208, true, .95); }, 'chime', .8);
  // Zwei Tanks
  const spalte = (x, ti, col, t) => blend(g, A, t, k => Box(k, x, 330, 470, 610, { title: ti, th: 44, tsize: 26, tfill: col }), 'whoosh');
  const kurve = (x, t, d, col, y0) => { blend(g, A, t, k => { el('path', { d: `M${x + 40},690 L${x + 40},880 L${x + 440},880`, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, k); T(k, x + 40, 678, 'Level in blood', { size: 22, font: F.mono, fill: C.ink2 }); T(k, x + 440, 910, 'Time → · schematic', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 }); }); const p = el('path', { d, fill: 'none', stroke: col, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); A.draw(p, t + .25, 1.2); };
  const t2 = S('d2') - .25, tV = W('d2', 'reserve') - .2, tA = W('d2', 'eight') - .25, tH = W('d2', 'half') - .3;
  spalte(60, 'T4 · THE RESERVE', C.ochre, t2);
  let k1; zeig(g, A, tV, 185, 510, k => { k1 = HormonTank(k, 185, 510, 190, 230, C.ochreL); T(k, 170, 480, 'T4', { size: 48, weight: 700, anchor: 'middle' }); });
  A.add(t => k1.set(lerp(.95, .5, eIO(P(t, tA, tH + .4 - tA)))));
  zeig(g, A, tA, 410, 460, k => Calendar(k, 410, 458, 1.15, '8', 'days'), 'tick', .8);
  blend(g, A, tH, k => { T(k, 410, 580, 'until half', { size: 30, weight: 700, anchor: 'middle' }); T(k, 410, 614, 'is gone', { size: 30, weight: 700, anchor: 'middle' }); }, 'tick');
  let dr = 'M104,775'; for (let i = 1; i <= 40; i++) dr += ` L${104 + i * 9.6},${(775 + 7 * Math.sin(i * .75)).toFixed(1)}`;
  kurve(60, tH + .1, dr, C.ochre);
  blend(g, A, tH + .6, k => T(k, 300, 840, 'steady', { size: 32, weight: 700, anchor: 'middle', fill: C.ochre }));
  const t3 = S('d3') - .25, tS = W('d3', 'faster') - .3, tSw = W('d3', 'swing') - .4, tSp = W('d3', 'peaks') - .2, tTa = W('d3', 'valleys') - .2;
  spalte(550, 'T3 ALONE?', C.blue, t3);
  let k2; zeig(g, A, W('d3', 'alone') - .25, 660, 540, k => { k2 = HormonTank(k, 660, 555, 110, 140, C.blueL); T(k, 646, 566, 'T3', { size: 40, weight: 700, anchor: 'middle' }); });
  A.add(t => k2.set(lerp(.95, .08, eIO(P(t, tS, .8))))); sfx(tS + .1, 'whip', .6);
  zeig(g, A, tS, 870, 500, k => { T(k, 870, 470, '6–22', { size: 74, weight: 700, anchor: 'middle', fill: C.blue }); T(k, 870, 510, 'hours', { size: 34, weight: 700, anchor: 'middle' }); T(k, 870, 580, 'until half', { size: 30, weight: 700, anchor: 'middle' }); T(k, 870, 614, 'is gone', { size: 30, weight: 700, anchor: 'middle' }); }, 'tick', .7);
  const zz = [[594, 850]]; for (let i = 0; i < 4; i++) { zz.push([624 + i * 92, 728], [686 + i * 92, 850]); }
  kurve(550, tSw, 'M' + zz.map(q => q.join(',')).join(' L'), C.blue);
  [0, 1, 2, 3].forEach(i => { const a = el('circle', { cx: 624 + i * 92, cy: 728, r: 15, fill: 'none', stroke: C.red, 'stroke-width': 4.5 }, g), b = el('circle', { cx: 686 + i * 92, cy: 850, r: 15, fill: 'none', stroke: C.red, 'stroke-width': 4.5 }, g); A.pop(a, tSp + i * .07, .22, 624 + i * 92, 728); A.pop(b, tTa + i * .07, .22, 686 + i * 92, 850); });
  sfx(tSp, 'tick', .7); sfx(tTa, 'tick', .7);
  shot(t0 - .05, 0, 2, 540, 400, 1.06, { d: .8 });
  shot(S('d2') - .25, 0, 2, 540, 560, 1.03, { d: .6 });
  shot(tSw - .5, 0, 2, 540, 660, 1.06, { d: .6 });
}});

// ---------------- C2: Studienlage ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'T3: WHAT DO STUDIES SAY?', build(g, A) {
  const t0 = S('d4') - .25, tF = W('d4', 'women') - .25, tM = W('d4', 'tired') - .35, tWu = W('d4', 'knew') - .2;
  blend(g, A, t0, k => { Box(k, 60, 100, 960, 310, { title: 'T3 ALONE · SHORT STUDY, 59 WOMEN', th: 40, tsize: 24, tfill: C.blue }); }, 'whoosh');
  const leute = G(g); for (let i = 0; i < 59; i++) Person(leute, 100 + (i % 15) * 32, 180 + Math.floor(i / 15) * 36, .33, C.rust);
  A.fade(leute, tF, .3); sfx(tF + .05, 'pop', .6);
  blend(g, A, tF + .2, k => StudyTag(k, 1004, 170, 'Bjerkreim 2022 · 12 weeks each', { size: 20, anchor: 'end' }));
  zeig(g, A, tM, 790, 240, k => { T(k, 620, 258, 'Fatigue', { size: 48, weight: 700, fill: C.green }); Trend(k, 860, 242, -1, C.green, 1.5); }, 'chime');
  zeig(g, A, tWu, 540, 355, k => { Eye(k, 160, 360, .8); Pill(k, 270, 360, .6); T(k, 330, 358, 'knew what they were taking', { size: 38, weight: 700, fill: C.red }); T(k, 332, 390, 'not blinded: weakens the evidence', { size: 22, font: F.mono, fill: C.ink2 }); }, 'tick', .8);
  const tLz = W('d4', 'Long-term') - .25, tH = W('d4', 'heart') - .25, tK = W('d4', 'bones') - .25, tFe = W('d4', 'missing') - .15;
  blend(g, A, tLz, k => Box(k, 60, 430, 960, 230, { title: 'LONG-TERM DATA ON T3 ALONE', th: 40, tsize: 24, tfill: C.blue }), 'whoosh');
  [[190, tH, 'Heart', k => iconHeart(k, 175, 555, .72)], [450, tK, 'Bones', k => iconBone(k, 435, 555, .72)]].forEach(([x, t, lab, f]) => zeig(g, A, t, x, 555, k => { f(k); T(k, x - 15, 642, lab, { size: 32, weight: 700, anchor: 'middle' }); T(k, x + 80, 536, '?', { size: 76, weight: 700, anchor: 'middle', fill: C.rust }); }));
  popStamp(A, Stamp(g, 800, 560, 'MISSING', C.red, { size: 64, w: 300, rot: -6 }), tFe, 800, 560, .9); shake(tFe + .05, 5, .3);
  const t5 = S('d5') - .25, tZ = W('d5', 'Adding') - .2, t18 = W('d5', '18') - .2, tN = W('d5', 'better') - .2;
  blend(g, A, t5, k => Box(k, 60, 680, 960, 260, { title: 'T3 ON TOP OF T4 · META-ANALYSIS', th: 40, tsize: 24 }), 'whoosh');
  zeig(g, A, tZ, 190, 860, k => Token(k, 190, 858, 'T4 + T3', { size: 42, fill: C.blueL }), 'pop');
  zeig(g, A, W('d5', 'T4') - .15, 485, 860, k => Token(k, 475, 858, 'T4 alone', { size: 42, fill: C.ochreL }), 'pop');
  for (let i = 0; i < 18; i++) zeig(g, A, t18 + i * .035, 98 + i * 52, 768, k => DocIcon(k, 98 + i * 52, 768, .36), i % 6 ? null : 'tick', .5);
  zeig(g, A, tN, 326, 858, k => T(k, 326, 880, '=', { size: 66, weight: 700, anchor: 'middle' }), 'stamp');
  blend(g, A, tN, k => { T(k, 1000, 852, 'not better', { size: 48, weight: 700, anchor: 'end', fill: C.red }); });
  blend(g, A, W('d5', 'fatigue') - .1, k => { T(k, 1000, 886, 'against fatigue', { size: 32, weight: 700, anchor: 'end' }); T(k, 80, 926, 'Millan-Alanis 2021 · 18 studies · low to moderate evidence', { size: 22, font: F.mono, fill: C.ink2 }); }, 'tick');
  shot(t0 - .05, 1, 2, 540, 350, 1.06, { d: .8 });
  shot(tLz - .2, 1, 2, 540, 480, 1.05, { d: .6 });
  shot(S('d5') - .25, 1, 2, 540, 690, 1.05, { d: .6 });
}});

// ---------------- D1: Zu viel Hormon ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'TOO MUCH HORMONE', build(g, A) {
  section(S('e1') - .3, 5, '05 · TOO MUCH HORMONE');
  const t0 = S('e1') - .25, tS = W('e1', 'loss') - .2, tB = W('e1', 'T4') - .2, tK = W('e1', 'hardly') - .2;
  blend(g, A, t0, k => Box(k, 60, 100, 960, 260, { title: 'THYROID HORMONE FOR WEIGHT LOSS?', th: 40, tsize: 24 }), 'whoosh');
  zeig(g, A, tS, 170, 240, k => { Pill(k, 170, 225, 1.4, { c1: C.ochre }); T(k, 170, 330, 'T4', { size: 40, weight: 700, anchor: 'middle', fill: C.ochre }); });
  A.draw(Arrow(g, 'M270,225 L375,225', { sw: 6, len: 22, w: 11 }), tB + .1, .35);
  const fz = G(g); [[450, 220], [545, 220], [640, 220]].forEach(([x, y], i) => zeig(fz, A, tB + .2 + i * .12, x, y, k => BodyCell(k, x, y, 'fett', .95), i ? null : 'pop'));
  A.add(t => { const z = 1 - .035 * sstep(P(t, tK, .8)); fz.setAttribute('transform', `translate(545,220) scale(${z.toFixed(4)}) translate(-545,-220)`); });
  blend(g, A, tB + .3, k => T(k, 545, 314, 'Fat mass', { size: 34, weight: 700, anchor: 'middle' }));
  zeig(g, A, tK, 850, 220, k => { T(k, 850, 222, 'hardly', { size: 64, weight: 700, anchor: 'middle', fill: C.red }); T(k, 850, 264, 'less fat', { size: 36, weight: 700, anchor: 'middle' }); }, 'stamp', .8);
  blend(g, A, W('e1', 'studies') - .1, k => T(k, 1004, 344, 'e.g. Medici 2023 · 18 women', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 }));
  // Fallberichte
  const t2 = S('e2') - .25, tR = W('e2', 'racing') - .25, tV = W('e2', 'failure') - .25, tT = W('e2', 'few') - .2;
  blend(g, A, t2, k => { Box(k, 60, 380, 960, 250, { title: 'MISUSE · CASE REPORTS', th: 40, tsize: 24, tfill: C.red }); T(k, 1004, 408, 'frequency unknown', { size: 20, font: F.mono, anchor: 'end', fill: C.paper }); }, 'whoosh');
  const hr = G(g); zeig(hr, A, tR, 200, 520, k => iconHeart(k, 200, 515, .72), 'pop');
  A.add(t => { const z = t > tR ? 1 + .07 * Math.max(0, Math.sin((t - tR) * 19)) : 1; hr.setAttribute('transform', `translate(200,515) scale(${z.toFixed(4)}) translate(-200,-515)`); });
  blend(g, A, tR, k => T(k, 200, 612, 'Racing heart', { size: 36, weight: 700, anchor: 'middle', fill: C.red }));
  zeig(g, A, tV, 530, 520, k => { iconHeart(k, 530, 515, .72, '#A79C92'); el('path', { d: 'M524,482 L540,506 L522,522 L538,550', fill: 'none', stroke: C.red, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, k); T(k, 530, 612, 'Heart failure', { size: 36, weight: 700, anchor: 'middle', fill: C.red }); }, 'whip');
  A.draw(el('path', { d: ekgPfad(730, 515, [780], 22, 50, 990), fill: 'none', stroke: C.red, 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g), tT, .8);
  blend(g, A, tT, k => T(k, 860, 577, 'a few', { size: 26, font: F.mono, anchor: 'middle', fill: C.ink2 }), 'tick');
  blend(g, A, W('e2', 'deaths') - .15, k => T(k, 860, 612, 'Deaths', { size: 36, weight: 700, anchor: 'middle', fill: C.red }), 'stamp', .7);
  // Beobachtung Ältere
  const t3 = S('e3') - .25, tVo = W('e3', 'atrial') - .3, tBr = W('e3', 'fractures') - .25, tZ = W('e3', 'link') - .25, tKe = W('e3', 'not') - .15;
  blend(g, A, t3, k => Box(k, 60, 650, 960, 290, { title: 'TOO MUCH HORMONE FOR YEARS', th: 40, tsize: 24, tfill: C.rustD }), 'whoosh');
  zeig(g, A, W('e3', 'older') - .25, 890, 670, k => Tag(k, 900, 670, 'in older people', { size: 26, fill: C.paper, color: C.ink }), 'tick');
  zeig(g, A, tVo, 170, 760, k => iconHeart(k, 145, 765, .62));
  A.draw(el('path', { d: ekgPfad(215, 760, [250, 282, 345, 378, 450, 485], 11, 34, 515), fill: 'none', stroke: C.red, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g), tVo + .1, .9);
  blend(g, A, tVo, k => T(k, 300, 848, 'more atrial fibrillation', { size: 34, weight: 700, anchor: 'middle' }));
  zeig(g, A, tBr, 770, 765, k => { iconBone(k, 770, 762, .95); el('path', { d: 'M758,728 L774,750 L760,766 L780,796', fill: 'none', stroke: C.red, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, k); T(k, 770, 848, 'more fractures', { size: 34, weight: 700, anchor: 'middle' }); }, 'whip');
  zeig(g, A, tZ, 270, 900, k => Tag(k, 250, 900, 'Link', { size: 34, w: 270, fill: C.ink2 }), 'pop');
  zeig(g, A, tKe, 560, 900, k => { T(k, 420, 914, '≠', { size: 44, weight: 700, anchor: 'middle', fill: C.red }); Tag(k, 530, 900, 'Proof', { size: 34, fill: WHITE, stroke: C.red, color: C.red }); }, 'stamp', .8);
  blend(g, A, tZ, k => { T(k, 1004, 896, 'observational studies', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 }); T(k, 1004, 922, 'Sawin 1994, Turner 2011', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 }); });
  shot(t0 - .05, 0, 3, 540, 350, 1.06, { d: .8 });
  shot(S('e2') - .25, 0, 3, 540, 480, 1.05, { d: .6 });
  shot(S('e3') - .25, 0, 3, 540, 690, 1.05, { d: .6 });
}});

// ---------------- D2: Merke ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'REMEMBER', build(g, A) {
  section(S('f1') - .3, 6, '06 · REMEMBER');
  const t0 = S('f1') - .2;
  blend(g, A, t0, k => Card(k, 70, 100, 940, 760, 'REMEMBER · THYROID', { th: 66, tsize: 36 })); sfx(W('f1', 'Remember') - .05, 'stamp', .8);
  zeig(g, A, W('f1', 'thyroid') - .25, 270, 300, k => Thyroid(k, 270, 300, 1.7));
  const tG = W('f1', 'rhythm') - .3, rad = [];
  zeig(g, A, tG - .3, 720, 300, k => { rad.push([Zahnrad(k, 640, 300, 88, 12, C.rosa), 1, 0], [Zahnrad(k, 785, 262, 60, 8, C.ochreL), -1.5, 10], [Zahnrad(k, 895, 300, 60, 8, C.beige), 1.5, 14]); }, 'tick');
  A.add(t => rad.forEach(([z, f, o]) => z.dreh(o + t * 40 * f)));
  A.draw(Arrow(g, 'M410,300 L525,300', { color: C.rust, sw: 7, len: 24, w: 12 }), tG - .2, .3);
  zeig(g, A, tG, 540, 480, k => { Mark(k, 150, 482, true, 1.15); T(k, 214, 500, 'Sets the base rhythm', { size: 62, weight: 700, fill: C.green }); T(k, 216, 546, 'T4 is the reserve, T3 works inside the cell', { size: 26, font: F.mono, fill: C.ink2 }); }, 'chime', .8);
  blend(g, A, t0 + .3, k => el('line', { x1: 100, y1: 600, x2: 980, y2: 600, stroke: C.ink4, 'stroke-width': 2, 'stroke-dasharray': '8 6' }, k));
  zeig(g, A, W('f1', 'rarely') - .2, 540, 680, k => { Mark(k, 150, 672, false, 1.15); T(k, 214, 690, 'Rarely the only cause', { size: 62, weight: 700, fill: C.red }); T(k, 216, 736, 'when someone gains weight', { size: 26, font: F.mono, fill: C.ink2 }); }, 'tick', .8);
  zeig(g, A, W('f1', 'gains') - .35, 540, 800, k => T(k, 216, 806, 'For basal metabolism, !{lean mass} counts most', { size: 34, weight: 700 }), 'chime', .5);
  shot(S('f1') - .25, 1, 3, 540, 490, 1.06, { d: .8 });
}});

// ---------------- E1: Quellen ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'SOURCES', build(g, A) {
  const t0 = S('f2') - .4;
  blend(g, A, t0, k => Thyroid(k, 540, 225, 1.5));
  const blase = (x, y, w, s, sp, t) => zeig(g, A, t, x, y, k => { el('path', { d: `M${x - w / 2},${y - 40} h${w} v80 h${-w / 2 + (sp > 0 ? 40 : 0)} l${sp * 34},34 l${sp > 0 ? -70 : -10},-34 H${x - w / 2}Z`, fill: WHITE, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, k); T(k, x, y + 12, s, { size: 34, weight: 700, anchor: 'middle' }); }, 'pop', .6);
  blase(235, 160, 330, '“Slow thyroid!”', 1, W('f2', 'thyroid') - .3);
  blase(845, 160, 330, '“Makes you slim!”', -1, W('f2', 'thyroid') + .15);
  zeig(g, A, W('f2', 'heard') - .3, 540, 300, k => Tag(k, 540, 312, 'MYTH?', { size: 34, fill: C.red }), 'stamp', .6);
  blend(g, A, t0, k => { Box(k, 60, 662, 960, 262, { title: 'SOURCES (SELECTION)', th: 36, tsize: 20 });
    ['Jonklaas 2014 · Thyroid (ATA guideline)', 'Johnstone 2005 · Am J Clin Nutr (cross-sectional)', 'Bjerkreim 2022 · Front Endocrinol (59 women)', 'Millan-Alanis 2021 · Thyroid (meta-analysis)', 'Skrzypiec-Spring 2025 · Pharmaceuticals (case reports)'].forEach((s, i) => T(k, 82, 734 + i * 40, s, { size: 24, font: F.mono, fill: C.ink2 })); });
  shot(S('f2') - .45, 0, 4, 540, 521, 1.0, { d: .6 });
  sfx(S('f2') - .45, 'whoosh', .8);
}});
