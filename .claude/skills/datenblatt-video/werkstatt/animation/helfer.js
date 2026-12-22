// ---- gemeinsame Helfer der Folgen 12–16 ----
window.CELLS = window.CELLS || [];
const WL = '#FBF8F1';
const mono = (p, x, y, s, o = {}) => T(p, x, y, s, { size: 22, font: F.mono, fill: C.ink2, anchor: 'middle', ...o });
const lab = (p, x, y, s, o = {}) => T(p, x, y, s, { size: 34, weight: 700, anchor: 'middle', ...o });
const wr = (g, f) => { const q = G(g); f(q); return q; };                         // Gruppe, die auftreten darf
const zeig2 = (A, g, t, f, ton = 'pop', laut = .6, o = {}) => auf(A, wr(g, f), t, ton, laut, o);
const kasten = (p, x, y, w, h, o = {}) => el('rect', { x, y, width: w, height: h, rx: 12, fill: WL, stroke: C.ink, 'stroke-width': 3, ...o }, p);
const EMol = (p, x, y, r = 16) => TMol(p, x, y, r, { fill: C.ochre, label: 'E' });
const Kreuz = (p, x, y, r, col = C.red, sw = 9) => el('path', { d: `M${x - r},${y - r} L${x + r},${y + r} M${x + r},${y - r} L${x - r},${y + r}`, stroke: col, 'stroke-width': sw, 'stroke-linecap': 'round', fill: 'none' }, p);
function Quellen(g, A, t0, arr) { const q = G(g); Box(q, 60, 662, 960, 262, { title: 'SOURCES (SELECTION)', th: 36, tsize: 20 }); arr.forEach((s, i) => T(q, 82, 740 + i * 46, s, { size: 23, font: F.mono, fill: C.ink2 })); A.fade(q, t0, .4); }
function Arzt(p, x, y, s = 1) { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }); Person(g, 0, 0, 1, C.green); el('path', { d: 'M-18,10 q0,26 18,26 q18,0 18,-26', fill: 'none', stroke: WL, 'stroke-width': 4 }, g); return g; }
// Waage: Drehpunkt (0,0), set(Grad): + = rechts unten; .L/.R = Schalen, Inhalt um (0,0) = Schalenboden
function BalkenWaage(p, x, y, s = 1, arm = 210) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), k = { stroke: C.ink, 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' };
  el('path', { d: 'M0,0 V210 M-90,214 H90', ...k, 'stroke-width': 9 }, g);
  const b = el('path', { d: `M${-arm},0 H${arm}`, ...k, 'stroke-width': 10 }, g); el('circle', { cx: 0, cy: 0, r: 14, fill: C.ochre, stroke: C.ink, 'stroke-width': 4 }, g);
  const sch = () => { const q = G(g); el('path', { d: 'M0,0 L-80,120 M0,0 L80,120', ...k, 'stroke-width': 3 }, q); el('path', { d: 'M-92,120 H92 Q70,150 0,150 Q-70,150 -92,120 Z', fill: C.beige, stroke: C.ink, 'stroke-width': 4 }, q); const i = G(q, { transform: 'translate(0,118)' }); return [q, i]; };
  const [l, L] = sch(), [r, R] = sch();
  g.L = L; g.R = R; g.set = a => { const u = a * Math.PI / 180, cx = arm * Math.cos(u), cy = arm * Math.sin(u); b.setAttribute('transform', `rotate(${a.toFixed(2)})`); l.setAttribute('transform', `translate(${(-cx).toFixed(1)},${(-cy).toFixed(1)})`); r.setAttribute('transform', `translate(${cx.toFixed(1)},${cy.toFixed(1)})`); };
  g.set(0); return g;
}

// ---- zusätzliche Helfer der Folgen 17–25 (kurze Schreibweise) ----
let AA, GG; const los = (g, A) => { AA = A; GG = g; };                               // am Anfang jeder Tafel: los(g, A)
const z = (t, f, ton = 'pop', laut = .7, o) => zeig2(AA, GG, t, f, ton, laut, o);    // Gruppe zeichnen und auftreten lassen
const bx = (t, y, h, title, o = {}) => z(t, p => { Box(p, o.x || 60, y, o.w || 960, h, { title, th: 44, tsize: 24, ...o }); if (o.s) T(p, (o.x || 60) + (o.w || 960) - 20, y + 76, o.s, { size: 20, font: F.mono, anchor: 'end', fill: C.ink3 }); }, 'whoosh', .5);
const lb = (t, x, y, s, size = 44, fill = C.ink, ton = 'tick', laut = .6) => z(t, p => lab(p, x, y, s, { size, fill }), ton, laut);
const li = (p, x, y, s, size = 44, fill = C.ink) => T(p, x, y, s, { size, weight: 700, fill });
const pf = (p, d, o = {}) => Arrow(p, d, { sw: 8, len: 26, w: 13, ...o });
const bal = (x, w, y0, y1, c, t, d = .8) => { riseBar(AA, GG, x, w, y0, y1, c, t, d); sfx(t + .05, 'rise', .7); };
const kv = (pts, c, t, d = .9, sw = 9, dash) => { const q = el('path', { d: crPath(pts), fill: 'none', stroke: c, 'stroke-width': sw, 'stroke-linecap': 'round' }, GG); AA.draw(q, t, d); return q; };
const ax = (p, x, y0, y1, x2) => el('path', { d: `M${x},${y0} V${y1} H${x2}`, fill: 'none', stroke: C.ink, 'stroke-width': 4 }, p);
const huepf = (q, f) => { AA.add(t => q.setAttribute('transform', f(t))); return q; };
const frage = (p, x, y, s = 150, c = C.rust) => T(p, x, y, '?', { size: s, weight: 700, anchor: 'middle', fill: c, halo: 8, haloColor: C.paper });
const Blitz = (p, x, y, s = 1) => el('path', { d: 'M8,-60 L-30,10 H-4 L-14,60 L32,-14 H4 Z', transform: `translate(${x},${y}) scale(${s})`, fill: C.ochre, stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }, p);
const NeinKreis = (p, x, y, r) => { el('circle', { cx: x, cy: y, r, fill: 'none', stroke: C.red, 'stroke-width': r * .16 }, p); el('path', { d: `M${x - r * .7},${y - r * .7} L${x + r * .7},${y + r * .7}`, stroke: C.red, 'stroke-width': r * .16 }, p); };
const REIHE = (p, n, x, y, dx, s, c) => { for (let i = 0; i < n; i++) Person(p, x + i * dx, y, s, typeof c === 'function' ? c(i) : c); };
// Bein von vorn mit Oberschenkelmuskel; .mus = drei Muskelbäuche
function Bein(p, x, y, s = 1, col = C.rosa) { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), o = { stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' };
  el('path', { d: 'M-82,-220 Q-96,-90 -56,10 Q-50,40 -56,70 Q-66,130 -34,220 L-40,250 H48 L34,220 Q62,130 52,70 Q48,40 54,10 Q90,-90 82,-220 Z', fill: C.beige, ...o }, g);
  g.mus = ['M-66,-206 Q-82,-90 -40,-6 Q-24,-60 -22,-206 Z', 'M-16,-206 Q-24,-80 0,2 Q24,-80 16,-206 Z', 'M66,-206 Q82,-90 40,-6 Q24,-60 22,-206 Z'].map(d => el('path', { d, fill: col, ...o }, g));
  el('ellipse', { cx: 0, cy: 34, rx: 28, ry: 24, fill: WL, ...o }, g); return g; }
// Läufer, Ursprung = Boden; set(Phase)
function Laeufer(p, x, y, s = 1, col = C.ink2) { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), l = { stroke: col, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, a = el('path', { ...l, 'stroke-width': 22, opacity: .55, d: 'M0,0' }, g), b = el('path', { ...l, 'stroke-width': 24, d: 'M0,0' }, g); el('path', { d: 'M0,-108 L14,-186', ...l, 'stroke-width': 34 }, g); el('circle', { cx: 28, cy: -226, r: 24, fill: col }, g); const c = el('path', { ...l, 'stroke-width': 15, d: 'M0,0' }, g), e = el('path', { ...l, 'stroke-width': 15, opacity: .55, d: 'M0,0' }, g);
  const bein = u => { const h = .62 * Math.sin(u), k = h - .25 - .75 * Math.max(0, Math.cos(u)), K = [58 * Math.sin(h), -108 + 58 * Math.cos(h)], F = [K[0] + 58 * Math.sin(k), K[1] + 54 * Math.cos(k)]; return `M0,-108 L${K[0].toFixed(1)},${K[1].toFixed(1)} L${F[0].toFixed(1)},${F[1].toFixed(1)} l16,0`; }, arm = u => { const h = .7 * Math.sin(u), E = [14 + 42 * Math.sin(h), -178 + 42 * Math.cos(h)]; return `M14,-178 L${E[0].toFixed(1)},${E[1].toFixed(1)} L${(E[0] + 34).toFixed(1)},${(E[1] - 22).toFixed(1)}`; };
  g.set = u => { b.setAttribute('d', bein(u)); a.setAttribute('d', bein(u + Math.PI)); c.setAttribute('d', arm(u + Math.PI)); e.setAttribute('d', arm(u)); }; g.set(.8); return g; }
const Laufend = (p, x, y, s, c, v = 9) => { const q = Laeufer(p, x, y, s, c); AA.add(t => q.set(t * v)); return q; };
// Eistonne mit Person; Mitte = Tonne
function Eistonne(p, x, y, s = 1, mensch = true) { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), o = { stroke: C.ink, 'stroke-width': 5, 'stroke-linejoin': 'round' };
  if (mensch) { el('circle', { cx: 0, cy: -150, r: 42, fill: C.beige, ...o }, g); el('path', { d: 'M-84,-40 Q-80,-100 -26,-104 H26 Q80,-100 84,-40 Z', fill: C.beige, ...o }, g); el('path', { d: 'M-14,-138 q14,-10 28,0 M-20,-158 h12 M8,-158 h12', fill: 'none', stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }, g); }
  el('path', { d: 'M-150,-56 H150 L128,130 Q126,146 108,146 H-108 Q-126,146 -128,130 Z', fill: C.h2o || C.blueL, ...o }, g); el('path', { d: 'M-139,30 H139 M-132,92 H132', stroke: C.ink, 'stroke-width': 4 }, g);
  el('ellipse', { cx: 0, cy: -56, rx: 150, ry: 20, fill: C.blueL, ...o }, g); if (mensch) el('path', { d: 'M-84,-52 Q-80,-84 -60,-94 H60 Q80,-84 84,-52 Z', fill: C.beige }, g);
  g.eis = [[-112, -66, 10], [112, -64, -12], [-70, -42, -8], [66, -44, 14], [0, -38, 4]].map(([a, b, w]) => el('rect', { x: a - 19, y: b - 17, width: 38, height: 34, rx: 6, fill: WL, stroke: C.ink, 'stroke-width': 3.5, transform: `rotate(${w},${a},${b})` }, g)); return g; }
const Flocke = (p, x, y, r = 40, c = C.blue) => { const q = G(p, { transform: `translate(${x},${y})` }); for (let i = 0; i < 6; i++) el('path', { d: `M0,0 V${-r} M0,${-r * .6} l${-r * .24},${-r * .24} M0,${-r * .6} l${r * .24},${-r * .24}`, stroke: c, 'stroke-width': r * .13, 'stroke-linecap': 'round', transform: `rotate(${i * 60})` }, q); return q; };
// Muskelfaser (liegend), Mitte
function Faser(p, x, y, w = 420, h = 110, col = C.rosa) { const g = G(p, { transform: `translate(${x},${y})` }); el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: h * .42, fill: col, stroke: C.ink, 'stroke-width': 4 }, g); for (let a = -w / 2 + h * .45; a < w / 2 - h * .3; a += 26) el('path', { d: `M${a},${-h / 2 + 8} V${h / 2 - 8}`, stroke: C.rosaD, 'stroke-width': 5, opacity: .7 }, g); return g; }
const Stammzelle = (p, x, y, r = 30, c = C.greenL) => { el('ellipse', { cx: x, cy: y, rx: r * 1.35, ry: r, fill: c, stroke: C.ink, 'stroke-width': 4 }, p); el('circle', { cx: x, cy: y, r: r * .45, fill: C.green, stroke: C.ink, 'stroke-width': 3 }, p); };
// Schalter mTOR: an = 0..1
function Schalter(p, x, y, s = 1, name = 'mTOR') { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }); el('rect', { x: -100, y: -50, width: 200, height: 100, rx: 50, fill: C.ink4, stroke: C.ink, 'stroke-width': 5 }, g); const f = el('rect', { x: -100, y: -50, width: 200, height: 100, rx: 50, fill: C.green, stroke: C.ink, 'stroke-width': 5, opacity: 0 }, g), k = el('circle', { cx: -50, cy: 0, r: 38, fill: WL, stroke: C.ink, 'stroke-width': 5 }, g); lab(g, 0, 104, name, { size: 46 }); g.set = a => { f.setAttribute('opacity', a.toFixed(2)); k.setAttribute('cx', (-50 + 100 * a).toFixed(1)); }; return g; }
const Glas = (p, x, y, s = 1, c = C.ochre) => { const q = G(p, { transform: `translate(${x},${y}) scale(${s})` }), o = { stroke: C.ink, 'stroke-width': 5, 'stroke-linejoin': 'round' }; el('path', { d: 'M46,-34 h30 q22,0 22,22 v34 q0,22 -22,22 h-30', fill: 'none', stroke: C.ink, 'stroke-width': 13 }, q); el('path', { d: 'M-54,-70 H54 V80 H-54 Z', fill: c, ...o }, q); el('path', { d: 'M-26,-30 V56 M0,-30 V56 M26,-30 V56', stroke: C.ink, 'stroke-width': 4, opacity: .35 }, q); el('path', { d: 'M-62,-62 q-10,-34 22,-36 q8,-26 38,-16 q28,-20 42,8 q34,2 22,44 Z', fill: WL, ...o }, q); return q; };
// Männchen-Kopf mit Haar (0..1)
function Kopf(p, x, y, s = 1, haar = 1) { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` }), o = { stroke: C.ink, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }; el('path', { d: 'M-34,70 V112 Q-96,122 -110,170 H110 Q96,122 34,112 V70', fill: C.beige, ...o }, g); el('path', { d: 'M-74,-20 Q-74,-104 0,-104 Q74,-104 74,-20 Q74,84 0,92 Q-74,84 -74,-20 Z', fill: C.beige, ...o }, g); el('path', { d: 'M-34,0 h14 M20,0 h14 M-18,46 q18,8 36,0', fill: 'none', ...o }, g); if (haar) el('path', { d: 'M-80,4 Q-92,-46 -66,-64 M80,4 Q92,-46 66,-64', fill: 'none', stroke: C.ink2, 'stroke-width': 20, 'stroke-linecap': 'round' }, g); [-30, -10, 12, 32].forEach((a, i) => el('path', { d: `M${a},-104 q${i % 2 ? 8 : -8},-16 0,-26`, fill: 'none', stroke: C.ink2, 'stroke-width': 5, 'stroke-linecap': 'round' }, g)); return g; }
const Lupe = (p, x, y, r = 60) => { el('circle', { cx: x, cy: y, r, fill: 'none', stroke: C.ink, 'stroke-width': r * .2 }, p); el('path', { d: `M${x + r * .74},${y + r * .74} L${x + r * 1.5},${y + r * 1.5}`, stroke: C.ink, 'stroke-width': r * .3, 'stroke-linecap': 'round' }, p); };
const Uhr = (p, x, y, r = 60, a = 90) => { el('circle', { cx: x, cy: y, r, fill: WL, stroke: C.ink, 'stroke-width': 6 }, p); for (let i = 0; i < 12; i++) { const w = i * Math.PI / 6; el('path', { d: `M${x + r * .82 * Math.sin(w)},${y - r * .82 * Math.cos(w)} L${x + r * .92 * Math.sin(w)},${y - r * .92 * Math.cos(w)}`, stroke: C.ink, 'stroke-width': 4 }, p); } const w = a * Math.PI / 180; el('path', { d: `M${x},${y} V${y - r * .72} M${x},${y} L${x + r * .5 * Math.sin(w)},${y - r * .5 * Math.cos(w)}`, stroke: C.ink, 'stroke-width': 7, 'stroke-linecap': 'round' }, p); };
const Maus = (p, x, y, s = 1) => { const q = G(p, { transform: `translate(${x},${y}) scale(${s})` }), o = { stroke: C.ink, 'stroke-width': 4 }; el('path', { d: 'M70,20 q50,10 60,-30', fill: 'none', stroke: C.rosaD, 'stroke-width': 8, 'stroke-linecap': 'round' }, q); el('path', { d: 'M-90,14 Q-60,-36 0,-34 Q80,-30 78,30 H-60 Q-84,30 -90,14 Z', fill: C.ink4, ...o }, q); el('circle', { cx: -34, cy: -34, r: 19, fill: C.rosaL, ...o }, q); el('circle', { cx: -58, cy: 2, r: 5, fill: C.ink }, q); return q; };
// Merke-Karte: Zeilen [{t, bild(p,y), k, kc, u}] ab y = 176
function MerkKarte(titel, zl, id, o = {}) { const n = zl.length, h = o.h || 760, y0 = 110, dh = (h - 66) / n; z(S(id) - .25, p => Card(p, 70, y0, 940, h, titel, { th: 66, tsize: 36 }), 'stamp', .8);
  zl.forEach((r, i) => { const y = y0 + 66 + dh * (i + .5); if (i) { const l = el('line', { x1: 110, y1: y - dh / 2, x2: 970, y2: y - dh / 2, stroke: C.ink4, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, GG); AA.fade(l, S(id), .25); } z(r.t, p => { r.bild(p, y); const ls = r.k.split('\n'); ls.forEach((s, j) => T(p, 340, y + 20 + (j - (ls.length - 1) / 2) * 62 - (r.u ? 16 : 0), s, { size: r.gr || 58, weight: 700, fill: r.kc || C.ink })); if (r.u) T(p, 342, y + 48 + (ls.length - 1) * 31, r.u, { size: 25, font: F.mono, fill: C.ink2 }); }, r.ton || 'stamp', .8); });
}
