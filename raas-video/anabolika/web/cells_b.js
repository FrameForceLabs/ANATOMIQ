// =============== B2: three pathways · C1: muscle fibre mechanism · C2: satellite cells + memory ===============

// ---------------- B2: three ways testosterone acts ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'DREI WIRKWEGE', build(g, A) {
  const tB1 = S('b1');
  section(tB1 - .3, 2, '02 · DREI WIRKWEGE');
  const hex = TMol(g, 540, 150, 58);
  T(g, 618, 140, 'Testosteron', { size: 40, weight: 700, fill: C.rust });
  T(g, 618, 178, 'im Blut', { size: 26, fill: C.ink2 });
  A.pop(hex, tB1 - .2, .4, 540, 150); sfx(tB1 - .15, 'pop', .7);
  const cols = [
    { x: 190, head: 'direkt', sub: 'am Androgenrezeptor', col: C.rust },
    { x: 540, head: 'DHT', sub: 'via 5α-Reduktase', col: C.rustD },
    { x: 870, head: 'Östradiol', sub: 'via Aromatase', col: C.blue },
  ];
  const tCol = [S('b2'), S('b3'), S('b4')];
  cols.forEach((c, i) => {
    const ar = Arrow(g, `M540,${212} C540,250 ${c.x},236 ${c.x},300`, { color: C.ink, sw: 4, len: 18, w: 8 });
    A.draw(ar, tB1 + .15 + i * .2, .5);
    const hb = G(g);
    el('rect', { x: c.x - 150, y: 306, width: 300, height: 92, rx: 4, fill: 'rgba(243,238,227,.96)', stroke: c.col, 'stroke-width': 4 }, hb);
    T(hb, c.x, 350, c.head, { size: 40, weight: 700, fill: c.col, anchor: 'middle' });
    const sub = T(hb, c.x, 386, c.sub, { size: 25, weight: i ? 600 : 400, fill: i ? C.ink : C.ink2, anchor: 'middle' });
    A.pop(hb, tB1 + .35 + i * .2, .35, c.x, 352);
    // highlight the active column
    const hl = el('rect', { x: c.x - 162, y: 296, width: 324, height: 600, rx: 8, fill: 'none', stroke: c.col, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, g);
    A.fade(hl, tCol[i] - .1, .25, (tCol[i + 1] || S('b5')) - .15, .25);
  });
  sfx(tB1 + .15, 'whip', .5); sfx(tB1 + .35, 'pop', .5);
  // targets
  const rows = [
    [[iconMuscle, 'Muskel', 'Muskel', 'b2', .62], [iconBone, 'Knochen', 'Knochen', 'b2', .55], [iconRBC, 'Blutbildung', 'Blutbildung', 'b2', .62]],
    [[iconSkin, 'Haut · Talg', 'Haut', 'b3', .58], [iconFollicle, 'Haarwurzel', 'Haarwurzeln', 'b3', .62], [iconProstate, 'Prostata', 'Prostata', 'b3', .58]],
    [[iconBone, 'Knochen', null, 'b4', .55], [iconBrain, 'Gehirn · Libido', null, 'b4', .55], [iconBreast, 'Brustdrüse', null, 'b4', .58]],
  ];
  rows.forEach((rw, i) => rw.forEach(([fn, lab, word, seg, sc], j) => {
    const cx = cols[i].x, y = 486 + j * 116, gi = G(g);
    fn(gi, cx - 92, y, sc * 1.22);
    T(gi, cx - 12, y + 11, lab, { size: 31, weight: 600 });
    const t0 = word ? W(seg, word) - .15 : W('b4', 'Östrogen') + .05 + j * .28;
    A.pop(gi, t0, .35, cx - 92, y); sfx(t0, 'pop', .45);
  }));
  // side effects row
  const fx = [
    { x: 190, s: 'Hämatokrit ↑', t: W('b2', 'Blutbildung') + .4, col: C.ink2 },
    { x: 540, s: 'Akne · Haarausfall', t: W('b5', 'Akne') - .1, col: C.red },
    { x: 870, s: 'Gynäkomastie', t: W('b5', 'Brustwachstum') - .1, col: C.red },
  ];
  fx.forEach(f => { const st = Stamp(g, f.x, 836, f.s, f.col, { w: 296, size: 32, rot: -3 }); if (f.col === C.red) popStamp(A, st, f.t, f.x, 836, .7); else A.pop(st, f.t, .35, f.x, 836); });
  T(g, 540, 912, 'Anabole und androgene Wirkung laufen über denselben Rezeptor – sie lassen sich nicht sauber trennen.', { size: 18, font: F.mono, fill: C.ink2, anchor: 'middle' });
  // camera
  shot(tB1 - .3, 1, 1, 540, 440, .96, { d: .9 });
  shot(tCol[0] - .25, 1, 1, 215, 596, 1.2, { d: .75 });
  shot(tCol[1] - .25, 1, 1, 545, 596, 1.2, { d: .7 });
  shot(tCol[2] - .25, 1, 1, 860, 596, 1.2, { d: .7 });
  shot(S('b5') - .2, 1, 1, 540, 700, 1.02, { d: .8 });
}});

// ---------------- C1: inside the muscle fibre ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'IN DER MUSKELFASER · REZEPTOR → GEN → EIWEISS', build(g, A) {
  const tC1 = S('c1'), tC2 = S('c2'), tC3 = S('c3');
  section(tC1 - .4, 3, '03 · IN DER MUSKELFASER');
  // capillary
  const cap = G(g);
  el('rect', { x: 60, y: 120, width: 960, height: 64, rx: 32, fill: '#E9B3A6', stroke: C.ink, 'stroke-width': 3.5 }, cap);
  el('rect', { x: 60, y: 120, width: 960, height: 64, rx: 32, fill: 'url(#gTube)' }, cap);
  T(cap, 84, 112, 'Blut (Kapillare)', { size: 24, font: F.mono, fill: C.ink2 });
  const rbc = [...Array(5)].map((_, i) => { const e = el('ellipse', { cx: 0, cy: 152, rx: 20, ry: 12, fill: C.red, stroke: C.ink, 'stroke-width': 1.5, opacity: .8 }, cap); return e; });
  const tm = [...Array(6)].map(() => TMol(cap, 0, 152, 15));
  A.add(t => { rbc.forEach((e, i) => e.setAttribute('cx', (90 + ((t * 70 + i * 190) % 900)).toFixed(1))); tm.forEach((m, i) => m.setAttribute('transform', `translate(${(100 + ((t * 55 + i * 160) % 880)).toFixed(1)},152)`)); });
  // membrane (sarcolemma)
  const mem = G(g);
  el('rect', { x: 60, y: 214, width: 960, height: 60, fill: 'url(#lipid)' }, mem);
  el('line', { x1: 60, y1: 214, x2: 1020, y2: 214, stroke: C.ink, 'stroke-width': 1.5 }, mem);
  el('line', { x1: 60, y1: 274, x2: 1020, y2: 274, stroke: C.ink, 'stroke-width': 1.5 }, mem);
  T(g, 1010, 306, 'Zellmembran', { size: 24, font: F.mono, fill: C.ink2, anchor: 'end' });
  // myofibrils (right)
  const myo = G(g); const myoIn = G(myo);
  for (let k = 0; k < 4; k++) {
    const y = 600 + k * 76;
    el('rect', { x: 660, y, width: 360, height: 56, rx: 26, fill: C.rosa, stroke: C.ink, 'stroke-width': 2.5 }, myoIn);
    for (let x = 676; x < 1006; x += 44) { el('rect', { x: x + 10, y: y + 4, width: 22, height: 48, fill: C.rosaD, opacity: .7 }, myoIn); el('line', { x1: x, y1: y + 2, x2: x, y2: y + 54, stroke: C.ink, 'stroke-width': 1.6 }, myoIn); }
  }
  T(myo, 1010, 584, 'Myofibrillen', { size: 26, weight: 600, anchor: 'end' });
  A.add(t => { const k = eIO(P(t, W('c3', 'Muskeleiweiß') - .2, 1.6)); myoIn.setAttribute('transform', `translate(840,752) scale(${(1 + .07 * k).toFixed(4)},${(1 + .12 * k).toFixed(4)}) translate(-840,-752)`); });
  // nucleus
  const nuc = G(g);
  el('ellipse', { cx: 320, cy: 790, rx: 262, ry: 132, fill: '#E8DDF0', stroke: C.ink, 'stroke-width': 5 }, nuc);
  el('ellipse', { cx: 320, cy: 790, rx: 250, ry: 120, fill: 'none', stroke: C.ink, 'stroke-width': 1.6 }, nuc);
  [[214, 664], [430, 668]].forEach(([x, y]) => el('rect', { x: x - 13, y: y - 10, width: 26, height: 20, fill: '#E8DDF0', stroke: 'none' }, nuc));
  T(nuc, 150, 744, 'Zellkern', { size: 28, weight: 700, fill: '#5E4B7A' });
  // DNA helix
  const dna = G(nuc); const pa = [], pb = [];
  for (let x = 110; x <= 540; x += 6) { pa.push([x, 800 + 22 * Math.sin((x - 110) / 26)]); pb.push([x, 800 - 22 * Math.sin((x - 110) / 26)]); }
  for (let x = 116; x <= 540; x += 13) { const s = 22 * Math.sin((x - 110) / 26); el('line', { x1: x, y1: 800 + s, x2: x, y2: 800 - s, stroke: C.ink3, 'stroke-width': 2 }, dna); }
  el('polyline', { points: pts(pa), fill: 'none', stroke: C.blue, 'stroke-width': 4 }, dna);
  el('polyline', { points: pts(pb), fill: 'none', stroke: C.rust, 'stroke-width': 4 }, dna);
  const are = el('rect', { x: 292, y: 770, width: 84, height: 60, rx: 8, fill: C.ochre, opacity: .0 }, nuc);
  const areT = Tag(nuc, 334, 868, 'ARE', { size: 22, fill: C.ochre, color: C.ink, w: 80 });
  T(nuc, 440, 868, 'DNA', { size: 24, font: F.mono, weight: 600, fill: C.ink2 });
  // receptor complexes in cytoplasm
  const mkAR = (p, x, y) => { const gg = G(p, { transform: `translate(${x},${y})` }); el('path', { d: 'M-34,-26 C-10,-44 30,-36 36,-8 C40,14 24,34 0,34 C-26,34 -40,14 -34,-26Z M-6,-12 a12,12 0 1 0 0.1,0Z', fill: C.rust, 'fill-rule': 'evenodd', stroke: C.ink, 'stroke-width': 2.5 }, gg); return gg; };
  const ar1 = mkAR(g, 250, 420), ar2 = mkAR(g, 400, 460);
  const hsp = [[250, 420, -44, -18], [250, 420, 38, 28], [400, 460, -40, 24], [400, 460, 42, -20]].map(([x, y, dx, dy]) => { const e = G(g, { transform: `translate(${x + dx},${y + dy})` }); el('circle', { r: 17, fill: C.ink4, stroke: C.ink, 'stroke-width': 2 }, e); T(e, 0, 6, 'HSP', { size: 12, weight: 700, anchor: 'middle', fill: C.ink }); return { e, x: x + dx, y: y + dy, dx, dy }; });
  const arLab = G(g);
  T(arLab, 470, 400, 'Androgenrezeptor', { size: 32, weight: 700, fill: C.rust, halo: 6 });
  T(arLab, 470, 432, '+ Hitzeschockproteine (HSP)', { size: 22, font: F.mono, fill: C.ink2, halo: 5 });
  A.fade(arLab, -1, .01, tC3 - .5, .3);
  // ligand path into the cell
  const lig = [TMol(g, 0, 0, 15), TMol(g, 0, 0, 15)];
  const lp1 = samplePath('M250,152 C250,220 244,300 246,412'), lp2 = samplePath('M400,152 C404,240 398,360 402,452');
  const tBind = W('c1', 'bindet') - .3;
  A.add(t => lig.forEach((m, i) => { const u = eIO(P(t, tBind + i * .25, .9)); const [x, y] = (i ? lp2 : lp1).at(u); m.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); m.style.display = t < tBind ? 'none' : ''; }));
  // HSPs fall off after binding
  const tOff = W('c1', 'Androgenrezeptor');
  A.add(t => hsp.forEach(h => { const k = eOut(P(t, tOff, .8)); h.e.setAttribute('transform', `translate(${(h.x + h.dx * 1.4 * k).toFixed(1)},${(h.y + h.dy * 1.4 * k + 30 * k).toFixed(1)})`); h.e.style.opacity = 1 - k; }));
  // complexes pair up and move into nucleus (c2)
  const tMove = S('c2'), tDock = W('c2', 'DNA') - .2;
  A.add(t => {
    const k1 = eIO(P(t, tMove, .8)), k2 = eIO(P(t, tMove + .7, 1.0));
    const pos = (x0, y0, side) => { let x = lerp(x0, 325 + side * 22, k1), y = lerp(y0, 560, k1); x = lerp(x, 334 + side * 22, k2); y = lerp(y, 780, k2); return [x, y]; };
    const [x1, y1] = pos(250, 420, -1), [x2, y2] = pos(400, 460, 1);
    ar1.setAttribute('transform', `translate(${x1.toFixed(1)},${y1.toFixed(1)})`); ar2.setAttribute('transform', `translate(${x2.toFixed(1)},${y2.toFixed(1)})`);
    lig[0].setAttribute('transform', t > tBind + .9 ? `translate(${(x1 - 4).toFixed(1)},${(y1 - 8).toFixed(1)})` : lig[0].getAttribute('transform'));
    lig[1].setAttribute('transform', t > tBind + 1.15 ? `translate(${(x2 - 4).toFixed(1)},${(y2 - 8).toFixed(1)})` : lig[1].getAttribute('transform'));
    are.setAttribute('opacity', (.7 * sstep(P(t, tDock, .4))).toFixed(3));
  });
  A.fade(areT, tDock, .3);
  sfx(tMove, 'whip', .45); sfx(tDock + .1, 'pop', .7);
  const gene = Tag(g, 610, 742, 'GENE AN', { size: 28, fill: C.green, w: 170 });
  A.pop(gene, W('c2', 'schaltet') - .1, .35, 610, 742); sfx(W('c2', 'schaltet'), 'pop', .6);
  // mRNA -> ribosomes -> protein -> myofibrils (c3)
  const mr = el('path', { d: 'M360,772 C380,720 420,690 430,664 C440,620 500,560 560,530', fill: 'none', stroke: C.green, 'stroke-width': 5, 'stroke-dasharray': '2 7', 'stroke-linecap': 'round' }, g);
  A.draw(mr, W('c2', 'Gene') + .1, .9);
  const ribo = G(g);
  [[572, 520], [612, 500]].forEach(([x, y]) => { el('ellipse', { cx: x, cy: y - 8, rx: 20, ry: 12, fill: C.ochre, stroke: C.ink, 'stroke-width': 2 }, ribo); el('ellipse', { cx: x, cy: y + 8, rx: 15, ry: 9, fill: C.ochreL, stroke: C.ink, 'stroke-width': 2 }, ribo); });
  A.pop(ribo, tC3 - .4, .35, 590, 510);
  const chainP = samplePath('M620,500 C660,480 700,520 720,580');
  const beads = [...Array(9)].map(() => el('circle', { r: 7, fill: C.rosaD, stroke: C.ink, 'stroke-width': 1.5 }, g));
  A.add(t => beads.forEach((b, i) => { const k = P(t, tC3 + i * .12, .4); const [x, y] = chainP.at(i / 9 * eOut(clamp((t - tC3) / 1.4))); b.setAttribute('cx', x.toFixed(1)); b.setAttribute('cy', y.toFixed(1)); b.style.opacity = k; }));
  const eiw = T(g, 640, 462, 'Eiweiß', { size: 28, weight: 700, fill: C.rosaD, halo: 6 }); A.fade(eiw, tC3 + .3, .3);
  // balance: synthesis vs breakdown
  const bal = G(g);
  el('rect', { x: 690, y: 318, width: 330, height: 128, fill: 'rgba(243,238,227,.95)', stroke: C.ink, 'stroke-width': 2.5 }, bal);
  T(bal, 706, 352, 'Aufbau', { size: 24, weight: 700, fill: C.green });
  T(bal, 706, 392, 'Abbau', { size: 24, weight: 700, fill: C.ink2 });
  const bUp = el('rect', { x: 790, y: 334, width: 110, height: 22, fill: C.green }, bal);
  el('rect', { x: 790, y: 374, width: 110, height: 22, fill: C.ink4 }, bal);
  T(bal, 706, 432, 'Proteinsynthese +27 % (Griggs 1989)', { size: 16, font: F.mono, fill: C.ink2 });
  A.pop(bal, tC3 + .1, .35, 855, 382);
  A.add(t => bUp.setAttribute('width', (110 + 100 * eOut(P(t, W('c3', 'als'), .9))).toFixed(1)));
  // step badges
  [[218, 300, 1, tBind + .3], [196, 420, 2, tOff], [288, 600, 3, tMove + .3], [248, 840, 4, tDock], [650, 540, 5, tC3 + .2]].forEach(([x, y, n, t0]) => { const b = Badge(g, x, y, n, { r: 22, fill: C.ink }); A.pop(b, t0, .3, x, y); });
  // camera
  shot(tC1 - .4, 0, 2, 330, 360, 1.32, { d: 1.0, bump: .2 });
  shot(tMove - .2, 0, 2, 340, 660, 1.25, { d: .9 });
  shot(W('c2', 'schaltet') - .2, 0, 2, 450, 640, 1.08, { d: .7 });
  shot(tC3 - .2, 0, 2, 700, 560, 1.12, { d: .8 });
}});

// ---------------- C2: satellite cells · myonuclei · muscle memory ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'SATELLITENZELLEN · MUSKELGEDÄCHTNIS', build(g, A) {
  const tC4 = S('c4'), tC5 = S('c5');
  T(g, 80, 140, 'Neue Zellkerne für die Faser', { size: 38, weight: 700 });
  const fiber = (p, cx, cy, r, n, extra = []) => {
    const gg = G(p);
    el('circle', { cx, cy, r: r + 12, fill: 'none', stroke: C.ink2, 'stroke-width': 1.5, 'stroke-dasharray': '3 4' }, gg); // basal lamina
    el('circle', { cx, cy, r, fill: C.rosa, stroke: C.ink, 'stroke-width': 4 }, gg);
    const rr = RNG(r); for (let i = 0; i < 40; i++) { const a = rr() * 6.28, d = Math.sqrt(rr()) * (r - 18); el('circle', { cx: cx + Math.cos(a) * d, cy: cy + Math.sin(a) * d, r: 2.4, fill: C.rosaD, opacity: .7 }, gg); }
    const nucs = [];
    for (let i = 0; i < n; i++) { const a = -1.9 + i * 6.28 / n; const e = el('ellipse', { cx: cx + Math.cos(a) * (r - 13), cy: cy + Math.sin(a) * (r - 13), rx: 13, ry: 8, transform: `rotate(${a * 57.3 + 90},${cx + Math.cos(a) * (r - 13)},${cy + Math.sin(a) * (r - 13)})`, fill: '#5E4B7A', stroke: C.ink, 'stroke-width': 1.5 }, gg); nucs.push(e); }
    return { g: gg, nucs };
  };
  const pre = fiber(g, 210, 330, 104, 4);
  const sat = el('ellipse', { cx: 210 + 116 * Math.cos(-.6), cy: 330 + 116 * Math.sin(-.6), rx: 17, ry: 11, transform: `rotate(${-.6 * 57.3 + 90},${210 + 116 * Math.cos(-.6)},${330 + 116 * Math.sin(-.6)})`, fill: C.green, stroke: C.ink, 'stroke-width': 2 }, g);
  T(g, 210, 476, 'vorher', { size: 30, weight: 600, anchor: 'middle', fill: C.ink2 });
  T(g, 300, 210, 'Satellitenzelle', { size: 28, weight: 700, fill: C.green, halo: 6 });
  // process: activate -> divide -> fuse
  const proc = G(g);
  const pa = Arrow(proc, 'M370,330 L660,330', { color: C.green, sw: 5, len: 20, w: 10 });
  [[405, 'aktivieren', 1], [522, 'teilen', 2], [640, 'verschmelzen', 1]].forEach(([x, lab, n], i) => {
    const s = G(proc); for (let k = 0; k < n; k++) el('ellipse', { cx: x + (n > 1 ? (k ? 13 : -13) : 0), cy: 300, rx: 15, ry: 11, fill: C.green, stroke: C.ink, 'stroke-width': 2 }, s);
    T(s, x, 380, lab, { size: 19, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.pop(s, tC4 + .5 + i * .5, .3, x, 300); sfx(tC4 + .5 + i * .5, 'pop', .4);
  });
  A.draw(pa, tC4 + .3, 1.4);
  const post = fiber(g, 850, 330, 150, 8);
  post.nucs.forEach((e, i) => { if (i % 2) { e.setAttribute('fill', C.green); A.pop(e, W('c5', 'Kerne') + i * .08, .3, +e.getAttribute('cx'), +e.getAttribute('cy')); } });
  A.add(t => { const k = eOut(P(t, tC5 - .2, 1.1)); post.g.setAttribute('transform', `translate(850,330) scale(${(.7 + .3 * k).toFixed(4)}) translate(-850,-330)`); });
  A.fade(post.g, tC5 - .25, .3);
  const postL = T(g, 850, 520, 'nachher: mehr Kerne, dickere Faser', { size: 26, weight: 600, anchor: 'middle', fill: C.green }); A.fade(postL, tC5 + .3, .4);
  T(g, 80, 548, 'Sinha-Hikim 2002/2003 · Kadi 1999 (Kraftsportler mit AAS: größere Fasern, mehr Kerne)', { size: 16, font: F.mono, fill: C.ink2 });
  // ---- muscle memory chart
  el('line', { x1: 60, y1: 566, x2: 1020, y2: 566, stroke: C.ink, 'stroke-width': 2 }, g);
  T(g, 80, 606, 'MUSKELGEDÄCHTNIS · Egner et al. 2013 (Mäuse)', { size: 25, font: F.mono, weight: 600, fill: C.rust });
  const X0 = 120, X1 = 1000, YB = 860;
  const ph = [[X0, 260, 'Testosteron (14 d)', C.rosaL], [260, 720, 'Pause ≥ 3 Monate', '#E7E1D6'], [720, X1, 'Belastung', C.greenL]];
  section(S('e1') - .5, 5, '05 · MUSKELGEDÄCHTNIS');
  const tE1 = S('e1'), tE2 = S('e2'), tStay = W('e1', 'monatelang'), tLoad = W('e2', 'Belastung');
  ph.forEach(([a, b, lab, f], i) => { const pg = G(g); el('rect', { x: a, y: 630, width: b - a, height: YB - 630, fill: f, opacity: .75 }, pg); T(pg, (a + b) / 2, 886, lab, { size: 19, font: F.mono, anchor: 'middle', fill: C.ink2 }); A.fade(pg, [tE1 - .3, tStay - .3, tLoad - .3][i], .4); });
  el('line', { x1: X0, y1: YB, x2: X1, y2: YB, stroke: C.ink, 'stroke-width': 3 }, g);
  el('line', { x1: X0, y1: 630, x2: X0, y2: YB, stroke: C.ink, 'stroke-width': 3 }, g);
  const seg = (d, col, w, t0, dur, dash) => { const p = el('path', { d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': dash }, g); A.draw(p, t0, dur, { ease: x => x }); return p; };
  seg(`M${X0},820 L260,712`, C.rust, 7, tE1 + .1, .8); seg('M260,712 L720,712', C.rust, 7, tStay - .2, 1.6); seg(`M720,712 L${X1},700`, C.rust, 7, tLoad, 1.0);
  seg(`M${X0},820 L260,770`, C.ink, 5, tE1 + .2, .8); seg('M260,770 L380,820 L720,820', C.ink, 5, tStay - .1, 1.6); seg(`M720,820 L${X1},740`, C.ink, 5, tLoad + .1, 1.0);
  seg(`M720,820 L${X1},812`, C.ink3, 4, tLoad + .2, 1.0, '10 7');
  const lab1 = T(g, 140, 690, 'Kerne +66 %', { size: 30, weight: 700, fill: C.rust, halo: 6 });
  const lab2 = T(g, 470, 694, 'Kerne bleiben', { size: 30, weight: 700, fill: C.rust, anchor: 'middle', halo: 6 });
  const lab3 = T(g, 520, 802, 'Faser schrumpft zurück', { size: 25, fill: C.ink, anchor: 'middle', halo: 6 });
  const lab4 = T(g, 800, 745, '+31 %', { size: 36, weight: 700, halo: 6 });
  const lab5 = T(g, 990, 848, 'Kontrolle: n. s.', { size: 22, font: F.mono, anchor: 'end', fill: C.ink2, halo: 5 });
  A.fade(lab1, tE1 + .7, .3); A.fade(lab2, tStay + .3, .3); A.fade(lab3, W('e1', 'geschrumpft') - .2, .3);
  A.fade(lab4, W('e2', 'schneller') - .1, .3); A.fade(lab5, W('e2', 'schneller') + .2, .3);
  sfx(W('e2', 'schneller') - .1, 'pop', .6);
  const cav = Tag(g, 740, 652, 'TIERMODELL · BEIM MENSCHEN OFFEN', { size: 22, fill: C.ink2, w: 470 });
  A.pop(cav, W('e2', 'Menschen') - .1, .35, 740, 652); sfx(W('e2', 'Menschen'), 'stamp', .5);
  // camera
  shot(tC4 - .3, 1, 2, 470, 330, 1.12, { d: 1.0 });
  shot(tC5 - .25, 1, 2, 800, 380, 1.18, { d: .8 });
  wshot(tE1 - .5, CW + 560, 2 * CH + 730, 1.05, { d: 1.3, bump: .38 });
  shot(tE2 - .1, 1, 2, 760, 750, 1.22, { d: .8 });
  shot(W('e2', 'Menschen') - .3, 1, 2, 560, 760, 1.04, { d: .8 });
}});
