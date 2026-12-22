window.CELLS = window.CELLS || [];
window.HOOK = { l1: '!{SANFTER} ALS ANABOLIKA?', l2: 'Was SARMs mit der Leber machen können' };
window.CTA = { head: 'DEINE MEINUNG ZÄHLT', l1: 'Hättest du das', l2: 'gedacht? !{↓ Kommentare}' };
window.KW = { phys: /^(Leber|Galle|Gallensalze|Zellen|Pumpen|pumpen|Haut|Augen|Leberwerte)$/, drug: /^(SARM|SARMs|Anabolika|Anabolikum|Testosteron|Wirkstoffe)$/, warn: /^(nicht|kein|einziger|Cholestase|Gallenstau|gelber|gelbe|niemand|Beimischung)$/, evid: /^(Review|Studie|Studien|Fallberichte|Fallübersicht|Analyse|Prozent)$/ };

// ---- eigene Bilder (um 0,0) ----
function MiniDose(p, x, y, s, fill) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const b = el('rect', { x: -24, y: -22, width: 48, height: 54, rx: 6, fill: fill || '#FBF8F1', stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x: -28, y: -36, width: 56, height: 15, rx: 4, fill: C.ink2, stroke: C.ink, 'stroke-width': 3 }, g);
  g.body = b; return g;
}
function RezeptorAR(p, x, y, s) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-110,-70 Q-110,-90 -90,-90 L90,-90 Q110,-90 110,-70 L110,70 Q110,90 90,90 L-90,90 Q-110,90 -110,70 L-110,34 L-40,34 Q-20,34 -20,14 L-20,-14 Q-20,-34 -40,-34 L-110,-34 Z', fill: C.rosa, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  return g;
}
function PumpeTor(p, x, y, s) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -30, y: -40, width: 60, height: 26, rx: 10, fill: C.blueL, stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x: -30, y: 14, width: 60, height: 26, rx: 10, fill: C.blueL, stroke: C.ink, 'stroke-width': 3 }, g);
  return g;
}
// Leberzelle mit Exportpumpen rechts und Gallenkanälchen; o.t0 Fluss an, o.t1 Fluss aus, o.t2 Stau
function PumpZelle(g, A, x, y, w, h, o) {
  const cw = 100, mx = x + w, ys = [y + h * .27, y + h * .73], z = G(g);
  el('rect', { x: mx + 14, y: y - 12, width: cw, height: h + 24, rx: 10, fill: C.greenL, stroke: C.ink, 'stroke-width': 3 }, z);
  el('rect', { x, y, width: w, height: h, rx: 34, fill: C.rosaL, stroke: C.ink, 'stroke-width': 3.5 }, z);
  el('circle', { cx: x + 78, cy: y + h * .5, r: 42, fill: C.rosaD, stroke: C.ink, 'stroke-width': 3 }, z);
  ys.forEach(yy => { el('rect', { x: mx - 12, y: yy - 14, width: 34, height: 28, fill: '#FBF8F1' }, z); PumpeTor(z, mx + 6, yy, 1); });
  const fl = G(g), dots = [];
  for (let i = 0; i < 12; i++) dots.push({ e: el('circle', { r: 9, fill: C.ochre, stroke: C.ink, 'stroke-width': 2 }, fl), k: i % 2, o: Math.floor(i / 2) / 6 + (i % 2) * .08 });
  A.add(t => dots.forEach(d => {
    const u = ((t / 2.8 + d.o) % 1 + 1) % 1, yy = ys[d.k], x0 = x + w * .42, xe = mx + 14 + cw / 2 + (d.k ? 18 : -18);
    let px, py;
    if (u < .62) { px = lerp(x0, xe, u / .62); py = yy; } else { px = xe; py = lerp(yy, y + h - 8, (u - .62) / .38); }
    d.e.setAttribute('cx', px.toFixed(1)); d.e.setAttribute('cy', py.toFixed(1));
    d.e.setAttribute('opacity', Math.max(0, Math.min(1, u * 9, (1 - u) * 9)).toFixed(2));
  }));
  if (o.t1) A.fade(fl, o.t0, .3, o.t1, .4); else A.fade(fl, o.t0, .4);
  if (o.t2) {
    const r = RNG(31), st = G(g);
    for (let i = 0; i < 34; i++) {
      const cx = x + w * .36 + r() * (w * .64 - 64), cy = y + 28 + r() * (h - 56);
      const c = el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: 10, fill: C.ochre, stroke: C.ink, 'stroke-width': 2 }, st);
      A.pop(c, o.t2 + i * .055, .25, cx, cy);
    }
  }
  return { z, ys, mx, cx: mx + 14 + cw / 2 };
}

CELLS.push({ c: 0, r: 0, code: 'A1', title: 'SARMS & LEBER', build(g, A) {
  section(0, 0, 'SARMS & LEBER');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  const po = G(g);
  T(po, 80, 200, 'SARMS & LEBER', { size: 96, weight: 700, ls: 4 });
  T(po, 84, 250, 'Warum es zum Gallenstau kommen kann', { size: 33, font: F.serif, italic: true, fill: C.ink2 });
  T(po, 1000, 120, 'DATENBLATT 08', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  el('line', { x1: 80, y1: 274, x2: 1000, y2: 274, stroke: C.ink, 'stroke-width': 3 }, po);
  A.fade(po, S('h2') + .5, .5);
  const tub = G(g); PowderTub(tub, 250, 440, 1.65, 'SARM');
  const lv = G(g); Liver(lv, 720, 440, 1.35);
  const ar = Arrow(g, 'M370,440 L490,440', { sw: 6 }); A.draw(ar, .25, .4);
  const tS = W('h1', 'sanfte') - .2, tA = W('h1', 'Anabolika') - .25;
  const tg = Tag(g, 290, 610, 'die „sanfte“ Alternative?', { size: 28, fill: C.blue }); A.pop(tg, tS, .3, 290, 610); sfx(tS + .05, 'pop', .8);
  const sy = G(g); Syringe(sy, 640, 612, .55); T(sy, 720, 623, 'statt Anabolika', { size: 32, weight: 700 });
  A.pop(sy, tA, .3, 740, 612); sfx(tA + .05, 'tick', .7);
  // h2
  const tM = W('h2', 'Männer') - .3, tG = W('h2', 'gelber') - .15, tK = W('h2', 'Klinik') - .25;
  const men = [];
  [150, 300, 450].forEach((x, i) => { const w = G(g); const b = Body(w, x, 790, .72, 1); A.pop(w, tM + i * .1, .3, x, 790); men.push(b); });
  sfx(tM + .05, 'pop', .8);
  A.add(t => men.forEach(b => b.setCol(t < tG ? C.ink2 : C.ochre)));
  const r = RNG(8), bi = G(g);
  for (let i = 0; i < 16; i++) el('circle', { cx: 590 + r() * 190, cy: 405 + r() * 65, r: 9, fill: C.ochre, stroke: C.ink, 'stroke-width': 2 }, bi);
  A.fade(bi, tG, .3); sfx(tG + .05, 'stamp', .7);
  const ey = G(g); Eye(ey, 690, 760, 1.15); T(ey, 690, 860, 'Gelbsucht', { size: 36, weight: 700, anchor: 'middle', fill: C.red });
  A.pop(ey, tG + .1, .3, 690, 760);
  const kl = G(g);
  el('rect', { x: 840, y: 700, width: 150, height: 130, fill: '#FBF8F1', stroke: C.ink, 'stroke-width': 3.5 }, kl);
  el('path', { d: 'M903,722 h24 v24 h24 v24 h-24 v24 h-24 v-24 h-24 v-24 h24 Z', fill: C.red }, kl);
  T(kl, 915, 870, 'Klinik', { size: 36, weight: 700, anchor: 'middle' });
  A.pop(kl, tK, .3, 915, 765); sfx(tK + .05, 'pop', .7);
  shot(0, 0, 0, 520, 480, 1.1, { d: .01 });
  shot(S('h2') - .15, 0, 0, 540, 521, 1.0, { d: .6 });
}});

CELLS.push({ c: 1, r: 0, code: 'A2', title: 'DER STAU IN DER ZELLE', build(g, A) {
  section(S('a1') - .3, 1, '01 · GALLENSTAU');
  const t0 = S('a1') - .2;
  const b1 = G(g); Box(b1, 60, 100, 960, 340, { title: 'WO SARMS WIRKEN', th: 44, tsize: 24 }); A.fade(b1, t0, .3); sfx(t0 + .05, 'whoosh', .6);
  const tR = W('a1', 'Androgenrezeptor') - .25, tD = W('a1', 'docken') - .2, tT = W('a1', 'Testosteron') - .3;
  const rz = G(g); RezeptorAR(rz, 640, 270, .95); A.fade(rz, t0 + .1, .3);
  const rl = T(g, 640, 408, 'Androgenrezeptor', { size: 34, weight: 700, anchor: 'middle', fill: C.rustD }); A.fade(rl, tR, .3); sfx(tR, 'tick', .6);
  const tk = G(g); Token(tk, 0, 0, 'SARM', { size: 32, fill: C.blueL });
  A.add(t => { const k = eOut(P(t, tD, .7)); tk.setAttribute('transform', `translate(${lerp(190, 566, k).toFixed(1)},270)`); tk.setAttribute('opacity', P(t, t0 + .1, .3).toFixed(2)); });
  sfx(tD + .45, 'pop', .8);
  const te = G(g); TMol(te, 885, 250, 36); T(te, 885, 326, 'Testosteron', { size: 28, weight: 700, anchor: 'middle' }); T(te, 885, 356, 'gleiche Andockstelle', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 });
  A.pop(te, tT, .3, 885, 280); sfx(tT + .05, 'pop', .7);
  // a2
  const t2 = S('a2') - .25, tG = W('a2', 'Gallensalze') - .25, tP = W('a2', 'pumpen') - .3;
  const hd = G(g);
  const zl = PumpZelle(hd, A, 300, 520, 470, 330, { t0: tG }); A.fade(hd, t2, .35); sfx(t2 + .05, 'whoosh', .6);
  const li = G(g); iconLiver(li, 160, 620, .95); T(li, 160, 706, 'Leber', { size: 32, weight: 700, anchor: 'middle' }); A.pop(li, t2, .3, 160, 620);
  const lz = T(g, 330, 896, 'Leberzelle', { size: 32, weight: 700 }); A.fade(lz, t2 + .2, .3);
  const gs = G(g); el('circle', { cx: 112, cy: 790, r: 11, fill: C.ochre, stroke: C.ink, 'stroke-width': 2 }, gs); T(gs, 132, 800, 'Gallensalz', { size: 28, weight: 700 }); A.fade(gs, tG, .3); sfx(tG, 'tick', .6);
  const pl = T(g, 700, 896, 'Pumpen', { size: 32, weight: 700, anchor: 'middle', fill: C.blue }); A.fade(pl, tP, .3); sfx(tP, 'rise', .6);
  const kl = G(g); T(kl, 912, 670, 'Gallen-', { size: 28, weight: 700, fill: C.green }); T(kl, 912, 702, 'kanal', { size: 28, weight: 700, fill: C.green }); A.fade(kl, tG + .3, .3);
  shot(S('a1') - .25, 1, 0, 540, 330, 1.07, { d: .8 });
  shot(t2 - .1, 1, 0, 540, 640, 1.07, { d: .7 });
}});

CELLS.push({ c: 0, r: 1, code: 'B1', title: 'DER STAU IN DER ZELLE · II', build(g, A) {
  const t0 = S('a3') - .2, tW = W('a3', 'Wirkstoffe') - .25, tS = W('a3', 'stören') - .15, tP = W('a3', 'Pumpen') - .2, tM = W('a3', 'Menschen') - .25, tN = W('a3', 'nicht') - .1, t4 = W('a4', 'staut') - .3;
  const hd = G(g);
  const z = PumpZelle(hd, A, 70, 130, 560, 410, { t0, t1: tP + .2, t2: t4 });
  A.fade(hd, t0, .3);
  T(hd, 90, 590, 'Leberzelle', { size: 32, weight: 700 }); T(hd, z.cx, 590, 'Gallenkanal', { size: 28, weight: 700, anchor: 'middle', fill: C.green });
  const vt = Tag(g, 895, 165, 'VERMUTUNG', { size: 28, fill: '#FBF8F1', stroke: C.rust, color: C.rust }); A.pop(vt, t0 + .05, .3, 895, 165); sfx(t0 + .1, 'tick', .7);
  z.ys.forEach((yy, i) => {
    const s = G(g); Token(s, 350, yy, 'SARM', { size: 28, fill: C.blueL }); A.pop(s, tW + i * .15, .3, 350, yy);
    const ih = G(g); Inhib(ih, `M412,${yy} L590,${yy}`, { col: C.red, dash: '10 8' }); A.fade(ih, tP + i * .15, .3);
    const q = T(g, 500, yy - 16, '?', { size: 44, weight: 700, anchor: 'middle', fill: C.red }); A.fade(q, tP + .1 + i * .15, .3);
  });
  sfx(tW + .05, 'pop', .7); sfx(tP + .05, 'whip', .6);
  const mn = G(g); Body(mn, 895, 330, .8, 1); T(mn, 895, 465, 'beim Menschen', { size: 30, weight: 700, anchor: 'middle' }); A.pop(mn, tM, .3, 895, 330); sfx(tM + .05, 'pop', .6);
  popStamp(A, Stamp(g, 895, 525, 'NICHT BELEGT', C.red, { size: 34, w: 240, rot: -5 }), tN, 895, 525); sfx(tN + .05, 'stamp', .8); shake(tN + .05, 4, .3);
  // a4
  sfx(t4 + .1, 'rise', .8);
  const tC = W('a4', 'Cholestase') - .2, tL = W('a4', 'Gallenstau') - .2;
  const bx = G(g); Box(bx, 60, 640, 960, 290, { title: 'SO HEISST DAS IN DER MEDIZIN', th: 44, tsize: 24 }); A.fade(bx, W('a4', 'Ärzte') - .2, .3); sfx(W('a4', 'Ärzte') - .15, 'whoosh', .6);
  const c1 = T(g, 90, 800, 'CHOLESTASE', { size: 88, weight: 700, ls: 2, fill: C.red }); A.fade(c1, tC, .25); sfx(tC + .05, 'stamp', .8);
  const c2 = T(g, 92, 876, '= Gallenstau', { size: 56, weight: 700 }); A.fade(c2, tL, .25); sfx(tL + .05, 'tick', .7);
  const du = G(g); el('rect', { x: 660, y: 748, width: 320, height: 84, rx: 12, fill: C.greenL, stroke: C.ink, 'stroke-width': 3.5 }, du);
  el('path', { d: 'M790,752 Q850,738 868,752 L874,828 Q820,842 786,828 Q770,790 790,752 Z', fill: C.ochre, stroke: C.ink, 'stroke-width': 3 }, du);
  T(du, 820, 876, 'Kanal verstopft', { size: 28, weight: 700, anchor: 'middle' });
  A.pop(du, tL, .3, 820, 790);
  shot(S('a3') - .25, 0, 1, 540, 390, 1.06, { d: .8 });
  shot(W('a4', 'Ärzte') - .3, 0, 1, 540, 600, 1.05, { d: .7 });
}});

CELLS.push({ c: 1, r: 1, code: 'B2', title: 'WAS FALLBERICHTE ZEIGEN', build(g, A) {
  section(S('b1') - .3, 2, '02 · FALLBERICHTE');
  const t0 = S('b1') - .2, tV = W('b1', 'Verdachtsfälle') - .25, tZ = W('b1', 'zwölf') - .15, tL = W('b1', 'Leberfällen') - .2, tR = W('b1', 'reiner') - .2;
  const b = G(g); Box(b, 60, 100, 960, 430, { title: 'REVIEW 2024 · VERDACHTSFÄLLE MIT LEBERSCHADEN', th: 44, tsize: 24 }); A.fade(b, t0, .3); sfx(t0 + .05, 'whoosh', .6);
  for (let i = 0; i < 19; i++) {
    const x = 126 + (i % 10) * 92, y = 200 + Math.floor(i / 10) * 92, w = G(g), ic = G(w); iconLiver(ic, x, y, .46);
    A.pop(w, tV + i * .035, .25, x, y);
    if (i >= 12) A.add(t => ic.setAttribute('opacity', (1 - .72 * P(t, tZ, .3)).toFixed(2)));
    else { const m = G(g); el('circle', { cx: x, cy: y, r: 41, fill: 'none', stroke: C.ochre, 'stroke-width': 6 }, m); A.pop(m, tZ + i * .03, .25, x, y); }
  }
  sfx(tV + .05, 'pop', .7); sfx(tV + .4, 'pop', .5); sfx(tZ + .05, 'stamp', .8);
  const n = T(g, 90, 440, '!{12} von 19', { size: 92, weight: 700 }); A.fade(n, tZ, .25);
  const n2 = T(g, 500, 432, 'reiner Gallenstau', { size: 44, weight: 700, fill: C.red }); A.fade(n2, tR, .25); sfx(tR, 'tick', .6);
  const st = StudyTag(g, 90, 492, 'Leciejewska 2024 · Review, v. a. Fallberichte', { size: 20 }); A.fade(st, tL, .3);
  // b2
  const t2 = S('b2') - .25;
  const bx = G(g); Box(bx, 60, 560, 960, 370, { title: 'DIE FOLGEN', th: 44, tsize: 24, tfill: C.red }); A.fade(bx, t2, .3); sfx(t2 + .05, 'whoosh', .6);
  const col = (x, w, lab, draw) => { const c = G(g); draw(c); T(c, x, 850, lab, { size: 32, weight: 700, anchor: 'middle', lh: 36 }); A.pop(c, w, .3, x, 740); sfx(w + .05, 'pop', .7); };
  col(180, W('b2', 'gelbe') - .2, 'gelbe Haut\nund Augen', c => Eye(c, 180, 730, 1.15));
  col(420, W('b2', 'Juckreiz') - .2, 'Juckreiz', c => { iconSkin(c, 420, 735, 1.05); [[362, 660], [410, 646], [462, 660]].forEach(([x, y]) => el('path', { d: `M${x},${y} l10,14 l-12,8 l12,16`, fill: 'none', stroke: C.red, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, c)); });
  col(660, W('b2', 'dunkler') - .2, 'dunkler\nUrin', c => CoffeeCup(c, 660, 725, 1.05));
  col(890, W('b2', 'heller') - .2, 'heller\nStuhl', c => {
    el('path', { d: 'M832,676 L948,676 L936,790 L844,790 Z', fill: '#FBF8F1', stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, c);
    el('path', { d: 'M850,782 Q846,752 868,750 Q864,728 890,726 Q916,728 912,750 Q936,752 930,782 Z', fill: C.beige, stroke: C.ink, 'stroke-width': 3 }, c);
    el('rect', { x: 826, y: 660, width: 128, height: 20, rx: 5, fill: C.ink2, stroke: C.ink, 'stroke-width': 3 }, c);
  });
  shot(S('b1') - .25, 1, 1, 540, 380, 1.07, { d: .8 });
  shot(t2 - .1, 1, 1, 540, 680, 1.07, { d: .7 });
}});

CELLS.push({ c: 0, r: 2, code: 'C1', title: 'WAS FALLBERICHTE ZEIGEN · II', build(g, A) {
  const t0 = S('b3') - .2, tA = W('b3', 'alle') - .2, tM = W('b3', 'Männer') - .2, t19 = W('b3', '19') - .2, t40 = W('b3', '40') - .2;
  const b = G(g); Box(b, 60, 100, 960, 400, { title: 'FALLÜBERSICHT · 7 FÄLLE', th: 44, tsize: 24 }); T(b, 1004, 130, 'Mohamed 2023 · Cureus', { size: 20, font: F.mono, anchor: 'end', fill: C.paper }); A.fade(b, t0, .3); sfx(t0 + .05, 'whoosh', .6);
  const ps = [];
  for (let i = 0; i < 7; i++) { const x = 140 + i * 100, w = G(g); ps.push(Body(w, x, 235, .44, 1)); A.pop(w, tA + i * .05, .25, x, 235); }
  sfx(tA + .05, 'pop', .7);
  A.add(t => ps.forEach(p => p.setCol(t < tM ? C.ink3 : C.rust)));
  const ml = G(g); T(ml, 900, 230, 'alle', { size: 34, weight: 700, anchor: 'middle' }); T(ml, 900, 272, 'Männer', { size: 42, weight: 700, anchor: 'middle', fill: C.rust }); A.pop(ml, tM, .3, 900, 245); sfx(tM + .05, 'stamp', .6);
  const X = a => 120 + a * 14;   // 0–60 Jahre
  const ax = G(g); el('line', { x1: X(0), y1: 420, x2: X(60), y2: 420, stroke: C.ink, 'stroke-width': 3 }, ax);
  [0, 10, 20, 30, 40, 50, 60].forEach(a => { el('line', { x1: X(a), y1: 420, x2: X(a), y2: 432, stroke: C.ink, 'stroke-width': 3 }, ax); T(ax, X(a), 460, a + '', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 }); });
  T(ax, X(60), 486, 'Alter in Jahren', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 });
  A.fade(ax, tM + .2, .3);
  const bd = el('rect', { x: X(19), y: 384, width: 0, height: 34, fill: C.ochre, stroke: C.ink, 'stroke-width': 3 }, g);
  A.add(t => { bd.setAttribute('width', (21 * 14 * eOut(P(t, t19 + .15, Math.max(.3, t40 - t19)))).toFixed(1)); bd.setAttribute('opacity', t < t19 ? 0 : 1); });
  const n1 = T(g, X(19) - 12, 412, '19', { size: 38, weight: 700, anchor: 'end' }); A.fade(n1, t19, .2); sfx(t19 + .05, 'tick', .7);
  const n2 = T(g, X(40) + 12, 412, '40', { size: 38, weight: 700 }); A.fade(n2, t40, .2); sfx(t40 + .05, 'tick', .7);
  // b4
  const t4 = S('b4') - .25, tAb = W('b4', 'Absetzen') - .2, t3 = W('b4', 'drei') - .2, t12 = W('b4', 'zwölf') - .2, tL = W('b4', 'Leberwerte') - .2, tNo = W('b4', 'normal') - .2;
  const M = m => 170 + m * 62;
  const bx = G(g); Box(bx, 60, 530, 960, 400, { title: 'ERHOLUNG IN FALLBERICHTEN', th: 44, tsize: 24 }); T(bx, 1004, 560, 'Kurve schematisch', { size: 20, font: F.mono, anchor: 'end', fill: C.paper });
  el('path', { d: `M${M(0)},600 L${M(0)},850 L${M(13)},850`, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, bx);
  [0, 3, 6, 9, 12].forEach(m => { el('line', { x1: M(m), y1: 850, x2: M(m), y2: 860, stroke: C.ink, 'stroke-width': 3 }, bx); T(bx, M(m), 886, m + '', { size: 24, font: F.mono, anchor: 'middle', fill: C.ink2 }); });
  T(bx, M(13), 916, 'Monate nach dem Absetzen', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 });
  A.fade(bx, t4, .3); sfx(t4 + .05, 'whoosh', .6);
  const zo = el('rect', { x: M(3), y: 640, width: 9 * 62, height: 208, fill: C.greenL, opacity: 1 }, g);
  A.add(t => { zo.setAttribute('width', lerp(6, 9 * 62, eOut(P(t, t12 - .1, .4))).toFixed(1)); });
  A.fade(zo, t3, .25);
  const no = el('line', { x1: M(0), y1: 810, x2: M(13), y2: 810, stroke: C.green, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, g); A.fade(no, t4 + .2, .3);
  const cv = el('path', { d: `M${M(0)},625 C${M(1.5)},640 ${M(2.5)},740 ${M(4.5)},780 S${M(8)},812 ${M(12.6)},818`, fill: 'none', stroke: C.red, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  A.draw(cv, tAb, Math.max(1.2, tNo - tAb)); sfx(tAb + .05, 'tick', .6);
  const ab = T(g, M(0) + 40, 622, 'Leberwerte', { size: 30, weight: 700, fill: C.red }); A.fade(ab, tAb, .3);
  const m3 = T(g, M(7.5), 700, '3 bis 12 Monate', { size: 60, weight: 700, anchor: 'middle' }); A.fade(m3, t12, .25); sfx(t3 + .05, 'pop', .6); sfx(t12 + .05, 'stamp', .7);
  const nt = Tag(g, M(10.3), 756, 'wieder normal', { size: 28, fill: C.green }); A.pop(nt, tNo, .3, M(10.3), 756); sfx(tNo + .05, 'chime', .7);
  shot(S('b3') - .25, 0, 2, 540, 370, 1.07, { d: .8 });
  shot(t4 - .1, 0, 2, 540, 680, 1.07, { d: .7 });
}});

CELLS.push({ c: 1, r: 2, code: 'C2', title: 'AUCH IN STUDIEN', build(g, A) {
  section(S('c1') - .3, 3, '03 · STUDIEN');
  const t0 = S('c1') - .2, tS = W('c1', 'Studien') - .3, tT = W('c1', 'Teil') - .15, tL = W('c1', 'Leberwerte') - .25;
  const b = G(g); Box(b, 60, 100, 960, 350, { title: 'KLINISCHE STUDIEN · SYSTEMATISCHES REVIEW', th: 44, tsize: 24, tfill: C.green }); A.fade(b, t0, .3); sfx(t0 + .05, 'whoosh', .6);
  const ps = [];
  for (let i = 0; i < 14; i++) { const x = 115 + (i % 7) * 82, y = 205 + Math.floor(i / 7) * 112, w = G(g); ps.push(Body(w, x, y, .42, 0)); A.pop(w, tS + i * .04, .25, x, y); }
  sfx(tS + .05, 'pop', .7);
  A.add(t => ps[9].setCol(t < tT ? C.ink2 : C.red)); sfx(tT + .05, 'stamp', .6);
  const rg = el('circle', { cx: 115 + 2 * 82, cy: 317, r: 54, fill: 'none', stroke: C.red, 'stroke-width': 4 }, g); A.pop(rg, tT, .3, 279, 317);
  const lw = G(g); T(lw, 700, 220, 'Leberwert ALT', { size: 38, weight: 700 }); Trend(lw, 982, 207, 1, C.red, 1.3);
  T(lw, 700, 290, 'im Mittel 7,1 %', { size: 44, weight: 700, fill: C.red }); T(lw, 702, 326, 'der Teilnehmenden', { size: 24, font: F.mono, fill: C.ink2 });
  A.pop(lw, tL, .3, 850, 260); sfx(tL + .05, 'rise', .7);
  const st = StudyTag(g, 90, 414, 'Vignali 2023 · 33 Studien', { size: 20 }); A.fade(st, tS + .3, .3);
  // c2
  const t2 = S('c2') - .25, tA = W('c2', '62,9') - .2, tP = W('c2', 'Placebo') - .25, tB = W('c2', '13,3') - .2;
  const bx = G(g); Box(bx, 60, 480, 960, 450, { title: 'EINE STUDIE · ANTEIL MIT ERHÖHTEM ALT', th: 44, tsize: 24 });
  const Y = v => 860 - v * 3.6;
  [0, 25, 50, 75].forEach(v => { el('line', { x1: 170, y1: Y(v), x2: 980, y2: Y(v), stroke: v ? C.ink4 : C.ink, 'stroke-width': v ? 2 : 3.5, 'stroke-dasharray': v ? '6 8' : '' }, bx); T(bx, 156, Y(v) + 8, v + ' %', { size: 22, font: F.mono, anchor: 'end', fill: C.ink2 }); });
  A.fade(bx, t2, .3); sfx(t2 + .05, 'whoosh', .6);
  riseBar(A, g, 380, 170, Y(0), Y(62.9), C.red, tA, .8); sfx(tA + .05, 'rise', .8);
  const c1 = T(g, 480, 720, '', { size: 66, weight: 700, fill: C.red }); counter(A, c1, tA, .8, 0, 62.9, v => fmtDE(v, 1) + ' %'); A.fade(c1, tA, .2);
  const l1 = T(g, 380, 904, 'SARM', { size: 36, weight: 700, anchor: 'middle' }); A.fade(l1, W('c2', 'SARM') - .2 < tA ? W('c2', 'SARM') - .2 : tA, .3);
  const l2 = T(g, 760, 904, 'Placebo', { size: 36, weight: 700, anchor: 'middle' }); A.fade(l2, tP, .3); sfx(tP, 'tick', .6);
  riseBar(A, g, 760, 170, Y(0), Y(13.3), C.ink3, tB, .5); sfx(tB + .05, 'pop', .7);
  const c2 = T(g, 760, 790, '', { size: 56, weight: 700, anchor: 'middle', fill: C.ink2 }); counter(A, c2, tB, .5, 0, 13.3, v => fmtDE(v, 1) + ' %'); A.fade(c2, tB, .2);
  shot(S('c1') - .25, 1, 2, 540, 370, 1.07, { d: .8 });
  shot(t2 - .1, 1, 2, 540, 660, 1.06, { d: .7 });
}});

CELLS.push({ c: 0, r: 3, code: 'D1', title: 'WAS IN DER DOSE IST', build(g, A) {
  section(S('d1') - .3, 4, '04 · INHALT');
  const t0 = S('d1') - .2, tF = W('d1', 'Frage') - .2, tD = W('d1', 'Dose') - .3;
  const tb = G(g); PowderTub(tb, 300, 275, 2.1, 'SARM'); A.pop(tb, t0, .35, 300, 275); sfx(t0 + .05, 'pop', .8);
  const q = T(g, 560, 340, '?', { size: 230, weight: 700, anchor: 'middle', fill: C.rust }); A.pop(q, tF, .35, 560, 270); sfx(tF + .05, 'whoosh', .6);
  const qs = G(g); T(qs, 660, 250, 'Was ist', { size: 54, weight: 700 }); T(qs, 660, 318, 'wirklich drin?', { size: 54, weight: 700, fill: C.rust }); A.fade(qs, tD, .3); sfx(tD + .05, 'stamp', .7);
  // d2
  const t2 = S('d2') - .25, t44 = W('d2', '44') - .2, tO = W('d2', 'online') - .2, tN = W('d2', '23') - .15, tE = W('d2', 'enthielten') - .15;
  const bx = G(g); Box(bx, 60, 460, 960, 470, { title: 'ANALYSE · 44 PRODUKTE AUS DEM INTERNET', th: 44, tsize: 24 }); A.fade(bx, t2, .3); sfx(t2 + .05, 'whoosh', .6);
  const js = [];
  for (let i = 0; i < 44; i++) { const x = 122 + (i % 11) * 83.6, y = 550 + Math.floor(i / 11) * 72, w = G(g); js.push(MiniDose(w, x, y, .8)); A.pop(w, t44 + i * .018, .22, x, y); }
  sfx(t44 + .05, 'pop', .7); sfx(tO + .1, 'tick', .6);
  A.add(t => js.forEach((j, i) => { const on = t > tN + i * .02; j.body.setAttribute('fill', on && i < 23 ? C.blue : '#FBF8F1'); j.setAttribute('opacity', i >= 23 ? (1 - .65 * P(t, tN + .3, .4)).toFixed(2) : 1); }));
  const n = T(g, 90, 890, '!{23} von 44', { size: 78, weight: 700 }); A.fade(n, tN, .25); sfx(tN + .05, 'stamp', .8);
  const n2 = T(g, 430, 868, 'enthielten überhaupt einen SARM', { size: 34, weight: 700 }); A.fade(n2, tE, .3);
  const s = T(g, 432, 902, 'Van Wagoner 2017 · JAMA', { size: 20, font: F.mono, fill: C.ink2 }); A.fade(s, tE + .1, .3);
  shot(S('d1') - .25, 0, 3, 540, 350, 1.08, { d: .8 });
  shot(t2 - .1, 0, 3, 540, 670, 1.06, { d: .7 });
}});

CELLS.push({ c: 1, r: 3, code: 'D2', title: 'WAS IN DER DOSE IST · II', build(g, A) {
  const t0 = S('d3') - .2, tA = W('d3', 'andere') - .2, tM = W('d3', 'Menge') - .25, tE = W('d3', 'Etikett') - .2;
  const b1 = G(g); Box(b1, 60, 100, 465, 450, { title: 'FREMDE STOFFE', th: 44, tsize: 24, tfill: C.red }); A.fade(b1, t0, .3); sfx(t0 + .05, 'whoosh', .6);
  const ds = G(g);
  el('rect', { x: 150, y: 210, width: 285, height: 190, rx: 16, fill: '#FBF8F1', stroke: C.ink, 'stroke-width': 4 }, ds);
  el('rect', { x: 136, y: 172, width: 313, height: 40, rx: 8, fill: C.ink2, stroke: C.ink, 'stroke-width': 4 }, ds);
  A.fade(ds, t0, .3);
  const s1 = G(g); Token(s1, 235, 262, 'SARM', { size: 28, fill: C.blueL }); A.pop(s1, t0 + .2, .3, 235, 262);
  [[365, 262], [212, 342], [292, 334], [376, 342]].forEach(([x, y], i) => { const k = G(g); el('path', { d: `M${x - 30},${y} L${x - 15},${y - 27} L${x + 15},${y - 27} L${x + 30},${y} L${x + 15},${y + 27} L${x - 15},${y + 27} Z`, fill: C.red, stroke: C.ink, 'stroke-width': 3 }, k); T(k, x, y + 12, '?', { size: 34, weight: 700, anchor: 'middle', fill: '#FBF8F1' }); A.pop(k, tA + i * .1, .28, x, y); });
  sfx(tA + .05, 'pop', .8);
  const l1 = G(g); T(l1, 292, 474, '39 %', { size: 66, weight: 700, anchor: 'middle', fill: C.red }); T(l1, 292, 522, 'mit anderen Stoffen', { size: 32, weight: 700, anchor: 'middle' }); A.fade(l1, tA + .2, .3);
  const b2 = G(g); Box(b2, 555, 100, 465, 450, { title: 'FALSCHE MENGE', th: 44, tsize: 24, tfill: C.rustD }); el('line', { x1: 610, y1: 370, x2: 965, y2: 370, stroke: C.ink, 'stroke-width': 3.5 }, b2);
  T(b2, 1004, 172, 'schematisch', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 });
  A.fade(b2, tM - .15, .3); sfx(tM - .1, 'whoosh', .6);
  riseBar(A, g, 700, 110, 370, 200, C.ochreL, tM + .05, .4); riseBar(A, g, 875, 110, 370, 300, C.ochre, tM + .3, .4);
  const e1 = T(g, 700, 402, 'Etikett', { size: 28, weight: 700, anchor: 'middle' }), e2 = T(g, 875, 402, 'Inhalt', { size: 28, weight: 700, anchor: 'middle' }); A.fade(e1, tM, .3); A.fade(e2, tM + .3, .3);
  const nq = G(g); T(nq, 788, 300, '≠', { size: 66, weight: 700, anchor: 'middle', fill: C.red }); A.pop(nq, tE, .3, 788, 280);
  const l2 = G(g); T(l2, 788, 474, '59 %', { size: 66, weight: 700, anchor: 'middle', fill: C.rustD }); T(l2, 788, 522, 'Menge passt nicht', { size: 32, weight: 700, anchor: 'middle' }); A.fade(l2, tE, .3); sfx(tE + .05, 'stamp', .7);
  // d4
  const t4 = S('d4') - .25, tZ = W('d4', 'zugelassen') - .2, tR = W('d4', 'Review') - .25, tK = W('d4', 'kein') - .1;
  const bx = G(g); Box(bx, 60, 580, 960, 350, { title: 'ZULASSUNG ALS ARZNEIMITTEL', th: 44, tsize: 24 }); DocIcon(bx, 160, 760, 1.35); A.fade(bx, t4, .3); sfx(t4 + .05, 'whoosh', .6);
  const row = (y, a, c, t, tx) => { const r = G(g); T(r, 270, y, a, { size: 52, weight: 700 }); T(r, 272, y + 34, c, { size: 22, font: F.mono, fill: C.ink2 }); A.fade(r, t, .3); sfx(t, 'tick', .6); const m = Mark(g, 560, y - 8, false, 1.05); A.pop(m, tx, .3, 560, y - 8); };
  row(710, 'FDA', 'USA', tZ, tK); row(830, 'EMA', 'Europa', tR, tK + .12);
  popStamp(A, Stamp(g, 810, 745, 'KEIN EINZIGER', C.red, { size: 46, w: 340, rot: -6 }), tK, 810, 745); sfx(tK + .05, 'stamp', 1); shake(tK + .05, 5, .3);
  const st = StudyTag(g, 1000, 895, 'Leciejewska 2024 · Review', { size: 20, anchor: 'end' }); A.fade(st, tR, .3);
  shot(S('d3') - .25, 1, 3, 540, 370, 1.07, { d: .8 });
  shot(t4 - .1, 1, 3, 540, 690, 1.07, { d: .7 });
}});

CELLS.push({ c: 0, r: 4, code: 'E1', title: 'WO DAS WISSEN ENDET', build(g, A) {
  section(S('e1') - .3, 5, '05 · GRENZEN');
  const t0 = S('e1') - .2, tF = W('e1', 'Fallberichte') - .25, tM = W('e1', 'Muster') - .2, tH = W('e1', 'Häufigkeit') - .25;
  const b = G(g); Box(b, 60, 100, 960, 380, { title: 'WAS FALLBERICHTE KÖNNEN', th: 44, tsize: 24 }); A.fade(b, t0, .3); sfx(t0 + .05, 'stamp', .6);
  [150, 280, 410].forEach((x, i) => { const w = G(g); DocIcon(w, x, 260, 1.05); A.pop(w, tF + i * .1, .28, x, 260); const m = G(g); iconLiver(m, x, 290, .42); el('circle', { cx: x, cy: 290, r: 40, fill: 'none', stroke: C.ochre, 'stroke-width': 6 }, m); A.pop(m, tM + i * .1, .28, x, 290); });
  sfx(tF + .05, 'pop', .7); sfx(tM + .05, 'chime', .6);
  const l1 = G(g); Mark(l1, 200, 420, true, .8); T(l1, 240, 434, 'Muster', { size: 42, weight: 700, fill: C.green }); A.fade(l1, tM, .3);
  const dv = el('line', { x1: 520, y1: 165, x2: 520, y2: 460, stroke: C.ink4, 'stroke-width': 2, 'stroke-dasharray': '8 6' }, g); A.fade(dv, tH - .1, .3);
  const cr = G(g); for (let i = 0; i < 12; i++) Body(cr, 590 + (i % 6) * 72, 215 + Math.floor(i / 6) * 100, .36, 0, C.ink4);
  T(cr, 770, 316, '? %', { size: 130, weight: 700, anchor: 'middle', fill: C.red }); A.pop(cr, tH, .35, 770, 270); sfx(tH + .05, 'whip', .6);
  const l2 = G(g); Mark(l2, 630, 420, false, .8); T(l2, 670, 434, 'keine Häufigkeit', { size: 42, weight: 700, fill: C.red }); A.fade(l2, tH + .1, .3);
  // e2
  const t2 = S('e2') - .25, tO = W('e2', 'offen') - .15, tS = W('e2', 'SARM') - .25, tB = W('e2', 'Beimischung') - .25, tU = W('e2', 'schuld') - .1;
  const bx = G(g); Box(bx, 60, 510, 960, 420, { title: 'WAS WAR DIE URSACHE?', th: 44, tsize: 24 }); Liver(bx, 800, 720, 1.05); T(bx, 800, 850, 'Leberschaden', { size: 36, weight: 700, anchor: 'middle' }); A.fade(bx, t2, .3); sfx(t2 + .05, 'whoosh', .6);
  const s1 = G(g); Pill(s1, 155, 645, 1.05); T(s1, 235, 658, 'SARM selbst', { size: 40, weight: 700, fill: C.blue }); A.pop(s1, tS, .3, 260, 645); sfx(tS + .05, 'pop', .7);
  const s2 = G(g); Pill(s2, 155, 815, 1.05, { c1: C.red }); T(s2, 235, 828, 'Beimischung', { size: 40, weight: 700, fill: C.red }); A.pop(s2, tB, .3, 260, 815); sfx(tB + .05, 'pop', .7);
  const a1 = G(g); Arrow(a1, 'M475,650 L630,690', { sw: 5, dash: '12 10' }); T(a1, 555, 646, '?', { size: 50, weight: 700, anchor: 'middle', fill: C.rust }); A.fade(a1, tS + .2, .3);
  const a2 = G(g); Arrow(a2, 'M475,810 L630,762', { sw: 5, dash: '12 10' }); T(a2, 565, 840, '?', { size: 50, weight: 700, anchor: 'middle', fill: C.rust }); A.fade(a2, tB + .2, .3);
  popStamp(A, Stamp(g, 880, 610, 'OFFEN', C.rust, { size: 44, w: 200, rot: 6 }), tO, 880, 610); sfx(tO + .05, 'stamp', .8);
  shot(S('e1') - .25, 0, 4, 540, 370, 1.07, { d: .8 });
  shot(t2 - .1, 0, 4, 540, 680, 1.07, { d: .7 });
}});

CELLS.push({ c: 1, r: 4, code: 'E2', title: 'MERKE', build(g, A) {
  section(S('f1') - .3, 6, '06 · MERKE');
  const t0 = S('f1') - .2;
  const cd = G(g); Card(cd, 70, 110, 940, 760, 'MERKE · SARMS & LEBER', { th: 66, tsize: 36 }); A.fade(cd, t0, .35); sfx(t0 + .05, 'stamp', .8);
  const ln = el('line', { x1: 100, y1: 500, x2: 980, y2: 500, stroke: C.ink4, 'stroke-width': 2, 'stroke-dasharray': '8 6' }, g); A.fade(ln, t0 + .2, .3);
  const t1 = W('f1', 'sanftes') - .25, t2 = W('f1', 'niemand') - .25, t3 = W('f1', 'Dose') - .3;
  const r1 = G(g); Mark(r1, 150, 258, false, 1.15); T(r1, 214, 280, 'Kein sanftes Anabolikum', { size: 62, weight: 700, fill: C.red });
  T(r1, 216, 330, 'Fallberichte zeigen Gallenstau,', { size: 26, font: F.mono, fill: C.ink2 }); T(r1, 216, 366, 'Erholung über Monate', { size: 26, font: F.mono, fill: C.ink2 });
  A.pop(r1, t1, .35, 540, 290); sfx(t1 + .05, 'tick', .8);
  const lv = G(g); iconLiver(lv, 880, 400, 1.1); A.pop(lv, t1 + .5, .3, 880, 400); sfx(t1 + .55, 'pop', .5);
  const r2 = G(g); Mark(r2, 150, 588, false, 1.15); T(r2, 214, 610, 'Inhalt oft unklar', { size: 62, weight: 700, fill: C.rustD });
  T(r2, 216, 660, 'Analyse: nur 23 von 44 Produkten', { size: 26, font: F.mono, fill: C.ink2 }); T(r2, 216, 696, 'enthielten einen SARM', { size: 26, font: F.mono, fill: C.ink2 });
  A.pop(r2, t2, .35, 540, 630); sfx(t2 + .05, 'tick', .8);
  const tb = G(g); PowderTub(tb, 880, 735, 1.35, '?'); A.pop(tb, t3, .35, 880, 735); sfx(t3 + .05, 'stamp', .7);
  shot(S('f1') - .25, 1, 4, 540, 490, 1.06, { d: .8 });
}});

CELLS.push({ c: 0, r: 5, code: 'F1', title: 'QUELLEN', build(g, A) {
  const t0 = S('f2') - .4, tM = W('f2', 'Medikament') - .25, tK = W('f2', 'kein') - .2;
  const p = G(g); PowderTub(p, 170, 220, 1.35, 'SARM'); A.fade(p, t0, .4);
  const ar = Arrow(g, 'M275,220 L425,220', { sw: 6, dash: '14 10' }); A.fade(ar, t0 + .1, .3);
  const m = Mark(g, 350, 220, false, 1.25); A.pop(m, tK, .3, 350, 220); sfx(tK + .05, 'stamp', .7);
  const d = G(g); DocIcon(d, 500, 220, 1.2); T(d, 590, 212, 'Zulassung als', { size: 46, weight: 700 }); T(d, 590, 264, 'Medikament', { size: 46, weight: 700, fill: C.red }); A.fade(d, t0, .4);
  const tZ = W('f2', 'zugelassen') - .1, tC = W('f2', 'Kommentare') - .2;
  const lr = T(g, 592, 318, 'laut Review 2024', { size: 24, font: F.mono, fill: C.ink2 }); A.fade(lr, tZ, .3); sfx(tZ + .05, 'tick', .5);
  const bb = G(g); el('path', { d: 'M880,160 h110 a14,14 0 0 1 14,14 v64 a14,14 0 0 1 -14,14 h-60 l-26,28 v-28 h-24 a14,14 0 0 1 -14,-14 v-64 a14,14 0 0 1 14,-14 Z', fill: C.ochreL, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, bb); T(bb, 935, 228, '?!', { size: 60, weight: 700, anchor: 'middle' });
  A.pop(bb, tC, .35, 935, 215); sfx(tC + .05, 'pop', .7);
  const u = el('line', { x1: 590, y1: 280, x2: 812, y2: 280, stroke: C.red, 'stroke-width': 6 }, g); A.draw(u, tM, .3); sfx(tM + .05, 'tick', .6);
  const q = G(g); Box(q, 60, 662, 960, 262, { title: 'QUELLEN (AUSWAHL)', th: 36, tsize: 20 });
  ['Leciejewska 2024 · Eur J Clin Pharmacol (Review)', 'Mohamed 2023 · Cureus (Fallbericht + Übersicht)', 'Vignali 2023 · J Xenobiot (System. Review)', 'Van Wagoner 2017 · JAMA (Produktanalyse)', 'Fallberichte = Muster, kein Beweis'].forEach((s, i) => T(q, 82, 734 + i * 40, s, { size: 22, font: F.mono, fill: i === 4 ? C.rust : C.ink2 }));
  A.fade(q, t0, .4);
  shot(S('f2') - .45, 0, 5, 540, 521, 1.0, { d: .6 }); sfx(S('f2') - .45, 'whoosh', .8);
}});
