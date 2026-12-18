// =============== Lab-Serie (Videos 4–6): gemeinsame Zeichen-Bausteine ===============
// alle Bausteine: Mittelpunkt-basiert, Rückgabe = <g> (mit Zusatzfeldern für Animationen)

// rotes Blutkörperchen (Draufsicht; o.tilt < 1 = schräg)
function RBC(p, x, y, r = 30, o = {}) {
  const g = G(p, { transform: `translate(${x},${y}) rotate(${o.rot || 0})` });
  const ry = r * (o.tilt || 1);
  el('ellipse', { rx: r, ry, fill: o.fill || C.red, stroke: C.ink, 'stroke-width': o.sw || Math.max(1.2, r * .06) }, g);
  el('ellipse', { cx: -r * .06, cy: -ry * .05, rx: r * .52, ry: ry * .52, fill: o.inner || '#D06A58', stroke: 'none' }, g);
  el('ellipse', { cx: -r * .3, cy: -ry * .36, rx: r * .22, ry: ry * .12, fill: '#fff', opacity: .25, transform: 'rotate(-20)' }, g);
  return g;
}
// Querschnitt (bikonkav)
function RBCside(p, x, y, w = 160, o = {}) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const h = w * .28, d = w * .1;
  el('path', { d: `M${-w / 2},0 C${-w / 2},${-h} ${-w * .2},${-h} 0,${-d} C${w * .2},${-h} ${w / 2},${-h} ${w / 2},0 C${w / 2},${h} ${w * .2},${h} 0,${d} C${-w * .2},${h} ${-w / 2},${h} ${-w / 2},0Z`, fill: o.fill || C.red, stroke: C.ink, 'stroke-width': 3 }, g);
  return g;
}
// zentrifugiertes Blutröhrchen: Plasma oben, Zellen unten; set(frac) animiert den Zellanteil
function Tube(p, x, y, w, h, o = {}) {
  const g = G(p);
  const x0 = x - w / 2, top = y - h / 2, bot = y + h / 2, rB = w / 2;
  const id = 'tc' + Math.random().toString(36).slice(2, 7);
  const cp = el('clipPath', { id }, g);
  const inner = `M${x0 + 4},${top + 10} L${x0 + 4},${bot - rB} A${rB - 4},${rB - 4} 0 0 0 ${x0 + w - 4},${bot - rB} L${x0 + w - 4},${top + 10}Z`;
  el('path', { d: inner }, cp);
  const fillTop = top + h * (o.fillTop == null ? .08 : o.fillTop);       // Flüssigkeitsspiegel
  const cg = G(g, { 'clip-path': `url(#${id})` });
  const plasma = el('rect', { x: x0, y: fillTop, width: w, height: bot - fillTop, fill: o.plasma || '#EBD49A' }, cg);
  const cells = el('rect', { x: x0, y: bot, width: w, height: 0, fill: C.red }, cg);
  const buffy = el('rect', { x: x0, y: bot, width: w, height: 5, fill: '#F7F2E6' }, cg);
  el('rect', { x: x0, y: fillTop, width: w * .22, height: bot - fillTop, fill: '#fff', opacity: .18 }, cg);
  el('path', { d: `M${x0},${top} L${x0},${bot - rB} A${rB},${rB} 0 0 0 ${x0 + w},${bot - rB} L${x0 + w},${top}`, fill: 'none', stroke: C.ink, 'stroke-width': 3.5 }, g);
  if (o.cap !== false) { el('rect', { x: x0 - 8, y: top - 34, width: w + 16, height: 44, rx: 6, fill: o.cap || C.red, stroke: C.ink, 'stroke-width': 3 }, g); el('rect', { x: x0 - 8, y: top - 34, width: w + 16, height: 10, rx: 4, fill: '#fff', opacity: .25 }, g); }
  const span = bot - fillTop;   // 0 % … 100 %
  const set = f => { const hh = span * clamp(f); cells.setAttribute('y', (bot - hh).toFixed(1)); cells.setAttribute('height', hh.toFixed(1)); buffy.setAttribute('y', (bot - hh - 5).toFixed(1)); buffy.style.display = f > .02 ? '' : 'none'; };
  set(o.frac || 0);
  g.set = set; g.yOf = f => bot - span * f; g.top = fillTop; g.bot = bot; g.x0 = x0; g.w = w;
  return g;
}
// Lipoprotein-Teilchen: LDL, VLDL, IDL, HDL, Lpa (LDL + Apo(a)-Kette)
function Lipo(p, x, y, r, kind = 'LDL', o = {}) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const core = { LDL: C.ochreL, VLDL: '#F3E3B6', IDL: '#EED79F', HDL: '#F4EBD2', Lpa: C.ochreL }[kind] || C.ochreL;
  el('circle', { r, fill: core, stroke: C.ink, 'stroke-width': Math.max(1.4, r * .05) }, g);
  const n = Math.max(10, Math.round(2 * Math.PI * r / (r > 40 ? 11 : 8))), hr = Math.max(2.2, Math.min(5, r * .09));
  for (let i = 0; i < n; i++) { const [a, b] = pol(0, 0, i * 360 / n, r - hr * .2); el('circle', { cx: a.toFixed(1), cy: b.toFixed(1), r: hr, fill: '#F9F4E8', stroke: C.ink2, 'stroke-width': .8 }, g); }
  // Kern: Cholesterinester-Punkte
  if (o.dots !== false) { const rr = RNG(r * 7 + kind.length); for (let i = 0; i < Math.round(r / 6); i++) { const a = rr() * 360, d = rr() * r * .6; const [a1, b1] = pol(0, 0, a, d); el('circle', { cx: a1.toFixed(1), cy: b1.toFixed(1), r: Math.max(1.6, r * .06), fill: C.ochre, opacity: .8 }, g); } }
  if (kind === 'HDL') {   // ApoA-I: grüne Bänder
    [[-40, 50], [140, 50]].forEach(([a0, sp]) => { const p0 = pol(0, 0, a0, r + 2), p1 = pol(0, 0, a0 + sp, r + 2); el('path', { d: `M${p0[0]},${p0[1]} A${r + 2},${r + 2} 0 0 1 ${p1[0]},${p1[1]}`, fill: 'none', stroke: C.green, 'stroke-width': Math.max(3, r * .18), 'stroke-linecap': 'round' }, g); });
  } else {                // genau EIN ApoB: blaues Band um ca. 200°
    const a0 = o.apoAng == null ? 160 : o.apoAng, p0 = pol(0, 0, a0, r + 1.5), p1 = pol(0, 0, a0 + 200, r + 1.5);
    g.apoB = el('path', { d: `M${p0[0].toFixed(1)},${p0[1].toFixed(1)} A${r + 1.5},${r + 1.5} 0 1 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)}`, fill: 'none', stroke: C.blue, 'stroke-width': Math.max(3, r * .15), 'stroke-linecap': 'round' }, g);
    if (kind === 'Lpa') {   // Apo(a): Kette aus „Kringeln“, über Disulfidbrücke am ApoB
      const k = G(g); let px = r * .7, py = -r * .7;
      for (let i = 0; i < (o.kn || 6); i++) { const cx = px + r * .34, cy = py - r * .2; el('ellipse', { cx: cx.toFixed(1), cy: cy.toFixed(1), rx: r * .2, ry: r * .15, fill: C.rosaL, stroke: C.red, 'stroke-width': Math.max(1.5, r * .06) }, k); px = cx + r * .14; py = cy - r * .04 + (i % 2 ? r * .18 : -r * .12); }
      g.kringle = k;
    }
  }
  if (o.label) T(g, 0, r + (o.ly || 30), o.label, { size: o.ls || 24, weight: 700, anchor: 'middle', fill: o.lcol || C.ink });
  return g;
}
// Leber (zweilappig) mit Gallenblase; o.portal = Pfortader von unten
function Liver(p, x, y, s = 1, o = {}) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  if (o.portal) { g.portal = el('path', { d: 'M10,150 C10,110 4,80 0,40', fill: 'none', stroke: '#7A6A9A', 'stroke-width': 18, 'stroke-linecap': 'round' }, g); el('path', { d: 'M10,150 C10,110 4,80 0,40', fill: 'none', stroke: '#A898C4', 'stroke-width': 9, 'stroke-linecap': 'round' }, g); }
  el('path', { d: 'M-150,-30 C-140,-82 -40,-104 60,-92 C130,-84 168,-60 150,-30 C132,0 84,14 40,30 C-10,50 -70,80 -110,64 C-150,48 -160,8 -150,-30Z', fill: o.fill || '#A9573F', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('path', { d: 'M-12,-96 C-18,-50 -10,-6 -30,44', fill: 'none', stroke: C.ink, 'stroke-width': 2, opacity: .65 }, g);
  el('path', { d: 'M-120,-40 C-80,-70 20,-80 100,-64', fill: 'none', stroke: '#fff', 'stroke-width': 6, opacity: .12, 'stroke-linecap': 'round' }, g);
  if (o.gall !== false) el('path', { d: 'M24,20 C40,30 52,50 40,62 C28,72 14,58 14,40Z', fill: C.green, stroke: C.ink, 'stroke-width': 2.5 }, g);
  return g;
}
// Niere (Schnitt): Rinde, Markpyramiden, Nierenbecken, Harnleiter, Arterie/Vene
function Kidney(p, x, y, s = 1, o = {}) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${o.flip ? -s : s},${s})` });
  if (o.vessels !== false) {
    el('path', { d: 'M40,-22 C80,-30 110,-40 150,-40', fill: 'none', stroke: C.red, 'stroke-width': 14, 'stroke-linecap': 'round' }, g);
    el('path', { d: 'M40,6 C80,8 110,6 150,8', fill: 'none', stroke: C.vein, 'stroke-width': 14, 'stroke-linecap': 'round' }, g);
  }
  el('path', { d: 'M40,34 C60,60 64,100 60,150', fill: 'none', stroke: C.ink, 'stroke-width': 13, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M40,34 C60,60 64,100 60,150', fill: 'none', stroke: C.urine, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  const bean = 'M0,-120 C-70,-130 -120,-70 -118,0 C-116,74 -66,130 0,120 C34,114 52,90 40,62 C26,40 22,20 30,0 C22,-22 26,-42 40,-62 C52,-90 34,-116 0,-120Z';
  el('path', { d: bean, fill: o.fill || '#B86452', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('path', { d: 'M-4,-100 C-56,-104 -96,-60 -96,0 C-96,60 -56,104 -4,100', fill: 'none', stroke: '#E2A797', 'stroke-width': 3, opacity: .9 }, g);
  [[-62, -62, 35], [-82, -8, 0], [-62, 50, -35], [-28, -88, 70], [-28, 84, -70]].forEach(([px, py, a]) => el('path', { d: 'M-20,-16 L20,0 L-20,16Z', transform: `translate(${px},${py}) rotate(${a}) scale(1.05)`, fill: '#8E3F31', stroke: C.ink, 'stroke-width': 1.5 }, g));
  el('path', { d: 'M38,-34 C10,-30 -2,-12 -2,0 C-2,14 10,30 38,34 C30,16 28,-16 38,-34Z', fill: C.urine, stroke: C.ink, 'stroke-width': 2 }, g);
  return g;
}
// Nierenkörperchen: Kapillarknäuel in der Bowman-Kapsel
function Glomerulus(p, x, y, r = 120, o = {}) {
  const g = G(p, { transform: `translate(${x},${y})` });
  g.caps = el('circle', { r, fill: '#F6EEDD', stroke: C.ink, 'stroke-width': 4 }, g);
  el('circle', { r: r - 12, fill: 'none', stroke: C.ink3, 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, g);
  const tuft = G(g); g.tuft = tuft;
  const rr = RNG(o.seed || 5);
  for (let i = 0; i < 9; i++) { const a = i * 40 + rr() * 16, d = r * (.25 + rr() * .3); const [cx, cy] = pol(0, -r * .05, a, d); el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: (r * (.2 + rr() * .07)).toFixed(1), fill: o.scar ? '#D2C2B0' : '#D9715F', stroke: C.ink, 'stroke-width': 2.5 }, tuft); }
  el('path', { d: `M${-r * .2},${-r - 30} L${-r * .12},${-r * .5}`, stroke: C.red, 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
  el('path', { d: `M${r * .2},${-r - 30} L${r * .12},${-r * .5}`, stroke: C.red, 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .8 }, g);
  el('path', { d: `M${r * .7},${r * .7} C${r * 1.1},${r * 1.1} ${r * 1.3},${r * 1.1} ${r * 1.6},${r * 1.1}`, fill: 'none', stroke: C.ink, 'stroke-width': 20, 'stroke-linecap': 'round' }, g);
  el('path', { d: `M${r * .7},${r * .7} C${r * 1.1},${r * 1.1} ${r * 1.3},${r * 1.1} ${r * 1.6},${r * 1.1}`, fill: 'none', stroke: C.urine, 'stroke-width': 13, 'stroke-linecap': 'round' }, g);
  if (o.scar) { const sc = G(g); g.scar = sc; el('path', { d: `M${-r * .5},${-r * .1} C${-r * .3},${-r * .35} ${-r * .05},${-r * .05} ${r * .1},${-r * .3} M${-r * .35},${r * .2} C${-r * .1},${r * .05} ${r * .15},${r * .3} ${r * .4},${r * .1}`, fill: 'none', stroke: C.ink2, 'stroke-width': 5, 'stroke-linecap': 'round' }, sc); el('circle', { r: r * .55, fill: 'url(#hGrey)', opacity: .7 }, sc); }
  return g;
}
// Tablette / Kapsel, Spritze, Gel-Tube
function Pill(p, x, y, s = 1, o = {}) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s}) rotate(${o.rot == null ? -30 : o.rot})` });
  el('rect', { x: -48, y: -20, width: 96, height: 40, rx: 20, fill: o.c2 || '#F4EFE6', stroke: C.ink, 'stroke-width': 3 }, g);
  el('path', { d: 'M0,-20 L-28,-20 A20,20 0 0 0 -28,20 L0,20Z', fill: o.c1 || C.blue, stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x: -40, y: -14, width: 34, height: 6, rx: 3, fill: '#fff', opacity: .35 }, g);
  return g;
}
function Syringe(p, x, y, s = 1, o = {}) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s}) rotate(${o.rot == null ? -30 : o.rot})` });
  el('line', { x1: 70, y1: 0, x2: 122, y2: 0, stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x: -60, y: -18, width: 130, height: 36, rx: 4, fill: '#F7F3EA', stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x: 10, y: -14, width: 58, height: 28, fill: o.fill || C.ochreL, opacity: .9 }, g);
  for (let i = 0; i < 5; i++) el('line', { x1: -40 + i * 22, y1: -18, x2: -40 + i * 22, y2: -8, stroke: C.ink, 'stroke-width': 1.5 }, g);
  el('rect', { x: -96, y: -6, width: 40, height: 12, fill: C.ink2 }, g);
  el('rect', { x: -104, y: -22, width: 10, height: 44, rx: 3, fill: C.ink2 }, g);
  return g;
}
function GelTube(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s}) rotate(-20)` });
  el('path', { d: 'M-70,-26 L50,-30 L50,30 L-70,26 Q-78,0 -70,-26Z', fill: '#E8EEF2', stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x: 50, y: -16, width: 30, height: 32, rx: 4, fill: C.ink2, stroke: C.ink, 'stroke-width': 2 }, g);
  el('rect', { x: -40, y: -14, width: 70, height: 28, fill: C.blueL, opacity: .8 }, g);
  return g;
}
// Befund-Tabelle: rows = [{name, unit, ref}] → g.rows[i] = {g, y, val, mark}
function LabSheet(p, x, y, w, rows, o = {}) {
  const g = G(p), rh = o.rh || 62, th = 52;
  el('rect', { x, y, width: w, height: th + rows.length * rh + 18, fill: '#FBF8F1', stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x, y, width: w, height: th, fill: o.tfill || C.ink }, g);
  T(g, x + 18, y + 36, o.title || 'BEFUND · BLUT', { size: 26, font: F.mono, weight: 600, fill: C.paper, ls: 2 });
  if (o.sub) T(g, x + w - 16, y + 35, o.sub, { size: 20, font: F.mono, fill: C.ink4, anchor: 'end' });
  g.rows = rows.map((r, i) => {
    const ry = y + th + 12 + i * rh, rg = G(g);
    if (i % 2 === 0) el('rect', { x: x + 6, y: ry, width: w - 12, height: rh, fill: C.paperD, opacity: .55 }, rg);
    T(rg, x + 22, ry + rh * .64, r.name, { size: o.fs || 30, weight: 700 });
    if (r.unit) T(rg, x + (o.ux || w * .52), ry + rh * .64, r.unit, { size: 20, font: F.mono, fill: C.ink3 });
    const val = txt(rg, x + w - (o.vx || 100), ry + rh * .66, r.val || '', { size: 30, weight: 700, anchor: 'end' });
    return { g: rg, y: ry + rh / 2, val, x: x, w };
  });
  g.h = th + rows.length * rh + 18;
  return g;
}
// Trend-Pfeil (gezeichnet): dir = 1 hoch, -1 runter, 0 = „uneinheitlich“ (Welle)
function Trend(p, x, y, dir, col, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const c = col || (dir > 0 ? C.red : dir < 0 ? C.blue : C.ink3);
  if (dir === 0) { el('path', { d: 'M-20,4 C-12,-10 -4,-10 0,0 C4,10 12,10 20,-4', fill: 'none', stroke: c, 'stroke-width': 6, 'stroke-linecap': 'round' }, g); return g; }
  const d = dir > 0 ? 1 : -1;
  el('path', { d: `M0,${-20 * d} L16,${-2 * d} L6,${-2 * d} L6,${20 * d} L-6,${20 * d} L-6,${-2 * d} L-16,${-2 * d}Z`, fill: c, stroke: C.ink, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, g);
  return g;
}
// Studien-Kärtchen
function StudyTag(p, x, y, str, o = {}) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const size = o.size || 20, lines = String(str).split('\n'), w = o.w || Math.max(...lines.map(l => l.length)) * size * .62 + 30, h = lines.length * size * 1.25 + 16;
  const ax = o.anchor === 'end' ? -w : (o.anchor === 'middle' ? -w / 2 : 0);
  el('rect', { x: ax, y: -h / 2, width: w, height: h, fill: o.fill || '#FBF8F1', stroke: o.col || C.ink2, 'stroke-width': 1.8, 'stroke-dasharray': o.dash || null }, g);
  el('rect', { x: ax, y: -h / 2, width: 6, height: h, fill: o.col || C.ink2 }, g);
  T(g, ax + 16, -h / 2 + size * 1.02 + 4, str, { size, font: F.mono, fill: o.tcol || C.ink2, lh: size * 1.25, weight: o.weight || 500 });
  g.w = w; g.h = h;
  return g;
}
// senkrechte Skala mit Warnzone; returns g.yOf(v)
function Gauge(p, x, y0, y1, vmin, vmax, o = {}) {
  const g = G(p), yOf = v => lerp(y1, y0, (v - vmin) / (vmax - vmin));
  el('rect', { x: x - 18, y: y0, width: 36, height: y1 - y0, rx: 18, fill: '#FBF8F1', stroke: C.ink, 'stroke-width': 3 }, g);
  if (o.zone != null) { const zy = yOf(o.zone); g.zone = el('rect', { x: x - 15, y: y0 + 3, width: 30, height: zy - y0 - 3, rx: 14, fill: C.red, opacity: .28 }, g); }
  for (let v = vmin; v <= vmax + 1e-6; v += o.step || 2) {
    const yy = yOf(v), major = Math.abs((v - vmin) % (o.major || 10)) < 1e-6 || Math.abs((v - vmin) % (o.major || 10) - (o.major || 10)) < 1e-6;
    el('line', { x1: x + 18, y1: yy, x2: x + (major ? 36 : 28), y2: yy, stroke: C.ink, 'stroke-width': major ? 2.2 : 1.2 }, g);
    if (major) T(g, x + 44, yy + 9, String(v) + (o.unit || ''), { size: 24, font: F.mono, fill: C.ink2 });
  }
  g.yOf = yOf;
  return g;
}
// DNA-Doppelhelix
function DNA(p, x, y, h = 160, o = {}) {
  const g = G(p, { transform: `translate(${x},${y}) rotate(${o.rot || 0})` });
  const w = o.w || 34, n = 48; let a = '', b = '';
  for (let i = 0; i <= n; i++) { const t = i / n, yy = -h / 2 + t * h, ph = t * Math.PI * 4; a += (i ? 'L' : 'M') + (Math.sin(ph) * w).toFixed(1) + ',' + yy.toFixed(1); b += (i ? 'L' : 'M') + (-Math.sin(ph) * w).toFixed(1) + ',' + yy.toFixed(1); if (i % 4 === 2) el('line', { x1: (Math.sin(ph) * w).toFixed(1), y1: yy.toFixed(1), x2: (-Math.sin(ph) * w).toFixed(1), y2: yy.toFixed(1), stroke: i % 8 === 2 ? C.ochre : C.rosaD, 'stroke-width': 4 }, g); }
  el('path', { d: a, fill: 'none', stroke: C.blue, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  el('path', { d: b, fill: 'none', stroke: C.rust, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  return g;
}
// Blutgerinnsel: rote Zellen im Fibrinnetz
function Clot(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const rr = RNG(17);
  el('path', { d: 'M-70,-10 C-60,-56 10,-66 56,-40 C90,-20 84,30 50,50 C10,72 -56,60 -70,-10Z', fill: '#8E2F25', stroke: C.ink, 'stroke-width': 3 }, g);
  for (let i = 0; i < 9; i++) RBC(g, -50 + rr() * 100, -36 + rr() * 76, 15, { rot: rr() * 180, tilt: .7 + rr() * .3, sw: 1.4 });
  for (let i = 0; i < 9; i++) { const a = -70 + rr() * 140, b = -50 + rr() * 100; el('path', { d: `M${a},${b} C${a + 30},${b - 20} ${a + 50},${b + 30} ${a + 80 - rr() * 30},${b + 10}`, fill: 'none', stroke: '#F3E8C6', 'stroke-width': 2.2, opacity: .9 }, g); }
  return g;
}
// Herz (vereinfacht)
function iconHeart(p, x, y, s = 1, col = '#B85A48') {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  [[-12, -40, -14, -86, 15], [22, -46, 30, -80, 12]].forEach(([x1, y1, x2, y2, w]) => { el('path', { d: `M${x1},${y1} L${x2},${y2}`, stroke: C.ink, 'stroke-width': w + 6, 'stroke-linecap': 'round' }, g); el('path', { d: `M${x1},${y1} L${x2},${y2}`, stroke: x1 < 0 ? col : '#7A8FB0', 'stroke-width': w, 'stroke-linecap': 'round' }, g); });
  el('path', { d: 'M0,70 C-46,40 -84,6 -80,-30 C-76,-64 -36,-70 -10,-44 C8,-66 52,-70 70,-36 C88,0 50,40 0,70Z', fill: col, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('path', { d: 'M-6,-40 C-14,0 4,30 0,66', fill: 'none', stroke: C.ink, 'stroke-width': 2, opacity: .6 }, g);
  return g;
}
// Blutstropfen
function Drop(p, x, y, s = 1, col = C.red) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M0,-70 C20,-36 48,-8 48,22 C48,50 26,70 0,70 C-26,70 -48,50 -48,22 C-48,-8 -20,-36 0,-70Z', fill: col, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('path', { d: 'M-26,18 C-26,0 -16,-14 -8,-24', fill: 'none', stroke: '#fff', 'stroke-width': 6, opacity: .35, 'stroke-linecap': 'round' }, g);
  return g;
}
// Triglycerid: Glycerin-Rückgrat + 3 Fettsäureketten
function TGmol(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -30, y: -78, width: 60, height: 156, rx: 14, fill: C.ochreL, stroke: C.ink, 'stroke-width': 3 }, g);
  T(g, 0, 8, 'Glycerin', { size: 17, weight: 700, anchor: 'middle', fill: C.ink2 }).setAttribute('transform', 'rotate(-90)');
  [-52, 0, 52].forEach((yy, i) => {
    let d = `M30,${yy}`; for (let k = 1; k <= 9; k++) d += ` L${30 + k * 26},${yy + (k % 2 ? -12 : 12)}`;
    el('path', { d, fill: 'none', stroke: C.ochre, 'stroke-width': 7, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
    el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': 1.5, 'stroke-linejoin': 'round', opacity: .6 }, g);
  });
  return g;
}
function iconSugar(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-34,-14 L0,-32 L34,-14 L0,4Z', fill: '#fff', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  el('path', { d: 'M-34,-14 L-34,26 L0,44 L0,4Z', fill: '#EDE6DA', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  el('path', { d: 'M34,-14 L34,26 L0,44 L0,4Z', fill: '#DDD3C3', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  return g;
}
function iconGlass(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-30,-44 L30,-44 C30,-6 16,8 0,10 C-16,8 -30,-6 -30,-44Z', fill: '#F7F3EA', stroke: C.ink, 'stroke-width': 3 }, g);
  el('path', { d: 'M-27,-26 L27,-26 C24,-4 12,6 0,7 C-12,6 -24,-4 -27,-26Z', fill: '#8E2F45' }, g);
  el('path', { d: 'M0,10 L0,40 M-20,42 L20,42', stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  return g;
}
// Enzym als „Schere/Mund“: g.mouth(t) öffnet/schließt
function Enzyme(p, x, y, r, label, col = C.green) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const body = el('path', { fill: col, stroke: C.ink, 'stroke-width': 3 }, g);
  const set = a => { const a1 = a * Math.PI / 180; body.setAttribute('d', `M0,0 L${(r * Math.cos(a1)).toFixed(1)},${(-r * Math.sin(a1)).toFixed(1)} A${r},${r} 0 1 0 ${(r * Math.cos(a1)).toFixed(1)},${(r * Math.sin(a1)).toFixed(1)}Z`); };
  set(30);
  el('circle', { cx: -r * .1, cy: -r * .5, r: r * .09, fill: C.ink }, g);
  if (label) T(g, -r * .2, r + 34, label, { size: 24, weight: 700, anchor: 'middle', fill: col === C.green ? C.green : C.ink });
  g.setMouth = set;
  return g;
}
// Kalenderblatt
function Calendar(p, x, y, s = 1, big = '7', small = 'Tage') {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('rect', { x: -56, y: -56, width: 112, height: 116, rx: 8, fill: '#FBF8F1', stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('rect', { x: -56, y: -56, width: 112, height: 30, rx: 8, fill: C.rust, stroke: C.ink, 'stroke-width': 3.5 }, g);
  [-30, 30].forEach(dx => el('line', { x1: dx, y1: -68, x2: dx, y2: -46, stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }, g));
  T(g, 0, 28, big, { size: 52, weight: 700, anchor: 'middle' });
  T(g, 0, 52, small, { size: 18, font: F.mono, anchor: 'middle', fill: C.ink2 });
  return g;
}
// Arterie im Längsschnitt (horizontal): Wand oben/unten, Lumen; g.plaque = Plaque in der unteren Wand
function Vessel(p, x, y, w, h, o = {}) {
  const g = G(p);
  const wt = o.wall || 34, y0 = y - h / 2, y1 = y + h / 2;
  el('rect', { x, y: y0, width: w, height: h, fill: o.lumen || '#F2D3C8', stroke: 'none' }, g);
  [[y0 - wt, y0], [y1, y1 + wt]].forEach(([a, b]) => {
    el('rect', { x, y: a, width: w, height: b - a, fill: '#D99A88', stroke: C.ink, 'stroke-width': 2.5 }, g);
    el('rect', { x, y: a, width: w, height: b - a, fill: 'url(#hRust)', opacity: .35 }, g);
  });
  el('line', { x1: x, y1: y0, x2: x + w, y2: y0, stroke: C.ink, 'stroke-width': 3 }, g);
  el('line', { x1: x, y1: y1, x2: x + w, y2: y1, stroke: C.ink, 'stroke-width': 3 }, g);
  g.y0 = y0; g.y1 = y1; g.wt = wt;
  return g;
}
// zählendes Zahlwerk („Zählwerk“ für ApoB)
function Counter(p, x, y, o = {}) {
  const g = G(p, { transform: `translate(${x},${y})` });
  el('rect', { x: -86, y: -46, width: 172, height: 92, rx: 10, fill: C.ink, stroke: C.ink, 'stroke-width': 3 }, g);
  el('rect', { x: -74, y: -34, width: 148, height: 68, rx: 4, fill: '#FBF8F1' }, g);
  g.num = txt(g, 0, 20, '0', { size: 54, font: F.mono, weight: 600, anchor: 'middle' });
  if (o.label) T(g, 0, 78, o.label, { size: 22, font: F.mono, anchor: 'middle', fill: C.ink2 });
  return g;
}
// Molekül-Marke (Pille mit Text) und gezeichnete Haken/Kreuze (aus Video 3 übernommen)
function Token(p, x, y, label, o = {}) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const size = o.size || 24, w = o.w || label.length * size * .5 + 26, h = size * 1.5;
  el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill: o.fill || C.ochreL, stroke: o.stroke || C.ink, 'stroke-width': 2 }, g);
  T(g, 0, size * .36, label, { size, weight: 700, anchor: 'middle', fill: o.color || C.ink, font: o.font || F.cond });
  g.w = w; return g;
}
function Mark(p, x, y, ok, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('circle', { r: 30, fill: ok ? C.greenL : '#F1D5CF', stroke: ok ? C.green : C.red, 'stroke-width': 4 }, g);
  if (ok) el('path', { d: 'M-15,1 L-4,13 L17,-12', fill: 'none', stroke: C.green, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  else el('path', { d: 'M-12,-12 L12,12 M12,-12 L-12,12', stroke: C.red, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  return g;
}
