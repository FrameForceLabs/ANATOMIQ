// Folge 13 (English): CK after training. Schnitte liegen auf dem Takt (148 bpm).
window.HOOK = { l1: '!{CK} TEN TIMES TOO HIGH?', l2: 'Normal after leg day, or dangerous?' };
window.CTA = { head: 'NEXT VIDEO · YOU DECIDE', l1: 'Which lab value', l2: 'should we explain? !{↓ Comments}' };
window.KW = { phys: /^(muscle|Muscle|muscles|fibers|blood|leg|kidney|urine|enzyme|energy|body)$/, drug: /^(CK|creatine|kinase)$/, warn: /^(not|No|no|leaky|serious|overstretch|disease|missing|scared)$/, evid: /^(review|study|guideline|percent|times|units|half)$/ };
const CKm = (p, x, y, s = 1) => { const q = G(p, { transform: `translate(${x},${y}) scale(${s})` }); el('circle', { cx: 0, cy: 0, r: 27, fill: C.green, stroke: C.ink, 'stroke-width': 3 }, q); T(q, 0, 10, 'CK', { size: 30, weight: 700, anchor: 'middle', fill: C.paper }); return q; };
// Kniebeuge von der Seite, set(0..1) = Tiefe; Ursprung am Fuß
function Kniebeuge(p, x, y, s = 1, col = C.ink2) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), l = { stroke: col, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' };
  el('path', { d: 'M-14,8 H44', ...l, 'stroke-width': 26 }, g); const leg = el('path', { ...l, 'stroke-width': 36, d: 'M0,0' }, g), qu = el('path', { stroke: C.red, 'stroke-width': 20, 'stroke-linecap': 'round', d: 'M0,0' }, g), rum = el('path', { ...l, 'stroke-width': 46, d: 'M0,0' }, g), kopf = el('circle', { r: 26, fill: col }, g), arm = el('path', { ...l, 'stroke-width': 18, d: 'M0,0' }, g), st = G(g);
  el('circle', { r: 56, fill: C.ink, stroke: C.paper, 'stroke-width': 3 }, st); el('circle', { r: 40, fill: 'none', stroke: C.ink4, 'stroke-width': 4 }, st); el('circle', { r: 10, fill: C.paper }, st);
  g.set = k => { const r = Math.PI / 180, a = 32 * k * r, b = 84 * k * r, c = (6 + 34 * k) * r, K = [100 * Math.sin(a), -100 * Math.cos(a)], H = [K[0] - 100 * Math.sin(b), K[1] - 100 * Math.cos(b)], S = [H[0] + 116 * Math.sin(c), H[1] - 116 * Math.cos(c)], f = v => v.map(z => z.toFixed(1)).join(',');
    leg.setAttribute('d', `M0,0 L${f(K)} L${f(H)}`); qu.setAttribute('d', `M${f([K[0] * .8 + H[0] * .2, K[1] * .8 + H[1] * .2 - 4])} L${f([K[0] * .2 + H[0] * .8, K[1] * .2 + H[1] * .8 - 4])}`); rum.setAttribute('d', `M${f(H)} L${f(S)}`); kopf.setAttribute('cx', (S[0] + 24).toFixed(1)); kopf.setAttribute('cy', (S[1] - 46).toFixed(1)); st.setAttribute('transform', `translate(${f([S[0] - 18, S[1] - 6])})`); arm.setAttribute('d', `M${f(S)} L${f([S[0] + 26, S[1] + 40])} L${f([S[0] - 14, S[1] - 2])}`); };
  g.set(0); return g;
}
// Muskelfaser mit Hülle; leck = gestrichelte Hülle
function Faser(p, x, y, w, h, { leck = false } = {}) {
  const g = G(p, { transform: `translate(${x},${y})` }); el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2.6, fill: C.rosa, stroke: 'none' }, g);
  const n = Math.round(w / 54); for (let i = 1; i < n; i++) el('path', { d: `M${-w / 2 + i * w / n},${-h / 2 + 12} V${h / 2 - 12}`, stroke: C.rosaD, 'stroke-width': 5, opacity: .7 }, g);
  el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2.6, fill: 'none', stroke: leck ? C.red : C.ink, 'stroke-width': leck ? 8 : 6, 'stroke-dasharray': leck ? '34 26' : 'none' }, g); return g;
}
function Pokal(p, x, y, s = 1) { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), o = { stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }; el('path', { d: 'M-50,-56 Q-92,-56 -84,-20 Q-76,10 -34,12 M50,-56 Q92,-56 84,-20 Q76,10 34,12', fill: 'none', stroke: C.ink, 'stroke-width': 9 }, g); el('path', { d: 'M-54,-72 H54 V-22 Q50,34 0,38 Q-50,34 -54,-22 Z', fill: C.ochre, ...o }, g); el('path', { d: 'M-10,36 H10 V62 H42 V80 H-42 V62 H-10 Z', fill: C.ochreL, ...o }, g); return g; }
const Blitz = (p, x, y, s = 1) => el('path', { d: 'M8,-60 L-30,10 H-4 L-14,60 L32,-14 H4 Z', transform: `translate(${x},${y}) scale(${s})`, fill: C.ochre, stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }, p);
// ---------------- A1 HOOK ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'CK VALUE', build(g, A) {
  section(0, 0, 'CK AFTER TRAINING'); sfx(0, 'boom', 1); shake(.03, 7, .45);
  const ls = LabSheet(wr(g, () => 0), 96, 340, 470, [{ name: 'CK' }, { name: 'ALT' }, { name: 'GGT' }], { title: 'LAB REPORT · BLOOD', rh: 96, fs: 46, ux: 250, vx: 90 }); ls.rows.forEach(z => z.val.setAttribute('font-size', 54));
  const t1 = Math.max(.35, vor('h1', 'ten')); ls.rows[0].val.textContent = '10 ×'; ls.rows[0].val.setAttribute('fill', C.red); A.fade(ls.rows[0].val, t1, .15); sfx(t1 + .05, 'stamp', .9);
  zeig2(A, g, t1, p => el('rect', { x: 100, y: ls.rows[0].y - 62, width: 462, height: 88, rx: 10, fill: 'none', stroke: C.red, 'stroke-width': 7 }, p), 'tick', .5);
  [1, 2].forEach(i => { ls.rows[i].val.textContent = 'ok'; ls.rows[i].val.setAttribute('fill', C.green); });
  const k = G(g), kb = Kniebeuge(k, 760, 700, 1.25); A.fade(k, .1, .2); A.add(t => kb.set(.5 - .5 * Math.cos(t * 2.55)));
  zeig2(A, g, vor('h1', 'leg'), p => lab(p, 780, 790, 'leg day', { size: 54, fill: C.red }), 'pop', .8);
  const tN = vor('h2', 'normal'), tA = vor('h2', 'not');
  zeig2(A, g, tN, p => { Tag(p, 320, 768, 'can be normal', { size: 44, w: 380, fill: C.green }); }, 'chime', .8);
  zeig2(A, g, tA, p => { Tag(p, 320, 856, 'but not always', { size: 44, w: 380, fill: C.red }); }, 'stamp', .8);
  shot(0, 0, 0, 540, 575, 1.12, { d: .01 }); shot(S('h2') - .2, 0, 0, 540, 600, 1.08, { d: .5 });
}});
// ---------------- A2 ENZYM + DEHNUNG ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'WHAT IS CK?', build(g, A) {
  section(S('a1') - .1, 1, '01 · HOW CK GETS OUT'); const tE = vor('a1', 'enzyme'), tR = vor('a1', 'recycle'), tN = vor('a1', 'energy');
  zeig2(A, g, S('a1') - .25, p => { Faser(p, 470, 260, 720, 210); lab(p, 470, 136, 'inside a muscle fiber', { size: 32, fill: C.ink2 }); }, 'whoosh', .5);
  const pos = [[210, 230], [330, 300], [450, 225], [570, 300], [700, 230]], ck = pos.map(([x, y], i) => { const q = G(g), i2 = G(q); CKm(i2, 0, 0, 1.25); A.fade(q, W('a1', 'CK') - .15 + i * .07, .2); return [i2, x, y, i]; });
  A.add(t => ck.forEach(([q, x, y, i]) => q.setAttribute('transform', `translate(${(x + 9 * Math.sin(t * 1.3 + i * 2)).toFixed(1)},${(y + 9 * Math.cos(t * 1.1 + i)).toFixed(1)})`))); sfx(W('a1', 'CK') - .1, 'pop', .8);
  zeig2(A, g, tE, p => lab(p, 470, 430, 'CK = creatine kinase, an enzyme', { size: 42, fill: C.green }), 'tick', .6);
  zeig2(A, g, tR, p => iconLoop(p, 930, 250, 1.35, C.green), 'whip', .5); zeig2(A, g, tN, p => { Token(p, 930, 250, 'ATP', { size: 32 }); lab(p, 930, 370, 'energy', { size: 34 }); }, 'chime', .7);
  // a2: Arm senkt Gewicht, Faser wird lang
  const tL = vor('a2', 'lower'), tS = vor('a2', 'stretches'), tO = vor('a2', 'overstretch');
  const am = G(g); kasten(am, 60, 480, 400, 450); const E0 = [200, 740], out = el('path', { d: '', fill: 'none', stroke: C.ink, 'stroke-width': 62, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, am), inn = el('path', { d: '', fill: 'none', stroke: C.beige, 'stroke-width': 54, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, am), bi = el('ellipse', { fill: C.rosa, stroke: C.ink, 'stroke-width': 3 }, am), db = G(am); iconDumbbell(db, 0, 0, 1.5);
  A.fade(am, S('a2') - .2, .25); sfx(S('a2') - .1, 'whoosh', .5);
  A.add(t => { const k = eOut(P(t, tL, 2.2)), w = lerp(-62, 48, k) * Math.PI / 180, H = [E0[0] + 160 * Math.cos(w), E0[1] + 160 * Math.sin(w)], d = `M200,560 L200,740 L${H[0].toFixed(1)},${H[1].toFixed(1)}`; out.setAttribute('d', d); inn.setAttribute('d', d); bi.setAttribute('cx', 214); bi.setAttribute('cy', 650); bi.setAttribute('rx', (30 - 11 * k).toFixed(1)); bi.setAttribute('ry', (52 + 26 * k).toFixed(1)); db.setAttribute('transform', `translate(${H[0].toFixed(1)},${H[1].toFixed(1)}) rotate(90)`); });
  zeig2(A, g, tL, p => { Arrow(p, 'M420,570 L420,720', { sw: 8, len: 26, w: 13, color: C.rust }); }, 'tick', .5);
  const fb = G(g); kasten(fb, 490, 480, 530, 450); lab(fb, 755, 542, 'the fiber', { size: 34, fill: C.ink2 }); A.fade(fb, vor('a2', 'muscle'), .25); const f = G(g), fi = G(f); Faser(fi, 0, 0, 300, 120); A.fade(f, vor('a2', 'muscle'), .25);
  A.add(t => fi.setAttribute('transform', `translate(755,680) scale(${(.85 + .33 * eOut(P(t, tS, .8)) + .32 * eOut(P(t, tO, .6))).toFixed(3)},${(1.1 - .2 * eOut(P(t, tS, .8)) - .15 * eOut(P(t, tO, .6))).toFixed(3)})`)); sfx(tS + .05, 'rise', .7);
  zeig2(A, g, tS, p => { Arrow(p, 'M690,800 L540,800', { sw: 7, len: 22, w: 11 }); Arrow(p, 'M820,800 L970,800', { sw: 7, len: 22, w: 11 }); lab(p, 755, 812, 'stretch', { size: 36 }); }, 'tick', .5);
  zeig2(A, g, tO, p => { [650, 755, 860].forEach(x => el('path', { d: `M${x - 12},636 L${x + 10},668 L${x - 10},692 L${x + 12},724`, fill: 'none', stroke: C.red, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p)); lab(p, 755, 890, 'overstretched', { size: 46, fill: C.red }); }, 'whip', .8);
  shot(S('a1') - .25, 1, 0, 540, 320, 1.06, { d: .5 }); shot(S('a2') - .3, 1, 0, 540, 650, 1.05, { d: .6 });
}});
// ---------------- B1 LECK + KURVE ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'CK LEAKS INTO THE BLOOD', build(g, A) {
  const tK = vor('a3', 'leaky'), tC = vor('a3', 'CK'), tB = vor('a3', 'blood');
  zeig2(A, g, S('a3') - .25, p => Faser(p, 540, 200, 800, 160), 'whoosh', .5);
  zeig2(A, g, tK, p => { Faser(p, 540, 200, 800, 160, { leck: true }); lab(p, 840, 108, 'leaky', { size: 42, fill: C.red }); }, 'whip', .8);
  zeig2(A, g, tC - .1, p => { Vessel(p, 100, 420, 880, 90, { wall: 16 }); }, 'tick', .4);
  const n = 11, ps = [...Array(n)].map((_, i) => { const q = G(g); CKm(q, 0, 0, .95); return [q, 190 + i * 70, i]; });
  A.add(t => ps.forEach(([q, x, i]) => { const k = eOut(P(t, tC + (i * 5 % n) * .13, 1.5)); q.setAttribute('transform', `translate(${(x + 60 * P(t, tC + 1.2, 4)).toFixed(1)},${lerp(205, 420, k).toFixed(1)})`); q.setAttribute('opacity', t > S('a3') - .1 ? 1 : 0); })); sfx(tC + .2, 'rise', .6);
  zeig2(A, g, tB, p => lab(p, 180, 350, 'blood', { size: 40, fill: C.red }), 'pop', .6);
  // Kurve
  const X = d => 160 + d * 115, tT = vor('a4', 'two'), tSo = vor('a4', 'soreness');
  zeig2(A, g, S('a4') - .2, p => { Box(p, 60, 500, 960, 430, { title: 'CK IN THE BLOOD', th: 42, tsize: 24 }); T(p, 1000, 584, 'schematic', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 }); el('path', { d: `M${X(0)},580 V850 H985`, fill: 'none', stroke: C.ink, 'stroke-width': 4 }, p); for (let d = 0; d <= 7; d++) mono(p, X(d), 882, d, { size: 24 }); mono(p, 560, 916, 'days after training', { size: 24 }); }, 'whoosh', .5);
  zeig2(A, g, tT, p => { el('rect', { x: X(2), y: 560, width: X(6) - X(2), height: 288, fill: C.ochreL, opacity: .75 }, p); lab(p, X(4), 604, 'peak: day 2 to 6', { size: 40, fill: C.rustD }); }, 'chime', .7);
  const c = el('path', { d: crPath([[X(0), 836], [X(1), 800], [X(2), 730], [X(3), 668], [X(4), 650], [X(5), 680], [X(6), 742], [X(7), 800]]), fill: 'none', stroke: C.green, 'stroke-width': 9, 'stroke-linecap': 'round' }, g); A.draw(c, S('a4') + .2, 1.8);
  zeig2(A, g, tSo, p => { Blitz(p, X(1.55), 700, .6); lab(p, X(.95), 640, 'soreness', { size: 32, fill: C.rust }); }, 'pop', .7);
  shot(S('a3') - .25, 0, 1, 540, 310, 1.06, { d: .5 }); shot(S('a4') - .3, 0, 1, 540, 640, 1.06, { d: .6 });
}});
// ---------------- B2 GEMESSEN ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'WHAT WAS MEASURED', build(g, A) {
  section(S('b1') - .1, 2, '02 · WHAT WAS MEASURED'); const t33 = vor('b1', '33'), tU = vor('b1', 'untrained');
  zeig2(A, g, S('b1') - .25, p => { Box(p, 60, 80, 960, 410, { title: 'REVIEW 2025 · UNTRAINED PEOPLE', th: 44, tsize: 24 }); el('path', { d: 'M330,430 H980', stroke: C.ink, 'stroke-width': 4 }, p); }, 'whoosh', .5);
  zeig2(A, g, tU, p => { Person(p, 190, 280, 1.8); mono(p, 190, 380, 'untrained', { size: 26 }); }, 'pop', .6);
  riseBar(A, g, 450, 130, 428, 419, C.ink2, tU + .2, .3); zeig2(A, g, tU + .2, p => { lab(p, 450, 400, '1 ×', { size: 44, fill: C.ink2 }); mono(p, 450, 466, 'before'); }, 'tick', .5);
  riseBar(A, g, 700, 130, 428, 142, C.red, t33, 1); sfx(t33, 'rise', .8); zeig2(A, g, t33 + .2, p => { T(p, 785, 240, 'up to', { size: 36, weight: 700, fill: C.ink2 }); T(p, 785, 330, '33 ×', { size: 96, weight: 700, fill: C.red }); mono(p, 700, 466, 'after exercise'); }, 'stamp', .9);
  const tH = vor('b2', 'half'), t2 = vor('b2', '2,000'), t4 = vor('b2', 'four');
  zeig2(A, g, S('b2') - .2, p => Box(p, 60, 520, 960, 410, { title: 'ONE STUDY · 203 PEOPLE', th: 44, tsize: 24 }), 'whoosh', .5);
  const a = [], b = []; for (let i = 0; i < 20; i++) { const x = 130 + (i % 10) * 62, y = 660 + Math.floor(i / 10) * 100, p = G(g), q = G(g); Person(p, x, y, .85, C.ink3); Person(q, x, y, .85, C.red); A.fade(p, S('b2') + .1, .25); a.push(p); b.push(q); }
  A.add(t => { const k = Math.floor(11 * P(t, tH, .6)); b.forEach((q, i) => q.setAttribute('opacity', i < k ? 1 : 0)); }); sfx(tH, 'rise', .7);
  zeig2(A, g, tH, p => lab(p, 409, 858, 'over half', { size: 52, fill: C.red }), 'stamp', .7);
  zeig2(A, g, t2, p => { lab(p, 868, 680, '> 2,000', { size: 72, fill: C.red }); lab(p, 868, 724, 'units per liter', { size: 32, fill: C.ink2 }); }, 'stamp', .8);
  zeig2(A, g, t4, p => Tag(p, 868, 810, 'after 4 days', { size: 34, w: 250 }), 'tick', .7);
  shot(S('b1') - .25, 1, 1, 540, 330, 1.07, { d: .5 }); shot(S('b2') - .3, 1, 1, 540, 650, 1.06, { d: .6 });
}});
// ---------------- C1 SPORTLER ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'ATHLETES', build(g, A) {
  const tA = vor('b3', 'athletes'), tU = vor('b3', 'upper'), tT = vor('b3', 'twice'), tM = vor('b3', 'moderately');
  zeig2(A, g, S('b3') - .25, p => { Box(p, 60, 80, 960, 440, { title: 'UPPER LIMIT OF THE NORMAL RANGE', th: 44, tsize: 24 }); el('path', { d: 'M120,440 H960', stroke: C.ink, 'stroke-width': 4 }, p); }, 'whoosh', .5);
  zeig2(A, g, tA, p => { Body(p, 700, 320, 1.0, 1, C.rust); lab(p, 800, 486, 'athletes', { size: 38 }); }, 'pop', .7);
  riseBar(A, g, 880, 120, 438, 200, C.rust, tU, .7); sfx(tU, 'rise', .6);
  zeig2(A, g, tT, p => lab(p, 880, 184, '≈ 2 ×', { size: 56, fill: C.rust }), 'stamp', .8);
  zeig2(A, g, tM - .3, p => { Body(p, 210, 320, 1.0, .1, C.ink2); lab(p, 310, 486, 'moderately active', { size: 38 }); }, 'pop', .7); riseBar(A, g, 390, 120, 438, 319, C.ink3, tM - .2, .5); zeig2(A, g, tM, p => lab(p, 390, 304, '1 ×', { size: 48, fill: C.ink2 }), 'tick', .5);
  const t7 = vor('b4', '728'), tG = vor('b4', 'Greek'), tE = vor('b4', 'everyone'), tN = vor('b4', 'not');
  zeig2(A, g, S('b4') - .2, p => Box(p, 60, 550, 960, 380, { title: 'JUST ONE STUDY', th: 44, tsize: 24, tfill: C.rustD }), 'whoosh', .5);
  zeig2(A, g, t7, p => { lab(p, 270, 740, '728', { size: 150, fill: C.rust }); }, 'stamp', .8); zeig2(A, g, tG, p => lab(p, 270, 806, 'Greek athletes', { size: 42 }), 'tick', .6);
  zeig2(A, g, tN, p => { Arrow(p, 'M450,720 L580,720', { sw: 7, len: 24, w: 12, dash: '16 12', color: C.ink3 }); }, 'whip', .5);
  zeig2(A, g, tE, p => { [C.blue, C.green, C.ochre, C.ink2].forEach((c, i) => Person(p, 660 + i * 88, 720, 1.05, c)); T(p, 792, 700, '?', { size: 150, weight: 700, anchor: 'middle', fill: C.red, halo: 10, haloColor: C.paper }); lab(p, 792, 816, 'true for everyone?', { size: 40, fill: C.red }); }, 'pop', .8);
  shot(S('b3') - .25, 0, 2, 540, 340, 1.06, { d: .5 }); shot(S('b4') - .3, 0, 2, 540, 660, 1.06, { d: .6 });
}});
// ---------------- C2 KEIN POKAL ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'NOT A SCORE', build(g, A) {
  section(S('c1') - .1, 3, '03 · NOT A SCORE'); const tH = vor('c1', 'higher'), tB = vor('c1', 'better'), tN = vor('c1', 'No');
  zeig2(A, g, tH - .1, p => { CKm(p, 250, 220, 2.2); Trend(p, 360, 220, 1, C.red, 2.4); }, 'pop', .7);
  zeig2(A, g, tB, p => { T(p, 540, 262, '=', { size: 130, weight: 700, anchor: 'middle', fill: C.ink2 }); Pokal(p, 780, 220, 1.15); lab(p, 780, 360, 'better workout?', { size: 34 }); }, 'chime', .7);
  zeig2(A, g, tN, p => Kreuz(p, 780, 216, 96, C.red, 16), 'stamp', 1); shake(tN + .05, 5, .3);
  const tL = vor('c2', 'lot'), tS = vor('c2', 'same'), tM = vor('c2', 'more');
  zeig2(A, g, S('c2') - .2, p => { Box(p, 60, 390, 960, 270, { title: 'SAME WORKOUT, DIFFERENT CK', th: 40, tsize: 22 }); T(p, 1000, 458, 'schematic', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 }); el('path', { d: 'M250,450 V626 H980', fill: 'none', stroke: C.ink, 'stroke-width': 4 }, p); }, 'whoosh', .5);
  const kv = (h, c, t) => { const q = el('path', { d: crPath([[256, 620], [380, 610 - h * .35], [520, 616 - h], [680, 614 - h * .7], [840, 618 - h * .25], [970, 620]]), fill: 'none', stroke: c, 'stroke-width': 8, 'stroke-linecap': 'round' }, g); A.draw(q, t, .8); };
  kv(60, C.ink3, tL); kv(105, C.ochre, tS); kv(150, C.red, tM); sfx(tL + .05, 'tick', .6); sfx(tM + .05, 'rise', .7);
  zeig2(A, g, tL, p => { Person(p, 150, 520, 1.25, C.ink3); }, 'pop', .5); zeig2(A, g, tM, p => { Person(p, 150, 520, 1.25, C.red); mono(p, 150, 606, 'reacts more', { size: 22, fill: C.red }); }, 'pop', .7);
  const tA = vor('c3', 'adapts'), tR = vor('c3', 'smaller'), tP = vor('c3', 'progress');
  zeig2(A, g, S('c3') - .2, p => { Box(p, 60, 684, 960, 246, { title: 'WORKOUT AFTER WORKOUT', th: 40, tsize: 22 }); el('path', { d: 'M110,880 H620', stroke: C.ink, 'stroke-width': 4 }, p); T(p, 600, 756, 'schematic', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 }); }, 'whoosh', .5);
  [[180, 120, S('c3')], [360, 70, tA], [540, 34, tR]].forEach(([x, h, t], i) => { riseBar(A, g, x, 100, 878, 878 - h, C.green, t, .4); zeig2(A, g, t, p => mono(p, x, 912, ['1st', '2nd', '3rd'][i], { size: 24 }), 'tick', .6); });
  zeig2(A, g, vor('c3', 'measure'), p => { lab(p, 820, 806, 'not a measure', { size: 44, fill: C.red }); lab(p, 820, 856, 'of progress', { size: 44, fill: C.red }); }, 'stamp', .8);
  shot(S('c1') - .25, 1, 2, 540, 310, 1.08, { d: .5 }); shot(S('c2') - .3, 1, 2, 540, 480, 1.05, { d: .6 }); shot(S('c3') - .3, 1, 2, 540, 660, 1.05, { d: .6 });
}});
// ---------------- D1 GRENZE ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'WHEN IT GETS SERIOUS', build(g, A) {
  section(S('d1') - .1, 4, '04 · WHEN IT GETS SERIOUS'); const tS = vor('d1', 'serious'), tN = vor('d1', 'no'), tC = vor('d1', 'cutoff');
  zeig2(A, g, S('d1') - .25, p => { Arrow(p, 'M90,300 L990,300', { sw: 10, len: 30, w: 15 }); lab(p, 160, 356, 'normal', { size: 34, fill: C.green }); lab(p, 900, 356, 'very high', { size: 34, fill: C.red }); CKm(p, 130, 200, 1.7); }, 'whoosh', .6);
  zeig2(A, g, tS, p => T(p, 540, 268, '?', { size: 170, weight: 700, anchor: 'middle', fill: C.red }), 'stamp', .8);
  zeig2(A, g, tN, p => { [340, 440, 640, 740].forEach(x => el('path', { d: `M${x},170 V336`, stroke: C.ink3, 'stroke-width': 6, 'stroke-dasharray': '14 12' }, p)); }, 'tick', .6);
  zeig2(A, g, tC, p => lab(p, 540, 446, 'no single cutoff', { size: 60, fill: C.rust }), 'chime', .7);
  const tU = vor('d2', 'US'), t5 = vor('d2', '50'), tG = vor('d2', 'guide', 1), tA = vor('d2', 'active');
  zeig2(A, g, S('d2') - .2, p => { Box(p, 60, 500, 960, 430, { title: 'US MILITARY GUIDELINE 2025', th: 44, tsize: 24 }); }, 'whoosh', .5);
  zeig2(A, g, tU, p => DocIcon(p, 180, 690, 1.5), 'pop', .6);
  zeig2(A, g, t5, p => { lab(p, 600, 740, '50 ×', { size: 190, fill: C.red }); lab(p, 600, 800, 'the normal limit', { size: 40, fill: C.ink2 }); }, 'stamp', .9);
  zeig2(A, g, tG, p => Tag(p, 600, 876, 'a guide, for active people', { size: 34, w: 440, fill: C.rust }), 'tick', .7);
  zeig2(A, g, tA, p => { Body(p, 915, 720, 1.05, .8, C.ink2); }, 'pop', .7);
  shot(S('d1') - .25, 0, 3, 540, 330, 1.07, { d: .5 }); shot(S('d2') - .3, 0, 3, 540, 640, 1.07, { d: .6 });
}});
// ---------------- D2 WARNZEICHEN ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'WARNING SIGNS', build(g, A) {
  const tS = vor('d3', 'Symptoms'), tK = vor('d3', 'kidney'), tC = vor('d3', 'Cola'), tW = vor('d3', 'warning'), tM = vor('d3', 'missing');
  zeig2(A, g, S('d3') - .25, p => kasten(p, 60, 90, 465, 280), 'whoosh', .4); zeig2(A, g, Math.max(tS, S('d3') - .2), p => { Body(p, 150, 226, .9, .4); Blitz(p, 236, 180, .75); lab(p, 390, 230, 'symptoms', { size: 42 }); mono(p, 390, 274, 'pain, weakness', { size: 22 }); }, 'pop', .7);
  zeig2(A, g, tK, p => { kasten(p, 555, 90, 465, 280); Kidney(p, 660, 228, .76); lab(p, 912, 230, 'kidney', { size: 42 }); lab(p, 912, 276, 'values', { size: 42 }); }, 'pop', .7);
  const col = ['#F2E6B0', '#E3C25A', '#A8702A', '#4A2414'];
  zeig2(A, g, tC - .1, p => { Box(p, 60, 400, 960, 260, { title: 'URINE COLOR', th: 40, tsize: 22 }); col.forEach((c, i) => UrineCup(p, 150 + i * 150, 546, 1.1, c)); }, 'whoosh', .6);
  zeig2(A, g, tW, p => { el('rect', { x: 530, y: 462, width: 140, height: 168, rx: 12, fill: 'none', stroke: C.red, 'stroke-width': 8 }, p); lab(p, 850, 530, 'warning', { size: 50, fill: C.red }); lab(p, 850, 580, 'sign', { size: 50, fill: C.red }); }, 'stamp', .9);
  zeig2(A, g, tM, p => Tag(p, 850, 628, 'often missing', { size: 32, w: 240, fill: C.rust }), 'whip', .7);
  const tD = vor('d4', 'disease'), tA = vor('d4', 'doctor');
  zeig2(A, g, S('d4') - .2, p => { kasten(p, 60, 690, 560, 240); iconMuscle(p, 200, 800, 1.25); T(p, 200, 830, '?', { size: 100, weight: 700, anchor: 'middle', fill: C.red }); }, 'whoosh', .5);
  zeig2(A, g, tD, p => { lab(p, 460, 790, 'muscle', { size: 42, fill: C.red }); lab(p, 460, 836, 'disease?', { size: 42, fill: C.red }); }, 'stamp', .7);
  zeig2(A, g, tA, p => { kasten(p, 645, 690, 375, 240, { stroke: C.green, 'stroke-width': 5 }); Arzt(p, 745, 822, 1.35); lab(p, 900, 800, 'Let a', { size: 40, fill: C.green }); lab(p, 900, 846, 'doctor judge', { size: 36, fill: C.green }); }, 'chime', .8);
  shot(S('d3') - .25, 1, 3, 540, 380, 1.06, { d: .5 }); shot(S('d4') - .3, 1, 3, 540, 650, 1.05, { d: .6 });
}});
// ---------------- E1 REMEMBER ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'REMEMBER', build(g, A) {
  section(S('e1') - .1, 5, '05 · REMEMBER'); const tO = vor('e1', 'often'), tT = vor('e1', 'Timing'), tW = vor('e1', 'workout'), tS = vor('e1', 'symptoms');
  zeig2(A, g, S('e1') - .25, p => Card(p, 70, 110, 940, 760, 'REMEMBER · HIGH CK AFTER TRAINING', { th: 66, tsize: 36 }), 'stamp', .8);
  zeig2(A, g, vor('e1', 'CK'), p => { CKm(p, 210, 300, 2.2); Trend(p, 310, 300, 1, C.red, 2.2); }, 'pop', .6);
  zeig2(A, g, tO, p => { T(p, 400, 326, 'often harmless', { size: 84, weight: 700, fill: C.green }); T(p, 402, 374, 'but not always', { size: 27, font: F.mono, fill: C.ink2 }); }, 'chime', .8);
  const ln = el('line', { x1: 110, y1: 440, x2: 970, y2: 440, stroke: C.ink4, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, g); A.fade(ln, tT - .2, .25);
  zeig2(A, g, tT, p => { Calendar(p, 230, 620, 1.35, '2–6', 'days'); lab(p, 230, 790, 'timing', { size: 50 }); }, 'pop', .7);
  zeig2(A, g, tW, p => { const k = Kniebeuge(p, 520, 692, .66); k.set(.9); lab(p, 540, 790, 'workout', { size: 50 }); }, 'pop', .7);
  zeig2(A, g, tS, p => { Blitz(p, 850, 620, 1.35); lab(p, 850, 790, 'symptoms', { size: 50 }); }, 'pop', .7);
  shot(S('e1') - .25, 0, 4, 540, 490, 1.05, { d: .5 });
}});
// ---------------- E2 SOURCES ----------------
CELLS.push({ c: 1, r: 4, code: 'E2', title: 'SOURCES', build(g, A) {
  zeig2(A, g, S('e2') - .3, p => { const l = LabSheet(p, 200, 104, 420, [{ name: 'CK' }, { name: 'ALT' }], { title: 'LAB REPORT', rh: 76, fs: 38, ux: 210, vx: 90 }); l.rows.forEach(z => z.val.setAttribute('font-size', 44)); l.rows[0].val.textContent = 'high'; l.rows[0].val.setAttribute('fill', C.red); l.rows[1].val.textContent = 'high'; l.rows[1].val.setAttribute('fill', C.red); }, 'whoosh', .5);
  zeig2(A, g, vor('e2', 'scared'), p => { Person(p, 790, 234, 1.6); T(p, 890, 230, '?!', { size: 110, weight: 700, anchor: 'middle', fill: C.red }); }, 'whip', .8);
  Quellen(g, A, S('e2') - .4, ['Radišić Biljak 2025 · Biochem Med (review)', 'Mougios 2007 · Br J Sports Med (728 athletes)', 'CHAMP 2025 · US guideline, exertional rhabdo', 'Scalco 2016 · BMJ Open Sport Exerc Med (review)']);
  shot(S('e2') - .45, 1, 4, 540, 521, 1.0, { d: .5 });
}});
