// =============== Row A: studies (hook) · Row B left: hormone axis ===============
window.CELLS = window.CELLS || [];

// ---------------- A1: Bhasin 1996 (hook + study revisit) ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'STUDIE I · TRAINING × TESTOSTERON', build(g, A) {
  section(0, 0, 'STUDIE · NEJM 1996'); section(S('d1') - .4, 4, '04 · STUDIENLAGE');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  // poster title (seen at the very end)
  T(g, 80, 200, 'ANABOLIKA', { size: 118, weight: 700, ls: 4 });
  T(g, 84, 252, 'Wie Androgene Muskeln aufbauen – und was es kostet', { size: 34, font: F.serif, italic: true, fill: C.ink2 });
  T(g, 1000, 120, 'DATENBLATT 02', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  T(g, 1000, 150, 'AAS-PH-002 · Rev. A · 12/2026', { size: 18, font: F.mono, anchor: 'end', fill: C.ink3 });
  el('line', { x1: 80, y1: 276, x2: 1000, y2: 276, stroke: C.ink, 'stroke-width': 3 }, g);
  // chart header
  T(g, 80, 322, 'STUDIE I · Bhasin et al., NEJM 1996', { size: 26, font: F.mono, weight: 600, fill: C.rust });
  T(g, 80, 364, 'Δ Muskelquerschnitt Oberschenkel nach 10 Wochen', { size: 36, weight: 600 });
  const Y0 = 760, K = .306, X0 = 150;
  const yv = v => Y0 - v * K;
  // axes
  const ax = G(g);
  el('line', { x1: X0, y1: 400, x2: X0, y2: 812, stroke: C.ink, 'stroke-width': 3 }, ax);
  el('line', { x1: X0, y1: Y0, x2: 960, y2: Y0, stroke: C.ink, 'stroke-width': 3 }, ax);
  [0, 500, 1000].forEach(v => { el('line', { x1: X0 - 10, y1: yv(v), x2: X0, y2: yv(v), stroke: C.ink, 'stroke-width': 2 }, ax); txt(ax, X0 - 16, yv(v) + 8, String(v), { size: 22, font: F.mono, anchor: 'end', fill: C.ink2 }); if (v) el('line', { x1: X0, y1: yv(v), x2: 960, y2: yv(v), stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '4 6' }, ax); });
  txt(ax, X0 - 16, 412, 'mm²', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 });
  const bars = [
    { x: 250, v: -131, fill: C.ink4, lab: 'Placebo\nohne Training', col: C.ink2 },
    { x: 450, v: 362, fill: '#9C9388', lab: 'Placebo\n+ Training', col: C.ink2 },
    { x: 650, v: 607, fill: C.orange, lab: 'Testosteron\nohne Training', col: C.rust },
    { x: 850, v: 1174, fill: C.rust, lab: 'Testosteron\n+ Training', col: C.rust },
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
  grow(bars[0], W('d1', 'Placebo') - .1, .9); grow(bars[3], W('d1', 'Training') - .2, 1.2);
  A.fade(bars[0].ghost, -1, .01, W('d1', 'Placebo') - .15, .2);
  A.fade(bars[3].ghost, -1, .01, W('d1', 'Training') - .25, .2);
  sfx(W('d1', 'Training') - .2, 'rise', .9);
  // comparison marker between bar 2 and bar 3
  const cmp = G(g);
  el('line', { x1: 450 + BW / 2, y1: yv(362), x2: 650 + BW / 2, y2: yv(362), stroke: C.red, 'stroke-width': 3, 'stroke-dasharray': '8 6' }, cmp);
  const brk = Arrow(cmp, `M${650 + BW / 2 + 22},${yv(362) - 4} L${650 + BW / 2 + 22},${yv(607) + 4}`, { color: C.red, sw: 4, both: true, len: 14, w: 7 });
  const cmpT = T(cmp, 650 + BW / 2 + 34, (yv(362) + yv(607)) / 2 + 10, 'mehr', { size: 28, weight: 700, fill: C.red });
  A.fade(cmp, W('h1', 'Oberschenkel') - .1, .35, tD1 - .2, .3);
  sfx(W('h1', 'Oberschenkel'), 'pop', .6);
  // h2: substance tags under the bars
  const tagT = Tag(g, 650, 712, 'TESTOSTERON', { size: 22, fill: C.rust, w: 140 });
  const tagP = Tag(g, 450, 712, 'PLACEBO', { size: 22, fill: C.ink2, w: 120 });
  A.pop(tagP, W('h2', 'Placebo') - .1, .35, 450, 712); A.pop(tagT, W('h2', 'Testosteron') - .1, .35, 650, 712);
  sfx(W('h2', 'Testosteron') - .05, 'pop', .7); sfx(W('h2', 'Placebo') - .05, 'pop', .6);
  // d1: design info box
  const info = G(g);
  el('rect', { x: 172, y: 396, width: 284, height: 132, fill: 'rgba(243,238,227,.95)', stroke: C.ink, 'stroke-width': 2.5 }, info);
  T(info, 190, 436, '!{n = 43} Männer', { size: 32, weight: 600, accent: C.green });
  T(info, 190, 474, '10 Wochen · 4 Gruppen', { size: 26 });
  T(info, 190, 508, 'randomisiert', { size: 24, font: F.mono, fill: C.ink2 });
  A.slide(info, W('d1', 'Männer') - .2, .45, -40, 0); sfx(W('d1', 'Männer') - .2, 'pop', .6);
  // d2: result box for bar 4
  const res = G(g);
  el('rect', { x: 470, y: 396, width: 290, height: 150, fill: 'rgba(243,238,227,.96)', stroke: C.rust, 'stroke-width': 3.5 }, res);
  const resV = txt(res, 484, 450, '+6,1 kg', { size: 50, weight: 700, fill: C.rust });
  T(res, 484, 486, 'fettfreie Masse', { size: 28, weight: 600 });
  T(res, 484, 522, 'Bank +22 kg · Kniebeuge +38 kg', { size: 19, font: F.mono, fill: C.ink2 });
  el('line', { x1: 758, y1: 470, x2: 774, y2: 470, stroke: C.rust, 'stroke-width': 3.5 }, res);
  A.pop(res, W('d2', 'sechs') - .35, .4, 612, 470);
  counter(A, resV, W('d2', 'sechs') - .35, .9, 0, 6.1, v => '+' + v.toFixed(1).replace('.', ',') + ' kg');
  sfx(W('d2', 'sechs') - .3, 'stamp', .7);
  // highlight frame around bar 4 during d2
  const hl = el('rect', { x: 850 - BW / 2 - 12, y: yv(1174) - 60, width: BW + 24, height: 1174 * K + 72, fill: 'none', stroke: C.rust, 'stroke-width': 3, 'stroke-dasharray': '12 8' }, g);
  A.draw(hl, W('d2', 'Training') - .1, .6);
  // source
  T(g, 80, 920, 'Quelle: Bhasin S. et al., N Engl J Med 1996;335:1–7 · Mittelwerte · Testosteron weit über dem natürlichen Spiegel', { size: 17, font: F.mono, fill: C.ink2 });

  // camera: hook
  shot(0, 0, 0, 548, 629, 1.0, { d: .01, drift: 0 });
  shot(.02, 0, 0, 548, 640, 1.035, { d: 4.0, ease: x => x, quiet: true, drift: 0 });
  shot(S('h2') + .2, 0, 0, 540, 590, .97, { d: .8 });
  wshot(W('h3', 'Körper') - .25, 1080, 1180, .52, { d: 1.2, drift: .004 });
  // study revisit
  wshot(tD1 - .45, 540, 700, 1.0, { d: 1.25, bump: .35 });
  shot(tD2 - .1, 0, 0, 700, 640, 1.2, { d: .8 });
}});

// ---------------- A2: Bhasin 2001 dose response ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'STUDIE II · DOSIS-WIRKUNG', build(g, A) {
  T(g, 80, 132, 'STUDIE II · Bhasin et al., 2001', { size: 26, font: F.mono, weight: 600, fill: C.rust });
  T(g, 80, 178, 'Mehr Hormon im Blut → mehr Muskel, weniger HDL', { size: 38, weight: 600 });
  const lx = v => 150 + (Math.log10(v) - Math.log10(200)) * 722.8;
  const Y0 = 560, KY = 34;
  // normal range band (spans both panels)
  const band = G(g);
  el('rect', { x: lx(300), y: 222, width: lx(1000) - lx(300), height: 640, fill: C.greenL, opacity: .55 }, band);
  el('line', { x1: lx(300), y1: 222, x2: lx(300), y2: 862, stroke: C.green, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, band);
  el('line', { x1: lx(1000), y1: 222, x2: lx(1000), y2: 862, stroke: C.green, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, band);
  T(band, (lx(300) + lx(1000)) / 2, 298, 'NORMBEREICH', { size: 24, font: F.mono, weight: 600, fill: C.green, anchor: 'middle', ls: 2 });
  T(band, (lx(300) + lx(1000)) / 2, 326, '300 – 1000 ng/dl', { size: 20, font: F.mono, fill: C.green, anchor: 'middle' });
  // axes
  const ax = G(g);
  el('line', { x1: 150, y1: 230, x2: 150, y2: 880, stroke: C.ink, 'stroke-width': 3 }, ax);
  el('line', { x1: 150, y1: Y0, x2: 1000, y2: Y0, stroke: C.ink, 'stroke-width': 2 }, ax);
  el('line', { x1: 150, y1: 880, x2: 1000, y2: 880, stroke: C.ink, 'stroke-width': 3 }, ax);
  [200, 300, 500, 1000, 2000, 3000].forEach(v => { el('line', { x1: lx(v), y1: 880, x2: lx(v), y2: 892, stroke: C.ink, 'stroke-width': 2 }, ax); });
  [0, 4, 8].forEach(v => { txt(ax, 140, Y0 - v * KY + 8, String(v), { size: 22, font: F.mono, anchor: 'end', fill: C.ink2 }); el('line', { x1: 142, y1: Y0 - v * KY, x2: 150, y2: Y0 - v * KY, stroke: C.ink, 'stroke-width': 2 }, ax); });
  T(ax, 160, 236, 'Δ fettfreie Masse (kg)', { size: 22, font: F.mono, fill: C.ink2 });
  T(ax, 575, 914, 'Testosteron-Talspiegel im Blut · ng/dl · log. Skala →', { size: 21, font: F.mono, fill: C.ink2, anchor: 'middle' });
  // dose groups
  const pts_ = [[253, 0, ''], [306, 0, 'n. s.'], [542, 3.4, '+3,4'], [1345, 5.2, '+5,2'], [2370, 7.9, '+7,9 kg']];
  const tGrow = W('d3', 'Spiegel'), tMus = W('d3', 'Muskel');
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
  T(hdl, 160, 632, 'HDL-Cholesterin (schematisch)', { size: 22, font: F.mono, fill: C.ink2 });
  const hp = el('path', { d: `M${lx(253)},676 C${lx(500)},690 ${lx(1100)},760 ${lx(2370)},836`, fill: 'none', stroke: C.red, 'stroke-width': 6, 'stroke-linecap': 'round' }, hdl);
  const tHDL = W('d3', 'HDL');
  A.draw(hp, tHDL - .5, 1.0);
  const hArrow = arrowHead(hdl, lx(2370) + 6, 840, .5, { color: C.red, len: 22, w: 10 });
  A.fade(hArrow, tHDL + .45, .2);
  const st = Stamp(g, 470, 790, 'HDL ↓', C.red, { w: 210, size: 46, rot: -5 });
  popStamp(A, st, tHDL + .35, 470, 790, .8);
  A.fade(band, tGrow - .6, .4);
  T(g, 80, 942, 'Quelle: Bhasin S. et al., Am J Physiol Endocrinol Metab 2001;281:E1172 · n = 54 · 20 Wochen · Eigenproduktion unterdrückt', { size: 16, font: F.mono, fill: C.ink2 });
  // camera
  shot(S('d3') - .1, 1, 0, 570, 560, .98, { d: 1.0 });
  shot(tHDL - .6, 1, 0, 575, 600, 1.15, { d: .8 });
}});

// ---------------- B1: hormone axis (HPG) ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'HORMONACHSE · HYPOTHALAMUS → HODEN', build(g, A) {
  section(S('a1') - .35, 1, '01 · HORMONACHSE');
  // ---- molecule block (top right)
  T(g, 590, 158, 'TESTOSTERON', { size: 44, weight: 700, fill: C.rust, ls: 2 });
  const mol = Testosterone(g, 690, 336, 46);
  T(g, 590, 440, 'C_{19}H_{28}O_{2} · 288,4 g/mol', { size: 26, font: F.mono });
  T(g, 590, 478, 'Steroidhormon · aus Cholesterin', { size: 29, fill: C.ink2 });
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
  T(br, 352, 428, 'Hypophyse', { size: 30, weight: 700, fill: C.orange, halo: 7 });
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
  T(tl, 500, 716, 'Leydig-Zellen', { size: 31, weight: 700, fill: C.orange, halo: 6 });
  T(tl, 500, 750, '→ Testosteron', { size: 26, fill: C.ink2 });
  T(tl, 500, 812, 'Samenkanälchen', { size: 31, weight: 700, fill: C.rosaD, halo: 6 });
  T(tl, 500, 846, '→ Spermien (FSH)', { size: 26, fill: C.ink2 });
  T(tl, 500, 892, '≈ 5–10 mg Testosteron pro Tag', { size: 22, font: F.mono, fill: C.ink2 });
  const tA3 = S('a3');
  A.fade(tl, tA3 + .2, .4, S('f2') + .15, .35);
  A.draw(tes, tA3 - .4, 1.1);
  A.add(t => { const on = t > W('a3', 'Leydig') - .1; ley.forEach((c, i) => c.setAttribute('fill', on ? (Math.sin(t * 6 + i) > 0 ? '#F0A060' : C.orange) : C.orange)); });
  // testosterone particles leaving the testis towards the molecule
  const parts = G(g);
  const flowP = samplePath('M420,700 C520,640 560,560 620,500');
  const ps = [...Array(7)].map(() => TMol(parts, 0, 0, 15));
  const tFlow = W('a3', 'Testosteron');
  A.add(t => ps.forEach((m, i) => { const u = ((t - tFlow) * .45 + i / 7) % 1; const on = t > tFlow && t < S('b1') + .2; const [x, y] = flowP.at(u); m.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); m.style.opacity = on ? Math.min(1, Math.sin(u * Math.PI) * 1.6) : 0; m.style.display = on ? '' : 'none'; }));
  // ---- feedback brake (left arc)
  const fb = G(g);
  const fbMain = el('path', { d: 'M146,770 C62,730 58,520 112,470', fill: 'none', stroke: C.ink, 'stroke-width': 5, 'stroke-dasharray': '14 9', 'stroke-linecap': 'round' }, fb);
  const fb1 = Inhib(fb, 'M112,470 C150,440 220,428 272,422', { color: C.ink, sw: 5, bar: 20 });
  const fb2 = Inhib(fb, 'M112,470 C110,400 180,350 278,344', { color: C.ink, sw: 5, bar: 20 });
  const brake = Tag(g, 96, 610, 'BREMSE', { size: 28, fill: C.ink, w: 150 });
  const tA4 = S('a4');
  A.draw(fbMain, tA4 + .1, .7, { ease: x => x }); A.draw(fb1, tA4 + .7, .45); A.draw(fb2, tA4 + .75, .45);
  popStamp(A, brake, W('a4', 'Bremse') - .15, 96, 610, .8);
  // ---- shutdown (f2): external testosterone, brake turns red, LH/FSH fade, testis shrinks
  const tF2 = S('f2'), tSh = W('f2', 'Hoden');
  const ext = G(g);
  el('rect', { x: 640, y: 560, width: 380, height: 120, fill: 'rgba(243,238,227,.96)', stroke: C.red, 'stroke-width': 4 }, ext);
  T(ext, 830, 610, 'Testosteron', { size: 36, weight: 700, fill: C.red, anchor: 'middle' });
  T(ext, 830, 652, 'von außen', { size: 32, weight: 600, fill: C.red, anchor: 'middle' });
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
  const atro = Stamp(g, 640, 740, 'HODEN ↓', C.red, { w: 260, size: 42, rot: -6 });
  popStamp(A, atro, tSh + .5, 640, 740, .9);
  const sperm = Tag(g, 500, 852, 'SPERMIENBILDUNG ↓', { size: 26, fill: C.red, w: 310, anchor: 'start' });
  A.pop(sperm, W('f2', 'Spermienbildung') - .1, .35, 655, 852); sfx(W('f2', 'Spermienbildung'), 'pop', .6);
  // camera
  shot(tA1 - .35, 0, 1, 790, 330, 1.45, { d: 1.1, bump: .15 });
  shot(tA2 - .3, 0, 1, 330, 300, 1.32, { d: .8 });
  shot(W('a2', 'Hypophyse') - .3, 0, 1, 320, 440, 1.42, { d: .7 });
  shot(tA3 - .35, 0, 1, 360, 740, 1.3, { d: .8 });
  shot(tFlow - .25, 0, 1, 500, 620, 1.02, { d: .9 });
  shot(tA4 - .1, 0, 1, 470, 560, .9, { d: .9 });
  shot(tF2 - .25, 0, 1, 500, 600, .95, { d: .8 });
  shot(tSh - .3, 0, 1, 470, 760, 1.14, { d: .8 });
}});
