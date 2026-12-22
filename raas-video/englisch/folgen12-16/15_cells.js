// Folge 15 (English): Muscle soreness. Schnitte liegen auf dem Takt (148 bpm).
window.HOOK = { l1: 'SORE !{TWO DAYS} LATER?', l2: 'It’s not lactic acid' };
window.CTA = { head: 'NEXT VIDEO · YOU DECIDE', l1: 'Which gym myth', l2: 'should we check? !{↓ Comments}' };
window.KW = { phys: /^(muscle|muscles|Muscle|Soreness|soreness|sarcomeres|cells|fibers|leg|Leg|nerve|nerves)$/, drug: /^(lactic|acid|lactate|growth|factors)$/, warn: /^(not|hurt|hurts|sore|pain|oversensitive|damage|tears|unclear|myth|unevenly)$/, evid: /^(experiment|1983|rats|hours|days|week|humans)$/ };
const Blitz = (p, x, y, s = 1) => el('path', { d: 'M8,-60 L-30,10 H-4 L-14,60 L32,-14 H4 Z', transform: `translate(${x},${y}) scale(${s})`, fill: C.ochre, stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }, p);
const LA = (p, x, y, s = 1) => { const q = G(p, { transform: `translate(${x},${y}) scale(${s})` }); el('circle', { cx: 0, cy: 0, r: 27, fill: C.blue, stroke: C.ink, 'stroke-width': 3 }, q); T(q, 0, 10, 'LA', { size: 28, weight: 700, anchor: 'middle', fill: C.paper }); return q; };
// Bein von vorn mit Oberschenkelmuskel
function Bein(p, x, y, s = 1) { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), o = { stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' };
  el('path', { d: 'M-82,-220 Q-96,-90 -56,10 Q-50,40 -56,70 Q-66,130 -34,220 L-40,250 H48 L34,220 Q62,130 52,70 Q48,40 54,10 Q90,-90 82,-220 Z', fill: C.beige, ...o }, g);
  g.mus = [el('path', { d: 'M-66,-206 Q-82,-90 -40,-6 Q-24,-60 -22,-206 Z', fill: C.rosa, ...o }, g), el('path', { d: 'M-16,-206 Q-24,-80 0,2 Q24,-80 16,-206 Z', fill: C.rosa, ...o }, g), el('path', { d: 'M66,-206 Q82,-90 40,-6 Q24,-60 22,-206 Z', fill: C.rosa, ...o }, g)];
  el('ellipse', { cx: 0, cy: 34, rx: 28, ry: 24, fill: WL, ...o }, g); return g; }
// Läufer, Ursprung = Boden; set(Phase)
function Laeufer(p, x, y, s = 1, col = C.ink2) { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), l = { stroke: col, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, a = el('path', { ...l, 'stroke-width': 22, opacity: .55, d: 'M0,0' }, g), b = el('path', { ...l, 'stroke-width': 24, d: 'M0,0' }, g); el('path', { d: 'M0,-108 L14,-186', ...l, 'stroke-width': 34 }, g); el('circle', { cx: 28, cy: -226, r: 24, fill: col }, g); const c = el('path', { ...l, 'stroke-width': 15, d: 'M0,0' }, g), e = el('path', { ...l, 'stroke-width': 15, opacity: .55, d: 'M0,0' }, g);
  const bein = u => { const h = .62 * Math.sin(u), k = h - .25 - .75 * Math.max(0, Math.cos(u)), K = [58 * Math.sin(h), -108 + 58 * Math.cos(h)], F = [K[0] + 58 * Math.sin(k), K[1] + 54 * Math.cos(k)]; return `M0,-108 L${K[0].toFixed(1)},${K[1].toFixed(1)} L${F[0].toFixed(1)},${F[1].toFixed(1)} l16,0`; }, arm = u => { const h = .7 * Math.sin(u), E = [14 + 42 * Math.sin(h), -178 + 42 * Math.cos(h)]; return `M14,-178 L${E[0].toFixed(1)},${E[1].toFixed(1)} L${(E[0] + 34).toFixed(1)},${(E[1] - 22).toFixed(1)}`; };
  g.set = u => { b.setAttribute('d', bein(u)); a.setAttribute('d', bein(u + Math.PI)); c.setAttribute('d', arm(u + Math.PI)); e.setAttribute('d', arm(u)); }; g.set(.8); return g; }
// Sarkomer-Kette: br = Breiten; rot ab überdehnt
function Kette(p, x, y, h, n) { const g = G(p, { transform: `translate(${x},${y})` }), t = [...Array(n)].map(() => { const q = G(g); return { q, bg: el('rect', { y: -h / 2, height: h, fill: C.rosaL, stroke: C.ink, 'stroke-width': 4 }, q), l: el('path', { fill: 'none', stroke: C.blue, 'stroke-width': 5 }, q), m: el('path', { fill: 'none', stroke: C.rust, 'stroke-width': 11, 'stroke-linecap': 'round' }, q) }; });
  g.set = br => { let a = -br.reduce((u, v) => u + v, 0) / 2; br.forEach((w, i) => { const z = t[i], m = a + w / 2, dy = [-h * .28, 0, h * .28]; z.bg.setAttribute('x', a); z.bg.setAttribute('width', w); z.bg.setAttribute('fill', w > 170 ? '#F0B9AC' : C.rosaL); z.l.setAttribute('d', dy.map(d => `M${a},${d - 9} h54 M${a},${d + 9} h54 M${a + w},${d - 9} h-54 M${a + w},${d + 9} h-54`).join(' ')); z.m.setAttribute('d', dy.map(d => `M${m - 34},${d} h68`).join(' ')); a += w; }); }; return g; }
// ---------------- A1 HOOK ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'MUSCLE SORENESS', build(g, A) {
  section(0, 0, 'MUSCLE SORENESS'); sfx(0, 'boom', 1); shake(.03, 7, .45); const tT = vor('h1', 'two'), tN = vor('h1', 'now');
  const b = Bein(g, 300, 600, 1.12); A.add(t => { const k = clamp((t - tN) * 4, 0, 1); b.mus.forEach(m => m.setAttribute('fill', k > .5 ? C.red : C.rosa)); });
  zeig2(A, g, .15, p => { Calendar(p, 640, 440, 1.35, 'MON', 'leg day'); }, 'pop', .7); zeig2(A, g, tT, p => { Arrow(p, 'M730,440 L790,440', { sw: 8, len: 24, w: 12 }); Calendar(p, 880, 440, 1.35, 'WED', 'today'); }, 'pop', .8);
  zeig2(A, g, tN, p => { [[190, 420], [424, 470], [186, 560]].forEach(([x, y]) => Blitz(p, x, y, .95)); lab(p, 880, 600, 'ouch!', { size: 72, fill: C.red }); }, 'whip', 1); shake(tN + .1, 6, .35);
  const tO = vor('h2', 'not'), tL = vor('h2', 'lactic');
  zeig2(A, g, tL, p => { LA(p, 660, 730, 1.9); T(p, 730, 748, 'lactic acid', { size: 52, weight: 700, fill: C.blue }); }, 'pop', .8); zeig2(A, g, WE('h2', 'lactic') + .1, p => Kreuz(p, 660, 730, 62, C.red, 14), 'stamp', 1);
  shot(0, 0, 0, 540, 575, 1.12, { d: .01 }); shot(S('h2') - .2, 0, 0, 540, 600, 1.08, { d: .5 });
}});
// ---------------- A2 MYTHOS ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'THE MYTH', build(g, A) {
  section(S('a1') - .1, 1, '01 · THE LACTIC ACID MYTH'); const tM = vor('a1', 'myth'), tL = vor('a1', 'lactic'), tS = vor('a1', 'stuck'), tO = vor('a1', 'sore');
  zeig2(A, g, S('a1') - .25, p => iconMuscle(p, 540, 270, 4), 'whoosh', .5); popStamp(A, Stamp(g, 200, 150, 'MYTH', C.red, { size: 54, w: 230, rot: -6 }), tM, 200, 150, .9);
  const ps = [...Array(9)].map((_, i) => { const q = G(g); LA(q, 0, 0, .95); A.fade(q, tL + i * .06, .2); return [q, 330 + (i % 5) * 105, 245 + Math.floor(i / 5) * 62 + (i % 2) * 12, i]; }); sfx(tL + .1, 'pop', .7); A.add(t => ps.forEach(([q, x, y, i]) => { const k = 1 - .8 * P(t, tS, .3); q.setAttribute('transform', `translate(${(x + 14 * k * Math.sin(t * 2 + i)).toFixed(1)},${(y + 12 * k * Math.cos(t * 1.7 + i * 2)).toFixed(1)})`); }));
  zeig2(A, g, tO, p => { Blitz(p, 880, 170, .9); lab(p, 540, 420, 'stuck in the muscle?', { size: 42, fill: C.ink2 }); }, 'whip', .6);
  const X = h => 130 + h * 12, tG = vor('a2', 'gone'), tP = vor('a2', 'pain'), tLa = vor('a2', 'lactate');
  zeig2(A, g, S('a2') - .2, p => { Box(p, 60, 470, 960, 460, { title: 'AFTER THE WORKOUT', th: 44, tsize: 24 }); T(p, 1000, 556, 'schematic', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 }); el('path', { d: `M130,550 V850 H1000`, fill: 'none', stroke: C.ink, 'stroke-width': 5 }, p); [[0, 'workout'], [24, 'day 1'], [48, 'day 2'], [68, 'day 3']].forEach(([h, s], i) => mono(p, X(h) + (i ? 0 : 20), 890, s, { size: 24 })); }, 'whoosh', .5);
  const c1 = el('path', { d: `M130,846 L142,590 C156,700 172,836 210,846`, fill: 'none', stroke: C.blue, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); A.draw(c1, tLa, .7); zeig2(A, g, tLa + .1, p => T(p, 168, 604, 'lactate', { size: 42, weight: 700, fill: C.blue }), 'tick', .6);
  zeig2(A, g, tG, p => { Arrow(p, 'M300,760 L226,826', { sw: 6, len: 20, w: 10, color: C.blue }); T(p, 296, 746, 'gone', { size: 46, weight: 700, fill: C.blue }); }, 'whip', .7);
  const c2 = el('path', { d: crPath([[X(16), 846], [X(24), 800], [X(36), 690], [X(48), 634], [X(60), 672], [X(71), 750]]), fill: 'none', stroke: C.red, 'stroke-width': 10, 'stroke-linecap': 'round' }, g); A.draw(c2, tP, .8); zeig2(A, g, tP, p => lab(p, X(48), 606, 'pain', { size: 48, fill: C.red }), 'stamp', .7);
  shot(S('a1') - .25, 1, 0, 540, 310, 1.07, { d: .5 }); shot(S('a2') - .3, 1, 0, 540, 640, 1.06, { d: .6 });
}});
// ---------------- B1 VERSUCH 1983 ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'THE 1983 EXPERIMENT', build(g, A) {
  const halb = (y, id, berg, w0, wL, wS, txt) => { const f = G(g); Box(f, 60, y, 960, 410, { title: txt, th: 44, tsize: 24, tfill: berg ? C.rustD : C.ink }); el('path', { d: berg ? `M90,${y + 170} L560,${y + 372} L90,${y + 372} Z` : `M90,${y + 340} H560 V${y + 372} H90 Z`, fill: C.beigeD, stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }, f); A.fade(f, S(id) - .2, .25); sfx(S(id) - .1, 'whoosh', .5);
    const r = G(g), r2 = G(r), l = Laeufer(r2, 0, 0, berg ? .78 : .92, berg ? C.rust : C.ink2); A.fade(r, w0, .25); sfx(w0 + .05, 'pop', .6); A.add(t => { const u = ((t - w0) * .22) % 1, k = u < 0 ? 0 : u, x = 150 + k * 350, yy = berg ? y + 170 + (x - 90) * 202 / 470 : y + 340; r2.setAttribute('transform', `translate(${x.toFixed(1)},${yy.toFixed(1)})${berg ? ' rotate(8)' : ''}`); r2.setAttribute('opacity', Math.min(1, k * 8, (1 - k) * 8).toFixed(2)); l.set(t * 9); });
    zeig2(A, g, wL, p => { LA(p, 660, y + 140, 1.35); T(p, 720, y + 156, 'lactate', { size: 44, weight: 700, fill: C.blue }); if (berg) T(p, 930, y + 160, '=', { size: 80, weight: 700, anchor: 'middle', fill: C.ink3 }); else Trend(p, 930, y + 140, 1, C.blue, 2.3); }, berg ? 'tick' : 'rise', .7);
    zeig2(A, g, wS, p => { if (berg) Blitz(p, 660, y + 286, .95); else { Blitz(p, 660, y + 286, .95); Kreuz(p, 660, y + 286, 46, C.red, 11); } T(p, 720, y + 304, berg ? 'sore' : 'not sore', { size: 54, weight: 700, fill: berg ? C.red : C.green }); }, berg ? 'stamp' : 'chime', .8); };
  halb(80, 'a3', true, vor('a3', 'downhill'), vor('a3', 'lactate'), vor('a3', 'sore'), 'RUNNING DOWNHILL'); halb(520, 'a4', false, vor('a4', 'flat'), vor('a4', 'lactate'), vor('a4', 'soreness'), 'RUNNING ON THE FLAT');
  zeig2(A, g, vor('a3', '1983'), p => StudyTag(p, 720, 104, 'Schwane 1983', { size: 20 }), 'tick', .5);
  shot(S('a3') - .25, 0, 1, 540, 330, 1.07, { d: .5 }); shot(S('a4') - .3, 0, 1, 540, 620, 1.05, { d: .6 });
}});
// ---------------- B2 BREMSEN ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'BRAKING WORK', build(g, A) {
  section(S('b1') - .1, 2, '02 · BRAKING WORK'); const tB = vor('b1', 'braking'), tS = vor('b1', 'stretched');
  const am = G(g), E0 = [260, 270], mk = (c, w) => el('path', { d: '', fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, am), out = mk(C.ink, 60), inn = mk(C.beige, 52), bi = el('ellipse', { fill: C.rosa, stroke: C.ink, 'stroke-width': 3 }, am), db = G(am); iconDumbbell(db, 0, 0, 1.4); A.fade(am, S('b1') - .25, .25); sfx(S('b1') - .1, 'whoosh', .5);
  A.add(t => { const v = (t - tB) / 2.6, u = v < 0 ? 0 : v - Math.floor(v), k = u < .75 ? u / .75 : 1 - (u - .75) / .25, w = lerp(-58, 40, k) * Math.PI / 180, H = [E0[0] + 150 * Math.cos(w), E0[1] + 150 * Math.sin(w)], d = `M260,120 L260,270 L${H[0].toFixed(1)},${H[1].toFixed(1)}`; out.setAttribute('d', d); inn.setAttribute('d', d); bi.setAttribute('cx', 272); bi.setAttribute('cy', 192); bi.setAttribute('rx', (29 - 10 * k).toFixed(1)); bi.setAttribute('ry', (44 + 22 * k).toFixed(1)); db.setAttribute('transform', `translate(${H[0].toFixed(1)},${H[1].toFixed(1)}) rotate(90)`); });
  zeig2(A, g, tB, p => { Arrow(p, 'M520,160 L520,330', { sw: 9, len: 28, w: 14, color: C.rust }); T(p, 560, 190, 'braking', { size: 62, weight: 700, fill: C.rust }); T(p, 562, 236, 'lowering the weight', { size: 26, font: F.mono, fill: C.ink2 }); }, 'stamp', .8);
  zeig2(A, g, tS, p => { T(p, 560, 320, 'works while', { size: 46, weight: 700 }); T(p, 560, 368, 'being stretched', { size: 46, weight: 700 }); }, 'tick', .6);
  const tT = vor('b2', 'tiniest'), tSa = vor('b2', 'sarcomeres'), tU = vor('b2', 'unevenly'), tG = vor('b2', 'stretched');
  zeig2(A, g, S('b2') - .2, p => Box(p, 60, 440, 960, 270, { title: 'INSIDE ONE FIBER', th: 40, tsize: 22 }), 'whoosh', .5);
  const kt = G(g), K = Kette(kt, 540, 576, 110, 6); A.fade(kt, tT, .25); A.add(t => { const a = 14 * eOut(P(t, tG, .5)), b = eOut(P(t, tU, .7)); K.set([118 + a, 118 + a + 58 * b, 118 + a - 14 * b, 118 + a - 10 * b, 118 + a + 62 * b, 118 + a - 12 * b]); });
  zeig2(A, g, tSa, p => lab(p, 330, 686, 'sarcomeres', { size: 38, fill: C.rustD }), 'tick', .6); zeig2(A, g, tU, p => lab(p, 760, 686, 'unevenly overstretched', { size: 38, fill: C.red }), 'whip', .8);
  const tN = vor('b3', 'Unfamiliar'), tD = vor('b3', 'downhill');
  zeig2(A, g, S('b3') - .2, p => { kasten(p, 60, 735, 960, 195); }, 'whoosh', .4); zeig2(A, g, Math.max(tN, S('b3') - .15), p => { T(p, 110, 826, 'unfamiliar', { size: 60, weight: 700, fill: C.rust }); T(p, 112, 876, 'moves trigger it most', { size: 28, font: F.mono, fill: C.ink2 }); }, 'stamp', .7);
  const lg = G(g); el('path', { d: 'M640,800 L990,910 H640 Z', fill: C.beigeD, stroke: C.ink, 'stroke-width': 4 }, lg); A.fade(lg, tD, .25); const lr = G(lg), L = Laeufer(lr, 0, 0, .42, C.rust); sfx(tD, 'pop', .7); A.add(t => { const k = clamp((t - tD) * .22, 0, 1), x = 700 + 220 * k; lr.setAttribute('transform', `translate(${x.toFixed(1)},${(800 + (x - 640) * 110 / 350).toFixed(1)})`); L.set(t * 9); });
  shot(S('b1') - .25, 1, 1, 540, 320, 1.08, { d: .5 }); shot(S('b2') - .3, 1, 1, 540, 480, 1.05, { d: .6 }); shot(S('b3') - .3, 1, 1, 540, 620, 1.05, { d: .6 });
}});
// ---------------- C1 NERVEN ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'OVERSENSITIVE NERVES', build(g, A) {
  section(S('c1') - .1, 3, '03 · OVERSENSITIVE NERVES'); const tR = vor('c1', 'rats'), tM = vor('c1', 'irritated'), tG = vor('c1', 'growth');
  zeig2(A, g, S('c1') - .25, p => { Box(p, 60, 80, 960, 400, { title: 'WHERE THE PAIN COMES FROM', th: 44, tsize: 24 }); }, 'whoosh', .5); zeig2(A, g, tR, p => Tag(p, 910, 158, 'rat data', { size: 30, w: 160, fill: C.rust }), 'stamp', .7);
  zeig2(A, g, tM, p => { iconMuscle(p, 270, 290, 1.9); Spark(p, 210, 250, 26, C.red); Spark(p, 330, 330, 22, C.red); lab(p, 270, 420, 'muscle cell', { size: 38 }); }, 'pop', .7);
  const nv = G(g); el('path', { d: 'M640,290 H1000 M640,290 q-36,-52 -84,-60 M640,290 q-46,-6 -92,0 M640,290 q-36,52 -84,60', fill: 'none', stroke: C.ink, 'stroke-width': 24, 'stroke-linecap': 'round' }, nv); const ny = el('path', { d: 'M640,290 H1000 M640,290 q-36,-52 -84,-60 M640,290 q-46,-6 -92,0 M640,290 q-36,52 -84,60', fill: 'none', stroke: C.ochre, 'stroke-width': 15, 'stroke-linecap': 'round' }, nv); lab(nv, 800, 420, 'pain fiber', { size: 38 }); A.fade(nv, S('c1'), .3);
  const ps = [...Array(5)].map((_, i) => { const q = G(g); Token(q, 0, 0, 'NGF', { size: 20, fill: C.greenL }); return [q, i]; }); A.add(t => ps.forEach(([q, i]) => { const u = (t - tG) / 1.8 + i / 5, k = u - Math.floor(u), on = t > tG && u > .9 * i / 5; q.setAttribute('opacity', on ? Math.min(1, k * 6, (1 - k) * 6).toFixed(2) : 0); q.setAttribute('transform', `translate(${lerp(370, 545, k).toFixed(1)},${(290 + (i % 3 - 1) * 58 * k).toFixed(1)})`); })); sfx(tG, 'rise', .7);
  zeig2(A, g, tG, p => mono(p, 540, 460, 'nerve growth factors', { size: 24, fill: C.green }), 'tick', .4);
  const tO = vor('c2', 'oversensitive'), tP = vor('c2', 'Pressure'), tB = vor('c2', 'movement'), tRe = vor('c2', 'rest'); A.add(t => ny.setAttribute('stroke', t > tO ? (Math.sin(t * 9) > 0 ? C.red : '#D9614F') : C.ochre)); sfx(tO + .05, 'whip', .8);
  zeig2(A, g, S('c2') - .1, p => Box(p, 60, 500, 960, 220, { title: 'WHAT HURTS', th: 40, tsize: 22 }), 'whoosh', .4);
  [['pressure', 220, tP, 1], ['movement', 540, tB, 1], ['rest', 860, tRe, 0]].forEach(([s, x, t, j]) => zeig2(A, g, t, p => { if (j) Blitz(p, x, 610, .85); else el('path', { d: `M${x - 60},610 q15,-26 30,0 t30,0 t30,0 t30,0`, fill: 'none', stroke: C.green, 'stroke-width': 9, 'stroke-linecap': 'round' }, p); lab(p, x, 702, j ? s : 'rest: barely', { size: 38, fill: j ? C.red : C.green }); }, j ? 'stamp' : 'chime', .7));
  const tH = vor('c3', 'humans'), tF = vor('c3', 'rises'), tD = vor('c3', 'day');
  zeig2(A, g, S('c3') - .2, p => kasten(p, 60, 740, 960, 190), 'whoosh', .4); zeig2(A, g, tH, p => { Body(p, 150, 836, .74, .4); T(p, 230, 822, 'In humans too:', { size: 42, weight: 700 }); T(p, 230, 868, 'one of these factors', { size: 27, font: F.mono, fill: C.ink2 }); }, 'pop', .6); zeig2(A, g, tF, p => { Token(p, 680, 836, 'NGF', { size: 40, fill: C.greenL }); Trend(p, 760, 836, 1, C.red, 2.2); }, 'rise', .7); zeig2(A, g, tD, p => Tag(p, 910, 836, 'after ~1 day', { size: 32, w: 190 }), 'tick', .7);
  shot(S('c1') - .25, 0, 2, 540, 320, 1.07, { d: .5 }); shot(S('c2') - .3, 0, 2, 540, 480, 1.04, { d: .6 }); shot(S('c3') - .3, 0, 2, 540, 620, 1.05, { d: .6 });
}});
// ---------------- C2 RISSE? ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'TINY TEARS?', build(g, A) {
  section(S('d1') - .1, 4, '04 · TINY TEARS?'); const tT = vor('d1', 'thousands'), tS = vor('d1', 'Small'), tW = vor('d2', 'without'), tR = vor('d2', 'rats'), tB = vor('d2', 'soreness');
  const fas = (p, y) => { el('rect', { x: 100, y: y - 66, width: 560, height: 132, rx: 52, fill: C.rosa, stroke: C.ink, 'stroke-width': 5 }, p); for (let i = 1; i < 11; i++) el('path', { d: `M${100 + i * 51},${y - 54} V${y + 54}`, stroke: C.rosaD, 'stroke-width': 5, opacity: .7 }, p); };
  zeig2(A, g, S('d1') - .25, p => { Box(p, 60, 80, 960, 270, { title: 'MUSCLE FIBER WITH SMALL DAMAGE', th: 40, tsize: 22 }); fas(p, 220); }, 'whoosh', .5);
  zeig2(A, g, tT, p => { const r = RNG(6); for (let i = 0; i < 7; i++) { const x = 160 + i * 72, y = 190 + 60 * r(); el('path', { d: `M${x},${y - 20} l12,14 l-14,12 l12,16`, fill: 'none', stroke: C.red, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p); } T(p, 720, 210, 'tiny tears?', { size: 50, weight: 700, fill: C.red }); }, 'whip', .8);
  zeig2(A, g, tS, p => T(p, 722, 262, 'it does happen', { size: 28, font: F.mono, fill: C.ink2 }), 'tick', .6);
  zeig2(A, g, S('d2') - .2, p => { Box(p, 60, 370, 960, 270, { title: 'MUSCLE FIBER WITHOUT VISIBLE DAMAGE', th: 40, tsize: 22 }); fas(p, 510); }, 'whoosh', .5); zeig2(A, g, tR, p => Tag(p, 930, 450, 'rats', { size: 28, w: 110, fill: C.rust }), 'tick', .6);
  zeig2(A, g, tB, p => { Blitz(p, 740, 510, .9); T(p, 786, 526, 'still sore', { size: 48, weight: 700, fill: C.red }); }, 'stamp', .8); zeig2(A, g, tW, p => Mark(p, 600, 470, true, 1), 'chime', .7);
  const tN = vor('d3', 'nerves'), tD = vor('d3', 'damage'), tH = vor('d3', 'humans'), tU = vor('d3', 'unclear');
  zeig2(A, g, S('d3') - .2, p => { Box(p, 60, 660, 960, 270, { title: 'IN HUMANS: WHAT SHARE OF THE PAIN?', th: 40, tsize: 22 }); el('rect', { x: 110, y: 736, width: 860, height: 76, rx: 10, fill: WL, stroke: C.ink, 'stroke-width': 4 }, p); }, 'whoosh', .5);
  const w1 = G(g), a = el('rect', { x: 112, y: 738, width: 10, height: 72, rx: 8, fill: C.ochre }, w1), b = el('rect', { x: 500, y: 738, width: 10, height: 72, rx: 8, fill: C.red }, w1); A.fade(w1, tN, .25); A.add(t => { const m = 540 + 190 * Math.sin((t - tN) * 1.9); a.setAttribute('width', (m - 116).toFixed(1)); b.setAttribute('x', (m + 4).toFixed(1)); b.setAttribute('width', (964 - m).toFixed(1)); });
  zeig2(A, g, tN, p => T(p, 116, 872, 'nerves', { size: 44, weight: 700, fill: '#8A6420' }), 'pop', .6); zeig2(A, g, tD, p => T(p, 966, 872, 'damage', { size: 44, weight: 700, anchor: 'end', fill: C.red }), 'pop', .6);
  popStamp(A, Stamp(g, 540, 862, 'STILL UNCLEAR', C.red, { size: 44, w: 330, rot: -3 }), tU, 540, 862, .9);
  shot(S('d1') - .25, 1, 2, 540, 320, 1.07, { d: .5 }); shot(S('d2') - .3, 1, 2, 540, 440, 1.05, { d: .6 }); shot(S('d3') - .3, 1, 2, 540, 620, 1.05, { d: .6 });
}});
// ---------------- D1 ZEITVERLAUF ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'THE TIMELINE', build(g, A) {
  section(S('e1') - .1, 5, '05 · THE TIMELINE'); const X = d => 130 + d * 120, t12 = vor('e1', '12'), tP = vor('e1', 'peak'), t3 = vor('e1', 'three'), tW = vor('e2', 'week');
  zeig2(A, g, S('e1') - .25, p => { Box(p, 60, 80, 960, 450, { title: 'SORENESS OVER A WEEK', th: 44, tsize: 24 }); el('path', { d: 'M130,160 V440 H1000', fill: 'none', stroke: C.ink, 'stroke-width': 5 }, p); for (let d = 0; d <= 7; d++) mono(p, X(d), 476, d, { size: 24 }); mono(p, 550, 512, 'days after the workout', { size: 24 }); T(p, 1000, 156, 'schematic', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 }); }, 'whoosh', .5);
  zeig2(A, g, t12, p => { el('rect', { x: 133, y: 170, width: 88, height: 267, fill: C.greenL, opacity: .8 }, p); T(p, 138, 230, '12–24 h', { size: 25, weight: 700, fill: C.green }); T(p, 138, 262, 'no pain', { size: 25, weight: 700, fill: C.green }); }, 'chime', .7);
  const c = el('path', { d: crPath([[X(.76), 436], [X(1.05), 384], [X(1.6), 262], [X(2), 236], [X(2.6), 256], [X(3.4), 326], [X(5), 406], [X(7), 436]]), fill: 'none', stroke: C.red, 'stroke-width': 10, 'stroke-linecap': 'round' }, g); A.draw(c, tP - .35, 2.4);
  zeig2(A, g, tP, p => { el('path', { d: `M${X(1)},186 H${X(3)} M${X(1)},172 v28 M${X(3)},172 v28`, stroke: C.red, 'stroke-width': 6, 'stroke-linecap': 'round' }, p); T(p, X(3) + 20, 200, 'peak: day 1 to 3', { size: 42, weight: 700, fill: C.red }); }, 'stamp', .8);
  zeig2(A, g, tW, p => { Mark(p, X(7) - 10, 370, true, .9); T(p, X(6.6), 340, 'usually gone', { size: 38, weight: 700, anchor: 'end', fill: C.green }); }, 'chime', .8);
  const tR = vor('e3', 'repeat'), tL = vor('e3', 'less'), tN = vor('e3', 'bout');
  zeig2(A, g, S('e3') - .2, p => { Box(p, 60, 555, 960, 375, { title: 'SAME WORKOUT AGAIN', th: 44, tsize: 24 }); el('path', { d: 'M110,850 H620', stroke: C.ink, 'stroke-width': 4 }, p); }, 'whoosh', .5);
  riseBar(A, g, 230, 130, 848, 640, C.red, S('e3'), .5); zeig2(A, g, S('e3') + .1, p => mono(p, 230, 890, '1st time', { size: 26 }), 'tick', .5); riseBar(A, g, 480, 130, 848, 750, C.ochre, tL - .15, .5); zeig2(A, g, tR + .2, p => mono(p, 480, 890, '2nd time', { size: 26 }), 'tick', .5); zeig2(A, g, tL, p => lab(p, 480, 724, 'less', { size: 48, fill: '#8A6420' }), 'chime', .8);
  zeig2(A, g, tN - .3, p => { lab(p, 820, 730, 'repeated', { size: 54, fill: C.rust }); lab(p, 820, 788, 'bout effect', { size: 54, fill: C.rust }); mono(p, 820, 836, 'your muscles adapt', { size: 24 }); }, 'stamp', .8);
  shot(S('e1') - .25, 0, 3, 540, 340, 1.05, { d: .5 }); shot(S('e3') - .3, 0, 3, 540, 640, 1.06, { d: .6 });
}});
// ---------------- D2 REMEMBER ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'REMEMBER', build(g, A) {
  section(S('f1') - .1, 6, '06 · REMEMBER'); const tN = vor('f1', 'not'), tL = vor('f1', 'lactic'), tS = vor('f1', 'second'), tE = vor('f1', 'less');
  zeig2(A, g, S('f1') - .25, p => Card(p, 70, 110, 940, 760, 'REMEMBER · MUSCLE SORENESS', { th: 66, tsize: 36 }), 'stamp', .8);
  zeig2(A, g, tN, p => { LA(p, 220, 320, 2.6); }, 'pop', .7); zeig2(A, g, tL, p => { Kreuz(p, 220, 320, 80, C.red, 17); T(p, 380, 324, 'Not lactic acid', { size: 74, weight: 700, fill: C.red }); T(p, 382, 372, 'it is gone before the pain starts', { size: 26, font: F.mono, fill: C.ink2 }); }, 'stamp', .9);
  const l = el('line', { x1: 110, y1: 490, x2: 970, y2: 490, stroke: C.ink4, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, g); A.fade(l, tS - .2, .25);
  zeig2(A, g, tS, p => { el('path', { d: 'M130,790 H330', stroke: C.ink, 'stroke-width': 5 }, p); el('rect', { x: 146, y: 590, width: 70, height: 198, fill: C.red, stroke: C.ink, 'stroke-width': 3 }, p); el('rect', { x: 246, y: 698, width: 70, height: 90, fill: C.ochre, stroke: C.ink, 'stroke-width': 3 }, p); mono(p, 181, 826, '1st'); mono(p, 281, 826, '2nd'); }, 'pop', .7);
  zeig2(A, g, tE, p => { T(p, 380, 680, 'Second time:', { size: 58, weight: 700, fill: C.ink2 }); T(p, 380, 760, 'usually hurts less', { size: 74, weight: 700, fill: C.green }); }, 'chime', .8);
  shot(S('f1') - .25, 1, 3, 540, 490, 1.05, { d: .5 });
}});
// ---------------- E1 SOURCES ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'SOURCES', build(g, A) {
  zeig2(A, g, S('f2') - .3, p => { iconDumbbell(p, 250, 220, 2.2); }, 'pop', .6);
  zeig2(A, g, vor('f2', 'sorest'), p => { iconMuscle(p, 590, 220, 1.5); Blitz(p, 760, 200, .9); lab(p, 890, 236, '?', { size: 130, fill: C.red }); }, 'whip', .8);
  Quellen(g, A, S('f2') - .4, ['Mizumura 2024 · J Physiol Sci (review)', 'Schwane 1983 · Phys Sportsmed (running trial)', 'Hotfiel 2018 · Sportverletz Sportschaden (review)', 'Hyldahl 2017 · Exerc Sport Sci Rev (review)']);
  shot(S('f2') - .45, 0, 4, 540, 521, 1.0, { d: .5 });
}});
