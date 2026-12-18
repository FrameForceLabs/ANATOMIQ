// ================= additional drawings =================
function Liver(p, o = {}) {
  const g = G(p, { transform: `translate(${o.x || 0},${o.y || 0}) scale(${o.s || 1})` });
  const out = 'M 22 96 C 26 44, 104 10, 196 16 C 262 20, 326 30, 340 62 C 348 82, 322 102, 292 120 C 252 146, 196 172, 146 196 C 112 212, 80 226, 58 212 C 30 194, 18 146, 22 96 Z';
  // gallbladder (behind)
  el('path', { d: 'M 118 176 C 112 200, 116 226, 132 232 C 148 238, 160 222, 158 200 C 156 186, 150 176, 140 170Z', fill: '#9C9A5C', stroke: C.ink, 'stroke-width': 1.6 }, g);
  el('path', { d: out, transform: 'translate(8,7)', fill: '#7E4A37', stroke: C.ink, 'stroke-width': 1.5 }, g);
  el('path', { d: out, fill: '#B5654C', stroke: C.ink, 'stroke-width': 2.2 }, g);
  const cid = 'lv' + Math.random().toString(36).slice(2, 7);
  const cp = el('clipPath', { id: cid }, g); el('path', { d: out }, cp);
  const sh = G(g, { 'clip-path': `url(#${cid})` });
  el('path', { d: 'M 0 150 C 100 120, 220 120, 360 40 L 360 260 L 0 260Z', fill: 'url(#hInk)', opacity: .45 }, sh);
  el('ellipse', { cx: 150, cy: 70, rx: 120, ry: 40, fill: '#fff', opacity: .12 }, sh);
  el('path', { d: out, fill: 'url(#stipL)', opacity: .35 }, g);
  // falciform ligament & ligamentum teres
  el('path', { d: 'M 214 17 C 206 70, 196 120, 178 172', fill: 'none', stroke: C.ink, 'stroke-width': 1.6 }, g);
  el('path', { d: 'M 220 18 C 212 70, 202 120, 184 170', fill: 'none', stroke: C.ink2, 'stroke-width': .8 }, g);
  return g;
}
function Lungs(p, o = {}) {
  const g = G(p, { transform: `translate(${o.x || 0},${o.y || 0}) scale(${o.s || 1})` });
  const R = RNG(17);
  const rl = 'M 128 62 C 98 62, 58 112, 44 172 C 30 232, 34 268, 60 280 C 92 292, 126 276, 136 254 C 142 204, 140 122, 128 62 Z';
  const ll = 'M 192 62 C 222 62, 262 112, 276 172 C 290 232, 286 268, 260 280 C 230 290, 202 276, 194 258 C 208 236, 212 214, 198 194 C 190 152, 188 102, 192 62 Z';
  [rl, ll].forEach(d => { el('path', { d, transform: 'translate(6,6)', fill: '#A87466', stroke: C.ink, 'stroke-width': 1.3 }, g); });
  [rl, ll].forEach(d => {
    el('path', { d, fill: '#E7B8AA', stroke: C.ink, 'stroke-width': 2.2 }, g);
    el('path', { d, fill: 'url(#stip)', opacity: .3 }, g);
  });
  const cid = 'lu' + Math.random().toString(36).slice(2, 7);
  const cp = el('clipPath', { id: cid }, g); el('path', { d: rl }, cp); el('path', { d: ll }, cp);
  const sh = G(g, { 'clip-path': `url(#${cid})` });
  el('rect', { x: 0, y: 0, width: 70, height: 300, fill: 'url(#hInk)', opacity: .4 }, sh);
  el('rect', { x: 250, y: 0, width: 70, height: 300, fill: 'url(#hInkR)', opacity: .4 }, sh);
  // bronchial tree
  const br = G(sh);
  const branch = (x, y, ang, len, w, depth) => {
    if (depth === 0 || len < 6) return;
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    el('line', { x1: x, y1: y, x2, y2, stroke: C.rustD, 'stroke-width': w, opacity: .75, 'stroke-linecap': 'round' }, br);
    const sp = .45 + R() * .2;
    branch(x2, y2, ang - sp, len * .72, w * .7, depth - 1); branch(x2, y2, ang + sp, len * .72, w * .7, depth - 1);
  };
  branch(134, 100, Math.PI * .66, 40, 3.2, 5); branch(186, 100, Math.PI * .34, 40, 3.2, 5);
  branch(128, 92, Math.PI * .85, 30, 2.4, 4); branch(192, 92, Math.PI * .15, 30, 2.4, 4);
  // fissures
  el('path', { d: 'M 130 118 C 110 160, 80 210, 52 252', fill: 'none', stroke: C.ink, 'stroke-width': 1.5 }, g);
  el('path', { d: 'M 92 166 C 108 164, 122 164, 136 166', fill: 'none', stroke: C.ink, 'stroke-width': 1.5 }, g);
  el('path', { d: 'M 194 108 C 222 150, 248 200, 266 246', fill: 'none', stroke: C.ink, 'stroke-width': 1.5 }, g);
  // trachea + main bronchi
  const tr = 'M 160 0 L 160 52 M 160 52 C 152 64, 142 80, 132 98 M 160 52 C 168 64, 178 80, 188 98';
  el('path', { d: tr, fill: 'none', stroke: C.ink, 'stroke-width': 17, 'stroke-linecap': 'round' }, g);
  el('path', { d: tr, fill: 'none', stroke: '#EAD9BF', 'stroke-width': 13, 'stroke-linecap': 'round' }, g);
  for (let y = 4; y < 48; y += 7) el('line', { x1: 154, y1: y, x2: 166, y2: y, stroke: C.ink2, 'stroke-width': 1.2 }, g);
  return g;
}
// peptide bead (group at origin)
function Bead(p, letter, fill, r = 21) {
  const g = G(p);
  el('circle', { r, fill, stroke: C.ink, 'stroke-width': 1.5 }, g);
  el('circle', { r, fill: 'url(#gBall)' }, g);
  const c = g.firstChild;
  T(g, 0, r * .36, letter, { size: r * .95, weight: 600, anchor: 'middle', font: F.mono, fill: C.ink });
  g.circ = c;
  return g;
}
// membrane-anchored ACE (two catalytic domains)
function ACEglyph(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('line', { x1: 0, y1: 0, x2: 0, y2: -16, stroke: C.ink, 'stroke-width': 3 }, g);
  el('ellipse', { cx: -13, cy: -32, rx: 15, ry: 19, fill: C.ochreL, stroke: C.ink, 'stroke-width': 1.6 }, g);
  el('ellipse', { cx: 13, cy: -32, rx: 15, ry: 19, fill: '#E3BE76', stroke: C.ink, 'stroke-width': 1.6 }, g);
  el('ellipse', { cx: -13, cy: -32, rx: 15, ry: 19, fill: 'url(#hInkF)', opacity: .25 }, g);
  el('circle', { cx: 13, cy: -40, r: 3.2, fill: C.ink2 }, g);
  return g;
}
// simplified steroid skeleton (aldosterone)
function Steroid(p, x, y, s = 1, o = {}) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const b = 14, h = Math.sqrt(3) / 2 * b;
  const hex = (cx, cy) => { const q = []; for (let k = 0; k < 6; k++) q.push(pol(cx, cy, 90 + k * 60, b)); return q; };
  const A = [0, 0], B = [2 * h, 0], Cc = [3 * h, -1.5 * b];
  const rings = [hex(...A), hex(...B), hex(...Cc)];
  const x0 = Cc[0] + h, y0 = Cc[1];
  const pent = [[x0, y0 - b / 2], [x0 + b * .95, y0 - b * .82], [x0 + b * 1.5, y0], [x0 + b * .95, y0 + b * .82], [x0, y0 + b / 2]];
  const col = o.color || C.ink;
  rings.forEach(q => el('polygon', { points: pts(q), fill: o.fill || 'none', stroke: col, 'stroke-width': 2 }, g));
  el('polygon', { points: pts(pent), fill: o.fill || 'none', stroke: col, 'stroke-width': 2 }, g);
  // C3 =O
  const c3 = rings[0][2]; el('line', { x1: c3[0], y1: c3[1], x2: c3[0] - 12, y2: c3[1] + 6, stroke: col, 'stroke-width': 2 }, g);
  el('line', { x1: c3[0] - 1, y1: c3[1] + 4, x2: c3[0] - 13, y2: c3[1] + 10, stroke: col, 'stroke-width': 2 }, g);
  if (o.labels !== false) {
    T(g, c3[0] - 22, c3[1] + 16, 'O', { size: 13, fill: col, anchor: 'middle', font: F.mono });
    T(g, Cc[0] - 24, Cc[1] - 12, 'HO', { size: 12, fill: col, anchor: 'middle', font: F.mono });
    T(g, x0 + 2, y0 - 22, 'OHC', { size: 12, fill: col, anchor: 'middle', font: F.mono });
    T(g, x0 + 36, y0 - 10, 'COCH₂OH', { size: 12, fill: col, font: F.mono });
  }
  el('line', { x1: pent[2][0], y1: pent[2][1], x2: pent[2][0] + 12, y2: pent[2][1] - 8, stroke: col, 'stroke-width': 2 }, g);
  el('line', { x1: x0, y1: y0 - b / 2, x2: x0, y2: y0 - b / 2 - 12, stroke: col, 'stroke-width': 2 }, g);
  return g;
}
function SteroidIcon(p, s = 1) { // compact molecule token for animation
  const g = G(p);
  el('circle', { r: 20 * s, fill: C.ochreL, stroke: C.ink, 'stroke-width': 1.2 }, g);
  Steroid(g, -15 * s, 6 * s, .48 * s, { labels: false, color: C.rustD });
  return g;
}

// ======================= TAFEL 03: CASCADE =======================
defScene({
  segs: ['c1', 'c2', 'c3', 'c4'], title: 'KASKADE: ANGIOTENSIN I → II', sub: 'Leber · Plasma · Lungenendothel',
  build(g, A, sc) {
    const tIn = E('b4') + .15;
    const liv = Liver(g, { x: 70, y: 292, s: 1 });
    A.draw(liv, tIn + .2, 1.2, { fillAt: .3 });
    const ll = T(g, 70, 548, 'Hepar · Leber', { size: 22, font: F.serif, italic: true, fill: C.ink2 });
    A.fade(ll, tIn + .5, .5);
    // info box
    const ib = G(g);
    Box(ib, 452, 284, 564, 176, { title: 'ANGIOTENSINOGEN', th: 36, tsize: 19 });
    T(ib, 470, 350, 'α_{2}-Globulin aus Hepatozyten', { size: 25, weight: 500 });
    T(ib, 470, 384, '452 Aminosäuren · konstitutiv sezerniert', { size: 21, font: F.mono, fill: C.ink2 });
    T(ib, 470, 418, 'Renin spaltet das N-terminale Dekapeptid ab', { size: 21, font: F.mono, fill: C.ink2 });
    T(ib, 470, 448, '→ geschwindigkeitsbestimmender Schritt', { size: 21, font: F.mono, fill: C.rust });
    A.fade(ib, WX('c1', 'Angiotensinogen'), .5);
    // arrow liver -> chain
    const la = Arrow(g, 'M 230 520 C 236 560, 200 580, 120 604', { sw: 1.6, len: 12 });
    A.draw(la, tIn + .9, .6);
    // peptide chain
    const seq = 'DRVYIHPFHLVIHN'.split('');
    const names = { D: 'Asp', R: 'Arg', V: 'Val', Y: 'Tyr', I: 'Ile', H: 'His', P: 'Pro', F: 'Phe', L: 'Leu', N: 'Asn' };
    const chainG = G(g);
    const bonds = G(chainG);
    const beads = seq.map(c => Bead(chainG, c, C.beige, 21));
    const dots = T(chainG, 952, 650, '…', { size: 40, weight: 700 });
    const nterm = T(g, 70, 646, 'N', { size: 22, font: F.mono, weight: 600 });
    A.fade(nterm, tIn + .9, .4, WX('c1', 'zehn') - .3, .3);
    const r1 = i => [96 + i * 61, 640];
    const r2 = i => [430 + i * 58, 884];
    const tR = WX('c1', 'Renin'), tZu = WX('c1', 'zu'), tA1 = WX('c1', 'Angiotensin'), tZehn = WX('c1', 'zehn');
    const tTr = WX('c3', 'trennt'), tA2 = WX('c3', 'Angiotensin');
    const bondLines = seq.map(() => el('line', { stroke: C.ink, 'stroke-width': 3 }, bonds));
    A.add(t => {
      const appear = tIn + .9;
      const pDown = eIO(P(t, tZehn - .3, 1.1));
      const pCut2 = eIO(P(t, tTr + .35, 1.0));
      const pos = [];
      beads.forEach((b, i) => {
        let [x, y] = r1(i);
        if (i < 10) { const [x2, y2] = r2(i); x = lerp(x, x2, pDown); y = lerp(y, y2, pDown); }
        else { const pr = eIO(P(t, tZu, 1.0)), fo = eIO(P(t, tZu + .8, 1.5)); x += 50 * pr + 40 * fo; b.style.opacity = (1 - .6 * pr) * (1 - fo) * sstep(P(t, appear + i * .05, .3)); }
        if (i >= 8 && i < 10) { x += 30 * pCut2; y += 52 * pCut2; }
        if (i < 10) {
          let op = sstep(P(t, appear + i * .05, .3));
          if (i >= 8) op *= 1 - .8 * sstep(P(t, tTr + 1.0, .8));
          b.style.opacity = op;
        }
        b.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
        // colour
        let fill = C.beige;
        if (i < 10 && t > tA1) fill = C.orange;
        if (i < 8 && t > tA2) fill = '#C2543A';
        if (i >= 8 && i < 10 && t > tTr + .5) fill = C.ink4;
        b.circ.setAttribute('fill', fill);
        pos.push([x, y]);
      });
      bondLines.forEach((l, i) => {
        if (i >= pos.length - 1) { l.style.display = 'none'; return; }
        const broken = (i === 9 && t > tZu) || (i === 7 && t > tTr + .3);
        l.style.display = broken ? 'none' : '';
        l.setAttribute('x1', pos[i][0]); l.setAttribute('y1', pos[i][1]); l.setAttribute('x2', pos[i + 1][0]); l.setAttribute('y2', pos[i + 1][1]);
        l.style.opacity = beads[i + 1].style.opacity;
      });
      dots.style.opacity = sstep(P(t, appear + .8, .3)) * (1 - .6 * eIO(P(t, tZu, 1))) * (1 - eIO(P(t, tZu + .8, 1.5)));
      dots.setAttribute('transform', `translate(${50 * eIO(P(t, tZu, 1)) + 40 * eIO(P(t, tZu + .8, 1.5))},0)`);
    });
    // residue labels (3-letter) under row 1 (fade out when moving)
    const resL = G(g);
    seq.forEach((c, i) => { const [x, y] = r1(i); T(resL, x, y + 40, names[c] + '^{' + (i + 1) + '}', { size: 15, font: F.mono, anchor: 'middle', fill: C.ink2 }); });
    A.fade(resL, tIn + 1.4, .5, tZehn - .4, .4);
    // renin enzyme
    const ren = G(g);
    el('path', { d: 'M -46 -8 C -50 -40, -10 -58, 18 -50 C 48 -42, 58 -10, 44 10 C 34 24, 14 18, 6 6 C 0 -4, -8 -2, -12 8 C -20 22, -42 18, -46 -8Z', fill: C.orange, stroke: C.ink, 'stroke-width': 2 }, ren);
    el('path', { d: 'M -46 -8 C -50 -40, -10 -58, 18 -50 C 48 -42, 58 -10, 44 10 C 34 24, 14 18, 6 6 C 0 -4, -8 -2, -12 8 C -20 22, -42 18, -46 -8Z', fill: 'url(#hInkF)', opacity: .3 }, ren);
    T(ren, 2, -24, 'Renin', { size: 22, weight: 700, anchor: 'middle', fill: C.paper });
    const cutX = 96 + 9.5 * 61;
    A.add(t => { const p = eOut(P(t, tR, 1.0)); const x = lerp(1060, cutX, p), y = 586; ren.setAttribute('transform', `translate(${x},${y})`); ren.style.opacity = sstep(P(t, tR, .3)) * (1 - sstep(P(t, tZehn + .6, .5))); ren.style.display = t < tR ? 'none' : ''; });
    const rsrc = T(g, 1000, 540, 'aus der Niere →', { size: 20, font: F.mono, anchor: 'end', fill: C.orange });
    A.fade(rsrc, tR + .2, .4, tZehn + .6, .4);
    // cut marker 1
    const cut1 = G(g);
    el('line', { x1: cutX, y1: 604, x2: cutX, y2: 690, stroke: C.rust, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, cut1);
    T(cut1, cutX, 712, 'Leu^{10} | Val^{11}', { size: 19, font: F.mono, anchor: 'middle', fill: C.rust, halo: 4 });
    A.fade(cut1, WX('c1', 'Angiotensinogen'), .3, tZehn - .3, .3);
    // Ang I label + bracket
    const a1l = G(g);
    el('path', { d: 'M 408 846 L 408 834 L 974 834 L 974 846', fill: 'none', stroke: C.ink, 'stroke-width': 1.4 }, a1l);
    const a1t = T(a1l, 420, 824, 'ANGIOTENSIN I · Dekapeptid · 1296 Da', { size: 22, weight: 600, fill: C.orange });
    A.fade(a1l, tZehn + .5, .4, tA2 - .1, .2);
    const kaum = G(g);
    T(kaum, 1000, 746, 'biologisch kaum aktiv', { size: 19, font: F.mono, anchor: 'end', fill: C.ink2 });
    A.fade(kaum, WX('c1', 'kaum'), .4, tA2 - .1, .2);
    // lung
    const lung = Lungs(g, { x: 66, y: 820, s: .98 });
    A.draw(lung, S('c2') - .2, 1.3, { fillAt: .3 });
    const lul = T(g, 70, 1134, 'Pulmo · Lunge', { size: 22, font: F.serif, italic: true, fill: C.ink2 });
    A.fade(lul, S('c2'), .5);
    // capillary detail box
    const cb = G(g);
    const BX = 392, BY = 760, BW = 624, BH = 352;
    el('rect', { x: BX, y: BY, width: BW, height: BH, fill: 'rgba(243,238,227,.6)', stroke: C.ink, 'stroke-width': 2 }, cb);
    el('rect', { x: BX, y: BY, width: 296, height: 32, fill: C.ink }, cb);
    T(cb, BX + 12, BY + 23, 'DETAIL B · LUNGENKAPILLARE', { size: 18, weight: 600, fill: C.paper, ls: 1.2 });
    // plasma tint
    el('rect', { x: BX + 2, y: BY + 34, width: BW - 4, height: 176, fill: '#F0D9CF', opacity: .45 }, cb);
    T(cb, BX + 14, 952, 'Plasma', { size: 18, font: F.mono, fill: C.ink2 });
    // endothelium
    const ey = 968;
    el('rect', { x: BX + 2, y: ey, width: BW - 4, height: 46, fill: '#EFCFC2' }, cb);
    el('line', { x1: BX, y1: ey, x2: BX + BW, y2: ey, stroke: C.ink, 'stroke-width': 2 }, cb);
    for (let x = BX + 70; x < BX + BW; x += 150) { el('line', { x1: x, y1: ey, x2: x + 10, y2: ey + 46, stroke: C.ink, 'stroke-width': 1 }, cb); el('ellipse', { cx: x + 70, cy: ey + 24, rx: 34, ry: 9, fill: C.ink2 }, cb); }
    el('rect', { x: BX + 2, y: ey + 46, width: BW - 4, height: 7, fill: C.beigeD }, cb);
    el('rect', { x: BX + 2, y: ey + 53, width: BW - 4, height: 12, fill: '#EBD7C2', stroke: C.ink, 'stroke-width': .8 }, cb);
    el('rect', { x: BX + 2, y: ey + 65, width: BW - 4, height: BH - (ey + 65 - BY) - 2, fill: '#DDE6EA' }, cb);
    T(cb, BX + 14, ey + 100, 'Alveolarraum (Luft)', { size: 18, font: F.mono, fill: C.ink2 });
    T(cb, BX + 14, ey + 30, 'Endothel', { size: 18, font: F.mono, fill: C.ink, halo: 4 });
    T(cb, BX + BW - 12, ey + 100, 'Basalmembran · Pneumozyt I', { size: 15, font: F.mono, anchor: 'end', fill: C.ink2 });
    A.fade(cb, WX('c2', 'Endothel') - .6, .6);
    // dashed link lung -> box
    const lk = el('path', { d: `M 280 960 L ${BX} ${BY + 40} M 280 990 L ${BX} ${BY + BH - 10}`, stroke: C.ink2, 'stroke-width': 1.1, 'stroke-dasharray': '6 5', fill: 'none' }, g);
    const lsrc = el('circle', { cx: 268, cy: 975, r: 16, fill: 'none', stroke: C.ink, 'stroke-width': 2 }, g);
    A.fade(lk, WX('c2', 'Endothel') - .3, .5); A.fade(lsrc, WX('c2', 'Endothel') - .3, .5);
    // ACE molecules
    const aces = [520, 700, 430 + 7.5 * 58].map(x => ACEglyph(g, x, ey, 1.1));
    aces.forEach((a, i) => A.pop(a, WX('c2', 'ACE') + i * .15, .45, [520, 700, 430 + 7.5 * 58][i], ey));
    const acel = G(g); T(acel, 1004, 852, 'ACE (Zn^{2+})', { size: 19, font: F.mono, anchor: 'end', fill: C.ink, halo: 4 }); el('polyline', { points: '1000,860 1000,900 900,930', fill: 'none', stroke: C.ink, 'stroke-width': 1.2 }, acel);
    A.fade(acel, WX('c2', 'ACE') + .4, .4);
    // ACE highlight + cut 2
    const hiAce = aces[2];
    A.add(t => { const p = P(t, tTr - .2, .3) * (1 - P(t, tTr + 1.6, .4)); hiAce.style.filter = p > 0 ? `drop-shadow(0 0 ${(6 * p).toFixed(1)}px rgba(210,122,60,1))` : ''; });
    const cut2 = G(g); const cx2 = 430 + 7.5 * 58;
    el('line', { x1: cx2, y1: 856, x2: cx2, y2: 912, stroke: C.rust, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, cut2);
    T(cut2, cx2 + 4, 818, 'Phe^{8} | His^{9}', { size: 19, font: F.mono, anchor: 'middle', fill: C.rust, halo: 4 });
    A.fade(cut2, tTr - .1, .3, tA2 + .6, .4);
    // Ang II label
    const a2l = G(g);
    el('path', { d: 'M 408 846 L 408 834 L 856 834 L 856 846', fill: 'none', stroke: C.rust, 'stroke-width': 1.6 }, a2l);
    T(a2l, 420, 824, 'ANGIOTENSIN II · Oktapeptid · 1046 Da', { size: 22, weight: 700, fill: C.rust });
    A.fade(a2l, tA2, .4);
    const stamp = G(g, {});
    el('rect', { x: 0, y: -24, width: 206, height: 40, fill: 'none', stroke: C.rust, 'stroke-width': 3 }, stamp);
    T(stamp, 103, 6, 'WIRKHORMON', { size: 25, weight: 700, fill: C.rust, anchor: 'middle', ls: 3 });
    stamp.setAttribute('transform', 'translate(800,716) rotate(-4)');
    const stW = G(g); stW.appendChild(stamp);
    A.pop(stW, WX('c3', 'Wirkhormon'), .4, 903, 710);
    g.appendChild(chainG); g.appendChild(cut2); g.appendChild(acel);
    // bradykinin box
    const bk = G(g);
    Box(bk, 64, 1150, 952, 238, { title: 'NEBENREAKTION · ACE = KININASE II', th: 36, tsize: 19 });
    A.fade(bk, S('c4') - .1, .5);
    const bseq = 'RPPGFSPFR'.split('');
    const bbeads = bseq.map(c => Bead(g, c, C.rosa, 19));
    const bbonds = bseq.map(() => el('line', { stroke: C.ink, 'stroke-width': 3 }, g));
    bbonds.forEach(b => g.insertBefore(b, bbeads[0]));
    const bACE = ACEglyph(g, 100 + 6.5 * 50, 1336, 1);
    const bmem = el('line', { x1: 80, y1: 1336, x2: 560, y2: 1336, stroke: C.ink, 'stroke-width': 3 }, g);
    A.fade(bmem, S('c4'), .4); A.pop(bACE, S('c4') + .2, .4, 425, 1336);
    const tBaut = WX('c4', 'baut');
    A.add(t => {
      const pos = [];
      bbeads.forEach((b, i) => {
        let x = 100 + i * 50, y = 1240;
        const pc = eIO(P(t, tBaut + .2, .9));
        if (i >= 7) { x += 30 * pc; y += 60 * pc; }
        b.setAttribute('transform', `translate(${x},${y})`);
        let op = sstep(P(t, S('c4') + i * .06, .3)); if (i >= 7) op *= 1 - .7 * sstep(P(t, tBaut + 1, .5));
        b.style.opacity = op; b.style.display = t < S('c4') ? 'none' : '';
        b.circ.setAttribute('fill', t > tBaut + .9 ? C.ink4 : C.rosa);
        pos.push([x, y]);
      });
      bbonds.forEach((l, i) => { if (i >= 8) { l.style.display = 'none'; return; } l.style.display = (i === 6 && t > tBaut + .15) || t < S('c4') ? 'none' : ''; l.setAttribute('x1', pos[i][0]); l.setAttribute('y1', pos[i][1]); l.setAttribute('x2', pos[i + 1][0]); l.setAttribute('y2', pos[i + 1][1]); l.style.opacity = bbeads[i + 1].style.opacity; });
    });
    const bkt = G(g);
    T(bkt, 600, 1226, 'Bradykinin · Nonapeptid', { size: 25, weight: 600, fill: C.rosaD });
    T(bkt, 600, 1260, 'gefäßerweiternd über B_{2}-Rezeptor', { size: 21, font: F.mono, fill: C.ink2 });
    T(bkt, 600, 1288, '(NO, Prostazyklin)', { size: 21, font: F.mono, fill: C.ink2 });
    T(bkt, 600, 1330, 'ACE spaltet → inaktive Fragmente', { size: 22, weight: 600, fill: C.ink });
    A.fade(bkt, WX('c4', 'gefäßerweiternde'), .5);
  }
});

// ======================= TAFEL 04: ANG II EFFECTS =======================
function Panel(p, x, y, w, h, n, title, o = {}) {
  const g = G(p);
  el('rect', { x, y, width: w, height: h, fill: 'rgba(243,238,227,.7)', stroke: C.ink, 'stroke-width': 1.8 }, g);
  el('rect', { x, y, width: w, height: 42, fill: o.tfill || C.ink }, g);
  if (n != null) Badge(g, x + 24, y + 21, n, { r: 15, fill: o.bfill || C.rust });
  T(g, x + (n != null ? 48 : 14), y + 29, title, { size: 21, weight: 600, fill: C.paper, ls: 1.2 });
  return g;
}
defScene({
  segs: ['d1', 'd2'], title: 'WIRKUNGEN VON ANGIOTENSIN II', sub: 'AT₁-Rezeptor · Zielorgane',
  build(g, A) {
    const tIn = E('c4') + .15;
    // membrane section
    const mem = G(g);
    T(mem, 70, 336, 'EXTRAZELLULÄR', { size: 17, font: F.mono, fill: C.ink2, ls: 2 });
    T(mem, 70, 548, 'INTRAZELLULÄR', { size: 17, font: F.mono, fill: C.ink2, ls: 2 });
    el('rect', { x: 64, y: 448, width: 952, height: 60, fill: 'url(#lipid)' }, mem);
    el('line', { x1: 64, y1: 448, x2: 1016, y2: 448, stroke: C.ink, 'stroke-width': .8 }, mem);
    el('line', { x1: 64, y1: 508, x2: 1016, y2: 508, stroke: C.ink, 'stroke-width': .8 }, mem);
    T(mem, 1010, 440, 'Zellmembran (Lipid-Doppelschicht)', { size: 16, font: F.mono, anchor: 'end', fill: C.ink2 });
    A.fade(mem, tIn + .2, .6);
    // receptor: 7 helices
    const rc = G(g); const RX = 400;
    const hx = k => RX + (k - 3) * 36;
    // loops
    for (let k = 0; k < 6; k++) {
      const top = k % 2 === 1; const x1 = hx(k), x2 = hx(k + 1), y = top ? 422 : 534;
      el('path', { d: `M ${x1} ${y} C ${x1} ${top ? y - 34 : y + 34}, ${x2} ${top ? y - 34 : y + 34}, ${x2} ${y}`, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, rc);
    }
    el('path', { d: `M ${hx(0)} 422 C ${hx(0)} 380, ${hx(0) - 40} 380, ${hx(0) - 60} 350`, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, rc);
    el('path', { d: `M ${hx(6)} 534 C ${hx(6)} 556, ${hx(6) + 16} 570, ${hx(6) + 34} 578`, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, rc);
    T(rc, hx(0) - 64, 342, 'N', { size: 18, font: F.mono, weight: 600 });
    T(rc, hx(6) + 40, 586, 'C', { size: 18, font: F.mono, weight: 600 });
    for (let k = 0; k < 7; k++) {
      el('rect', { x: hx(k) - 15, y: 416, width: 30, height: 124, rx: 13, fill: k % 2 ? '#D9B48A' : '#E6C9A1', stroke: C.ink, 'stroke-width': 1.8 }, rc);
      el('rect', { x: hx(k) - 15, y: 416, width: 30, height: 124, rx: 13, fill: 'url(#gTube)' }, rc);
      for (let y = 428; y < 535; y += 12) el('line', { x1: hx(k) - 13, y1: y, x2: hx(k) + 13, y2: y + 6, stroke: C.ink, 'stroke-width': .7, opacity: .5 }, rc);
      T(rc, hx(k), 532, String(k + 1), { size: 14, font: F.mono, anchor: 'middle', fill: C.ink2 });
    }
    A.fade(rc, tIn + .4, .6);
    const rlab = MLabel(g, hx(0) - 16, 470, 236, 404, 'AT_{1}-Rezeptor', { side: 'L', size: 26, weight: 700 });
    A.fade(rlab, WX('d1', 'AT1-Rezeptor'), .4);
    // Ang II peptide docking
    const pep = G(g); const pb = [];
    for (let i = 0; i < 8; i++) pb.push(Bead(pep, 'DRVYIHPF'[i], '#C2543A', 14));
    const tB = WX('d1', 'bindet');
    A.add(t => {
      const p = eIO(P(t, S('d1') - .2, 1.6));
      pb.forEach((b, i) => {
        const a = Math.PI * (1.05 - i / 7 * 1.1);
        const fx = RX + Math.cos(a) * 54, fy = 400 - Math.sin(a) * 22 + 10;
        const sx = 160 + i * 30, sy = 300;
        b.setAttribute('transform', `translate(${lerp(sx, fx, p)},${lerp(sy, fy, p)})`);
      });
      pep.style.opacity = sstep(P(t, S('d1') - .4, .4));
    });
    const al = T(g, 120, 290, 'Angiotensin II', { size: 22, weight: 700, fill: C.rust });
    A.fade(al, S('d1') - .4, .4);
    // Gq protein
    const gq = G(g);
    el('ellipse', { cx: RX - 30, cy: 600, rx: 46, ry: 28, fill: '#C9D6B6', stroke: C.ink, 'stroke-width': 1.6 }, gq);
    el('ellipse', { cx: RX + 38, cy: 596, rx: 30, ry: 24, fill: '#DCE3C8', stroke: C.ink, 'stroke-width': 1.6 }, gq);
    el('ellipse', { cx: RX + 70, cy: 574, rx: 14, ry: 11, fill: '#E6EAD6', stroke: C.ink, 'stroke-width': 1.4 }, gq);
    T(gq, RX - 30, 608, 'Gα_{q}', { size: 20, anchor: 'middle', weight: 600 });
    T(gq, RX + 38, 603, 'β', { size: 19, anchor: 'middle' }); T(gq, RX + 70, 579, 'γ', { size: 14, anchor: 'middle' });
    A.fade(gq, tB + .3, .5);
    const sig = G(g);
    const sa = Arrow(sig, `M ${RX + 100} 610 L 590 610`, { sw: 2 });
    T(sig, 602, 604, 'PLC → IP_{3} → Ca^{2+} ↑', { size: 23, weight: 600 });
    T(sig, 602, 632, 'Kontraktion · Sekretion · Wachstum', { size: 18, font: F.mono, fill: C.ink2 });
    A.fade(sig, tB + .7, .5);
    // info box right
    const ib = G(g);
    Box(ib, 640, 282, 376, 128, { title: 'AT₁-REZEPTOR', th: 32, tsize: 18 });
    T(ib, 656, 342, 'G-Protein-gekoppelt (G_{q})', { size: 22, weight: 500 });
    T(ib, 656, 372, '7 Transmembran-Helices', { size: 19, font: F.mono, fill: C.ink2 });
    T(ib, 656, 398, 'vermittelt die Hauptwirkungen', { size: 19, font: F.mono, fill: C.ink2 });
    A.fade(ib, WX('d1', 'AT1-Rezeptor') + .2, .5);

    // --- three effect panels ---
    const PY = 668, PH = 718, PW = 306;
    const px = [64, 387, 710];
    // 1: arteriole
    const p1 = Panel(g, px[0], PY, PW, PH, 1, 'ARTERIOLE');
    A.fade(p1, WX('d2', 'Arteriolen') - .3, .5);
    const ac = [px[0] + PW / 2, PY + 210];
    const art = G(p1);
    el('circle', { cx: ac[0], cy: ac[1], r: 118, fill: '#EBDCC0', stroke: C.ink, 'stroke-width': 2 }, art);
    const R2 = RNG(4);
    for (let i = 0; i < 26; i++) { const a = i * 360 / 26; const q0 = pol(ac[0], ac[1], a, 104), q1 = pol(ac[0], ac[1], a + 6, 114); el('path', { d: `M${q0[0]},${q0[1]} Q${pol(ac[0], ac[1], a + 3, 106)} ${q1[0]},${q1[1]}`.replace(/(\d),(\d)/, '$1 $2'), fill: 'none', stroke: C.ochre, 'stroke-width': 1 }, art); }
    const media = el('circle', { cx: ac[0], cy: ac[1], r: 98, fill: '#E9AE9C', stroke: C.ink, 'stroke-width': 1.6 }, art);
    el('circle', { cx: ac[0], cy: ac[1], r: 98, fill: 'url(#hRust)', opacity: .25 }, art);
    const nuc = []; for (let ring = 0; ring < 3; ring++) for (let k = 0; k < 16; k++) { nuc.push([ring, k * 22.5 + ring * 7, el('ellipse', { rx: 7, ry: 2.4, fill: C.rustD, opacity: .8 }, art)]); }
    const endo = el('circle', { cx: ac[0], cy: ac[1], fill: '#F5D9CF', stroke: C.ink, 'stroke-width': 1.2 }, art);
    const lumen = el('circle', { cx: ac[0], cy: ac[1], fill: '#C9705F', stroke: C.ink, 'stroke-width': 1.2 }, art);
    const rbc = []; for (let i = 0; i < 7; i++) rbc.push([R2() * 360, R2() * .7, el('ellipse', { rx: 9, ry: 5.5, fill: '#A84A3B', stroke: C.rustD, 'stroke-width': .6 }, art)]);
    const dimG = G(p1); const dl = el('line', { stroke: C.ink, 'stroke-width': 1.2 }, dimG); const dt = T(dimG, 0, 0, 'r', { size: 22, font: F.mono, weight: 600, anchor: 'middle', halo: 4 });
    const tV = WX('d2', 'verengen');
    A.add(t => {
      const p = eIO(P(t, tV - .1, 1.2));
      const rl = lerp(62, 30, p), re = rl + 7;
      lumen.setAttribute('r', rl); endo.setAttribute('r', re);
      nuc.forEach(([ring, a, e]) => { const f = [.22, .52, .82][ring]; const r = re + f * (98 - re); const q = pol(ac[0], ac[1], a, r); e.setAttribute('cx', q[0]); e.setAttribute('cy', q[1]); e.setAttribute('transform', `rotate(${a + 90} ${q[0]} ${q[1]})`); e.setAttribute('ry', lerp(2.4, 3.6, p)); });
      rbc.forEach(([a, f, e]) => { const q = pol(ac[0], ac[1], a, f * (rl - 8)); e.setAttribute('cx', q[0]); e.setAttribute('cy', q[1]); e.style.opacity = rl > 34 || f < .5 ? 1 : 0; });
      dl.setAttribute('x1', ac[0]); dl.setAttribute('y1', ac[1]); dl.setAttribute('x2', ac[0] + rl); dl.setAttribute('y2', ac[1]);
      dt.setAttribute('transform', `translate(${(ac[0] + rl / 2).toFixed(1)},${(ac[1] - 8).toFixed(1)})`);
    });
    const p1t = G(p1);
    T(p1t, px[0] + 18, PY + 380, 'Vasokonstriktion', { size: 29, weight: 700, fill: C.rust });
    T(p1t, px[0] + 18, PY + 418, 'Lumen ↓ → Widerstand ↑', { size: 23, weight: 500 });
    T(p1t, px[0] + 18, PY + 470, 'R ∝ 1/r^{4}', { size: 30, font: F.mono, weight: 500 });
    T(p1t, px[0] + 18, PY + 500, '(Hagen-Poiseuille)', { size: 17, font: F.mono, fill: C.ink2 });
    T(p1t, px[0] + 18, PY + 556, 'halber Radius ≈', { size: 21, fill: C.ink2 });
    T(p1t, px[0] + 18, PY + 586, '16-facher Widerstand', { size: 23, weight: 600 });
    T(p1t, px[0] + 18, PY + 650, 'Tunica media:', { size: 18, font: F.mono, fill: C.ink2 });
    T(p1t, px[0] + 18, PY + 674, 'glatte Muskelzellen', { size: 18, font: F.mono, fill: C.ink2 });
    A.fade(p1t, tV, .5);
    // 2: adrenal cortex zones
    const p2 = Panel(g, px[1], PY, PW, PH, 2, 'NEBENNIERENRINDE');
    A.fade(p2, WX('d2', 'Nebennierenrinde') - .3, .5);
    const zx = px[1] + 18, zw = 150; let zy = PY + 58;
    const zones = [
      ['Capsula', 16, '#D9CBB4', 'hInk'], ['Zona glomerulosa', 70, '#E7A58F', null], ['Zona fasciculata', 150, '#EED9A8', null], ['Zona reticularis', 60, '#D7A77A', null], ['Medulla', 70, '#C8C9C4', null]];
    const zg = G(p2); const zpos = {};
    zones.forEach(([nm, h, col, hat], i) => {
      el('rect', { x: zx, y: zy, width: zw, height: h, fill: col, stroke: C.ink, 'stroke-width': 1.2 }, zg);
      if (hat) el('rect', { x: zx, y: zy, width: zw, height: h, fill: `url(#${hat})`, opacity: .5 }, zg);
      if (i === 1) { for (let k = 0; k < 5; k++) { const cx = zx + 15 + k * 30; el('path', { d: `M ${cx - 13} ${zy + h - 4} C ${cx - 14} ${zy + 8}, ${cx + 14} ${zy + 8}, ${cx + 13} ${zy + h - 4}`, fill: 'none', stroke: C.rustD, 'stroke-width': 1.3 }, zg); for (let m = 0; m < 3; m++) el('circle', { cx: cx - 6 + m * 6, cy: zy + 30 + (m % 2) * 12, r: 2.4, fill: C.ink2 }, zg); } }
      if (i === 2) { for (let k = 0; k < 6; k++) { const cx = zx + 13 + k * 25; el('line', { x1: cx, y1: zy + 3, x2: cx, y2: zy + h - 3, stroke: C.ochre, 'stroke-width': 1 }, zg); for (let m = 0; m < 7; m++) el('circle', { cx: cx + 6, cy: zy + 12 + m * 20, r: 2.3, fill: C.ink2 }, zg); } }
      if (i === 3) { for (let k = 0; k < 14; k++) el('circle', { cx: zx + 10 + (k % 7) * 22, cy: zy + 16 + Math.floor(k / 7) * 26, r: 7, fill: 'none', stroke: C.rustD, 'stroke-width': 1 }, zg); }
      if (i === 4) { for (let k = 0; k < 12; k++) el('circle', { cx: zx + 12 + (k % 6) * 25, cy: zy + 18 + Math.floor(k / 6) * 30, r: 3, fill: C.ink2 }, zg); }
      zpos[i] = zy + h / 2; zy += h;
    });
    const zlab = G(p2);
    [['Capsula', 0], ['Z. glomerulosa', 1], ['Z. fasciculata', 2], ['Z. reticularis', 3], ['Medulla', 4]].forEach(([nm, i]) => {
      el('line', { x1: zx + zw, y1: zpos[i], x2: zx + zw + 14, y2: zpos[i], stroke: C.ink, 'stroke-width': 1 }, zlab);
      T(zlab, zx + zw + 18, zpos[i] + 6, nm, { size: 17, font: F.serif, italic: true, weight: i === 1 ? 500 : 400, fill: i === 1 ? C.rust : C.ink });
    });
    const zgHi = el('rect', { x: zx - 4, y: PY + 58 + 16 - 2, width: zw + 8, height: 74, fill: 'none', stroke: C.rust, 'stroke-width': 3.5 }, p2);
    const tAl = WX('d2', 'Aldosteron');
    A.fade(zgHi, tAl - .2, .3);
    // aldosterone molecules emitted
    const alds = []; for (let i = 0; i < 4; i++) alds.push(SteroidIcon(p2, .8));
    A.add(t => { alds.forEach((m, i) => { const u = (t - tAl) * .4 - i * .27; if (t < tAl || u < 0) { m.style.opacity = 0; return; } const uu = u % 1.1; const x = zx + 30 + (i % 3) * 45, y = PY + 116 + uu * 250; m.setAttribute('transform', `translate(${x},${y})`); m.style.opacity = Math.min(1, uu * 4) * (uu > .9 ? Math.max(0, (1.1 - uu) * 5) : 1); }); });
    const p2t = G(p2);
    T(p2t, px[1] + 18, PY + 460, 'Aldosteron ↑', { size: 29, weight: 700, fill: C.rust });
    T(p2t, px[1] + 18, PY + 494, 'aus der Zona glomerulosa', { size: 21, weight: 500 });
    Steroid(p2t, px[1] + 62, PY + 600, 1.25);
    T(p2t, px[1] + 18, PY + 680, 'C_{21}H_{28}O_{5} · 360,4 g/mol', { size: 17, font: F.mono, fill: C.ink2 });
    A.fade(p2t, tAl, .5);
    // 3: hypothalamus / pituitary
    const p3 = Panel(g, px[2], PY, PW, PH, 3, 'HYPOTHALAMUS');
    A.fade(p3, WX('d2', 'Durst') - .4, .5);
    const hx0 = px[2] + PW / 2, hy0 = PY + 70;
    const hyp = G(p3);
    el('path', { d: `M ${hx0 - 130} ${hy0 + 10} C ${hx0 - 80} ${hy0 + 60}, ${hx0 + 80} ${hy0 + 60}, ${hx0 + 130} ${hy0 + 10} L ${hx0 + 130} ${hy0 - 10} L ${hx0 - 130} ${hy0 - 10}Z`, fill: '#E9CDBF', stroke: C.ink, 'stroke-width': 1.8 }, hyp);
    el('path', { d: `M ${hx0 - 130} ${hy0 + 10} C ${hx0 - 80} ${hy0 + 60}, ${hx0 + 80} ${hy0 + 60}, ${hx0 + 130} ${hy0 + 10} L ${hx0 + 130} ${hy0 - 10} L ${hx0 - 130} ${hy0 - 10}Z`, fill: 'url(#stipL)', opacity: .4 }, hyp);
    // nuclei
    el('ellipse', { cx: hx0 - 40, cy: hy0 + 22, rx: 22, ry: 12, fill: '#D49A86', stroke: C.ink, 'stroke-width': 1.2 }, hyp);
    el('ellipse', { cx: hx0 + 30, cy: hy0 + 14, rx: 20, ry: 11, fill: '#D49A86', stroke: C.ink, 'stroke-width': 1.2 }, hyp);
    // stalk + pituitary
    el('path', { d: `M ${hx0 - 14} ${hy0 + 50} C ${hx0 - 10} ${hy0 + 90}, ${hx0 - 4} ${hy0 + 120}, ${hx0} ${hy0 + 150} L ${hx0 + 20} ${hy0 + 150} C ${hx0 + 16} ${hy0 + 120}, ${hx0 + 12} ${hy0 + 90}, ${hx0 + 14} ${hy0 + 50}Z`, fill: '#EBD7C2', stroke: C.ink, 'stroke-width': 1.6 }, hyp);
    el('path', { d: `M ${hx0 - 95} ${hy0 + 210} C ${hx0 - 100} ${hy0 + 160}, ${hx0 - 40} ${hy0 + 140}, ${hx0 + 2} ${hy0 + 148} C ${hx0 + 6} ${hy0 + 190}, ${hx0} ${hy0 + 230}, ${hx0 - 20} ${hy0 + 244} C ${hx0 - 50} ${hy0 + 256}, ${hx0 - 90} ${hy0 + 240}, ${hx0 - 95} ${hy0 + 210}Z`, fill: '#E3A99A', stroke: C.ink, 'stroke-width': 1.8 }, hyp);
    el('path', { d: `M ${hx0 + 2} ${hy0 + 148} C ${hx0 + 50} ${hy0 + 140}, ${hx0 + 92} ${hy0 + 170}, ${hx0 + 88} ${hy0 + 210} C ${hx0 + 84} ${hy0 + 244}, ${hx0 + 30} ${hy0 + 254}, ${hx0 - 20} ${hy0 + 244} C ${hx0} ${hy0 + 230}, ${hx0 + 6} ${hy0 + 190}, ${hx0 + 2} ${hy0 + 148}Z`, fill: '#EEDDB8', stroke: C.ink, 'stroke-width': 1.8 }, hyp);
    // sella turcica bone
    el('path', { d: `M ${hx0 - 130} ${hy0 + 200} C ${hx0 - 120} ${hy0 + 290}, ${hx0 + 120} ${hy0 + 290}, ${hx0 + 130} ${hy0 + 200} L ${hx0 + 130} ${hy0 + 236} C ${hx0 + 110} ${hy0 + 320}, ${hx0 - 110} ${hy0 + 320}, ${hx0 - 130} ${hy0 + 236}Z`, fill: '#E8E1D3', stroke: C.ink, 'stroke-width': 1.6 }, hyp);
    el('path', { d: `M ${hx0 - 130} ${hy0 + 200} C ${hx0 - 120} ${hy0 + 290}, ${hx0 + 120} ${hy0 + 290}, ${hx0 + 130} ${hy0 + 200} L ${hx0 + 130} ${hy0 + 236} C ${hx0 + 110} ${hy0 + 320}, ${hx0 - 110} ${hy0 + 320}, ${hx0 - 130} ${hy0 + 236}Z`, fill: 'url(#xInk)', opacity: .35 }, hyp);
    // axons
    const ax1 = `M ${hx0 - 40} ${hy0 + 30} C ${hx0 - 10} ${hy0 + 80}, ${hx0 + 8} ${hy0 + 120}, ${hx0 + 30} ${hy0 + 190}`;
    const ax2 = `M ${hx0 + 30} ${hy0 + 22} C ${hx0 + 14} ${hy0 + 80}, ${hx0 + 12} ${hy0 + 130}, ${hx0 + 50} ${hy0 + 200}`;
    [ax1, ax2].forEach(d => el('path', { d, fill: 'none', stroke: C.ink2, 'stroke-width': 1.4, 'stroke-dasharray': '1 0' }, hyp));
    const adhS = [samplePath(ax1), samplePath(ax2)];
    const adh = []; for (let i = 0; i < 10; i++) adh.push(el('circle', { r: 3.6, fill: C.blue, stroke: C.ink, 'stroke-width': .6 }, hyp));
    const tAdh = WX('d2', 'ADH-Ausschüttung');
    A.add(t => { adh.forEach((c, i) => { const u = ((t - tAdh) * .5 + i * .1) % 1; const q = adhS[i % 2].at(u); c.setAttribute('cx', q[0]); c.setAttribute('cy', q[1]); c.style.opacity = t > tAdh ? 1 : 0; }); });
    const hl = G(p3);
    T(hl, hx0 + 62, hy0 + 64, 'Hypothalamus', { size: 17, font: F.serif, italic: true });
    T(hl, hx0 - 70, hy0 + 296 + 40, 'HVL', { size: 17, font: F.mono, anchor: 'middle', fill: C.ink2 });
    T(hl, hx0 + 60, hy0 + 296 + 40, 'HHL', { size: 17, font: F.mono, anchor: 'middle', fill: C.ink2 });
    const p3t = G(p3);
    T(p3t, px[2] + 18, PY + 460, 'Durst ↑', { size: 29, weight: 700, fill: C.rust });
    T(p3t, px[2] + 18, PY + 504, 'ADH (Vasopressin) ↑', { size: 25, weight: 700, fill: C.blue });
    T(p3t, px[2] + 18, PY + 538, 'aus dem Hypophysen-', { size: 21 });
    T(p3t, px[2] + 18, PY + 564, 'hinterlappen (HHL)', { size: 21 });
    T(p3t, px[2] + 18, PY + 616, '→ Wasserrückresorption', { size: 21, weight: 600 });
    T(p3t, px[2] + 18, PY + 642, '   (V_{2}-Rezeptor, AQP2)', { size: 19, font: F.mono, fill: C.ink2 });
    A.fade(p3t, WX('d2', 'Durst'), .5);
  }
});

// ======================= TAFEL 05: ALDOSTERONE IN COLLECTING DUCT =======================
defScene({
  segs: ['d3', 'd4', 'd5', 'd6'], title: 'ALDOSTERON IM SAMMELROHR', sub: 'Hauptzelle · Detail C',
  build(g, A) {
    const tIn = E('d2') + .15;
    const LX0 = 64, CX0 = 236, CX1 = 724, IX1 = 856, TOP = 300, BOT = 930;
    const base = G(g);
    // lumen
    el('rect', { x: LX0, y: TOP, width: CX0 - LX0, height: BOT - TOP, fill: C.urine, stroke: C.ink, 'stroke-width': 1.2 }, base);
    T(base, 150, 330, 'LUMEN', { size: 18, font: F.mono, anchor: 'middle', weight: 600, ls: 2 });
    T(base, 150, 352, '(Harn)', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    // interstitium + capillary
    el('rect', { x: CX1, y: TOP, width: IX1 - CX1, height: BOT - TOP, fill: '#EFE4CF', stroke: C.ink, 'stroke-width': 1.2 }, base);
    for (let i = 0; i < 14; i++) el('path', { d: `M ${CX1 + 10} ${TOP + 20 + i * 45} q 30 -10 60 4 t 50 -4`, fill: 'none', stroke: C.beigeD, 'stroke-width': 1 }, base);
    el('rect', { x: IX1, y: TOP, width: 1016 - IX1, height: BOT - TOP, fill: '#E5A898', stroke: C.ink, 'stroke-width': 1.2 }, base);
    el('rect', { x: IX1 + 10, y: TOP, width: 1016 - IX1 - 20, height: BOT - TOP, fill: '#D27F6E' }, base);
    for (let i = 0; i < 9; i++) el('ellipse', { cx: IX1 + 40 + (i % 3) * 38, cy: TOP + 60 + i * 66, rx: 14, ry: 8, fill: '#A84A3B', stroke: C.rustD, 'stroke-width': .6 }, base);
    T(base, 936, 330, 'BLUT', { size: 18, font: F.mono, anchor: 'middle', weight: 600, ls: 2, fill: C.paper });
    T(base, 790, 330, 'Interstitium', { size: 15, font: F.mono, anchor: 'middle', fill: C.ink2 });
    // neighbour cells
    el('path', { d: `M ${CX0} ${TOP} L ${CX1} ${TOP} L ${CX1} ${TOP + 26} C ${(CX0 + CX1) / 2} ${TOP + 34}, ${CX0} ${TOP + 30}, ${CX0} ${TOP + 26}Z`, fill: '#EAC4B6', stroke: C.ink, 'stroke-width': 1.4 }, base);
    el('path', { d: `M ${CX0} ${BOT} L ${CX1} ${BOT} L ${CX1} ${BOT - 26} C ${(CX0 + CX1) / 2} ${BOT - 34}, ${CX0} ${BOT - 30}, ${CX0} ${BOT - 26}Z`, fill: '#EAC4B6', stroke: C.ink, 'stroke-width': 1.4 }, base);
    // principal cell
    el('rect', { x: CX0, y: TOP + 44, width: CX1 - CX0, height: BOT - TOP - 88, rx: 22, fill: '#F2D3C8', stroke: C.ink, 'stroke-width': 2.6 }, base);
    el('rect', { x: CX0, y: TOP + 44, width: CX1 - CX0, height: BOT - TOP - 88, rx: 22, fill: 'url(#stipL)', opacity: .25 }, base);
    // tight junctions
    [[CX0, TOP + 44], [CX0, BOT - 44]].forEach(([x, y]) => el('rect', { x: x - 4, y: y - 6, width: 10, height: 12, fill: C.ink }, base));
    // nucleus
    el('ellipse', { cx: 520, cy: 700, rx: 92, ry: 66, fill: '#D9A496', stroke: C.ink, 'stroke-width': 2 }, base);
    el('ellipse', { cx: 520, cy: 700, rx: 92, ry: 66, fill: 'url(#stip)', opacity: .5 }, base);
    el('circle', { cx: 548, cy: 690, r: 13, fill: '#B56F61', stroke: C.ink, 'stroke-width': 1 }, base);
    T(base, 520, 790, 'Zellkern', { size: 17, font: F.mono, anchor: 'middle', fill: C.ink2 });
    // mitochondria near basolateral
    for (let i = 0; i < 4; i++) { const y = TOP + 120 + i * 130; el('ellipse', { cx: 676, cy: y, rx: 26, ry: 11, fill: '#E4B7A0', stroke: C.ink, 'stroke-width': 1.1 }, base); el('path', { d: `M ${656} ${y} q 6 -8 12 0 t 12 0 t 12 0 t 6 0`, fill: 'none', stroke: C.ink2, 'stroke-width': .9 }, base); }
    T(base, 480, TOP + 72, 'HAUPTZELLE', { size: 19, font: F.mono, anchor: 'middle', weight: 600, ls: 2 });
    T(base, CX0 + 16, TOP + 104, 'apikal', { size: 16, font: F.mono, fill: C.ink2 });
    T(base, CX1 - 16, TOP + 104, 'basolateral', { size: 16, font: F.mono, fill: C.ink2, anchor: 'end' });
    A.fade(base, tIn + .2, .6);
    // channels: ENaC (apical), ROMK (apical), AQP2, pump (basolateral)
    const chan = (x, y, col, w = 30, h = 46) => { const c = G(g, { transform: `translate(${x},${y})` }); el('rect', { x: -w / 2, y: -h / 2, width: w / 2 - 3, height: h, rx: 7, fill: col, stroke: C.ink, 'stroke-width': 1.5 }, c); el('rect', { x: 3, y: -h / 2, width: w / 2 - 3, height: h, rx: 7, fill: col, stroke: C.ink, 'stroke-width': 1.5 }, c); return c; };
    const enacY = [420, 520, 610, 830];
    const enac = enacY.map((y, i) => chan(CX0, y, '#E7A35E'));
    enac.forEach((c, i) => { if (i < 2) A.fade(c, tIn + .5, .4); else A.pop(c, WX('d3', 'Natriumkanäle') + (i - 2) * .25, .45, CX0, enacY[i]); });
    const romk = [470, 880].map(y => chan(CX0, y, '#A9BE8A', 24, 36));
    romk.forEach(c => A.fade(c, tIn + .6, .4));
    const aqp = chan(CX0, 690, '#9DB9CC', 26, 40); A.fade(aqp, tIn + .6, .4);
    const pumpY = [520, 760];
    const pumps = pumpY.map(y => { const c = G(g, { transform: `translate(${CX1},${y})` }); el('circle', { r: 27, fill: '#E3BE76', stroke: C.ink, 'stroke-width': 1.8 }, c); el('circle', { r: 27, fill: 'url(#gBall)' }, c); T(c, 0, 6, 'ATP', { size: 15, font: F.mono, weight: 600, anchor: 'middle' }); return c; });
    pumps.forEach((c, i) => A.fade(c, tIn + .6, .4));
    // labels
    const lab = G(g);
    MLabel(lab, CX0 - 16, 420, 104, 400, 'ENaC', { side: 'L', weight: 700, fill: C.orange, color: C.orange, size: 22 });
    MLabel(lab, CX0 - 12, 470, 104, 468, 'ROMK', { side: 'L', weight: 700, fill: C.k, color: C.k, size: 22 });
    MLabel(lab, CX0 - 13, 690, 104, 668, 'AQP2', { side: 'L', weight: 700, fill: C.h2o, color: C.h2o, size: 22 });
    MLabel(lab, CX1 + 28, 520, 790, 400, 'Na^{+}/K^{+}-\nATPase', { side: 'R', weight: 600, size: 19 });
    A.fade(lab, tIn + .9, .5);
    // MR receptor
    const mr = G(g, { transform: 'translate(560,470)' });
    el('path', { d: 'M -40 -10 C -44 -36, -10 -44, 0 -26 C 10 -44, 44 -36, 40 -10 C 38 16, 14 26, 0 26 C -14 26, -38 16, -40 -10Z', fill: '#C6D3B0', stroke: C.ink, 'stroke-width': 1.8 }, mr);
    el('path', { d: 'M -10 -18 C -6 -6, 6 -6, 10 -18', fill: 'none', stroke: C.ink, 'stroke-width': 1.4 }, mr);
    T(mr, 0, 14, 'MR', { size: 18, weight: 700, anchor: 'middle' });
    A.fade(mr, tIn + .7, .4);
    const mrl = T(g, 470, 432, 'Mineralokortikoid-Rezeptor', { size: 18, font: F.mono, fill: C.ink2, anchor: 'end' });
    A.fade(mrl, tIn + .9, .4, WX('d3', 'Sammelrohr'), .4);
    // aldosterone path: blood -> MR -> nucleus
    const tAld = WX('d3', 'Aldosteron'), tSam = WX('d3', 'Sammelrohr');
    const ald = SteroidIcon(g, 1.1);
    A.add(t => {
      const p1 = eIO(P(t, tAld - .3, 1.3)), p2 = eIO(P(t, tSam, 1.0));
      let x = lerp(960, 560, p1), y = lerp(420, 456, p1);
      x = lerp(x, 520, p2); y = lerp(y, 690, p2);
      ald.setAttribute('transform', `translate(${x},${y})`); ald.style.opacity = sstep(P(t, tAld - .5, .3)); ald.style.display = t < tAld - .5 ? 'none' : '';
      mr.setAttribute('transform', `translate(${lerp(560, 520, p2)},${lerp(470, 706, p2)})`);
    });
    const tr = G(g);
    Arrow(tr, 'M 430 720 C 380 740, 330 700, 300 640', { sw: 2.2, color: C.rust });
    T(tr, 300, 600, 'Transkription ↑', { size: 22, weight: 700, fill: C.rust, halo: 4 });
    T(tr, 300, 624, 'ENaC · SGK1 · Na^{+}/K^{+}-ATPase', { size: 16, font: F.mono, fill: C.ink2, halo: 4 });
    A.fade(tr, tSam + .8, .5);
    // ion flows
    const naPaths = enacY.map((y, i) => samplePath(`M 120 ${y + (i % 2 ? 10 : -10)} L ${CX0} ${y} C 400 ${y}, 560 ${pumpY[i % 2]}, ${CX1} ${pumpY[i % 2]} L 930 ${pumpY[i % 2] + 20}`));
    const kPaths = [0, 1].map(i => samplePath(`M 930 ${pumpY[i] - 30} L ${CX1} ${pumpY[i]} C 560 ${pumpY[i]}, 400 ${[470, 880][i]}, ${CX0} ${[470, 880][i]} L 110 ${[470, 880][i] + 14}`));
    const h2oPath = samplePath(`M 120 700 L ${CX0} 690 C 400 660, 600 650, ${CX1} 640 L 930 650`);
    const naI = [], kI = [], wI = [];
    for (let i = 0; i < 16; i++) naI.push(Ion(g, 0, 0, 'na', { r: 11 }));
    for (let i = 0; i < 8; i++) kI.push(Ion(g, 0, 0, 'k', { r: 11 }));
    for (let i = 0; i < 6; i++) { const w = G(g); el('path', { d: 'M 0 -11 C 6 -3, 9 2, 9 5 C 9 11, -9 11, -9 5 C -9 2, -6 -3, 0 -11Z', fill: C.h2o, stroke: C.ink, 'stroke-width': .9 }, w); wI.push(w); }
    const tNa = WX('d3', 'Natriumkanäle'), tK = WX('d4', 'Kalium'), tW = WX('d4', 'Wasser');
    A.add(t => {
      const rate = 1 + sstep(P(t, tNa, 1.5));
      naI.forEach((ion, i) => {
        const path = naPaths[i % 4]; const active = (i % 4 < 2) || t > tNa + .3;
        const u = ((t - tAld) * .16 * rate + i * .37) % 1;
        if (t < tAld || !active) { ion.style.opacity = 0; return; }
        const q = path.at(u); ion.setAttribute('transform', `translate(${q[0]},${q[1]})`); ion.style.opacity = Math.min(1, (t - tAld) * 2) * Math.min(1, u * 8, (1 - u) * 8);
      });
      kI.forEach((ion, i) => { const u = ((t - tK) * .17 + i * .25) % 1; if (t < tK - .2) { ion.style.opacity = 0; return; } const q = kPaths[i % 2].at(u); ion.setAttribute('transform', `translate(${q[0]},${q[1]})`); ion.style.opacity = Math.min(1, (t - tK + .2) * 2) * Math.min(1, u * 8, (1 - u) * 8); });
      wI.forEach((w, i) => { const u = ((t - tW) * .15 + i * .17) % 1; if (t < tW) { w.style.opacity = 0; return; } const q = h2oPath.at(u); w.setAttribute('transform', `translate(${q[0]},${q[1]})`); w.style.opacity = Math.min(1, (t - tW) * 2) * Math.min(1, u * 8, (1 - u) * 8); });
    });
    // flow summary tags
    const fsum = G(g);
    const tagbox = (x, y, txt, col) => { el('rect', { x, y, width: 176, height: 40, fill: col, stroke: C.ink, 'stroke-width': 1.4 }, fsum); T(fsum, x + 88, y + 28, txt, { size: 22, weight: 700, fill: C.paper, anchor: 'middle' }); };
    tagbox(840, 860, 'Na^{+} ↑  ins Blut', C.orange);
    A.fade(fsum, S('d4'), .4);
    const ksum = G(g);
    el('rect', { x: 72, y: 760, width: 156, height: 40, fill: C.k, stroke: C.ink, 'stroke-width': 1.4 }, ksum);
    T(ksum, 150, 788, 'K^{+} → Harn', { size: 22, weight: 700, fill: C.paper, anchor: 'middle' });
    A.fade(ksum, tK, .4);
    const wnote = T(g, 480, 918, 'H_{2}O folgt osmotisch (AQP2, ADH-abhängig)', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(wnote, tW, .4);
    // --- result panel ---
    const rp = Panel(g, 64, 960, 560, 428, null, 'ERGEBNIS · HÄMODYNAMIK');
    A.fade(rp, S('d5') - .2, .5);
    const fm = G(rp);
    T(fm, 84, 1048, 'MAD = HZV × TPR', { size: 44, font: F.mono, weight: 500 });
    T(fm, 84, 1078, 'Mitteldruck = Herzzeitvolumen × peripherer Widerstand', { size: 15, font: F.mono, fill: C.ink2 });
    const rows = [['Volumen', 'Volumen ↑ → HZV ↑'], ['Gefäßwiderstand', 'Vasokonstriktion → TPR ↑'], ['Blutdruck', '⇒ Blutdruck ↑']];
    rows.forEach(([w, s], i) => { const rg = G(rp); T(rg, 84, 1140 + i * 52, s, { size: i === 2 ? 32 : 28, weight: i === 2 ? 700 : 600, fill: i === 2 ? C.rust : C.ink }); A.slide(rg, WX('d5', w), .45, 20, 0); });
    A.fade(fm, S('d5'), .4);
    const bg = Gauge(rp, 520, 1250, 62);
    A.fade(bg, S('d5'), .4);
    A.add(t => { const p = eIO(P(t, WX('d5', 'Volumen'), 2.6)); bg.needle.setAttribute('transform', `rotate(${lerp(-200, -10, p)})`); });
    T(rp, 520, 1346, 'RR', { size: 18, font: F.mono, anchor: 'middle', fill: C.ink2 });
    // --- long-term panel ---
    const lp = Panel(g, 640, 960, 376, 428, null, 'LANGZEIT · REMODELING');
    A.fade(lp, S('d6') - .2, .5);
    const lv = G(lp); const lc = [828, 1140];
    const outer = el('circle', { cx: lc[0], cy: lc[1], fill: '#C9786A', stroke: C.ink, 'stroke-width': 2 }, lv);
    const outerH = el('circle', { cx: lc[0], cy: lc[1], fill: 'url(#hRust)', opacity: .35 }, lv);
    const inner = el('circle', { cx: lc[0], cy: lc[1], fill: '#F3E5DE', stroke: C.ink, 'stroke-width': 1.6 }, lv);
    const fib = G(lv); const R3 = RNG(9);
    for (let i = 0; i < 9; i++) { const a = R3() * 360, r = 70 + R3() * 18; const q = pol(lc[0], lc[1], a, r); el('path', { d: `M ${q[0] - 9} ${q[1] - 4} q 6 -8 14 -2 t 6 10 q -8 6 -16 2z`, fill: '#EFE6D6', stroke: C.ink, 'stroke-width': .9 }, fib); el('path', { d: `M ${q[0] - 7} ${q[1] - 2} l 12 4 M ${q[0] - 5} ${q[1] + 2} l 10 3`, stroke: C.ink2, 'stroke-width': .8 }, fib); }
    const tF = WX('d6', 'Fibrose');
    A.add(t => { const p = eIO(P(t, S('d6') + .3, 2)); const ro = lerp(92, 104, p), ri = lerp(58, 42, p); outer.setAttribute('r', ro); outerH.setAttribute('r', ro); inner.setAttribute('r', ri); fib.style.opacity = sstep(P(t, tF, .6)); });
    T(lp, 828, 1278, 'Linker Ventrikel · Kurzachse', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    const lt = G(lp);
    T(lt, 656, 1316, 'Hypertrophie & Fibrose', { size: 25, weight: 700, fill: C.rust });
    T(lt, 656, 1350, 'Herz · Gefäße · Niere', { size: 21, weight: 500 });
    A.fade(lt, tF, .5);
  }
});
