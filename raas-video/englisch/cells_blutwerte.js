// Folge 4 (English): Blood Work 1/3. Zeichnung der deutschen Folge, übersetzt; Zeiten auf dem Takt (148 bpm).
window.HOOK = { l1: '!{THICK BLOOD} · HDL CRASHING', l2: 'What steroids do to 8 blood markers' };
window.CTA = { head: 'BLOOD WORK SERIES · PART 2 IS NEXT', l1: 'Part 2: the liver', l2: '!{Follow} so you don’t miss it', s2: 44, icon: 'follow' };
window.KW = {
  phys: /^(blood|red|cells|Erythrocytes|hemoglobin|oxygen|Hematocrit|hematocrit|iron|hormone|EPO|hepcidin|liver|tissues|artery|walls|arteries|cholesterol|fats|energy|LDL|HDL|Triglycerides|triglycerides|ApoB|Lp\(a\)|particles|particle|enzyme|genetic|profile)$/,
  drug: /^(steroids|Steroids|Testosterone|testosterone|therapy|stanozolol|injections|pills|dose|oral)$/,
  warn: /^(thicken|thicker|clots|attacks|crashes|breaks|dangerous|up|harmful|third|pause|hurt|30|crystal|clear)$/,
  evid: /^(mixed|lab|recover|good|exactly|counts|90|54|percent|percentage|two)$/ };
// =============== Video 4 · Blutwerte (Serie Teil 1/3) ===============
window.CELLS = window.CELLS || [];
window.FLASH = [
  { t0: S('b4'), t1: W('b4', 'For') - .1, text: 'AND STEROIDS?', col: C.red, size: 96 },
];
const ROWS8 = [['Erythrocytes', 'M/µl'], ['Hemoglobin', 'g/dl'], ['Hematocrit', '%'], ['HDL', 'mg/dl'], ['LDL', 'mg/dl'], ['Triglycerides', 'mg/dl'], ['ApoB', 'mg/dl'], ['Lp(a)', 'nmol/l']].map(([name, unit]) => ({ name, unit }));
// Knochenmark: Knochen mit aufgeschnittenem, rotem Mark
function Marrow(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s}) rotate(-12)` });
  el('path', { d: 'M-88,-16 L88,-16 C96,-44 130,-40 124,-14 C138,-6 138,6 124,14 C130,40 96,44 88,16 L-88,16 C-96,44 -130,40 -124,14 C-138,6 -138,-6 -124,-14 C-130,-40 -96,-44 -88,-16Z', fill: C.beige, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('rect', { x: -78, y: -9, width: 156, height: 18, rx: 9, fill: '#B84A3B', stroke: C.ink, 'stroke-width': 2 }, g);
  for (let i = 0; i < 7; i++) el('circle', { cx: -66 + i * 22, cy: (i % 2 ? -2 : 2), r: 4.5, fill: '#E58A78' }, g);
  return g;
}

// ---------------- A1: Hook + Poster ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'BLOOD WORK · PART 1/3', build(g, A) {
  section(0, 0, 'BLOOD WORK · PART 1/3');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  const poster = G(g);
  T(poster, 80, 200, 'BLOOD WORK', { size: 96, weight: 700, ls: 2 });
  T(poster, 84, 250, 'What steroids change in your blood · part 1/3', { size: 33, font: F.serif, italic: true, fill: C.ink2 });
  T(poster, 1000, 120, 'DATA SHEET 04', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  el('line', { x1: 80, y1: 274, x2: 1000, y2: 274, stroke: C.ink, 'stroke-width': 3 }, poster);
  A.fade(poster, S('h2') + .5, .5);
  // Röhrchen: Zellanteil steigt („dicker“)
  const tg = G(g);
  const tb = Tube(tg, 165, 610, 112, 500, { frac: .45 });
  T(tg, 165, 905, 'Hematocrit', { size: 30, weight: 700, anchor: 'middle' });
  const hv = txt(tg, 236, 0, '45%', { size: 42, weight: 700, fill: C.red, halo: 6 });
  const tD = W('h1', 'thicken') - .3;
  A.add(t => { const f = lerp(.45, .55, eIO(P(t, tD, .9))); tb.set(f); hv.setAttribute('y', (tb.yOf(f) + 16).toFixed(1)); hv.textContent = Math.round(f * 100) + '%'; });
  A.fade(tg, .05, .35); sfx(tD + .1, 'rise', .7);
  const dk = Tag(g, 180, 300, 'thicker', { size: 30, fill: C.red, w: 140 }); A.pop(dk, W('h1', 'thicken') - .05, .3, 180, 300); sfx(W('h1', 'thicken'), 'stamp', .6);
  // HDL-Absturz
  const ch = G(g);
  Box(ch, 348, 360, 226, 290, { title: 'HDL · “good”', th: 42, tsize: 23, tfill: C.green });
  el('line', { x1: 370, y1: 430, x2: 370, y2: 620, stroke: C.ink, 'stroke-width': 2 }, ch);
  el('line', { x1: 370, y1: 620, x2: 558, y2: 620, stroke: C.ink, 'stroke-width': 2 }, ch);
  T(ch, 464, 642, 'Time →', { size: 18, font: F.mono, anchor: 'middle', fill: C.ink3 });
  A.fade(ch, .15, .35);
  const crash = el('path', { d: 'M378,455 L410,449 L438,457 L464,452 L480,488 L502,556 L546,600', fill: 'none', stroke: C.red, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  const tB = W('h1', 'crashes');
  A.draw(crash, tB - .55, .9); sfx(tB - .1, 'whip', .7);
  const tr = Trend(g, 538, 500, -1, C.red, 1.4); A.pop(tr, tB + .25, .3, 538, 500); shake(tB + .2, 6, .35);
  // h2: Befundbogen mit 8 Werten
  const ls = LabSheet(g, 600, 320, 412, ROWS8, { title: 'LAB REPORT · BLOOD', rh: 64, fs: 29, ux: 248, vx: 34 });
  [...ls.children].slice(0, 3).forEach(e => A.fade(e, S('h2') - .35, .3));
  const t8 = W('h2', 'Eight') - .05;
  ls.rows.forEach((r, i) => { A.slide(r.g, t8 + i * .17, .3, 40, 0); r.val.textContent = '?'; r.val.setAttribute('fill', C.rust); sfx(t8 + i * .17, 'tick', .45); });
  const b8 = Badge(g, 972, 312, 8, { r: 34, fill: C.rust }); A.pop(b8, t8 + 1.4, .35, 972, 312); sfx(t8 + 1.4, 'pop', .6);
  // Kamera
  shot(0, 0, 0, 380, 600, 1.16, { d: .01 });
  shot(tD - .25, 0, 0, 300, 600, 1.3, { d: .5 });
  shot(W('h1', 'good') - .35, 0, 0, 460, 500, 1.48, { d: .5 });
  shot(S('h2') - .2, 0, 0, 540, 560, 1.0, { d: .6 });
}});

// ---------------- A2: rotes Blutbild ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'RED BLOOD CELLS', build(g, A) {
  section(S('a1') - .3, 1, '01 · RED BLOOD CELLS');
  const ery = G(g);
  RBC(ery, 250, 230, 135, { tilt: .8, rot: -8 });
  RBCside(ery, 250, 418, 260);
  Dim(ery, 120, 474, 380, 474, '≈ 7.5 µm', { off: 24, size: 22 });
  T(ery, 250, 548, 'Erythrocyte', { size: 36, weight: 700, anchor: 'middle', fill: C.red });
  T(ery, 250, 580, 'red blood cell', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  const tE = W('a1', 'Erythrocytes') - .1;
  A.pop(ery, tE, .45, 250, 360); sfx(tE + .05, 'pop', .8);
  // Hämoglobin im Detail
  const det = Detail(g, 290, 222, 40, 770, 300, 205, 'HEMOGLOBIN', { labAng: -2.05 });
  const hb = G(det.inner);
  const sub = [[702, 244, C.rosa, 'α'], [838, 244, '#D98C7A', 'β'], [702, 362, '#D98C7A', 'β'], [838, 362, C.rosa, 'α']];
  const hem = [];
  sub.forEach(([x, y, col, lab], i) => {
    el('ellipse', { cx: x, cy: y, rx: 70, ry: 58, fill: col, stroke: C.ink, 'stroke-width': 3 }, hb);
    T(hb, x + (i % 2 ? 30 : -30), y + (i < 2 ? -18 : 30), lab, { size: 30, font: F.serif, italic: true, anchor: 'middle', fill: C.ink2 });
    const hx = x + (i % 2 ? -16 : 16), hy = y + (i < 2 ? 14 : -14);
    const h = G(hb, { transform: `translate(${hx},${hy}) rotate(${i % 2 ? 20 : -20})` });
    el('rect', { x: -26, y: -11, width: 52, height: 22, rx: 5, fill: C.ochre, stroke: C.ink, 'stroke-width': 2 }, h);
    T(h, 0, 7, 'Fe', { size: 17, weight: 700, anchor: 'middle', fill: '#fff' });
    hem.push([hx, hy]);
  });
  const tH = W('a1', 'hemoglobin') - .2;
  A.fade(det, tH, .4); sfx(tH, 'whoosh', .5);
  const tO = W('a1', 'oxygen') - .15;
  hem.forEach(([hx, hy], i) => {
    const tk = Token(det.inner, 0, 0, 'O₂', { size: 22, fill: C.blueL, w: 58 });
    const [sx, sy] = pol(770, 300, [-140, -40, 140, 40][i], 240);
    A.add(t => { const k = eOut(P(t, tO + i * .12, .55)); tk.setAttribute('transform', `translate(${lerp(sx, hx, k).toFixed(1)},${lerp(sy, hy - 34, k).toFixed(1)})`); tk.style.display = t < tO + i * .12 ? 'none' : ''; });
  });
  sfx(tO + .1, 'pop', .5); sfx(tO + .45, 'tick', .6);
  const bnd = T(g, 770, 545, 'binds oxygen (O₂)', { size: 28, weight: 700, anchor: 'middle', fill: C.blue }); A.fade(bnd, W('a1', 'binds') - .1, .3);
  // a2: Hämatokrit-Röhrchen + Übersicht
  const tg = G(g);
  const tb = Tube(tg, 150, 788, 90, 250, { frac: .45, fillTop: .1, cap: C.ink2 });
  const yMid = tb.yOf(.45);
  el('path', { d: `M206,${tb.top} h12 V${yMid - 3} h-12 M206,${yMid + 3} h12 V${tb.bot} h-12`, fill: 'none', stroke: C.ink, 'stroke-width': 2.2 }, tg);
  T(tg, 228, (tb.top + yMid) / 2 + 8, 'Plasma', { size: 24, weight: 600, fill: C.ink2 });
  T(tg, 228, (yMid + tb.bot) / 2 - 4, 'Cells', { size: 26, weight: 700, fill: C.red });
  T(tg, 228, (yMid + tb.bot) / 2 + 24, '= hematocrit', { size: 22, font: F.mono, fill: C.red });
  const tK = W('a2', 'Hematocrit') - .2;
  A.fade(tg, tK, .4); sfx(tK, 'pop', .6);
  const pct = txt(g, 150, 0, '', { size: 34, weight: 700, fill: '#fff', anchor: 'middle' });
  A.add(t => { const k = eOut(P(t, W('a2', 'percentage') - .2, .8)); pct.textContent = t < W('a2', 'percentage') - .2 ? '' : Math.round(k * 45) + '%'; pct.setAttribute('y', ((yMid + tb.bot) / 2 + 12).toFixed(1)); });
  const tab = G(g);
  Box(tab, 470, 640, 545, 270, { title: 'THREE VALUES · ONE SYSTEM', th: 40, tsize: 22 });
  const tr = [['Erythrocytes', 'number of red cells'], ['Hemoglobin', 'pigment · binds O₂'], ['Hematocrit', 'share of cells in %']];
  tr.forEach(([a, b], i) => { const rg = G(g); T(rg, 492, 718 + i * 66, a, { size: 30, weight: 700, fill: C.red }); T(rg, 690, 716 + i * 66, b, { size: 21, font: F.mono, fill: C.ink2 }); A.fade(rg, S('a2') + i * .25, .35); });
  A.fade(tab, S('a2') - .2, .35);
  // Kamera
  shot(S('a1') - .3, 1, 0, 300, 380, 1.2, { d: .8 });
  shot(tH - .2, 1, 0, 700, 360, 1.25, { d: .7 });
  shot(S('a2') - .3, 1, 0, 560, 700, 1.05, { d: .8 });
}});

// ---------------- B1: Testosteron → EPO / Hepcidin → mehr rote Zellen · Dosis · zäheres Blut ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'WHY MORE RED CELLS?', build(g, A) {
  const t0 = S('a3') - .2;
  const tm = G(g); TMol(tm, 120, 300, 46); T(tm, 140, 388, 'Testosterone', { size: 25, weight: 700, anchor: 'middle', fill: C.blue });
  A.pop(tm, t0, .4, 120, 300); sfx(t0 + .05, 'pop', .7);
  // Niere → EPO
  const ki = G(g); Kidney(ki, 350, 190, .5, { vessels: false }); T(ki, 350, 285, 'Kidney', { size: 24, weight: 600, anchor: 'middle' });
  const a1 = Arrow(g, 'M175,272 C220,230 250,200 280,192', { color: C.ink, sw: 4, len: 16, w: 7 });
  const tEPO = W('a3', 'EPO') - .35;
  A.fade(ki, tEPO, .3); A.draw(a1, tEPO - .1, .35);
  const epo = Token(g, 545, 190, 'EPO', { size: 32, fill: C.ochreL, w: 112 }); const eT = Trend(g, 625, 182, 1, C.red, .9);
  const a2 = Arrow(g, 'M408,190 L480,190', { color: C.ink, sw: 4, len: 16, w: 7 });
  A.draw(a2, tEPO + .25, .25); A.pop(epo, tEPO + .35, .3, 545, 190); A.pop(eT, tEPO + .55, .3, 625, 182); sfx(tEPO + .4, 'pop', .7);
  // Leber → Hepcidin ↓ → Eisen frei
  const lv = G(g); Liver(lv, 355, 430, .45, { gall: false }); T(lv, 355, 492, 'Liver', { size: 24, weight: 600, anchor: 'middle' });
  const a3 = Arrow(g, 'M172,328 C220,380 250,420 280,428', { color: C.ink, sw: 4, len: 16, w: 7 });
  const tHep = W('a3', 'hepcidin') - .35;
  A.fade(lv, tHep, .3); A.draw(a3, tHep - .1, .35);
  const hep = Token(g, 570, 430, 'Hepcidin', { size: 28, fill: C.blueL, w: 148 }); const hT = Trend(g, 668, 422, -1, C.blue, .9);
  const a4 = Arrow(g, 'M428,430 L486,430', { color: C.ink, sw: 4, len: 16, w: 7 });
  A.draw(a4, tHep + .25, .25); A.pop(hep, tHep + .35, .3, 570, 430); A.pop(hT, tHep + .55, .3, 668, 422); sfx(tHep + .4, 'pop', .6);
  // Knochenmark
  const mw = G(g); Marrow(mw, 805, 310, .85); T(mw, 890, 392, 'Bone marrow', { size: 24, weight: 600, anchor: 'middle' });
  A.fade(mw, tEPO + .6, .35);
  const a5 = Arrow(g, 'M604,210 C680,225 720,250 748,278', { color: C.red, sw: 5, len: 18, w: 9 }); A.draw(a5, tEPO + .7, .4);
  // Eisen-Teilchen fließen ins Mark
  const tFe = W('a3', 'iron') - .3, fe = [];
  const fp = samplePath('M690,430 C730,420 770,380 792,338');
  for (let i = 0; i < 5; i++) { const f = G(g); el('circle', { r: 13, fill: '#9A8F86', stroke: C.ink, 'stroke-width': 1.5 }, f); T(f, 0, 5, 'Fe', { size: 13, weight: 700, anchor: 'middle', fill: '#fff' }); fe.push(f); }
  A.add(t => fe.forEach((f, i) => { const u = (t - tFe - i * .22) / .9; f.style.display = u < 0 || t > E('a4') ? 'none' : ''; if (u < 0) return; const [x, y] = fp.at(u % 1); f.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); }));
  const meT = T(g, 742, 470, 'more iron', { size: 26, weight: 700, fill: C.ink2 }); A.fade(meT, tFe, .3); sfx(tFe, 'tick', .5);
  // mehr rote Zellen
  const tR = W('a3', 'red') - .25, rr = RNG(9);
  for (let i = 0; i < 9; i++) { const x = 900 + (rr() - .5) * 150, y = 250 + (rr() - .3) * 130, c = RBC(g, x, y, 24, { tilt: .75, rot: rr() * 180 }); A.pop(c, tR + i * .07, .3, x, y); }
  sfx(tR, 'pop', .7); sfx(tR + .25, 'pop', .5);
  const mr = T(g, 905, 160, 'more red cells', { size: 26, weight: 700, anchor: 'middle', fill: C.red }); A.fade(mr, tR, .3);
  // a4: Dosis-Wirkung
  const ch = G(g);
  Box(ch, 60, 560, 500, 345, { title: 'DOSE → HEMATOCRIT', th: 40, tsize: 22 });
  el('line', { x1: 120, y1: 620, x2: 120, y2: 840, stroke: C.ink, 'stroke-width': 2.5 }, ch);
  el('line', { x1: 120, y1: 840, x2: 530, y2: 840, stroke: C.ink, 'stroke-width': 2.5 }, ch);
  T(ch, 525, 870, 'Dose →', { size: 22, font: F.mono, anchor: 'end', fill: C.ink2 });
  T(ch, 108, 640, 'Hct', { size: 22, font: F.mono, anchor: 'end', fill: C.ink2 });
  const tDo = S('a4') - .15;
  A.fade(ch, tDo, .3);
  const pp = [[165, 815], [235, 800], [315, 775], [405, 735], [495, 668]];
  const ln = el('path', { d: 'M' + pp.map(p => p.join(',')).join(' L'), fill: 'none', stroke: C.red, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  A.draw(ln, W('a4', 'higher', 1) - .3, .8);
  pp.forEach(([x, y], i) => { const d = el('circle', { cx: x, cy: y, r: 9, fill: C.red, stroke: C.ink, 'stroke-width': 2 }, g); A.pop(d, W('a4', 'higher', 1) - .3 + i * .15, .25, x, y); });
  sfx(W('a4', 'higher', 1) - .2, 'rise', .6);
  const cv = StudyTag(g, 140, 628, 'Coviello 2008 · 20 weeks', { size: 17 }); A.fade(cv, W('a4', 'higher', 1), .3);
  // zäheres Blut: zwei Gefäßquerschnitte
  const vs = G(g);
  [[690, 720, 7, '45%', 'normal'], [905, 720, 16, '55%', 'thicker']].forEach(([cx, cy, n, p, lab], j) => {
    const cg = G(vs);
    el('circle', { cx, cy, r: 98, fill: '#D99A88', stroke: C.ink, 'stroke-width': 3 }, cg);
    el('circle', { cx, cy, r: 80, fill: '#F7E3D6', stroke: C.ink, 'stroke-width': 2 }, cg);
    const r2 = RNG(30 + j);
    for (let i = 0; i < n; i++) { const a = r2() * 360, d = Math.sqrt(r2()) * 58; const [x, y] = pol(cx, cy, a, d); RBC(cg, x, y, 16, { tilt: .7 + r2() * .3, rot: r2() * 180, sw: 1.4 }); }
    T(cg, cx, cy + 132, p, { size: 30, weight: 700, anchor: 'middle', fill: j ? C.red : C.ink });
    T(cg, cx, cy + 160, lab, { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(cg, W('a4', 'thicker') - .55 + j * .3, .35);
  });
  const vT = G(g); Trend(vT, 985, 600, 1, C.red, 1.0); T(vT, 1004, 560, 'Viscosity', { size: 20, font: F.mono, anchor: 'end', fill: C.red });
  A.pop(vT, W('a4', 'thicker') + .1, .3, 985, 600); sfx(W('a4', 'thicker'), 'stamp', .6);
  // Kamera
  shot(t0 - .15, 0, 1, 540, 300, 1.0, { d: .85 });
  shot(tHep - .3, 0, 1, 540, 380, 1.1, { d: .7 });
  shot(S('a4') - .3, 0, 1, 320, 720, 1.2, { d: .75 });
  shot(W('a4', 'thicker') - .65, 0, 1, 760, 720, 1.22, { d: .55 });
}});

// ---------------- B2: Grenzwert 54 % · Thrombose & Herz ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'THRESHOLD · HEMATOCRIT', build(g, A) {
  const t0 = S('a5') - .2;
  const ga = Gauge(g, 190, 120, 820, 40, 60, { zone: 54, step: 1, major: 5, unit: ' %' });
  T(g, 190, 870, 'Hematocrit', { size: 28, weight: 700, anchor: 'middle' });
  A.fade(ga, t0, .35);
  const y54 = ga.yOf(54);
  const ln = G(g);
  el('line', { x1: 150, y1: y54, x2: 540, y2: y54, stroke: C.red, 'stroke-width': 3, 'stroke-dasharray': '10 6' }, ln);
  T(ln, 330, y54 - 14, '54%', { size: 40, weight: 700, fill: C.red });
  T(ln, 330, y54 + 32, 'Guideline for', { size: 22, font: F.mono, fill: C.ink2 });
  T(ln, 330, y54 + 58, 'testosterone', { size: 22, font: F.mono, fill: C.ink2 });
  T(ln, 330, y54 + 84, 'therapy: pause', { size: 22, font: F.mono, fill: C.ink2 });
  const t54 = W('a5', '54') - .2;
  A.fade(ln, t54, .3); sfx(t54 + .05, 'tick', .7);
  const nd = G(g); el('path', { d: 'M0,0 L-34,-16 L-34,16Z', fill: C.ink, stroke: C.ink, 'stroke-width': 2, 'stroke-linejoin': 'round' }, nd);
  A.add(t => { const v = lerp(45, 55.5, eIO(P(t, t0 + .2, t54 + .5 - t0))); nd.setAttribute('transform', `translate(168,${ga.yOf(v).toFixed(1)})`); nd.style.display = t < t0 ? 'none' : ''; });
  const st = Stamp(g, 330, 230, 'PAUSE', C.red, { size: 46, w: 230, rot: -6 }); popStamp(A, st, W('a5', 'pause') - .05, 330, 230, .9);
  // Thrombose im Gefäß
  const vx = G(g); Vessel(vx, 590, 300, 420, 130, { wall: 30 });
  const r3 = RNG(4); for (let i = 0; i < 12; i++) RBC(vx, 615 + r3() * 370, 252 + r3() * 96, 14, { tilt: .7, rot: r3() * 180, sw: 1.3 });
  A.fade(vx, t0 + .3, .35);
  const tT = W('a5', 'clots') - .25;
  const cl = Clot(g, 790, 300, .9); A.pop(cl, tT, .35, 790, 300); sfx(tT + .05, 'stamp', .7);
  const ctl = T(g, 790, 410 + 34, 'Blood clot', { size: 30, weight: 700, anchor: 'middle', fill: C.red }); A.fade(ctl, tT, .3);
  const tHI = W('a5', 'attacks') - .25;
  const hz = iconHeart(g, 650, 610, 1.0); A.pop(hz, tHI, .35, 650, 610); sfx(tHI + .05, 'boom', .5);
  const hzl = T(g, 650, 722, 'Heart attack', { size: 28, weight: 700, anchor: 'middle', fill: C.red }); A.fade(hzl, tHI, .3);
  const sd = StudyTag(g, 755, 612, 'Ory 2022 · J Urol\nHct ≥ 52% on\ntestosterone: more\ncardiovascular\nevents and clots\n(database:\nassociation)', { size: 17 });
  A.fade(sd, tHI + .3, .35);
  // Kamera
  shot(t0 - .1, 1, 1, 330, 470, 1.05, { d: .8 });
  shot(tT - .45, 1, 1, 720, 470, 1.18, { d: .7 });
}});

// ---------------- C1: Blutfette – LDL, HDL, Triglyceride ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'BLOOD FATS · TRANSPORT', build(g, A) {
  section(S('b1') - .3, 2, '02 · BLOOD FATS');
  const t0 = S('b1') - .2;
  const lv = G(g); Liver(lv, 190, 300, .85); T(lv, 190, 410, 'Liver', { size: 28, weight: 700, anchor: 'middle' });
  A.fade(lv, t0, .4);
  const vs = G(g); Vessel(vs, 420, 300, 600, 150, { wall: 36 });
  T(vs, 430, 176, 'Artery', { size: 22, font: F.mono, fill: C.ink2 });
  A.fade(vs, t0 + .15, .4);
  // Plaque in der unteren Wand
  const pl = G(g);
  el('path', { d: 'M650,375 C670,330 700,318 740,316 C790,316 820,336 840,375Z', fill: C.fat, stroke: C.ink, 'stroke-width': 3 }, pl);
  el('path', { d: 'M682,372 C696,348 720,340 744,340 C774,342 796,352 808,372Z', fill: C.ochre, opacity: .55 }, pl);
  const tP = W('b1', 'artery') - .3;
  A.pop(pl, tP, .5, 745, 375); sfx(tP + .1, 'stamp', .6);
  const plL = Callout(g, 748, 324, 800, 150, 'Deposit (plaque)', { size: 25, color: C.red }); A.fade(plL, tP + .3, .3);
  // LDL-Teilchen: Leber → Gefäß → in die Wand
  const pLDL = samplePath('M262,272 C360,240 430,262 520,262 C600,262 660,270 700,300 C722,318 735,336 742,352');
  const tL = W('b1', 'LDL') - .2, ldl = [];
  for (let i = 0; i < 4; i++) ldl.push(Lipo(g, 0, 0, 20, 'LDL', { dots: false }));
  A.add(t => ldl.forEach((p, i) => { const u = (t - tL - i * .55) / 2.1; p.style.display = u < 0 || t > E('b2') + .5 ? 'none' : ''; if (u < 0) return; const [x, y] = pLDL.at(Math.min(1, u)); p.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(u >= 1 ? .7 : 1)})`); }));
  const lab1 = G(g); Arrow(lab1, 'M440,470 L620,470', { color: C.red, sw: 5, len: 18, w: 9 }); T(lab1, 640, 480, '!{LDL} delivers cholesterol', { size: 28, weight: 600, accent: C.red, accentWeight: 700 });
  A.fade(lab1, tL, .35); sfx(tL, 'pop', .6);
  // HDL-Teilchen: Wand → zurück zur Leber
  const pHDL = samplePath('M760,340 C720,350 640,342 560,340 C460,338 360,350 268,326');
  const tH = S('b2') - .1, hdl = [];
  for (let i = 0; i < 4; i++) hdl.push(Lipo(g, 0, 0, 14, 'HDL', { dots: false }));
  A.add(t => hdl.forEach((p, i) => { const u = (t - tH - i * .45) / 1.9; p.style.display = u < 0 || u > 1 || t > E('b3') ? 'none' : ''; if (u < 0 || u > 1) return; const [x, y] = pHDL.at(u); p.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); }));
  const lab2 = G(g); Arrow(lab2, 'M620,530 L440,530', { color: C.green, sw: 5, len: 18, w: 9 }); T(lab2, 640, 540, '!{HDL} brings it back', { size: 28, weight: 600, accent: C.green, accentWeight: 700 });
  A.fade(lab2, tH, .35); sfx(tH + .1, 'pop', .5);
  const gu = Tag(g, 932, 540, '“good”', { size: 26, fill: C.green, w: 92 }); A.pop(gu, W('b2', 'good') - .1, .3, 932, 540);
  // Triglyceride
  const tg = G(g);
  T(tg, 80, 640, 'Triglycerides', { size: 40, weight: 700 });
  T(tg, 80, 672, 'fats for energy: burn or store', { size: 22, font: F.mono, fill: C.ink2 });
  TGmol(tg, 140, 790, .95);
  const tT = S('b3') - .2; A.fade(tg, tT, .4); sfx(tT, 'pop', .6);
  const cz = G(g); iconSugar(cz, 720, 790, 1.25); T(cz, 720, 880, 'Sugar', { size: 24, weight: 600, anchor: 'middle' });
  const ca = G(g); iconGlass(ca, 880, 780, 1.25); T(ca, 880, 880, 'Alcohol', { size: 24, weight: 600, anchor: 'middle' });
  A.pop(cz, W('b3', 'sugar') - .1, .3, 720, 790); A.pop(ca, W('b3', 'alcohol') - .1, .3, 880, 780);
  sfx(W('b3', 'sugar'), 'tick', .6); sfx(W('b3', 'alcohol'), 'tick', .6);
  const up = Trend(g, 990, 700, 1, C.red, 1.2); A.pop(up, W('b3', 'rise') - .1, .3, 990, 700);
  // Kamera
  shot(t0 - .1, 0, 2, 560, 330, 1.05, { d: .85 });
  shot(tP - .45, 0, 2, 720, 360, 1.28, { d: .6 });
  shot(tH - .25, 0, 2, 500, 380, 1.1, { d: .7 });
  shot(tT - .25, 0, 2, 560, 700, 1.12, { d: .75 });
}});

// ---------------- C2: was Anabolika mit den Fetten machen ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'STEROIDS & BLOOD FATS', build(g, A) {
  const t0 = S('b4');
  const vt = G(g); Box(vt, 80, 96, 920, 170, {});
  el('line', { x1: 96, y1: 181, x2: 984, y2: 181, stroke: C.ink4, 'stroke-width': 1.5 }, vt);
  A.fade(vt, t0 + .2, .3);
  const r1 = G(g); T(r1, 110, 154, 'Triglycerides', { size: 36, weight: 700 }); Trend(r1, 520, 142, 0, C.ink3, 1.2); T(r1, 570, 154, 'mixed results', { size: 34, weight: 600, fill: C.ink3 });
  const r2 = G(g); T(r2, 110, 240, 'HDL', { size: 36, weight: 700 }); Trend(r2, 520, 226, -1, C.red, 1.2); T(r2, 570, 240, 'clear: it drops', { size: 34, weight: 700, fill: C.red });
  A.slide(r1, W('b4', 'triglycerides') - .1, .35, -30, 0); A.slide(r2, W('b4', 'HDL') - .1, .35, -30, 0);
  sfx(W('b4', 'mixed') - .05, 'tick', .5); sfx(W('b4', 'crystal') - .05, 'stamp', .7);
  // Studie: Balken
  const ch = G(g);
  Box(ch, 80, 300, 920, 340, { title: 'STUDY · 11 LIFTERS · 6 WEEKS', th: 40, tsize: 22 });
  const X0 = 640, K = 6.0;
  el('line', { x1: X0, y1: 352, x2: X0, y2: 600, stroke: C.ink, 'stroke-width': 2.5 }, ch);
  T(ch, X0, 624, '0', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 });
  const tS = S('b5') - .2; A.fade(ch, tS, .35);
  const grp = (y, name, sub, icon, vals, tA) => {
    const gg = G(g);
    T(gg, 104, y + 4, name, { size: 32, weight: 700 }); T(gg, 104, y + 34, sub, { size: 19, font: F.mono, fill: C.ink2 });
    if (icon === 'pill') Pill(gg, 315, y + 8, .62); else Syringe(gg, 318, y + 8, .46);
    A.fade(gg, tA, .3);
    vals.forEach(([lab, v, col, tB], i) => {
      const by = y - 28 + i * 46, w = Math.abs(v) * K;
      const bar = el('rect', { x: v < 0 ? X0 : X0, y: by, width: 0, height: 34, fill: col, stroke: C.ink, 'stroke-width': 2 }, g);
      const vl = txt(g, 0, by + 26, '', { size: 28, weight: 700, fill: col === C.ink3 ? C.ink2 : C.red });
      const nl = T(g, v < 0 ? X0 + 12 : X0 - 12, by + 25, lab, { size: 22, weight: 700, anchor: v < 0 ? 'start' : 'end', fill: C.ink2 });
      A.fade(nl, tB, .2);
      A.add(t => { const k = eOut(P(t, tB, .7)), ww = w * k; bar.setAttribute('width', ww.toFixed(1)); bar.setAttribute('x', (v < 0 ? X0 - ww : X0).toFixed(1)); bar.style.display = t < tB ? 'none' : ''; vl.textContent = t < tB ? '' : (v > 0 ? '+' : '−') + Math.round(Math.abs(v) * k) + '%'; vl.setAttribute('x', (v < 0 ? X0 - ww - 10 : X0 + ww + 10).toFixed(1)); vl.setAttribute('text-anchor', v < 0 ? 'end' : 'start'); });
      sfx(tB, 'rise', .45);
    });
  };
  grp(408, 'Stanozolol', 'Pill · 17α', 'pill', [['HDL', -33, C.red, W('b5', 'HDL') - .1], ['LDL', 29, C.red, W('b5', 'LDL') - .1]], tS);
  grp(538, 'Testosterone', 'Injection', 'syr', [['HDL', -9, C.ink3, S('b6') + .1], ['LDL', -16, C.ink3, S('b6') + .3]], S('b6') - .1);
  const th = StudyTag(g, 1000, 664, 'Thompson 1989 · JAMA', { size: 17, anchor: 'end' }); A.fade(th, tS + .5, .3);
  // b7: Tablette → Leber → hepatische Lipase frisst HDL
  const t7 = S('b7') - .15, mk = G(g);
  Pill(mk, 150, 800, .85); const ar = Arrow(mk, 'M210,800 L300,800', { color: C.ink, sw: 5, len: 18, w: 9 });
  Liver(mk, 410, 800, .55, { gall: false }); T(mk, 410, 875, 'Liver', { size: 22, weight: 600, anchor: 'middle' });
  A.fade(mk, t7, .4);
  const ar2 = Arrow(g, 'M500,800 L560,800', { color: C.ink, sw: 5, len: 18, w: 9 }); A.draw(ar2, W('b7', 'ramp') - .2, .3);
  const en = Enzyme(g, 640, 800, 52, '', C.ochre); A.pop(en, W('b7', 'enzyme') - .2, .35, 640, 800); sfx(W('b7', 'enzyme') - .1, 'pop', .7);
  const enL = G(g); T(enL, 640, 735, 'hepatic lipase', { size: 24, weight: 700, anchor: 'middle' }); T(enL, 640, 892, '+123%', { size: 32, weight: 700, anchor: 'middle', fill: C.red });
  A.fade(enL, W('b7', 'enzyme'), .3);
  const tA = W('b7', 'breaks') - .45, hs = [];
  for (let i = 0; i < 3; i++) hs.push(Lipo(g, 0, 0, 18, 'HDL', { dots: false }));
  A.add(t => {
    en.setMouth(t < tA ? 30 : 8 + 30 * Math.abs(Math.sin((t - tA) * 9)));
    hs.forEach((h, i) => { const u = clamp((t - tA - i * .3) / .7); const x = lerp(900 - i * 70, 662, u); h.setAttribute('transform', `translate(${x.toFixed(1)},800) scale(${(1 - .9 * sstep((u - .8) / .2)).toFixed(3)})`); h.style.display = t < W('b7', 'enzyme') || u >= 1 ? 'none' : ''; });
  });
  sfx(tA + .3, 'tick', .7); sfx(tA + .6, 'tick', .6); sfx(tA + .9, 'tick', .5);
  const hlab = T(g, 870, 860, 'HDL', { size: 24, weight: 700, anchor: 'middle', fill: C.green }); A.fade(hlab, W('b7', 'enzyme'), .3, tA + 1.2, .3);
  // Kamera
  shot(t0 - .1, 1, 2, 540, 300, 1.12, { d: .75 });
  shot(tS - .3, 1, 2, 560, 470, 1.05, { d: .8 });
  shot(t7 - .3, 1, 2, 560, 760, 1.15, { d: .75 });
}});

// ---------------- D1: ApoB & Lp(a) ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'APOB · LP(A)', build(g, A) {
  section(S('c1') - .3, 3, '03 · APOB & LP(A)');
  const t0 = S('c1') - .2;
  const hd = T(g, 540, 120, 'Per dangerous particle: !{exactly 1 ApoB}', { size: 34, weight: 600, anchor: 'middle', accent: C.blue, accentWeight: 700 });
  A.fade(hd, W('c1', 'Every') - .2, .3);
  const P5 = [['VLDL', 165, 270, 78], ['IDL', 375, 278, 60], ['LDL', 555, 286, 46], ['Lpa', 735, 286, 46], ['HDL', 935, 296, 30]];
  const parts = P5.map(([k, x, y, r], i) => { const p = Lipo(g, x, y, r, k, { label: k === 'Lpa' ? 'Lp(a)' : k, ly: k === 'Lpa' ? 40 : 36 }); A.pop(p, t0 + i * .12, .35, x, y); return p; });
  sfx(t0, 'pop', .6); sfx(t0 + .3, 'pop', .5);
  const nb = T(g, 935, 386, 'no ApoB', { size: 20, font: F.mono, anchor: 'middle', fill: C.green }); A.fade(nb, W('c1', 'exactly') + .3, .3);
  const tG = W('c1', 'exactly') - .1;
  P5.slice(0, 4).forEach(([k, x, y, r], i) => { const b = Badge(g, x - r * .78, y + r * .78, 1, { r: 17, fill: C.blue }); A.pop(b, tG + i * .14, .3, x - r * .78, y + r * .78); sfx(tG + i * .14, 'tick', .5); });
  // c2: zählen
  const tZ = W('c2', 'counts') - .3;
  const term = G(g); T(term, 540, 500, 'ApoB', { size: 120, weight: 700, anchor: 'middle', fill: C.blue });
  T(term, 540, 548, 'Apolipoprotein B · structural protein', { size: 24, font: F.mono, anchor: 'middle', fill: C.ink2 });
  A.fade(term, t0 + .35, .35, tZ - .45, .3);
  const cn = Counter(g, 300, 500, { label: 'ApoB = particles' });
  A.fade(cn, tZ, .3);
  A.add(t => { cn.num.textContent = String(Math.min(4, Math.max(0, Math.floor((t - tZ) / .22)))); });
  P5.slice(0, 4).forEach((pp, i) => { const ap = parts[i].apoB; A.add(t => { const on = t > tZ + i * .22 && t < tZ + i * .22 + .3; ap.setAttribute('stroke-width', ((on ? 1.8 : 1) * Math.max(3, pp[3] * .15)).toFixed(1)); }); });
  sfx(tZ + .1, 'tick', .5); sfx(tZ + .32, 'tick', .5); sfx(tZ + .54, 'tick', .5); sfx(tZ + .76, 'tick', .6);
  const up = G(g); Trend(up, 560, 494, 1, C.red, 1.3); T(up, 600, 490, 'on steroids', { size: 28, weight: 700, fill: C.red }); T(up, 600, 522, 'Hartgens 2004', { size: 18, font: F.mono, fill: C.ink2 });
  const tU = W('c2', 'up') - .2; A.pop(up, tU, .35, 560, 494); sfx(tU + .05, 'stamp', .6);
  // c3/c4: Lp(a)
  const pa = G(g); Box(pa, 60, 590, 960, 320, { title: 'LP(A) · THE SPECIAL CASE', th: 40, tsize: 22, tfill: C.rust });
  const tL = S('c3') - .2; A.fade(pa, tL, .35);
  const big = Lipo(g, 170, 765, 70, 'Lpa', { label: 'Lp(a)', ly: 38, ls: 28, kn: 4 }); A.pop(big, tL + .1, .4, 170, 765); sfx(tL + .15, 'pop', .6);
  const dn = G(g); DNA(dn, 420, 770, 190, { w: 28 }); T(dn, 470, 750, '> 90%', { size: 48, weight: 700, fill: C.rust }); T(dn, 472, 786, 'genetic', { size: 28, weight: 600 });
  const tGn = W('c3', 'genetic') - .5; A.fade(dn, tGn, .35); sfx(tGn + .1, 'chime', .5);
  const cal = G(g); Calendar(cal, 730, 762, 1.0, '1×', 'in life'); T(cal, 730, 866, 'test it', { size: 24, weight: 700, anchor: 'middle' });
  const tE = W('c3', 'once') - .2; A.pop(cal, tE, .35, 730, 762); sfx(tE + .05, 'tick', .6);
  const dw = G(g); Trend(dw, 835, 700, -1, C.blue, 1.2); T(dw, 862, 698, 'Steroids', { size: 24, weight: 700, fill: C.blue }); T(dw, 862, 728, 'lower Lp(a)', { size: 22, font: F.mono, fill: C.blue });
  const tS = W('c4', 'lower') - .2; A.pop(dw, tS, .3, 835, 700); sfx(tS, 'tick', .6);
  const tV = W('c4', 'harmful') - .3;
  A.add(t => { const k = 1 - .65 * sstep(P(t, tV - .2, .3)); dn.style.opacity = Math.min(+dn.style.opacity || 1, k).toFixed(3); cal.style.opacity = Math.min(+cal.style.opacity || 1, k).toFixed(3); });
  const st = Stamp(g, 560, 790, 'OVERALL PROFILE:\nHARMS ARTERIES', C.red, { size: 34, w: 440, h: 124, rot: -5, dy: -16 });
  popStamp(A, st, tV, 560, 790, 1);
  // Kamera
  shot(t0 - .1, 0, 3, 540, 300, 1.05, { d: .8 });
  shot(tZ - .35, 0, 3, 560, 420, 1.1, { d: .65 });
  shot(tL - .3, 0, 3, 540, 740, 1.08, { d: .75 });
  shot(S('c4') - .3, 0, 3, 560, 740, 1.05, { d: .6 });
}});

// ---------------- D2: Fazit + Quellen · Outro ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'BOTTOM LINE · SOURCES', build(g, A) {
  section(S('d1') - .3, 4, '04 · BOTTOM LINE');
  const t0 = S('d1') - .3;
  const ls = LabSheet(g, 70, 96, 520, ROWS8, { title: 'ON STEROIDS', rh: 60, fs: 28, ux: 236, vx: 40, tfill: C.rust });
  A.fade(ls, t0, .35);
  const dirs = [1, 1, 1, -1, 1, 0, 1, -1], cols = [C.red, C.red, C.red, C.red, C.red, C.ink3, C.red, C.blue];
  const arr = ls.rows.map((r, i) => { const tr = Trend(g, 548, r.y, dirs[i], cols[i], .95); A.pop(tr, t0 + .25 + i * .1, .25, 548, r.y); return tr; });
  sfx(t0 + .3, 'tick', .5); sfx(t0 + .6, 'tick', .5); sfx(t0 + .9, 'tick', .5);
  const tR = W('d1', 'recover') - .2;
  A.add(t => { const k = sstep(P(t, tR, .6)); arr.forEach(a => a.style.opacity = (1 - .65 * k).toFixed(3)); });
  const rv = G(g); Box(rv, 630, 96, 380, 250, { title: 'AFTER STOPPING', th: 40, tsize: 22, tfill: C.green });
  const loop = Arrow(rv, 'M652,250 A38,38 0 1 1 661,274', { color: C.green, sw: 7, len: 20, w: 10 });
  T(rv, 760, 236, 'usually', { size: 30, weight: 600 }); T(rv, 760, 272, 'reversible', { size: 34, weight: 700, fill: C.green });
  A.fade(rv, tR - .1, .35); sfx(tR, 'chime', .6);
  const hs = StudyTag(g, 650, 318, 'HAARLEM 2022 · 100 men', { size: 16 }); A.fade(hs, tR + .3, .3);
  const nw = G(g); Box(nw, 630, 380, 380, 270, { title: 'DOESN’T HURT', th: 40, tsize: 22, tfill: C.red });
  const tb = Tube(nw, 700, 530, 54, 170, { frac: .5, fillTop: .1 });
  T(nw, 760, 466, 'Blood count +', { size: 30, weight: 700 }); T(nw, 760, 502, 'blood fats', { size: 30, weight: 700 }); T(nw, 760, 538, 'only show up in', { size: 26, weight: 500, fill: C.ink2 }); T(nw, 760, 572, 'a lab test', { size: 30, weight: 700, fill: C.blue });
  A.fade(nw, W('d2', 'hurt') - .4, .35); sfx(W('d2', 'hurt') - .3, 'pop', .6);
  const lb = Stamp(g, 850, 646, 'LAB TEST', C.blue, { size: 40, w: 230, rot: -6 }); popStamp(A, lb, W('d2', 'lab') - .1, 850, 646, .8);
  // Quellen
  const q = G(g); Box(q, 70, 690, 940, 222, { title: 'SOURCES (SELECTION)', th: 36, tsize: 20 });
  ['Thompson 1989 JAMA · Hartgens 2004 BJSM · Coviello 2008 JCEM', 'Bachman 2014 J Gerontol · Endocrine Society 2018 (guideline)', 'Ory 2022 J Urol · Smit 2022 Andrologia (HAARLEM)', 'EAS consensus Lp(a) 2022 · ESC/EAS 2019', 'Observational data = a link, not proof'].forEach((s, i) => T(q, 90, 758 + i * 34, s, { size: 19, font: F.mono, fill: i === 4 ? C.rust : C.ink2 }));
  A.fade(q, t0 + .5, .4);
  // Kamera
  shot(t0 - .05, 1, 3, 540, 521, 1.0, { d: .8 });
  shot(S('d2') - .25, 1, 3, 780, 470, 1.18, { d: .7 });
  wshot(S('d3') - .1, 1080, 1420, .47, { d: 1.4 });
  sfx(S('d3'), 'whoosh', .8);
}});
