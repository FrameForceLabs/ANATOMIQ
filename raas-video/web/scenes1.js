window.SCENES = [];
const defScene = o => window.SCENES.push(o);

// small gauge icon (manometer); returns group with .needle
function Gauge(p, x, y, r = 24) {
  const g = G(p, { transform: `translate(${x},${y})` });
  el('circle', { r: r + 3, fill: C.paper, stroke: C.ink, 'stroke-width': 2 }, g);
  for (let a = -210; a <= 30; a += 30) { const q0 = pol(0, 0, a, r - 6), q1 = pol(0, 0, a, r); el('line', { x1: q0[0], y1: q0[1], x2: q1[0], y2: q1[1], stroke: C.ink, 'stroke-width': 1.4 }, g); }
  const a0 = pol(0, 0, -210, r - 2), a1 = pol(0, 0, -150, r - 2);
  el('path', { d: `M${a0[0]},${a0[1]} A ${r - 2} ${r - 2} 0 0 1 ${a1[0]},${a1[1]}`, fill: 'none', stroke: C.red, 'stroke-width': 4 }, g);
  const nd = G(g); el('line', { x1: 0, y1: 0, x2: r - 7, y2: 0, stroke: C.rust, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, nd); el('circle', { r: 3.5, fill: C.ink }, g);
  g.needle = nd; return g;
}
function Hex(p, x, y, r, fill = C.orange) {
  const q = []; for (let i = 0; i < 6; i++) q.push(pol(x, y, i * 60 + 30, r));
  return el('polygon', { points: pts(q), fill, stroke: C.ink, 'stroke-width': 1 }, p);
}
// label with leader for margin placement; side: 'L' (text right-aligned at x) or 'R'
function MLabel(p, ax, ay, x, y, str, o = {}) {
  const g = G(p);
  const side = o.side || (x < ax ? 'L' : 'R');
  const fs = o.size || 22;
  const nl = String(str).split('\n').length;
  const yMid = y + (nl - 1) * fs * 1.15 / 2 - fs * .32;
  const ex = side === 'L' ? x + 8 : x - 8;
  el('polyline', { points: pts([[ax, ay], [ex + (side === 'L' ? 16 : -16), yMid], [ex, yMid]]), fill: 'none', stroke: o.color || C.ink, 'stroke-width': 1.3 }, g);
  el('circle', { cx: ax, cy: ay, r: 3.6, fill: o.color || C.ink, stroke: C.paper, 'stroke-width': 1.2 }, g);
  T(g, x, y, str, { size: fs, weight: o.weight || 500, anchor: side === 'L' ? 'end' : 'start', fill: o.fill || C.ink, halo: o.halo || 5, lh: fs * 1.15 });
  return g;
}

// ======================= TAFEL 01: TITLE =======================
defScene({
  segs: ['a1', 'a2'], title: 'DAS RAAS IM ÜBERBLICK', sub: 'Renin-Angiotensin-Aldosteron-System',
  build(g, A) {
    const tg = G(g);
    const letters = [['R', 'Renin', 'Enzym'], ['A', 'Angiotensin', 'Peptidhormon'], ['A', 'Aldosteron', 'Steroidhormon'], ['S', 'System', 'Regelkreis']];
    const lx0 = 64, lw = 152;
    const r0 = W('a1', 'Renin');
    const cues = [r0, r0 + .45, r0 + .9, r0 + 1.35];
    letters.forEach(([L, word, sub], i) => {
      const x = lx0 + i * lw;
      const lg = G(tg);
      el('rect', { x, y: 284, width: lw - 16, height: 166, fill: i === 0 ? C.rust : (i === 3 ? C.ink : 'none'), stroke: C.ink, 'stroke-width': 2.4 }, lg);
      if (i === 1 || i === 2) el('rect', { x, y: 284, width: lw - 16, height: 166, fill: 'url(#hRust)', opacity: .35 }, lg);
      T(lg, x + (lw - 16) / 2, 418, L, { size: 150, weight: 600, anchor: 'middle', fill: i === 0 || i === 3 ? C.paper : C.ink });
      T(lg, x + 2, 484, word, { size: 27, weight: 600, fill: i === 3 ? C.ink : C.rust });
      T(lg, x + 2, 512, sub, { size: 17, font: F.mono, fill: C.ink2 });
      A.slide(lg, cues[i], .6, 0, 24);
    });
    const fb = G(g);
    Box(fb, 690, 284, 326, 236, { title: 'FUNKTION', th: 36, tsize: 19 });
    T(fb, 706, 356, 'Hält Blutdruck und\nExtrazellulärvolumen\nkonstant – vor allem bei\nVolumenmangel und\nBlutdruckabfall.', { size: 24, lh: 30 });
    A.fade(fb, W('a1', 'steuert'), .6);
    // kidney hero
    const KX = 136, KY = 640, KS = 1.08;
    const kid = Kidney(g, { x: KX, y: KY, s: KS, ureterEnd: 520 });
    A.draw(kid, .6, 2.6, { fillAt: .3 });
    const kx = x => KX + x * KS, ky = y => KY + y * KS;
    const callouts = [
      [kx(190), ky(8), 640, 590, 'Glandula suprarenalis', 'Nebenniere → Aldosteron'],
      [kx(238), ky(74), 640, 676, 'Cortex renalis', 'Nierenrinde'],
      [kx(222), ky(118), 640, 762, 'Pyramis renalis', 'Nierenmark'],
      [kx(366), ky(216), 640, 896, 'A. renalis', 'Nierenarterie'],
      [kx(268), ky(282), 640, 990, 'Pelvis renalis', 'Nierenbecken'],
      [kx(297), ky(470), 640, 1120, 'Ureter', 'Harnleiter'],
    ];
    callouts.forEach(([ax, ay, lx, ly, lat, de], i) => {
      const c = G(g);
      el('polyline', { points: pts([[ax, ay], [lx - 30, ly - 9], [lx - 6, ly - 9]]), fill: 'none', stroke: C.ink, 'stroke-width': 1.3 }, c);
      el('circle', { cx: ax, cy: ay, r: 4, fill: C.ink, stroke: C.paper, 'stroke-width': 1.2 }, c);
      T(c, lx, ly, lat, { size: 26, font: F.serif, italic: true, weight: 500 });
      T(c, lx, ly + 27, de, { size: 20, font: F.mono, fill: C.ink2 });
      A.fade(c, 2.4 + i * .35, .5);
    });
    const dm = Dim(g, 96, ky(15), 96, ky(492), 'L ≈ 11 cm', { off: 14, size: 19 });
    A.fade(dm, 3.6, .6);
    // drug classes stamp (a2)
    const st = G(g);
    Box(st, 64, 1220, 952, 168, { stroke: C.blue, sw: 2.4, fill: 'rgba(221,231,238,.95)', title: 'ANGRIFFSPUNKTE IM RAAS · PHARMAKA', tfill: C.blue, th: 38, tsize: 20 });
    const drugs = ['ACE-Hemmer', 'Sartane', 'Aliskiren', 'MRA', 'Diuretika', 'Betablocker'];
    drugs.forEach((d, i) => {
      const x = 80 + (i % 3) * 312, y = 1296 + Math.floor(i / 3) * 52;
      const dg = G(st);
      el('rect', { x, y: y - 30, width: 296, height: 42, fill: C.paper, stroke: C.blue, 'stroke-width': 1.6 }, dg);
      el('rect', { x, y: y - 30, width: 10, height: 42, fill: C.blue }, dg);
      T(dg, x + 24, y + 0, d, { size: 27, weight: 600, fill: C.blue });
      T(dg, x + 284, y + 0, '⊣', { size: 26, anchor: 'end', fill: C.blue, font: F.mono });
      A.fade(dg, S('a2') + .3 + i * .16, .35);
    });
    A.fade(st, S('a2'), .5);
  }
});

// ======================= TAFEL 02: TRIGGERS / JGA =======================
defScene({
  segs: ['b1', 'b2', 'b3', 'b4'], title: 'AUSLÖSER DER RENIN-FREISETZUNG', sub: 'Juxtaglomerulärer Apparat · Detail A',
  build(g, A) {
    const t0 = S('b1');
    const KX = 70, KY = 300, KS = .56;
    const kid = Kidney(g, { x: KX, y: KY, s: KS });
    A.draw(kid, t0 - .2, 1.6, { fillAt: .3 });
    const kl = T(g, 70, 640, 'Ren, Frontalschnitt', { size: 22, font: F.serif, italic: true, fill: C.ink2 });
    A.fade(kl, t0, .5);
    // detail
    const CX = 560, CY = 985, CR = 352;
    const D = Detail(g, KX + 46 * KS, KY + 330 * KS, 12, CX, CY, CR, 'DETAIL A', { labAng: -1.22 });
    A.fade(D, t0 + .7, .7);
    const GS = .82, GX = 560, GY = 1005;
    const gl = Glomerulus(D.inner, { x: GX, y: GY, s: GS });
    const H = gl.H; const gx = x => GX + x * GS, gy = y => GY + y * GS;
    A.fade(gl, t0 + 1.0, .8);
    // margin labels
    const labs = [
      MLabel(g, gx(-300), gy(-226), 196, 770, 'Vas\nafferens'),
      MLabel(g, gx(300), gy(-215), 924, 780, 'Vas\nefferens'),
      MLabel(g, gx(-60), gy(100), 196, 1070, 'Glomerulus-\nkapillaren'),
      MLabel(g, gx(176), gy(160), 924, 1128, 'Bowman-\nKapsel'),
      MLabel(g, gx(-200), gy(352), 196, 1258, 'prox.\nTubulus'),
      MLabel(g, gx(58), gy(-298), 924, 668, 'dist.\nTubulus'),
    ];
    labs.forEach((c, i) => A.fade(c, t0 + 1.6 + i * .18, .5));
    const dmg = Dim(g, 690, 1372, 868, 1372, 'Ø Glomerulus ≈ 0,2 mm', { off: -10, size: 17 });
    A.fade(dmg, t0 + 1.6, .5);
    // trigger panel
    const pnl = G(g);
    Box(pnl, 320, 280, 696, 320, { title: 'AUSLÖSER', th: 38, tsize: 20 });
    A.fade(pnl, S('b2'), .5);
    const rows = [
      ['Druck', 'Perfusionsdruck ↓', 'Barorezeptor im Vas afferens'],
      ['Kochsalz', 'NaCl an der Macula densa ↓', 'Sensor im distalen Tubulus'],
      ['Sympathikus', 'Sympathikus-Aktivität ↑', 'β₁-Rezeptoren der JG-Zellen'],
    ];
    rows.forEach(([w, a, b], i) => {
      const y = 354 + i * 68; const rg = G(pnl);
      Badge(rg, 356, y, i + 1, { r: 20, fill: C.rust });
      T(rg, 390, y - 2, a, { size: 29, weight: 600 });
      T(rg, 390, y + 25, b, { size: 20, font: F.mono, fill: C.ink2 });
      A.slide(rg, W('b3', w), .5, 30, 0);
    });
    const gauge = Gauge(pnl, 966, 354, 24); A.fade(gauge, W('b3', 'Druck'), .4);
    A.add(t => { const p = eIO(P(t, W('b3', 'Druck') + .2, 1.4)); gauge.needle.setAttribute('transform', `rotate(${lerp(-45, -192, p)})`); });
    // result strip
    const res = G(pnl);
    el('rect', { x: 336, y: 548, width: 664, height: 40, fill: C.orange, stroke: C.ink, 'stroke-width': 1.5 }, res);
    T(res, 352, 576, '⇒  RENIN-SEKRETION ↑', { size: 24, weight: 700, fill: C.paper, ls: 1.5 });
    T(res, 988, 576, 'Aspartylprotease → Blut', { size: 19, font: F.mono, fill: C.paper, anchor: 'end' });
    A.slide(res, W('b4', 'Renin'), .5, -30, 0);
    // badges inside detail
    const bpos = [[-262, -300, 'Druck'], [100, -330, 'Kochsalz'], [-330, -110, 'Sympathikus']];
    bpos.forEach(([x, y, w], i) => { const b = Badge(D.inner, gx(x), gy(y), i + 1, { r: 21, fill: C.rust }); A.pop(b, W('b3', w), .45, gx(x), gy(y)); });
    // top labels: macula densa
    const mdl = MLabel(D.inner, gx(0), gy(-163), 760, 940, 'Macula\ndensa', { side: 'R', fill: C.rust, color: C.rust, weight: 600, size: 23 });
    A.fade(mdl, W('b3', 'Macula'), .5);
    A.add(t => { H.mdArc.style.opacity = P(t, W('b3', 'Kochsalz'), .5); });
    // NaCl ions in DT lumen
    const dtc = H.dtc;
    const ionPos = [[-12, -10, 'na'], [12, 8, 'cl'], [8, -16, 'na'], [-14, 12, 'cl'], [0, 0, 'na'], [16, -2, 'cl']];
    const ions = ionPos.map(([x, y, k]) => Ion(gl, dtc[0] + x, dtc[1] + y, k, { r: 7.5, label: false }));
    A.add(t => {
      const tk = W('b3', 'Kochsalz');
      ions.forEach((ig, i) => { const o = i < 2 ? 1 : 1 - sstep(P(t, tk + .3 + i * .2, .4)); ig.style.opacity = o; ig.setAttribute('transform', `translate(${dtc[0] + ionPos[i][0] + Math.sin(t * 3 + i * 2) * 2.5},${dtc[1] + ionPos[i][1] + Math.cos(t * 2.4 + i) * 2.5})`); });
    });
    const nacl = T(gl, 0, -340, 'NaCl ↓', { size: 26, weight: 700, fill: C.rust, anchor: 'middle', halo: 5 });
    A.fade(nacl, W('b3', 'Kochsalz') + .4, .4);
    // nerve impulses
    const ns = samplePath(H.nerveD);
    const pulses = [0, 1, 2].map(() => el('circle', { r: 7, fill: C.orange, stroke: C.ink, 'stroke-width': 1 }, gl));
    A.add(t => { const ts = W('b3', 'Sympathikus'); pulses.forEach((c, i) => { const u = (t - ts) * .55 - i * .33; const uu = ((u % 1) + 1) % 1; const q = ns.at(uu); c.setAttribute('cx', q[0]); c.setAttribute('cy', q[1]); c.style.opacity = t > ts && u > 0 ? Math.sin(uu * Math.PI) : 0; }); });
    const nl = MLabel(g, gx(-340), gy(-44), 196, 960, 'sympath.\nNervenfaser', { size: 21 });
    A.fade(nl, W('b3', 'Sympathikus'), .5);
    const beta = T(gl, -175, -232, 'β₁', { size: 34, weight: 700, fill: C.rust, halo: 6 });
    A.fade(beta, W('b3', 'Beta'), .4);
    // JG cells
    const jgl = MLabel(g, gx(-110), gy(-168), 196, 868, 'JG-Zellen\n(Renin)', { fill: C.orange, color: C.orange, weight: 700, size: 22 });
    A.fade(jgl, W('b4', 'juxtaglomerulären'), .5);
    A.add(t => { const p = P(t, W('b4', 'juxtaglomerulären'), .4); const pulse = .5 + .5 * Math.sin((t - S('b4')) * 6); H.jg.style.filter = p > 0 ? `drop-shadow(0 0 ${(3 + 5 * pulse * p).toFixed(1)}px rgba(210,122,60,.95))` : ''; });
    // renin particles: along afferent towards pole, then out via efferent
    const affS = samplePath(H.affD), effS = samplePath(H.effD);
    const rens = []; for (let i = 0; i < 16; i++) rens.push(Hex(gl, 0, 0, 8));
    A.add(t => {
      const ts = W('b4', 'Renin');
      rens.forEach((h, i) => {
        const u = (t - ts) * .36 - i * .1;
        if (t < ts || u <= 0) { h.style.opacity = 0; return; }
        const uu = u % 1.5; let q;
        if (uu < .5) q = affS.at(.6 + uu / .5 * .4); else q = effS.at(Math.min(1, (uu - .5)));
        const side = ((i % 3) - 1) * 5;
        h.setAttribute('transform', `translate(${q[0]},${q[1] + side})`);
        h.style.opacity = Math.min(1, u * 3) * (uu > 1.35 ? Math.max(0, (1.5 - uu) / .15) : 1);
      });
    });
  }
});
