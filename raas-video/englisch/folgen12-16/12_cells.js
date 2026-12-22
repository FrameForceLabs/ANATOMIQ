// Folge 12 (English): Gynecomastia. Schnitte liegen auf dem Takt (148 bpm).
window.HOOK = { l1: 'MAN GROWS !{BREAST TISSUE}?', l2: 'It comes down to a ratio' };
window.CTA = { head: 'NEXT VIDEO · YOU DECIDE', l1: 'Which side effect', l2: 'should we explain? !{↓ Comments}' };
window.KW = { phys: /^(breast|tissue|gland|muscle|skin|nipple|body|fat|Men|men)$/, drug: /^(testosterone|androgen|androgens|estrogen|steroids|steroid|aromatase|hormone)$/, warn: /^(not|Not|scars|rarely|hidden|gynecomastia|pseudogynecomastia)$/, evid: /^(percent|times|surveyed|reported|numbers|self-reported)$/ };
// Brust im Schnitt (seitlich): links Muskel, gelb Fett, rosa Drüse unter der Brustwarze
function BrustSchnitt(p, x, y, s = 1, { b = 40, druese = 0, still = false } = {}) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), o = { stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' };
  el('rect', { x: -160, y: -130, width: 56, height: 260, fill: C.rosa, ...o }, g);
  for (let i = 0; i < 7; i++) el('path', { d: `M-150,${-108 + i * 36} H-114`, stroke: C.rosaD, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  el('path', { d: `M-104,-130 C-20,-118 ${b},-72 ${b},0 C${b},72 -20,118 -104,130 Z`, fill: C.fat || '#EFD98F', ...o }, g);
  el('path', { d: `M-104,-130 C-20,-118 ${b},-72 ${b},0 C${b},72 -20,118 -104,130`, fill: 'none', stroke: C.beigeD, 'stroke-width': 9 }, g);
  el('ellipse', { cx: b + 7, cy: 0, rx: 10, ry: 15, fill: C.rosaD, ...o }, g);
  const d = G(g); el('ellipse', { cx: 0, cy: 0, rx: 44, ry: 62, fill: C.rosa, ...o }, d);
  [-38, -14, 14, 38].forEach(v => { el('path', { d: `M44,0 Q10,${v * .5} -18,${v}`, fill: 'none', stroke: C.rosaD, 'stroke-width': 5, 'stroke-linecap': 'round' }, d); el('circle', { cx: -20, cy: v, r: 8, fill: C.rosaD }, d); });
  g.druese = k => { d.setAttribute('opacity', k > .02 ? 1 : 0); d.setAttribute('transform', `translate(${b - 4},0) scale(${Math.max(k, .02).toFixed(3)}) translate(-44,0)`); }; g.druese(druese);
  return g;
}
// männlicher Oberkörper von vorn, schematisch
function Oberkoerper(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), o = { fill: C.beige, stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' };
  el('path', { d: 'M-44,-240 V-186 Q-60,-168 -130,-156 Q-196,-140 -206,-70 L-226,120 Q-228,150 -200,150 Q-178,150 -174,122 L-152,-10 L-140,90 Q-134,190 -140,250 H140 Q134,190 140,90 L152,-10 L174,122 Q178,150 200,150 Q228,150 226,120 L206,-70 Q196,-140 130,-156 Q60,-168 44,-186 V-240 Z', ...o }, g);
  el('path', { d: 'M-120,-20 Q-62,24 -4,-8 M120,-20 Q62,24 4,-8 M0,-120 V-8 M0,40 V200 M-60,74 H60 M-56,124 H56 M-118,-150 Q-60,-138 -14,-146 M118,-150 Q60,-138 14,-146', fill: 'none', stroke: C.ink3, 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  [-74, 74].forEach(v => el('circle', { cx: v, cy: -44, r: 8, fill: C.rosaD, stroke: C.ink, 'stroke-width': 2 }, g)); return g;
}
// ---------------- A1 HOOK ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'GYNECOMASTIA', build(g, A) {
  section(0, 0, 'GYNECOMASTIA'); sfx(0, 'boom', 1); shake(.03, 7, .45);
  wr(g, p => Oberkoerper(p, 540, 600, 1.18));
  const tM = vor('h1', 'male'), tB = vor('h1', 'breast');
  zeig2(A, g, Math.max(tM, .15), p => { TMol(p, 182, 470, 58); lab(p, 182, 574, 'testosterone', { size: 31, fill: C.rust }); });
  zeig2(A, g, tB, p => { [[453, 548], [627, 548]].forEach(([x, y]) => { el('circle', { cx: x, cy: y, r: 46, fill: C.rosa, stroke: C.red, 'stroke-width': 6 }, p); for (let i = 0; i < 8; i++) { const [a, b] = pol(x, y, i * 45, 30); el('path', { d: `M${x},${y} L${a},${b}`, stroke: C.rosaD, 'stroke-width': 4 }, p); el('circle', { cx: a, cy: b, r: 6, fill: C.rosaD }, p); } }); }, 'stamp', .9);
  zeig2(A, g, tB + .25, p => { el('path', { d: 'M664,522 L742,452 H770', fill: 'none', stroke: C.red, 'stroke-width': 4 }, p); lab(p, 850, 410, 'breast', { size: 38, fill: C.red }); lab(p, 850, 450, 'tissue?', { size: 38, fill: C.red }); }, 'tick', .5);
  const tG = vor('h2', 'gynecomastia'), tR = vor('h2', 'ratio');
  zeig2(A, g, tG, p => { Tag(p, 540, 880, 'GYNECOMASTIA', { size: 50, w: 420, fill: C.ink }); }, 'stamp', .8);
  const w = G(g); el('rect', { x: 706, y: 560, width: 268, height: 250, rx: 12, fill: WL, stroke: C.ink, 'stroke-width': 3 }, w); const sc = BalkenWaage(w, 840, 612, .42, 170); TMol(sc.L, 0, -40, 40); EMol(sc.R, 0, -40, 40); lab(w, 840, 780, 'a ratio', { size: 40, fill: C.rust });
  auf(A, w, tR - .1, 'chime', .8); A.add(t => sc.set(16 * eOut(P(t, tR + .15, .8))));
  shot(0, 0, 0, 540, 575, 1.14, { d: .01 }); shot(S('h2') - .2, 0, 0, 540, 590, 1.1, { d: .5 });
}});
// ---------------- A2 AROMATASE ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'AROMATASE', build(g, A) {
  section(S('a1') - .1, 1, '01 · AROMATASE'); const t0 = S('a1') - .25;
  zeig2(A, g, t0, p => { Body(p, 190, 280, 1.45, .5); }, 'whoosh', .5);
  zeig2(A, g, vor('a1', 'estrogen'), p => { EMol(p, 870, 260, 74); lab(p, 870, 396, 'estrogen', { size: 44, fill: '#8A6420' }); }, 'pop', .8);
  const tT = vor('a1', 'testosterone'), tMo = vor('a1', 'most');
  zeig2(A, g, tT, p => { TMol(p, 470, 260, 74); lab(p, 470, 396, 'testosterone', { size: 44, fill: C.rust }); }, 'stamp', .8);
  zeig2(A, g, tMo, p => { Arrow(p, 'M566,260 L770,260', { sw: 8, len: 26, w: 13 }); lab(p, 668, 230, 'most of it', { size: 32, fill: C.ink2 }); }, 'tick', .6);
  // a2: Enzym in Arbeit
  const t2 = S('a2') - .2, tA = vor('a2', 'aromatase');
  zeig2(A, g, t2, p => Box(p, 60, 460, 960, 470, { title: 'THE ENZYME', th: 44, tsize: 24 }), 'whoosh', .5);
  const e = G(g), e2 = G(e, { transform: 'translate(540,600) scale(-1,1)' }), en = Enzyme(e2, 0, 0, 74, ''); lab(e, 540, 722, 'aromatase', { size: 46, fill: C.green }); auf(A, e, tA, 'pop', .9);
  const fl = [0, 1, 2].map(() => [wr(g, p => TMol(p, 0, 0, 30)), wr(g, p => EMol(p, 0, 0, 30))]);
  A.add(t => { fl.forEach(([a, b], i) => { const u = ((t - tA - .3) / 1.8 + i / 3), k = u - Math.floor(u), on = t > tA + .3 && u >= i / 3; a.setAttribute('opacity', on && k < .5 ? 1 : 0); b.setAttribute('opacity', on && k >= .5 ? 1 : 0); a.setAttribute('transform', `translate(${lerp(150, 520, clamp(k * 2, 0, 1)).toFixed(1)},600)`); b.setAttribute('transform', `translate(${lerp(560, 930, clamp(k * 2 - 1, 0, 1)).toFixed(1)},600)`); }); en.setMouth && en.setMouth(18 + 16 * Math.abs(Math.sin((t - tA) * 5))); });
  [['fat', 230, p => BodyCell(p, 230, 810, 'fett', 1)], ['muscle', 540, p => iconMuscle(p, 540, 810, 1.1)], ['skin', 850, p => iconSkin(p, 850, 810, .85)]].forEach(([w, x, f]) => zeig2(A, g, vor('a2', w), p => { f(p); lab(p, x, 908, w, { size: 36 }); }, 'pop', .7));
  shot(S('a1') - .25, 1, 0, 540, 310, 1.08, { d: .5 }); shot(S('a2') - .3, 1, 0, 540, 640, 1.06, { d: .6 });
}});
// ---------------- B1 100 : 1 ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'ANDROGEN AND ESTROGEN', build(g, A) {
  const t0 = S('a3') - .25, tH = vor('a3', '100'), tE = vor('a3', 'estrogen');
  zeig2(A, g, t0, p => Box(p, 60, 80, 960, 400, { title: 'WHAT A MAN’S BODY MAKES', th: 44, tsize: 24 }), 'whoosh', .5);
  const m = []; for (let i = 0; i < 100; i++) { const q = G(g); TMol(q, 112 + (i % 20) * 36, 166 + Math.floor(i / 20) * 42, 15, { label: '' }); m.push(q); }
  A.add(t => { const k = Math.floor(100 * P(t, tH - .25, .9)); m.forEach((q, i) => q.setAttribute('opacity', i < k ? 1 : 0)); }); sfx(tH - .1, 'rise', .6);
  zeig2(A, g, tH, p => lab(p, 454, 428, '100 × androgen', { size: 50, fill: C.rust }), 'tick', .5);
  zeig2(A, g, tE, p => { EMol(p, 920, 250, 40); lab(p, 920, 428, '1 ×', { size: 50, fill: '#8A6420' }); lab(p, 920, 340, 'estrogen', { size: 32, fill: '#8A6420' }); }, 'chime', .7);
  const tO = vor('a4', 'outside'), tAr = vor('a4', 'aromatase'), tC = vor('a4', 'climbs'), tLot = vor('a4', 'androgen');
  zeig2(A, g, S('a4') - .2, p => Box(p, 60, 510, 960, 420, { title: 'ANDROGEN FROM OUTSIDE', th: 44, tsize: 24, tfill: C.rustD }), 'whoosh', .5);
  zeig2(A, g, tO, p => { Syringe(p, 165, 660, .8); Pill(p, 165, 770, .9); lab(p, 165, 868, 'from outside', { size: 30 }); }, 'pop', .7);
  const e = G(g), e2 = G(e, { transform: 'translate(430,680) scale(-1,1)' }); Enzyme(e2, 0, 0, 62, ''); lab(e, 430, 796, 'aromatase', { size: 34, fill: C.green }); auf(A, e, tAr, 'pop', .8);
  const fl = [0, 1, 2, 3].map(() => [wr(g, p => TMol(p, 0, 0, 20)), wr(g, p => EMol(p, 0, 0, 20))]);
  A.add(t => fl.forEach(([a, b], i) => { const u = (t - tAr) / 1.5 + i / 4, k = u - Math.floor(u), on = t > tAr + .1; a.setAttribute('opacity', on && k < .5 ? 1 : 0); b.setAttribute('opacity', on && k >= .5 ? 1 : 0); a.setAttribute('transform', `translate(${lerp(260, 412, clamp(k * 2, 0, 1)).toFixed(1)},680)`); b.setAttribute('transform', `translate(${lerp(450, 610, clamp(k * 2 - 1, 0, 1)).toFixed(1)},680)`); }));
  const ax = G(g); el('path', { d: 'M650,866 H990', stroke: C.ink, 'stroke-width': 4 }, ax); lab(ax, 735, 904, 'androgen', { size: 30, fill: C.rust }); lab(ax, 905, 904, 'estrogen', { size: 30, fill: '#8A6420' }); T(ax, 990, 588, 'not to scale', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 }); A.fade(ax, tLot, .3);
  riseBar(A, g, 735, 96, 864, 610, C.rust, tLot + .1, 1.1); riseBar(A, g, 905, 96, 864, 700, C.ochre, tC - .1, .9); sfx(tC, 'rise', .8);
  shot(S('a3') - .25, 0, 1, 540, 330, 1.07, { d: .5 }); shot(S('a4') - .3, 0, 1, 540, 640, 1.06, { d: .6 });
}});
// ---------------- B2 WAAGE ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'THE SCALE', build(g, A) {
  section(S('b1') - .1, 2, '02 · THE SCALE'); const tS = vor('b1', 'scale'), tH = vor('b1', 'androgens'), tD = vor('b1', 'estrogen'), tT = W('b2', 'tips') - .1;
  const w = G(g); const sc = BalkenWaage(w, 540, 170, 1.12, 230); auf(A, w, S('b1') - .2, 'whoosh', .5); sfx(tS, 'chime', .6);
  const L = G(sc.L); [[-34, -30], [34, -30], [0, -82]].forEach(([x, y]) => TMol(L, x, y, 32)); A.fade(L, tH, .25); sfx(tH + .05, 'pop', .7);
  const R = G(sc.R); [[-34, -30], [34, -30]].forEach(([x, y]) => EMol(R, x, y, 32)); A.fade(R, tD, .25); sfx(tD + .05, 'pop', .7);
  const R2 = G(sc.R); EMol(R2, 0, -82, 32); EMol(R2, 66, -82, 28); A.fade(R2, tT - .2, .2);
  zeig2(A, g, vor('b1', 'hold'), p => { lab(p, 150, 128, 'androgens', { size: 38, fill: C.rust }); lab(p, 150, 164, 'hold back', { size: 30, fill: C.ink2 }); }, 'tick', .5);
  zeig2(A, g, vor('b1', 'drives'), p => { lab(p, 930, 128, 'estrogen', { size: 38, fill: '#8A6420' }); lab(p, 930, 164, 'drives growth', { size: 30, fill: C.ink2 }); }, 'tick', .5);
  A.add(t => sc.set(-5 * P(t, tH, .5) + 5 * P(t, tD, .5) + 15 * eOut(P(t, tT, .9)) + .8 * Math.sin(t * 2.2))); sfx(tT + .1, 'whip', .7);
  // b2 / b3
  const t2 = vor('b2', 'firm'), t3 = S('b3') - .2, tN = vor('b3', 'not'), tP = vor('b3', 'pseudogynecomastia');
  zeig2(A, g, t2 - .5, p => { kasten(p, 60, 500, 468, 430); }, 'whoosh', .4);
  const b = G(g), bs = BrustSchnitt(b, 320, 670, 1.02, { b: 76 }); A.fade(b, t2 - .45, .3); A.add(t => bs.druese(eOut(P(t, t2, 1.1)))); sfx(t2 + .05, 'rise', .8);
  zeig2(A, g, vor('b2', 'gland'), p => { lab(p, 294, 860, 'gland tissue', { size: 44, fill: C.red }); mono(p, 294, 900, 'firm, under the nipple'); }, 'stamp', .7);
  popStamp(A, Stamp(g, 176, 548, 'NOT FAT', C.red, { size: 36, w: 200, rot: -5 }), tN, 176, 548, .8);
  zeig2(A, g, vor('b3', 'Fat'), p => { kasten(p, 552, 500, 468, 430); BrustSchnitt(p, 806, 670, 1.02, { b: 76 }); lab(p, 786, 860, 'only fat', { size: 44, fill: '#8A6420' }); }, 'whoosh', .6);
  zeig2(A, g, tP, p => mono(p, 786, 900, 'pseudogynecomastia', { size: 26, fill: C.ink }), 'tick', .7);
  shot(S('b1') - .25, 1, 1, 540, 330, 1.05, { d: .5 }); shot(S('b2') - .2, 1, 1, 540, 521, 1.0, { d: .6 });
}});
// ---------------- C1 BEFRAGUNG ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'WHAT SURVEYS SHOW', build(g, A) {
  section(S('c1') - .1, 3, '03 · WHAT SURVEYS SHOW'); const t0 = S('c1') - .25, t9 = vor('c1', '90'), t32 = vor('c1', '32');
  zeig2(A, g, t0, p => Box(p, 60, 80, 960, 450, { title: 'SURVEY · NORWAY · AT LEAST 1 YEAR OF STEROIDS', th: 44, tsize: 24 }), 'whoosh', .5);
  const gr = [], rot = []; for (let i = 0; i < 90; i++) { const x = 104 + (i % 15) * 43, y = 164 + Math.floor(i / 15) * 61; const a = G(g), b = G(g); Person(a, x, y, .5, C.ink3); Person(b, x, y, .5, C.red); gr.push(a); rot.push(b); }
  A.add(t => { const k = Math.floor(90 * P(t, t9, .8)), r = Math.floor(32 * P(t, t32, .7)); gr.forEach((q, i) => q.setAttribute('opacity', i < k && i >= r ? 1 : 0)); rot.forEach((q, i) => q.setAttribute('opacity', i < r ? 1 : 0)); }); sfx(t9 + .1, 'rise', .5);
  zeig2(A, g, t9 + .3, p => { lab(p, 880, 380, 'of 90', { size: 56, fill: C.ink2 }); }, 'tick', .5);
  zeig2(A, g, t32, p => { lab(p, 880, 310, '32', { size: 150, fill: C.red }); }, 'stamp', .9);
  zeig2(A, g, vor('c1', 'breast'), p => mono(p, 880, 440, 'breast growth', { size: 26, fill: C.red }), 'tick', .5);
  popStamp(A, Stamp(g, 390, 330, 'SELF-REPORTED', C.rust, { size: 60, w: 480, rot: -5 }), vor('c2', 'self-reported'), 390, 330, .9);
  zeig2(A, g, vor('c2', 'common'), p => Tag(p, 880, 494, 'how common? unclear', { size: 26, fill: WL, stroke: C.rust, color: C.rust }), 'pop', .6);
  const t3 = S('c3') - .2;
  zeig2(A, g, t3, p => { Box(p, 60, 560, 960, 372, { title: 'ONE CLINIC IN INDIA · STEROID USE FOUND', th: 44, tsize: 24 }); el('path', { d: 'M330,860 H970', stroke: C.ink, 'stroke-width': 4 }, p); }, 'whoosh', .5);
  zeig2(A, g, vor('c3', 'hidden'), p => { DocIcon(p, 180, 750, 1.15); T(p, 180, 790, '?', { size: 90, weight: 700, anchor: 'middle', fill: C.red }); mono(p, 180, 868, 'often hidden', { fill: C.ink }); }, 'whip', .6);
  const t4 = vor('c3', 'four'), t39 = vor('c3', '39');
  riseBar(A, g, 480, 150, 858, 836, C.ink3, t4, .4); zeig2(A, g, t4, p => { lab(p, 480, 818, '4%', { size: 62, fill: C.ink2 }); mono(p, 480, 902, 'routine records'); }, 'tick', .7);
  riseBar(A, g, 790, 150, 858, 643, C.red, t39, .7); zeig2(A, g, t39 + .1, p => { T(p, 878, 712, '39%', { size: 66, weight: 700, fill: C.red }); mono(p, 790, 902, 'targeted questions'); }, 'stamp', .9);
  shot(S('c1') - .25, 0, 2, 540, 330, 1.07, { d: .5 }); shot(S('c3') - .3, 0, 2, 540, 660, 1.05, { d: .6 });
}});
// ---------------- C2 GEHT ES WEG? ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'DOES IT GO AWAY?', build(g, A) {
  section(S('d1') - .1, 4, '04 · DOES IT GO AWAY?'); const tQ = vor('d1', 'away'), tSt = vor('d1', 'stop'), tN = W('d1', 'Not') - .15;
  zeig2(A, g, S('d1') - .25, p => BrustSchnitt(p, 320, 270, 1.15, { b: 76, druese: 1 }), 'whoosh', .6);
  zeig2(A, g, vor('d1', 'steroids'), p => { Syringe(p, 760, 230, 1); Pill(p, 850, 300, 1); lab(p, 810, 404, 'steroids', { size: 42 }); }, 'pop', .7);
  zeig2(A, g, tSt, p => Kreuz(p, 780, 262, 88), 'whip', .8);
  zeig2(A, g, tQ, p => T(p, 510, 312, '?', { size: 160, weight: 700, anchor: 'middle', fill: C.rust }), 'chime', .6);
  popStamp(A, Stamp(g, 500, 452, 'NOT ALWAYS', C.red, { size: 50, w: 340, rot: -4 }), tN, 500, 452, 1);
  // Zeitachse
  const tF = vor('d2', 'Fresh'), tSh = vor('d2', 'shrink'), tY = vor('d2', 'year'), tSc = vor('d2', 'scars'), tR = vor('d2', 'rarely');
  zeig2(A, g, tF - .05, p => { Arrow(p, 'M90,580 L990,580', { sw: 7, len: 26, w: 13 }); mono(p, 960, 556, 'time', { size: 24 }); }, 'whoosh', .5);
  zeig2(A, g, tY, p => { el('path', { d: 'M540,552 V608', stroke: C.rust, 'stroke-width': 8 }, p); lab(p, 540, 540, 'about 1 year', { size: 40, fill: C.rust }); el('path', { d: 'M540,630 V920', stroke: C.ink4, 'stroke-width': 3, 'stroke-dasharray': '10 9' }, p); }, 'tick', .8);
  const gew = (x, narbe) => { const q = G(g), i = G(q); el('circle', { cx: 0, cy: 0, r: 96, fill: narbe ? C.beige : C.rosaL, stroke: C.ink, 'stroke-width': 4 }, i); const r = RNG(narbe ? 4 : 9); if (narbe) for (let k = -5; k <= 5; k++) { const h = Math.sqrt(96 * 96 - (k * 16) ** 2) - 8; el('path', { d: `M${-h},${k * 16} Q${-h / 2},${k * 16 - 12} 0,${k * 16} T${h},${k * 16}`, fill: 'none', stroke: C.beigeD, 'stroke-width': 6 }, i); } for (let k = 0; k < (narbe ? 3 : 9); k++) { const [a, b] = pol(0, 0, k * (narbe ? 120 : 41), narbe ? 40 : 30 + 36 * r()); el('circle', { cx: a, cy: b, r: narbe ? 9 : 14, fill: C.rosa, stroke: C.rosaD, 'stroke-width': 4 }, i); } return [q, i]; };
  const [f, fi] = gew(290, false), [s, si] = gew(790, true); si.setAttribute('transform', 'translate(790,730)');
  A.fade(f, tF, .3); sfx(tF + .05, 'pop', .7); A.add(t => fi.setAttribute('transform', `translate(290,730) scale(${(1 - .45 * eOut(P(t, tSh, 1.4))).toFixed(3)})`));
  A.fade(s, tSc - .25, .3); sfx(tSc, 'stamp', .7);
  zeig2(A, g, tSh, p => { lab(p, 290, 880, 'fresh', { size: 40, fill: C.green }); mono(p, 290, 916, 'can shrink back', { size: 24 }); }, 'tick', .6);
  zeig2(A, g, tR, p => { lab(p, 790, 880, 'scarred', { size: 40, fill: C.red }); mono(p, 790, 916, 'rarely shrinks much', { size: 24 }); }, 'stamp', .6);
  shot(S('d1') - .25, 1, 2, 540, 330, 1.07, { d: .5 }); shot(S('d2') - .3, 1, 2, 540, 640, 1.05, { d: .6 });
}});
// ---------------- D1 OFFEN ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'WHAT WE DON’T KNOW', build(g, A) {
  const tS = vor('d3', 'steroids'), tN = vor('d3', 'no');
  zeig2(A, g, S('d3') - .25, p => Box(p, 60, 90, 960, 370, { title: 'AFTER STEROIDS: HOW OFTEN DOES IT STAY?', th: 44, tsize: 26 }), 'whoosh', .5);
  zeig2(A, g, S('d3') - .1, p => { el('rect', { x: 110, y: 200, width: 460, height: 90, rx: 10, fill: 'none', stroke: C.ink3, 'stroke-width': 5, 'stroke-dasharray': '16 12' }, p); mono(p, 130, 334, '0%', { size: 24 }); mono(p, 540, 334, '100%', { size: 24 }); }, 'tick', .5);
  zeig2(A, g, tS, p => T(p, 340, 278, '? %', { size: 96, weight: 700, anchor: 'middle', fill: C.rust }), 'pop', .8);
  popStamp(A, Stamp(g, 800, 270, 'NO SOLID\nNUMBERS', C.red, { size: 52, w: 330, h: 120, rot: -5, dy: -24 }), tN, 800, 270, .9);
  const tO = vor('d4', 'other'), tD = vor('d4', 'doctor');
  zeig2(A, g, S('d4') - .2, p => Box(p, 60, 490, 960, 440, { title: 'OTHER POSSIBLE CAUSES', th: 44, tsize: 26 }), 'whoosh', .5);
  [['puberty', 180, p => Body(p, 180, 640, .8, 0)], ['liver', 390, p => Liver(p, 390, 640, .62)], ['thyroid', 600, p => Thyroid(p, 600, 640, 1.1)]].forEach(([w, x, f], i) => zeig2(A, g, tO + i * .22, p => { f(p); lab(p, x, 780, w, { size: 36 }); }, 'pop', .6));
  zeig2(A, g, tD, p => { kasten(p, 730, 560, 260, 340, { stroke: C.green, 'stroke-width': 5 }); Arzt(p, 860, 680, 1.4); lab(p, 860, 800, 'Get it', { size: 44, fill: C.green }); lab(p, 860, 850, 'checked', { size: 44, fill: C.green }); }, 'chime', .8);
  zeig2(A, g, tD + .1, p => mono(p, 390, 866, 'and more: let a doctor find out', { size: 26 }), 'tick', .3);
  shot(S('d3') - .25, 0, 3, 540, 330, 1.07, { d: .5 }); shot(S('d4') - .3, 0, 3, 540, 640, 1.07, { d: .6 });
}});
// ---------------- D2 REMEMBER ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'REMEMBER', build(g, A) {
  section(S('e1') - .1, 5, '05 · REMEMBER'); const tR = vor('e1', 'ratio'), tY = vor('e1', 'year'), tA = vor('e1', 'rarely');
  zeig2(A, g, S('e1') - .25, p => Card(p, 70, 110, 940, 760, 'REMEMBER · BREAST TISSUE IN MEN', { th: 66, tsize: 36 }), 'stamp', .8);
  const w = G(g), sc = BalkenWaage(w, 250, 250, .62, 180); TMol(sc.L, 0, -40, 40); EMol(sc.R, -30, -36, 36); EMol(sc.R, 34, -36, 36); auf(A, w, tR - .35, 'pop', .7); A.add(t => sc.set(13 * eOut(P(t, tR, .8))));
  zeig2(A, g, tR, p => { T(p, 450, 320, 'The ratio counts', { size: 72, weight: 700 }); T(p, 452, 372, 'estrogen vs. androgen', { size: 27, font: F.mono, fill: C.ink2 }); }, 'chime', .8);
  const ln = el('line', { x1: 110, y1: 480, x2: 970, y2: 480, stroke: C.ink4, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, g); A.fade(ln, tY - .3, .25);
  zeig2(A, g, tY, p => { Calendar(p, 250, 660, 1.7, '1', 'year'); }, 'pop', .7);
  zeig2(A, g, tA, p => { T(p, 450, 640, 'After ~1 year:', { size: 56, weight: 700, fill: C.ink2 }); T(p, 450, 722, 'rarely goes away', { size: 72, weight: 700, fill: C.red }); T(p, 452, 772, 'on its own', { size: 27, font: F.mono, fill: C.ink2 }); }, 'stamp', .8);
  shot(S('e1') - .25, 1, 3, 540, 490, 1.05, { d: .5 });
}});
// ---------------- E1 SOURCES ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'SOURCES', build(g, A) {
  zeig2(A, g, vor('e2', 'gland'), p => { BrustSchnitt(p, 300, 214, .84, { b: 76, druese: 1 }); lab(p, 446, 226, 'gland', { size: 44, fill: C.red }); }, 'pop', .7);
  zeig2(A, g, vor('e2', 'fat'), p => { BrustSchnitt(p, 760, 214, .84, { b: 76 }); lab(p, 890, 226, 'fat', { size: 44, fill: '#8A6420' }); }, 'pop', .7);
  Quellen(g, A, S('e2') - .4, ['Singer-Granick 2009 · Eplasty (review)', 'Henriksen 2023 · Subst Abuse Treat Prev Policy', 'Beniwal 2023 · Indian J Plast Surg (74 patients)', 'Merck Manual, Professional Edition · Gynecomastia']);
  shot(S('e2') - .45, 0, 4, 540, 521, 1.0, { d: .5 });
}});
