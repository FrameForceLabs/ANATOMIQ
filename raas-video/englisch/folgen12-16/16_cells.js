// Folge 16 (English): Ashwagandha. Schnitte liegen auf dem Takt (148 bpm).
window.HOOK = { l1: '!{ASHWAGANDHA}: SAFE?', l2: 'Why Germany’s risk agency warns' };
window.CTA = { head: 'NEXT VIDEO · YOU DECIDE', l1: 'Which supplement', l2: 'should we check? !{↓ Comments}' };
window.KW = { phys: /^(liver|livers|hormones|thyroid|bile|skin|root|leaves|cortisol|stress)$/, drug: /^(Ashwagandha|ashwagandha|Supplements|supplement|plant|extracts)$/, warn: /^(caution|injury|injuries|failure|died|banned|against|not|unknown|missing|weak|overactive)$/, evid: /^(studies|case|reports|weeks|months|evidence|series)$/ };
const Blatt = (p, x, y, s = 1, w = 0, f = C.green) => { const q = G(p, { transform: `translate(${x},${y}) rotate(${w}) scale(${s})` }); el('path', { d: 'M0,40 C-46,14 -40,-42 0,-70 C40,-42 46,14 0,40 Z', fill: f, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, q); el('path', { d: 'M0,58 V-50 M0,12 L-20,-8 M0,12 L20,-8 M0,-14 L-16,-32 M0,-14 L16,-32', fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-linecap': 'round' }, q); return q; };
const Kapsel = (p, x, y, s = 1, w = 0) => { const q = G(p, { transform: `translate(${x},${y}) rotate(${w}) scale(${s})` }), o = { stroke: C.ink, 'stroke-width': 4 }; el('path', { d: 'M-34,0 V-52 A34,34 0 0 1 34,-52 V0 Z', fill: C.green, ...o }, q); el('path', { d: 'M-34,0 V52 A34,34 0 0 0 34,52 V0 Z', fill: C.beige, ...o }, q); el('path', { d: 'M-18,-54 V-14', stroke: WL, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .7 }, q); return q; };
// Schlafbeere: Stängel, Blätter, Beeren in Hüllen, Wurzel unter der Erde (Erdlinie y = 0)
function Schlafbeere(p, x, y, s = 1) { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), l = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  g.wurzel = G(g); [['M0,0 Q-6,80 4,170', 30], ['M-4,30 Q-50,70 -60,130', 17], ['M4,40 Q46,80 62,150', 17], ['M0,80 Q-26,120 -28,160', 11]].forEach(([d, w]) => { el('path', { d, ...l, stroke: C.ink, 'stroke-width': w + 7 }, g.wurzel); }); [['M0,0 Q-6,80 4,170', 30], ['M-4,30 Q-50,70 -60,130', 17], ['M4,40 Q46,80 62,150', 17], ['M0,80 Q-26,120 -28,160', 11]].forEach(([d, w]) => el('path', { d, ...l, stroke: C.beigeD, 'stroke-width': w }, g.wurzel));
  el('path', { d: 'M0,0 V-200 M0,-60 L-50,-100 M0,-110 L56,-150', ...l, stroke: C.green, 'stroke-width': 11 }, g); g.blatt = G(g); [[-78, -122, -58], [84, -170, 54], [-8, -240, 0], [58, -66, 74], [-60, -196, -34]].forEach(([a, b, w]) => Blatt(g.blatt, a, b, .82, w)); [[-22, -86], [24, -122], [20, -30]].forEach(([a, b]) => el('circle', { cx: a, cy: b, r: 15, fill: C.red, stroke: C.ink, 'stroke-width': 3 }, g));
  el('path', { d: 'M-130,0 H130', ...l, stroke: C.ink, 'stroke-width': 5 }, g); return g; }
const Siegel = (p, x, y, s = 1) => { const q = G(p, { transform: `translate(${x},${y}) scale(${s})` }); el('path', { d: 'M0,-92 L100,78 H-100 Z', fill: C.ochre, stroke: C.ink, 'stroke-width': 8, 'stroke-linejoin': 'round' }, q); T(q, 0, 58, '!', { size: 124, weight: 700, anchor: 'middle', fill: C.ink }); return q; };
// ---------------- A1 HOOK ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'ASHWAGANDHA', build(g, A) {
  section(0, 0, 'ASHWAGANDHA'); sfx(0, 'boom', 1); shake(.03, 7, .45); const tN = vor('h1', 'natural'), tS = vor('h1', 'safe');
  const k = G(g); Schlafbeere(k, 270, 580, 1.05); A.add(t => k.setAttribute('transform', `rotate(${(1.2 * Math.sin(t * 1.8)).toFixed(2)},270,580)`));
  zeig2(A, g, .15, p => { Kapsel(p, 520, 520, 1.25, 28); }, 'pop', .7); zeig2(A, g, tN, p => { lab(p, 800, 440, 'natural', { size: 74, fill: C.green }); }, 'chime', .8); zeig2(A, g, tS, p => { lab(p, 800, 526, '= safe?', { size: 74, fill: C.red }); }, 'stamp', .9);
  const tC = vor('h2', 'caution'), tL = vor('h2', 'liver'), tH = vor('h2', 'hormones');
  zeig2(A, g, tC, p => { Siegel(p, 560, 740, .95); }, 'stamp', 1); shake(tC + .1, 5, .3); zeig2(A, g, tL, p => { Liver(p, 830, 660, .62); lab(p, 830, 760, 'liver', { size: 38 }); }, 'pop', .7); zeig2(A, g, tH, p => { lab(p, 830, 846, 'hormones', { size: 48, fill: C.rust }); }, 'pop', .7);
  shot(0, 0, 0, 540, 575, 1.12, { d: .01 }); shot(S('h2') - .2, 0, 0, 540, 590, 1.1, { d: .5 });
}});
// ---------------- A2 PFLANZE ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'THE PLANT', build(g, A) {
  section(S('a1') - .1, 1, '01 · THE PLANT'); const tR = vor('a1', 'root'), tL = vor('a1', 'leaves'), tE = vor('a1', 'extracts');
  zeig2(A, g, S('a1') - .25, p => Schlafbeere(p, 250, 340, .84), 'whoosh', .6); zeig2(A, g, vor('a1', 'plant'), p => mono(p, 250, 526, 'Withania somnifera', { size: 24 }), 'tick', .4);
  zeig2(A, g, tE, p => { Arrow(p, 'M390,300 L490,300', { sw: 8, len: 26, w: 13 }); Kapsel(p, 560, 300, 1.2, 0); lab(p, 560, 446, 'extract', { size: 38 }); }, 'pop', .7);
  zeig2(A, g, tR, p => { T(p, 680, 380, 'root', { size: 60, weight: 700, fill: '#8A6A3A' }); el('ellipse', { cx: 250, cy: 412, rx: 84, ry: 78, fill: 'none', stroke: C.rust, 'stroke-width': 7 }, p); }, 'chime', .7); zeig2(A, g, tL, p => { T(p, 680, 260, 'leaves', { size: 60, weight: 700, fill: C.green }); T(p, 682, 298, 'sometimes', { size: 26, font: F.mono, fill: C.ink2 }); }, 'tick', .7);
  const tW = vor('a2', 'inside'), tV = vor('a2', 'varies');
  zeig2(A, g, S('a2') - .2, p => Box(p, 60, 550, 560, 380, { title: 'PRODUCT TO PRODUCT · SCHEMATIC', th: 40, tsize: 22 }), 'whoosh', .5);
  [['A', 160, .3, C.green], ['B', 340, .85, C.ochre], ['C', 520, .55, C.rust]].forEach(([n, x, h, c], i) => { zeig2(A, g, tW + i * .16, p => { Can(p, x, 740, .95, n); }, 'pop', .5); riseBar(A, g, x, 76, 912, 912 - 60 * h, c, tV + i * .12, .4); }); sfx(tV, 'rise', .7);
  zeig2(A, g, vor('a2', 'lot'), p => Tag(p, 340, 622, 'content differs a lot', { size: 30, w: 330, fill: C.rust }), 'tick', .6);
  const tLi = vor('a3', 'liver'), tB = vor('a3', 'break'); zeig2(A, g, S('a3') - .15, p => kasten(p, 645, 550, 375, 380), 'whoosh', .4); zeig2(A, g, tLi, p => { Liver(p, 832, 740, .95); lab(p, 832, 606, 'your liver', { size: 42 }); }, 'pop', .8); zeig2(A, g, tB, p => lab(p, 832, 884, 'breaks it down', { size: 42, fill: C.rust }), 'tick', .6);
  shot(S('a1') - .25, 1, 0, 540, 320, 1.08, { d: .5 }); shot(S('a2') - .3, 1, 0, 540, 660, 1.05, { d: .6 });
}});
// ---------------- B1 LEBER ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'LIVER INJURY', build(g, A) {
  section(S('b1') - .1, 2, '02 · THE LIVER'); const t5 = vor('b1', 'five'), tL = vor('b1', 'liver'), tI = vor('b1', 'Iceland');
  zeig2(A, g, S('b1') - .25, p => Box(p, 60, 80, 960, 370, { title: 'CASE SERIES 2020', th: 44, tsize: 24 }), 'whoosh', .5); zeig2(A, g, tI, p => { StudyTag(p, 700, 158, 'Iceland + USA', { size: 26 }); }, 'tick', .6);
  [0, 1, 2, 3, 4].forEach(i => { const q = wr(g, p => Person(p, 140 + i * 100, 280, 1.35, C.red)); A.pop(q, t5 + i * .08, .25, 140 + i * 100, 280); }); sfx(t5 + .05, 'pop', .8); zeig2(A, g, t5, p => lab(p, 340, 402, '5 people', { size: 54, fill: C.red }), 'stamp', .7);
  zeig2(A, g, tL, p => { Liver(p, 830, 280, .8); Spark(p, 770, 260, 26); Spark(p, 860, 300, 22); lab(p, 830, 402, 'liver injury', { size: 40, fill: C.red }); }, 'pop', .8);
  const tB = vor('b2', 'bile'), tU = vor('b2', 'backs'), tC = vor('b2', 'itches'), tY = vor('b2', 'yellow');
  zeig2(A, g, S('b2') - .2, p => { Box(p, 60, 480, 960, 450, { title: 'BILE BACKS UP', th: 44, tsize: 24, tfill: C.rustD }); Liver(p, 330, 640, 1.15); }, 'whoosh', .5);
  zeig2(A, g, tB, p => { el('path', { d: 'M360,690 Q380,770 460,796 T560,866', fill: 'none', stroke: C.ink, 'stroke-width': 40, 'stroke-linecap': 'round' }, p); el('path', { d: 'M360,690 Q380,770 460,796 T560,866', fill: 'none', stroke: C.greenL, 'stroke-width': 30, 'stroke-linecap': 'round' }, p); T(p, 180, 800, 'bile', { size: 44, weight: 700, fill: C.green }); }, 'pop', .6);
  const st = el('path', { d: 'M360,690 Q380,770 456,796', fill: 'none', stroke: C.green, 'stroke-width': 28, 'stroke-linecap': 'round' }, g); A.draw(st, tU, .7); zeig2(A, g, tU, p => { el('path', { d: 'M468,762 L446,838', stroke: C.red, 'stroke-width': 13, 'stroke-linecap': 'round' }, p); T(p, 180, 850, 'stuck', { size: 44, weight: 700, fill: C.red }); }, 'whip', .8);
  zeig2(A, g, tC, p => { iconSkin(p, 780, 610, 1.05); [730, 790, 836].forEach(x => el('path', { d: `M${x},540 l-14,-26 M${x + 14},536 l-4,-28`, stroke: C.red, 'stroke-width': 6, 'stroke-linecap': 'round' }, p)); T(p, 880, 620, 'itch', { size: 46, weight: 700, fill: C.red }); }, 'tick', .7); zeig2(A, g, tY, p => { Eye(p, 780, 790, 1.05); lab(p, 808, 890, 'yellow skin and eyes', { size: 36, fill: '#8A6420' }); }, 'pop', .8);
  shot(S('b1') - .25, 0, 1, 540, 310, 1.07, { d: .5 }); shot(S('b2') - .3, 0, 1, 540, 640, 1.07, { d: .6 });
}});
// ---------------- B2 VERLAUF ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'HOW IT WENT', build(g, A) {
  const tW = vor('b3', 'two'), tF = vor('b3', 'four'), tN = vor('b3', 'normal'), tM = vor('b3', 'months');
  zeig2(A, g, S('b3') - .25, p => { Box(p, 60, 80, 960, 430, { title: 'TIMELINE · 5 PEOPLE', th: 44, tsize: 24 }); Arrow(p, 'M100,260 L985,260', { sw: 8, len: 26, w: 13 }); Kapsel(p, 124, 194, .62, 20); }, 'whoosh', .5);
  zeig2(A, g, tW, p => { el('rect', { x: 210, y: 236, width: 270, height: 48, rx: 8, fill: C.red, stroke: C.ink, 'stroke-width': 3 }, p); lab(p, 345, 212, 'symptoms start', { size: 36, fill: C.red }); lab(p, 345, 332, '2–12 weeks', { size: 42 }); }, 'stamp', .8);
  zeig2(A, g, tF, p => { for (let i = 0; i < 5; i++) Person(p, 130 + i * 74, 440, .95, i < 4 ? C.green : C.ink3); T(p, 490, 452, '4 of 5', { size: 48, weight: 700, fill: C.green }); }, 'pop', .8); zeig2(A, g, tN, p => { el('rect', { x: 560, y: 236, width: 370, height: 48, rx: 8, fill: C.green, stroke: C.ink, 'stroke-width': 3 }, p); lab(p, 745, 212, 'liver values normal', { size: 36, fill: C.green }); }, 'chime', .8); zeig2(A, g, tM, p => lab(p, 745, 332, 'after 1–5 months', { size: 42 }), 'tick', .6);
  const tI = vor('b4', 'India'), t3 = vor('b4', 'three'), tS = vor('b4', 'sick'), tD = vor('b4', 'died');
  zeig2(A, g, S('b4') - .2, p => Box(p, 60, 540, 960, 390, { title: 'CASE SERIES FROM INDIA · 8 PEOPLE', th: 44, tsize: 24, tfill: C.rustD }), 'whoosh', .5); const gr = G(g); for (let i = 0; i < 8; i++) Person(gr, 135 + (i % 4) * 100, 670 + Math.floor(i / 4) * 130, 1.15, C.ink3); A.fade(gr, tI, .3); sfx(tI, 'pop', .5);
  zeig2(A, g, t3, p => { for (let i = 0; i < 3; i++) Person(p, 135 + i * 100, 670, 1.15, C.red); }, 'stamp', .8); zeig2(A, g, tS, p => { Liver(p, 760, 690, .85, { fill: '#8C6B52' }); Spark(p, 700, 680, 22, C.ink2); lab(p, 760, 806, 'liver already sick', { size: 42 }); }, 'pop', .7); zeig2(A, g, tD, p => lab(p, 760, 872, '3 died of liver failure', { size: 44, fill: C.red }), 'stamp', .8);
  shot(S('b3') - .25, 1, 1, 540, 330, 1.06, { d: .5 }); shot(S('b4') - .3, 1, 1, 540, 640, 1.06, { d: .6 });
}});
// ---------------- C1 HORMONE ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'HORMONES', build(g, A) {
  section(S('c1') - .1, 3, '03 · HORMONES'); const tH = vor('c1', 'hints'), tO = vor('c1', 'hormones'), tT = vor('c1', 'thyroid');
  zeig2(A, g, S('c1') - .25, p => { Kapsel(p, 170, 230, 1.15, 14); }, 'whoosh', .5); zeig2(A, g, tH, p => { Arrow(p, 'M260,230 L440,230', { sw: 8, len: 26, w: 13, dash: '18 13', color: C.ink3 }); T(p, 350, 200, '?', { size: 90, weight: 700, anchor: 'middle', fill: C.rust }); }, 'tick', .6); zeig2(A, g, tO, p => lab(p, 230, 386, 'hints, not proof', { size: 38, fill: C.rust }), 'tick', .5); zeig2(A, g, tT, p => { Thyroid(p, 650, 220, 2); lab(p, 650, 386, 'thyroid', { size: 46 }); }, 'pop', .8);
  const tC = vor('c2', 'case'), tV = vor('c2', 'overactive'), tI = vor('c2', 'improved'), tS = vor('c2', 'stopping');
  zeig2(A, g, S('c2') - .2, p => Box(p, 60, 420, 960, 250, { title: 'A FEW CASE REPORTS', th: 40, tsize: 22 }), 'whoosh', .5); zeig2(A, g, tC, p => { [0, 1, 2].forEach(i => DocIcon(p, 130 + i * 44, 560 + i * 8, .85)); }, 'pop', .6); zeig2(A, g, tV, p => { Trend(p, 330, 550, 1, C.red, 2.3); T(p, 380, 545, 'overactive', { size: 46, weight: 700, fill: C.red }); T(p, 380, 592, 'thyroid', { size: 46, weight: 700, fill: C.red }); }, 'rise', .7); zeig2(A, g, tI, p => { Arrow(p, 'M620,556 L690,556', { sw: 7, len: 22, w: 11 }); T(p, 720, 545, 'better', { size: 46, weight: 700, fill: C.green }); }, 'chime', .7); zeig2(A, g, tS, p => T(p, 720, 592, 'after stopping', { size: 38, weight: 700, fill: C.ink2 }), 'tick', .5);
  const tD = vor('c3', 'Denmark'), tB = vor('c3', 'banned'); zeig2(A, g, S('c3') - .2, p => kasten(p, 60, 695, 960, 235), 'whoosh', .4); zeig2(A, g, tD, p => { el('rect', { x: 120, y: 736, width: 220, height: 154, fill: C.red, stroke: C.ink, 'stroke-width': 4 }, p); el('path', { d: 'M196,738 V888 M122,813 H338', stroke: WL, 'stroke-width': 24 }, p); T(p, 390, 800, 'Denmark 2023', { size: 60, weight: 700 }); }, 'pop', .8); zeig2(A, g, tB, p => { T(p, 390, 874, 'banned', { size: 72, weight: 700, fill: C.red }); Kapsel(p, 880, 812, .85, 20); el('circle', { cx: 880, cy: 812, r: 88, fill: 'none', stroke: C.red, 'stroke-width': 15 }, p); el('path', { d: 'M818,750 L942,874', stroke: C.red, 'stroke-width': 15 }, p); }, 'stamp', 1); shake(tB + .1, 5, .3);
  shot(S('c1') - .25, 0, 2, 540, 310, 1.08, { d: .5 }); shot(S('c2') - .3, 0, 2, 540, 480, 1.05, { d: .6 }); shot(S('c3') - .3, 0, 2, 540, 620, 1.05, { d: .6 });
}});
// ---------------- C2 WIRKT ES? ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'DOES IT WORK?', build(g, A) {
  section(S('d1') - .1, 4, '04 · DOES IT WORK?'); const tE = vor('d1', 'eight'), tS = vor('d1', 'stress'), tC = vor('d1', 'cortisol'), tL = vor('d1', 'little');
  zeig2(A, g, S('d1') - .25, p => { Box(p, 60, 80, 960, 430, { title: 'SHORT STUDIES', th: 44, tsize: 24 }); el('path', { d: 'M150,150 V440 H700', fill: 'none', stroke: C.ink, 'stroke-width': 5 }, p); T(p, 1000, 156, 'schematic', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 }); mono(p, 150, 476, 'start', { size: 24 }); }, 'whoosh', .5); zeig2(A, g, tE, p => { mono(p, 660, 476, '~8 weeks', { size: 26, fill: C.ink }); el('path', { d: 'M660,428 v24', stroke: C.ink, 'stroke-width': 5 }, p); }, 'tick', .6);
  [[tS, 200, 262, C.rust, 'stress'], [tC, 290, 344, C.blue, 'cortisol']].forEach(([t, a, b, c, n]) => { const q = el('path', { d: `M154,${a} C320,${a + 4} 480,${b - 8} 660,${b}`, fill: 'none', stroke: c, 'stroke-width': 10, 'stroke-linecap': 'round' }, g); A.draw(q, t, .8); zeig2(A, g, t, p => T(p, 690, b + 12, n, { size: 46, weight: 700, fill: c }), 'pop', .6); }); zeig2(A, g, tL, p => { Trend(p, 890, 250, -1, C.green, 2); lab(p, 890, 420, 'a little', { size: 56, fill: C.green }); }, 'chime', .7);
  const tH = vor('d2', 'short'), tW = vor('d2', 'weak'), tG = vor('d2', 'Long'), tM = vor('d2', 'missing');
  zeig2(A, g, S('d2') - .2, p => Box(p, 60, 540, 960, 390, { title: 'WHAT WE HAVE', th: 44, tsize: 24 }), 'whoosh', .5); zeig2(A, g, tH, p => { el('rect', { x: 100, y: 640, width: 130, height: 84, fill: C.ochreL, stroke: C.ink, 'stroke-width': 4 }, p); lab(p, 165, 694, 'weeks', { size: 36 }); }, 'pop', .7); zeig2(A, g, tW, p => Tag(p, 190, 778, 'partly weak', { size: 32, w: 200, fill: C.rust }), 'whip', .6); zeig2(A, g, tG, p => { el('rect', { x: 246, y: 640, width: 734, height: 84, fill: 'none', stroke: C.ink3, 'stroke-width': 5, 'stroke-dasharray': '18 13' }, p); lab(p, 613, 696, 'months and years', { size: 40, fill: C.ink2 }); }, 'tick', .6); popStamp(A, Stamp(g, 655, 826, 'LONG-TERM DATA MISSING', C.red, { size: 46, w: 640, rot: -3 }), tM, 655, 826, .9);
  shot(S('d1') - .25, 1, 2, 540, 330, 1.07, { d: .5 }); shot(S('d2') - .3, 1, 2, 540, 640, 1.07, { d: .6 });
}});
// ---------------- D1 OFFEN + GRUPPEN ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'WHAT WE DON’T KNOW', build(g, A) {
  section(S('e1') - .1, 5, '05 · WHAT WE DON’T KNOW'); const tC = vor('e1', 'case'), tP = vor('e1', 'prove'), tO = vor('e1', 'often'), tN = vor('e1', 'nobody');
  zeig2(A, g, S('e1') - .25, p => { Kapsel(p, 170, 210, 1.05, 14); Liver(p, 560, 210, .85); }, 'whoosh', .5); zeig2(A, g, tC, p => Arrow(p, 'M250,210 L420,210', { sw: 8, len: 26, w: 13, dash: '18 13', color: C.ink3 }), 'tick', .5); zeig2(A, g, tP, p => { T(p, 330, 186, '?', { size: 100, weight: 700, anchor: 'middle', fill: C.red }); lab(p, 370, 350, 'case reports: no proof', { size: 46, fill: C.red }); }, 'stamp', .8);
  zeig2(A, g, tO, p => { kasten(p, 740, 110, 280, 290); lab(p, 880, 164, 'how often?', { size: 42 }); }, 'pop', .6); zeig2(A, g, tN, p => { T(p, 880, 330, '?', { size: 180, weight: 700, anchor: 'middle', fill: C.rust }); mono(p, 880, 380, 'unknown', { size: 26 }); }, 'chime', .7);
  zeig2(A, g, S('e2') - .2, p => Box(p, 60, 440, 960, 490, { title: 'THE AGENCY ADVISES AGAINST IT FOR', th: 44, tsize: 26, tfill: C.rustD }), 'whoosh', .5);
  const bild = [['children', vor('e2', 'children'), p => { Body(p, 0, 26, .6, 0, C.rust); }], ['pregnancy', vor('e2', 'pregnancy'), p => { Person(p, 0, 0, 1.3, C.rust); el('circle', { cx: 0, cy: 30, r: 21, fill: C.rosaL, stroke: C.ink, 'stroke-width': 3 }, p); }], ['breastfeeding', vor('e2', 'breastfeeding'), p => { Person(p, -14, -6, 1.25, C.rust); Person(p, 40, 22, .62, C.ochre); }], ['liver disease', vor('e2', 'liver'), p => { Liver(p, -14, 0, .46); Spark(p, -28, -4, 16); }]];
  bild.forEach(([s, t, f], i) => zeig2(A, g, t, p => { const x = 300 + (i % 2) * 480, y = 580 + Math.floor(i / 2) * 208; f(G(p, { transform: `translate(${x - 130},${y})` })); T(p, x - 50, y + 14, s, { size: 42, weight: 700 }); Kreuz(p, x - 80, y + 52, 15, C.red, 8); }, 'stamp', .7));
  shot(S('e1') - .25, 0, 3, 540, 310, 1.07, { d: .5 }); shot(S('e2') - .3, 0, 3, 540, 640, 1.07, { d: .6 });
}});
// ---------------- D2 REMEMBER ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'REMEMBER', build(g, A) {
  section(S('f1') - .1, 6, '06 · REMEMBER'); const tN = vor('f1', 'Natural'), tO = vor('f1', 'not'), tL = vor('f1', 'Liver'), tU = vor('f1', 'unknown');
  zeig2(A, g, S('f1') - .25, p => Card(p, 70, 110, 940, 760, 'REMEMBER · ASHWAGANDHA', { th: 66, tsize: 36 }), 'stamp', .8);
  zeig2(A, g, tN, p => { Blatt(p, 200, 290, 1.25, -14); T(p, 330, 312, 'Natural', { size: 72, weight: 700, fill: C.green }); }, 'chime', .7); zeig2(A, g, tO, p => T(p, 580, 312, '≠ harmless', { size: 72, weight: 700, fill: C.red }), 'stamp', .9);
  zeig2(A, g, tL, p => { Liver(p, 205, 530, .72); T(p, 330, 520, 'Liver injuries reported', { size: 60, weight: 700 }); T(p, 332, 566, 'case reports, frequency unknown', { size: 26, font: F.mono, fill: C.ink2 }); }, 'pop', .8);
  zeig2(A, g, vor('f1', 'long-term'), p => { Calendar(p, 205, 760, 1.05, '?', 'years'); T(p, 330, 752, 'Long-term safety:', { size: 60, weight: 700 }); }, 'pop', .7); zeig2(A, g, tU, p => T(p, 330, 820, 'unknown', { size: 66, weight: 700, fill: C.red }), 'stamp', .8);
  [410, 640].forEach(y => { const l = el('line', { x1: 110, y1: y, x2: 970, y2: y, stroke: C.ink4, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, g); A.fade(l, S('f1'), .25); });
  shot(S('f1') - .25, 1, 3, 540, 490, 1.05, { d: .5 });
}});
// ---------------- E1 SOURCES ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'SOURCES', build(g, A) {
  zeig2(A, g, S('f2') - .3, p => { Kapsel(p, 220, 220, 1, 16); PowderTub(p, 440, 226, 1.05, '?'); Can(p, 660, 226, .95, '?'); }, 'pop', .7); zeig2(A, g, vor('f2', 'check'), p => { el('circle', { cx: 880, cy: 200, r: 62, fill: 'none', stroke: C.ink, 'stroke-width': 13 }, p); el('path', { d: 'M924,246 L972,300', stroke: C.ink, 'stroke-width': 18, 'stroke-linecap': 'round' }, p); T(p, 880, 232, '?', { size: 90, weight: 700, anchor: 'middle', fill: C.rust }); }, 'chime', .8);
  Quellen(g, A, S('f2') - .4, ['BfR 2024 · Communication 39/2024 (Germany)', 'Björnsson 2020 · Liver Int (5 cases)', 'Case series from India 2023 (8 cases)', 'BJPsych Open 2025 · stress, meta-analysis']);
  shot(S('f2') - .45, 0, 4, 540, 521, 1.0, { d: .5 });
}});
