// ---------- core helpers ----------
const NS = 'http://www.w3.org/2000/svg';
const C = {
  paper: '#F3EEE3', paperD: '#E9E1D0', ink: '#231F1C', ink2: '#5A514A', ink3: '#8D8379', ink4: '#B9AFA3',
  rust: '#A3412A', rustD: '#7E2F1E', orange: '#D27A3C', ochre: '#C9973F', ochreL: '#E8CF95',
  beige: '#E6D3B3', beigeD: '#CDB48D', rosa: '#E2A797', rosaL: '#F2D3C8', rosaD: '#C77E6C',
  blue: '#2E5E82', blueL: '#A9C3D6', blueBg: '#DDE7EE', green: '#4E7A55', greenL: '#D3E2CF',
  red: '#B5382B', vein: '#6F88A3', veinL: '#C3CFDC',
  na: '#D27A3C', k: '#6E8B3D', cl: '#9A9385', h2o: '#7FA7C2', urine: '#F3E8C6', fat: '#F1E3BD'
};
const F = { cond: "'Plex Cond', sans-serif", mono: "'Plex Mono', monospace", serif: "'Plex Serif', serif" };

function el(tag, a, p) {
  const e = document.createElementNS(NS, tag);
  if (a) for (const k in a) if (a[k] !== null && a[k] !== undefined) e.setAttribute(k, a[k]);
  if (p) p.appendChild(e);
  return e;
}
const G = (p, a) => el('g', a || {}, p);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const eOut = t => { t = clamp(t); return 1 - Math.pow(1 - t, 3); };
const eIn = t => { t = clamp(t); return t * t * t; };
const eIO = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const P = (t, t0, d) => clamp((t - t0) / d);
// fixed pseudo random
function RNG(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
const pol = (cx, cy, deg, r) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
const pts = a => a.map(p => p.map(v => +v.toFixed(2)).join(',')).join(' ');

// ---------- text with markup: ^{sup} _{sub} !{accent} \n ----------
function T(p, x, y, str, o = {}) {
  const fs = o.size || 28, lh = o.lh || fs * 1.18;
  const t = el('text', {
    x, y, 'font-size': fs, 'font-family': o.font || F.cond, 'font-weight': o.weight || 400,
    fill: o.fill || C.ink, 'text-anchor': o.anchor || 'start', 'letter-spacing': o.ls,
    'font-style': o.italic ? 'italic' : null, opacity: o.opacity
  }, p);
  if (o.halo) { t.setAttribute('stroke', o.haloColor || C.paper); t.setAttribute('stroke-width', o.halo); t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke-linejoin', 'round'); }
  const lines = String(str).split('\n');
  lines.forEach((line, li) => {
    const parts = line.split(/(\^\{[^}]*\}|_\{[^}]*\}|!\{[^}]*\})/).filter(s => s !== '');
    let shift = 0, first = true;
    if (!parts.length) parts.push(' ');
    for (const part of parts) {
      let txt = part, size = fs, target = 0, accent = false;
      if (part.startsWith('^{')) { txt = part.slice(2, -1); size = fs * .62; target = -fs * .38; }
      else if (part.startsWith('_{')) { txt = part.slice(2, -1); size = fs * .62; target = fs * .2; }
      else if (part.startsWith('!{')) { txt = part.slice(2, -1); accent = true; }
      const a = { 'font-size': size };
      let dy = target - shift;
      if (first) { a.x = x; if (li > 0) dy += lh; first = false; }
      if (dy) a.dy = +dy.toFixed(2);
      if (accent) { a['font-weight'] = o.accentWeight || 600; a.fill = o.accent || C.rust; }
      const ts = el('tspan', a, t); ts.textContent = txt; shift = target;
    }
  });
  return t;
}

// ---------- defs: patterns, markers ----------
function makeDefs(svg) {
  const d = el('defs', {}, svg);
  const pat = (id, w, h, body, extra = {}) => { const p = el('pattern', Object.assign({ id, width: w, height: h, patternUnits: 'userSpaceOnUse' }, extra), d); body(p); return p; };
  const hatch = (id, col, sw, gap, ang) => pat(id, gap, gap, p => el('line', { x1: 0, y1: 0, x2: 0, y2: gap, stroke: col, 'stroke-width': sw }, p), { patternTransform: `rotate(${ang})` });
  hatch('hInk', C.ink, .7, 6, 45); hatch('hInkF', C.ink, .5, 4, 45); hatch('hInkR', C.ink, .7, 6, -45);
  hatch('hRust', C.rustD, .8, 5, 45); hatch('hBlue', C.blue, 1, 6, -45); hatch('hGrey', C.ink3, .8, 7, 45);
  hatch('hOrange', C.orange, 1, 6, 45); hatch('hRed', C.red, 1.2, 7, 45);
  pat('xInk', 8, 8, p => { el('path', { d: 'M0 0L8 8M8 0L0 8', stroke: C.ink, 'stroke-width': .5 }, p); });
  const r = RNG(11);
  pat('stip', 64, 64, p => { for (let i = 0; i < 150; i++) el('circle', { cx: (r() * 64).toFixed(1), cy: (r() * 64).toFixed(1), r: (.45 + r() * .65).toFixed(2), fill: C.ink }, p); });
  pat('stipL', 64, 64, p => { for (let i = 0; i < 60; i++) el('circle', { cx: (r() * 64).toFixed(1), cy: (r() * 64).toFixed(1), r: (.4 + r() * .5).toFixed(2), fill: C.ink }, p); });
  pat('fatP', 40, 40, p => { for (let i = 0; i < 9; i++) el('circle', { cx: (r() * 40).toFixed(1), cy: (r() * 40).toFixed(1), r: (4 + r() * 4).toFixed(1), fill: 'none', stroke: C.ochre, 'stroke-width': .7, opacity: .7 }, p); });
  pat('lipid', 14, 60, p => { // bilayer tile, vertical
    el('circle', { cx: 7, cy: 6, r: 5, fill: C.ochreL, stroke: C.ink, 'stroke-width': .8 }, p);
    el('circle', { cx: 7, cy: 54, r: 5, fill: C.ochreL, stroke: C.ink, 'stroke-width': .8 }, p);
    el('path', { d: 'M5 11 L5 27 M9 11 L9 27 M5 33 L5 49 M9 33 L9 49', stroke: C.ink2, 'stroke-width': .8 }, p);
  });
  // gradients
  const lg = (id, stops, x2 = 0, y2 = 1) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, d); stops.forEach(([o, c, op]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': op == null ? 1 : op }, g)); };
  lg('gShadeV', [[0, '#000', 0], [1, '#000', .18]]);
  lg('gTube', [[0, '#fff', .35], [.45, '#fff', 0], [1, '#000', .18]]);
  const rg = (id, stops) => { const g = el('radialGradient', { id, cx: .45, cy: .4, r: .65 }, d); stops.forEach(([o, c, op]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': op == null ? 1 : op }, g)); };
  rg('gBall', [[0, '#fff', .55], [.55, '#fff', 0], [1, '#000', .25]]);
  rg('gVig', [[.6, '#000', 0], [1, '#000', .14]]);
  return d;
}

// ---------- drawing primitives ----------
function arrowHead(p, x, y, ang, o = {}) {
  const L = o.len || 15, W = o.w || 5.5;
  const a = ang, ca = Math.cos(a), sa = Math.sin(a);
  const bx = x - L * ca, by = y - L * sa;
  return el('path', { d: `M${x},${y} L${bx + W * sa},${by - W * ca} L${bx + L * .25 * ca},${by + L * .25 * sa} L${bx - W * sa},${by + W * ca}Z`, fill: o.color || C.ink }, p);
}
// path with arrowhead at end (and optionally start). Returns group with .path
function Arrow(p, d, o = {}) {
  const g = G(p, { class: 'arrow' });
  const path = el('path', { d, fill: 'none', stroke: o.color || C.ink, 'stroke-width': o.sw || 2, 'stroke-dasharray': o.dash, 'stroke-linecap': 'round' }, g);
  const len = path.getTotalLength();
  const end = path.getPointAtLength(len), pre = path.getPointAtLength(Math.max(0, len - 3));
  const head = arrowHead(g, end.x, end.y, Math.atan2(end.y - pre.y, end.x - pre.x), o);
  let head2 = null;
  if (o.both) { const s = path.getPointAtLength(0), s2 = path.getPointAtLength(3); head2 = arrowHead(g, s.x, s.y, Math.atan2(s.y - s2.y, s.x - s2.x), o); }
  g.path = path; g.head = head; g.head2 = head2; g.len = len;
  return g;
}
// inhibition: line ending in a perpendicular bar
function Inhib(p, d, o = {}) {
  const g = G(p);
  const path = el('path', { d, fill: 'none', stroke: o.color || C.blue, 'stroke-width': o.sw || 4, 'stroke-linecap': 'round', 'stroke-dasharray': o.dash }, g);
  const len = path.getTotalLength();
  const e = path.getPointAtLength(len), q = path.getPointAtLength(Math.max(0, len - 3));
  const a = Math.atan2(e.y - q.y, e.x - q.x), bw = o.bar || 20;
  const bar = el('line', { x1: e.x - bw * Math.sin(a), y1: e.y + bw * Math.cos(a), x2: e.x + bw * Math.sin(a), y2: e.y - bw * Math.cos(a), stroke: o.color || C.blue, 'stroke-width': (o.sw || 4) * 1.6, 'stroke-linecap': 'round' }, g);
  g.path = path; g.bar = bar; g.len = len;
  return g;
}
// numbered badge
function Badge(p, x, y, n, o = {}) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const r = o.r || 19;
  el('circle', { r, fill: o.fill || C.ink, stroke: o.stroke || 'none', 'stroke-width': 2 }, g);
  T(g, 0, r * .36, String(n), { size: r * 1.05, weight: 600, fill: o.color || C.paper, anchor: 'middle', font: F.mono });
  return g;
}
// leader-line label: anchor (ax,ay) -> elbow -> label at (lx,ly)
function Callout(p, ax, ay, lx, ly, str, o = {}) {
  const g = G(p, { class: 'callout' });
  const right = o.anchor ? o.anchor === 'start' : lx >= ax;
  const shoulder = o.shoulder == null ? 24 : o.shoulder;
  const sx = right ? lx - 6 : lx + 6;
  const line = el('polyline', { points: pts([[ax, ay], [sx - (right ? shoulder : -shoulder), ly], [sx, ly]]), fill: 'none', stroke: o.color || C.ink, 'stroke-width': o.sw || 1.3 }, g);
  el('circle', { cx: ax, cy: ay, r: o.dot || 3.6, fill: o.color || C.ink }, g);
  const t = T(g, lx + (right ? 2 : -2), ly + (o.size || 26) * .34, str, Object.assign({ anchor: right ? 'start' : 'end', size: 26 }, o));
  g.line = line; g.text = t;
  return g;
}
// dimension line with ticks + centered label
function Dim(p, x1, y1, x2, y2, label, o = {}) {
  const g = G(p, { class: 'dim', opacity: o.opacity == null ? .85 : o.opacity });
  const a = Math.atan2(y2 - y1, x2 - x1), ex = 9;
  const nx = -Math.sin(a), ny = Math.cos(a);
  el('line', { x1, y1, x2, y2, stroke: C.ink2, 'stroke-width': 1 }, g);
  [[x1, y1], [x2, y2]].forEach(([x, y]) => el('line', { x1: x - ex * Math.cos(a + .8), y1: y - ex * Math.sin(a + .8), x2: x + ex * Math.cos(a + .8), y2: y + ex * Math.sin(a + .8), stroke: C.ink2, 'stroke-width': 1.4 }, g));
  const mx = (x1 + x2) / 2 + nx * (o.off || -10), my = (y1 + y2) / 2 + ny * (o.off || -10);
  const deg = a * 180 / Math.PI;
  const t = T(g, 0, 0, label, { size: o.size || 20, font: F.mono, fill: C.ink2, anchor: 'middle' });
  t.setAttribute('transform', `translate(${mx},${my}) rotate(${Math.abs(deg) > 90 ? deg + 180 : deg})`);
  return g;
}
// info box with header strip
function Box(p, x, y, w, h, o = {}) {
  const g = G(p, { class: 'box' });
  el('rect', { x, y, width: w, height: h, fill: o.fill || 'rgba(243,238,227,.92)', stroke: o.stroke || C.ink, 'stroke-width': o.sw || 1.6 }, g);
  if (o.title) {
    el('rect', { x, y, width: w, height: o.th || 40, fill: o.tfill || C.ink }, g);
    T(g, x + 14, y + (o.th || 40) * .69, o.title, { size: o.tsize || 22, weight: 600, fill: o.tcolor || C.paper, ls: 1.5, font: F.cond });
  }
  if (o.corner) { // small corner ticks
    [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([cx, cy]) => el('circle', { cx, cy, r: 3, fill: C.ink }, g));
  }
  return g;
}
// magnifier detail circle with leader to source
function Detail(p, sx, sy, sr, cx, cy, r, label, o = {}) {
  const g = G(p, { class: 'detail' });
  const a = Math.atan2(cy - sy, cx - sx);
  const t1 = a + Math.PI / 2, t2 = a - Math.PI / 2;
  const lines = el('path', { d: `M${sx + sr * Math.cos(t1)},${sy + sr * Math.sin(t1)} L${cx + r * Math.cos(t1)},${cy + r * Math.sin(t1)} M${sx + sr * Math.cos(t2)},${sy + sr * Math.sin(t2)} L${cx + r * Math.cos(t2)},${cy + r * Math.sin(t2)}`, stroke: C.ink2, 'stroke-width': 1.2, 'stroke-dasharray': '6 5', fill: 'none' }, g);
  const src = el('circle', { cx: sx, cy: sy, r: sr, fill: 'none', stroke: C.ink, 'stroke-width': 2 }, g);
  const bg = el('circle', { cx, cy, r, fill: o.fill || C.paper, stroke: 'none' }, g);
  const clipId = 'clip' + Math.random().toString(36).slice(2, 8);
  const cp = el('clipPath', { id: clipId }, g); el('circle', { cx, cy, r }, cp);
  const inner = G(g, { 'clip-path': `url(#${clipId})` });
  const ring = el('circle', { cx, cy, r, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, g);
  el('circle', { cx, cy, r: r + 7, fill: 'none', stroke: C.ink, 'stroke-width': .8 }, g);
  let lab = null;
  if (label) {
    const la = o.labAng == null ? -2.3 : o.labAng; const lx = cx + r * Math.cos(la), ly = cy + r * Math.sin(la);
    lab = G(g, { transform: `translate(${lx},${ly})` });
    el('rect', { x: -78, y: -20, width: 156, height: 36, fill: C.ink }, lab);
    T(lab, 0, 7, label, { size: 21, weight: 600, fill: C.paper, anchor: 'middle', ls: 1.5 });
  }
  g.inner = inner; g.lines = lines; g.src = src; g.ring = ring; g.lab = lab; g.bgc = bg;
  return g;
}
// ion / particle glyph
function Ion(p, x, y, kind, o = {}) {
  const map = { na: [C.na, 'Na', '+'], k: [C.k, 'K', '+'], cl: [C.cl, 'Cl', '–'], h2o: [C.h2o, 'H₂O', ''], ca: [C.ochre, 'Ca', '2+'] };
  const [col, lab, ch] = map[kind];
  const r = o.r || 13;
  const g = G(p, { transform: `translate(${x},${y})` });
  el('circle', { r, fill: col, stroke: C.ink, 'stroke-width': 1 }, g);
  el('circle', { r, fill: 'url(#gBall)' }, g);
  if (o.label !== false) T(g, 0, r * .36, lab + (ch ? '^{' + ch + '}' : ''), { size: r * (lab.length > 1 ? .9 : 1.05), weight: 600, anchor: 'middle', fill: '#fff' });
  return g;
}

// ---------- animation registry ----------
class Anim {
  constructor() { this.list = []; this.marks = []; }   // marks: was erscheint wann (nur für pruefen.js)
  mark(e, t0, d, t1 = null) { this.marks.push({ e, t0, d, t1 }); }
  add(fn) { this.list.push(fn); return fn; }
  run(t) { for (const f of this.list) f(t); }
  // fade element in at t0 (dur), optionally out at t1
  fade(e, t0, d = .5, t1 = null, d1 = .4, maxO = 1) { this.mark(e, t0, d, t1); this.add(t => { let o = sstep(P(t, t0, d)); if (t1 != null) o *= 1 - sstep(P(t, t1, d1)); e.style.opacity = (o * maxO).toFixed(3); e.style.display = o <= 0.001 ? 'none' : ''; }); return e; }
  // draw stroke(s) of element(s)
  draw(e, t0, d = 1, o = {}) {
    this.mark(e, t0, d);
    const paths = (e.tagName === 'g' ? [...e.querySelectorAll('path,line,polyline,circle,ellipse,rect,polygon')] : [e]).filter(x => x.getAttribute('stroke') && x.getAttribute('stroke') !== 'none');
    const lens = paths.map(x => { try { return x.getTotalLength(); } catch (err) { return 100; } });
    const fills = (e.tagName === 'g' ? [...e.querySelectorAll('*')] : [e]).filter(x => x.getAttribute('fill') && x.getAttribute('fill') !== 'none' && x.tagName !== 'g' && x.tagName !== 'tspan');
    this.add(t => {
      const pr = P(t, t0, d);
      const pe = o.ease ? o.ease(pr) : eIO(pr);
      paths.forEach((x, i) => { const L = lens[i] + 1; if (pr >= 1) { x.style.strokeDasharray = o.keepDash ? '' : ''; x.style.strokeDashoffset = ''; } else { x.style.strokeDasharray = `${L} ${L}`; x.style.strokeDashoffset = (L * (1 - pe)).toFixed(1); } });
      const fo = sstep(P(t, t0 + d * (o.fillAt == null ? .55 : o.fillAt), d * .5));
      fills.forEach(x => { x.style.fillOpacity = fo; });
      e.style.display = pr <= 0 ? 'none' : '';
    });
    return e;
  }
  // scale pop around (cx,cy) in parent coords; keeps element's own transform
  pop(e, t0, d = .45, cx = 0, cy = 0, t1 = null) {
    this.mark(e, t0, d, t1);
    const orig = e.getAttribute('transform') || '';
    this.add(t => {
      const pr = P(t, t0, d); const s = pr <= 0 ? 0 : (pr >= 1 ? 1 : eOut(pr) + Math.sin(pr * Math.PI) * .12);
      let o = sstep(pr); if (t1 != null) o *= 1 - sstep(P(t, t1, .35));
      e.setAttribute('transform', `translate(${cx},${cy}) scale(${Math.max(.0001, s).toFixed(4)}) translate(${-cx},${-cy}) ${orig}`);
      e.style.opacity = o; e.style.display = o <= 0.001 ? 'none' : '';
    }); return e;
  }
  slide(e, t0, d, dx, dy) {
    this.mark(e, t0, d);
    const orig = e.getAttribute('transform') || '';
    this.add(t => { const pr = eOut(P(t, t0, d)); e.setAttribute('transform', `translate(${(dx * (1 - pr)).toFixed(2)},${(dy * (1 - pr)).toFixed(2)}) ${orig}`); e.style.opacity = sstep(P(t, t0, d * .6)); e.style.display = pr <= 0 ? 'none' : ''; });
    return e;
  }
}
// sample a path into a lookup table for fast particle placement (accepts element or d-string)
function samplePath(path, n = 240) {
  let tmp = null;
  if (typeof path === 'string') { tmp = el('path', { d: path, fill: 'none' }, document.getElementById('stage')); path = tmp; }
  else if (path.parentNode && path.tagName === 'path' && !path.getAttribute('stroke')) { path.setAttribute('fill', 'none'); }
  const L = path.getTotalLength(), out = [];
  for (let i = 0; i <= n; i++) { const q = path.getPointAtLength(L * i / n); out.push([q.x, q.y]); }
  if (tmp) tmp.remove();
  return { L, at(u) { u = clamp(u); const f = u * n, i = Math.floor(f), k = f - i; const a = out[i], b = out[Math.min(n, i + 1)]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } };
}
