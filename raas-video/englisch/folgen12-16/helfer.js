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
