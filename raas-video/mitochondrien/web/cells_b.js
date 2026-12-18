// =============== Video 3 · Row B: aging (B1 mitophagy + PGC-1α) · (B2 NAD⁺ decline, CD38, ROS loop) ===============

// irregular cell blob (polar noise)
function blobPath(cx, cy, R, amps, seed = 0, sx = 1, sy = 1) {
  const n = 72, pp = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2; let r = R;
    amps.forEach(([k, amp, ph]) => r += R * amp * Math.sin(k * a + ph + seed));
    pp.push([cx + Math.cos(a) * r * sx, cy + Math.sin(a) * r * sy]);
  }
  // smooth closed path through points (Catmull-Rom → Bézier)
  let d = `M${pp[0][0].toFixed(1)},${pp[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pp[(i - 1 + n) % n], p1 = pp[i], p2 = pp[(i + 1) % n], p3 = pp[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
}
// macrophage (immune cell) with kidney nucleus
function Macrophage(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: blobPath(0, 0, 86, [[5, .1, 0], [9, .05, 1.3], [3, .06, .4]]), fill: '#D9E3D2', stroke: C.ink, 'stroke-width': 3 }, g);
  el('path', { d: 'M-34,-20 C-30,-46 22,-50 30,-22 C36,-2 18,4 8,0 C-2,-4 -8,8 -2,22 C-14,36 -40,10 -34,-20Z', fill: '#9DB39A', stroke: C.ink, 'stroke-width': 2.4 }, g);
  [[40, 30], [-44, 40], [30, -52], [-60, -14]].forEach(([dx, dy]) => el('circle', { cx: dx, cy: dy, r: 6, fill: '#B9CDB4', stroke: C.ink2, 'stroke-width': 1.2 }, g));
  return g;
}
// CD38 ecto-enzyme glyph (stalk + two-lobed head), pointing up from membrane at (x,y)
function CD38(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -6, y: -34, width: 12, height: 40, fill: C.rosaD, stroke: C.ink, 'stroke-width': 2 }, g);
  const head = G(g, { transform: 'translate(0,-58)' });
  el('path', { d: 'M-34,6 C-44,-24 -10,-34 -2,-14 L2,-14 C10,-34 44,-24 34,6 C24,22 -24,22 -34,6Z', fill: C.rosa, stroke: C.ink, 'stroke-width': 2.6 }, head);
  el('path', { d: 'M-8,-6 L0,4 L8,-6', fill: 'none', stroke: C.ink, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, head); // active cleft
  g.head = head; return g;
}

// ---------------- B1: Mitophagie (Müllabfuhr) + PGC-1α (Neubau-Schalter) ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'ALTERN · MÜLLABFUHR & NEUBAU', build(g, A) {
  section(S('b1') - .35, 2, '02 · ALTERN');
  // header: young → old mitochondrion + three reasons
  const hd = G(g);
  const young = Mito(hd, 185, 195, 108, 54, { cristae: 6 });
  const old = Mito(hd, 520, 195, 108, 54, { sick: true, cristae: 4 });
  Arrow(hd, 'M308,195 L392,195', { color: C.ink, sw: 5, len: 18, w: 8 });
  T(hd, 350, 172, 'Alter', { size: 28, weight: 700, anchor: 'middle', font: F.mono });
  T(hd, 185, 286, 'jung', { size: 26, anchor: 'middle', font: F.mono, fill: C.ink2 });
  T(hd, 520, 286, 'alt', { size: 26, anchor: 'middle', font: F.mono, fill: C.ink2 });
  A.draw(young, S('b1') - .2, .6, { fillAt: .3 });
  A.draw(old, W('b1', 'nach') - .25, .6, { fillAt: .3 }); sfx(W('b1', 'nach') - .2, 'plot', .6);
  A.fade(hd.querySelector('.arrow'), W('b1', 'Kraftwerke') - .1, .3);
  const reasons = [['1', 'Müllabfuhr', C.rust], ['2', 'Neubau', C.blue], ['3', 'NAD⁺', C.ochre]];
  reasons.forEach(([n, s, col], i) => {
    const rg = G(g, { transform: `translate(700,${128 + i * 66})` });
    Badge(rg, 0, 0, n, { r: 24, fill: col });
    T(rg, 40, 11, s, { size: 32, weight: 700 });
    A.pop(rg, W('b1', 'drei') + i * .16, .35, 700, 128 + i * 66); sfx(W('b1', 'drei') + i * .16, 'pop', .6);
  });
  el('line', { x1: 60, y1: 305, x2: 1020, y2: 305, stroke: C.ink, 'stroke-width': 1.5, 'stroke-dasharray': '6 6' }, g);

  // ---- panel 1: mitophagy as process line ----
  const p1 = G(g);
  Box(p1, 60, 318, 960, 284, { title: '① MITOPHAGIE · DIE MÜLLABFUHR DER ZELLE', th: 42, tsize: 23, tfill: C.rust });
  A.fade(p1, S('b1') + .5, .4);
  const st = G(g); const yS = 448;
  const s1 = Mito(st, 170, yS, 66, 34, { sick: true, cristae: 3 });
  const s2 = G(st); el('circle', { cx: 425, cy: yS, r: 66, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, s2); el('circle', { cx: 425, cy: yS, r: 56, fill: 'rgba(242,211,200,.35)', stroke: C.ink, 'stroke-width': 2 }, s2); Mito(s2, 425, yS, 40, 22, { sick: true, cristae: 2, sw: 2 });
  const s3 = G(st); el('circle', { cx: 680, cy: yS, r: 64, fill: 'rgba(211,226,207,.9)', stroke: C.green, 'stroke-width': 3.5 }, s3); el('ellipse', { cx: 680, cy: yS, rx: 34, ry: 18, fill: 'none', stroke: C.ink3, 'stroke-width': 2, 'stroke-dasharray': '5 5' }, s3);
  const s4 = G(st); const rr = RNG(5); for (let i = 0; i < 9; i++) { const [bx, by] = pol(915, yS, i * 40 + rr() * 20, 18 + rr() * 26); el('circle', { cx: bx, cy: by, r: 7 + rr() * 4, fill: [C.ochreL, C.rosaL, C.blueL][i % 3], stroke: C.ink, 'stroke-width': 1.4 }, s4); }
  const labs = [[170, 'kaputt'], [425, 'umhüllt'], [680, 'verdaut (Lysosom)'], [915, 'Bausteine']];
  const arrs = [[245, 352], [498, 608], [752, 860]].map(([a, b]) => Arrow(st, `M${a},${yS} L${b},${yS}`, { color: C.ink, sw: 3.5, len: 15, w: 7 }));
  [s1, s2, s3, s4].forEach((s, i) => { A.fade(s, S('b2') + .05 + i * .22, .3); A.fade(arrs[i] || s, S('b2') + .17 + i * .22, .25); });
  labs.forEach(([x, s], i) => { const l = T(g, x, yS + 84, s, { size: 25, anchor: 'middle', font: F.mono, fill: C.ink2 }); A.fade(l, S('b2') + .1 + i * .22, .3); });
  [0, 1, 2, 3].forEach(i => sfx(S('b2') + .05 + i * .22, 'tick', .5));
  // tempo bar: shrinks at "langsamer"
  const tb = G(g);
  T(tb, 90, 584, 'Tempo', { size: 24, font: F.mono, weight: 600 });
  el('rect', { x: 180, y: 566, width: 600, height: 22, fill: 'none', stroke: C.ink, 'stroke-width': 1.5 }, tb);
  const bar = el('rect', { x: 180, y: 566, width: 600, height: 22, fill: C.green }, tb);
  const bl = txt(tb, 800, 585, 'jung', { size: 24, font: F.mono, weight: 600, fill: C.green });
  A.fade(tb, S('b2') + .9, .3);
  const tL = W('b2', 'langsamer') - .1;
  A.add(t => { const k = eIO(P(t, tL, .7)); bar.setAttribute('width', (600 * (1 - .62 * k)).toFixed(1)); bar.setAttribute('fill', k > .5 ? C.red : C.green); bl.textContent = k > .5 ? 'alt' : 'jung'; bl.setAttribute('fill', k > .5 ? C.red : C.green); bl.setAttribute('x', (800 - 372 * k).toFixed(1)); });
  sfx(tL, 'whip', .6);
  // the conveyor slows: dashes crawl, a damaged mito queue builds up at station 1
  const queue = [[128, 400, -16], [214, 398, 14], [120, 494, 10], [222, 500, -12]];
  queue.forEach(([x, y, rot], i) => { const q = Mito(g, x, y, 48, 25, { sick: true, cristae: 2, sw: 2.4, rot }); A.pop(q, W('b2', 'Kaputte') + i * .2, .35, x, y); });
  sfx(W('b2', 'Kaputte'), 'pop', .5); sfx(W('b2', 'Kaputte') + .4, 'pop', .5);
  const stau = Stamp(g, 300, 392, 'STAU', C.red, { size: 34, w: 150, rot: -8 });
  popStamp(A, stau, W('b2', 'entsorgt') - .2, 300, 392, .8);

  // ---- panel 2: PGC-1α dimmer + new mitochondria ----
  const p2 = G(g);
  Box(p2, 60, 614, 960, 302, { title: '② BIOGENESE · DER NEUBAU-SCHALTER', th: 42, tsize: 23, tfill: C.blue });
  A.fade(p2, S('b1') + .65, .4);
  const kn = G(g); const kx = 215, ky = 788;
  // scale arc
  for (let i = 0; i <= 10; i++) { const a = 150 + i * 24, [x1, y1] = pol(kx, ky, a, 96), [x2, y2] = pol(kx, ky, a, i % 5 ? 108 : 116); el('line', { x1, y1, x2, y2, stroke: C.ink, 'stroke-width': i % 5 ? 2 : 3.5 }, kn); }
  T(kn, kx - 112, ky + 92, 'leise', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  T(kn, kx + 112, ky + 92, 'laut', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  el('circle', { cx: kx, cy: ky, r: 82, fill: C.blueBg, stroke: C.ink, 'stroke-width': 4 }, kn);
  el('circle', { cx: kx, cy: ky, r: 66, fill: 'url(#gBall)', stroke: C.ink2, 'stroke-width': 1.5 }, kn);
  const needle = el('line', { x1: kx, y1: ky - 48, x2: kx, y2: ky - 78, stroke: C.blue, 'stroke-width': 9, 'stroke-linecap': 'round' }, kn);
  T(kn, kx, ky + 12, 'PGC-1α', { size: 34, weight: 700, anchor: 'middle', halo: 6, haloColor: C.blueBg });
  A.fade(kn, S('b3') - .05, .35);
  const tLe = W('b3', 'leiser') - .15;
  A.add(t => { const a = lerp(62, -72, eIO(P(t, tLe, .9))); needle.setAttribute('transform', `rotate(${a.toFixed(1)},${kx},${ky})`); });
  sfx(tLe, 'whip', .55); sfx(tLe + .5, 'tick', .6);
  // new mitochondria field (6 → 2)
  T(p2, 410, 690, 'neue Kraftwerke', { size: 26, weight: 600 });
  const cnt = txt(p2, 980, 690, '', { size: 34, weight: 700, anchor: 'end', fill: C.blue });
  const fieldT = G(g); A.fade(fieldT, S('b3') + .2, .3);
  const nm = [[470, 752], [620, 744], [770, 756], [920, 746], [545, 852], [700, 862], [855, 852]];
  const mitos = nm.map(([x, y], i) => { const m = Mito(g, x, y, 56, 28, { cristae: 3, sw: 2.4, rot: (i % 3 - 1) * 8 }); A.pop(m, S('b3') + .3 + i * .1, .35, x, y); return m; });
  const keep = [0, 3, 5];
  A.add(t => {
    const k = P(t, W('b3', 'weniger') - .1, 1.0);
    mitos.forEach((m, i) => { if (keep.includes(i)) return; const fk = sstep(clamp(k * 1.6 - i * .08)); m.style.opacity = t < S('b3') + .3 ? m.style.opacity : (1 - .82 * fk).toFixed(3); });
    const n = Math.round(lerp(7, 3, sstep(k))); cnt.textContent = t < S('b3') + .5 ? '' : n + (k > .9 ? ' ↓' : '');
  });
  [S('b3') + .3, S('b3') + .6].forEach(tt => sfx(tt, 'pop', .4));
  sfx(W('b3', 'weniger') - .1, 'plot', .6);
  // camera
  shot(S('b1') - .35, 0, 1, 540, 300, 1.12, { d: .9 });
  shot(S('b2') - .15, 0, 1, 540, 440, 1.2, { d: .75 });
  shot(W('b2', 'Kaputte') - .35, 0, 1, 380, 450, 1.36, { d: .7 });
  shot(S('b3') - .25, 0, 1, 540, 760, 1.18, { d: .85 });
  shot(W('b3', 'weniger') - .3, 0, 1, 560, 770, 1.22, { d: .7 });
}});

// ---------------- B2: NAD⁺ sinkt · CD38 · Teufelskreis ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'ALTERN · NAD⁺ & ENTZÜNDUNG', build(g, A) {
  // ---- panel 3: NAD⁺ decline chart + senescent cell → SASP → macrophage
  const p3 = G(g);
  Box(p3, 60, 100, 960, 360, { title: '③ NAD⁺ SINKT', th: 42, tsize: 23, tfill: C.ochre });
  A.fade(p3, S('b4') - .3, .35);
  const ch = G(g); const X0 = 110, Y0 = 410, Wd = 300, Ht = 220;
  el('path', { d: `M${X0},${Y0 - Ht - 10} L${X0},${Y0} L${X0 + Wd + 10},${Y0}`, fill: 'none', stroke: C.ink, 'stroke-width': 2.5 }, ch);
  T(ch, X0 - 10, Y0 - Ht - 18, 'NAD⁺', { size: 26, weight: 700 });
  T(ch, X0 + Wd + 10, Y0 + 32, 'Alter →', { size: 24, font: F.mono, anchor: 'end' });
  T(ch, X0 + Wd, Y0 - Ht + 6, 'schematisch', { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 });
  const curveD = `M${X0 + 6},${Y0 - Ht + 30} C${X0 + 110},${Y0 - Ht + 40} ${X0 + 170},${Y0 - 90} ${X0 + Wd},${Y0 - 50}`;
  const curve = el('path', { d: curveD, fill: 'none', stroke: C.ochre, 'stroke-width': 6, 'stroke-linecap': 'round' }, ch);
  A.fade(ch, S('b4') - .1, .3);
  A.draw(curve, W('b4', 'sinkt') - .35, 1.0); sfx(W('b4', 'sinkt') - .3, 'plot', .7);
  const look = samplePath(curveD); const dot = el('circle', { r: 11, fill: C.red, stroke: C.ink, 'stroke-width': 2 }, ch);
  A.add(t => { const [x, y] = look.at(eIO(P(t, W('b4', 'sinkt') - .35, 1.0))); dot.setAttribute('cx', x.toFixed(1)); dot.setAttribute('cy', y.toFixed(1)); });
  // senescent cell
  const sen = G(g);
  el('path', { d: blobPath(640, 300, 105, [[2, .22, .3], [5, .07, 0], [7, .04, 2]], 0, 1.15, .82), fill: C.beige, stroke: C.ink, 'stroke-width': 3 }, sen);
  el('ellipse', { cx: 625, cy: 296, rx: 50, ry: 38, fill: C.beigeD, stroke: C.ink, 'stroke-width': 2.4 }, sen);
  el('ellipse', { cx: 625, cy: 296, rx: 50, ry: 38, fill: 'url(#stipL)', opacity: .35 }, sen);
  T(sen, 640, 412, 'gealterte Zelle', { size: 25, weight: 600, anchor: 'middle' });
  T(sen, 640, 440, '(seneszent)', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  A.draw(sen, W('b4', 'Gealterte') - .2, .6, { fillAt: .3 }); sfx(W('b4', 'Gealterte') - .2, 'pop', .5);
  // macrophage moves in
  const mac = Macrophage(g, 0, 0, .72);
  const macLab = T(g, 925, 420, 'Immunzelle', { size: 25, weight: 600, anchor: 'middle' });
  const tAn = W('b4', 'locken') - .1;
  A.add(t => { const k = eOut(P(t, tAn, 1.1)); const x = lerp(1060, 925, k), y = lerp(250, 300, k); mac.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(.72)`); mac.style.opacity = sstep(P(t, tAn, .4)); });
  A.fade(macLab, tAn + .5, .3);
  // SASP particles stream from cell to the right
  const sasp = []; for (let i = 0; i < 10; i++) sasp.push(el('path', { d: 'M-7,5 L0,-7 L7,5Z', fill: C.red, stroke: C.ink, 'stroke-width': 1 }, g));
  const tSig = W('b4', 'Entzündungssignale') - .15;
  A.add(t => sasp.forEach((e, i) => {
    const u = ((t - tSig) * .55 + i / 10) % 1; const on = t > tSig + i * .06 && t < S('b5') + 1.5;
    e.style.display = on ? '' : 'none'; if (!on) return;
    const x = 740 + u * 140, y = 300 + Math.sin(i * 2.1 + u * 6) * 40 - 20 + (i % 3) * 18;
    e.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(u * 200 + i * 40).toFixed(0)})`); e.style.opacity = (1 - u * .6).toFixed(2);
  }));
  const sl = T(g, 810, 186, 'Entzündungssignale', { size: 24, weight: 600, anchor: 'middle', fill: C.red }); A.fade(sl, tSig, .3);
  sfx(tSig, 'rise', .5);

  // ---- panel 4: CD38 on immune cells degrades NAD⁺ and NMN
  const p4 = G(g);
  Box(p4, 60, 475, 960, 215, { title: 'CD38 · BAUT NAD⁺ UND NMN AB', th: 40, tsize: 22, tfill: C.rosaD });
  A.fade(p4, S('b4') + .25, .4);
  const mem = G(g);
  el('rect', { x: 80, y: 640, width: 920, height: 34, fill: 'url(#lipid)', stroke: C.ink, 'stroke-width': 1.2 }, mem);
  T(mem, 670, 630, 'Membran der Immunzelle', { size: 17, font: F.mono, anchor: 'middle', fill: C.ink2, halo: 5 });
  const enz = [280, 540, 800].map(x => CD38(mem, x, 640, .95));
  T(mem, 92, 566, 'CD38', { size: 34, weight: 700, fill: C.rosaD });
  A.fade(mem, S('b5') - .1, .35); sfx(W('b5', 'CD38') - .1, 'pop', .6);
  // tokens fall onto enzymes and get cut
  const toks = [['NAD⁺', 280, 0], ['NMN', 540, .35], ['NAD⁺', 800, .7], ['NMN', 280, 1.25], ['NAD⁺', 540, 1.6]];
  const tF = W('b5', 'frisst') - .45;
  toks.forEach(([lab, x, d], i) => {
    const tk = Token(g, 0, 0, lab, { size: 22, fill: lab === 'NMN' ? C.blueL : C.ochreL, w: 84 });
    const fA = G(g), fB = G(g);
    el('rect', { x: -22, y: -13, width: 40, height: 26, rx: 12, fill: lab === 'NMN' ? C.blueL : C.ochreL, stroke: C.ink, 'stroke-width': 1.5 }, fA);
    el('rect', { x: -18, y: -13, width: 36, height: 26, rx: 12, fill: lab === 'NMN' ? C.blueL : C.ochreL, stroke: C.ink, 'stroke-width': 1.5 }, fB);
    const t0 = tF + d;
    A.add(t => {
      const fall = P(t, t0, .55), cut = P(t, t0 + .55, .8);
      tk.style.display = (t >= t0 && t < t0 + .6) ? '' : 'none';
      tk.setAttribute('transform', `translate(${x},${lerp(520, 568, eIn(fall)).toFixed(1)})`);
      const on = t >= t0 + .55 && t < t0 + 1.5; [fA, fB].forEach((f, j) => { f.style.display = on ? '' : 'none'; const dx = (j ? 1 : -1) * (24 + 60 * eOut(cut)), dy = 570 - 30 * eOut(cut) + (j ? 10 : -6); f.setAttribute('transform', `translate(${(x + dx).toFixed(1)},${dy.toFixed(1)}) rotate(${((j ? 1 : -1) * 70 * cut).toFixed(0)})`); f.style.opacity = (1 - sstep(P(t, t0 + 1.0, .5))).toFixed(2); });
    });
    sfx(t0 + .55, 'tick', .7);
  });
  const ms = T(g, 1004, 502, 'Mausstudien · Nature Metabolism 2020', { size: 18, font: F.mono, anchor: 'end', fill: C.paper });
  A.fade(ms, S('b5') + .4, .3);

  // ---- panel 5: ROS vicious cycle (hypothesis)
  const p5 = G(g);
  Box(p5, 60, 705, 960, 210, { title: 'FREIE RADIKALE', th: 40, tsize: 22, tfill: C.red });
  A.fade(p5, S('b4') + .4, .4);
  const mA = Mito(g, 330, 830, 84, 42, { sick: true, cristae: 3 });
  const mB = Mito(g, 760, 830, 84, 42, { cristae: 3 });
  const mB2 = Mito(g, 760, 830, 84, 42, { sick: true, cristae: 3 });
  A.fade(mA, S('b6') - .1, .35); A.fade(mB, S('b6') + .1, .35, W('b6', 'schädigen') + .3, .5); A.fade(mB2, W('b6', 'schädigen') + .3, .5);
  T(g, 330, 896, 'defekt', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  const sparks = []; for (let i = 0; i < 7; i++) sparks.push(Spark(g, 0, 0, 13));
  const tR = W('b6', 'Radikale') - .3;
  A.add(t => sparks.forEach((s, i) => {
    const u = ((t - tR) * .6 + i / 7) % 1, on = t > tR + i * .05 && t < E('b6') + 1.6;
    s.style.display = on ? '' : 'none'; if (!on) return;
    const x = lerp(420, 670, u), y = 830 + Math.sin(u * Math.PI * 2 + i) * 30 - Math.sin(u * Math.PI) * 40;
    s.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(u * 360).toFixed(0)})`);
  }));
  const rosL = T(g, 545, 770, 'freie Radikale (ROS)', { size: 24, weight: 600, anchor: 'middle', fill: C.red });
  A.fade(rosL, tR, .3); sfx(tR, 'rise', .55);
  // loop arrow back
  const loop = Arrow(g, 'M850,800 C960,740 960,920 850,870 M840,872 C760,930 420,930 340,880', { color: C.red, sw: 4, len: 16, w: 7 });
  A.draw(loop, W('b6', 'Teufelskreis') - .45, .8);
  const tk = Stamp(g, 545, 850, 'TEUFELSKREIS', C.red, { size: 32, w: 290, rot: -4 });
  popStamp(A, tk, W('b6', 'Teufelskreis') - .1, 545, 850, .9);
  const hyp = T(g, 990, 752, 'Hypothese · Belege gemischt', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 });
  A.fade(hyp, W('b6', 'Teufelskreis') + .2, .3);
  // camera
  shot(S('b4') - .3, 1, 1, 330, 290, 1.25, { d: .85 });
  shot(W('b4', 'Gealterte') - .35, 1, 1, 700, 300, 1.22, { d: .8 });
  shot(S('b5') - .3, 1, 1, 540, 590, 1.15, { d: .8 });
  shot(S('b6') - .3, 1, 1, 540, 810, 1.2, { d: .8 });
  shot(W('b6', 'Teufelskreis') - .3, 1, 1, 545, 830, 1.34, { d: .6, bump: .03 });
}});
