// Folge 14 (English): Lipoprotein(a). Schnitte liegen auf dem Takt (148 bpm).
window.HOOK = { l1: 'PERFECT !{LDL}? NOT ENOUGH', l2: 'The value your test doesn’t show' };
window.CTA = { head: 'NEXT VIDEO · YOU DECIDE', l1: 'Which blood value', l2: 'should we explain? !{↓ Comments}' };
window.KW = { phys: /^(liver|artery|wall|valve|valves|heart|genetic|inherited|cholesterol)$/, drug: /^(LDL|lipoprotein|Lp\(a\)|pelacarsen|drug|drugs)$/, warn: /^(missing|inflammation|calcium|risk|attacks|strokes|not|open|narrowed)$/, evid: /^(studies|guidelines|percent|milligrams|deciliter|estimates|test)$/ };
// Lp(a): LDL-Kugel mit langer Kette, k = Anteil der gezeichneten Kette
function LpaT(p, x, y, r, { kette = true } = {}) {
  const g = G(p, { transform: `translate(${x},${y})` }), q = G(g); Lipo(q, 0, 0, r, 'LDL', { label: '' });
  const s = r / 80, d = `M${62 * s},${-52 * s} C${120 * s},${-110 * s} ${150 * s},${-30 * s} ${190 * s},${-70 * s} S${250 * s},${10 * s} ${290 * s},${-40 * s}`, kt = G(g); el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': 26 * s, 'stroke-linecap': 'round' }, kt); el('path', { d, fill: 'none', stroke: C.red, 'stroke-width': 18 * s, 'stroke-linecap': 'round' }, kt);
  [[92, -72], [132, -58], [172, -60], [212, -56], [250, -22], [286, -36]].forEach(([a, b]) => el('circle', { cx: a * s, cy: b * s, r: 15 * s, fill: C.rosaL, stroke: C.ink, 'stroke-width': 3 * s }, kt));
  kt.setAttribute('opacity', kette ? 1 : 0); g.kt = kt; return g;
}
// Aortenklappe von oben: drei Taschen; eng = verkalkt
function Klappe(p, x, y, r, eng = false) {
  const g = G(p, { transform: `translate(${x},${y})` }); el('circle', { cx: 0, cy: 0, r, fill: C.rosa, stroke: C.ink, 'stroke-width': 5 }, g); const o = eng ? .16 : .58;
  const pt = [0, 1, 2].map(i => pol(0, 0, -90 + i * 120, r * o)), mt = [0, 1, 2].map(i => pol(0, 0, -30 + i * 120, r * o * .55)); el('path', { d: `M${pt[0]} Q${mt[0]} ${pt[1]} Q${mt[1]} ${pt[2]} Q${mt[2]} ${pt[0]} Z`, fill: eng ? C.ink : '#7E2A22', stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  [0, 1, 2].forEach(i => { const [a, b] = pol(0, 0, -90 + i * 120, r * o), [c, d] = pol(0, 0, -90 + i * 120, r); el('path', { d: `M${a},${b} L${c},${d}`, stroke: C.ink, 'stroke-width': 4 }, g); });
  if (eng) { const z = RNG(3); for (let i = 0; i < 14; i++) { const [a, b] = pol(0, 0, i * 26 + 10 * z(), r * (.35 + .5 * z())); el('rect', { x: a - 7, y: b - 7, width: 14, height: 14, transform: `rotate(${i * 31},${a},${b})`, fill: WL, stroke: C.ink, 'stroke-width': 2.5 }, g); } } return g;
}
const Kalk = (p, x, y, s = 1) => { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }); [[-22, 4, 20], [4, -14, -15], [18, 12, 40]].forEach(([a, b, w]) => el('rect', { x: a - 13, y: b - 13, width: 26, height: 26, transform: `rotate(${w},${a},${b})`, fill: WL, stroke: C.ink, 'stroke-width': 3 }, g)); return g; };
// ---------------- A1 HOOK ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'CHOLESTEROL TEST', build(g, A) {
  section(0, 0, 'LIPOPROTEIN(A)'); sfx(0, 'boom', 1); shake(.03, 7, .45);
  const ls = LabSheet(g, 110, 330, 860, [{ name: 'LDL', unit: 'mg/dL' }, { name: 'HDL', unit: 'mg/dL' }, { name: 'Triglycerides', unit: 'mg/dL' }], { title: 'STANDARD CHOLESTEROL TEST', rh: 92, fs: 48, ux: 420, vx: 120 });
  ls.rows.forEach((r, i) => { r.val.textContent = 'good'; r.val.setAttribute('fill', C.green); r.val.setAttribute('font-size', 54); const m = wr(g, p => Mark(p, 920, r.y - 16, true, .95)); auf(A, m, [Math.max(.3, vor('h1', 'perfect')), vor('h1', 'cholesterol'), vor('h1', 'fine')][i], 'chime', .6); });
  const tN = vor('h2', 'necessarily'), tI = vor('h2', 'inherited'), tM = vor('h2', 'missing');
  zeig2(A, g, Math.max(tN, S('h2')), p => { el('rect', { x: 110, y: 700, width: 860, height: 150, rx: 10, fill: 'none', stroke: C.red, 'stroke-width': 7, 'stroke-dasharray': '22 16' }, p); T(p, 160, 804, '?', { size: 100, weight: 700, fill: C.red }); }, 'whip', .8);
  zeig2(A, g, tI, p => DNA(p, 290, 776, 120, { w: 26 }), 'pop', .7); zeig2(A, g, tI + .15, p => T(p, 350, 766, 'inherited value', { size: 50, weight: 700, fill: C.red }), 'tick', .5);
  zeig2(A, g, tM, p => T(p, 350, 820, 'missing from this test', { size: 40, weight: 700, fill: C.ink2 }), 'stamp', .8);
  shot(0, 0, 0, 540, 575, 1.1, { d: .01 }); shot(S('h2') - .15, 0, 0, 540, 610, 1.1, { d: .5 });
}});
// ---------------- A2 TEILCHEN ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'THE PARTICLE', build(g, A) {
  section(S('a1') - .1, 1, '01 · THE PARTICLE'); const tL = vor('a1', 'lipoprotein'), tP = vor('a1', 'Lp(a)');
  const m = G(g), lp = LpaT(m, 330, 250, 105); A.fade(m, S('a1') - .25, .3); sfx(S('a1') - .1, 'whoosh', .6); A.add(t => m.setAttribute('transform', `translate(0,${(8 * Math.sin(t * 1.7)).toFixed(2)})`));
  zeig2(A, g, tL, p => lab(p, 540, 436, 'lipoprotein little a', { size: 52, fill: C.ink }), 'tick', .6);
  zeig2(A, g, tP, p => Tag(p, 850, 330, 'Lp(a)', { size: 60, w: 200, fill: C.red }), 'stamp', .9);
  const tB = vor('a2', 'liver'), tD = vor('a2', 'LDL'), tT = vor('a2', 'tail');
  zeig2(A, g, S('a2') - .2, p => Box(p, 60, 480, 960, 450, { title: 'HOW IT IS MADE', th: 44, tsize: 24 }), 'whoosh', .5);
  zeig2(A, g, tB - .1, p => { Liver(p, 230, 680, .85); lab(p, 230, 810, 'liver', { size: 42 }); }, 'pop', .7);
  zeig2(A, g, tD - .2, p => Arrow(p, 'M380,680 L470,680', { sw: 8, len: 24, w: 12 }), 'tick', .4);
  const n = G(g), l2 = LpaT(n, 580, 700, 92, { kette: false }); auf(A, n, tD, 'pop', .8); zeig2(A, g, tD + .1, p => lab(p, 600, 860, 'LDL particle', { size: 38, fill: C.blue }), 'tick', .4);
  A.add(t => { const k = eOut(P(t, tT - .35, .7)); l2.kt.setAttribute('opacity', k > .02 ? 1 : 0); l2.kt.setAttribute('transform', `translate(${(1 - k) * 50},${-(1 - k) * 60})`); }); sfx(tT, 'whip', .8);
  zeig2(A, g, tT, p => { lab(p, 872, 796, 'long protein', { size: 36, fill: C.red }); lab(p, 872, 836, 'tail', { size: 36, fill: C.red }); }, 'stamp', .7);
  shot(S('a1') - .25, 1, 0, 540, 320, 1.07, { d: .5 }); shot(S('a2') - .3, 1, 0, 540, 640, 1.07, { d: .6 });
}});
// ---------------- B1 GEFÄSSWAND ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'IN THE ARTERY WALL', build(g, A) {
  const tW = vor('a3', 'artery'), tC = vor('a3', 'cholesterol'), tS = vor('a3', 'slips');
  zeig2(A, g, S('a3') - .25, p => { el('rect', { x: 60, y: 90, width: 960, height: 190, fill: '#F2D3C8', stroke: 'none' }, p); el('rect', { x: 60, y: 280, width: 960, height: 160, fill: C.rosa, stroke: C.ink, 'stroke-width': 4 }, p); for (let i = 0; i < 12; i++) el('ellipse', { cx: 100 + i * 80, cy: 280, rx: 38, ry: 13, fill: C.rosaL, stroke: C.ink, 'stroke-width': 3 }, p); T(p, 84, 136, 'blood', { size: 34, weight: 700, fill: C.red }); }, 'whoosh', .5);
  zeig2(A, g, tW, p => T(p, 84, 414, 'artery wall', { size: 38, weight: 700 }), 'tick', .5);
  const ps = [0, 1, 2, 3].map(i => { const q = G(g); LpaT(q, 0, 0, 34); return q; });
  A.add(t => ps.forEach((q, i) => { const k = eOut(P(t, tS + i * .35, 1.3)), x = 160 + i * 215 + 40 * k + 5 * Math.sin(t * 1.4 + i), y = lerp(180, 356, k) + 5 * Math.sin(t * 1.9 + i * 2); q.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); q.setAttribute('opacity', t > S('a3') - .1 ? 1 : 0); })); sfx(tS + .1, 'whip', .6);
  zeig2(A, g, tC, p => { const r = RNG(8); for (let i = 0; i < 26; i++) el('circle', { cx: 330 + r() * 640, cy: 316 + r() * 108, r: 8 + 5 * r(), fill: C.ochre, stroke: C.ink, 'stroke-width': 2 }, p); T(p, 1000, 252, 'cholesterol stays behind', { size: 34, weight: 700, anchor: 'end', fill: '#8A6420' }); }, 'pop', .7);
  const tO = vor('a4', 'oxidized'), tI = vor('a4', 'inflammation'), tK = vor('a4', 'calcium'), tV = vor('a4', 'aortic');
  zeig2(A, g, S('a4') - .2, p => Box(p, 60, 470, 960, 460, { title: 'WHAT ELSE IT CARRIES', th: 44, tsize: 24, tfill: C.rustD }), 'whoosh', .5);
  zeig2(A, g, tO, p => { LpaT(p, 190, 640, 66); [[150, 600], [214, 664], [176, 690]].forEach(([x, y]) => Spark(p, x, y, 22, C.red)); lab(p, 220, 780, 'oxidized fats', { size: 36, fill: C.red }); }, 'pop', .7);
  zeig2(A, g, tI, p => { Flame(p, 490, 640, 1.2); lab(p, 490, 780, 'inflammation', { size: 36 }); }, 'pop', .7);
  zeig2(A, g, tK, p => { Kalk(p, 690, 640, 1.35); lab(p, 690, 780, 'calcium', { size: 36 }); }, 'pop', .7);
  zeig2(A, g, tV, p => { Klappe(p, 888, 640, 84, true); lab(p, 888, 780, 'aortic valve', { size: 36, fill: C.red }); mono(p, 888, 822, 'seen from above'); }, 'stamp', .8);
  shot(S('a3') - .25, 0, 1, 540, 330, 1.07, { d: .5 }); shot(S('a4') - .3, 0, 1, 540, 620, 1.06, { d: .6 });
}});
// ---------------- B2 GENE ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'IN YOUR GENES', build(g, A) {
  section(S('b1') - .1, 2, '02 · IN YOUR GENES'); const t9 = vor('b1', '90'), tG = vor('b1', 'genetic');
  zeig2(A, g, S('b1') - .25, p => DNA(p, 190, 280, 340, { w: 62 }), 'whoosh', .6);
  const bx = G(g); el('rect', { x: 340, y: 200, width: 620, height: 90, rx: 12, fill: WL, stroke: C.ink, 'stroke-width': 4 }, bx); const fl = el('rect', { x: 344, y: 204, width: 0, height: 82, rx: 9, fill: C.rust }, bx); A.fade(bx, t9 - .15, .2); A.add(t => fl.setAttribute('width', (565 * eOut(P(t, t9, .8))).toFixed(1))); sfx(t9 + .1, 'rise', .7);
  zeig2(A, g, t9 + .1, p => T(p, 340, 180, '> 90%', { size: 110, weight: 700, fill: C.rust }), 'stamp', .9);
  zeig2(A, g, tG, p => { T(p, 340, 356, 'set by your genes', { size: 50, weight: 700 }); }, 'tick', .6);
  const tT = vor('b2', 'train'), tD = vor('b2', 'diet'), tB = vor('b2', 'Barely');
  const f = G(g); Box(f, 60, 480, 960, 450, { title: 'CAN LIFESTYLE CHANGE IT?', th: 44, tsize: 24 }); A.fade(f, S('b2') - .2, .25); sfx(S('b2') - .1, 'whoosh', .5);
  zeig2(A, g, tT, p => { iconDumbbell(p, 180, 610, 1.7); lab(p, 180, 690, 'exercise', { size: 34 }); }, 'pop', .7); zeig2(A, g, tD, p => { Plate(p, 200, 790, 1.05); lab(p, 180, 880, 'diet', { size: 34 }); }, 'pop', .7);
  const gg = G(g); el('rect', { x: 400, y: 604, width: 74, height: 256, rx: 36, fill: WL, stroke: C.ink, 'stroke-width': 5 }, gg); const pg = el('rect', { x: 407, y: 660, width: 60, height: 193, rx: 28, fill: C.red }, gg); lab(gg, 437, 908, 'Lp(a)', { size: 38, fill: C.red }); A.fade(gg, S('b2'), .25);
  A.add(t => { const k = 14 * eOut(P(t, tT, .6)) * (.6 + .4 * Math.sin(t * 3)); pg.setAttribute('y', (660 + k).toFixed(1)); pg.setAttribute('height', (193 - k).toFixed(1)); });
  zeig2(A, g, tB, p => Tag(p, 437, 564, 'barely', { size: 34, w: 140, fill: C.rust }), 'stamp', .8);
  const tO = vor('b3', 'other'), tF = vor('b3', 'fasting'), tH = vor('b3', 'help');
  zeig2(A, g, tF, p => lab(p, 180, 918, 'fasting', { size: 32 }), 'tick', .4);
  zeig2(A, g, tH, p => { kasten(p, 560, 560, 430, 340, { stroke: C.green, 'stroke-width': 5 }); lab(p, 775, 618, 'but they do help with', { size: 34, fill: C.green }); }, 'chime', .7);
  zeig2(A, g, tO, p => { iconHeart(p, 670, 750, 1.05); Trend(p, 780, 750, -1, C.green, 2); T(p, 830, 730, 'other', { size: 40, weight: 700 }); T(p, 830, 774, 'risk', { size: 40, weight: 700 }); T(p, 830, 818, 'factors', { size: 40, weight: 700 }); }, 'pop', .7);
  shot(S('b1') - .25, 1, 1, 540, 330, 1.08, { d: .5 }); shot(S('b2') - .25, 1, 1, 540, 640, 1.07, { d: .6 });
}});
// ---------------- C1 RISIKO ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'THE RISK', build(g, A) {
  section(S('c1') - .1, 3, '03 · THE RISK'); const tC = vor('c1', 'cause'), tH = vor('c1', 'heart'), tS = vor('c1', 'strokes'), tV = vor('c1', 'valves');
  zeig2(A, g, S('c1') - .25, p => { LpaT(p, 104, 226, 33); lab(p, 160, 314, 'Lp(a)', { size: 36, fill: C.red }); mono(p, 160, 362, 'genetic', { size: 22 }); mono(p, 160, 390, 'studies', { size: 22 }); }, 'whoosh', .5);
  zeig2(A, g, tC, p => { Arrow(p, 'M256,240 L340,240', { sw: 9, len: 28, w: 14, color: C.red }); lab(p, 300, 200, 'cause', { size: 36, fill: C.red }); }, 'stamp', .7);
  zeig2(A, g, tH, p => { iconHeart(p, 446, 220, 1.05); lab(p, 446, 370, 'heart attack', { size: 36 }); }, 'pop', .7); zeig2(A, g, tS, p => { iconBrain(p, 660, 225, 1.15); Clot(p, 690, 200, .42); lab(p, 660, 370, 'stroke', { size: 36 }); }, 'pop', .7); zeig2(A, g, tV, p => { Klappe(p, 888, 220, 84, true); lab(p, 888, 370, 'narrowed valve', { size: 36 }); }, 'pop', .7);
  // c2 + c3: Risikokurve
  const tL = vor('c2', 'higher'), tD = vor('c2', 'double'), t5 = vor('c3', '50'), tR = vor('c3', 'raising');
  const X = v => 190 + v * 7, Y = r => 870 - (r - 1) * 270;
  zeig2(A, g, S('c2') - .2, p => { Box(p, 60, 420, 960, 510, { title: 'LEVEL AND RISK · OBSERVATIONAL DATA', th: 44, tsize: 24 }); el('path', { d: `M190,500 V880 H985`, fill: 'none', stroke: C.ink, 'stroke-width': 5 }, p); T(p, 1000, 500, 'schematic', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 }); mono(p, 860, 912, 'Lp(a) in mg/dL →', { size: 24 }); lab(p, 132, Y(1) + 8, '1 ×', { size: 34, fill: C.ink2 }); mono(p, 128, 530, 'risk', { size: 24 }); }, 'whoosh', .5);
  const c = el('path', { d: `M${X(0)},${Y(1)} C${X(35)},${Y(1.12)} ${X(70)},${Y(1.55)} ${X(100)},${Y(2)}`, fill: 'none', stroke: C.red, 'stroke-width': 11, 'stroke-linecap': 'round' }, g); A.draw(c, tL, 1.5); sfx(tL + .2, 'rise', .7);
  zeig2(A, g, tD, p => { el('path', { d: `M190,${Y(2)} H${X(100)}`, stroke: C.red, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, p); el('circle', { cx: X(100), cy: Y(2), r: 16, fill: C.red, stroke: C.ink, 'stroke-width': 4 }, p); lab(p, 132, Y(2) + 12, '≈ 2 ×', { size: 38, fill: C.red }); }, 'stamp', .9);
  zeig2(A, g, t5, p => { el('path', { d: `M${X(50)},540 V880`, stroke: C.blue, 'stroke-width': 6, 'stroke-dasharray': '16 10' }, p); lab(p, X(50), 530, 'above 50', { size: 46, fill: C.blue }); }, 'tick', .8);
  zeig2(A, g, tR, p => { el('rect', { x: X(50), y: 800, width: 430, height: 78, fill: C.ochreL, opacity: .8 }, p); lab(p, X(50) + 215, 852, 'raises the risk', { size: 38, fill: C.rustD }); }, 'chime', .7);
  shot(S('c1') - .25, 0, 2, 540, 320, 1.06, { d: .5 }); shot(S('c2') - .3, 0, 2, 540, 620, 1.05, { d: .6 });
}});
// ---------------- C2 EINE VON FÜNF ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'ONE IN FIVE', build(g, A) {
  const t1 = vor('c4', 'one'); const g5 = [], r5 = [];
  zeig2(A, g, S('c4') - .25, p => { for (let i = 0; i < 5; i++) Person(p, 200 + i * 170, 240, 2, C.ink3); }, 'whoosh', .5);
  zeig2(A, g, t1, p => { Person(p, 540, 240, 2, C.red); }, 'stamp', .9); zeig2(A, g, t1 + .15, p => { lab(p, 540, 400, 'about 1 in 5', { size: 68, fill: C.red }); mono(p, 540, 440, 'above that level, by estimates', { size: 24 }); }, 'tick', .5);
  const tM = vor('c5', 'measure'), tO = vor('c5', 'once');
  zeig2(A, g, S('c5') - .2, p => { Box(p, 60, 490, 960, 440, { title: 'EUROPEAN GUIDELINE 2025 · ADULTS', th: 44, tsize: 24 }); DocIcon(p, 190, 710, 1.6); }, 'whoosh', .5);
  zeig2(A, g, tM, p => { Tube(p, 460, 720, 80, 260, { fillTop: .3 }); lab(p, 460, 912, 'Lp(a)', { size: 36, fill: C.red }); }, 'pop', .8);
  zeig2(A, g, tO, p => { lab(p, 770, 740, '1 ×', { size: 190, fill: C.green }); lab(p, 770, 814, 'in your life', { size: 50, fill: C.ink2 }); mono(p, 770, 860, 'at least', { size: 26 }); }, 'chime', .9);
  shot(S('c4') - .25, 1, 2, 540, 320, 1.08, { d: .5 }); shot(S('c5') - .3, 1, 2, 540, 640, 1.07, { d: .6 });
}});
// ---------------- D1 SENKEN? ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'DOES LOWERING HELP?', build(g, A) {
  section(S('d1') - .1, 4, '04 · DOES LOWERING HELP?'); const tL = vor('d1', 'lower'), t8 = vor('d1', '8,000'), tP = vor('d1', 'pelacarsen'), t7 = vor('d1', '78');
  zeig2(A, g, S('d1') - .25, p => { Box(p, 60, 90, 465, 520, { title: 'LP(A) LEVEL', th: 44, tsize: 24 }); el('path', { d: 'M100,540 H490', stroke: C.ink, 'stroke-width': 4 }, p); }, 'whoosh', .5);
  riseBar(A, g, 200, 110, 538, 230, C.ink3, tL - .2, .4); zeig2(A, g, tL, p => mono(p, 200, 580, 'before'), 'tick', .4);
  riseBar(A, g, 390, 110, 538, 470, C.blue, tP, .5); zeig2(A, g, tP, p => { mono(p, 390, 580, 'pelacarsen'); }, 'pop', .6);
  zeig2(A, g, t7, p => { lab(p, 388, 330, '−78%', { size: 84, fill: C.blue }); Arrow(p, 'M390,356 L390,450', { sw: 9, len: 28, w: 14, color: C.blue }); }, 'stamp', .9);
  const tE = vor('d2', 'heart'), tN = vor('d2', 'not'), tC = vor('d2', 'common');
  zeig2(A, g, t8, p => { kasten(p, 555, 90, 465, 88); lab(p, 787, 148, '8,000+ heart patients', { size: 42 }); }, 'tick', .7);
  zeig2(A, g, S('d2') - .2, p => { Box(p, 555, 200, 465, 410, { title: 'HEART EVENTS', th: 44, tsize: 24, tfill: C.rustD }); el('path', { d: 'M595,540 H985', stroke: C.ink, 'stroke-width': 4 }, p); }, 'whoosh', .5);
  riseBar(A, g, 690, 110, 538, 350, C.ink3, tE, .5); riseBar(A, g, 880, 110, 538, 350, C.blue, tE + .15, .5); sfx(tE, 'rise', .6); zeig2(A, g, tE + .2, p => { mono(p, 690, 580, 'placebo'); mono(p, 880, 580, 'pelacarsen'); lab(p, 690, 336, '≈ 12%', { size: 44, fill: C.ink2 }); lab(p, 880, 336, '≈ 12%', { size: 44, fill: C.blue }); }, 'tick', .5);
  popStamp(A, Stamp(g, 787, 450, 'NO DIFFERENCE', C.red, { size: 46, w: 370, rot: -5 }), tN, 787, 450, 1); shake(tN + .05, 5, .3);
  const tR = vor('d3', 'protects'), tO = vor('d3', 'open'), tD = vor('d3', 'drugs');
  zeig2(A, g, S('d3') - .2, p => { kasten(p, 60, 640, 960, 290); iconHeart(p, 180, 790, 1.1); }, 'whoosh', .5);
  zeig2(A, g, tR, p => { el('path', { d: 'M180,672 C230,700 268,706 292,704 C296,820 262,886 180,916 C98,886 64,820 68,704 C92,706 130,700 180,672 Z', transform: 'translate(180,794) scale(.98) translate(-180,-794)', fill: 'none', stroke: C.blue, 'stroke-width': 7, 'stroke-dasharray': '18 13' }, p); }, 'pop', .6);
  zeig2(A, g, tO, p => { T(p, 340, 772, 'Does lowering protect?', { size: 46, weight: 700 }); T(p, 340, 826, 'still open', { size: 52, weight: 700, fill: C.red }); }, 'stamp', .7);
  zeig2(A, g, tD, p => { [[930, 700, C.green], [945, 784, C.ochre], [930, 868, C.rust]].forEach(([x, y, c]) => Pill(p, x, y, .85, { c1: c })); mono(p, 560, 886, 'other drugs are being tested', { size: 26 }); }, 'pop', .7);
  shot(S('d1') - .25, 0, 3, 540, 380, 1.06, { d: .5 }); shot(S('d3') - .3, 0, 3, 540, 600, 1.03, { d: .6 });
}});
// ---------------- D2 REMEMBER ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'REMEMBER', build(g, A) {
  section(S('e1') - .1, 5, '05 · REMEMBER'); const tI = vor('e1', 'inherited'), tS = vor('e1', 'show'), tO = vor('e1', 'once');
  zeig2(A, g, S('e1') - .25, p => Card(p, 70, 110, 940, 760, 'REMEMBER · LP(A)', { th: 66, tsize: 36 }), 'stamp', .8);
  const zeile = (y, t, bild, kopf, col, sub, ton) => zeig2(A, g, t, p => { bild(p); T(p, 340, y, kopf, { size: 58, weight: 700, fill: col }); T(p, 342, y + 46, sub, { size: 26, font: F.mono, fill: C.ink2 }); }, ton, .8);
  zeile(290, tI, p => DNA(p, 210, 290, 150, { w: 34 }), 'Inherited', C.rust, 'over 90% genetic', 'chime');
  zeile(520, vor('e1', 'standard'), p => { DocIcon(p, 210, 530, 1.2); Mark(p, 258, 580, false, .9); }, 'Not on the standard test', C.red, 'even if your LDL is perfect', 'stamp');
  zeile(750, tO, p => Tube(p, 210, 772, 46, 130, { fillTop: .3 }), 'Measure it once', C.green, 'shows where you stand', 'chime');
  [400, 635].forEach(y => { const l = el('line', { x1: 110, y1: y, x2: 970, y2: y, stroke: C.ink4, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, g); A.fade(l, S('e1'), .25); });
  shot(S('e1') - .25, 1, 3, 540, 490, 1.05, { d: .5 });
}});
// ---------------- E1 SOURCES ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'SOURCES', build(g, A) {
  zeig2(A, g, S('e2') - .3, p => { LpaT(p, 340, 210, 70); }, 'whoosh', .6); zeig2(A, g, vor('e2', 'heard'), p => { lab(p, 790, 210, 'Lp(a)', { size: 84, fill: C.red }); lab(p, 790, 280, 'ever heard of it?', { size: 40, fill: C.ink2 }); }, 'pop', .7);
  Quellen(g, A, S('e2') - .4, ['Kronenberg 2022 · Eur Heart J (EAS consensus)', 'ESC/EAS 2025 · dyslipidemia guideline update', 'Lp(a)HORIZON 2026 · AHA Newsroom (large trial)', 'EAS = European Atherosclerosis Society']);
  shot(S('e2') - .45, 0, 4, 540, 521, 1.0, { d: .5 });
}});
