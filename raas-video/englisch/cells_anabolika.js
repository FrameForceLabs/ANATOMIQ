// Folge 2 (English): Steroids. Zeichnung der deutschen Folge, übersetzt; Zeiten auf dem Takt (148 bpm).
window.HOOK = { l1: '10 WEEKS, !{ZERO} TRAINING', l2: 'more muscle than the training group?' };
window.CTA = { head: 'NEXT VIDEO · YOU DECIDE', l1: 'Which drug', l2: 'is next? !{↓ Comments}' };
window.FLASH = [{ t0: S('f1') - .05, t1: E('f1') + .35, text: 'THE PRICE', col: C.red, size: 120 }];
window.KW = {
  phys: /^(muscle|muscles|fiber|protein|nuclei|nucleus|cells|satellite|brain|hypothalamus|pituitary|LH|FSH|GnRH|testicles|Leydig|receptor|androgen|DNA|genes|bone|skin|hair|prostate|heart|liver|blood|estrogen|thigh|cholesterol|HDL)$/,
  drug: /^(testosterone|Testosterone|steroids|Steroids|DHT|placebo|aromatase|reductase)$/,
  warn: /^(price|brake|acne|loss|growth|shrink|collapses|weaker|plaque|damage|deeper|dependent|death|lower|little)$/,
  evid: /^(study|43|men|weeks|mice|humans|open|Danish|training|six|faster|months|comments)$/ };
// =============== Row A: studies (hook) · Row B left: hormone axis ===============
window.CELLS = window.CELLS || [];

// ---------------- A1: Bhasin 1996 (hook + study revisit) ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'STUDY I · TRAINING × TESTOSTERONE', build(g, A) {
  section(0, 0, 'STUDY · NEJM 1996'); section(S('d1') - .4, 4, '04 · THE EVIDENCE');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  // poster title (seen at the very end)
  T(g, 80, 200, 'STEROIDS', { size: 118, weight: 700, ls: 4 });
  T(g, 84, 252, 'How androgens build muscle, and what it costs', { size: 34, font: F.serif, italic: true, fill: C.ink2 });
  T(g, 1000, 120, 'DATA SHEET 02', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  T(g, 1000, 150, 'AAS-PH-002 · Rev. A · 12/2026', { size: 18, font: F.mono, anchor: 'end', fill: C.ink3 });
  el('line', { x1: 80, y1: 276, x2: 1000, y2: 276, stroke: C.ink, 'stroke-width': 3 }, g);
  // chart header
  T(g, 80, 322, 'STUDY I · Bhasin et al., NEJM 1996', { size: 26, font: F.mono, weight: 600, fill: C.rust });
  T(g, 80, 364, 'Δ thigh muscle cross-section after 10 weeks', { size: 36, weight: 600 });
  const Y0 = 760, K = .306, X0 = 150;
  const yv = v => Y0 - v * K;
  // axes
  const ax = G(g);
  el('line', { x1: X0, y1: 400, x2: X0, y2: 812, stroke: C.ink, 'stroke-width': 3 }, ax);
  el('line', { x1: X0, y1: Y0, x2: 960, y2: Y0, stroke: C.ink, 'stroke-width': 3 }, ax);
  [0, 500, 1000].forEach(v => { el('line', { x1: X0 - 10, y1: yv(v), x2: X0, y2: yv(v), stroke: C.ink, 'stroke-width': 2 }, ax); txt(ax, X0 - 16, yv(v) + 8, String(v), { size: 22, font: F.mono, anchor: 'end', fill: C.ink2 }); if (v) el('line', { x1: X0, y1: yv(v), x2: 960, y2: yv(v), stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '4 6' }, ax); });
  txt(ax, X0 - 16, 412, 'mm²', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 });
  const bars = [
    { x: 250, v: -131, fill: C.ink4, lab: 'Placebo\nno training', col: C.ink2 },
    { x: 450, v: 362, fill: '#9C9388', lab: 'Placebo\n+ training', col: C.ink2 },
    { x: 650, v: 607, fill: C.orange, lab: 'Testosterone\nno training', col: C.rust },
    { x: 850, v: 1174, fill: C.rust, lab: 'Testosterone\n+ training', col: C.rust },
  ];
  const BW = 150;
  bars.forEach((b, i) => {
    b.g = G(g);
    b.rect = el('rect', { x: b.x - BW / 2, y: Y0, width: BW, height: 0, fill: b.fill, stroke: C.ink, 'stroke-width': 3 }, b.g);
    b.hat = el('rect', { x: b.x - BW / 2, y: Y0, width: BW, height: 0, fill: 'url(#hInkF)', opacity: .25 }, b.g);
    b.val = txt(b.g, b.x, Y0, '', { size: 40, font: F.mono, weight: 600, anchor: 'middle', fill: b.col, halo: 6 });
    T(g, b.x, 832, b.lab, { size: 27, weight: 600, anchor: 'middle', lh: 31, fill: b.col });
    if (i === 1 || i === 2) return;
    // ghost
    b.ghost = G(g);
    el('rect', { x: b.x - BW / 2, y: Y0 - 150, width: BW, height: 150, fill: 'none', stroke: C.ink3, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, b.ghost);
    txt(b.ghost, b.x, Y0 - 56, '?', { size: 64, weight: 700, anchor: 'middle', fill: C.ink3 });
  });
  const grow = (b, t0, d) => {
    A.add(t => {
      const k = eOut(P(t, t0, d)), v = b.v * k, h = Math.abs(v * K);
      const y = v >= 0 ? Y0 - h : Y0;
      b.rect.setAttribute('y', y.toFixed(1)); b.rect.setAttribute('height', h.toFixed(1));
      b.hat.setAttribute('y', y.toFixed(1)); b.hat.setAttribute('height', h.toFixed(1));
      b.val.textContent = t < t0 ? '' : fmtDE(v, 0, true);
      b.val.setAttribute('y', (v >= 0 ? Y0 - h - 14 : Y0 - 14).toFixed(1));
    });
  };
  // hook: bars 2 + 3 grow immediately, ghosts for 1 + 4
  const tD1 = S('d1'), tD2 = S('d2');
  grow(bars[1], 0.15, 1.1); grow(bars[2], 0.55, 1.3);
  sfx(0.15, 'rise', .8); sfx(0.55, 'rise', .9);
  grow(bars[0], W('d1', 'placebo') - .1, .9); grow(bars[3], W('d1', 'training') - .2, 1.2);
  A.fade(bars[0].ghost, -1, .01, W('d1', 'placebo') - .15, .2);
  A.fade(bars[3].ghost, -1, .01, W('d1', 'training') - .25, .2);
  sfx(W('d1', 'training') - .2, 'rise', .9);
  // comparison marker between bar 2 and bar 3
  const cmp = G(g);
  el('line', { x1: 450 + BW / 2, y1: yv(362), x2: 650 + BW / 2, y2: yv(362), stroke: C.red, 'stroke-width': 3, 'stroke-dasharray': '8 6' }, cmp);
  const brk = Arrow(cmp, `M${650 + BW / 2 + 22},${yv(362) - 4} L${650 + BW / 2 + 22},${yv(607) + 4}`, { color: C.red, sw: 4, both: true, len: 14, w: 7 });
  const cmpT = T(cmp, 650 + BW / 2 + 34, (yv(362) + yv(607)) / 2 + 10, 'more', { size: 28, weight: 700, fill: C.red });
  A.fade(cmp, W('h1', 'thigh') - .1, .35, tD1 - .2, .3);
  sfx(W('h1', 'thigh'), 'pop', .6);
  // h2: substance tags under the bars
  const tagT = Tag(g, 650, 712, 'TESTOSTERONE', { size: 22, fill: C.rust, w: 140 });
  const tagP = Tag(g, 450, 712, 'PLACEBO', { size: 22, fill: C.ink2, w: 120 });
  A.pop(tagP, W('h2', 'placebo') - .1, .35, 450, 712); A.pop(tagT, W('h2', 'testosterone') - .1, .35, 650, 712);
  sfx(W('h2', 'testosterone') - .05, 'pop', .7); sfx(W('h2', 'placebo') - .05, 'pop', .6);
  // d1: design info box
  const info = G(g);
  el('rect', { x: 172, y: 396, width: 284, height: 132, fill: 'rgba(243,238,227,.95)', stroke: C.ink, 'stroke-width': 2.5 }, info);
  T(info, 190, 436, '!{n = 43} men', { size: 32, weight: 600, accent: C.green });
  T(info, 190, 474, '10 weeks · 4 groups', { size: 26 });
  T(info, 190, 508, 'randomized', { size: 24, font: F.mono, fill: C.ink2 });
  A.slide(info, W('d1', 'men') - .2, .45, -40, 0); sfx(W('d1', 'men') - .2, 'pop', .6);
  // d2: result box for bar 4
  const res = G(g);
  el('rect', { x: 470, y: 396, width: 290, height: 150, fill: 'rgba(243,238,227,.96)', stroke: C.rust, 'stroke-width': 3.5 }, res);
  const resV = txt(res, 484, 450, '+6.1 kg', { size: 50, weight: 700, fill: C.rust });
  T(res, 484, 486, 'fat-free mass', { size: 28, weight: 600 });
  T(res, 484, 522, 'Bench +22 kg · Squat +38 kg', { size: 19, font: F.mono, fill: C.ink2 });
  el('line', { x1: 758, y1: 470, x2: 774, y2: 470, stroke: C.rust, 'stroke-width': 3.5 }, res);
  A.pop(res, W('d2', 'six') - .35, .4, 612, 470);
  counter(A, resV, W('d2', 'six') - .35, .9, 0, 6.1, v => '+' + v.toFixed(1) + ' kg');
  sfx(W('d2', 'six') - .3, 'stamp', .7);
  // highlight frame around bar 4 during d2
  const hl = el('rect', { x: 850 - BW / 2 - 12, y: yv(1174) - 60, width: BW + 24, height: 1174 * K + 72, fill: 'none', stroke: C.rust, 'stroke-width': 3, 'stroke-dasharray': '12 8' }, g);
  A.draw(hl, W('d2', 'training') - .1, .6);
  // source
  T(g, 80, 920, 'Source: Bhasin S. et al., N Engl J Med 1996;335:1–7 · means · testosterone far above natural levels', { size: 17, font: F.mono, fill: C.ink2 });

  // camera: hook
  shot(0, 0, 0, 548, 629, 1.0, { d: .01, drift: 0 });
  shot(.02, 0, 0, 548, 640, 1.035, { d: 4.0, ease: x => x, quiet: true, drift: 0 });
  shot(S('h2') + .2, 0, 0, 540, 590, .97, { d: .8 });
  wshot(W('h3', 'body') - .25, 1080, 1180, .52, { d: 1.2, drift: .004 });
  // study revisit
  wshot(tD1 - .45, 540, 700, 1.0, { d: 1.25, bump: .35 });
  shot(tD2 - .1, 0, 0, 700, 640, 1.2, { d: .8 });
}});

// ---------------- A2: Bhasin 2001 dose response ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'STUDY II · DOSE-RESPONSE', build(g, A) {
  T(g, 80, 132, 'STUDY II · Bhasin et al., 2001', { size: 26, font: F.mono, weight: 600, fill: C.rust });
  T(g, 80, 178, 'More hormone in blood → more muscle, less HDL', { size: 38, weight: 600 });
  const lx = v => 150 + (Math.log10(v) - Math.log10(200)) * 722.8;
  const Y0 = 560, KY = 34;
  // normal range band (spans both panels)
  const band = G(g);
  el('rect', { x: lx(300), y: 222, width: lx(1000) - lx(300), height: 640, fill: C.greenL, opacity: .55 }, band);
  el('line', { x1: lx(300), y1: 222, x2: lx(300), y2: 862, stroke: C.green, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, band);
  el('line', { x1: lx(1000), y1: 222, x2: lx(1000), y2: 862, stroke: C.green, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, band);
  T(band, (lx(300) + lx(1000)) / 2, 298, 'NORMAL RANGE', { size: 24, font: F.mono, weight: 600, fill: C.green, anchor: 'middle', ls: 2 });
  T(band, (lx(300) + lx(1000)) / 2, 326, '300 – 1000 ng/dl', { size: 20, font: F.mono, fill: C.green, anchor: 'middle' });
  // axes
  const ax = G(g);
  el('line', { x1: 150, y1: 230, x2: 150, y2: 880, stroke: C.ink, 'stroke-width': 3 }, ax);
  el('line', { x1: 150, y1: Y0, x2: 1000, y2: Y0, stroke: C.ink, 'stroke-width': 2 }, ax);
  el('line', { x1: 150, y1: 880, x2: 1000, y2: 880, stroke: C.ink, 'stroke-width': 3 }, ax);
  [200, 300, 500, 1000, 2000, 3000].forEach(v => { el('line', { x1: lx(v), y1: 880, x2: lx(v), y2: 892, stroke: C.ink, 'stroke-width': 2 }, ax); });
  [0, 4, 8].forEach(v => { txt(ax, 140, Y0 - v * KY + 8, String(v), { size: 22, font: F.mono, anchor: 'end', fill: C.ink2 }); el('line', { x1: 142, y1: Y0 - v * KY, x2: 150, y2: Y0 - v * KY, stroke: C.ink, 'stroke-width': 2 }, ax); });
  T(ax, 160, 236, 'Δ fat-free mass (kg)', { size: 22, font: F.mono, fill: C.ink2 });
  T(ax, 575, 914, 'Testosterone trough level in blood · ng/dl · log scale →', { size: 21, font: F.mono, fill: C.ink2, anchor: 'middle' });
  // dose groups
  const pts_ = [[253, 0, ''], [306, 0, 'n. s.'], [542, 3.4, '+3.4'], [1345, 5.2, '+5.2'], [2370, 7.9, '+7.9 kg']];
  const tGrow = W('d3', 'level'), tMus = W('d3', 'muscle');
  pts_.forEach(([v, kg, lab], i) => {
    const x = lx(v), bg = G(g);
    const r = el('rect', { x: x - 24, y: Y0, width: 48, height: 0, fill: C.rust, stroke: C.ink, 'stroke-width': 2.5 }, bg);
    const dot = el('circle', { cx: x, cy: Y0, r: 9, fill: kg ? C.rust : C.paper, stroke: C.ink, 'stroke-width': 2.5 }, bg);
    const lt = txt(bg, kg ? x : (lx(253) + lx(306)) / 2, Y0 - kg * KY - 18, lab, { size: kg ? 30 : 22, font: F.mono, weight: 600, anchor: 'middle', fill: kg ? C.rust : C.ink2, halo: 5 });
    const t0 = tGrow + i * .32;
    A.add(t => { const k = eOut(P(t, t0, .55)), h = kg * KY * k; r.setAttribute('y', (Y0 - h).toFixed(1)); r.setAttribute('height', h.toFixed(1)); dot.setAttribute('cy', (Y0 - h).toFixed(1)); });
    A.fade(bg, t0, .25);
    sfx(t0, 'tick', .7);
  });
  // HDL panel (schematic)
  const hdl = G(g);
  el('line', { x1: 150, y1: 640, x2: 1000, y2: 640, stroke: C.ink3, 'stroke-width': 1.5, 'stroke-dasharray': '4 6' }, hdl);
  T(hdl, 160, 632, 'HDL cholesterol (schematic)', { size: 22, font: F.mono, fill: C.ink2 });
  const hp = el('path', { d: `M${lx(253)},676 C${lx(500)},690 ${lx(1100)},760 ${lx(2370)},836`, fill: 'none', stroke: C.red, 'stroke-width': 6, 'stroke-linecap': 'round' }, hdl);
  const tHDL = W('d3', 'HDL');
  A.draw(hp, tHDL - .5, 1.0);
  const hArrow = arrowHead(hdl, lx(2370) + 6, 840, .5, { color: C.red, len: 22, w: 10 });
  A.fade(hArrow, tHDL + .45, .2);
  const st = Stamp(g, 470, 790, 'HDL ↓', C.red, { w: 210, size: 46, rot: -5 });
  popStamp(A, st, tHDL + .35, 470, 790, .8);
  A.fade(band, tGrow - .6, .4);
  T(g, 80, 942, 'Source: Bhasin S. et al., Am J Physiol Endocrinol Metab 2001;281:E1172 · n = 54 · 20 weeks · own production suppressed', { size: 16, font: F.mono, fill: C.ink2 });
  // camera
  shot(S('d3') - .1, 1, 0, 570, 560, .98, { d: 1.0 });
  shot(tHDL - .6, 1, 0, 575, 600, 1.15, { d: .8 });
}});

// ---------------- B1: hormone axis (HPG) ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'HORMONE AXIS · HYPOTHALAMUS → TESTICLES', build(g, A) {
  section(S('a1') - .35, 1, '01 · HORMONE AXIS');
  // ---- molecule block (top right)
  T(g, 590, 158, 'TESTOSTERONE', { size: 44, weight: 700, fill: C.rust, ls: 2 });
  const mol = Testosterone(g, 690, 336, 46);
  T(g, 590, 440, 'C_{19}H_{28}O_{2} · 288.4 g/mol', { size: 26, font: F.mono });
  T(g, 590, 478, 'steroid hormone · from cholesterol', { size: 29, fill: C.ink2 });
  const tA1 = S('a1');
  A.draw(mol, tA1 + .1, 1.4); sfx(tA1 + .1, 'plot', .6, 1.4);
  // ---- brain (sagittal, facing left)
  const br = G(g);
  el('path', { d: 'M130,300 C100,220 150,130 250,110 C330,90 430,100 490,160 C540,210 540,280 500,320 C470,350 430,352 400,348 C380,372 350,380 330,372 C300,384 250,384 210,370 C170,360 140,340 130,300Z', fill: C.rosaL, stroke: C.ink, 'stroke-width': 3.5 }, br);
  ['M170,240 C200,200 230,230 260,190', 'M280,150 C300,190 340,160 360,200', 'M390,140 C400,180 440,170 450,210', 'M180,300 C220,280 250,310 290,290', 'M420,250 C450,240 470,270 500,260'].forEach(d => el('path', { d, fill: 'none', stroke: C.rosaD, 'stroke-width': 2.4 }, br));
  el('path', { d: 'M230,300 C270,262 380,256 430,300', fill: 'none', stroke: C.ink2, 'stroke-width': 5, opacity: .55 }, br); // corpus callosum
  el('path', { d: 'M405,345 C420,390 470,400 500,370 C520,350 515,322 500,320', fill: C.rosa, stroke: C.ink, 'stroke-width': 3 }, br); // cerebellum
  el('path', { d: 'M372,360 C378,400 384,430 392,470 L362,470 C356,430 352,400 350,372', fill: C.rosa, stroke: C.ink, 'stroke-width': 3 }, br); // brainstem
  const hyp = el('ellipse', { cx: 318, cy: 340, rx: 30, ry: 18, fill: C.rust, stroke: C.ink, 'stroke-width': 2.5 }, br);
  el('path', { d: 'M318,356 L312,402', stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }, br);
  const pit = el('ellipse', { cx: 310, cy: 418, rx: 28, ry: 20, fill: C.orange, stroke: C.ink, 'stroke-width': 3 }, br);
  T(br, 318, 312, 'Hypothalamus', { size: 30, weight: 700, fill: C.rust, anchor: 'middle', halo: 7 });
  T(br, 352, 428, 'Pituitary', { size: 30, weight: 700, fill: C.orange, halo: 7 });
  const tA2 = S('a2');
  A.draw(br, tA2 - .3, 1.2); sfx(tA2 - .3, 'plot', .5, 1.2);
  // GnRH pulses along the stalk
  const gn = G(g); const gnT = T(gn, 292, 392, 'GnRH', { size: 30, weight: 700, fill: C.rust, anchor: 'end', halo: 6 });
  const pulses = [0, 1, 2].map(() => el('circle', { r: 6, fill: C.rust, stroke: C.paper, 'stroke-width': 1.5 }, gn));
  const tG = W('a2', 'GnRH'), tOff = W('f2', 'LH');
  A.fade(gn, tG - .2, .3);
  A.add(t => pulses.forEach((c, i) => { const u = ((t - tG) * .9 + i / 3) % 1; const on = t > tG && t < tOff; c.setAttribute('cx', lerp(318, 311, u)); c.setAttribute('cy', lerp(356, 400, u)); c.style.opacity = on ? Math.sin(u * Math.PI) : 0; }));
  sfx(tG, 'pop', .5);
  // LH / FSH arrows down to the testis
  const lhg = G(g);
  const lh = Arrow(lhg, 'M296,442 L296,622', { color: C.rust, sw: 6, len: 22, w: 11 });
  const fsh = Arrow(lhg, 'M330,442 L330,622', { color: C.ochre, sw: 6, len: 22, w: 11 });
  const lhT = T(lhg, 282, 545, 'LH', { size: 36, weight: 700, fill: C.rust, anchor: 'end', halo: 6 });
  const fshT = T(lhg, 344, 545, 'FSH', { size: 36, weight: 700, fill: C.ochre, halo: 6 });
  const tLH = W('a2', 'LH');
  A.draw(lh, tLH - .2, .5); A.draw(fsh, W('a2', 'FSH') - .2, .5); A.fade(lhT, tLH - .1, .3); A.fade(fshT, W('a2', 'FSH') - .1, .3);
  sfx(tLH - .2, 'whip', .5); sfx(W('a2', 'FSH') - .2, 'whip', .5);
  // ---- testis cross-section
  const tes = G(g); const TCX = 316, TCY = 768;
  const tesIn = G(tes);
  el('ellipse', { cx: TCX, cy: TCY, rx: 172, ry: 118, fill: C.beige, stroke: C.ink, 'stroke-width': 5 }, tesIn);
  el('ellipse', { cx: TCX, cy: TCY, rx: 162, ry: 108, fill: 'none', stroke: C.ink2, 'stroke-width': 1.4 }, tesIn);
  const rT = RNG(5), tub = [];
  for (let i = 0; i < 400; i++) {
    const a = rT() * Math.PI * 2, rr = Math.sqrt(rT()) * .82;
    const x = TCX + Math.cos(a) * 150 * rr, y = TCY + Math.sin(a) * 92 * rr;
    if (tub.some(([u, v]) => Math.hypot(u - x, v - y) < 43)) continue;
    tub.push([x, y]);
  }
  tub.forEach(([x, y]) => { el('circle', { cx: x, cy: y, r: 20, fill: C.rosaL, stroke: C.ink, 'stroke-width': 2 }, tesIn); el('circle', { cx: x, cy: y, r: 7, fill: C.paper, stroke: C.ink2, 'stroke-width': 1 }, tesIn); });
  const ley = [];
  for (let i = 0; i < tub.length; i++) for (let j = i + 1; j < tub.length; j++) { const [x1, y1] = tub[i], [x2, y2] = tub[j]; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; if (Math.hypot(x1 - x2, y1 - y2) < 62 && (i + j) % 2 === 0 && Math.hypot(mx - TCX, (my - TCY) * 1.4) < 140) ley.push(el('circle', { cx: mx, cy: my, r: 7, fill: C.orange, stroke: C.ink, 'stroke-width': 1.5 }, tesIn)); }
  const tl = G(g);
  T(tl, 500, 716, 'Leydig cells', { size: 31, weight: 700, fill: C.orange, halo: 6 });
  T(tl, 500, 750, '→ testosterone', { size: 26, fill: C.ink2 });
  T(tl, 500, 812, 'Seminiferous tubules', { size: 31, weight: 700, fill: C.rosaD, halo: 6 });
  T(tl, 500, 846, '→ sperm (FSH)', { size: 26, fill: C.ink2 });
  T(tl, 500, 892, '≈ 5–10 mg testosterone per day', { size: 22, font: F.mono, fill: C.ink2 });
  const tA3 = S('a3');
  A.fade(tl, tA3 + .2, .4, S('f2') + .15, .35);
  A.draw(tes, tA3 - .4, 1.1);
  A.add(t => { const on = t > W('a3', 'Leydig') - .1; ley.forEach((c, i) => c.setAttribute('fill', on ? (Math.sin(t * 6 + i) > 0 ? '#F0A060' : C.orange) : C.orange)); });
  // testosterone particles leaving the testis towards the molecule
  const parts = G(g);
  const flowP = samplePath('M420,700 C520,640 560,560 620,500');
  const ps = [...Array(7)].map(() => TMol(parts, 0, 0, 15));
  const tFlow = W('a3', 'testosterone');
  A.add(t => ps.forEach((m, i) => { const u = ((t - tFlow) * .45 + i / 7) % 1; const on = t > tFlow && t < S('b1') + .2; const [x, y] = flowP.at(u); m.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); m.style.opacity = on ? Math.min(1, Math.sin(u * Math.PI) * 1.6) : 0; m.style.display = on ? '' : 'none'; }));
  // ---- feedback brake (left arc)
  const fb = G(g);
  const fbMain = el('path', { d: 'M146,770 C62,730 58,520 112,470', fill: 'none', stroke: C.ink, 'stroke-width': 5, 'stroke-dasharray': '14 9', 'stroke-linecap': 'round' }, fb);
  const fb1 = Inhib(fb, 'M112,470 C150,440 220,428 272,422', { color: C.ink, sw: 5, bar: 20 });
  const fb2 = Inhib(fb, 'M112,470 C110,400 180,350 278,344', { color: C.ink, sw: 5, bar: 20 });
  const brake = Tag(g, 96, 610, 'BRAKE', { size: 28, fill: C.ink, w: 150 });
  const tA4 = S('a4');
  A.draw(fbMain, tA4 + .1, .7, { ease: x => x }); A.draw(fb1, tA4 + .7, .45); A.draw(fb2, tA4 + .75, .45);
  popStamp(A, brake, W('a4', 'brake') - .15, 96, 610, .8);
  // ---- shutdown (f2): external testosterone, brake turns red, LH/FSH fade, testis shrinks
  const tF2 = S('f2'), tSh = W('f2', 'testicles');
  const ext = G(g);
  el('rect', { x: 640, y: 560, width: 380, height: 120, fill: 'rgba(243,238,227,.96)', stroke: C.red, 'stroke-width': 4 }, ext);
  T(ext, 830, 610, 'Testosterone', { size: 36, weight: 700, fill: C.red, anchor: 'middle' });
  T(ext, 830, 652, 'from outside', { size: 32, weight: 600, fill: C.red, anchor: 'middle' });
  A.slide(ext, tF2 - .2, .45, 60, 0);
  const flood = G(g);
  const fl = [...Array(16)].map((_, i) => ({ m: TMol(flood, 0, 0, 14, { fill: C.red }), p: samplePath(i % 2 ? 'M640,600 C520,600 300,560 160,700 C110,650 90,560 112,470' : 'M640,640 C540,700 480,760 470,800'), o: i / 16 }));
  A.add(t => fl.forEach(f => { const u = ((t - tF2) * .55 + f.o) % 1; const on = t > tF2 && t < S('f3') + .4; const [x, y] = f.p.at(u); f.m.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); f.m.style.display = on ? '' : 'none'; f.m.style.opacity = on ? Math.min(1, Math.sin(u * Math.PI) * 1.8) : 0; }));
  A.add(t => {
    const k = sstep(P(t, tF2 + .2, .6));
    [fbMain, fb1.path, fb1.bar, fb2.path, fb2.bar].forEach(e => { e.setAttribute('stroke', k > .5 ? C.red : C.ink); e.setAttribute('stroke-width', (fbMain === e ? 5 : (e.tagName === 'line' ? 8 : 5)) * (1 + .6 * k)); });
    const off = sstep(P(t, tOff - .1, .5));
    lhg.style.opacity = 1 - .72 * off;
    hyp.setAttribute('fill', off > .5 ? '#C9A39A' : C.rust);
  });
  const xs = [[222, 'LH ↓'], [404, 'FSH ↓']].map(([x, s]) => { const gg = G(g); T(gg, x, 600, s, { size: 34, weight: 700, fill: C.red, anchor: 'middle', halo: 6 }); return gg; });
  xs.forEach(e => A.fade(e, tOff + .2, .3));
  A.add(t => { const k = eIO(P(t, tSh - .2, 1.2)); const s = 1 - .3 * k; tesIn.setAttribute('transform', `translate(${TCX},${TCY}) scale(${s.toFixed(4)}) translate(${-TCX},${-TCY})`); tesIn.style.filter = k > 0 ? `saturate(${1 - .5 * k})` : ''; });
  const atro = Stamp(g, 640, 740, 'TESTICLES ↓', C.red, { w: 260, size: 42, rot: -6 });
  popStamp(A, atro, tSh + .5, 640, 740, .9);
  const sperm = Tag(g, 500, 852, 'SPERM PRODUCTION ↓', { size: 26, fill: C.red, w: 310, anchor: 'start' });
  A.pop(sperm, W('f2', 'sperm') - .1, .35, 655, 852); sfx(W('f2', 'sperm'), 'pop', .6);
  // camera
  shot(tA1 - .35, 0, 1, 790, 330, 1.45, { d: 1.1, bump: .15 });
  shot(tA2 - .3, 0, 1, 330, 300, 1.32, { d: .8 });
  shot(W('a2', 'pituitary') - .3, 0, 1, 320, 440, 1.42, { d: .7 });
  shot(tA3 - .35, 0, 1, 360, 740, 1.3, { d: .8 });
  shot(tFlow - .25, 0, 1, 500, 620, 1.02, { d: .9 });
  shot(tA4 - .1, 0, 1, 470, 560, .9, { d: .9 });
  shot(tF2 - .25, 0, 1, 500, 600, .95, { d: .8 });
  shot(tSh - .3, 0, 1, 470, 760, 1.14, { d: .8 });
}});

// =============== B2: three pathways · C1: muscle fibre mechanism · C2: satellite cells + memory ===============

// ---------------- B2: three ways testosterone acts ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'THREE WAYS IT WORKS', build(g, A) {
  const tB1 = S('b1');
  section(tB1 - .3, 2, '02 · THREE WAYS IT WORKS');
  const hex = TMol(g, 540, 150, 58);
  T(g, 618, 140, 'Testosterone', { size: 40, weight: 700, fill: C.rust });
  T(g, 618, 178, 'in the blood', { size: 26, fill: C.ink2 });
  A.pop(hex, tB1 - .2, .4, 540, 150); sfx(tB1 - .15, 'pop', .7);
  const cols = [
    { x: 190, head: 'direct', sub: 'at the androgen receptor', col: C.rust },
    { x: 540, head: 'DHT', sub: 'via 5α-reductase', col: C.rustD },
    { x: 870, head: 'Estradiol', sub: 'via aromatase', col: C.blue },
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
    [[iconMuscle, 'Muscle', 'muscle', 'b2', .62], [iconBone, 'Bone', 'bone', 'b2', .55], [iconRBC, 'Blood cells', 'blood', 'b2', .62]],
    [[iconSkin, 'Skin · sebum', 'skin', 'b3', .58], [iconFollicle, 'Hair root', 'hair', 'b3', .62], [iconProstate, 'Prostate', 'prostate', 'b3', .58]],
    [[iconBone, 'Bone', null, 'b4', .55], [iconBrain, 'Brain · libido', null, 'b4', .55], [iconBreast, 'Breast gland', null, 'b4', .58]],
  ];
  rows.forEach((rw, i) => rw.forEach(([fn, lab, word, seg, sc], j) => {
    const cx = cols[i].x, y = 486 + j * 116, gi = G(g);
    fn(gi, cx - 92, y, sc * 1.22);
    T(gi, cx - 12, y + 11, lab, { size: 31, weight: 600 });
    const t0 = word ? W(seg, word) - .15 : W('b4', 'estrogen') + .05 + j * .28;
    A.pop(gi, t0, .35, cx - 92, y); sfx(t0, 'pop', .45);
  }));
  // side effects row
  const fx = [
    { x: 190, s: 'Hematocrit ↑', t: W('b2', 'blood') + .4, col: C.ink2 },
    { x: 540, s: 'Acne · hair loss', t: W('b5', 'acne') - .1, col: C.red },
    { x: 870, s: 'Gynecomastia', t: W('b5', 'breast') - .1, col: C.red },
  ];
  fx.forEach(f => { const st = Stamp(g, f.x, 836, f.s, f.col, { w: 296, size: 32, rot: -3 }); if (f.col === C.red) popStamp(A, st, f.t, f.x, 836, .7); else A.pop(st, f.t, .35, f.x, 836); });
  T(g, 540, 912, 'Anabolic and androgenic effects use the same receptor, so they can’t be cleanly separated.', { size: 18, font: F.mono, fill: C.ink2, anchor: 'middle' });
  // camera
  shot(tB1 - .3, 1, 1, 540, 440, .96, { d: .9 });
  shot(tCol[0] - .25, 1, 1, 215, 596, 1.2, { d: .75 });
  shot(tCol[1] - .25, 1, 1, 545, 596, 1.2, { d: .7 });
  shot(tCol[2] - .25, 1, 1, 860, 596, 1.2, { d: .7 });
  shot(S('b5') - .2, 1, 1, 540, 700, 1.02, { d: .8 });
}});

// ---------------- C1: inside the muscle fibre ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'IN THE MUSCLE FIBER · RECEPTOR → GENE → PROTEIN', build(g, A) {
  const tC1 = S('c1'), tC2 = S('c2'), tC3 = S('c3');
  section(tC1 - .4, 3, '03 · IN THE MUSCLE FIBER');
  // capillary
  const cap = G(g);
  el('rect', { x: 60, y: 120, width: 960, height: 64, rx: 32, fill: '#E9B3A6', stroke: C.ink, 'stroke-width': 3.5 }, cap);
  el('rect', { x: 60, y: 120, width: 960, height: 64, rx: 32, fill: 'url(#gTube)' }, cap);
  T(cap, 84, 112, 'Blood (capillary)', { size: 24, font: F.mono, fill: C.ink2 });
  const rbc = [...Array(5)].map((_, i) => { const e = el('ellipse', { cx: 0, cy: 152, rx: 20, ry: 12, fill: C.red, stroke: C.ink, 'stroke-width': 1.5, opacity: .8 }, cap); return e; });
  const tm = [...Array(6)].map(() => TMol(cap, 0, 152, 15));
  A.add(t => { rbc.forEach((e, i) => e.setAttribute('cx', (90 + ((t * 70 + i * 190) % 900)).toFixed(1))); tm.forEach((m, i) => m.setAttribute('transform', `translate(${(100 + ((t * 55 + i * 160) % 880)).toFixed(1)},152)`)); });
  // membrane (sarcolemma)
  const mem = G(g);
  el('rect', { x: 60, y: 214, width: 960, height: 60, fill: 'url(#lipid)' }, mem);
  el('line', { x1: 60, y1: 214, x2: 1020, y2: 214, stroke: C.ink, 'stroke-width': 1.5 }, mem);
  el('line', { x1: 60, y1: 274, x2: 1020, y2: 274, stroke: C.ink, 'stroke-width': 1.5 }, mem);
  T(g, 1010, 306, 'Cell membrane', { size: 24, font: F.mono, fill: C.ink2, anchor: 'end' });
  // myofibrils (right)
  const myo = G(g); const myoIn = G(myo);
  for (let k = 0; k < 4; k++) {
    const y = 600 + k * 76;
    el('rect', { x: 660, y, width: 360, height: 56, rx: 26, fill: C.rosa, stroke: C.ink, 'stroke-width': 2.5 }, myoIn);
    for (let x = 676; x < 1006; x += 44) { el('rect', { x: x + 10, y: y + 4, width: 22, height: 48, fill: C.rosaD, opacity: .7 }, myoIn); el('line', { x1: x, y1: y + 2, x2: x, y2: y + 54, stroke: C.ink, 'stroke-width': 1.6 }, myoIn); }
  }
  T(myo, 1010, 584, 'Myofibrils', { size: 26, weight: 600, anchor: 'end' });
  A.add(t => { const k = eIO(P(t, W('c3', 'protein') - .2, 1.6)); myoIn.setAttribute('transform', `translate(840,752) scale(${(1 + .07 * k).toFixed(4)},${(1 + .12 * k).toFixed(4)}) translate(-840,-752)`); });
  // nucleus
  const nuc = G(g);
  el('ellipse', { cx: 320, cy: 790, rx: 262, ry: 132, fill: '#E8DDF0', stroke: C.ink, 'stroke-width': 5 }, nuc);
  el('ellipse', { cx: 320, cy: 790, rx: 250, ry: 120, fill: 'none', stroke: C.ink, 'stroke-width': 1.6 }, nuc);
  [[214, 664], [430, 668]].forEach(([x, y]) => el('rect', { x: x - 13, y: y - 10, width: 26, height: 20, fill: '#E8DDF0', stroke: 'none' }, nuc));
  T(nuc, 150, 744, 'Cell nucleus', { size: 28, weight: 700, fill: '#5E4B7A' });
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
  T(arLab, 470, 400, 'Androgen receptor', { size: 32, weight: 700, fill: C.rust, halo: 6 });
  T(arLab, 470, 432, '+ heat shock proteins (HSP)', { size: 22, font: F.mono, fill: C.ink2, halo: 5 });
  A.fade(arLab, -1, .01, tC3 - .5, .3);
  // ligand path into the cell
  const lig = [TMol(g, 0, 0, 15), TMol(g, 0, 0, 15)];
  const lp1 = samplePath('M250,152 C250,220 244,300 246,412'), lp2 = samplePath('M400,152 C404,240 398,360 402,452');
  const tBind = W('c1', 'binds') - .3;
  A.add(t => lig.forEach((m, i) => { const u = eIO(P(t, tBind + i * .25, .9)); const [x, y] = (i ? lp2 : lp1).at(u); m.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); m.style.display = t < tBind ? 'none' : ''; }));
  // HSPs fall off after binding
  const tOff = W('c1', 'androgen');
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
  const gene = Tag(g, 610, 742, 'GENES ON', { size: 28, fill: C.green, w: 170 });
  A.pop(gene, W('c2', 'switches') - .1, .35, 610, 742); sfx(W('c2', 'switches'), 'pop', .6);
  // mRNA -> ribosomes -> protein -> myofibrils (c3)
  const mr = el('path', { d: 'M360,772 C380,720 420,690 430,664 C440,620 500,560 560,530', fill: 'none', stroke: C.green, 'stroke-width': 5, 'stroke-dasharray': '2 7', 'stroke-linecap': 'round' }, g);
  A.draw(mr, W('c2', 'genes') + .1, .9);
  const ribo = G(g);
  [[572, 520], [612, 500]].forEach(([x, y]) => { el('ellipse', { cx: x, cy: y - 8, rx: 20, ry: 12, fill: C.ochre, stroke: C.ink, 'stroke-width': 2 }, ribo); el('ellipse', { cx: x, cy: y + 8, rx: 15, ry: 9, fill: C.ochreL, stroke: C.ink, 'stroke-width': 2 }, ribo); });
  A.pop(ribo, tC3 - .4, .35, 590, 510);
  const chainP = samplePath('M620,500 C660,480 700,520 720,580');
  const beads = [...Array(9)].map(() => el('circle', { r: 7, fill: C.rosaD, stroke: C.ink, 'stroke-width': 1.5 }, g));
  A.add(t => beads.forEach((b, i) => { const k = P(t, tC3 + i * .12, .4); const [x, y] = chainP.at(i / 9 * eOut(clamp((t - tC3) / 1.4))); b.setAttribute('cx', x.toFixed(1)); b.setAttribute('cy', y.toFixed(1)); b.style.opacity = k; }));
  const eiw = T(g, 640, 462, 'Protein', { size: 28, weight: 700, fill: C.rosaD, halo: 6 }); A.fade(eiw, tC3 + .3, .3);
  // balance: synthesis vs breakdown
  const bal = G(g);
  el('rect', { x: 690, y: 318, width: 330, height: 128, fill: 'rgba(243,238,227,.95)', stroke: C.ink, 'stroke-width': 2.5 }, bal);
  T(bal, 706, 352, 'built up', { size: 24, weight: 700, fill: C.green });
  T(bal, 706, 392, 'broken down', { size: 24, weight: 700, fill: C.ink2 });
  const bUp = el('rect', { x: 790, y: 334, width: 110, height: 22, fill: C.green }, bal);
  el('rect', { x: 790, y: 374, width: 110, height: 22, fill: C.ink4 }, bal);
  T(bal, 706, 432, 'protein synthesis +27% (Griggs 1989)', { size: 16, font: F.mono, fill: C.ink2 });
  A.pop(bal, tC3 + .1, .35, 855, 382);
  A.add(t => bUp.setAttribute('width', (110 + 100 * eOut(P(t, W('c3', 'than'), .9))).toFixed(1)));
  // step badges
  [[218, 300, 1, tBind + .3], [196, 420, 2, tOff], [288, 600, 3, tMove + .3], [248, 840, 4, tDock], [650, 540, 5, tC3 + .2]].forEach(([x, y, n, t0]) => { const b = Badge(g, x, y, n, { r: 22, fill: C.ink }); A.pop(b, t0, .3, x, y); });
  // camera
  shot(tC1 - .4, 0, 2, 330, 360, 1.32, { d: 1.0, bump: .2 });
  shot(tMove - .2, 0, 2, 340, 660, 1.25, { d: .9 });
  shot(W('c2', 'switches') - .2, 0, 2, 450, 640, 1.08, { d: .7 });
  shot(tC3 - .2, 0, 2, 700, 560, 1.12, { d: .8 });
}});

// ---------------- C2: satellite cells · myonuclei · muscle memory ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'SATELLITE CELLS · MUSCLE MEMORY', build(g, A) {
  const tC4 = S('c4'), tC5 = S('c5');
  T(g, 80, 140, 'New nuclei for the fiber', { size: 38, weight: 700 });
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
  T(g, 210, 476, 'before', { size: 30, weight: 600, anchor: 'middle', fill: C.ink2 });
  T(g, 300, 210, 'Satellite cell', { size: 28, weight: 700, fill: C.green, halo: 6 });
  // process: activate -> divide -> fuse
  const proc = G(g);
  const pa = Arrow(proc, 'M370,330 L660,330', { color: C.green, sw: 5, len: 20, w: 10 });
  [[405, 'activate', 1], [522, 'divide', 2], [640, 'fuse', 1]].forEach(([x, lab, n], i) => {
    const s = G(proc); for (let k = 0; k < n; k++) el('ellipse', { cx: x + (n > 1 ? (k ? 13 : -13) : 0), cy: 300, rx: 15, ry: 11, fill: C.green, stroke: C.ink, 'stroke-width': 2 }, s);
    T(s, x, 380, lab, { size: 19, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.pop(s, tC4 + .5 + i * .5, .3, x, 300); sfx(tC4 + .5 + i * .5, 'pop', .4);
  });
  A.draw(pa, tC4 + .3, 1.4);
  const post = fiber(g, 850, 330, 150, 8);
  post.nucs.forEach((e, i) => { if (i % 2) { e.setAttribute('fill', C.green); A.pop(e, W('c5', 'nuclei') + i * .08, .3, +e.getAttribute('cx'), +e.getAttribute('cy')); } });
  A.add(t => { const k = eOut(P(t, tC5 - .2, 1.1)); post.g.setAttribute('transform', `translate(850,330) scale(${(.7 + .3 * k).toFixed(4)}) translate(-850,-330)`); });
  A.fade(post.g, tC5 - .25, .3);
  const postL = T(g, 850, 520, 'after: more nuclei, thicker fiber', { size: 26, weight: 600, anchor: 'middle', fill: C.green }); A.fade(postL, tC5 + .3, .4);
  T(g, 80, 548, 'Sinha-Hikim 2002/2003 · Kadi 1999 (lifters on AAS: larger fibers, more nuclei)', { size: 16, font: F.mono, fill: C.ink2 });
  // ---- muscle memory chart
  el('line', { x1: 60, y1: 566, x2: 1020, y2: 566, stroke: C.ink, 'stroke-width': 2 }, g);
  T(g, 80, 606, 'MUSCLE MEMORY · Egner et al. 2013 (mice)', { size: 25, font: F.mono, weight: 600, fill: C.rust });
  const X0 = 120, X1 = 1000, YB = 860;
  const ph = [[X0, 260, 'Testosterone (14 d)', C.rosaL], [260, 720, 'Break ≥ 3 months', '#E7E1D6'], [720, X1, 'Loading', C.greenL]];
  section(S('e1') - .5, 5, '05 · MUSCLE MEMORY');
  const tE1 = S('e1'), tE2 = S('e2'), tStay = W('e1', 'months'), tLoad = W('e2', 'loaded');
  ph.forEach(([a, b, lab, f], i) => { const pg = G(g); el('rect', { x: a, y: 630, width: b - a, height: YB - 630, fill: f, opacity: .75 }, pg); T(pg, (a + b) / 2, 886, lab, { size: 19, font: F.mono, anchor: 'middle', fill: C.ink2 }); A.fade(pg, [tE1 - .3, tStay - .3, tLoad - .3][i], .4); });
  el('line', { x1: X0, y1: YB, x2: X1, y2: YB, stroke: C.ink, 'stroke-width': 3 }, g);
  el('line', { x1: X0, y1: 630, x2: X0, y2: YB, stroke: C.ink, 'stroke-width': 3 }, g);
  const seg = (d, col, w, t0, dur, dash) => { const p = el('path', { d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': dash }, g); A.draw(p, t0, dur, { ease: x => x }); return p; };
  seg(`M${X0},820 L260,712`, C.rust, 7, tE1 + .1, .8); seg('M260,712 L720,712', C.rust, 7, tStay - .2, 1.6); seg(`M720,712 L${X1},700`, C.rust, 7, tLoad, 1.0);
  seg(`M${X0},820 L260,770`, C.ink, 5, tE1 + .2, .8); seg('M260,770 L380,820 L720,820', C.ink, 5, tStay - .1, 1.6); seg(`M720,820 L${X1},740`, C.ink, 5, tLoad + .1, 1.0);
  seg(`M720,820 L${X1},812`, C.ink3, 4, tLoad + .2, 1.0, '10 7');
  const lab1 = T(g, 140, 690, 'Nuclei +66%', { size: 30, weight: 700, fill: C.rust, halo: 6 });
  const lab2 = T(g, 470, 694, 'Nuclei stay', { size: 30, weight: 700, fill: C.rust, anchor: 'middle', halo: 6 });
  const lab3 = T(g, 520, 802, 'Fiber shrinks back', { size: 25, fill: C.ink, anchor: 'middle', halo: 6 });
  const lab4 = T(g, 800, 745, '+31%', { size: 36, weight: 700, halo: 6 });
  const lab5 = T(g, 990, 848, 'Control: n. s.', { size: 22, font: F.mono, anchor: 'end', fill: C.ink2, halo: 5 });
  A.fade(lab1, tE1 + .7, .3); A.fade(lab2, tStay + .3, .3); A.fade(lab3, W('e1', 'shrunk') - .2, .3);
  A.fade(lab4, W('e2', 'faster') - .1, .3); A.fade(lab5, W('e2', 'faster') + .2, .3);
  sfx(W('e2', 'faster') - .1, 'pop', .6);
  const cav = Tag(g, 740, 652, 'ANIMAL MODEL · OPEN IN HUMANS', { size: 22, fill: C.ink2, w: 470 });
  A.pop(cav, W('e2', 'humans') - .1, .35, 740, 652); sfx(W('e2', 'humans'), 'stamp', .5);
  // camera
  shot(tC4 - .3, 1, 2, 470, 330, 1.12, { d: 1.0 });
  shot(tC5 - .25, 1, 2, 800, 380, 1.18, { d: .8 });
  wshot(tE1 - .5, CW + 560, 2 * CH + 730, 1.05, { d: 1.3, bump: .38 });
  shot(tE2 - .1, 1, 2, 760, 750, 1.22, { d: .8 });
  shot(W('e2', 'humans') - .3, 1, 2, 560, 760, 1.04, { d: .8 });
}});

// =============== Row D: the price (after stopping, heart, risk cards) + outro camera ===============

// ---------------- D1: after stopping (Rasmussen) + heart (Baggish) ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'THE PRICE · HORMONE AXIS & HEART', build(g, A) {
  const tF3 = S('f3'), tF4 = S('f4');
  section(S('f1') - .1, 6, '06 · THE PRICE');
  wshot(S('f1') - .12, 560, 1480, .6, { d: 1.0, bump: .2 });
  sfx(S('f1') - .05, 'boom', 1); shake(S('f1') - .02, 12, .5);
  // ---- Rasmussen 2016
  T(g, 80, 132, 'AFTER STOPPING · Rasmussen et al., PLoS One 2016', { size: 23, font: F.mono, weight: 600, fill: C.rust });
  const big = txt(g, 80, 268, '0%', { size: 124, weight: 700, fill: C.red });
  counter(A, big, W('f3', 'four') - .3, 1.0, 0, 27, v => Math.round(v) + '%');
  A.fade(big, tF3 - .1, .3);
  const rt = G(g);
  T(rt, 376, 206, 'of ex-users: testosterone', { size: 34, weight: 700 });
  T(rt, 376, 248, 'below the normal range', { size: 34, weight: 700, fill: C.red });
  T(rt, 376, 286, 'mean 2.5 years after stopping · controls: 0%', { size: 23, fill: C.ink2 });
  A.fade(rt, W('f3', 'stopping') - .2, .4);
  // persons: one in four
  const per = G(g);
  for (let i = 0; i < 4; i++) {
    const x = 110 + i * 78, y = 372, col = i === 1 ? C.red : C.ink3, pg = G(per);
    el('circle', { cx: x, cy: y - 30, r: 15, fill: col }, pg);
    el('path', { d: `M${x - 24},${y + 30} C${x - 24},${y - 8} ${x + 24},${y - 8} ${x + 24},${y + 30}Z`, fill: col }, pg);
    A.pop(pg, W('f3', 'one') + i * .1, .3, x, y); if (i === 1) sfx(W('f3', 'one') + .1, 'pop', .6);
  }
  // symptom bars
  const sy = [['Libido ↓', 40], ['Erectile dysfunction', 27], ['Depressive symptoms', 24]];
  sy.forEach(([lab, v], i) => {
    const y = 336 + i * 34, gg = G(g);
    T(gg, 430, y + 8, lab, { size: 22, font: F.mono, fill: C.ink2 });
    const b = el('rect', { x: 700, y: y - 10, width: 0, height: 20, fill: C.red, opacity: .85 }, gg);
    const vt = txt(gg, 710, y + 8, v + '%', { size: 22, font: F.mono, weight: 600, fill: C.red });
    const t0 = E('f3') - .6 + i * .15;
    A.add(t => { const w = v * 4.2 * eOut(P(t, t0, .6)); b.setAttribute('width', w.toFixed(1)); vt.setAttribute('x', (708 + w).toFixed(1)); });
    A.fade(gg, t0, .25);
  });
  T(g, 80, 432, '33 ex-users vs. 30 controls · cross-sectional', { size: 16, font: F.mono, fill: C.ink2 });
  el('line', { x1: 60, y1: 452, x2: 1020, y2: 452, stroke: C.ink, 'stroke-width': 2.5 }, g);
  // ---- heart
  const hh = T(G(g), 80, 500, 'HEART · Baggish et al., Circulation 2017', { size: 23, font: F.mono, weight: 600, fill: C.rust });
  A.fade(hh, tF4 - .45, .35);
  const hr = G(g);
  el('path', { d: 'M236,606 C230,562 268,532 318,535 C362,538 384,566 377,596', fill: 'none', stroke: C.ink, 'stroke-width': 40, 'stroke-linecap': 'round' }, hr);
  el('path', { d: 'M236,606 C230,562 268,532 318,535 C362,538 384,566 377,596', fill: 'none', stroke: C.rust, 'stroke-width': 32, 'stroke-linecap': 'round' }, hr);
  el('path', { d: 'M200,618 C192,566 166,546 138,552', fill: 'none', stroke: C.ink, 'stroke-width': 34, 'stroke-linecap': 'round' }, hr);
  el('path', { d: 'M200,618 C192,566 166,546 138,552', fill: 'none', stroke: C.vein, 'stroke-width': 27, 'stroke-linecap': 'round' }, hr);
  el('path', { d: 'M150,612 C106,652 100,742 138,804 C178,866 262,908 334,904 C364,878 388,818 392,758 C398,690 372,630 322,602 C280,580 198,582 150,612Z', fill: '#C8705C', stroke: C.ink, 'stroke-width': 4.5 }, hr);
  el('path', { d: 'M150,612 C106,652 100,742 138,804 C178,866 262,908 334,904 C364,878 388,818 392,758 C398,690 372,630 322,602 C280,580 198,582 150,612Z', fill: 'url(#gBall)', opacity: .6 }, hr);
  el('path', { d: 'M246,616 C252,700 292,792 330,892', fill: 'none', stroke: C.ochre, 'stroke-width': 8, 'stroke-linecap': 'round' }, hr);
  el('path', { d: 'M262,700 C300,710 340,740 362,780', fill: 'none', stroke: C.ochre, 'stroke-width': 5, 'stroke-linecap': 'round' }, hr);
  el('path', { d: 'M236,616 C200,640 170,700 160,760', fill: 'none', stroke: C.ochre, 'stroke-width': 5, 'stroke-linecap': 'round' }, hr);
  const plq = el('ellipse', { cx: 266, cy: 722, rx: 13, ry: 9, fill: '#F2D27A', stroke: C.ink, 'stroke-width': 2 }, hr);
  A.draw(hr, tF4 - .3, 1.0); sfx(tF4 - .3, 'plot', .5, 1.0);
  // heart beat (weaker in users) — gentle scale pulse
  A.add(t => { if (t < tF4) return; const ph = (t * 1.3) % 1, k = Math.exp(-ph * 9) * (1 - .45 * sstep(P(t, W('f4', 'weaker'), .5))); hr.setAttribute('transform', `translate(250,750) scale(${(1 + .035 * k).toFixed(4)}) translate(-250,-750)`); });
  // EF bars
  const ef = G(g);
  T(ef, 520, 552, 'Pumping power (LVEF)', { size: 23, font: F.mono, weight: 600 });
  const efd = [['Non-users', 63, C.green], ['Long-term users', 52, C.orange], ['Current users', 49, C.red]];
  efd.forEach(([lab, v, col], i) => {
    const y = 600 + i * 48;
    T(ef, 520, y + 9, lab, { size: 25, weight: 600 });
    const b = el('rect', { x: 715, y: y - 16, width: 0, height: 32, fill: col, stroke: C.ink, 'stroke-width': 2 }, ef);
    const vt = txt(ef, 0, y + 9, v + '%', { size: 24, font: F.mono, weight: 700, fill: '#fff', anchor: 'end' });
    const t0 = W('f4', 'weaker') - .5 + i * .2;
    A.add(t => { const w = v * 3.7 * eOut(P(t, t0, .7)); b.setAttribute('width', w.toFixed(1)); vt.setAttribute('x', (710 + w).toFixed(1)); vt.style.opacity = w > 60 ? 1 : 0; });
    sfx(t0, 'tick', .5);
  });
  A.fade(ef, W('f4', 'heart') - .2, .4);
  // plaque
  const pq = G(g);
  T(pq, 520, 792, 'Coronary plaque (median)', { size: 23, font: F.mono, weight: 600 });
  T(pq, 520, 836, 'Non-users', { size: 25, weight: 600 }); T(pq, 520, 876, 'Users', { size: 25, weight: 600, fill: C.red });
  T(pq, 715, 836, '0 ml', { size: 25, font: F.mono, weight: 700, fill: C.green });
  const pb = el('rect', { x: 715, y: 857, width: 0, height: 28, fill: '#F2D27A', stroke: C.ink, 'stroke-width': 2 }, pq);
  const pv = txt(pq, 0, 878, '3 ml', { size: 25, font: F.mono, weight: 700, fill: C.red });
  const tPl = W('f4', 'plaque');
  A.add(t => { const w = 130 * eOut(P(t, tPl - .1, .7)); pb.setAttribute('width', w.toFixed(1)); pv.setAttribute('x', (726 + w).toFixed(1)); });
  A.fade(pq, tPl - .3, .3); sfx(tPl, 'pop', .6);
  A.add(t => plq.setAttribute('rx', (13 + 9 * sstep(P(t, tPl, .6))).toFixed(1)));
  const mag = el('circle', { cx: 266, cy: 722, r: 34, fill: 'none', stroke: C.red, 'stroke-width': 4 }, g);
  A.draw(mag, tPl - .1, .5);
  T(g, 80, 932, '86 long-term users vs. 54 non-users · cross-sectional (a link, not proven cause)', { size: 16, font: F.mono, fill: C.ink2 });
  // camera
  shot(tF3 - .5, 0, 3, 500, 330, 1.15, { d: 1.35, bump: .33 });
  shot(tF4 - .3, 0, 3, 530, 712, 1.2, { d: .9 });
  shot(tPl - .35, 0, 3, 520, 745, 1.24, { d: .7 });
}});

// ---------------- D2: risk cards + outro ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'THE PRICE · MORE RISKS', build(g, A) {
  section(S('g1') - .1, 7, '07 · BOTTOM LINE');
  sfx(S('g2') - .2, 'chime', .7);
  const cards = [
    { x: 70, y: 100, num: 1, title: 'BLOOD', head: 'Hematocrit ↑', s1: 'Blood gets thicker', s2: '→ clot risk', src: 'red cell production ↑ with dose', icon: iconRBC, t: S('f5') + .37 },
    { x: 550, y: 100, num: 2, title: 'LIVER', head: 'Liver damage', s1: 'oral 17α-alkylated AAS', s2: 'cholestasis, tumors', src: 'LiverTox · NIH', icon: iconLiver, t: W('f5', 'liver') + .2 },
    { x: 70, y: 375, num: 3, title: 'WOMEN', head: 'Voice stays deeper', s1: 'facial hair, clitoris ↑', s2: 'partly irreversible', src: 'virilization', icon: iconLarynx, t: W('f5', 'women') - .2 },
    { x: 550, y: 375, num: 4, title: 'MIND', head: '≈ 30% dependent', s1: 'mood swings', s2: 'depression when stopping', src: 'Endocrine Society 2014', icon: iconLoop, t: S('f6') - .05 },
    { x: 70, y: 650, num: 5, title: 'MORTALITY', head: 'Death risk ≈ 3×', s1: 'deaths in 7.4 years', s2: 'HR 3.0 · JAMA 2024: 2.8', src: 'Horwitz 2019 · Danish cohort', icon: null, t: W('f6', 'Danish') - .35 },
    { x: 550, y: 650, num: 6, title: 'IN CONTEXT', head: 'Mostly observational', s1: 'a link ≠ proof,', s2: 'but consistent direction', src: 'For education only', icon: null, t: E('f6') - .2, ncol: C.green },
  ];
  const SC = 1.55;
  const camT = [S('f5') - .28, W('f5', 'liver') - .02, W('f5', 'women') - .4, S('f6') - .25, W('f6', 'Danish') - .5, E('f6') - .4];
  cards.forEach((c, i) => {
    const wrap = G(g), cg = G(wrap);
    const a = camT[i], b = i < 5 ? camT[i + 1] : 1e9, tAll = camT[5];
    A.add(t => { const w = Math.max(sstep(P(t, a - .2, .3)) * (1 - sstep(P(t, b, .35))), sstep(P(t, tAll, .45))); wrap.style.opacity = (.26 + .74 * w).toFixed(3); });
    Card(cg, c.x, c.y, 460, 255, c.title, { num: c.num, ncol: c.ncol || C.red, tsize: 28 });
    T(cg, c.x + 24, c.y + 104, c.head, { size: 36, weight: 700, fill: c.ncol ? C.green : C.red });
    T(cg, c.x + 24, c.y + 150, c.s1, { size: 25, weight: 500 });
    T(cg, c.x + 24, c.y + 186, c.s2, { size: 25, weight: 500 });
    T(cg, c.x + 24, c.y + 234, c.src, { size: 16, font: F.mono, fill: C.ink2 });
    if (c.icon) c.icon(cg, c.x + 385, c.y + 180, .62);
    if (c.num === 5) { // mini bars: deaths 0.4 % vs 1.3 %
      [[0.4, 'Ctrl.', C.ink3, 340], [1.3, 'AAS', C.red, 405]].forEach(([v, lab, col, bx], i) => {
        const bh = v * 70, by = c.y + 214;
        const r = el('rect', { x: c.x + bx, y: by, width: 44, height: 0, fill: col, stroke: C.ink, 'stroke-width': 2 }, cg);
        txt(cg, c.x + bx + 22, by - bh - 8, v.toFixed(1) + '%', { size: 19, font: F.mono, weight: 700, anchor: 'middle', fill: col });
        txt(cg, c.x + bx + 22, by + 22, lab, { size: 15, font: F.mono, anchor: 'middle', fill: C.ink2 });
        A.add(t => { const k = eOut(P(t, c.t + .4 + i * .2, .6)); r.setAttribute('y', (by - bh * k).toFixed(1)); r.setAttribute('height', (bh * k).toFixed(1)); });
      });
    }
    A.pop(cg, c.t, .38, c.x + 230, c.y + 128); sfx(c.t + .03, c.num === 6 ? 'pop' : 'stamp', c.num === 6 ? .5 : .65);
  });
  // camera through the cards
  shot(camT[0], 1, 3, 300, 228, SC, { d: .8, bump: .25 });
  shot(camT[1], 1, 3, 780, 228, SC, { d: .5 });
  shot(camT[2], 1, 3, 300, 503, SC, { d: .5 });
  shot(camT[3], 1, 3, 780, 503, SC, { d: .5 });
  shot(camT[4], 1, 3, 300, 778, SC, { d: .5 });
  shot(camT[5], 1, 3, 540, 500, .92, { d: .8 });
  // outro: whole poster (s = .5 shows the full 2160 x 3840 sheet on screen)
  wshot(S('g1') + .25, WORLD_W / 2, VY / .5, .5, { d: 2.6, drift: 0 });
}});
