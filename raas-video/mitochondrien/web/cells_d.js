// =============== Video 3 · Rows D/E: NAD⁺ precursors (D1) · evidence (D2) · myth & risk (E1) · law & verdict (E2) ===============

// supplement can (cylinder) with label
function Can(p, x, y, s = 1, label = 'NAD⁺') {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-60,-80 L-60,80 A60,16 0 0 0 60,80 L60,-80', fill: C.paperD, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('ellipse', { cx: 0, cy: -80, rx: 60, ry: 16, fill: C.beige, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('rect', { x: -60, y: -96, width: 120, height: 16, fill: C.ink2, stroke: C.ink, 'stroke-width': 2 }, g);
  el('ellipse', { cx: 0, cy: -96, rx: 60, ry: 16, fill: C.ink3, stroke: C.ink, 'stroke-width': 2.5 }, g);
  el('rect', { x: -60, y: -30, width: 120, height: 66, fill: C.ochreL, stroke: C.ink, 'stroke-width': 2 }, g);
  T(g, 0, 12, label, { size: 30, weight: 700, anchor: 'middle' });
  el('rect', { x: -52, y: -70, width: 10, height: 140, fill: '#fff', opacity: .35 }, g);
  return g;
}
// test tube (upright), liquid level, returns group
function TestTube(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-34,-120 L-34,70 A34,34 0 0 0 34,70 L34,-120', fill: 'rgba(255,255,255,.5)', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('path', { d: 'M-31,-20 L-31,70 A31,31 0 0 0 31,70 L31,-20Z', fill: 'rgba(169,195,214,.55)' }, g);
  el('path', { d: 'M-44,-122 L44,-122', stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  return g;
}

// ---------------- D1: Vorstufen & Recyclingweg & Training ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'NAD⁺ AUFFÜLLEN · VORSTUFEN', build(g, A) {
  section(S('d1') - .3, 4, '04 · NAD⁺ AUFFÜLLEN');
  // tank + three precursors
  const tank = G(g, { transform: 'translate(905,175)' });
  el('rect', { x: -58, y: -70, width: 116, height: 140, rx: 14, fill: 'rgba(255,255,255,.4)', stroke: C.ink, 'stroke-width': 3.5 }, tank);
  const lvl = el('rect', { x: -54, y: 0, width: 108, height: 66, rx: 10, fill: C.ochre }, tank);
  T(tank, 0, -84, 'NAD⁺', { size: 32, weight: 700, anchor: 'middle' });
  A.fade(tank, S('d1') - .15, .35);
  A.add(t => { const k = eIO(P(t, W('d1', 'auffüllen') - .2, .9)) * (1 - eIO(P(t, W('d1', 'Vorstufen'), .6))) ; const h = 44 + 70 * k; lvl.setAttribute('y', (66 - h).toFixed(1)); lvl.setAttribute('height', h.toFixed(1)); });
  sfx(W('d1', 'auffüllen') - .2, 'rise', .6);
  const qq = T(g, 905, 190, '?', { size: 90, weight: 700, anchor: 'middle', fill: C.rust, halo: 6 }); A.pop(qq, W('d1', 'auffüllen') + .3, .3, 905, 160);
  const pre = [
    ['Niacinamid', 'Vitamin B3 · NAM', C.ochreL, 'Niacinamid'],
    ['NR', 'Nicotinamid-\nRibosid', C.greenL, 'NR'],
    ['NMN', 'Nicotinamid-\nMononukleotid', C.blueL, 'NMN'],
  ];
  pre.forEach(([lab, sub, col, word], i) => {
    const x = 180 + i * 245, pg = G(g);
    el('rect', { x: x - 112, y: 118, width: 224, height: 118, rx: 10, fill: col, stroke: C.ink, 'stroke-width': 3 }, pg);
    T(pg, x, 168, lab, { size: lab.length > 4 ? 34 : 44, weight: 700, anchor: 'middle' });
    T(pg, x, sub.includes('\n') ? 200 : 212, sub, { size: 18, font: F.mono, anchor: 'middle', fill: C.ink2, lh: 22 });
    Badge(pg, x - 112, 118, i + 1, { r: 17 });
    A.pop(pg, W('d1', 'drei') - .05 + i * .15, .35, x, 177); sfx(W('d1', 'drei') + i * .15, 'pop', .55);
    // highlight when named
    const hl = el('rect', { x: x - 118, y: 112, width: 236, height: 130, rx: 13, fill: 'none', stroke: C.rust, 'stroke-width': 7 }, g);
    const tw = W('d2', word) - .15;
    A.add(t => { const k = sstep(P(t, tw, .15)) * (1 - sstep(P(t, tw + .9, .3))); hl.style.opacity = k.toFixed(2); hl.style.display = k <= 0 ? 'none' : ''; });
    sfx(tw, 'tick', .5);
  });
  // ---- salvage pathway (recycling loop)
  const pw = G(g); Box(pw, 60, 268, 960, 452, { title: 'DER RECYCLINGWEG (SALVAGE)', th: 40, tsize: 22, tfill: C.green });
  A.fade(pw, S('d1') + .4, .4);
  const net = G(g); A.fade(net, S('d3') - .1, .4);
  const yM = 470, yB = 650;
  // loop track
  const loopD = `M175,${yM} L505,${yM} L835,${yM} C935,${yM} 935,${yB} 835,${yB} L175,${yB} C75,${yB} 75,${yM} 175,${yM}`;
  el('path', { d: loopD, fill: 'none', stroke: C.ink4, 'stroke-width': 16, 'stroke-linejoin': 'round' }, net);
  Arrow(net, `M640,${yM} L700,${yM}`, { color: C.ink, sw: 4, len: 16, w: 8 });
  Arrow(net, `M520,${yB} L460,${yB}`, { color: C.ink, sw: 4, len: 16, w: 8 });
  // NAMPT bottleneck: narrowing pipe between NAM and NMN
  const bot = G(net);
  el('path', { d: `M250,${yM - 30} C300,${yM - 30} 310,${yM - 9} 340,${yM - 9} C370,${yM - 9} 380,${yM - 30} 420,${yM - 30} M250,${yM + 30} C300,${yM + 30} 310,${yM + 9} 340,${yM + 9} C370,${yM + 9} 380,${yM + 30} 420,${yM + 30}`, fill: 'none', stroke: C.ink, 'stroke-width': 4 }, bot);
  T(bot, 335, yM - 44, 'NAMPT', { size: 28, weight: 700, anchor: 'middle', fill: C.ink });
  const eng = T(g, 335, yM + 66, 'Engpass', { size: 28, weight: 700, anchor: 'middle', fill: C.red }); A.fade(eng, W('d3', 'Engpass') - .15, .3);
  A.add(t => { const k = Math.max(0, Math.sin((t - W('d3', 'Engpass')) * 9)) * (t > W('d3', 'Engpass') - .1 && t < E('d3') + .5 ? 1 : 0); bot.setAttribute('transform', `translate(335,${yM}) scale(${(1 + .06 * k).toFixed(3)}) translate(-335,${-yM})`); });
  sfx(W('d3', 'Engpass') - .1, 'stamp', .55);
  const node = (x, y, lab, sub, col) => { const n = G(net); el('circle', { cx: x, cy: y, r: 56, fill: col, stroke: C.ink, 'stroke-width': 3.5 }, n); T(n, x, y + (sub ? 2 : 11), lab, { size: lab.length > 3 ? 30 : 34, weight: 700, anchor: 'middle' }); if (sub) T(n, x, y + 26, sub, { size: 17, font: F.mono, anchor: 'middle', fill: C.ink2 }); return n; };
  node(175, yM, 'NAM', 'B3', C.ochreL); node(505, yM, 'NMN', '', C.blueL); node(835, yM, 'NAD⁺', '', C.ochre);
  T(net, 670, yM - 22, 'NMNAT', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  // consumers box on the return track
  const cons = G(net);
  el('rect', { x: 560, y: yB - 40, width: 300, height: 80, rx: 8, fill: C.paper, stroke: C.ink, 'stroke-width': 2.5 }, cons);
  T(cons, 710, yB - 8, 'Verbraucher', { size: 24, weight: 700, anchor: 'middle' });
  T(cons, 710, yB + 24, 'Sirtuine · PARP · CD38', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 });
  T(net, 330, yB + 44, 'NAM wird wiederverwertet', { size: 22, font: F.mono, anchor: 'middle', fill: C.green });
  // NR and NMN enter at NMN: bypassing NAMPT
  const byp = G(g);
  const nr = G(byp); el('rect', { x: 230, y: 330, width: 104, height: 52, rx: 26, fill: C.greenL, stroke: C.ink, 'stroke-width': 3 }, nr); T(nr, 282, 366, 'NR', { size: 30, weight: 700, anchor: 'middle' });
  const nm = G(byp); el('rect', { x: 640, y: 330, width: 120, height: 52, rx: 26, fill: C.blueL, stroke: C.ink, 'stroke-width': 3 }, nm); T(nm, 700, 366, 'NMN', { size: 30, weight: 700, anchor: 'middle' });
  const a1 = Arrow(byp, `M336,360 C400,368 440,392 466,428`, { color: C.green, sw: 6, len: 20, w: 10 });
  const a2 = Arrow(byp, `M660,384 C620,400 570,410 546,426`, { color: C.green, sw: 6, len: 20, w: 10 });
  A.fade(byp, W('d3', 'NR') - .2, .3); A.draw(a1, W('d3', 'umgehen') - .2, .45); A.draw(a2, W('d3', 'umgehen') + .05, .45);
  const ug = T(g, 505, 348, 'umgehen den Engpass', { size: 23, weight: 600, anchor: 'middle', fill: C.green, halo: 5 }); A.fade(ug, W('d3', 'umgehen'), .3);
  sfx(W('d3', 'umgehen') - .1, 'whip', .5);
  // flowing tokens around the loop (slow in the NAMPT section)
  const lk = samplePath(loopD); const dots = [];
  for (let i = 0; i < 14; i++) dots.push(el('circle', { r: 9, fill: C.ochre, stroke: C.ink, 'stroke-width': 1.5 }, g));
  const warp = ph => ph < .3 ? ph / .3 * .14 : .14 + (ph - .3) / .7 * .86;
  A.add(t => dots.forEach((d, i) => { const on = t > W('d3', 'Recyclingweg') - .2 && t < E('d4') + 2; d.style.display = on ? '' : 'none'; if (!on) return; const ph = ((t - S('d3')) * .16 + i / 14) % 1; const [x, y] = lk.at(warp(ph)); d.setAttribute('cx', x.toFixed(1)); d.setAttribute('cy', y.toFixed(1)); }));
  sfx(W('d3', 'Recyclingweg') - .1, 'rise', .5);
  // ---- training raises NAMPT
  const tp = G(g); Box(tp, 60, 735, 960, 180, { title: 'TRAINING · NAMPT IM MUSKEL (ÄLTERE)', th: 38, tsize: 21, tfill: C.rust });
  A.fade(tp, S('d1') + .55, .4);
  const db = iconDumbbell(g, 150, 845, 1.3); A.pop(db, W('d4', 'Training') - .15, .35, 150, 845); sfx(W('d4', 'Training') - .1, 'stamp', .6);
  [['Ausdauertraining', 28, 820], ['Krafttraining', 30, 878]].forEach(([lab, v, y], i) => {
    T(g, 470, y + 9, lab, { size: 24, weight: 600, anchor: 'end' });
    const b = el('rect', { x: 490, y: y - 15, width: 0, height: 30, fill: C.green }, g);
    const vt = txt(g, 0, y + 10, '', { size: 28, weight: 700, fill: C.green });
    const t0 = W('d4', 'NAMPT') - .1 + i * .25;
    A.add(t => { const k = eOut(P(t, t0, .8)); const w = 10 * v * k; b.setAttribute('width', w.toFixed(1)); vt.setAttribute('x', (500 + w).toFixed(1)); vt.textContent = k > 0 ? '+' + Math.round(v * k) + ' %' : ''; });
    sfx(t0, 'plot', .55);
  });
  const dt = Stamp(g, 945, 850, '≈ ⅓', C.green, { size: 40, w: 120, rot: -5 }); popStamp(A, dt, W('d4', 'Drittel') - .1, 945, 850, .7);
  const dg = T(g, 1000, 908, 'de Guia 2019', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(dg, W('d4', 'Drittel'), .3);
  // camera
  shot(S('d1') - .3, 0, 3, 540, 300, 1.15, { d: .85 });
  shot(S('d3') - .3, 0, 3, 520, 470, 1.15, { d: .85 });
  shot(W('d3', 'umgehen') - .4, 0, 3, 500, 470, 1.3, { d: .7 });
  shot(S('d4') - .3, 0, 3, 540, 830, 1.15, { d: .8 });
}});

// ---------------- D2: Studienlage am Menschen (ledger) ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'STUDIENLAGE · MENSCH', build(g, A) {
  section(S('e1') - .3, 5, '05 · STUDIENLAGE');
  const rows = [
    { y: 175, t: W('e1', 'heben') - .3, mk: W('e1', 'zuverlässig') - .1, ok: true, a: 'NAD⁺ im Blut steigt', b: 'NMN und NR · mehrere kontrollierte Studien' },
    { y: 300, t: W('e2', 'Männern') - .3, mk: W('e2', 'Stoffwechsel') + .1, ok: true, a: 'NAD-Stoffwechsel im Muskel verändert', b: 'NR · 12 ältere Männer · 3 Wochen · Elhassan 2019' },
    { y: 425, t: W('e2', 'Entzündungswerte') - .3, mk: W('e2', 'sanken') - .1, ok: true, a: 'Entzündungswerte gesunken', b: 'gleiche Studie' },
    { y: 550, t: S('e3') - .1, mk: W('e3', 'nicht') - .1, ok: false, a: 'Mitochondrien arbeiten besser', b: 'unverändert' },
    { y: 675, t: W('e4', 'Frauen') - .3, mk: W('e4', 'Viertel') - .1, ok: true, a: 'Insulinwirkung im Muskel +25 %', b: 'NMN · 25 Frauen mit Prädiabetes · 10 Wochen · Yoshino 2021' },
    { y: 800, t: W('e5', 'verlängert') - .4, mk: W('e5', 'keinen') - .05, ok: false, a: 'längeres Leben · Anabolika-Schäden repariert', b: 'beim Menschen nicht belegt' },
  ];
  rows.forEach((r, i) => {
    const rg = G(g);
    el('rect', { x: 64, y: r.y - 56, width: 952, height: 112, fill: i % 2 ? 'rgba(233,225,208,.55)' : 'rgba(243,238,227,.7)', stroke: C.ink3, 'stroke-width': 1 }, rg);
    T(rg, 90, r.y - 6, r.a, { size: r.a.length > 36 ? 32 : 36, weight: 700 });
    T(rg, 92, r.y + 32, r.b, { size: r.b.length > 48 ? 19 : 21, font: F.mono, fill: C.ink2 });
    A.slide(rg, r.t, .45, -40, 0); sfx(r.t, 'tick', .5);
    const m = Mark(g, 945, r.y, r.ok, 1.25); A.pop(m, r.mk, .35, 945, r.y); sfx(r.mk + .05, r.ok ? 'chime' : 'stamp', r.ok ? .5 : .65);
  });
  const nb = Stamp(g, 600, 860, 'KEIN BELEG', C.red, { size: 44, w: 330, rot: -6 });
  popStamp(A, nb, W('e5', 'Beleg') - .15, 600, 860, 1); shake(W('e5', 'Beleg') - .05, 5, .35);
  // camera: follow ledger
  shot(S('e1') - .3, 1, 3, 540, 260, 1.12, { d: .9 });
  shot(S('e2') - .3, 1, 3, 540, 360, 1.18, { d: .8 });
  shot(S('e3') - .3, 1, 3, 540, 520, 1.16, { d: .6 });
  shot(S('e4') - .3, 1, 3, 540, 640, 1.18, { d: .8 });
  shot(S('e5') - .3, 1, 3, 540, 760, 1.15, { d: .8 });
  shot(W('e5', 'Beleg') - .4, 1, 3, 540, 800, 1.2, { d: .45, bump: .04 });
}});

// ---------------- E1: Mythos (SIRT1) · echtes Risiko (4PY) ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'MYTHOS & RISIKO · VITAMIN B3', build(g, A) {
  section(S('f1') - .3, 6, '06 · MYTHOS & RISIKO');
  // ---- myth: test tube vs. living cell
  const pm = G(g); Box(pm, 60, 100, 960, 390, { title: 'MYTHOS · „NIACINAMID BREMST SIRTUINE“', th: 40, tsize: 22, tfill: C.ink2 });
  A.fade(pm, S('f1') - .3, .35);
  const my = Stamp(g, 880, 200, 'MYTHOS', C.red, { size: 38, w: 220, rot: 7 }); popStamp(A, my, W('f1', 'Mythos') - .05, 880, 200, 1);
  const tube = TestTube(g, 200, 330, 1.05); A.fade(tube, W('f1', 'bremst') - .45, .35);
  const s1 = Token(g, 200, 350, 'SIRT1', { size: 22, fill: C.greenL, w: 92 });
  const n1 = Token(g, 200, 254, 'NAM', { size: 22, fill: C.ochreL, w: 74 });
  A.fade(s1, W('f1', 'bremst') - .2, .3); A.fade(n1, W('f1', 'bremst') - .1, .3);
  const ih = Inhib(g, 'M200,272 L200,322', { color: C.red, sw: 5, bar: 22 }); A.draw(ih, W('f1', 'bremst'), .35); sfx(W('f1', 'bremst'), 'tick', .6);
  const lt = T(g, 330, 250, 'Reagenzglas:', { size: 28, weight: 700 }); const lt2 = T(g, 330, 286, 'NAM hemmt SIRT1', { size: 26, fill: C.red, weight: 600 });
  A.fade(lt, W('f1', 'Reagenzglas') - .2, .3); A.fade(lt2, W('f1', 'Reagenzglas'), .3);
  const lt3 = T(g, 330, 324, '(„Langlebigkeits-Enzym“)', { size: 21, font: F.mono, fill: C.ink2 }); A.fade(lt3, W('f1', 'Enzyme') - .1, .3);
  // in the cell: NAM → NAD⁺ → SIRT1 active
  const cell = G(g);
  el('path', { d: blobPath(700, 400, 70, [[3, .06, .2], [5, .04, 1]], 0, 3.6, 1.05), fill: 'rgba(242,211,200,.55)', stroke: C.ink, 'stroke-width': 3 }, cell);
  const cc = [[525, 400, 'NAM', C.ochreL], [700, 400, 'NAD⁺', C.ochre], [880, 400, 'SIRT1', C.greenL]].map(([x, y, l, c]) => Token(cell, x, y, l, { size: 24, fill: c, w: l === 'SIRT1' ? 98 : 84 }));
  Arrow(cell, 'M570,400 L652,400', { color: C.green, sw: 5, len: 18, w: 9 }); Arrow(cell, 'M748,400 L826,400', { color: C.green, sw: 5, len: 18, w: 9 });
  T(cell, 787, 384, 'aktiviert', { size: 18, font: F.mono, anchor: 'middle', fill: C.green });
  T(cell, 700, 455, 'in der Zelle', { size: 24, weight: 700, anchor: 'middle' });
  A.fade(cell, S('f2') - .2, .4); sfx(S('f2'), 'whoosh', .4); sfx(W('f2', 'NAD') - .1, 'chime', .55);
  const hs = T(g, 1000, 478, 'Hwang & Song 2017', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(hs, S('f2') + .3, .3);
  // ---- real risk: excess B3 → 4PY
  const pr = G(g); Box(pr, 60, 505, 960, 410, { title: 'ECHTES RISIKO · ZU VIEL B3', th: 40, tsize: 22, tfill: C.red });
  A.fade(pr, S('f1') + .4, .4);
  const er = Stamp(g, 860, 600, 'ECHTES RISIKO', C.red, { size: 30, w: 270, rot: -5 }); popStamp(A, er, W('f3', 'Risiko') - .1, 860, 600, .9);
  // overflowing beaker of B3
  const bk = G(g, { transform: 'translate(170,690)' });
  el('path', { d: 'M-60,-70 L-50,70 L50,70 L60,-70', fill: 'rgba(255,255,255,.45)', stroke: C.ink, 'stroke-width': 3.5 }, bk);
  el('path', { d: 'M-57,-62 L-49,66 L49,66 L57,-62Z', fill: 'rgba(232,207,149,.8)' }, bk);
  T(bk, 0, 20, 'B3', { size: 36, weight: 700, anchor: 'middle' });
  A.fade(bk, W('f3', 'B3') - .3, .3); sfx(W('f3', 'B3') - .2, 'pop', .6);
  const drops = []; for (let i = 0; i < 6; i++) drops.push(Token(g, 0, 0, 'B3', { size: 16, fill: C.ochreL, w: 44 }));
  A.add(t => drops.forEach((d, i) => { const u = ((t - W('f3', 'B3')) * .7 + i / 6) % 1, on = t > W('f3', 'B3') && t < E('f4') + 1; d.style.display = on ? '' : 'none'; if (!on) return; d.setAttribute('transform', `translate(${(230 + u * 120).toFixed(1)},${(624 + Math.sin(u * 3) * -20 + u * 50).toFixed(1)})`); d.style.opacity = (1 - u).toFixed(2); }));
  const lv = iconLiver(g, 430, 690, .8); A.fade(lv, W('f3', 'Niacin') - .2, .35);
  const ab = G(g); T(ab, 430, 770, 'Abbau', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 });
  Arrow(ab, 'M520,690 L580,690', { color: C.ink, sw: 4, len: 15, w: 7 }); A.fade(ab, W('f3', 'Niacin') - .1, .35);
  const p4 = Token(g, 650, 690, '4PY', { size: 34, fill: C.red, color: '#fff', w: 120 }); A.pop(p4, W('f3', '4PY') - .1, .35, 650, 690); sfx(W('f3', '4PY'), 'stamp', .7);
  const p2 = Token(g, 650, 760, '2PY', { size: 22, fill: C.rosaL, w: 80 }); A.fade(p2, W('f3', '4PY') + .2, .3);
  // association with heart attack + stroke
  const as = G(g);
  iconHeart(as, 790, 700, .5); iconBrain(as, 900, 700, .5);
  A.fade(as, W('f4', 'Herzinfarkten') - .2, .3);
  const hr = G(g);
  T(hr, 540, 832, 'hohe vs. niedrige 4PY-Werte:', { size: 24, weight: 600, anchor: 'middle' });
  T(hr, 540, 878, 'Risiko ≈ !{×1,9} (USA) · !{×2,0} (Europa)', { size: 34, weight: 700, anchor: 'middle', accent: C.red });
  A.fade(hr, W('f4', 'Werte') - .1, .35); sfx(W('f4', 'Werte'), 'plot', .6);
  const fn = T(g, 1000, 908, 'Beobachtung · Ferrell 2024', { size: 18, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(fn, W('f4', 'einher') - .2, .3);
  // camera
  shot(S('f1') - .3, 0, 4, 540, 280, 1.12, { d: .85 });
  shot(W('f1', 'Reagenzglas') - .4, 0, 4, 330, 300, 1.32, { d: .65 });
  shot(S('f2') - .25, 0, 4, 690, 400, 1.3, { d: .6 });
  shot(S('f3') - .3, 0, 4, 520, 690, 1.15, { d: .85 });
  shot(W('f4', 'Werte') - .3, 0, 4, 560, 790, 1.22, { d: .7 });
}});

// ---------------- E2: Rechtslage · Fazit · CTA zoom-out ----------------
CELLS.push({ c: 1, r: 4, code: 'E2', title: 'RECHT & FAZIT', build(g, A) {
  section(S('g1') - .3, 7, '07 · RECHT & FAZIT');
  const pt = G(g); Box(pt, 60, 100, 960, 400, { title: 'RECHTSLAGE · EU', th: 40, tsize: 22, tfill: C.ink });
  A.fade(pt, S('g1') - .3, .35);
  // NR row
  const r1 = G(g);
  el('rect', { x: 80, y: 160, width: 920, height: 92, fill: 'rgba(211,226,207,.6)', stroke: C.ink3, 'stroke-width': 1 }, r1);
  T(r1, 110, 220, 'NR', { size: 44, weight: 700 });
  T(r1, 240, 200, 'seit 2020 zugelassen', { size: 32, weight: 700 });
  T(r1, 240, 236, 'Nahrungsergänzung · Verordnung (EU) 2020/16', { size: 20, font: F.mono, fill: C.ink2 });
  A.slide(r1, W('g1', 'NR') - .2, .45, -40, 0); sfx(W('g1', 'NR') - .2, 'tick', .55);
  // NMN row
  const r2 = G(g);
  el('rect', { x: 80, y: 268, width: 920, height: 214, fill: 'rgba(221,231,238,.7)', stroke: C.ink3, 'stroke-width': 1 }, r2);
  T(r2, 110, 330, 'NMN', { size: 44, weight: 700 });
  T(r2, 240, 312, 'ab 04.01.2027 · Verordnung (EU) 2026/2732', { size: 26, weight: 700 });
  A.slide(r2, W('g1', 'NMN') - .2, .45, -40, 0); sfx(W('g1', 'NMN') - .2, 'tick', .55);
  const cond = [['nur für Erwachsene', 'Erwachsene'], ['Höchstmenge laut Zulassung: 300 mg/Tag', 'Höchstmenge'], ['5 Jahre Datenschutz → anfangs 1 Hersteller', 'einem']];
  cond.forEach(([s, w], i) => { const c = G(g); T(c, 250, 362 + i * 40, '▸ ' + s, { size: 26, weight: 600 }); A.fade(c, W('g1', w) - .2, .3); sfx(W('g1', w) - .2, 'pop', .45); });
  const nf = T(g, 990, 478, 'Höchstmenge = rechtliche Obergrenze, keine Empfehlung', { size: 17, font: F.mono, anchor: 'end', fill: C.ink2 }); A.fade(nf, W('g1', 'Höchstmenge') + .2, .3);
  // ---- Fazit
  const pf = G(g); Box(pf, 60, 520, 960, 395, { title: 'FAZIT', th: 40, tsize: 24, tfill: C.rust });
  A.fade(pf, S('g1') + .4, .4);
  const can = Can(g, 210, 720, 1.05); A.fade(can, W('g2', 'nachweislich') - .2, .35);
  const cx = G(g); el('path', { d: 'M130,640 L290,800 M290,640 L130,800', stroke: C.red, 'stroke-width': 11, 'stroke-linecap': 'round', opacity: .85 }, cx);
  A.pop(cx, W('g2', 'Dose') - .05, .3, 210, 720); sfx(W('g2', 'Dose'), 'stamp', .8);
  const nb2 = T(g, 210, 880, 'neue Kraftwerke?\nnicht belegt', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2, lh: 26 }); A.fade(nb2, W('g2', 'Dose') + .1, .3);
  // training → PGC-1α → biogenesis
  const tr = G(g);
  iconDumbbell(tr, 440, 650, 1.4);
  Arrow(tr, 'M510,650 L590,650', { color: C.green, sw: 5, len: 18, w: 9 });
  const pk = G(tr); el('circle', { cx: 660, cy: 650, r: 52, fill: C.blueBg, stroke: C.ink, 'stroke-width': 3 }, pk); T(pk, 660, 660, 'PGC-1α', { size: 24, weight: 700, anchor: 'middle' }); T(pk, 714, 612, '↑', { size: 40, weight: 700, fill: C.green });
  Arrow(tr, 'M720,650 L790,650', { color: C.green, sw: 5, len: 18, w: 9 });
  [[860, 600], [940, 640], [860, 690], [950, 720]].forEach(([x, y], i) => Mito(tr, x, y, 40, 20, { cristae: 2, sw: 2, rot: i * 12 - 10 }));
  T(tr, 650, 760, 'Training → mehr neue Mitochondrien', { size: 26, weight: 700, anchor: 'middle', fill: C.green });
  T(tr, 650, 790, 'gut belegt, auch bei Älteren', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 });
  A.fade(tr, W('g2', 'Training') - .35, .4);
  const ts = Stamp(g, 650, 860, 'TRAINING', C.green, { size: 40, w: 280, rot: -4 }); popStamp(A, ts, W('g2', 'Training') - .05, 650, 860, 1);
  const tm = Mark(g, 820, 846, true, 1); A.pop(tm, W('g2', 'Training') + .15, .3, 820, 846);
  sfx(W('g2', 'Training'), 'chime', .7);
  // camera
  shot(S('g1') - .3, 1, 4, 540, 300, 1.1, { d: .85 });
  shot(W('g1', 'NMN') - .3, 1, 4, 540, 380, 1.12, { d: .7 });
  shot(S('g2') - .3, 1, 4, 540, 720, 1.12, { d: .8 });
  shot(W('g2', 'Training') - .45, 1, 4, 640, 720, 1.25, { d: .6 });
  // CTA: whole sheet
  wshot(S('g3') + .35, 1080, 1795, .39, { d: 1.5 });
  sfx(S('g3') + .4, 'whoosh', .8);
}});
