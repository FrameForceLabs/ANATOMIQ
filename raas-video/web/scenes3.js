// ================= helpers for schematic sheets =================
function NodeBox(p, x, y, w, h, txt, o = {}) {
  const g = G(p);
  el('rect', { x, y, width: w, height: h, fill: o.fill || C.paper, stroke: o.stroke || C.ink, 'stroke-width': o.sw || 2 }, g);
  if (o.hatch) el('rect', { x, y, width: w, height: h, fill: `url(#${o.hatch})`, opacity: .22 }, g);
  if (o.bar) el('rect', { x, y, width: 8, height: h, fill: o.bar }, g);
  const tx = x + (o.bar ? 20 : 14);
  T(g, tx, y + (o.sub ? h / 2 - 1 : h / 2 + 9), txt, { size: o.size || 25, weight: 600, fill: o.color || C.ink });
  if (o.sub) T(g, tx, y + h / 2 + 21, o.sub, { size: 16, font: F.mono, fill: C.ink2 });
  g.b = { x, y, w, h };
  return g;
}
function Enzyme(p, cx, cy, rx, ry, txt, col) {
  const g = G(p);
  el('ellipse', { cx, cy, rx, ry, fill: col, stroke: C.ink, 'stroke-width': 1.8 }, g);
  el('ellipse', { cx, cy, rx, ry, fill: 'url(#hInkF)', opacity: .2 }, g);
  T(g, cx, cy + 8, txt, { size: 23, weight: 700, anchor: 'middle', fill: C.paper });
  return g;
}
function DrugTag(p, x, y, n, name, ex, o = {}) {
  const g = G(p); const w = o.w || 270, h = o.h || 68;
  const bg = el('rect', { x, y, width: w, height: h, fill: C.paper, stroke: C.blue, 'stroke-width': 2.4 }, g);
  if (String(n).length > 1) { el('rect', { x: x + 8, y: y + h / 2 - 15, width: 38, height: 30, rx: 15, fill: C.blue }, g); T(g, x + 27, y + h / 2 + 6, String(n), { size: 15, font: F.mono, weight: 600, anchor: 'middle', fill: C.paper }); }
  else Badge(g, x + 26, y + h / 2, n, { r: 16, fill: C.blue });
  const nm = T(g, x + 52, y + 30, name, { size: 25, weight: 700, fill: C.blue });
  T(g, x + 52, y + 54, ex, { size: 16, font: F.mono, fill: C.ink2 });
  g.bg = bg; g.nm = nm;
  return g;
}
function StateBadge(p, x, y) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const r = el('rect', { x: 0, y: 0, width: 36, height: 36, rx: 4, fill: C.blue, stroke: C.ink, 'stroke-width': 1.2 }, g);
  const t = T(g, 18, 28, '↓', { size: 28, weight: 700, anchor: 'middle', fill: C.paper });
  g.r = r; g.t = t; return g;
}
function setState(b, s) {
  if (!s) { b.style.opacity = 0; return; }
  b.style.opacity = 1;
  b.t.textContent = s; b.r.setAttribute('fill', s === '↑' ? C.rust : (s === '↓' ? C.blue : C.ink3));
}
function Stamp(p, x, y, txt, col, o = {}) {
  const g = G(p);
  const w = o.w || (txt.length * 15 + 40);
  const inner = G(g, { transform: `translate(${x},${y}) rotate(${o.rot == null ? -3 : o.rot})` });
  el('rect', { x: -w / 2, y: -22, width: w, height: 44, fill: o.fill || 'rgba(243,238,227,.9)', stroke: col, 'stroke-width': 3.2 }, inner);
  el('rect', { x: -w / 2 + 5, y: -17, width: w - 10, height: 34, fill: 'none', stroke: col, 'stroke-width': 1 }, inner);
  let tx = 0;
  if (o.icon) {
    const ic = G(inner, { transform: `translate(${-w / 2 + 28},0)` }); tx = 14;
    const sp = { fill: 'none', stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    if (o.icon === 'check') el('path', Object.assign({ d: 'M -9 0 L -3 7 L 10 -9' }, sp), ic);
    if (o.icon === 'cross') el('path', Object.assign({ d: 'M -8 -8 L 8 8 M 8 -8 L -8 8' }, sp), ic);
    if (o.icon === 'warn') { el('path', Object.assign({ d: 'M 0 -12 L 12 10 L -12 10 Z' }, sp, { 'stroke-width': 2.6 }), ic); el('path', { d: 'M 0 -4 L 0 3', stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round' }, ic); el('circle', { cx: 0, cy: 7, r: 1.8, fill: col }, ic); }
  }
  T(inner, tx, 9, txt, { size: o.size || 24, weight: 700, anchor: 'middle', fill: col, ls: 2 });
  return g;
}
// flow dots along a set of paths
function FlowDots(p, d, n, col, r = 5) {
  const s = samplePath(d); const dots = [];
  for (let i = 0; i < n; i++) dots.push(el('circle', { r, fill: col, stroke: C.ink, 'stroke-width': .8 }, p));
  return { s, dots, update(t, speed, act) { dots.forEach((c, i) => { const u = ((t * speed + i / n) % 1 + 1) % 1; const q = s.at(u); c.setAttribute('cx', q[0]); c.setAttribute('cy', q[1]); c.style.opacity = act * Math.min(1, u * 6, (1 - u) * 6); }); } };
}

// ======================= TAFEL 06: DRUG TARGETS =======================
defScene({
  segs: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9'], title: 'ANGRIFFSPUNKTE DER PHARMAKA', sub: 'Signalweg · Hemmstellen 1–5',
  build(g, A) {
    const tIn = E('d6') + .15;
    const nodes = G(g);
    const N = {};
    N.sym = NodeBox(nodes, 380, 284, 320, 56, 'Sympathikus', { sub: 'β₁-Rezeptor', bar: C.ink });
    N.jg = NodeBox(nodes, 380, 384, 320, 56, 'JG-Zellen (Niere)', { sub: 'Renin-Freisetzung', bar: C.orange });
    N.agt = NodeBox(nodes, 740, 500, 230, 56, 'Angiotensinogen', { sub: 'Leber', bar: C.beigeD });
    N.a1 = NodeBox(nodes, 380, 600, 320, 56, 'Angiotensin I', { bar: C.orange });
    N.bk = NodeBox(nodes, 740, 600, 230, 56, 'Bradykinin', { sub: 'gefäßerweiternd', bar: C.rosa });
    N.frag = NodeBox(nodes, 740, 784, 230, 56, 'inaktive Fragmente', { size: 23, bar: C.ink4 });
    N.a2 = NodeBox(nodes, 380, 784, 320, 56, 'Angiotensin II', { bar: C.rust });
    N.at1 = NodeBox(nodes, 380, 896, 320, 56, 'AT₁-Rezeptor', { bar: C.rust });
    N.vaso = NodeBox(nodes, 740, 1008, 230, 56, 'Vasokonstriktion', { sub: 'Durst · ADH ↑', bar: C.rust });
    N.aldo = NodeBox(nodes, 380, 1008, 320, 56, 'Aldosteron', { sub: 'Nebennierenrinde', bar: C.ochre });
    N.mr = NodeBox(nodes, 380, 1120, 320, 56, 'Mineralokortikoid-Rez.', { sub: 'Sammelrohr', bar: C.ochre });
    N.ret = NodeBox(nodes, 380, 1232, 320, 56, 'Na^{+}/H₂O-Retention', { sub: 'K^{+}-Ausscheidung', bar: C.na });
    N.bp = NodeBox(nodes, 740, 1232, 230, 56, 'Blutdruck', { bar: C.rust, color: C.rust });
    const enz = G(g);
    const eRen = Enzyme(enz, 540, 528, 62, 24, 'Renin', C.orange);
    const eAce1 = Enzyme(enz, 540, 712, 52, 22, 'ACE', C.ochre);
    const eAce2 = Enzyme(enz, 855, 712, 52, 22, 'ACE', C.ochre);
    const con = el('line', { x1: 594, y1: 712, x2: 801, y2: 712, stroke: C.ink2, 'stroke-width': 1.4, 'stroke-dasharray': '2 5' }, enz);
    T(enz, 767, 752, 'gleiches\nEnzym', { size: 15, font: F.mono, anchor: 'middle', fill: C.ink2, halo: 4, lh: 17 });
    const ar = G(g); const AR = {};
    const mk = (k, d, o = {}) => { AR[k] = Arrow(ar, d, Object.assign({ sw: 2 }, o)); AR[k].d = d; };
    mk('a1', 'M540 340 L540 382'); mk('a2', 'M540 440 L540 502'); mk('a3', 'M740 528 L604 528'); mk('a4', 'M540 552 L540 598');
    mk('a5', 'M540 656 L540 688'); mk('a6', 'M540 734 L540 782'); mk('a7', 'M855 656 L855 688'); mk('a8', 'M855 734 L855 782');
    mk('a9', 'M540 840 L540 894'); mk('a10', 'M540 952 L540 1006'); mk('a11', 'M700 924 L855 924 L855 1006'); mk('a12', 'M540 1064 L540 1118');
    mk('a13', 'M540 1176 L540 1230'); mk('a14', 'M700 1260 L738 1260'); mk('a15', 'M855 1064 L855 1230');
    const fb = Arrow(ar, 'M700 800 C 728 800, 724 760, 724 700 L 724 470 C 724 430, 728 424, 702 418', { sw: 1.8, dash: '7 5', color: C.ink2 });
    const fbl = G(ar); el('circle', { cx: 724, cy: 610, r: 13, fill: C.paper, stroke: C.ink2, 'stroke-width': 1.6 }, fbl); T(fbl, 724, 617, '–', { size: 22, weight: 700, anchor: 'middle', fill: C.ink2 });
    A.fade(nodes, tIn + .2, .7); A.fade(enz, tIn + .5, .6); A.fade(ar, tIn + .7, .6);
    const fbt = T(g, 734, 470, 'neg. Rückkopplung', { size: 15, font: F.mono, fill: C.ink2, halo: 4 });
    A.fade(fbt, tIn + 1, .5);
    // flows
    const flowG = G(g);
    const order = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9', 'a10', 'a11', 'a12', 'a13', 'a14', 'a15'];
    const flows = {}; order.forEach(k => flows[k] = FlowDots(flowG, AR[k].d, 2, k === 'a7' || k === 'a8' ? C.rosa : C.orange, 4.5));
    // drugs
    const drugs = [
      { k: 'bb', n: 1, name: 'Betablocker', ex: 'z. B. Bisoprolol', y: 280, tx: 380, ty: 312, cue: WX('e2', 'Betablocker'), win: [S('e2'), S('e3')] },
      { k: 'ali', n: 2, name: 'Aliskiren', ex: 'direkter Renin-Hemmer', y: 494, tx: 476, ty: 528, cue: WX('e3', 'Aliskiren'), win: [S('e3'), S('e4')] },
      { k: 'ace', n: 3, name: 'ACE-Hemmer', ex: 'z. B. Ramipril', y: 678, tx: 486, ty: 712, cue: WX('e4', 'ACE-Hemmer'), win: [S('e4'), S('e6')] },
      { k: 'arb', n: 4, name: 'Sartane (ARB)', ex: 'z. B. Candesartan', y: 890, tx: 380, ty: 924, cue: WX('e6', 'Sartane'), win: [S('e6'), S('e9')] },
      { k: 'mra', n: 5, name: 'MRA', ex: 'z. B. Spironolacton', y: 1114, tx: 380, ty: 1148, cue: WX('e9', 'Mineralokortikoid-Rezeptor-Antagonisten'), win: [S('e9'), 1e9] },
    ];
    drugs.forEach(d => {
      d.tag = DrugTag(g, 64, d.y, d.n, d.name, d.ex);
      A.slide(d.tag, d.cue, .5, -40, 0);
      d.inh = Inhib(g, `M334 ${d.y + 34} L ${d.tx - 4} ${d.ty}`, { sw: 3.2, bar: 18 });
      A.draw(d.inh, d.cue + .35, .5, { fillAt: 0 });
      A.add(t => { const act = t >= d.win[0] && t < d.win[1]; d.tag.bg.setAttribute('fill', act ? C.blueBg : C.paper); d.tag.bg.setAttribute('stroke-width', act ? 3.6 : 2.4); });
    });
    // state badges
    const SB = {}; ['jg', 'a1', 'a2', 'aldo', 'bk', 'bp', 'ret'].forEach(k => { const b = N[k].b; SB[k] = StateBadge(g, b.x + b.w - 46, b.y + 10); SB[k].style.opacity = 0; });
    const tE5 = WX('e5', 'Bradykinin'), tE7 = WX('e7', 'vorhanden'), tE8 = WX('e8', 'Bradykinin');
    const states = (t) => {
      if (t >= S('e9') && t >= WX('e9', 'blockieren') - .2) return { aldo: '↑', ret: '↓', jg: '↑', a2: '↑', bp: '↓' };
      if (t >= S('e9')) return {};
      if (t >= WX('e6', 'blockieren')) { const s = { jg: '↑', a1: '↑', aldo: '↓', bp: '↓' }; if (t >= tE7) s.a2 = '↑'; if (t >= tE8) s.bk = '↔'; return s; }
      if (t >= S('e6')) return {};
      if (t >= WX('e4', 'weniger')) { const s = { jg: '↑', a1: '↑', a2: '↓', aldo: '↓', bp: '↓' }; if (t >= tE5) s.bk = '↑'; return s; }
      if (t >= S('e4')) return {};
      if (t >= WX('e3', 'hemmt')) return { jg: '↑', a1: '↓', a2: '↓', aldo: '↓', bp: '↓' };
      if (t >= S('e3')) return {};
      if (t >= WX('e2', 'drosseln')) return { jg: '↓', a1: '↓', a2: '↓', aldo: '↓', bp: '↓' };
      return {};
    };
    const blocked = {
      bb: { a2: .35, a4: .35, a6: .35, a9: .35, a10: .35, a11: .35, a12: .35, a13: .35, a14: .35, a15: .35 },
      ali: { a4: .15, a6: .15, a9: .15, a10: .15, a11: .15, a12: .15, a13: .15, a14: .15, a15: .15 },
      ace: { a6: .15, a8: 0, a9: .15, a10: .15, a11: .15, a12: .15, a13: .15, a14: .15, a15: .15 },
      arb: { a10: .1, a11: .1, a12: .1, a13: .1, a14: .1, a15: .1 },
      mra: { a13: .1, a14: .1 },
    };
    A.add(t => {
      const st = states(t);
      Object.keys(SB).forEach(k => setState(SB[k], st[k]));
      let cur = null; drugs.forEach(d => { if (t >= d.cue + .3 && t < d.win[1]) cur = d.k; });
      const act0 = sstep(P(t, tIn + 1, .6));
      order.forEach(k => { const f = cur && blocked[cur][k] != null ? blocked[cur][k] : 1; flows[k].update(t, .55, act0 * f); });
    });
    // cough notes
    const n1 = G(g);
    el('rect', { x: 736, y: 858, width: 234, height: 122, fill: 'rgba(250,232,226,.95)', stroke: C.red, 'stroke-width': 2 }, n1);
    T(n1, 752, 890, 'Bradykinin ↑ →', { size: 22, weight: 700, fill: C.red });
    T(n1, 752, 920, 'trockener Reizhusten', { size: 21, weight: 600 });
    T(n1, 752, 944, '(häufig)', { size: 16, font: F.mono, fill: C.ink2 });
    T(n1, 752, 968, 'Angioödem (selten)', { size: 19, weight: 600, fill: C.red });
    A.fade(n1, WX('e5', 'Reizhusten'), .4, S('e6'), .4);
    const n2 = G(g);
    el('rect', { x: 736, y: 858, width: 234, height: 122, fill: 'rgba(221,231,238,.95)', stroke: C.blue, 'stroke-width': 2 }, n2);
    T(n2, 752, 892, 'Sartane:', { size: 22, weight: 700, fill: C.blue });
    T(n2, 752, 922, 'Bradykinin unverändert', { size: 20, weight: 600 });
    T(n2, 752, 952, '→ Husten selten', { size: 21, weight: 600 });
    A.fade(n2, tE8, .4, S('e9'), .4);
    // legend
    const lg = G(g);
    el('rect', { x: 64, y: 1214, width: 290, height: 170, fill: 'rgba(243,238,227,.9)', stroke: C.ink, 'stroke-width': 1.2 }, lg);
    T(lg, 78, 1240, 'LEGENDE', { size: 16, font: F.mono, weight: 600, ls: 2 });
    Inhib(lg, 'M80 1268 L120 1268', { sw: 3, bar: 12 }); T(lg, 134, 1275, 'Hemmung', { size: 19 });
    const l1 = StateBadge(lg, 80, 1290); setState(l1, '↑'); l1.setAttribute('transform', 'translate(80,1290) scale(.7)');
    const l2 = StateBadge(lg, 108, 1290); setState(l2, '↓'); l2.setAttribute('transform', 'translate(108,1290) scale(.7)');
    T(lg, 140, 1310, 'Spiegel / Aktivität', { size: 19 });
    el('circle', { cx: 92, cy: 1352, r: 11, fill: C.paper, stroke: C.ink2, 'stroke-width': 1.5 }, lg); T(lg, 92, 1358, '–', { size: 19, weight: 700, anchor: 'middle', fill: C.ink2 });
    T(lg, 112, 1359, 'neg. Rückkopplung', { size: 19 });
    A.fade(lg, tIn + 1.2, .5);
  }
});

// ======================= TAFEL 07: DIURETICS IN THE NEPHRON =======================
function CellDetail(p, y, o) {
  const g = G(p); const X0 = 620, X1 = 1016, H = 286;
  el('rect', { x: X0, y, width: X1 - X0, height: H, fill: 'rgba(243,238,227,.92)', stroke: C.ink, 'stroke-width': 1.8 }, g);
  el('rect', { x: X0, y, width: X1 - X0, height: 36, fill: C.blue }, g);
  Badge(g, X0 + 20, y + 18, o.n, { r: 14, fill: C.paper, color: C.blue });
  T(g, X0 + 42, y + 26, o.title, { size: 20, weight: 700, fill: C.paper, ls: 1 });
  const dy = y + 42, dh = 136;
  el('rect', { x: X0 + 2, y: dy, width: 96, height: dh, fill: C.urine }, g);
  el('rect', { x: X0 + 98, y: dy, width: 184, height: dh, rx: 10, fill: '#F2D3C8', stroke: C.ink, 'stroke-width': 2 }, g);
  el('rect', { x: X0 + 282, y: dy, width: X1 - X0 - 284, height: dh, fill: '#EFE4CF' }, g);
  el('ellipse', { cx: X0 + 200, cy: dy + 92, rx: 32, ry: 20, fill: '#D9A496', stroke: C.ink, 'stroke-width': 1.4 }, g);
  T(g, X0 + 10, dy + 18, 'Lumen', { size: 14, font: F.mono, fill: C.ink2 });
  T(g, X0 + 372, dy + 18, 'Blut', { size: 14, font: F.mono, fill: C.ink2, anchor: 'end' });
  const tr = G(g, { transform: `translate(${X0 + 98},${dy + 50})` });
  el('rect', { x: -15, y: -28, width: 30, height: 56, rx: 13, fill: o.tcol || '#E7A35E', stroke: C.ink, 'stroke-width': 1.8 }, tr);
  el('rect', { x: -15, y: -28, width: 30, height: 56, rx: 13, fill: 'url(#gTube)' }, tr);
  T(g, X0 + 124, dy + 20, o.tname, { size: 17, weight: 700, fill: C.ink });
  const pm = G(g, { transform: `translate(${X0 + 282},${dy + 50})` });
  el('circle', { r: 17, fill: '#E3BE76', stroke: C.ink, 'stroke-width': 1.5 }, pm); T(pm, 0, 5, 'ATP', { size: 11, font: F.mono, anchor: 'middle', weight: 600 });
  o.lines.forEach((l, i) => T(g, X0 + 14, y + 206 + i * 28, l[0], { size: l[1] || 20, weight: l[2] || 500, fill: l[3] || C.ink, font: l[4] }));
  g.X0 = X0; g.dy = dy; g.tr = tr;
  return g;
}
defScene({
  segs: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7'], title: 'DIURETIKA IM NEPHRON', sub: 'Transporter · Hemmstellen 6–8',
  build(g, A) {
    const tIn = E('e9') + .15;
    // cortex / medulla zones
    const zn = G(g);
    el('rect', { x: 64, y: 270, width: 540, height: 490, fill: '#EBCFC3', opacity: .35 }, zn);
    el('rect', { x: 64, y: 760, width: 540, height: 630, fill: '#D69B8C', opacity: .22 }, zn);
    el('line', { x1: 64, y1: 760, x2: 604, y2: 760, stroke: C.ink2, 'stroke-width': 1.4, 'stroke-dasharray': '10 6' }, zn);
    T(zn, 76, 748, 'CORTEX · Rinde', { size: 17, font: F.mono, fill: C.ink2, ls: 1 });
    T(zn, 76, 786, 'MEDULLA · Mark', { size: 17, font: F.mono, fill: C.ink2, ls: 1 });
    A.fade(zn, tIn + .2, .5);
    const neph = G(g);
    // glomerulus with vascular pole on top
    const gc = [220, 420];
    Tube(neph, 'M 76 318 C 130 318, 190 322, 206 364', { w: 14, l: 6 });
    Tube(neph, 'M 232 364 C 240 330, 252 300, 292 288', { w: 11, l: 4 });
    el('circle', { cx: gc[0], cy: gc[1], r: 58, fill: '#EAD9BF', stroke: C.ink, 'stroke-width': 2 }, neph);
    el('circle', { cx: gc[0], cy: gc[1], r: 50, fill: C.urine, stroke: C.ink, 'stroke-width': 1.2 }, neph);
    const R = RNG(5);
    for (let i = 0; i < 9; i++) { const q = pol(gc[0], gc[1] + 2, i * 40, 16 + R() * 16); const rot = R() * 180; el('ellipse', { cx: q[0], cy: q[1], rx: 16, ry: 9, fill: 'none', stroke: C.ink, 'stroke-width': 7.5, transform: `rotate(${rot} ${q[0]} ${q[1]})` }, neph); el('ellipse', { cx: q[0], cy: q[1], rx: 16, ry: 9, fill: 'none', stroke: '#D8897A', 'stroke-width': 5, transform: `rotate(${rot} ${q[0]} ${q[1]})` }, neph); }
    const SEGS = {
      pt: 'M 220 478 C 220 512, 160 510, 150 546 C 140 584, 200 600, 236 580 C 272 560, 300 574, 300 612 L 300 760',
      tdl: 'M 300 760 L 300 1290 C 300 1340, 390 1340, 390 1290',
      tal_thin: 'M 390 1290 L 390 1060',
      tal: 'M 390 1060 L 390 452 C 390 404, 344 378, 258 372',
      dct: 'M 258 372 C 270 346, 300 334, 330 340 C 366 347, 384 310, 422 304 C 458 298, 470 326, 500 322 C 530 318, 548 300, 578 300',
      cd: 'M 578 300 L 578 1340',
    };
    const segStyle = { pt: [30, 12, '#EDD3BE'], tdl: [14, 7, '#F2DFD3'], tal_thin: [14, 7, '#F2DFD3'], tal: [24, 10, '#E3BBA8'], dct: [24, 10, '#E8C8B6'], cd: [36, 16, '#EAD2BE'] };
    ['cd', 'pt', 'tdl', 'tal_thin', 'tal', 'dct'].forEach(k => { const [w, l, wall] = segStyle[k]; Tube(neph, SEGS[k], { w, l, wall, lumen: C.urine }); });
    el('path', { d: 'M 560 1340 L 596 1340', stroke: C.ink, 'stroke-width': 2 }, neph);
    el('circle', { cx: 258, cy: 372, r: 7, fill: C.rust, stroke: C.ink, 'stroke-width': 1 }, neph);
    A.draw(neph, tIn + .3, 2.4, { fillAt: 0 });
    // segment labels
    const sl = G(g);
    const lab = (x, y, s, o = {}) => T(sl, x, y, s, Object.assign({ size: 19, font: F.mono, fill: C.ink2, halo: 4 }, o));
    lab(70, 470, 'Glomerulus', { size: 17 });
    lab(80, 652, 'prox. Tubulus'); lab(80, 676, '≈ 65 % Na^{+}', { fill: C.ink, weight: 600 });
    lab(412, 404, 'dist. Tubulus', { size: 17 }); lab(412, 428, '≈ 5–10 %', { fill: C.ink, weight: 600 });
    lab(412, 600, 'TAL', { weight: 600, fill: C.ink }); lab(412, 624, '≈ 25 %', { weight: 600, fill: C.ink });
    lab(286, 1040, 'Henle-', { anchor: 'end' }); lab(286, 1064, 'Schleife', { anchor: 'end' });
    lab(598, 1374, 'Sammelrohr ≈ 2–5 %', { anchor: 'end', size: 17 });
    A.fade(sl, tIn + 1.8, .6);
    // highlight overlays per segment (under the tubes)
    const hl = G(g);
    const HL = { tal: el('path', { d: SEGS.tal, fill: 'none', stroke: C.blue, 'stroke-width': 40, opacity: 0, 'stroke-linecap': 'round' }, hl), dct: el('path', { d: SEGS.dct, fill: 'none', stroke: C.blue, 'stroke-width': 40, opacity: 0, 'stroke-linecap': 'round' }, hl), cd: el('path', { d: 'M 578 820 L 578 1340', fill: 'none', stroke: C.blue, 'stroke-width': 52, opacity: 0 }, hl) };
    g.insertBefore(hl, neph);
    // filtrate flow
    const flowD = [SEGS.pt, SEGS.tdl, SEGS.tal_thin, SEGS.tal, SEGS.dct].join(' ').replace(/M /g, 'L ').replace(/^L /, 'M ');
    const fl = G(g); const flow = FlowDots(fl, flowD, 22, C.na, 5);
    const cdFlow = FlowDots(fl, 'M 578 300 L 578 1340', 7, C.na, 5);
    // detail boxes
    const tF2 = WX('f2', 'Schleifendiuretika'), tF4 = WX('f4', 'Thiazide'), tF5 = WX('f5', 'Kaliumsparende');
    const tB2 = WX('f2', 'hemmen'), tB4 = WX('f4', 'hemmen'), tB5 = WX('f5', 'blockieren');
    const D1 = CellDetail(g, 284, { n: 6, title: 'SCHLEIFENDIURETIKA', tname: 'NKCC2', lines: [['dicker aufsteigender Schenkel', 19, 600], ['Na^{+}-K^{+}-2Cl^{–}-Kotransporter', 17, 400, C.ink2, F.mono], ['Furosemid, Torasemid', 20, 700, C.blue]] });
    const D2 = CellDetail(g, 584, { n: 7, title: 'THIAZIDE', tname: 'NCC', tcol: '#E9B86E', lines: [['distaler Tubulus', 19, 600], ['Na^{+}-Cl^{–}-Kotransporter', 17, 400, C.ink2, F.mono], ['HCT, Chlortalidon, Indapamid', 20, 700, C.blue]] });
    const D3 = CellDetail(g, 884, { n: 8, title: 'KALIUMSPARENDE DIURETIKA', tname: 'ENaC', tcol: '#E7A35E', lines: [['Sammelrohr (Hauptzelle)', 19, 600], ['epithelialer Na^{+}-Kanal', 17, 400, C.ink2, F.mono], ['Amilorid, Triamteren', 20, 700, C.blue]] });
    A.slide(D1, tF2, .5, 40, 0); A.slide(D2, tF4, .5, 40, 0); A.slide(D3, tF5, .5, 40, 0);
    // K+ secretion via ROMK in the collecting-duct cell (drawn before the ions)
    const romk = G(D3, { transform: `translate(${D3.X0 + 98},${D3.dy + 112})` }); el('rect', { x: -9, y: -14, width: 18, height: 28, rx: 8, fill: '#A9BE8A', stroke: C.ink, 'stroke-width': 1.4 }, romk);
    T(D3, D3.X0 + 114, D3.dy + 128, 'ROMK', { size: 13, font: F.mono, fill: C.k, weight: 600 });
    const D3k = []; for (let i = 0; i < 3; i++) D3k.push(Ion(D3, 0, 0, 'k', { r: 9 }));
    const kPath = samplePath(`M ${D3.X0 + 330} ${D3.dy + 112} L ${D3.X0 + 200} ${D3.dy + 116} L ${D3.X0 + 98} ${D3.dy + 112} L ${D3.X0 + 76} ${D3.dy + 106}`);
    const det = [[D1, tB2, ['na', 'k', 'cl']], [D2, tB4, ['na', 'cl']], [D3, tB5, ['na']]];
    const detIons = det.map(([D, tb, kinds]) => {
      const X0 = D.X0, dy = D.dy;
      const inPath = samplePath(`M ${X0 + 20} ${dy + 50} L ${X0 + 98} ${dy + 50} C ${X0 + 170} ${dy + 50}, ${X0 + 220} ${dy + 50}, ${X0 + 282} ${dy + 50} L ${X0 + 380} ${dy + 50}`);
      const urPath = samplePath(`M ${X0 + 24} ${dy + 34} L ${X0 + 40} ${dy + 84}`);
      const ions = []; for (let i = 0; i < 6; i++) ions.push(Ion(D, 0, 0, kinds[i % kinds.length], { r: 9 }));
      const pill = G(D); el('rect', { x: X0 + 8, y: dy + 100, width: 64, height: 26, rx: 13, fill: C.blue, stroke: C.ink, 'stroke-width': 1.2 }, pill); el('rect', { x: X0 + 40, y: dy + 100, width: 32, height: 26, fill: C.blueL, stroke: C.ink, 'stroke-width': 1.2 }, pill); el('rect', { x: X0 + 8, y: dy + 100, width: 64, height: 26, rx: 13, fill: 'none', stroke: C.ink, 'stroke-width': 1.2 }, pill);
      const inh = Inhib(D, `M ${X0 + 56} ${dy + 100} L ${X0 + 80} ${dy + 66}`, { sw: 3, bar: 12 });
      A.pop(pill, tb, .4, X0 + 40, dy + 113); A.draw(inh, tb + .25, .4, { fillAt: 0 });
      const xmark = G(D); el('path', { d: `M ${X0 + 86} ${dy + 22} l 24 24 M ${X0 + 110} ${dy + 22} l -24 24`, stroke: C.red, 'stroke-width': 4, 'stroke-linecap': 'round' }, xmark);
      A.fade(xmark, tb + .5, .3);
      return { ions, inPath, urPath, tb };
    });
    A.add(t => {
      const act = sstep(P(t, tIn + 1.6, .6));
      HL.tal.setAttribute('opacity', (.3 * sstep(P(t, tF2, .4)) * (1 - sstep(P(t, tF4, .4)))).toFixed(3));
      HL.dct.setAttribute('opacity', (.3 * sstep(P(t, tF4, .4)) * (1 - sstep(P(t, tF5, .4)))).toFixed(3));
      HL.cd.setAttribute('opacity', (.24 * sstep(P(t, tF5, .4)) * (1 - sstep(P(t, S('f6'), .4)))).toFixed(3));
      flow.update(t, .05, act); cdFlow.update(t, .09 + .05 * sstep(P(t, tB2, 1)), act);
      detIons.forEach(({ ions, inPath, urPath, tb }) => {
        const blocked = t > tb + .4;
        ions.forEach((ion, i) => {
          const u = ((t * .28 + i / ions.length) % 1);
          const q = blocked ? urPath.at(u) : inPath.at(u);
          ion.setAttribute('transform', `translate(${q[0] + (blocked ? (i % 3) * 14 : 0)},${q[1] + (blocked ? 0 : ((i % 3) - 1) * 9)})`);
          ion.style.opacity = Math.min(1, u * 6, (1 - u) * 6);
        });
      });
      const kAct = t < tB5 + .4 ? 1 : .15;
      D3k.forEach((ion, i) => { const u = (t * .25 + i / 3) % 1; const q = kPath.at(u); ion.setAttribute('transform', `translate(${q[0]},${q[1]})`); ion.style.opacity = kAct * Math.min(1, u * 6, (1 - u) * 6); });
    });
    // "strongest" tag next to the TAL label
    const sn = G(g);
    el('rect', { x: 410, y: 642, width: 132, height: 62, fill: C.blueBg, stroke: C.blue, 'stroke-width': 2.4 }, sn);
    T(sn, 476, 668, 'STÄRKSTE', { size: 19, weight: 700, anchor: 'middle', fill: C.blue, ls: 1.5 });
    T(sn, 476, 692, 'WIRKUNG', { size: 19, weight: 700, anchor: 'middle', fill: C.blue, ls: 1.5 });
    A.pop(sn, S('f3'), .4, 476, 673);
    // numbered badges on the nephron
    [[390, 860, tF2, 6], [422, 304, tF4, 7], [578, 1000, tF5, 8]].forEach(([x, y, tc, n]) => { const bg = Badge(g, x, y, n, { r: 17, fill: C.blue, stroke: C.paper }); A.pop(bg, tc + .2, .4, x, y); });
    // comparison chart: share of filtered Na+ reabsorbed per segment
    const bc = G(g);
    el('rect', { x: 76, y: 1096, width: 206, height: 238, fill: 'rgba(243,238,227,.92)', stroke: C.ink, 'stroke-width': 1.4 }, bc);
    T(bc, 88, 1122, 'Na^{+}-RESORPTION', { size: 16, font: F.mono, weight: 600, ls: 1 });
    T(bc, 88, 1142, '% des Filtrats', { size: 14, font: F.mono, fill: C.ink2 });
    const rowsB = [['PT', 65, 65, null], ['TAL', 25, 25, 6], ['DCT', 5, 10, 7], ['SR', 2, 5, 8]];
    const k = 1.5, bx = 128;
    const barEls = rowsB.map(([nm, v0, v1, n], i) => {
      const y = 1162 + i * 42;
      T(bc, 88, y + 18, nm, { size: 15, font: F.mono, weight: 600 });
      const r0 = el('rect', { x: bx, y, width: v0 * k, height: 22, fill: n ? C.blueL : C.ink4, stroke: C.ink, 'stroke-width': 1 }, bc);
      if (v1 > v0) el('rect', { x: bx + v0 * k, y, width: (v1 - v0) * k, height: 22, fill: 'url(#hInk)', stroke: C.ink, 'stroke-width': 1 }, bc);
      T(bc, bx + v1 * k + 6, y + 17, v1 > v0 ? `${v0}–${v1}` : `${v0}`, { size: 14, font: F.mono, fill: C.ink2 });
      return [r0, n];
    });
    A.fade(bc, S('f1') + .6, .5);
    A.add(t => { barEls.forEach(([r, n]) => { const on = (n === 6 && t >= tF2 && t < tF4) || (n === 7 && t >= tF4 && t < tF5) || (n === 8 && t >= tF5 && t < S('f6')); r.setAttribute('fill', on ? C.blue : (n ? C.blueL : C.ink4)); }); });
    // consequences box
    const fx = G(g);
    el('rect', { x: 620, y: 1186, width: 396, height: 200, fill: 'rgba(243,238,227,.95)', stroke: C.ink, 'stroke-width': 1.8 }, fx);
    el('rect', { x: 620, y: 1186, width: 396, height: 34, fill: C.ink }, fx);
    T(fx, 634, 1210, 'FOLGEN', { size: 19, weight: 700, fill: C.paper, ls: 2 });
    A.fade(fx, S('f6') - .3, .4);
    const c1 = T(g, 634, 1254, 'Na^{+}- & H_{2}O-Ausscheidung ↑', { size: 22, weight: 600 }); A.fade(c1, S('f6') - .1, .4);
    const c2 = G(g); T(c2, 634, 1290, 'K^{+}-Verlust ↑', { size: 23, weight: 700, fill: C.red }); T(c2, 634, 1314, 'Schleife & Thiazid → Hypokaliämie', { size: 16, font: F.mono, fill: C.ink2 }); A.fade(c2, WX('f6', 'Kaliumverlust'), .4);
    const c3 = G(g); T(c3, 634, 1352, 'Volumen ↓ → Renin ↑ → RAAS ↑', { size: 23, weight: 700, fill: C.orange }); T(c3, 634, 1376, 'reflektorische Gegenregulation', { size: 16, font: F.mono, fill: C.ink2 }); A.fade(c3, WX('f7', 'Volumenverlust'), .4);
  }
});

// ======================= TAFEL 08: COMBINATIONS I =======================
function Card(p, y, h, letter, title) {
  const g = G(p);
  el('rect', { x: 64, y, width: 952, height: h, fill: 'rgba(243,238,227,.9)', stroke: C.ink, 'stroke-width': 2 }, g);
  el('rect', { x: 64, y, width: 952, height: 44, fill: C.ink }, g);
  el('rect', { x: 64, y, width: 50, height: 44, fill: C.rust }, g);
  T(g, 89, y + 33, letter, { size: 28, weight: 700, anchor: 'middle', fill: C.paper });
  T(g, 128, y + 31, title, { size: 22, weight: 700, fill: C.paper, ls: 1 });
  return g;
}
defScene({
  segs: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6'], title: 'KOMBINATIONEN I', sub: 'Synergie vs. duale RAS-Blockade',
  build(g, A) {
    const tIn = E('f7') + .15;
    // ---- card A
    const cA = Card(g, 272, 560, 'A', 'RAS-BLOCKER + THIAZID');
    A.fade(cA, tIn + .2, .5);
    const nA = G(g);
    const b = (x, y, w, txt, sub, col, o = {}) => NodeBox(nA, x, y, w, 58, txt, Object.assign({ sub, bar: col, size: 22 }, o));
    const th = b(84, 340, 186, 'Thiazid', 'Diuretikum', C.blue, { color: C.blue });
    const nl = b(300, 340, 200, 'Na^{+}/H₂O-Verlust', 'Natriurese', C.na);
    const vl = b(530, 340, 170, 'Volumen ↓', 'RR ↓', C.blue);
    const rn = b(530, 470, 170, 'Renin ↑', 'reflektorisch', C.orange);
    const ag = b(300, 470, 200, 'Ang II ↑ · Aldo ↑', 'RAAS aktiviert', C.rust);
    const gr = b(84, 470, 186, 'RR wieder ↑', 'Gegenregulation', C.rust);
    const arA = G(g);
    Arrow(arA, 'M270 369 L298 369', { sw: 2 }); Arrow(arA, 'M500 369 L528 369', { sw: 2 });
    Arrow(arA, 'M615 398 L615 468', { sw: 2, color: C.orange }); Arrow(arA, 'M530 499 L502 499', { sw: 2, color: C.orange }); Arrow(arA, 'M300 499 L272 499', { sw: 2, color: C.orange });
    A.fade(arA, S('g2') - .2, .4);
    A.fade(th, WX('g1', 'Diuretika'), .4);
    [nl, vl].forEach((n, i) => A.fade(n, WX('g2', 'Diuretikum') + i * .15, .3));
    [rn, ag, gr].forEach((n, i) => A.fade(n, WX('g2', 'RAAS') + i * .2, .3));
    // RAS blocker tag + inhibition onto Ang II
    const rb = DrugTag(g, 300, 586, '3·4', 'RAS-Blocker', 'ACE-Hemmer / Sartan', { w: 250, h: 64 });
    const rbi = Inhib(g, 'M400 586 L400 532', { sw: 3.4, bar: 18 });
    const tGeg = WX('g2', 'Gegenregulation');
    A.slide(rb, WX('g1', 'RAS-Blocker'), .5, 0, 30); A.draw(rbi, WX('g2', 'blockiert'), .4, { fillAt: 0 });
    const xg = G(g); el('path', { d: 'M 92 474 L 262 524', stroke: C.blue, 'stroke-width': 4, 'stroke-linecap': 'round' }, xg); el('path', { d: 'M 92 524 L 262 474', stroke: C.blue, 'stroke-width': 4, 'stroke-linecap': 'round' }, xg);
    A.fade(xg, tGeg, .4, null, .4, .8);
    A.add(t => { gr.style.opacity = t >= tGeg ? (1 - .5 * sstep(P(t, tGeg, .5))).toFixed(3) : gr.style.opacity; });
    // potassium balance
    const kb = G(g); const pv = [858, 474], BL = 96;
    T(kb, pv[0], 358, 'KALIUM-BILANZ', { size: 18, font: F.mono, weight: 600, anchor: 'middle', ls: 2 });
    el('path', { d: `M ${pv[0] - 22} 604 L ${pv[0]} ${pv[1]} L ${pv[0] + 22} 604 Z`, fill: C.beigeD, stroke: C.ink, 'stroke-width': 2 }, kb);
    el('rect', { x: pv[0] - 62, y: 604, width: 124, height: 12, fill: C.ink }, kb);
    const beam = G(kb);
    el('rect', { x: pv[0] - BL - 8, y: pv[1] - 4, width: 2 * BL + 16, height: 8, fill: C.ink2, stroke: C.ink, 'stroke-width': 1 }, beam);
    const panL = G(beam), panR = G(beam);
    [[panL, -BL, 'Thiazid', 'K^{+} ↓', C.blue], [panR, BL, 'RAS-Blocker', 'K^{+} ↑', C.rust]].forEach(([pg, dx, nm, kk, col]) => {
      const ax = pv[0] + dx;
      el('line', { x1: ax, y1: pv[1], x2: ax - 28, y2: pv[1] + 56, stroke: C.ink, 'stroke-width': 1.2 }, pg);
      el('line', { x1: ax, y1: pv[1], x2: ax + 28, y2: pv[1] + 56, stroke: C.ink, 'stroke-width': 1.2 }, pg);
      el('path', { d: `M ${ax - 38} ${pv[1] + 56} Q ${ax} ${pv[1] + 80} ${ax + 38} ${pv[1] + 56}Z`, fill: C.beige, stroke: C.ink, 'stroke-width': 1.6 }, pg);
      T(pg, ax, pv[1] - 40, kk, { size: 26, weight: 700, anchor: 'middle', fill: col });
      T(pg, ax, pv[1] - 16, nm, { size: 15, font: F.mono, anchor: 'middle', fill: C.ink2 });
    });
    el('circle', { cx: pv[0], cy: pv[1], r: 6, fill: C.ink }, kb);
    A.fade(kb, WX('g2', 'Kaliumverlust') - .6, .5);
    const tK = WX('g2', 'Kaliumverlust');
    A.add(t => { const p = eIO(P(t, tK, 1.4)); const ang = lerp(-14, -4, p); beam.setAttribute('transform', `rotate(${ang} ${pv[0]} ${pv[1]})`); panL.setAttribute('transform', `rotate(${-ang} ${pv[0] - BL} ${pv[1]})`); panR.setAttribute('transform', `rotate(${-ang} ${pv[0] + BL} ${pv[1]})`); });
    const bal = T(g, pv[0], 652, 'teilweiser Ausgleich', { size: 19, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(bal, tK + 1.2, .4);
    // guideline evidence strip
    const ev = G(g);
    el('rect', { x: 84, y: 684, width: 912, height: 132, fill: C.greenL, stroke: C.green, 'stroke-width': 2 }, ev);
    el('rect', { x: 84, y: 684, width: 10, height: 132, fill: C.green }, ev);
    T(ev, 108, 716, 'EVIDENZ · LEITLINIE ESH 2023 / ESC 2024', { size: 18, font: F.mono, weight: 600, fill: C.green, ls: 1 });
    T(ev, 108, 752, 'Start meist als Zweifachkombination: RAS-Blocker +', { size: 23, weight: 600 });
    T(ev, 108, 782, 'Thiazid(-artiges) Diuretikum oder Kalziumantagonist', { size: 23, weight: 600 });
    T(ev, 108, 808, 'bevorzugt als Fixkombination (eine Tablette)', { size: 18, font: F.mono, fill: C.ink2 });
    A.fade(ev, S('g3'), .5);
    const sA = Stamp(g, 880, 294, 'EMPFOHLEN', C.green, { size: 22, w: 220, icon: 'check' });
    A.pop(sA, WX('g3', 'Leitlinien'), .45, 880, 294);
    // ---- card B
    const cB = Card(g, 850, 538, 'B', 'ACE-HEMMER + SARTAN · DUALE BLOCKADE');
    A.fade(cB, S('g4') - .3, .5);
    // double block diagram
    const db = G(g);
    const dbn = (x, y, txt, col) => NodeBox(db, x, y, 170, 52, txt, { bar: col, size: 22 });
    dbn(84, 916, 'Ang I', C.orange); dbn(84, 1016, 'Ang II', C.rust); dbn(84, 1116, 'AT₁', C.rust);
    Arrow(db, 'M140 968 L140 1014', { sw: 2 }); Arrow(db, 'M140 1068 L140 1114', { sw: 2 });
    Inhib(db, 'M300 991 L 148 991', { sw: 3, bar: 12 }); Inhib(db, 'M300 1142 L 256 1142', { sw: 3, bar: 12 });
    T(db, 306, 998, 'ACE-Hemmer', { size: 21, weight: 700, fill: C.blue }); T(db, 306, 1149, 'Sartan', { size: 21, weight: 700, fill: C.blue });
    A.fade(db, S('g4'), .5);
    // ONTARGET panel
    const ot = G(g);
    el('rect', { x: 440, y: 900, width: 516, height: 300, fill: 'rgba(243,238,227,.95)', stroke: C.ink, 'stroke-width': 1.5 }, ot);
    T(ot, 456, 930, 'ONTARGET · NEJM 2008', { size: 20, font: F.mono, weight: 600 });
    T(ot, 944, 930, 'n = 25.620', { size: 20, font: F.mono, weight: 600, anchor: 'end' });
    T(ot, 456, 962, 'Primärer Endpunkt¹ nach median 56 Monaten', { size: 17, font: F.mono, fill: C.ink2 });
    const bars = [['Ramipril', 16.5, C.ink2], ['Telmisartan', 16.7, C.ink2], ['Kombination', 16.3, C.blue]];
    const barG = G(ot);
    const bRects = bars.map(([nm, v, col], i) => { const y = 986 + i * 40; T(barG, 456, y + 22, nm, { size: 19 }); const r = el('rect', { x: 576, y, width: 0, height: 28, fill: col }, barG); T(barG, 944, y + 22, v.toFixed(1).replace('.', ',') + ' %', { size: 19, font: F.mono, anchor: 'end', weight: 600 }); return [r, v]; });
    T(ot, 456, 1132, '→ kein Zusatznutzen', { size: 24, weight: 700, fill: C.ink });
    T(ot, 456, 1160, '¹ CV-Tod, Infarkt, Schlaganfall, HI-Hospitalisierung', { size: 14, font: F.mono, fill: C.ink2 });
    T(ot, 456, 1184, '  (ONTARGET Investigators, NEJM 2008;358:1547)', { size: 14, font: F.mono, fill: C.ink2 });
    A.fade(ot, WX('g4', 'ONTARGET-Studie') - .2, .5);
    A.add(t => { const p = eIO(P(t, WX('g4', 'Patienten'), 1.2)); bRects.forEach(([r, v]) => r.setAttribute('width', (v / 18 * 270 * p).toFixed(1))); });
    // adverse events
    const ae = G(g);
    T(ae, 84, 1236, 'Unter der Kombination häufiger:', { size: 20, font: F.mono, fill: C.ink2 });
    const aes = [['Hyperkaliämie', 'Hyperkaliämie'], ['Hypotonie', 'Hypotonie'], ['Nierenfunktionsstörungen', 'Nierenfunktionsstörung']];
    aes.forEach(([w, txt], i) => { const ag2 = G(ae); el('rect', { x: 84 + i * 292, y: 1252, width: 280, height: 48, fill: 'rgba(250,232,226,.95)', stroke: C.red, 'stroke-width': 1.8 }, ag2); T(ag2, 98 + i * 292, 1284, txt + ' ↑', { size: 22, weight: 700, fill: C.red }); A.fade(ag2, WX('g5', w), .35); });
    A.fade(ae, S('g5'), .3);
    const al = G(g);
    T(al, 84, 1336, 'Ebenso nicht empfohlen: Aliskiren + ACE-Hemmer/Sartan', { size: 21, weight: 700 });
    T(al, 84, 1364, 'ALTITUDE 2012 abgebrochen · KI bei Diabetes oder eGFR < 60', { size: 17, font: F.mono, fill: C.ink2 });
    A.fade(al, WX('g6', 'Aliskiren'), .4);
    const sB = Stamp(g, 840, 872, 'NICHT EMPFOHLEN', C.red, { size: 22, w: 290, icon: 'cross' });
    A.pop(sB, WX('g6', 'empfohlen'), .45, 840, 872);
  }
});

// ======================= TAFEL 09: COMBINATIONS II =======================
defScene({
  segs: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7'], title: 'KOMBINATIONEN II', sub: 'MRA bei HFrEF · „Triple Whammy“',
  build(g, A) {
    const tIn = E('g6') + .15;
    // ---- card C
    const cC = Card(g, 272, 420, 'C', 'RAS-BLOCKER + MRA · HERZINSUFFIZIENZ (HFrEF)');
    A.fade(cC, tIn + .2, .5);
    // dilated LV section
    const lv = G(g); const lc = [196, 480];
    el('circle', { cx: lc[0], cy: lc[1], r: 104, fill: '#C9786A', stroke: C.ink, 'stroke-width': 2 }, lv);
    el('circle', { cx: lc[0], cy: lc[1], r: 104, fill: 'url(#hRust)', opacity: .3 }, lv);
    el('circle', { cx: lc[0], cy: lc[1], r: 84, fill: '#F3E5DE', stroke: C.ink, 'stroke-width': 1.6 }, lv);
    Dim(lv, lc[0] - 84, lc[1], lc[0] + 84, lc[1], 'dilatiert', { off: -10, size: 16 });
    T(lv, lc[0], 612, 'LV · reduzierte EF', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(lv, tIn + .5, .5);
    const evC = G(g);
    T(evC, 330, 350, 'EVIDENZ', { size: 17, font: F.mono, weight: 600, fill: C.green, ls: 2 });
    T(evC, 330, 386, 'RALES 1999 · Spironolacton', { size: 22, weight: 700 });
    T(evC, 330, 414, 'Gesamtmortalität −30 %', { size: 22, weight: 600, fill: C.green });
    T(evC, 330, 454, 'EMPHASIS-HF 2011 · Eplerenon', { size: 22, weight: 700 });
    T(evC, 330, 482, 'CV-Tod / HI-Klinik ↓', { size: 22, weight: 600, fill: C.green });
    const rr = G(evC); el('rect', { x: 330, y: 504, width: 260, height: 18, fill: C.ink4 }, rr); const rrb = el('rect', { x: 330, y: 504, width: 0, height: 18, fill: C.green }, rr); T(rr, 330, 546, 'relatives Risiko 0,70 (RALES)', { size: 15, font: F.mono, fill: C.ink2 });
    A.fade(evC, WX('h1', 'MRA') - .2, .5);
    A.add(t => rrb.setAttribute('width', (182 * eIO(P(t, WX('h1', 'Sterblichkeit'), 1))).toFixed(1)));
    // potassium gauge
    const kg = G(g); const kc = [850, 520], kr = 110;
    const kArc = (v0, v1, col) => { const a0 = 180 + (v0 - 3) / 4 * 180, a1 = 180 + (v1 - 3) / 4 * 180; const p0 = pol(kc[0], kc[1], a0, kr), p1 = pol(kc[0], kc[1], a1, kr); el('path', { d: `M ${p0[0]} ${p0[1]} A ${kr} ${kr} 0 0 1 ${p1[0]} ${p1[1]}`, fill: 'none', stroke: col, 'stroke-width': 18 }, kg); };
    kArc(3, 3.5, C.blueL); kArc(3.5, 5.0, C.green); kArc(5.0, 5.5, C.orange); kArc(5.5, 7, C.red);
    for (let v = 3; v <= 7; v += .5) { const a = 180 + (v - 3) / 4 * 180; const q0 = pol(kc[0], kc[1], a, kr - 14), q1 = pol(kc[0], kc[1], a, kr + 12); el('line', { x1: q0[0], y1: q0[1], x2: q1[0], y2: q1[1], stroke: C.ink, 'stroke-width': v % 1 ? 1 : 2 }, kg); if (v % 1 === 0) { const q = pol(kc[0], kc[1], a, kr + 30); T(kg, q[0], q[1] + 6, String(v), { size: 16, font: F.mono, anchor: 'middle' }); } }
    const kn = G(kg); el('line', { x1: kc[0], y1: kc[1], x2: kc[0] + kr - 24, y2: kc[1], stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }, kn); el('circle', { cx: kc[0], cy: kc[1], r: 8, fill: C.ink }, kg);
    T(kg, kc[0], kc[1] + 40, 'Serum-K^{+} (mmol/l)', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    T(kg, kc[0], kc[1] + 70, 'K^{+} & Kreatinin kontrollieren', { size: 20, weight: 700, anchor: 'middle', fill: C.orange });
    T(kg, kc[0], kc[1] + 96, 'Normbereich 3,5–5,0 mmol/l', { size: 15, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(kg, S('h2') - .2, .5);
    A.add(t => { const p = eIO(P(t, WX('h2', 'Kalium'), 1.6)); const v = lerp(4.2, 5.3, p) + .06 * Math.sin(t * 3) * p; const a = 180 + (v - 3) / 4 * 180; kn.setAttribute('transform', `rotate(${a} ${kc[0]} ${kc[1]})`); });
    const sC = Stamp(g, 860, 294, 'PROGNOSTISCH', C.green, { size: 21, w: 240, icon: 'check' });
    A.pop(sC, WX('h1', 'Sterblichkeit'), .45, 860, 294);
    // ---- card D: triple whammy
    const cD = Card(g, 710, 678, 'D', '„TRIPLE WHAMMY“ · RAS-BLOCKER + DIURETIKUM + NSAR');
    A.fade(cD, S('h3') - .3, .5);
    const gl = G(g); const GC = [540, 990];
    // afferent / efferent tubes with variable widths
    const affD = `M 84 ${GC[1]} L ${GC[0] - 100} ${GC[1]}`, effD = `M ${GC[0] + 100} ${GC[1]} L 996 ${GC[1]}`;
    const aOut = el('path', { d: affD, stroke: C.ink, fill: 'none' }, gl), aWall = el('path', { d: affD, stroke: '#F1D0C3', fill: 'none' }, gl), aLum = el('path', { d: affD, stroke: '#D27F6E', fill: 'none' }, gl);
    const eOut = el('path', { d: effD, stroke: C.ink, fill: 'none' }, gl), eWall = el('path', { d: effD, stroke: '#F1D0C3', fill: 'none' }, gl), eLum = el('path', { d: effD, stroke: '#D27F6E', fill: 'none' }, gl);
    el('circle', { cx: GC[0], cy: GC[1], r: 112, fill: '#EAD9BF', stroke: C.ink, 'stroke-width': 2.2 }, gl);
    el('circle', { cx: GC[0], cy: GC[1], r: 100, fill: C.urine, stroke: C.ink, 'stroke-width': 1.4 }, gl);
    const R = RNG(31);
    for (let i = 0; i < 10; i++) { const q = pol(GC[0], GC[1], i * 36, 30 + R() * 30); const rot = R() * 180; el('ellipse', { cx: q[0], cy: q[1], rx: 30, ry: 15, fill: 'none', stroke: C.ink, 'stroke-width': 12, transform: `rotate(${rot} ${q[0]} ${q[1]})` }, gl); el('ellipse', { cx: q[0], cy: q[1], rx: 30, ry: 15, fill: 'none', stroke: '#D8897A', 'stroke-width': 8.5, transform: `rotate(${rot} ${q[0]} ${q[1]})` }, gl); }
    // primary urine outflow
    const gfrA = Arrow(gl, `M ${GC[0]} ${GC[1] + 112} L ${GC[0]} ${GC[1] + 190}`, { sw: 10, color: C.ochre, len: 24, w: 14 });
    T(gl, GC[0] + 22, GC[1] + 172, 'GFR', { size: 24, weight: 700 });
    T(gl, 96, GC[1] - 52, 'Vas afferens', { size: 20, font: F.mono }); T(gl, 950, GC[1] - 52, 'Vas efferens', { size: 20, font: F.mono, anchor: 'end' });
    A.fade(gl, S('h3') - .1, .5);
    // blood cells in afferent (volume)
    const rbcs = []; for (let i = 0; i < 9; i++) rbcs.push(el('ellipse', { rx: 9, ry: 5.5, fill: '#A84A3B', stroke: C.rustD, 'stroke-width': .6 }, gl));
    // pressure gauge
    const pgG = G(g); const pg = Gauge(pgG, GC[0] + 230, GC[1] + 150, 46);
    T(pgG, GC[0] + 230, GC[1] + 226, 'Filtrationsdruck', { size: 16, font: F.mono, anchor: 'middle', fill: C.ink2 });
    A.fade(pgG, S('h3') + .3, .4);
    // modifiers
    const tN = WX('h4', 'Prostaglandine'), tAff = WX('h4', 'Arteriole'), tR = WX('h5', 'RAS-Blocker'), tD = WX('h5', 'Diuretikum'), tF = WX('h6', 'Filtrationsdruck');
    const m1 = G(g); el('rect', { x: 84, y: 830, width: 320, height: 82, fill: 'rgba(250,232,226,.95)', stroke: C.red, 'stroke-width': 1.8 }, m1);
    T(m1, 98, 862, 'NSAR (Ibuprofen, Diclofenac)', { size: 19, weight: 700, fill: C.red }); T(m1, 98, 890, 'Prostaglandine ↓ → Vas afferens eng', { size: 14, font: F.mono, fill: C.ink2 });
    A.slide(m1, S('h3') + .4, .5, 0, -20);
    const m2 = G(g); el('rect', { x: 636, y: 830, width: 320, height: 82, fill: 'rgba(221,231,238,.95)', stroke: C.blue, 'stroke-width': 1.8 }, m2);
    T(m2, 650, 862, 'RAS-Blocker', { size: 19, weight: 700, fill: C.blue }); T(m2, 650, 890, 'Ang-II-Wirkung ↓ → V. efferens weit', { size: 14, font: F.mono, fill: C.ink2 });
    A.slide(m2, tR, .5, 0, -20);
    const m3 = G(g); el('rect', { x: 84, y: 1100, width: 340, height: 82, fill: 'rgba(221,231,238,.95)', stroke: C.blue, 'stroke-width': 1.8 }, m3);
    T(m3, 98, 1132, 'Diuretikum', { size: 19, weight: 700, fill: C.blue }); T(m3, 98, 1160, 'Volumen ↓ → weniger Zufluss', { size: 16, font: F.mono, fill: C.ink2 });
    A.slide(m3, tD, .5, 0, 20);
    A.add(t => {
      const pa = eIO(P(t, tAff - .3, 1.2)), pe = eIO(P(t, tR + .2, 1.2)), pv = eIO(P(t, tD + .2, 1.2));
      const aw = lerp(64, 34, pa), al2 = lerp(36, 12, pa), ew = lerp(46, 72, pe), el2 = lerp(18, 44, pe);
      aOut.setAttribute('stroke-width', aw + 4); aWall.setAttribute('stroke-width', aw); aLum.setAttribute('stroke-width', al2);
      eOut.setAttribute('stroke-width', ew + 4); eWall.setAttribute('stroke-width', ew); eLum.setAttribute('stroke-width', el2);
      rbcs.forEach((r, i) => { const u = ((t * .22 + i / 9) % 1); const vis = i < Math.round(lerp(9, 4, pv)); r.setAttribute('cx', 90 + u * (GC[0] - 200)); r.setAttribute('cy', GC[1] + ((i % 3) - 1) * al2 * .25); r.setAttribute('ry', Math.min(5.5, al2 * .3)); r.style.opacity = vis ? Math.min(1, u * 6, (1 - u) * 6) : 0; });
      const pdrop = Math.max(pa * .35 + pe * .3 + pv * .2, eIO(P(t, tF, 1)) * .95);
      pg.needle.setAttribute('transform', `rotate(${lerp(-60, -205, pdrop)})`);
      gfrA.style.opacity = 1 - .75 * pdrop;
    });
    const ak = Stamp(g, 770, 1268, 'AKUTES NIERENVERSAGEN', C.red, { size: 21, w: 330, rot: -3 });
    A.pop(ak, WX('h7', 'Nierenversagen'), .45, 770, 1268);
    const gd = T(g, GC[0] + 82, GC[1] + 172, '↓↓', { size: 28, weight: 700, fill: C.red }); A.fade(gd, tF + .4, .4);
    const ev = G(g);
    T(ev, 84, 1316, 'EVIDENZ · Lapi et al., BMJ 2013', { size: 18, font: F.mono, weight: 600, fill: C.red });
    T(ev, 84, 1346, 'Dreifachtherapie: AKI-Rate ↑ (RR 1,31),', { size: 20, weight: 600 });
    T(ev, 84, 1372, 'in den ersten 30 Tagen am höchsten (RR 1,82)', { size: 20, weight: 600 });
    A.fade(ev, S('h7'), .4);
    const sD = Stamp(g, 860, 732, 'VERMEIDEN', C.red, { size: 21, w: 210, icon: 'warn' });
    A.pop(sD, WX('h7', 'Triple'), .45, 860, 732);
  }
});

// ======================= TAFEL 10: OVERVIEW TABLE =======================
defScene({
  segs: ['i1', 'i2'], title: 'ÜBERSICHT · WIRKPROFILE', sub: 'Hemmstellen 1–8 im Vergleich',
  build(g, A) {
    const tIn = E('h7') + .15;
    const cols = [[64, 50, '#'], [114, 270, 'Klasse · Beispiel'], [384, 196, 'Angriff'], [580, 94, 'Renin*'], [674, 94, 'Ang II'], [768, 94, 'Aldo'], [862, 94, 'K^{+}']];
    const tb = G(g);
    el('rect', { x: 64, y: 276, width: 892, height: 56, fill: C.ink }, tb);
    cols.forEach(([x, w, h]) => T(tb, x + (x >= 580 ? w / 2 : 12), 312, h, { size: 21, weight: 700, fill: C.paper, anchor: x >= 580 ? 'middle' : 'start' }));
    A.fade(tb, tIn + .2, .4);
    const rows = [
      ['1', 'Betablocker', 'Bisoprolol', 'β₁ (JG-Zellen)', '↓', '↓', '↓', '–'],
      ['2', 'Renin-Hemmer', 'Aliskiren', 'Renin', '↓', '↓', '↓', '↑'],
      ['3', 'ACE-Hemmer', 'Ramipril', 'ACE', '↑', '↓', '↓', '↑'],
      ['4', 'Sartane', 'Candesartan', 'AT₁-Rezeptor', '↑', '↑', '↓', '↑'],
      ['5', 'MRA', 'Spironolacton', 'MR', '↑', '↑', '↑', '↑'],
      ['6', 'Schleifendiuretika', 'Furosemid', 'NKCC2 (TAL)', '↑', '↑', '↑', '↓'],
      ['7', 'Thiazide', 'HCT', 'NCC (DCT)', '↑', '↑', '↑', '↓'],
      ['8', 'K^{+}-sparend', 'Amilorid', 'ENaC (SR)', '↑', '↑', '↑', '↑'],
    ];
    const RH = 98;
    rows.forEach((r, i) => {
      const y = 332 + i * RH; const rg = G(g);
      el('rect', { x: 64, y, width: 892, height: RH, fill: i % 2 ? 'rgba(230,211,179,.35)' : 'rgba(243,238,227,.9)', stroke: C.ink, 'stroke-width': 1 }, rg);
      cols.slice(1).forEach(([x]) => el('line', { x1: x, y1: y, x2: x, y2: y + RH, stroke: C.ink, 'stroke-width': .8 }, rg));
      Badge(rg, 89, y + RH / 2, r[0], { r: 17, fill: C.blue });
      T(rg, 126, y + 42, r[1], { size: 26, weight: 700, fill: C.blue });
      T(rg, 126, y + 72, r[2], { size: 18, font: F.mono, fill: C.ink2 });
      T(rg, 396, y + 58, r[3], { size: 22, weight: 600 });
      r.slice(4).forEach((v, k) => { const [x, w] = cols[3 + k]; T(rg, x + w / 2, y + 66, v, { size: 40, weight: 700, anchor: 'middle', fill: v === '↑' ? C.rust : (v === '↓' ? C.blue : C.ink3) }); });
      A.slide(rg, S('i1') + .2 + i * .28, .4, 30, 0);
    });
    const ft = G(g);
    T(ft, 64, 1144, '* Plasma-Renin-Aktivität. Aliskiren: Renin-Konzentration ↑, Aktivität ↓.', { size: 16, font: F.mono, fill: C.ink2 });
    T(ft, 64, 1168, 'Pfeile = typische Richtung; individuell variabel. ACE-Hemmer zusätzlich: Bradykinin ↑.', { size: 16, font: F.mono, fill: C.ink2 });
    A.fade(ft, S('i1') + 2.4, .5);
    const ds = G(g);
    el('rect', { x: 64, y: 1196, width: 892, height: 192, fill: 'rgba(250,232,226,.95)', stroke: C.red, 'stroke-width': 2.4 }, ds);
    el('rect', { x: 64, y: 1196, width: 12, height: 192, fill: C.red }, ds);
    T(ds, 94, 1234, 'WICHTIG', { size: 22, font: F.mono, weight: 600, fill: C.red, ls: 3 });
    T(ds, 94, 1272, 'Keine Therapieempfehlung. Medikamente nie eigenmächtig', { size: 25, weight: 600 });
    T(ds, 94, 1304, 'absetzen, kombinieren oder dosieren – Rücksprache mit', { size: 25, weight: 600 });
    T(ds, 94, 1336, 'Ärztin/Arzt oder Apotheke.', { size: 25, weight: 600 });
    T(ds, 94, 1370, 'Quellen: ESH 2023 · ESC 2024 · ONTARGET 2008 · ALTITUDE 2012 · RALES 1999 · EMPHASIS-HF 2011 · Lapi BMJ 2013', { size: 13, font: F.mono, fill: C.ink2 });
    A.fade(ds, S('i2'), .5);
  }
});
