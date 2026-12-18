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
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'ANABOLIKA · MUSKEL & HERZ', build(g, A) {
  section(S('c1') - .3, 3, '03 · ANABOLIKA');
  sfx(S('c1') - .05, 'boom', .9); shake(S('c1'), 6, .4);
  // ---- muscle grows, its mitochondria: unclear
  const pm = G(g); Box(pm, 60, 100, 960, 300, { title: 'MUSKEL', th: 40, tsize: 22 });
  A.fade(pm, S('c1') - .2, .35);
  const mus = iconMuscle(g, 0, 0, 1);
  A.add(t => { const k = eOut(P(t, W('c1', 'wächst') - .25, .8)); const s = 1.35 + .45 * k; mus.setAttribute('transform', `translate(250,262) scale(${s.toFixed(3)})`); mus.style.opacity = sstep(P(t, S('c1') - .1, .3)); });
  sfx(W('c1', 'wächst') - .25, 'rise', .7);
  [[110, 170], [395, 175], [120, 350], [390, 352]].forEach(([x, y], i) => { const tm = TMol(g, x, y, 17, { label: 'A' }); A.pop(tm, S('c1') + .2 + i * .12, .35, x, y); });
  const ta = T(g, 250, 388, 'A = Anabolikum', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 }); A.fade(ta, S('c1') + .6, .3);
  const det = Detail(g, 290, 262, 26, 740, 255, 118, 'MITOCHONDRIEN', { labAng: -2.5 });
  [[690, 215, -12], [790, 230, 10], [700, 300, 8], [800, 305, -6]].forEach(([x, y, r]) => Mito(det.inner, x, y, 46, 22, { cristae: 2, sw: 2, rot: r }));
  A.fade(det, W('c1', 'Ob') - .2, .4);
  const q = T(g, 740, 290, '?', { size: 120, weight: 700, anchor: 'middle', fill: C.ochre, halo: 8 }); A.pop(q, W('c1', 'leiden') - .1, .35, 740, 255);
  const un = Stamp(g, 905, 360, 'UNKLAR', C.ochre, { size: 32, w: 170, rot: 6 });
  popStamp(A, un, W('c1', 'unklar') - .1, 905, 360, .8);

  // ---- heart: lab (rat cardiomyocytes) → apoptosis
  const ph = G(g); Box(ph, 60, 415, 960, 330, { title: 'HERZ', th: 40, tsize: 22, tfill: C.red });
  A.fade(ph, S('c1') + .3, .4);
  const hrt = iconHeart(g, 180, 590, 1.05);
  A.add(t => { const b = t > S('c2') ? 1 + .05 * Math.max(0, Math.sin((t - S('c2')) * 7.5)) ** 8 : 1; hrt.setAttribute('transform', `translate(180,590) scale(${(1.05 * b).toFixed(4)})`); hrt.style.opacity = sstep(P(t, S('c2') - .15, .35)); });
  sfx(W('c2', 'Herzen') - .05, 'boom', .45);
  const lab = Tag(g, 600, 482, 'LABOR · Herzmuskelzellen der Ratte', { size: 23, fill: C.ink, w: 470 });
  A.fade(lab, W('c2', 'Labor') - .1, .3); sfx(W('c2', 'Labor') - .05, 'tick', .6);
  const cm = Cardiomyocyte(g, 600, 590, 360, 130);
  A.fade(cm, W('c2', 'Herzmuskelzellen') - .2, .4);
  const hd = Tag(g, 600, 700, 'hohe Dosen', { size: 23, fill: C.rust, w: 170 });
  A.fade(hd, W('c2', 'hohen') - .1, .3);
  // apoptosis: shrink + blebs → fragments
  const tD = W('c2', 'Dosen') + .15;
  A.add(t => { const k = eIO(P(t, tD, .9)); cm.setAttribute('transform', `translate(600,590) scale(${(1 - .22 * k).toFixed(3)})`); cm.style.opacity = t < W('c2', 'Herzmuskelzellen') - .2 ? cm.style.opacity : (1 - sstep(P(t, tD + .9, .25))).toFixed(3); });
  const frags = [[-120, -18, 34], [-40, 26, 30], [40, -26, 36], [118, 10, 28], [0, 0, 22]];
  const fr = frags.map(([dx, dy, r], i) => { const f = G(g); el('circle', { r, fill: C.rosaL, stroke: C.ink, 'stroke-width': 2.4 }, f); el('ellipse', { rx: r * .5, ry: r * .22, fill: C.ochre, stroke: C.ink, 'stroke-width': 1, transform: `rotate(${i * 40})` }, f); if (i === 4) el('circle', { r: r * .55, fill: C.blueL, stroke: C.ink, 'stroke-width': 1.5 }, f); return [f, dx, dy]; });
  A.add(t => { const k = eOut(P(t, tD + .85, .9)); fr.forEach(([f, dx, dy]) => { f.style.display = t < tD + .85 ? 'none' : ''; f.setAttribute('transform', `translate(${(600 + dx * (.55 + .55 * k)).toFixed(1)},${(590 + dy * (.55 + .7 * k)).toFixed(1)})`); f.style.opacity = sstep(P(t, tD + .85, .2)); }); });
  sfx(tD + .85, 'stamp', .55); shake(tD + .9, 4, .3);
  const ap = T(g, 990, 560, 'Apoptose =\nprogrammierter\nZelltod', { size: 26, weight: 600, anchor: 'end', fill: C.red, lh: 30 });
  A.fade(ap, W('c2', 'programmierten') - .15, .35);
  const zr = T(g, 990, 730, 'Zaugg 2001 · Zellkultur', { size: 19, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(zr, W('c2', 'programmierten'), .3);

  // ---- humans: LVEF bars
  const pl = G(g); Box(pl, 60, 760, 960, 160, { title: 'MENSCH · PUMPKRAFT DES HERZENS (EF)', th: 38, tsize: 21, tfill: C.blue });
  A.fade(pl, S('c1') + .45, .4);
  const bars = [['ohne Anabolika', 63, C.green, 838], ['Langzeitnutzer', 52, C.red, 884]];
  bars.forEach(([lab_, v, col, y], i) => {
    T(pl, 300, y + 9, lab_, { size: 25, weight: 600, anchor: 'end' });
    el('rect', { x: 320, y: y - 14, width: 560, height: 28, fill: 'none', stroke: C.ink3, 'stroke-width': 1 }, pl);
    const b = el('rect', { x: 320, y: y - 14, width: 0, height: 28, fill: col }, pl);
    const vt = txt(pl, 0, y + 10, '', { size: 28, weight: 700, fill: col });
    const t0 = (i ? W('c3', 'Herz') - .1 : S('c3') + .05);
    A.add(t => { const k = eOut(P(t, t0, .7)); const wv = 560 * (v / 70) * k; b.setAttribute('width', wv.toFixed(1)); vt.setAttribute('x', (330 + wv).toFixed(1)); vt.textContent = k > 0 ? Math.round(v * k) + ' %' : ''; });
    sfx(t0, 'plot', .6);
  });
  const bs = T(pl, 1000, 908, 'Baggish 2017', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(bs, S('c3') + .3, .3);
  // camera
  shot(S('c1') - .3, 0, 2, 520, 255, 1.12, { d: .85 });
  shot(W('c1', 'Ob') - .25, 0, 2, 560, 300, 1.16, { d: .7 });
  shot(S('c2') - .3, 0, 2, 540, 585, 1.14, { d: .85 });
  shot(tD - .35, 0, 2, 560, 600, 1.22, { d: .6 });
  shot(S('c3') - .1, 0, 2, 540, 840, 1.2, { d: .7 });
}});

// ---------------- C2: Leber (Labor) · Gehirn (Labor) · Gedächtnis (Mensch) ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'ANABOLIKA · LEBER & GEHIRN', build(g, A) {
  // ---- liver: nandrolone blocks complex I and III
  const pv = G(g); Box(pv, 60, 100, 960, 330, { title: 'LEBER', th: 40, tsize: 22, tfill: '#7E3B28' });
  A.fade(pv, S('c4') - .3, .35);
  const lv = iconLiver(g, 185, 250, 1.0); A.fade(lv, S('c4') - .15, .35);
  const lb = Tag(g, 188, 345, 'LABOR · HepG2', { size: 21, fill: C.ink, w: 190 }); A.fade(lb, S('c4') + .2, .3);
  const lb3 = T(g, 188, 384, 'Leberkrebs-Zelllinie', { size: 18, font: F.mono, anchor: 'middle', fill: C.ink2 }); A.fade(lb3, S('c4') + .3, .3);
  const rc = RespChain(g, 320, 245, 680, { top: '', bottom: '' });
  A.fade(rc.g, W('c4', 'Nandrolon') - .4, .4);
  const nan = Token(g, 560, 152, 'Nandrolon', { size: 26, fill: C.rust, color: '#fff', w: 160 });
  A.pop(nan, W('c4', 'Nandrolon') - .1, .35, 560, 152); sfx(W('c4', 'Nandrolon') - .05, 'pop', .6);
  const ib1 = Inhib(g, `M500,166 C440,170 ${rc.pos.I},150 ${rc.pos.I},178`, { color: C.red, sw: 5, bar: 24 });
  const ib2 = Inhib(g, `M620,166 C660,168 ${rc.pos.III},150 ${rc.pos.III},186`, { color: C.red, sw: 5, bar: 24 });
  const tZ = W('c4', 'zwei') - .2;
  A.draw(ib1, tZ, .45); A.draw(ib2, tZ + .3, .45); sfx(tZ + .4, 'stamp', .6); sfx(tZ + .7, 'stamp', .6);
  [[rc.pos.I, 'I'], [rc.pos.III, 'III']].forEach(([x], i) => { const xg = G(g); el('path', { d: `M${x - 28},${245 - 28} L${x + 28},${245 + 28} M${x + 28},${245 - 28} L${x - 28},${245 + 28}`, stroke: C.red, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .9 }, xg); A.pop(xg, tZ + .4 + i * .3, .3, x, 245); });
  // ROS rising from the blocked chain
  const ros = []; for (let i = 0; i < 9; i++) ros.push(Spark(g, 0, 0, 12));
  const tS = W('c4', 'Radikale') - .25;
  A.add(t => ros.forEach((s, i) => { const u = ((t - tS) * .55 + i / 9) % 1, on = t > tS + i * .05 && t < E('c4') + 1.6; s.style.display = on ? '' : 'none'; if (!on) return; const x0 = i % 2 ? rc.pos.I : rc.pos.III, a = (i * 137 + 20) % 360, r = 34 + u * 70; s.setAttribute('transform', `translate(${(x0 + Math.cos(a * Math.PI / 180) * r).toFixed(1)},${(245 + Math.sin(a * Math.PI / 180) * r * .8).toFixed(1)}) scale(${(.6 + u * .5).toFixed(2)})`); s.style.opacity = (1 - u * .8).toFixed(2); }));
  const rl = T(g, 980, 400, 'freie Radikale ↑', { size: 28, weight: 700, anchor: 'end', fill: C.red }); A.fade(rl, W('c4', 'steigen') - .2, .3);
  sfx(W('c4', 'steigen') - .2, 'rise', .6);
  const sr = T(g, 1000, 140, 'Sci Rep 2020', { size: 18, font: F.mono, anchor: 'end', fill: C.paper }); A.fade(sr, S('c4') + .3, .3);

  // ---- brain: excess testosterone → Ca²⁺ overload → cell death (lab)
  const pb = G(g); Box(pb, 60, 445, 960, 290, { title: 'GEHIRN', th: 40, tsize: 22, tfill: C.rosaD });
  A.fade(pb, S('c4') + .3, .4);
  const br = iconBrain(g, 160, 590, 1.05); A.fade(br, S('c5') - .1, .35);
  const nr = Neuron(g, 470, 610, .9); A.fade(nr, W('c5', 'Testosteron') - .3, .4);
  // ER store inside soma
  const er = el('path', { d: 'M440,640 C450,620 480,624 494,640 C504,652 492,662 478,654', fill: 'none', stroke: C.blue, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  A.fade(er, W('c5', 'Testosteron'), .3);
  const tms = [[330, 520], [345, 690], [600, 520]].map(([x, y], i) => { const tm = TMol(g, x, y, 15); A.pop(tm, W('c5', 'Testosteron') - .05 + i * .1, .3, x, y); return tm; });
  sfx(W('c5', 'Testosteron'), 'pop', .5);
  const cas = []; const rr = RNG(21);
  for (let i = 0; i < 16; i++) { const a = rr() * 360, d = 20 + rr() * 140, [tx, ty] = pol(470, 612, a, d * (i < 10 ? .45 : 1)); cas.push([Ion(g, 0, 0, 'ca', { r: 11 }), tx, ty, i * .07]); }
  const tF = W('c5', 'flutet') - .15;
  A.add(t => cas.forEach(([c, tx, ty, d]) => { const k = eOut(P(t, tF + d, .8)); c.style.display = t < tF + d ? 'none' : ''; c.setAttribute('transform', `translate(${lerp(470, tx, k).toFixed(1)},${lerp(645, ty, k).toFixed(1)})`); c.style.opacity = (1 - .75 * sstep(P(t, W('c5', 'sterben') + .4, .6))).toFixed(2); }));
  sfx(tF, 'rise', .6);
  const cal = T(g, 760, 520, 'Ca^{2+} aus dem\nZellspeicher (ER)', { size: 24, weight: 600, fill: C.blue, lh: 28 }); A.fade(cal, W('c5', 'Kalzium') - .1, .3);
  const tDie = W('c5', 'sterben') - .1;
  A.add(t => { const k = sstep(P(t, tDie, .7)); nr.style.filter = k > 0 ? `grayscale(${k.toFixed(2)})` : ''; if (t > W('c5', 'Testosteron') - .3) nr.style.opacity = (1 - .55 * k).toFixed(2); nr.den.style.strokeDasharray = k > .5 ? '14 10' : ''; });
  const xx = Stamp(g, 830, 650, 'ZELLTOD', C.red, { size: 30, w: 190, rot: -6 }); popStamp(A, xx, tDie + .2, 830, 650, .8);
  const lb2 = Tag(g, 830, 712, 'LABOR · Estrada 2006', { size: 20, fill: C.ink, w: 240 }); A.fade(lb2, W('c5', 'Labor') - .2, .3);
  sfx(W('c5', 'Labor') - .15, 'tick', .6);

  // ---- humans: memory vs lifetime dose (schematic)
  const pg = G(g); Box(pg, 60, 750, 960, 170, { title: 'MENSCH · RÄUMLICHES GEDÄCHTNIS', th: 38, tsize: 21, tfill: C.blue });
  A.fade(pg, S('c4') + .45, .4);
  const X0 = 330, Y0 = 900, Wd = 560, Ht = 92;
  el('path', { d: `M${X0},${Y0 - Ht} L${X0},${Y0} L${X0 + Wd},${Y0}`, fill: 'none', stroke: C.ink, 'stroke-width': 2.2 }, pg);
  T(pg, X0 - 12, Y0 - Ht + 22, 'Gedächtnis', { size: 22, weight: 600, anchor: 'end' });
  T(pg, X0 - 12, Y0 - 4, 'Testleistung', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2 });
  T(pg, X0 + Wd, Y0 + 2, 'Gesamtdosis →', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2, halo: 5 });
  const rp = RNG(7); const dots = [];
  for (let i = 0; i < 22; i++) { const u = rp(), x = X0 + 30 + u * (Wd - 60), y = Y0 - Ht + 14 + u * (Ht - 40) + (rp() - .5) * 34; const d = el('circle', { cx: x.toFixed(1), cy: clamp(y, Y0 - Ht + 6, Y0 - 8).toFixed(1), r: 6, fill: C.rust, stroke: C.ink, 'stroke-width': 1 }, g); dots.push(d); A.fade(d, W('c6', 'Gesamtdosis') - .3 + u * .5, .2); }
  const tr = el('line', { x1: X0 + 20, y1: Y0 - Ht + 8, x2: X0 + Wd - 30, y2: Y0 - 26, stroke: C.red, 'stroke-width': 4, 'stroke-dasharray': '10 7' }, g);
  A.draw(tr, W('c6', 'schlechter') - .3, .7); sfx(W('c6', 'schlechter') - .3, 'plot', .7);
  const kn = T(g, 1000, 790, 'Kanayama 2013 · 31 Nutzer · schematisch', { size: 18, font: F.mono, anchor: 'end', fill: C.paper }); A.fade(kn, S('c6') + .2, .3);
  const kz = T(g, 1000, 838, 'Zusammenhang,\nkein Beweis', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2, lh: 22 }); A.fade(kz, W('c6', 'Gedächtnis') - .2, .3);
  // camera
  shot(S('c4') - .3, 1, 2, 540, 265, 1.1, { d: .85 });
  shot(tZ - .25, 1, 2, 545, 250, 1.2, { d: .65 });
  shot(S('c5') - .3, 1, 2, 540, 590, 1.12, { d: .85 });
  shot(tDie - .4, 1, 2, 580, 600, 1.22, { d: .6 });
  shot(S('c6') - .3, 1, 2, 540, 835, 1.15, { d: .8 });
}});
