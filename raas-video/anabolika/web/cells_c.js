// =============== Row D: the price (after stopping, heart, risk cards) + outro camera ===============

// ---------------- D1: after stopping (Rasmussen) + heart (Baggish) ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'DER PREIS · HORMONACHSE & HERZ', build(g, A) {
  const tF3 = S('f3'), tF4 = S('f4');
  section(S('f1') - .1, 6, '06 · DER PREIS');
  wshot(S('f1') - .12, 560, 1480, .6, { d: 1.0, bump: .2 });
  sfx(S('f1') - .05, 'boom', 1); shake(S('f1') - .02, 12, .5);
  // ---- Rasmussen 2016
  T(g, 80, 132, 'NACH DEM ABSETZEN · Rasmussen et al., PLoS One 2016', { size: 23, font: F.mono, weight: 600, fill: C.rust });
  const big = txt(g, 80, 268, '0 %', { size: 124, weight: 700, fill: C.red });
  counter(A, big, W('f3', 'vierte') - .3, 1.0, 0, 27, v => Math.round(v) + ' %');
  A.fade(big, tF3 - .1, .3);
  const rt = G(g);
  T(rt, 376, 206, 'der Ex-Nutzer: Testosteron', { size: 34, weight: 700 });
  T(rt, 376, 248, 'unter dem Normbereich', { size: 34, weight: 700, fill: C.red });
  T(rt, 376, 286, 'Ø 2,5 Jahre nach dem Absetzen · Kontrollen: 0 %', { size: 23, fill: C.ink2 });
  A.fade(rt, W('f3', 'Absetzen') - .2, .4);
  // persons: one in four
  const per = G(g);
  for (let i = 0; i < 4; i++) {
    const x = 110 + i * 78, y = 372, col = i === 1 ? C.red : C.ink3, pg = G(per);
    el('circle', { cx: x, cy: y - 30, r: 15, fill: col }, pg);
    el('path', { d: `M${x - 24},${y + 30} C${x - 24},${y - 8} ${x + 24},${y - 8} ${x + 24},${y + 30}Z`, fill: col }, pg);
    A.pop(pg, W('f3', 'jeder') + i * .1, .3, x, y); if (i === 1) sfx(W('f3', 'jeder') + .1, 'pop', .6);
  }
  // symptom bars
  const sy = [['Libido ↓', 40], ['Erektionsstörung', 27], ['depressive Symptome', 24]];
  sy.forEach(([lab, v], i) => {
    const y = 336 + i * 34, gg = G(g);
    T(gg, 430, y + 8, lab, { size: 22, font: F.mono, fill: C.ink2 });
    const b = el('rect', { x: 700, y: y - 10, width: 0, height: 20, fill: C.red, opacity: .85 }, gg);
    const vt = txt(gg, 710, y + 8, v + ' %', { size: 22, font: F.mono, weight: 600, fill: C.red });
    const t0 = E('f3') - .6 + i * .15;
    A.add(t => { const w = v * 4.2 * eOut(P(t, t0, .6)); b.setAttribute('width', w.toFixed(1)); vt.setAttribute('x', (708 + w).toFixed(1)); });
    A.fade(gg, t0, .25);
  });
  T(g, 80, 432, '33 Ex-Nutzer vs. 30 Kontrollen · Querschnittstudie', { size: 16, font: F.mono, fill: C.ink2 });
  el('line', { x1: 60, y1: 452, x2: 1020, y2: 452, stroke: C.ink, 'stroke-width': 2.5 }, g);
  // ---- heart
  const hh = T(G(g), 80, 500, 'HERZ · Baggish et al., Circulation 2017', { size: 23, font: F.mono, weight: 600, fill: C.rust });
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
  A.add(t => { if (t < tF4) return; const ph = (t * 1.3) % 1, k = Math.exp(-ph * 9) * (1 - .45 * sstep(P(t, W('f4', 'schwächer'), .5))); hr.setAttribute('transform', `translate(250,750) scale(${(1 + .035 * k).toFixed(4)}) translate(-250,-750)`); });
  // EF bars
  const ef = G(g);
  T(ef, 520, 552, 'Pumpleistung (LVEF)', { size: 23, font: F.mono, weight: 600 });
  const efd = [['Nichtnutzer', 63, C.green], ['Langzeitnutzer', 52, C.orange], ['aktuelle Nutzer', 49, C.red]];
  efd.forEach(([lab, v, col], i) => {
    const y = 600 + i * 48;
    T(ef, 520, y + 9, lab, { size: 25, weight: 600 });
    const b = el('rect', { x: 715, y: y - 16, width: 0, height: 32, fill: col, stroke: C.ink, 'stroke-width': 2 }, ef);
    const vt = txt(ef, 0, y + 9, v + ' %', { size: 24, font: F.mono, weight: 700, fill: '#fff', anchor: 'end' });
    const t0 = W('f4', 'schwächer') - .5 + i * .2;
    A.add(t => { const w = v * 3.7 * eOut(P(t, t0, .7)); b.setAttribute('width', w.toFixed(1)); vt.setAttribute('x', (710 + w).toFixed(1)); vt.style.opacity = w > 60 ? 1 : 0; });
    sfx(t0, 'tick', .5);
  });
  A.fade(ef, W('f4', 'Herzen') - .2, .4);
  // plaque
  const pq = G(g);
  T(pq, 520, 792, 'Koronar-Plaque (Median)', { size: 23, font: F.mono, weight: 600 });
  T(pq, 520, 836, 'Nichtnutzer', { size: 25, weight: 600 }); T(pq, 520, 876, 'Nutzer', { size: 25, weight: 600, fill: C.red });
  T(pq, 715, 836, '0 ml', { size: 25, font: F.mono, weight: 700, fill: C.green });
  const pb = el('rect', { x: 715, y: 857, width: 0, height: 28, fill: '#F2D27A', stroke: C.ink, 'stroke-width': 2 }, pq);
  const pv = txt(pq, 0, 878, '3 ml', { size: 25, font: F.mono, weight: 700, fill: C.red });
  const tPl = W('f4', 'Plaque');
  A.add(t => { const w = 130 * eOut(P(t, tPl - .1, .7)); pb.setAttribute('width', w.toFixed(1)); pv.setAttribute('x', (726 + w).toFixed(1)); });
  A.fade(pq, tPl - .3, .3); sfx(tPl, 'pop', .6);
  A.add(t => plq.setAttribute('rx', (13 + 9 * sstep(P(t, tPl, .6))).toFixed(1)));
  const mag = el('circle', { cx: 266, cy: 722, r: 34, fill: 'none', stroke: C.red, 'stroke-width': 4 }, g);
  A.draw(mag, tPl - .1, .5);
  T(g, 80, 932, '86 Langzeitnutzer vs. 54 Nichtnutzer · Querschnittstudie (Zusammenhang, nicht sicher Ursache)', { size: 16, font: F.mono, fill: C.ink2 });
  // camera
  shot(tF3 - .5, 0, 3, 500, 330, 1.15, { d: 1.35, bump: .33 });
  shot(tF4 - .3, 0, 3, 530, 712, 1.2, { d: .9 });
  shot(tPl - .35, 0, 3, 520, 745, 1.24, { d: .7 });
}});

// ---------------- D2: risk cards + outro ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'DER PREIS · WEITERE RISIKEN', build(g, A) {
  section(S('g1') - .1, 7, '07 · FAZIT');
  sfx(S('g2') - .2, 'chime', .7);
  const cards = [
    { x: 70, y: 100, num: 1, title: 'BLUT', head: 'Hämatokrit ↑', s1: 'Blut wird dicker', s2: '→ Thromboserisiko', src: 'Erythropoese dosisabhängig ↑', icon: iconRBC, t: S('f5') + .37 },
    { x: 550, y: 100, num: 2, title: 'LEBER', head: 'Leberschäden', s1: 'orale 17α-alkylierte AAS', s2: 'Cholestase, Tumoren', src: 'LiverTox · NIH', icon: iconLiver, t: W('f5', 'Leberschäden') + .2 },
    { x: 70, y: 375, num: 3, title: 'FRAUEN', head: 'Stimme dauerhaft tiefer', s1: 'Bartwuchs, Klitoris ↑', s2: 'teils irreversibel', src: 'Virilisierung', icon: iconLarynx, t: W('f5', 'Frauen') - .2 },
    { x: 550, y: 375, num: 4, title: 'PSYCHE', head: '≈ 30 % abhängig', s1: 'Stimmungsschwankungen', s2: 'Depression beim Absetzen', src: 'Endocrine Society 2014', icon: iconLoop, t: S('f6') - .05 },
    { x: 70, y: 650, num: 5, title: 'STERBLICHKEIT', head: 'Sterberisiko ≈ 3×', s1: 'Tote in 7,4 Jahren', s2: 'HR 3,0 · JAMA 2024: 2,8', src: 'Horwitz 2019 · dänische Kohorte', icon: null, t: W('f6', 'dänischen') - .35 },
    { x: 550, y: 650, num: 6, title: 'EINORDNUNG', head: 'Viele Beobachtungsdaten', s1: 'Zusammenhang ≠ Beweis,', s2: 'Richtung aber konsistent', src: 'Nur Aufklärung – keine Anleitung', icon: null, t: E('f6') - .2, ncol: C.green },
  ];
  const SC = 1.55;
  const camT = [S('f5') - .28, W('f5', 'Leberschäden') - .02, W('f5', 'Frauen') - .4, S('f6') - .25, W('f6', 'dänischen') - .5, E('f6') - .4];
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
      [[0.4, 'Kontr.', C.ink3, 340], [1.3, 'AAS', C.red, 405]].forEach(([v, lab, col, bx], i) => {
        const bh = v * 70, by = c.y + 214;
        const r = el('rect', { x: c.x + bx, y: by, width: 44, height: 0, fill: col, stroke: C.ink, 'stroke-width': 2 }, cg);
        txt(cg, c.x + bx + 22, by - bh - 8, fmtDE(v, 1) + ' %', { size: 19, font: F.mono, weight: 700, anchor: 'middle', fill: col });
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
