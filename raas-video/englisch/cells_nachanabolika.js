// Folge 9 (English): After steroids. Zeiten auf dem Takt (148 bpm).
window.HOOK = { l1: '!{AFTER} STEROIDS?', l2: 'Does your testosterone come back?' };
window.CTA = { head: 'YOUR OPINION COUNTS', l1: 'Mind slower than', l2: 'the level? !{↓ Comments}' };
window.KW = {
  phys: /^(testosterone|brain|testicles|testicle|sperm|hormone|hormones|androgens|signal|signals|body|system|production|mental|health)$/,
  drug: /^(steroids|outside|Outside|stopping|withdrawal|restart)$/,
  warn: /^(hardly|any|down|shrink|quiet|gap|little|incomplete|low|depressive|missing|not|longer)$/,
  evid: /^(LH|FSH|percent|641|link|survey|doctor|guideline|normal|Remember|clinic|comments)$/ };
// =============== Folge 09 · Nach Anabolika (nach den Bögen der deutschen Folge neu gezeichnet, gleich englisch) ===============
window.CELLS = window.CELLS || [];
window.FLASH = [];
const WHITE = '#FBF8F1';
const zeig = (g, A, t, x, y, fn, snd = 'pop', vol = .6) => { const k = G(g); fn(k); A.pop(k, t, .32, x, y); if (snd) sfx(t + .05, snd, vol); return k; };
const blend = (g, A, t, fn, snd, vol = .5) => { const k = G(g); fn(k); A.fade(k, t, .32); if (snd) sfx(t + .05, snd, vol); return k; };
// Hoden im Querschnitt, schematisch: Hülle, Samenkanälchen, Leydig-Zellen (g.leydig, dimmbar), Nebenhoden. s = 1: etwa 330 × 250
function HodenQuer(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M96,-128 C172,-128 206,-60 204,4 C202,72 168,128 104,130 C92,130 90,112 102,106 C146,92 168,52 168,2 C168,-48 142,-86 92,-100 C80,-108 82,-126 96,-128Z', fill: C.beige, stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  el('ellipse', { cx: 0, cy: 0, rx: 162, ry: 124, fill: C.rosaL, stroke: C.ink, 'stroke-width': 4.5 }, g);
  [[-104, -30], [-40, -82], [36, -82], [102, -36], [-32, -8], [40, -8], [-104, 40], [104, 38], [-42, 70], [34, 76]].forEach(([cx, cy]) => {
    el('circle', { cx, cy, r: 33, fill: C.rosa, stroke: C.ink, 'stroke-width': 2.6 }, g); el('circle', { cx, cy, r: 11, fill: WHITE, stroke: C.rosaD, 'stroke-width': 2.5 }, g); });
  g.leydig = G(g);
  [[-70, -52], [-2, -50], [70, -56], [-70, 6], [4, 34], [74, 6], [-74, 76], [70, 78]].forEach(([cx, cy]) => [[-8, 4], [8, 4], [0, -9]].forEach(([dx, dy]) => el('circle', { cx: cx + dx, cy: cy + dy, r: 8, fill: C.ochre, stroke: C.ink, 'stroke-width': 1.8 }, g.leydig)));
  return g;
}
// Senkrechte Anzeige ohne Zahlen: grüne Normzone, gelbe Zone, g.set(0..1)
function Pegel(p, x, y0, y1, o = {}) {
  const g = G(p), h = y1 - y0, w = o.w || 56, ok = o.ok || [.62, .86], z = (a, b, f) => el('rect', { x: x - w / 2, y: y1 - b * h, width: w, height: (b - a) * h, fill: f }, g);
  el('rect', { x: x - w / 2, y: y0, width: w, height: h, rx: 14, fill: WHITE }, g);
  z(ok[0], ok[1], C.greenL); if (o.low) z(o.low[0], o.low[1], C.ochreL);
  ok.forEach(k => el('line', { x1: x - w / 2, y1: y1 - k * h, x2: x + w / 2, y2: y1 - k * h, stroke: C.green, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, g));
  const f = el('rect', { x: x - w * .24, width: w * .48, rx: 6, fill: o.col || C.rust, stroke: C.ink, 'stroke-width': 2 }, g);
  el('rect', { x: x - w / 2, y: y0, width: w, height: h, rx: 14, fill: 'none', stroke: C.ink, 'stroke-width': 4 }, g);
  g.set = v => { const hh = Math.max(4, (h - 14) * v); f.setAttribute('y', (y1 - 7 - hh).toFixed(1)); f.setAttribute('height', hh.toFixed(1)); };
  g.set(o.v || 0); return g;
}
function Kippschalter(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  T(g, -34, -52, 'ON', { size: 22, font: F.mono, weight: 600, anchor: 'middle', fill: C.green }); T(g, 36, -52, 'OFF', { size: 22, font: F.mono, weight: 600, anchor: 'middle', fill: C.red });
  el('rect', { x: -72, y: -38, width: 144, height: 76, rx: 16, fill: WHITE, stroke: C.ink, 'stroke-width': 4 }, g);
  el('rect', { x: -50, y: -15, width: 100, height: 30, rx: 15, fill: C.ink4, stroke: C.ink, 'stroke-width': 3 }, g);
  const k = el('circle', { cx: -34, cy: 0, r: 22, fill: C.green, stroke: C.ink, 'stroke-width': 3.5 }, g);
  g.set = v => { k.setAttribute('cx', (-34 + 68 * v).toFixed(1)); k.setAttribute('fill', v > .5 ? C.red : C.green); }; return g;
}
// Waagrechter 100-%-Balken; g.set(k) füllt bis zum Anteil
function AnteilBalken(p, x, y, w, h, anteil, col, rest) {
  const g = G(p); el('rect', { x, y, width: w, height: h, fill: WHITE }, g); g.rest = el('rect', { x: x + w * anteil, y, width: w * (1 - anteil), height: h, fill: rest || WHITE, opacity: 0 }, g);
  const f = el('rect', { x, y, width: 0, height: h, fill: col }, g); el('rect', { x, y, width: w, height: h, fill: 'none', stroke: C.ink, 'stroke-width': 4 }, g);
  g.set = k => f.setAttribute('width', (w * anteil * k).toFixed(1)); return g;
}
const teil = (g, A, pfad, n, tempo, an, mach) => { const q = samplePath(pfad, 120), e = []; for (let i = 0; i < n; i++) e.push(mach(g)); A.add(t => e.forEach((o, i) => { const v = an(t), u = ((t * tempo + i / n) % 1 + 1) % 1, r = q[Math.min(q.length - 1, Math.floor(u * (q.length - 1)))]; const x = Array.isArray(r) ? r[0] : r.x, y = Array.isArray(r) ? r[1] : r.y; o.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); o.setAttribute('opacity', (v * Math.min(1, u * 8, (1 - u) * 8)).toFixed(2)); })); };

// ---------------- A1: Hook ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'AFTER STOPPING', build(g, A) {
  section(0, 0, 'AFTER STOPPING');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  const po = G(g);
  T(po, 78, 190, 'AFTER STEROIDS', { size: 92, weight: 700, ls: 3 }); T(po, 82, 240, 'Does your testosterone come back?', { size: 33, font: F.serif, italic: true, fill: C.ink2 });
  T(po, 1000, 110, 'DATA SHEET 09', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 }); el('line', { x1: 78, y1: 264, x2: 1000, y2: 264, stroke: C.ink, 'stroke-width': 3 }, po); A.fade(po, S('h2') + .2, .4);
  const tH = W('h1', 'hardly') - .3, tJ = W('h2', 'years') - .2, dim = t => eIO(P(t, tH - .3, .9));
  const ho = HodenQuer(g, 262, 590, 1.18);
  T(g, 262, 790, 'Testicle', { size: 38, weight: 700, anchor: 'middle' }); T(g, 262, 826, 'cross-section · schematic', { size: 23, font: F.mono, anchor: 'middle', fill: C.ink2 });
  el('path', { d: 'M344,522 L386,392 L404,392', fill: 'none', stroke: C.ink2, 'stroke-width': 2.4 }, g); T(g, 412, 402, 'Leydig cells', { size: 31, weight: 700 });
  const ge = T(g, 412, 436, 'dimmed', { size: 24, font: F.mono, fill: C.red }); A.fade(ge, tH, .3);
  A.add(t => ho.leydig.setAttribute('opacity', (1 - .78 * dim(t)).toFixed(2)));
  T(g, 700, 322, 'your own', { size: 28, font: F.mono, anchor: 'middle', fill: C.ink2 }); T(g, 700, 360, 'testosterone', { size: 34, weight: 700, anchor: 'middle', fill: C.rust });
  const pe = Pegel(g, 700, 384, 800, { v: .74, w: 62 }); A.add(t => pe.set(lerp(.74, .07, dim(t)))); T(g, 742, 500, 'normal', { size: 24, font: F.mono, fill: C.green });
  zeig(g, A, tH + .25, 860, 700, k => { Trend(k, 790, 700, -1, C.red, 1.7); T(k, 826, 718, 'hardly any', { size: 44, weight: 700, fill: C.red }); }, 'rise', .7);
  zeig(g, A, tJ - .25, 920, 390, k => Calendar(k, 920, 390, 1.1, '?', 'years'), 'tick');
  popStamp(A, Stamp(g, 770, 868, 'FOR SOME: YEARS', C.red, { size: 42, w: 440, rot: -5 }), tJ + .1, 770, 868);
  shot(0, 0, 0, 480, 560, 1.1, { d: .01 });
  shot(S('h2') - .2, 0, 0, 540, 480, 1.0, { d: .6 });
}});

// ---------------- A2: Regelkreis ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'THE CONTROL LOOP', build(g, A) {
  section(S('a1') - .3, 1, '01 · THE CONTROL LOOP');
  const t0 = S('a1') - .25, tB = W('a1', 'brain') - .25, tL = W('a1', 'LH') - .2, tF = W('a1', 'FSH') - .2, tT = W('a1', 'testicles') - .3, tO = S('a2') - .1, tG = W('a2', 'enough') - .2, tD = W('a2', 'turns') - .15, tQ = W('a3', 'quiet') - .2, tN = W('a3', 'testosterone') - .2, tS = W('a3', 'sperm') - .2, tK = W('a3', 'shrink') - .2;
  const zu = t => sstep(P(t, tD, .7)), an = t0 => t => sstep(P(t, t0, .4)) * (1 - zu(t));
  T(g, 74, 138, 'BRAIN → TESTICLES · FEEDBACK', { size: 38, weight: 700, ls: 1 }); T(g, 1004, 136, 'schematic', { size: 22, font: F.mono, anchor: 'end', fill: C.ink3 });
  zeig(g, A, tB, 290, 260, k => { iconBrain(k, 290, 255, 1.2); T(k, 290, 370, 'Brain', { size: 36, weight: 700, anchor: 'middle' }); T(k, 290, 400, 'hypothalamus · pituitary', { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 }); });
  const sig = G(g), ar = [[230, tL, 'LH', 148], [350, tF, 'FSH', 436]].map(([x, t, s, lx]) => { const a = Arrow(sig, `M${x},420 L${x},640`, { color: C.ochre, sw: 5, len: 22, w: 11 }); A.draw(a, t, .5); const k = G(sig); Token(k, lx, 520, s, { size: 34 }); A.pop(k, t, .3, lx, 520); sfx(t + .05, 'tick', .6);
    teil(sig, A, a.path, 3, .8, an(t + .4), q => el('circle', { r: 9, fill: C.ochreL, stroke: C.ink, 'stroke-width': 2 }, q)); return a; });
  A.add(t => sig.setAttribute('opacity', (1 - .68 * zu(t)).toFixed(2)));
  const hw = G(g), ho = HodenQuer(hw, 0, 0, 1); A.fade(hw, tT, .3); sfx(tT, 'pop', .6);
  A.add(t => { hw.setAttribute('transform', `translate(280,742) scale(${(.62 - .13 * eIO(P(t, tK, .9))).toFixed(3)})`); ho.leydig.setAttribute('opacity', (1 - .78 * sstep(P(t, tQ, .6))).toFixed(2)); });
  blend(g, A, tT, k => T(k, 280, 876, 'Testicles', { size: 36, weight: 700, anchor: 'middle' }));
  const rp = 'M424,740 C540,660 540,380 400,282', ra = Arrow(g, rp, { color: C.rust, sw: 5, len: 22, w: 11 }); A.draw(ra, tT + .3, .7);
  teil(g, A, ra.path, 3, .45, t => sstep(P(t, tT + 1, .4)) * (1 - .8 * zu(t)), q => TMol(q, 0, 0, 14));
  blend(g, A, tT + .5, k => { T(k, 526, 520, 'testosterone', { size: 28, weight: 700, fill: C.rust }); T(k, 526, 550, 'reports back', { size: 21, font: F.mono, fill: C.ink2 }); });
  blend(g, A, tO, k => { Box(k, 700, 420, 320, 214, { title: 'IN THE BLOOD', th: 40, tsize: 23 }); T(k, 860, 616, 'outside androgens', { size: 32, weight: 700, anchor: 'middle', fill: C.blue }); }, 'whoosh');
  const mo = [[742, 500], [800, 548], [850, 492], [908, 545], [962, 498], [975, 565], [746, 572]].map(([x, y], i) => [TMol(g, x, y, 17, { fill: C.blue }), x, y, i]);
  mo.forEach(([m, , , i], n) => A.fade(m, tO + .15 + n * .06, .2)); A.add(t => mo.forEach(([m, x, y, i]) => m.setAttribute('transform', `translate(${(x + 7 * Math.sin(t * 1.3 + i)).toFixed(1)},${(y + 6 * Math.cos(t * 1.6 + i * 2)).toFixed(1)})`)));
  A.draw(Arrow(g, 'M860,416 C850,270 640,205 416,236', { color: C.blue, sw: 5, len: 22, w: 11 }), tG - .3, .5);
  zeig(g, A, tG, 735, 205, k => Tag(k, 735, 205, 'ENOUGH HORMONE!', { size: 31, fill: C.blue }), 'stamp', .7);
  zeig(g, A, tD, 118, 620, k => { Trend(k, 118, 590, -1, C.red, 1.4); T(k, 118, 656, 'turned', { size: 30, weight: 700, anchor: 'middle', fill: C.red }); T(k, 118, 688, 'down', { size: 30, weight: 700, anchor: 'middle', fill: C.red }); }, 'rise');
  zeig(g, A, tQ, 470, 806, k => T(k, 476, 816, 'quiet', { size: 36, weight: 700, anchor: 'middle', fill: C.red }), 'tick');
  blend(g, A, tQ, k => Box(k, 700, 662, 320, 236, { title: 'WITHOUT THE SIGNAL', th: 40, tsize: 23 }), 'whoosh');
  [[tN, 'testosterone', 746], [tS, 'sperm', 804], [tK, 'size', 862]].forEach(([t, s, y]) => zeig(g, A, t, 850, y, k => { Trend(k, 742, y - 8, -1, C.red, 1.2); T(k, 778, y + 4, s, { size: 34, weight: 700 }); }, 'tick'));
  shot(S('a1') - .25, 1, 0, 540, 480, 1.0, { d: .8 });
  shot(S('a2') - .2, 1, 0, 560, 440, 1.03, { d: .7 }); shot(S('a3') - .2, 1, 0, 540, 520, 1.03, { d: .7 });
}});

// ---------------- B1: Lücke ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'THE GAP', build(g, A) {
  section(S('b1') - .3, 2, '02 · THE GAP');
  const t0 = S('b1') - .25, tW = W('b1', 'disappears') - .3, tE = W('b1', 'own') - .2, tD = W('b1', 'turned') - .15, tG = W('b2', 'gap') - .25, tM = W('b3', 'months') - .3, tJ = W('b3', 'years') - .25, tU = W('b3', 'incomplete') - .3;
  blend(g, A, t0, k => { Box(k, 60, 96, 960, 474, { title: 'HORMONES IN THE BLOOD AFTER STOPPING', th: 42, tsize: 24 }); T(k, 1004, 172, 'schematic', { size: 21, font: F.mono, anchor: 'end', fill: C.ink3 });
    el('rect', { x: 122, y: 236, width: 880, height: 84, fill: C.greenL, opacity: .75 }, k); [236, 320].forEach(y => el('line', { x1: 122, y1: y, x2: 1002, y2: y, stroke: C.green, 'stroke-width': 2.4, 'stroke-dasharray': '10 7' }, k)); T(k, 134, 286, 'normal range', { size: 23, font: F.mono, fill: C.green });
    el('path', { d: 'M122,156 L122,526 L1002,526', fill: 'none', stroke: C.ink, 'stroke-width': 3.5 }, k); T(k, 1002, 556, 'Time →', { size: 23, font: F.mono, anchor: 'end', fill: C.ink2 });
    el('line', { x1: 352, y1: 156, x2: 352, y2: 526, stroke: C.ink3, 'stroke-width': 2.4, 'stroke-dasharray': '9 8' }, k); T(k, 362, 172, 'stopping', { size: 24, font: F.mono, weight: 600 }); }, 'whoosh');
  const lk = G(g); el('path', { d: 'M404,320 C420,410 440,478 470,496 C560,490 640,400 716,320Z', fill: '#EBC9C1', stroke: C.red, 'stroke-width': 3, 'stroke-dasharray': '10 7' }, lk); A.fade(lk, tG, .3);
  const li = (d, col, t, dur, dash) => { const e = el('path', { d, fill: 'none', stroke: col, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g), L = e.getTotalLength();
    if (dash) { e.setAttribute('stroke-dasharray', '14 12'); A.fade(e, t, .5); } else { e.setAttribute('stroke-dasharray', L.toFixed(0)); A.add(q => { const k = eIO(P(q, t, dur)); e.style.display = k > 0 ? '' : 'none'; e.setAttribute('stroke-dashoffset', (L * (1 - k)).toFixed(1)); }); } return e; };
  li('M122,204 L340,202 C400,202 400,330 424,420 C444,500 480,514 560,514 L1000,516', C.blue, t0 + .3, Math.max(.8, tW + .9 - t0));
  blend(g, A, t0 + .5, k => T(k, 134, 190, 'outside hormone', { size: 27, weight: 700, fill: C.blue }));
  li('M122,490 L470,490', C.rust, tE - .2, .7); blend(g, A, tE, k => T(k, 134, 430, 'your own testosterone', { size: 25, weight: 700, fill: C.rust }));
  zeig(g, A, tD, 200, 460, k => { Trend(k, 148, 460, -1, C.red, .8); T(k, 172, 470, 'turned down', { size: 25, weight: 700, fill: C.red }); }, 'rise');
  zeig(g, A, tG + .1, 530, 380, k => { T(k, 540, 376, 'GAP', { size: 48, weight: 700, anchor: 'middle', fill: C.red }); T(k, 540, 406, 'little', { size: 21, font: F.mono, anchor: 'middle', fill: C.red }); T(k, 540, 430, 'testosterone', { size: 21, font: F.mono, anchor: 'middle', fill: C.red }); }, 'stamp', .8);
  li('M470,490 C580,486 640,300 740,284 C820,274 880,272 950,270', C.rust, tM, .8); li('M470,490 C700,488 760,470 820,400 C860,346 900,306 950,304', C.rustD, tJ, .8); li('M470,490 C640,486 740,440 950,420', C.red, tU, .6, true);
  [[tM, 270, 1, C.rust], [tJ, 306, 2, C.rustD], [tU, 420, 3, C.red]].forEach(([t, y, n, f]) => zeig(g, A, t + .55, 976, y, k => Badge(k, 976, y, n, { r: 17, fill: f }), 'tick'));
  blend(g, A, tM - .3, k => Box(k, 60, 604, 960, 296, { title: 'RESTARTING YOUR OWN SYSTEM', th: 42, tsize: 24 }), 'whoosh');
  [[tM, 1, 'Months', 'back in the normal range', C.rust, 700], [tJ, 2, 'Years', 'only after a long time', C.rustD, 778], [tU, 3, 'Incomplete', 'stays below normal', C.red, 856]].forEach(([t, n, a, b, f, y]) => zeig(g, A, t, 540, y, k => { Badge(k, 112, y - 10, n, { r: 21, fill: f }); el('line', { x1: 150, y1: y - 10, x2: 250, y2: y - 10, stroke: f, 'stroke-width': 6, 'stroke-dasharray': n === 3 ? '14 12' : null, 'stroke-linecap': 'round' }, k); T(k, 280, y + 4, a, { size: 42, weight: 700, fill: f }); T(k, 560, y + 1, b, { size: 26, font: F.mono, fill: C.ink2 }); }, 'pop'));
  shot(t0 - .02, 0, 1, 540, 340, 1.05, { d: .8 }); shot(S('b3') - .25, 0, 1, 540, 500, 1.0, { d: .7 });
}});

// ---------------- B2: Klinik ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'WHAT STUDIES SHOW', build(g, A) {
  section(S('c1') - .3, 3, '03 · WHAT STUDIES SHOW');
  const t0 = S('c1') - .25, tM = W('c1', '641') - .2, tN = W('c1', 'normal') - .3, tP = W('c1', '48.2') - .25, tX = W('c2', 'not') - .2, tF = W('c2', 'follow-up') - .3, tU = W('c2', 'incomplete') - .2;
  blend(g, A, t0, k => { Box(k, 60, 96, 960, 420, { title: 'CLINIC COHORT · UNITED KINGDOM', th: 42, tsize: 24 }); StudyTag(k, 84, 178, 'Grant 2023 · Eur J Endocrinol', { size: 22 }); }, 'whoosh');
  zeig(g, A, tM, 220, 280, k => { T(k, 84, 306, '641', { size: 104, weight: 700 }); T(k, 256, 302, 'men', { size: 42, weight: 700 }); T(k, 86, 348, 'one clinic · men seeking help', { size: 24, font: F.mono, fill: C.ink2 }); });
  const n = txt(g, 1000, 296, '', { size: 100, weight: 700, anchor: 'end', fill: C.green }); A.fade(n, tP, .2); counter(A, n, tP, .9, 0, 48.2, v => v.toFixed(1) + '%');
  blend(g, A, tN, k => T(k, 1000, 346, 'hormones back to normal', { size: 29, weight: 700, anchor: 'end', fill: C.green }));
  const ba = AnteilBalken(g, 84, 388, 912, 66, .482, C.green, 'url(#hGrey)'); A.fade(ba, tN, .3); A.add(t => ba.set(eOut(P(t, tP, .9)))); A.fade(ba.rest, tP + .8, .3, null, .4, .6); sfx(tP + .05, 'rise', .7);
  blend(g, A, tP + .9, k => { T(k, 760, 436, '?', { size: 46, weight: 700, anchor: 'middle' }); T(k, 760, 492, 'the rest: open', { size: 24, font: F.mono, anchor: 'middle', fill: C.ink2 }); });
  blend(g, A, S('c2') - .2, k => Box(k, 60, 552, 960, 348, { title: 'WHAT THIS NUMBER DOESN’T SAY', th: 42, tsize: 24 }), 'whoosh');
  blend(g, A, S('c2'), k => T(k, 180, 676, 'The rest never recover', { size: 48, weight: 700, fill: C.ink3 }));
  zeig(g, A, tX, 122, 660, k => Mark(k, 122, 660, false, 1.1), 'stamp', .7); const st = el('line', { x1: 174, y1: 662, x2: 174, y2: 662, stroke: C.red, 'stroke-width': 6, 'stroke-linecap': 'round' }, g); A.add(t => { const k = eOut(P(t, tX + .1, .4)); st.style.display = k > 0 ? '' : 'none'; st.setAttribute('x2', (174 + 470 * k).toFixed(1)); });
  blend(g, A, tF, k => T(k, 88, 768, 'follow-up', { size: 27, font: F.mono, fill: C.ink2 }));
  const fl = el('line', { x1: 88, y1: 820, x2: 88, y2: 820, stroke: C.ink, 'stroke-width': 7, 'stroke-linecap': 'round' }, g); A.add(t => { const k = eOut(P(t, tF, .7)); fl.style.display = k > 0 ? '' : 'none'; fl.setAttribute('x2', (88 + 420 * k).toFixed(1)); });
  zeig(g, A, tU, 760, 800, k => { el('line', { x1: 540, y1: 820, x2: 960, y2: 820, stroke: C.ink3, 'stroke-width': 6, 'stroke-dasharray': '14 14', 'stroke-linecap': 'round' }, k); T(k, 750, 796, 'incomplete ?', { size: 40, weight: 700, anchor: 'middle', fill: C.red }); }, 'tick', .8);
  shot(t0 - .02, 1, 1, 540, 340, 1.05, { d: .8 }); shot(S('c2') - .25, 1, 1, 540, 640, 1.05, { d: .7 });
}});

// ---------------- C1: Kopenhagen ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'WHAT STUDIES SHOW · II', build(g, A) {
  const t0 = S('c3') - .25, tP = W('c3', '27.2') - .25, tL = W('c3', 'low') - .25, tJ = W('c3', 'years') - .3, tZ = W('c4', 'link') - .3, tB = W('c4', 'already') - .3, tU = W('c4', 'before') - .1;
  blend(g, A, t0, k => { Box(k, 60, 96, 960, 420, { title: 'EX-USERS · COPENHAGEN', th: 42, tsize: 24 }); StudyTag(k, 84, 178, 'Rasmussen 2016 · PLoS One · observational', { size: 22 }); }, 'whoosh');
  const n = txt(g, 84, 306, '', { size: 104, weight: 700, fill: C.red }); A.fade(n, tP, .2); counter(A, n, tP, .9, 0, 27.2, v => v.toFixed(1) + '%');
  blend(g, A, tP + .3, k => T(k, 420, 268, 'of ex-users:', { size: 34, weight: 700 })); blend(g, A, tL, k => T(k, 420, 308, 'low testosterone', { size: 38, weight: 700, fill: C.red }));
  const ba = AnteilBalken(g, 84, 340, 912, 66, .272, C.red); A.fade(ba, tP - .1, .3); A.add(t => ba.set(eOut(P(t, tP, .9)))); sfx(tP + .05, 'rise', .7);
  blend(g, A, tJ, k => { T(k, 86, 470, 'stopping', { size: 25, font: F.mono, weight: 600 }); T(k, 996, 470, 'years later: measured', { size: 25, font: F.mono, weight: 600, anchor: 'end' }); Arrow(k, 'M226,462 L640,462', { color: C.ink3, sw: 4, len: 18, w: 9 }); }, 'tick');
  const kast = (k, x, w, s, f) => { el('rect', { x, y: 636, width: w, height: 86, rx: 8, fill: WHITE, stroke: C.ink, 'stroke-width': 3.5 }, k); T(k, x + w / 2, 691, s, { size: 34, weight: 700, anchor: 'middle', fill: f }); };
  blend(g, A, S('c4') - .2, k => Box(k, 60, 552, 960, 348, { title: 'A LINK · NOT PROOF', th: 42, tsize: 24 }), 'whoosh');
  zeig(g, A, tZ - .1, 230, 680, k => kast(k, 84, 320, 'steroids back then', C.blue)); zeig(g, A, tZ + .15, 810, 680, k => kast(k, 622, 374, 'low testosterone today', C.red));
  blend(g, A, tZ + .35, k => { Arrow(k, 'M416,680 L608,680', { color: C.ink2, sw: 5, len: 20, w: 10, dash: '12 10' }); T(k, 510, 662, '?', { size: 56, weight: 700, anchor: 'middle', fill: C.red }); }, 'tick');
  blend(g, A, tB, k => { T(k, 88, 812, 'Already low before?', { size: 46, weight: 700 }); T(k, 90, 854, 'nobody measured it before use', { size: 25, font: F.mono, fill: C.ink2 }); });
  popStamp(A, Stamp(g, 840, 818, 'UNCLEAR', C.rust, { size: 46, w: 270, rot: -6 }), tU, 840, 818, .8);
  shot(t0 - .02, 0, 2, 540, 340, 1.05, { d: .8 }); shot(S('c4') - .25, 0, 2, 540, 640, 1.05, { d: .7 });
}});

// ---------------- C2: Wert normal? ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'NORMAL LEVEL, ALL GOOD?', build(g, A) {
  section(S('d1') - .3, 4, '04 · NORMAL LEVEL, ALL GOOD?');
  const t0 = S('d1') - .2, tN = W('d1', 'normal') - .3, tE = W('d1', 'everything') - .2, tP = W('d3', '29') - .25;
  blend(g, A, t0, k => { T(k, 84, 168, 'Normal level', { size: 58, weight: 700 }); T(k, 1000, 282, 'schematic', { size: 21, font: F.mono, anchor: 'end', fill: C.ink3 }); }, 'whoosh');
  blend(g, A, tE, k => T(k, 84, 236, '= fully recovered?', { size: 54, weight: 700, fill: C.rust })); popStamp(A, Stamp(g, 830, 184, 'MYTH', C.red, { size: 60, w: 260, rot: -7 }), tE + .5, 830, 184);
  const an = [[180, 'testosterone', tN, .74, C.green, .8], [420, 'sperm', W('d2', 'sperm') - .2, .46, C.ochre, 2.2], [660, 'testicle size', W('d2', 'size') - .3, .42, C.ochre, 2.2], [900, 'mental health', W('d2', 'mental') - .2, .34, C.ochre, 2.2]];
  an.forEach(([x, s, t, v, col, d], i) => { const pg = G(g), pe = Pegel(pg, x, 300, 590, { ok: [.62, .9], low: [.28, .62], col, w: 60 }); T(pg, x, 632, s, { size: 31, weight: 700, anchor: 'middle', fill: i ? C.ink : C.green }); A.pop(pg, t, .32, x, 450); sfx(t + .05, 'pop', .6); A.add(q => pe.set(.06 + (v - .06) * eOut(P(q, t + .1, d)))); });
  zeig(g, A, tN + .7, 254, 330, k => Mark(k, 254, 330, true, .75), 'chime', .6);
  blend(g, A, W('d2', 'slowly') - .4, k => Dim(k, 380, 668, 960, 668, 'sometimes slower', { size: 25, off: 30 }));
  blend(g, A, S('d3') - .2, k => Box(k, 60, 716, 960, 188, { title: 'SMALL SURVEY · WITHDRAWAL', th: 40, tsize: 23 }), 'whoosh');
  const n = txt(g, 84, 866, '', { size: 92, weight: 700, fill: C.red }); A.fade(n, tP, .2); counter(A, n, tP, .7, 0, 29, v => Math.round(v) + '%'); sfx(tP + .05, 'rise', .7);
  blend(g, A, W('d3', 'depressive') - .25, k => T(k, 304, 826, 'had a depressive episode', { size: 42, weight: 700 })); blend(g, A, tP + .4, k => StudyTag(k, 304, 868, 'Kanayama 2015 · small survey', { size: 21 }));
  shot(t0 - .05, 1, 2, 540, 420, 1.03, { d: .8 }); shot(S('d3') - .25, 1, 2, 540, 620, 1.04, { d: .7 });
}});

// ---------------- D1: Wissen endet ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'WHERE KNOWLEDGE ENDS', build(g, A) {
  section(S('e1') - .3, 5, '05 · WHERE KNOWLEDGE ENDS');
  const t0 = S('e1') - .25, tK = W('e1', 'hardly') - .2, tG = W('e1', 'guideline') - .4, tF = W('e1', 'missing') - .15, t2 = S('e2') - .2, tD = W('e2', 'doctor') - .25, tV = W('e2', 'values') - .3, R = RNG(9);
  blend(g, A, t0, k => { Box(k, 60, 96, 960, 420, { title: 'THE RESTART: HOW LONG?', th: 42, tsize: 24 }); el('path', { d: 'M100,176 L100,462 L640,462', fill: 'none', stroke: C.ink, 'stroke-width': 3.5 }, k); T(k, 114, 180, 'hormones', { size: 26, weight: 700 }); T(k, 640, 494, 'time since stopping →', { size: 22, font: F.mono, anchor: 'end', fill: C.ink2 }); }, 'whoosh');
  for (let i = 0; i < 20; i++) { const x = 140 + R() * 470, y = 278 + R() * 158, d = el('circle', { cx: x, cy: y, r: 10, fill: C.ochreL, stroke: C.ink, 'stroke-width': 2.4 }, g); A.pop(d, t0 + .3 + i * .05, .2, x, y); } sfx(t0 + .35, 'tick', .5);
  blend(g, A, tK, k => { T(k, 640, 206, 'no clear line', { size: 32, weight: 700, anchor: 'end', fill: C.red }); T(k, 640, 238, 'hardly studied systematically', { size: 22, font: F.mono, anchor: 'end', fill: C.ink2 }); });
  zeig(g, A, tG, 836, 250, k => { el('path', { d: 'M770,164 L872,164 L902,194 L902,336 L770,336Z', fill: WHITE, stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }, k); el('path', { d: 'M872,164 L872,194 L902,194', fill: 'none', stroke: C.ink, 'stroke-width': 3.5 }, k); [206, 232, 258, 284, 310].forEach(y => el('line', { x1: 786, y1: y, x2: 886, y2: y, stroke: C.ink4, 'stroke-width': 3.5, 'stroke-dasharray': '10 8' }, k)); T(k, 836, 288, '?', { size: 108, weight: 700, anchor: 'middle', fill: C.red }); T(k, 836, 454, 'a dedicated guideline', { size: 32, weight: 700, anchor: 'middle' }); T(k, 836, 486, 'for the restart', { size: 23, font: F.mono, anchor: 'middle', fill: C.ink2 }); });
  popStamp(A, Stamp(g, 836, 378, 'MISSING', C.red, { size: 46, w: 270, rot: -6 }), tF, 836, 378);
  blend(g, A, t2, k => { Box(k, 60, 552, 960, 348, { title: 'IF YOU HAVE SYMPTOMS', th: 42, tsize: 24 }); Person(k, 160, 726, 1.5); T(k, 160, 822, 'symptoms', { size: 26, font: F.mono, anchor: 'middle', fill: C.ink2 }); }, 'whoosh');
  zeig(g, A, t2 + .5, 480, 740, k => { const l = LabSheet(k, 290, 618, 380, [{ name: 'Testosterone', unit: '' }, { name: 'LH', unit: '' }, { name: 'FSH', unit: '' }], { title: 'VALUES', rh: 62, fs: 32, ux: 240, vx: 50 }); l.rows.forEach(r => { r.val.textContent = '?'; r.val.setAttribute('fill', C.red); }); });
  A.draw(Arrow(g, 'M690,740 L776,740', { color: C.green, sw: 7, len: 24, w: 12 }), tD - .2, .3);
  zeig(g, A, tD, 890, 740, k => { T(k, 892, 700, 'a doctor', { size: 42, weight: 700, anchor: 'middle', fill: C.green }); T(k, 892, 746, 'interprets', { size: 42, weight: 700, anchor: 'middle', fill: C.green }); Mark(k, 892, 812, true, 1.1); }, 'chime', .8);
  shot(t0 - .05, 0, 3, 540, 340, 1.05, { d: .8 }); shot(S('e2') - .25, 0, 3, 540, 640, 1.05, { d: .7 });
}});

// ---------------- D2: Merke ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'REMEMBER', build(g, A) {
  section(S('f1') - .3, 6, '06 · REMEMBER');
  const t0 = S('f1') - .2, tA = W('f1', 'switches') - .25, tN = W('f1', 'restart') - .3, tJ = W('f1', 'years') - .3;
  blend(g, A, t0, k => Card(k, 70, 100, 940, 790, 'REMEMBER · AFTER STOPPING', { th: 66, tsize: 36 })); sfx(W('f1', 'Remember') - .05, 'stamp', .8);
  zeig(g, A, tA, 450, 240, k => { Mark(k, 136, 238, false, 1.2); T(k, 200, 258, 'Own production: off', { size: 58, weight: 700, fill: C.red }); T(k, 202, 306, 'outside testosterone turns LH and FSH down', { size: 24, font: F.mono, fill: C.ink2 }); T(k, 202, 340, 'the testicles go quiet', { size: 24, font: F.mono, fill: C.red }); });
  const sw = G(g), ks = Kippschalter(sw, 890, 262, 1.05); A.fade(sw, t0 + .3, .3); A.add(t => ks.set(eIO(P(t, tA + .35, .3)))); sfx(tA + .5, 'tick', .9);
  blend(g, A, t0 + .3, k => [390, 640].forEach(y => el('line', { x1: 100, y1: y, x2: 980, y2: y, stroke: C.ink4, 'stroke-width': 2, 'stroke-dasharray': '8 6' }, k)));
  zeig(g, A, tN, 540, 500, k => { Mark(k, 136, 488, false, 1.2); T(k, 200, 508, 'Restart: months to years', { size: 58, weight: 700, fill: C.red }); T(k, 202, 556, 'normal level ≠ fully recovered', { size: 24, font: F.mono, fill: C.ink2 }); T(k, 202, 590, 'sometimes it stays incomplete', { size: 24, font: F.mono, fill: C.ink2 }); });
  blend(g, A, tN + .3, k => T(k, 106, 700, 'RESTART', { size: 28, font: F.mono, weight: 600, ls: 3 }));
  const ba = AnteilBalken(g, 106, 722, 800, 66, .8, C.ochre, 'url(#hGrey)'); A.fade(ba, tN + .3, .3); A.fade(ba.rest, tN + .5, .3, null, .4, .6); A.add(t => ba.set(P(t, tN + .4, 5)));
  blend(g, A, tJ, k => { T(k, 942, 776, '?', { size: 72, weight: 700, anchor: 'middle', fill: C.red }); T(k, 106, 846, 'can take years', { size: 42, weight: 700, fill: C.red }); }, 'chime', .8);
  shot(S('f1') - .25, 1, 3, 540, 490, 1.04, { d: .8 });
}});

// ---------------- E1: Quellen ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'SOURCES', build(g, A) {
  const t0 = S('f2') - .4;
  blend(g, A, t0, k => { T(k, 84, 142, 'DATENBLATT KÖRPER · EPISODE 09', { size: 26, font: F.mono, weight: 600, fill: C.rust, ls: 2 }); T(k, 84, 218, 'After steroids:', { size: 58, weight: 700 }); T(k, 84, 284, 'does your testosterone come back?', { size: 52, weight: 700 });
    Box(k, 60, 662, 960, 252, { title: 'SOURCES (SELECTION)', th: 36, tsize: 20 });
    ['Grant 2023 · Eur J Endocrinol (clinic cohort, 641 men)', 'Rasmussen 2016 · PLoS One (ex-users, Copenhagen)', 'Kanayama 2015 · Addiction (small survey)', 'Solanki 2023 · Endocr Connect · Rahnema 2014 · Bhasin 2018'].forEach((s, i) => T(k, 82, 734 + i * 39, s, { size: 24, font: F.mono, fill: C.ink2 })); T(k, 82, 890, 'Observational data = a link, not proof', { size: 24, font: F.mono, fill: C.red }); });
  shot(S('f2') - .45, 0, 4, 540, 521, 1.0, { d: .6 }); sfx(S('f2') - .45, 'whoosh', .8);
}});
