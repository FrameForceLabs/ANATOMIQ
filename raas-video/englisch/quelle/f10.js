// Folge 10 (English): Weight loss shots and lifting
window.CELLS = window.CELLS || [];
window.HOOK = { l1: '!{WEIGHT LOSS} SHOTS', l2: 'More than just fat?' };
window.CTA = { head: 'NEXT VIDEO · YOU DECIDE', l1: 'Which topic', l2: 'comes next? !{↓ Comments}' };
window.KW = { phys: /^(muscle|muscles|Muscle|lean|Lean|mass|fat|water|organs|appetite)$/, drug: /^(tirzepatide|shot|shots|placebo)$/, warn: /^(not|No|no|down|falls|lose)$/, evid: /^(study|trial|quarter|percent|120)$/ };

const WL = '#FBF8F1';
// Injection pen (generic), centred on 0,0, lying along x, needle to the right
function InjPen(p, x, y, s = 1, rot = 0) {
  const g = G(p, { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` });
  const o = { stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' };
  el('rect', { x: -132, y: -15, width: 22, height: 30, rx: 5, fill: C.ink2, ...o }, g);
  el('rect', { x: -110, y: -24, width: 130, height: 48, rx: 9, fill: C.blue, ...o }, g);
  el('rect', { x: -86, y: -11, width: 44, height: 22, rx: 4, fill: WL, stroke: C.ink, 'stroke-width': 2 }, g);
  el('rect', { x: 20, y: -18, width: 74, height: 36, rx: 6, fill: WL, ...o }, g);
  el('rect', { x: 26, y: -10, width: 48, height: 20, rx: 3, fill: C.blueL, stroke: C.ink, 'stroke-width': 1.5 }, g);
  el('path', { d: 'M94,-9 L108,-6 L108,6 L94,9 Z', fill: C.ink3, ...o }, g);
  el('line', { x1: 108, y1: 0, x2: 136, y2: 0, stroke: C.ink, 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  return g;
}
// Limb cross-section: fat ring + muscle + bone. set(outer, muscle)
function LimbCut(p, x, y) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const f = el('circle', { r: 240, fill: C.ochreL, stroke: C.ink, 'stroke-width': 4 }, g);
  const dots = G(g), rr = RNG(4), list = [];
  for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2 + rr() * .1, u = .22 + .56 * (i % 2) + rr() * .1; list.push({ a, u, e: el('circle', { r: 11 + rr() * 5, fill: '#FBF3D6', stroke: C.ochre, 'stroke-width': 2 }, dots) }); }
  const m = G(g);
  el('circle', { r: 150, fill: C.rosa, stroke: C.ink, 'stroke-width': 4 }, m);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .3; el('path', { d: `M${(38 * Math.cos(a)).toFixed(1)},${(38 * Math.sin(a)).toFixed(1)} Q${(95 * Math.cos(a + .22)).toFixed(1)},${(95 * Math.sin(a + .22)).toFixed(1)} ${(146 * Math.cos(a)).toFixed(1)},${(146 * Math.sin(a)).toFixed(1)}`, fill: 'none', stroke: C.rosaD, 'stroke-width': 5 }, m); }
  el('circle', { r: 36, fill: C.beige, stroke: C.ink, 'stroke-width': 4 }, g);
  el('circle', { r: 17, fill: C.rosaL, stroke: C.ink, 'stroke-width': 2 }, g);
  g.set = (R, r) => {
    f.setAttribute('r', R.toFixed(1)); m.setAttribute('transform', `scale(${(r / 150).toFixed(4)})`);
    list.forEach(({ a, u, e }) => { const q = r + (R - r) * u; e.setAttribute('cx', (q * Math.cos(a)).toFixed(1)); e.setAttribute('cy', (q * Math.sin(a)).toFixed(1)); });
    dots.setAttribute('opacity', 1);
  };
  g.set(240, 150); return g;
}
// Pie: three quarters fat, one quarter lean (top right)
function SharePie(p, x, y, r) {
  const g = G(p);
  el('circle', { cx: x, cy: y, r, fill: C.ochreL, stroke: C.ink, 'stroke-width': 3.5 }, g);
  const sl = G(g);
  el('path', { d: `M${x},${y} L${x},${y - r} A${r},${r} 0 0 1 ${x + r},${y} Z`, fill: C.rosa, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, sl);
  g.slice = sl; return g;
}
function BathScale(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -90, y: -75, width: 180, height: 150, rx: 24, fill: WL, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('path', { d: 'M-52,-12 A52,52 0 0 1 52,-12 Z', fill: C.blueL, stroke: C.ink, 'stroke-width': 3 }, g);
  const n = el('line', { x1: 0, y1: -14, x2: 0, y2: -54, stroke: C.red, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  for (let i = 0; i < 4; i++) el('line', { x1: -50, y1: 14 + i * 14, x2: 50, y2: 14 + i * 14, stroke: C.ink4, 'stroke-width': 3 }, g);
  g.turn = a => n.setAttribute('transform', `rotate(${a.toFixed(2)},0,-14)`); return g;
}
function FallFigure(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const o = { fill: 'none', stroke: C.ink2, 'stroke-width': 26, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  const b = G(g, { transform: 'rotate(38)' });
  el('circle', { cx: 0, cy: -92, r: 24, fill: C.ink2 }, b);
  el('path', { d: 'M0,-46 L0,30', ...o, 'stroke-width': 40 }, b);
  el('path', { d: 'M4,-46 L52,-70 L84,-104', ...o, 'stroke-width': 17 }, b);
  el('path', { d: 'M-4,-46 L-50,-30 L-72,-66', ...o, 'stroke-width': 17 }, b);
  el('path', { d: 'M8,34 L42,72 L34,116', ...o, 'stroke-width': 20 }, b);
  el('path', { d: 'M-8,34 L-28,80 L-66,96', ...o, 'stroke-width': 20 }, b);
  el('line', { x1: -140, y1: 124, x2: 150, y2: 124, stroke: C.ink, 'stroke-width': 4 }, g);
  return g;
}
const mono = (p, x, y, s, o = {}) => T(p, x, y, s, { size: 22, font: F.mono, fill: C.ink2, anchor: 'middle', ...o });
const lab = (p, x, y, s, o = {}) => T(p, x, y, s, { size: 34, weight: 700, anchor: 'middle', ...o });

// ---------------- A1 HOOK ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'NOT JUST FAT', build(g, A) {
  section(0, 0, 'NOT JUST FAT');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  const poster = G(g);
  T(poster, 80, 200, 'NOT JUST FAT', { size: 92, weight: 700, ls: 3 });
  T(poster, 84, 250, 'What lifting changes on weight loss shots', { size: 33, font: F.serif, italic: true, fill: C.ink2 });
  T(poster, 1000, 120, 'DATA SHEET 10', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  A.fade(poster, S('h2') + .5, .5);
  const cut = LimbCut(g, 690, 560);
  const ghost = el('circle', { cx: 690, cy: 560, r: 240, fill: 'none', stroke: C.ink3, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, g);
  const tLo = W('h1', 'lose') - .2, tM = W('h1', 'more') - .1, tF = W('h1', 'fat') - .25;
  A.fade(ghost, tLo, .2);
  A.add(t => cut.set(240 - 48 * eOut(P(t, tLo, 1.1)), 150 - 13 * eOut(P(t, tM, .9))));
  sfx(tLo + .05, 'whoosh', .6);
  mono(g, 690, 834, 'thigh, cross-section · schematic', { fill: C.ink3, size: 20 });
  const pen = G(g); InjPen(pen, 240, 560, 1.25, 0); A.slide(pen, .02, .5, -90, 0); sfx(.1, 'whoosh', .6);
  const q1 = G(g); Trend(q1, 150, 380, -1, C.red, 1.2); T(q1, 186, 394, 'Muscle', { size: 46, weight: 700, fill: C.red });
  el('path', { d: 'M346,392 L590,494', fill: 'none', stroke: C.red, 'stroke-width': 3 }, q1);
  A.fade(q1, tM, .25); sfx(tM + .05, 'whip', .6);
  const q2 = G(g); Trend(q2, 150, 734, -1, C.green, 1.2); T(q2, 186, 748, 'Fat', { size: 46, weight: 700, fill: '#8A6420' });
  el('path', { d: 'M256,734 L560,660', fill: 'none', stroke: '#8A6420', 'stroke-width': 3 }, q2);
  A.fade(q2, tF, .25); sfx(tF + .05, 'pop', .6);
  const tS = W('h2', 'study') - .25, tW = W('h2', 'lifting') - .25, tD = W('h2', 'about') - .2;
  const d = G(g); DocIcon(d, 130, 872, .8); T(d, 190, 884, 'New study', { size: 38, weight: 700 }); A.pop(d, tS, .3, 200, 872); sfx(tS + .05, 'pop', .6);
  const db = G(g); iconDumbbell(db, 580, 884, 1.8); A.pop(db, tW, .35, 580, 884); sfx(tW + .05, 'stamp', .7); shake(tW + .1, 4, .25);
  const lw = T(g, 700, 898, 'Lifting weights', { size: 42, weight: 700, fill: C.green }); A.fade(lw, tW + .1, .25);
  const qm = T(g, 968, 902, '?', { size: 60, weight: 700, fill: C.rust }); A.pop(qm, tD, .3, 982, 884); sfx(tD + .05, 'tick', .6);
  shot(0, 0, 0, 560, 560, 1.12, { d: .01 });
  shot(tM - .3, 0, 0, 545, 545, 1.08, { d: .5 });
  shot(S('h2') - .15, 0, 0, 540, 521, 1.0, { d: .6 });
}});

// ---------------- A2 LEAN MASS ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'WHAT LEAN MASS IS', build(g, A) {
  section(S('a1') - .3, 1, '01 · LEAN MASS');
  const t0 = S('a1') - .2;
  const b = G(g); Box(b, 60, 100, 960, 270, { title: 'LESS APPETITE, LESS ENERGY IN', th: 40, tsize: 22 }); A.fade(b, t0, .3); sfx(t0 + .05, 'whoosh', .5);
  const pn = G(g); InjPen(pn, 170, 240, .55, -25); A.pop(pn, W('a1', 'shots') - .2, .3, 170, 240);
  const tA = W('a1', 'appetite') - .25, tE = W('a1', 'energy') - .3, tD = W('a1', 'deficit') - .2;
  const pl = G(g); Plate(pl, 350, 230, 1); Trend(pl, 285, 314, -1, C.blue, .9); T(pl, 308, 326, 'appetite', { size: 32, weight: 700 }); A.pop(pl, tA, .3, 350, 250); sfx(tA + .05, 'pop', .6);
  const e1 = G(g); T(e1, 500, 206, 'burned', { size: 28, weight: 700 }); T(e1, 500, 270, 'eaten', { size: 28, weight: 700 });
  el('rect', { x: 600, y: 176, width: 380, height: 42, fill: C.rust, stroke: C.ink, 'stroke-width': 3 }, e1);
  el('rect', { x: 600, y: 240, width: 200, height: 42, fill: C.ochre, stroke: C.ink, 'stroke-width': 3 }, e1);
  A.fade(e1, tE, .3); sfx(tE + .05, 'tick', .6);
  const df = G(g); el('rect', { x: 800, y: 240, width: 180, height: 42, fill: 'none', stroke: C.red, 'stroke-width': 4, 'stroke-dasharray': '10 7' }, df);
  T(df, 890, 271, 'deficit', { size: 30, weight: 700, anchor: 'middle', fill: C.red }); mono(df, 890, 326, 'schematic', { size: 20, fill: C.ink3 }); A.pop(df, tD, .3, 890, 261); sfx(tD + .05, 'whip', .6);
  // a2: what covers it
  const tC = W('a2', 'covers') - .25, tFa = W('a2', 'fat') - .3, tL = W('a2', 'lean') - .25;
  const hd = G(g); T(hd, 80, 430, 'Your body fills the gap', { size: 38, weight: 700 }); A.fade(hd, tC, .3); sfx(tC, 'tick', .5);
  for (let i = 0; i < 5; i++) { const w = G(g), x = 130 + i * 104; BodyCell(w, x, 510, 'fett', .95); A.pop(w, tFa + i * .07, .28, x, 510); }
  sfx(tFa + .05, 'pop', .7);
  const f1 = lab(g, 338, 598, 'mostly fat', { fill: '#8A6420' }); A.fade(f1, tFa + .1, .3);
  const lm = G(g); T(lm, 652, 526, '+', { size: 56, weight: 700, anchor: 'middle' }); BodyCell(lm, 800, 510, 'muskel', 1.35); lab(lm, 800, 598, 'also lean mass', { fill: C.rust }); A.pop(lm, tL, .3, 780, 530); sfx(tL + .05, 'pop', .7);
  // a3: definition
  const tX = S('a3') - .15, tI = W('a3', 'everything') - .15, tMu = W('a3', 'Muscle') - .25, tWa = W('a3', 'water') - .25, tO = W('a3', 'organs') - .25;
  const fr = G(g);
  el('rect', { x: 300, y: 650, width: 720, height: 280, rx: 14, fill: WL, stroke: C.rust, 'stroke-width': 5 }, fr);
  T(fr, 660, 698, 'LEAN MASS = ALL BUT FAT', { size: 38, weight: 700, anchor: 'middle', fill: C.rust, ls: 1 });
  A.fade(fr, tX, .3); sfx(tX + .05, 'whoosh', .6);
  const fo = G(g); el('rect', { x: 60, y: 650, width: 215, height: 280, rx: 14, fill: C.ochreL, stroke: C.ink, 'stroke-width': 3, 'stroke-dasharray': '10 7' }, fo); BodyCell(fo, 167, 780, 'fett', 1.15); lab(fo, 167, 890, 'Fat'); A.fade(fo, tI + .15, .3); sfx(tI + .2, 'tick', .5);
  const mu = G(g); iconMuscle(mu, 420, 790, 1.05); lab(mu, 420, 890, 'Muscle'); A.pop(mu, tMu, .3, 420, 800); sfx(tMu + .05, 'pop', .7);
  const wa = G(g); Drop(wa, 660, 785, .8, C.h2o); lab(wa, 660, 890, 'Water', { fill: C.blue }); A.pop(wa, tWa, .3, 660, 800); sfx(tWa + .05, 'pop', .7);
  const og = G(g); iconLiver(og, 850, 790, .72); iconHeart(og, 955, 785, .5); lab(og, 895, 890, 'Organs'); A.pop(og, tO, .3, 895, 800); sfx(tO + .05, 'pop', .7);
  shot(S('a1') - .25, 1, 0, 540, 330, 1.08, { d: .8 });
  shot(S('a2') - .25, 1, 0, 540, 470, 1.08, { d: .6 });
  shot(S('a3') - .3, 1, 0, 540, 640, 1.05, { d: .6 });
}});

// ---------------- B1 ONE QUARTER ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'ONE QUARTER', build(g, A) {
  section(S('b1') - .3, 2, '02 · ONE QUARTER');
  const t0 = S('b1') - .2;
  const h = T(g, 540, 146, 'What was the lost weight made of?', { size: 42, weight: 700, anchor: 'middle' }); A.fade(h, t0, .3); sfx(t0, 'whoosh', .5);
  const pie = (x, name, col, sub, tIn, tQ, tL) => {
    const p = SharePie(g, x, 340, 145); A.pop(p, tIn, .35, x, 340); sfx(tIn + .05, 'pop', .7);
    const n = G(g); T(n, x, 536, name, { size: 38, weight: 700, anchor: 'middle', fill: col }); mono(n, x, 570, sub); A.fade(n, tIn, .3);
    const f = lab(g, x - 45, 400, 'Fat', { size: 44 }); A.fade(f, tIn + .2, .3);
    A.fade(p.slice, tQ, .3); sfx(tQ + .05, 'tick', .7);
    const q = lab(g, x + 56, 304, 'about ¼', { size: 32 }); A.fade(q, tQ, .25);
    const l = T(g, x + 106, 210, 'lean mass', { size: 32, weight: 700, fill: C.rust }); A.fade(l, tL, .25);
  };
  pie(260, 'Tirzepatide', C.blue, 'plus lifestyle changes', W('b1', 'tirzepatide') - .3, W('b1', 'quarter') - .25, W('b1', 'lean') - .15);
  pie(760, 'Placebo', C.ink2, 'plus lifestyle changes', W('b2', 'placebo') - .3, W('b2', 'share') - .25, W('b2', 'share') - .05);
  const tB = W('b2', 'big') - .3;
  const eq = G(g); T(eq, 510, 362, '=', { size: 100, weight: 700, anchor: 'middle', fill: C.green }); lab(eq, 510, 404, 'same share', { size: 30, fill: C.green }); A.pop(eq, tB, .3, 510, 350); sfx(tB + .05, 'chime', .7);
  const st = StudyTag(g, 540, 612, 'Look 2025 · trial substudy · 160 people scanned', { size: 20, anchor: 'middle' }); A.fade(st, W('b1', 'trial') - .15, .3);
  // b3
  const tS = S('b3') - .2, tN = W('b3', 'not') - .2, tMu = W('b3', 'muscles') - .3, tP = W('b3', 'probably') - .25, tDe = W('b3', 'deficit') - .3;
  const b = G(g); Box(b, 60, 650, 960, 280, { title: 'WHERE DOES THE LOSS COME FROM?', th: 40, tsize: 22 }); A.fade(b, tS, .3); sfx(tS + .05, 'whoosh', .6);
  const pn = G(g); InjPen(pn, 190, 756, .72, 0); A.pop(pn, W('b3', 'shot') - .15, .3, 190, 756);
  const ar = Arrow(g, 'M306,756 L560,756', { sw: 4, col: C.ink4, dash: '10 8' }); A.fade(ar, tN - .1, .25);
  const x = Mark(g, 430, 756, false, .95); A.pop(x, tN, .3, 430, 756); sfx(tN + .05, 'stamp', .7);
  const mu = G(g); iconMuscle(mu, 690, 756, 1.1); T(mu, 806, 750, 'not targeted', { size: 32, weight: 700, fill: C.ink2 }); mono(mu, 806, 780, 'at the muscles', { anchor: 'start', size: 20 }); A.pop(mu, tMu, .3, 780, 756); sfx(tMu + .05, 'pop', .6);
  const pr = Tag(g, 430, 868, 'PROBABLY', { size: 28, fill: WL, stroke: C.rust, color: C.rust }); 
  A.pop(pr, tP, .3, 430, 868); sfx(tP + .05, 'tick', .6);
  const de = G(g); Tag(de, 200, 868, 'energy deficit', { size: 28, fill: C.rust }); A.pop(de, tDe, .3, 190, 868); sfx(tDe + .05, 'stamp', .7);
  const a2 = Arrow(g, 'M520,868 L616,868', { sw: 5, col: C.rust, dash: '12 8' }); A.fade(a2, tDe + .15, .3);
  const lo = T(g, 636, 880, 'most of the lean loss', { size: 34, weight: 700, fill: C.rust }); A.fade(lo, tDe + .2, .3);
  shot(S('b1') - .25, 0, 1, 540, 380, 1.08, { d: .8 });
  shot(S('b2') - .2, 0, 1, 545, 390, 1.05, { d: .6 });
  shot(S('b3') - .3, 0, 1, 540, 620, 1.07, { d: .6 });
}});

// ---------------- B2 THE STUDY ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'SHOT PLUS WEIGHTS', build(g, A) {
  section(S('c1') - .3, 3, '03 · SHOT PLUS WEIGHTS');
  const t0 = S('c1') - .2;
  const t120 = W('c1', '120') - .2, t50 = W('c1', '50') - .2, tSp = W('c1', 'split') - .25, tHa = W('c2', 'Half') - .2, tSt = W('c2', 'strength') - .25;
  const hd = T(g, 80, 154, 'The new study', { size: 46, weight: 700 }); A.fade(hd, t0, .25); sfx(t0, 'whoosh', .5);
  const n1 = T(g, 1000, 154, '120 adults', { size: 46, weight: 700, anchor: 'end', fill: C.rust }); A.fade(n1, t120, .25);
  const n2 = T(g, 1000, 192, 'overweight · aged 50 to 70', { size: 24, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(n2, t50, .25); sfx(t50 + .05, 'tick', .6);
  const grp = [G(g), G(g)];
  grp.forEach((gg, k) => { for (let i = 0; i < 60; i++) { const w = G(gg), x = 120 + k * 445 + (i % 10) * 44, y = 236 + Math.floor(i / 10) * 37; Person(w, x, y, .33); A.fade(w, t120 + (i % 10 + k * 10) * .03, .2); } });
  sfx(t120 + .05, 'pop', .7); sfx(t120 + .4, 'pop', .5);
  A.add(t => { const u = 1 - sstep(P(t, tSp, .5)); grp[0].setAttribute('transform', `translate(${(16 * u - 14).toFixed(1)},0)`); grp[1].setAttribute('transform', `translate(${(14 - 16 * u).toFixed(1)},0)`); });
  sfx(tSp + .05, 'whip', .6);
  const dv = el('line', { x1: 540, y1: 222, x2: 540, y2: 590, stroke: C.ink3, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, g); A.draw(dv, tSp + .2, .4);
  // c2
  const tE = S('c2') - .1;
  [300, 780].forEach((x, i) => { const p = G(g); InjPen(p, i ? x : x - 110, 508, .62, 0); A.pop(p, tE + .1 + i * .15, .3, i ? x : x - 110, 508); sfx(tE + .15 + i * .15, 'pop', .6); });
  const tz = G(g); mono(tz, 190, 560, 'tirzepatide', { fill: C.blue, weight: 600 }); mono(tz, 780, 560, 'tirzepatide only', { fill: C.blue, weight: 600 }); A.fade(tz, W('c2', 'tirzepatide') - .1, .3);
  const hl = el('rect', { x: 72, y: 212, width: 452, height: 378, rx: 14, fill: 'none', stroke: C.green, 'stroke-width': 5 }, g); A.draw(hl, tHa, .5); sfx(tHa + .05, 'tick', .6);
  const db = G(g); T(db, 305, 522, '+', { size: 44, weight: 700, anchor: 'middle' }); iconDumbbell(db, 410, 508, 1.35); mono(db, 410, 560, 'strength', { fill: C.green, weight: 600 }); A.pop(db, tSt, .3, 390, 510); sfx(tSt + .05, 'stamp', .7);
  // c3: loss bars hang down
  const t3 = S('c3') - .25, tQ = W('c3', 'quarter') - .25, tLe = W('c3', 'less') - .2, tU = W('c3', 'university') - .2;
  const ax = G(g); T(ax, 80, 648, 'Loss of lean mass', { size: 34, weight: 700 }); el('line', { x1: 80, y1: 670, x2: 1000, y2: 670, stroke: C.ink, 'stroke-width': 4 }, ax); A.fade(ax, t3, .3); sfx(t3, 'whoosh', .5);
  const hang = (x, hgt, col, t) => { const r = el('rect', { x: x - 80, y: 670, width: 160, height: 0, fill: col, stroke: C.ink, 'stroke-width': 3 }, g); A.add(tt => { const v = hgt * eOut(P(tt, t, .6)); r.setAttribute('height', v.toFixed(1)); r.setAttribute('opacity', v > 1 ? 1 : 0); }); };
  hang(780, 208, C.red, t3 + .1); hang(300, 156, C.green, t3 + .35); sfx(t3 + .2, 'rise', .5);
  const g1 = G(g); lab(g1, 300, 756, 'with lifting', { size: 28, fill: WL }); lab(g1, 780, 756, 'shot only', { size: 32, fill: WL }); A.fade(g1, t3 + .7, .25);
  const gp = G(g); el('line', { x1: 380, y1: 878, x2: 700, y2: 878, stroke: C.ink2, 'stroke-width': 3, 'stroke-dasharray': '9 7' }, gp);
  el('rect', { x: 220, y: 828, width: 160, height: 50, fill: 'none', stroke: C.green, 'stroke-width': 3, 'stroke-dasharray': '9 7' }, gp);
  A.fade(gp, tQ, .25);
  const ql = T(g, 540, 800, 'about ¼ less', { size: 46, weight: 700, anchor: 'middle', fill: C.green }); A.pop(ql, tLe - .15, .3, 540, 785); sfx(tQ + .05, 'chime', .7);
  const us = mono(g, 540, 924, 'source: university press release, 2026', { size: 20, fill: C.ink3 }); A.fade(us, tU, .3);
  shot(S('c1') - .25, 1, 1, 540, 380, 1.08, { d: .8 });
  shot(S('c2') - .2, 1, 1, 540, 420, 1.06, { d: .6 });
  shot(S('c3') - .3, 1, 1, 540, 640, 1.06, { d: .6 });
}});

// ---------------- C1 WEIGHT + STRENGTH ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'SHOT PLUS WEIGHTS · II', build(g, A) {
  const t0 = S('c4') - .25, tW = W('c4', 'weight') - .25, tS = W('c4', 'same') - .25;
  const b = G(g); Box(b, 60, 100, 960, 310, { title: 'TOTAL WEIGHT LOSS', th: 40, tsize: 22 }); A.fade(b, t0, .3); sfx(t0 + .05, 'whoosh', .6);
  [250, 830].forEach((x, i) => { const w = G(g), s = BathScale(w, x, 244, .98); A.pop(w, t0 + .15 + i * .12, .3, x, 244); A.add(t => s.turn(50 - 85 * eOut(P(t, tW, .8)))); const tr = Trend(g, x + (i ? -130 : 130), 244, -1, C.blue, 1.5); A.pop(tr, tW + .1, .3, x + (i ? -130 : 130), 244); });
  sfx(t0 + .2, 'pop', .6); sfx(tW + .1, 'tick', .6);
  const nm = G(g); lab(nm, 250, 372, 'shot + lifting', { fill: C.green }); lab(nm, 830, 372, 'shot only', { fill: C.ink2 }); A.fade(nm, t0 + .3, .3);
  const eq = G(g); T(eq, 540, 264, '≈', { size: 110, weight: 700, anchor: 'middle', fill: C.green }); lab(eq, 540, 316, 'about the same', { size: 32, fill: C.green }); A.pop(eq, tS, .3, 540, 250); sfx(tS + .05, 'chime', .7);
  // strength
  const t5 = S('c5') - .25, tTr = W('c5', 'training') - .25, tUp = W('c5', '10') - .35, tWo = W('c5', 'Without') - .2, tDn = W('c5', 'down') - .25;
  const b2 = G(g); Box(b2, 60, 440, 960, 490, { title: 'STRENGTH · CHANGE AFTER 40 WEEKS', th: 40, tsize: 22 });
  el('line', { x1: 90, y1: 700, x2: 990, y2: 700, stroke: C.ink, 'stroke-width': 4 }, b2); mono(b2, 580, 690, 'before', { size: 22 }); A.fade(b2, t5, .3); sfx(t5 + .05, 'whoosh', .6);
  const p1 = G(g); Body(p1, 190, 595, .78, .8, C.green); T(p1, 100, 744, 'with training', { size: 32, weight: 700, fill: C.green }); iconDumbbell(p1, 190, 800, 1.3); A.pop(p1, tTr, .3, 190, 620); sfx(tTr + .05, 'pop', .7);
  const up = el('rect', { x: 370, width: 120, y: 700, height: 0, fill: C.green, stroke: C.ink, 'stroke-width': 3 }, g);
  A.add(t => { const v = 120 * eOut(P(t, tUp, .5)); up.setAttribute('y', (700 - v).toFixed(1)); up.setAttribute('height', v.toFixed(1)); up.setAttribute('opacity', v > 1 ? 1 : 0); }); sfx(tUp + .05, 'rise', .8);
  const l1 = lab(g, 430, 556, 'about +10%', { size: 46, fill: C.green }); A.pop(l1, tUp + .25, .3, 430, 540);
  const p2 = G(g); Body(p2, 890, 595, .78, 0, C.ink2); T(p2, 980, 744, 'without', { size: 32, weight: 700, anchor: 'end', fill: C.ink2 }); A.pop(p2, tWo, .3, 890, 620); sfx(tWo + .05, 'pop', .7);
  const dn = el('rect', { x: 630, width: 120, y: 700, height: 0, fill: C.red, stroke: C.ink, 'stroke-width': 3 }, g);
  A.add(t => { const v = 120 * eOut(P(t, tDn, .5)); dn.setAttribute('height', v.toFixed(1)); dn.setAttribute('opacity', v > 1 ? 1 : 0); }); sfx(tDn + .05, 'whip', .7);
  const l2 = lab(g, 690, 870, 'about −10%', { size: 46, fill: C.red }); A.pop(l2, tDn + .25, .3, 690, 855);
  const sr = mono(g, 90, 912, 'university press release, 2026', { size: 20, fill: C.ink3, anchor: 'start' }); A.fade(sr, t5 + .3, .3);
  shot(S('c4') - .25, 0, 2, 540, 330, 1.08, { d: .8 });
  shot(S('c5') - .3, 0, 2, 540, 640, 1.07, { d: .6 });
}});

// ---------------- C2 NO LOSS AT ALL? ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'NO LOSS AT ALL?', build(g, A) {
  section(S('d1') - .3, 4, '04 · NO LOSS AT ALL?');
  const t0 = S('d1') - .2, tT = W('d1', 'training') - .25, tM = W('d1', 'muscle') - .3, tA = W('d1', 'all') - .15;
  const mw = G(g); iconMuscle(mw, 560, 325, 2.8); A.pop(mw, t0, .4, 560, 325); sfx(t0 + .05, 'whoosh', .7);
  const db = G(g); iconDumbbell(db, 200, 160, 2); lab(db, 200, 238, 'enough training'); A.pop(db, tT, .3, 200, 180); sfx(tT + .05, 'pop', .7);
  const z = T(g, 760, 180, 'zero loss?', { size: 64, weight: 700, anchor: 'middle', fill: C.rust }); A.pop(z, tM, .3, 760, 160); sfx(tM + .05, 'tick', .7);
  const tN = S('d2') - .05;
  const st = Stamp(g, 560, 412, 'MYTH', C.red, { size: 70, w: 300, rot: -6 }); popStamp(A, st, tN, 560, 412); shake(tN, 5, .3);
  // d2 columns: lean mass before / after
  const tG = W('d2', 'training') - .3, tL = W('d2', 'lost') - .2, tLe = W('d2', 'less') - .25;
  const b = G(g); Box(b, 60, 480, 960, 450, { title: 'LEAN MASS · SCHEMATIC', th: 40, tsize: 22 }); el('line', { x1: 90, y1: 860, x2: 990, y2: 860, stroke: C.ink, 'stroke-width': 4 }, b); 
  el('line', { x1: 90, y1: 580, x2: 990, y2: 580, stroke: C.ink3, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, b);
  A.fade(b, tN + .2, .3);
  const col = (x, loss, name, tIn, tDrop) => {
    const w = G(g);
    el('rect', { x: x - 80, y: 580 + loss, width: 160, height: 280 - loss, fill: C.rosa, stroke: C.ink, 'stroke-width': 3 }, w);
    lab(w, x, 902, name, { size: 32 }); A.fade(w, tIn, .3); sfx(tIn + .05, 'pop', .6);
    if (!loss) return;
    const top = el('rect', { x: x - 80, y: 580, width: 160, height: loss, fill: C.rosa, stroke: C.ink, 'stroke-width': 3 }, g); A.fade(top, tIn, .3, tDrop, .3);
    const gone = el('rect', { x: x - 80, y: 580, width: 160, height: loss, fill: 'none', stroke: C.red, 'stroke-width': 4, 'stroke-dasharray': '9 7' }, g); A.fade(gone, tDrop, .3); sfx(tDrop + .05, 'whip', .6);
  };
  col(210, 0, 'before', tN + .3); col(520, 60, 'shot + lifting', tG, tL); col(830, 80, 'shot only', tG + .15, tL + .1);
  const a1 = lab(g, 520, 621, 'less', { size: 36, fill: C.red }); A.pop(a1, tLe, .3, 520, 610);
  const a2 = lab(g, 830, 631, 'more', { size: 36, fill: C.red }); A.pop(a2, tLe + .1, .3, 830, 620); sfx(tLe + .05, 'stamp', .7);
  const nz = Tag(g, 520, 545, 'less, not zero', { size: 28, fill: C.green }); A.pop(nz, tLe + .2, .3, 520, 545);
  shot(S('d1') - .25, 1, 2, 540, 350, 1.1, { d: .8 });
  shot(S('d2') - .1, 1, 2, 540, 560, 1.06, { d: .55 });
  shot(tG - .1, 1, 2, 540, 660, 1.08, { d: .6 });
}});

// ---------------- D1 LIMITS ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'WHERE KNOWLEDGE ENDS', build(g, A) {
  section(S('e1') - .3, 5, '05 · WHERE KNOWLEDGE ENDS');
  const t0 = S('e1') - .2, tO = W('e1', 'one') - .25, tA = W('e1', 'older') - .25, tD = W('e1', 'single') - .25;
  const hd = T(g, 540, 170, 'KEEP IN MIND', { size: 84, weight: 700, anchor: 'middle', ls: 3 }); A.fade(hd, t0, .3); sfx(t0 + .05, 'whoosh', .6);
  const card = (x, t, big, sub, draw) => { const w = G(g); el('rect', { x: x - 145, y: 210, width: 290, height: 310, rx: 12, fill: WL, stroke: C.ink, 'stroke-width': 3.5 }, w); draw(w); lab(w, x, 446, big, { size: 46 }); mono(w, x, 490, sub); A.pop(w, t, .32, x, 365); sfx(t + .05, 'pop', .7); };
  card(215, tO, '1 study', '120 people', w => DocIcon(w, 215, 312, 1.1));
  card(540, tA, 'Older adults', '50 to 70 years', w => { Body(w, 495, 312, .72, 0); Body(w, 585, 312, .72, 0, C.ink3); });
  card(865, tD, '1 drug', 'tirzepatide', w => InjPen(w, 865, 312, .85, -28));
  const tW = S('e2') - .2, tS = W('e2', 'strength') - .25, tF = W('e2', 'falls') - .3, tN = W('e2', 'studied') - .35;
  const b = G(g); Box(b, 60, 560, 960, 370, { title: 'STILL AN OPEN QUESTION', th: 40, tsize: 22, tfill: C.rust }); A.fade(b, tW, .3); sfx(tW + .05, 'whoosh', .6);
  const s = G(g); iconDumbbell(s, 210, 710, 1.9); Trend(s, 118, 834, 1, C.green, 1.1); T(s, 146, 848, 'more strength', { size: 36, weight: 700, fill: C.green }); A.pop(s, tS, .3, 230, 740); sfx(tS + .05, 'pop', .7);
  const ar = Arrow(g, 'M360,710 L640,710', { sw: 5, col: C.ink3, dash: '12 9' }); A.fade(ar, tF - .3, .25);
  const q = T(g, 490, 690, '?', { size: 100, weight: 700, anchor: 'middle', fill: C.rust }); A.pop(q, tF - .15, .3, 490, 660); sfx(tF - .1, 'tick', .6);
  const f = G(g); FallFigure(f, 830, 730, .82); lab(f, 830, 890, 'fewer falls?', { size: 36 }); A.pop(f, tF, .35, 830, 740); sfx(tF + .05, 'whip', .6);
  const st = Stamp(g, 550, 812, 'NOT STUDIED', C.red, { size: 44, w: 330, rot: -5 }); popStamp(A, st, tN, 550, 812); shake(tN, 4, .3);
  shot(S('e1') - .25, 0, 3, 540, 370, 1.08, { d: .8 });
  shot(S('e2') - .3, 0, 3, 540, 650, 1.07, { d: .6 });
}});

// ---------------- D2 REMEMBER ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'REMEMBER', build(g, A) {
  section(S('f1') - .3, 6, '06 · REMEMBER');
  const t0 = S('f1') - .2;
  const cd = G(g); Card(cd, 70, 120, 940, 740, 'REMEMBER · SHOT AND LIFTING', { th: 66, tsize: 36 }); A.fade(cd, t0, .35); sfx(t0 + .1, 'stamp', .8);
  [370, 610].forEach(y => { const l = el('line', { x1: 100, y1: y, x2: 980, y2: y, stroke: C.ink4, 'stroke-width': 2, 'stroke-dasharray': '8 6' }, g); A.fade(l, t0 + .2, .3); });
  const row = (y, icon, head, col, s1, t, snd) => { const r = G(g); icon(r, y); T(r, 330, y, head, { size: 60, weight: 700, fill: col }); T(r, 332, y + 48, s1, { size: 24, font: F.mono, fill: C.ink2 }); A.pop(r, t, .35, 540, y); sfx(t + .05, snd, .7); };
  row(284, (r, y) => InjPen(r, 200, y - 2, .72, -20), 'Takes mostly fat', C.blue, 'plus some lean mass', W('f1', 'shot') - .15, 'pop');
  row(504, (r, y) => { iconDumbbell(r, 200, y - 24, 1.4); Mark(r, 200, y + 42, false, .7); }, 'Not all comes back', C.ink2, 'you still lose some lean mass', W('f1', 'Lifting') - .15, 'tick');
  row(744, (r, y) => { Body(r, 200, y - 6, .78, 1, C.green); }, 'But: stronger', C.green, 'strength up instead of down', W('f1', 'stronger') - .35, 'chime');
  const mk = Mark(g, 900, 730, true, 1.3); A.pop(mk, W('f1', 'stronger') - .1, .3, 900, 730);
  shot(S('f1') - .25, 1, 3, 540, 490, 1.06, { d: .8 });
}});

// ---------------- E1 SOURCES ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'SOURCES', build(g, A) {
  const t0 = S('f2') - .4;
  const tD = W('f2', 'dieting') - .3, tJ = W('f2', 'much') - .4, tL = W('f2', 'lean') - .2, tC = W('f2', 'comments') - .2;
  const half = (x, name, col, t) => { const p = G(g); SharePie(p, x, 220, 78); T(p, x + 98, 206, name, { size: 36, weight: 700, fill: col }); T(p, x + 98, 246, 'about ¼ lean mass', { size: 28, weight: 700, fill: C.rust }); A.pop(p, t, .3, x + 130, 220); sfx(t + .05, 'pop', .7); };
  half(150, 'Dieting alone', C.ink, tD); half(650, 'With the shot', C.blue, tJ);
  const eq = T(g, 524, 240, '=', { size: 64, weight: 700, anchor: 'middle', fill: C.green }); A.pop(eq, tL, .3, 524, 220); sfx(tL + .05, 'chime', .6);
  const sh = mono(g, 540, 328, 'about the same share of the weight lost', { size: 24, weight: 600 }); A.fade(sh, tL + .1, .3);
  const yo = Tag(g, 400, 132, 'Did you know?', { size: 28, fill: C.rust }); A.pop(yo, tC, .3, 400, 132); sfx(tC + .05, 'tick', .6);
  const q = G(g); Box(q, 60, 662, 960, 262, { title: 'SOURCES (SELECTION)', th: 36, tsize: 20 });
  ['T-REx trial 2026 · Nature Medicine (RCT, 120 adults)', 'Univ. of Western Australia 2026 · press release', 'ScienceDaily 2026 · report on the T-REx trial', 'Look 2025 · Diabetes Obes Metab (SURMOUNT-1 substudy)'].forEach((s, i) => T(q, 82, 740 + i * 46, s, { size: 23, font: F.mono, fill: C.ink2 }));
  A.fade(q, t0, .4);
  shot(S('f2') - .45, 0, 4, 540, 521, 1.0, { d: .6 });
  sfx(S('f2') - .45, 'whoosh', .8);
}});
