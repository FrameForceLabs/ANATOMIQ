// Folge 5 (English): Blood Work 2/3. Zeichnung der deutschen Folge, übersetzt; Zeiten auf dem Takt (148 bpm).
window.HOOK = { l1: '!{LIVER ENZYMES} TOO HIGH?', l2: 'Training, pills & the first pass' };
window.CTA = { head: 'BLOOD WORK SERIES · PART 3 IS NEXT', l1: 'Part 3: the kidneys', l2: '!{Follow} so you don’t miss it', s2: 44, icon: 'follow' };
window.KW = {
  phys: /^(liver|enzymes|cells|blood|muscles|muscle|heart|bile|ducts|gut|portal|vein|lymph|droplets|Bilirubin|bilirubin|ALT|AST|GGT|CK|training|kidneys|kidney|creatinine)$/,
  drug: /^(pills|pill|Testosterone|testosterone|undecanoate|methyl|group|17α|alkylation|alkylated|steroids|drug|Injections|gels|first|pass)$/,
  warn: /^(high|break|backs|completely|blocks|full|load|four|Blocked|jaundice|Blood-filled|cavities|tumors|cancer|sneaky|shoots|eight|failure|doctor|itching|lie|damage|injuries)$/,
  evid: /^(study|week|rare|rarely|normal|percent|Spain|30|benign|marker|markers|three)$/ };
// =============== Video 5 · Leber (Serie Teil 2/3) ===============
window.CELLS = window.CELLS || [];
window.FLASH = [
  { t0: S('c1') - .05, t1: W('c1', 'four') - .15, text: '17α-ALKYLATED', col: C.red, size: 92 },
];
const ENZ = { ALT: C.ochreL, AST: C.blueL, GGT: C.greenL, CK: C.rosaL };
const Enz = (p, x, y, k, s = 1) => Token(p, x, y, k, { size: 22 * s, fill: ENZ[k], w: 66 * s });
// glatte Kurve durch Punkte (Catmull-Rom → Bézier)
// Leberzelle (Sechseck) mit Kern
function Hepato(p, x, y, r) {
  const g = G(p, { transform: `translate(${x},${y})` });
  const pp = []; for (let i = 0; i < 6; i++) pp.push(pol(0, 0, i * 60 - 90, r));
  g.body = el('polygon', { points: pts(pp), fill: '#D9A08A', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  g.dmg = el('polygon', { points: pts(pp), fill: C.paper, opacity: 0 }, g);
  el('circle', { cx: -r * .2, cy: -r * .14, r: r * .22, fill: '#9C5A49', stroke: C.ink, 'stroke-width': 2 }, g);
  el('circle', { cx: -r * .26, cy: -r * .2, r: r * .06, fill: C.ink, opacity: .5 }, g);
  return g;
}
// Dünndarm als Schlinge
function Gut(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  const d = 'M-200,-30 C-200,-100 -120,-100 -120,-30 C-120,40 -40,40 -40,-30 C-40,-100 40,-100 40,-30 C40,40 120,40 120,-30 C120,-100 200,-100 200,-30 C200,30 200,70 150,70 L-150,70';
  el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': 42, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  el('path', { d, fill: 'none', stroke: C.rosa, 'stroke-width': 34, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  el('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': 6, opacity: .25, 'stroke-linecap': 'round', transform: 'translate(-3,-7)' }, g);
  return g;
}
// Gefäß als dicke Linie mit Kontur
function Tubeway(p, d, col, w = 18, o = {}) {
  const g = G(p);
  el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': o.dash }, g);
  el('path', { d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': o.dash }, g);
  return g;
}
// Auge (Lederhaut farbig: gelb = Gelbsucht)
function Eye(p, x, y, s = 1, scl = '#E6CF4A') {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-80,0 C-50,-48 50,-48 80,0 C50,48 -50,48 -80,0Z', fill: scl, stroke: C.ink, 'stroke-width': 3.5 }, g);
  el('circle', { r: 30, fill: '#6B4A2E', stroke: C.ink, 'stroke-width': 2.5 }, g);
  el('circle', { r: 13, fill: C.ink }, g);
  el('circle', { cx: -9, cy: -10, r: 6, fill: '#fff', opacity: .85 }, g);
  return g;
}
// Urinbecher
function Cup(p, x, y, s = 1, col = '#8A5A1E') {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-40,-50 L40,-50 L32,56 L-32,56Z', fill: '#F7F3EA' }, g);
  el('path', { d: 'M-37,-8 L37,-8 L32,56 L-32,56Z', fill: col, opacity: .92 }, g);
  el('path', { d: 'M-40,-50 L40,-50 L32,56 L-32,56Z', fill: 'none', stroke: C.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
  el('rect', { x: -46, y: -64, width: 92, height: 18, rx: 4, fill: C.ink2, stroke: C.ink, 'stroke-width': 2 }, g);
  return g;
}
// Person (Piktogramm)
function Person(p, x, y, s = 1, col = C.ink2) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('circle', { cx: 0, cy: -40, r: 20, fill: col }, g);
  el('path', { d: 'M-34,32 C-34,-6 -18,-14 0,-14 C18,-14 34,-6 34,32Z', fill: col }, g);
  return g;
}
// Gallengang mit Pfropf (Stau)
function BileDuct(p, x, y, s = 1) {
  const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
  el('path', { d: 'M-130,-60 C-80,-60 -60,-40 -30,-20', fill: 'none', stroke: C.ink, 'stroke-width': 46, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-130,-60 C-80,-60 -60,-40 -30,-20', fill: 'none', stroke: '#5E8A4E', 'stroke-width': 38, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-30,-20 C10,6 60,30 130,40', fill: 'none', stroke: C.ink, 'stroke-width': 24, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M-30,-20 C10,6 60,30 130,40', fill: 'none', stroke: C.greenL, 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
  g.plug = el('ellipse', { cx: -22, cy: -15, rx: 24, ry: 18, fill: '#4A3A2A', stroke: C.ink, 'stroke-width': 2.5, transform: 'rotate(32,-22,-15)' }, g);
  return g;
}

// ---------------- A1: Hook ----------------
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'LIVER ENZYMES · PART 2/3', build(g, A) {
  section(0, 0, 'LIVER ENZYMES · PART 2/3');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  const poster = G(g);
  T(poster, 80, 200, 'LIVER ENZYMES', { size: 86, weight: 700, ls: 2 });
  T(poster, 84, 250, 'Training, pills and your liver · part 2/3', { size: 33, font: F.serif, italic: true, fill: C.ink2 });
  T(poster, 1000, 120, 'DATA SHEET 05', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  el('line', { x1: 80, y1: 274, x2: 1000, y2: 274, stroke: C.ink, 'stroke-width': 3 }, poster);
  A.fade(poster, S('h2') + .5, .5);
  // Befund: ALT, AST hoch, GGT ?
  const ls = LabSheet(g, 80, 330, 500, [{ name: 'ALT', unit: 'U/l' }, { name: 'AST', unit: 'U/l' }, { name: 'GGT', unit: 'U/l' }], { title: 'LAB REPORT · LIVER', rh: 84, fs: 40, ux: 200, vx: 120 });
  A.fade(ls, .1, .35);
  const tH = W('h1', 'high') - .3;
  ls.rows.forEach((r, i) => {
    r.val.textContent = i < 2 ? 'high' : '?'; r.val.setAttribute('fill', i < 2 ? C.red : C.rust);
    A.fade(r.val, tH + i * .16, .2); sfx(tH + i * .16, 'tick', .5);
    if (i < 2) { const tr = Trend(g, 530, r.y, 1, C.red, 1.1); A.pop(tr, tH + i * .16, .3, 530, r.y); }
  });
  // kaum Alkohol
  const gl = G(g); iconGlass(gl, 820, 470, 1.8); T(gl, 820, 610, 'barely any alcohol', { size: 34, weight: 700, anchor: 'middle' });
  el('line', { x1: 735, y1: 548, x2: 905, y2: 378, stroke: C.red, 'stroke-width': 9, 'stroke-linecap': 'round' }, gl);
  const tA = W('h1', 'alcohol') - .25; A.pop(gl, tA, .35, 820, 470); sfx(tA + .05, 'pop', .6);
  // h2: Training oder Tabletten
  const tr1 = G(g); iconDumbbell(tr1, 290, 785, 2.4); T(tr1, 290, 892, 'Training?', { size: 38, weight: 700, anchor: 'middle' });
  const od = T(g, 540, 800, 'or', { size: 36, font: F.serif, italic: true, anchor: 'middle', fill: C.ink2 });
  const tr2 = G(g); Pill(tr2, 790, 785, 1.5); T(tr2, 790, 892, 'Pills?', { size: 38, weight: 700, anchor: 'middle', fill: C.blue });
  const tT = W('h2', 'training') - .2, tP = W('h2', 'pills') - .2;
  A.pop(tr1, tT, .35, 290, 785); A.fade(od, W('h2', 'Or') - .15, .3); A.pop(tr2, tP, .35, 790, 785);
  sfx(tT + .05, 'pop', .7); sfx(tP + .05, 'pop', .7);
  // Kamera
  shot(0, 0, 0, 380, 560, 1.22, { d: .01 });
  shot(tA - .4, 0, 0, 620, 520, 1.22, { d: .5 });
  shot(S('h2') - .2, 0, 0, 540, 560, 1.0, { d: .6 });
}});

// ---------------- A2: ALT · AST ----------------
CELLS.push({ c: 1, r: 0, code: 'A2', title: 'WHERE ARE THE ENZYMES?', build(g, A) {
  section(S('a1') - .3, 1, '01 · LIVER ENZYMES');
  const t0 = S('a1') - .25;
  // Leberzellen mit ALT
  const R = 96, CC = [[210, 250], [376, 250], [293, 394]];
  const hc = G(g);
  const hs = CC.map(([x, y]) => Hepato(hc, x, y, R));
  T(hc, 293, 545, 'Liver cells', { size: 30, weight: 700, anchor: 'middle' });
  A.fade(hc, t0, .4); sfx(t0 + .05, 'pop', .5);
  const tA = W('a1', 'ALT') - .15;
  const toks = [];
  CC.forEach(([x, y], i) => [[26, 36], [34, -40]].forEach(([dx, dy], k) => {
    const w = G(g); const e = Enz(w, x + dx, y + dy, 'ALT', .82);
    A.pop(e, tA + (i * 2 + k) * .06, .3, x + dx, y + dy);
    toks.push({ w, x: x + dx, y: y + dy, i });
  }));
  sfx(tA, 'tick', .5); sfx(tA + .2, 'tick', .4);
  // Blutgefäß rechts
  const vs = G(g);
  el('rect', { x: 560, y: 100, width: 120, height: 470, fill: '#F2D3C8' }, vs);
  el('line', { x1: 560, y1: 100, x2: 560, y2: 570, stroke: C.ink, 'stroke-width': 4 }, vs);
  el('line', { x1: 680, y1: 100, x2: 680, y2: 570, stroke: C.ink, 'stroke-width': 4 }, vs);
  T(vs, 620, 84, 'Blood', { size: 30, weight: 700, anchor: 'middle', fill: C.red });
  const rbc = []; for (let i = 0; i < 5; i++) rbc.push(RBC(vs, 620, 0, 22, { tilt: .62 }));
  A.add(t => rbc.forEach((r, i) => { const y = 112 + ((t * 80 + i * 94) % 446); r.setAttribute('transform', `translate(${620 + (i % 2 ? 14 : -14)},${y.toFixed(1)}) rotate(${(i * 47 + t * 25) % 360})`); r.style.opacity = Math.min(1, (y - 112) / 30, (558 - y) / 30).toFixed(2); }));
  A.fade(vs, t0 + .1, .4);
  // „kaputt“: untere Zelle reißt, ALT wandert ins Blut
  const tK = W('a1', 'break') - .2;
  const crack = el('path', { d: 'M246,318 L284,362 L266,392 L312,428 L296,474', fill: 'none', stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  A.draw(crack, tK, .3); sfx(tK, 'whip', .6); shake(tK + .1, 4, .3);
  A.add(t => { hs[2].dmg.setAttribute('opacity', (.5 * sstep(P(t, tK, .4))).toFixed(3)); });
  const esc = toks.filter(o => o.i === 2);
  [[318, 430], [270, 452]].forEach(([x, y]) => { const w = G(g); const e = Enz(w, x, y, 'ALT', .82); A.fade(e, tK + .2, .15); esc.push({ w, x, y }); });
  esc.forEach((o, k) => {
    const t1 = tK + .25 + k * .16, tx = 604 + (k % 2) * 30, ty = 300 + k * 26;
    A.add(t => {
      const u = P(t, t1, .7), v = P(t, t1 + .7, 2.2); let x = o.x, y = o.y;
      if (u > 0) { const e = eIO(u); x = lerp(o.x, tx, e); y = lerp(o.y, ty, e) - Math.sin(u * Math.PI) * 34; }
      if (v > 0) y += v * 210;
      o.w.setAttribute('transform', `translate(${(x - o.x).toFixed(1)},${(y - o.y).toFixed(1)})`);
      const op = 1 - sstep(P(t, t1 + 2.1, .6)); o.w.style.opacity = op.toFixed(3); o.w.style.display = op <= .001 ? 'none' : '';
    });
  });
  const ab = G(g); T(ab, 706, 470, 'ALT in blood', { size: 32, weight: 700, fill: C.red }); Trend(ab, 896, 460, 1, C.red, 1.1);
  const tB = W('a1', 'blood') - .2; A.fade(ab, tB, .3); sfx(tB + .05, 'tick', .6);
  // a2: AST auch in Muskel und Herz
  const bx = G(g); Box(bx, 60, 600, 960, 330, { title: 'ALT: MOSTLY LIVER · AST: ALSO MUSCLE + HEART', th: 40, tsize: 22 });
  A.fade(bx, S('a2') - .35, .3);
  const ORG = [['Liver', 230, (p, x, y) => iconLiver(p, x, y, 1.05), S('a2') - .3], ['Muscle', 540, (p, x, y) => iconMuscle(p, x, y, 1.05), W('a2', 'muscles') - .25], ['Heart', 850, (p, x, y) => iconHeart(p, x, y + 6, .62), W('a2', 'heart') - .25]];
  ORG.forEach(([name, x, fn, tt], i) => {
    const og = G(g); fn(og, x, 715); T(og, x, 805, name, { size: 30, weight: 700, anchor: 'middle' });
    A.pop(og, tt, .35, x, 730); sfx(tt + .05, 'pop', .5);
    const ast = Enz(g, i === 0 ? x + 42 : x, 866, 'AST', .9); A.pop(ast, Math.max(tt + .2, W('a2', 'AST') - .1), .3, i === 0 ? x + 42 : x, 866);
    if (i === 0) { const alt = Enz(g, x - 42, 866, 'ALT', .9); A.pop(alt, tt + .1, .3, x - 42, 866); }
  });
  // Kamera
  shot(t0 - .1, 1, 0, 500, 330, 1.25, { d: .8 });
  shot(S('a2') - .4, 1, 0, 540, 640, 1.08, { d: .7 });
}});

// ---------------- B1: Training · GGT · CK ----------------
CELLS.push({ c: 0, r: 1, code: 'B1', title: 'TRAINING · GGT · CK', build(g, A) {
  const t0 = S('a3') - .25;
  const ch = G(g); Box(ch, 60, 80, 960, 390, { title: 'AFTER HARD LIFTING', th: 40, tsize: 22 });
  A.fade(ch, t0, .35);
  const ax = G(g);
  el('path', { d: 'M130,160 L130,410 L640,410', fill: 'none', stroke: C.ink, 'stroke-width': 2.5 }, ax);
  for (let d = 0; d <= 7; d++) { const x = 150 + d * 64; el('line', { x1: x, y1: 410, x2: x, y2: 418, stroke: C.ink, 'stroke-width': 2 }, ax); T(ax, x, 444, String(d), { size: 20, font: F.mono, anchor: 'middle', fill: C.ink2 }); }
  T(ax, 662, 444, 'days', { size: 20, font: F.mono, fill: C.ink2 });
  el('line', { x1: 130, y1: 320, x2: 640, y2: 320, stroke: C.green, 'stroke-width': 2.5, 'stroke-dasharray': '10 7' }, ax);
  T(ax, 636, 344, 'normal limit', { size: 18, font: F.mono, anchor: 'end', fill: C.green });
  T(ax, 636, 150, 'schematic', { size: 18, font: F.mono, anchor: 'end', fill: C.ink3 });
  iconDumbbell(ax, 150, 190, .6); el('line', { x1: 150, y1: 214, x2: 150, y2: 408, stroke: C.ink3, 'stroke-width': 2, 'stroke-dasharray': '6 6' }, ax);
  A.fade(ax, t0 + .1, .35);
  const X = d => 150 + d * 64;
  const pAST = el('path', { d: crPath([[X(0), 372], [X(1), 262], [X(2), 220], [X(3), 214], [X(4), 230], [X(5), 250], [X(6), 266], [X(7), 278]]), fill: 'none', stroke: C.blue, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  const pALT = el('path', { d: crPath([[X(0), 376], [X(1), 330], [X(2), 296], [X(3), 272], [X(4), 262], [X(5), 264], [X(6), 272], [X(7), 284]]), fill: 'none', stroke: C.ochre, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  const tS = W('a3', 'rise') - .25;
  A.draw(pAST, tS, 1.3); A.draw(pALT, tS + .15, 1.3); sfx(tS + .1, 'rise', .6);
  const lg = G(g); T(lg, X(7) + 14, 272, 'AST', { size: 24, weight: 700, fill: C.blue }); T(lg, X(7) + 14, 300, 'ALT', { size: 24, weight: 700, fill: C.ochre });
  A.fade(lg, tS + 1.2, .3);
  const cal = G(g); Calendar(cal, 790, 230, 1.05, '7', 'days'); T(cal, 870, 222, 'still', { size: 30, weight: 600 }); T(cal, 870, 258, 'raised', { size: 30, weight: 700, fill: C.red });
  const tW = W('a3', 'week') - .3; A.pop(cal, tW, .35, 790, 230); sfx(tW + .05, 'stamp', .6);
  const st = StudyTag(g, 690, 382, 'Pettersson 2008\n15 men · 1 h of lifting', { size: 16 });
  A.fade(st, W('a3', 'study') - .2, .3);
  // a4: GGT
  const tG = S('a4') - .3;
  const gb = G(g); Box(gb, 60, 500, 460, 430, { title: 'GGT', th: 42, tsize: 24, tfill: C.green });
  iconLiver(gb, 170, 600, .82);
  el('path', { d: 'M180,622 C196,660 214,684 250,704', fill: 'none', stroke: C.ink, 'stroke-width': 12, 'stroke-linecap': 'round' }, gb);
  el('path', { d: 'M180,622 C196,660 214,684 250,704', fill: 'none', stroke: C.green, 'stroke-width': 6, 'stroke-linecap': 'round' }, gb);
  T(gb, 280, 600, 'Liver +', { size: 30, weight: 700 }); T(gb, 280, 636, 'bile ducts', { size: 30, weight: 700, fill: C.green });
  A.fade(gb, tG, .35); sfx(tG + .05, 'pop', .5);
  const gg = Enz(g, 400, 690, 'GGT', 1); A.pop(gg, W('a4', 'GGT') - .1, .3, 400, 690);
  const nm = G(g); iconMuscle(nm, 150, 768, .55); Mark(nm, 214, 752, false, .55); T(nm, 250, 778, 'not in muscle', { size: 28, weight: 600 });
  const tN = W('a4', 'not') - .2; A.fade(nm, tN, .3); sfx(tN + .05, 'tick', .6);
  const up = G(g); T(up, 86, 880, 'rises with', { size: 24, font: F.mono, fill: C.ink2 });
  const tAl = W('a4', 'alcohol') - .25, tSt = W('a4', 'backs') - .3;
  const al = G(g); iconGlass(al, 270, 862, .72); T(al, 270, 918, 'alcohol', { size: 22, weight: 700, anchor: 'middle' });
  const bd = G(g); el('path', { d: 'M370,862 L470,862', stroke: C.ink, 'stroke-width': 20, 'stroke-linecap': 'round' }, bd); el('path', { d: 'M370,862 L470,862', stroke: C.greenL, 'stroke-width': 13, 'stroke-linecap': 'round' }, bd); el('ellipse', { cx: 420, cy: 862, rx: 15, ry: 12, fill: '#4A3A2A', stroke: C.ink, 'stroke-width': 2 }, bd); T(bd, 420, 918, 'blocked bile', { size: 22, weight: 700, anchor: 'middle' });
  A.fade(up, tAl - .1, .3); A.pop(al, tAl, .3, 270, 862); A.pop(bd, tSt, .3, 420, 862);
  sfx(tAl + .05, 'tick', .5); sfx(tSt + .05, 'tick', .5);
  // a5: CK
  const tC = S('a5') - .3;
  const cb = G(g); Box(cb, 560, 500, 460, 430, { title: 'CK · THE MUSCLE MARKER', th: 42, tsize: 24, tfill: C.rosaD });
  iconMuscle(cb, 790, 640, 1.55);
  T(cb, 790, 770, 'jumps after training', { size: 26, weight: 600, anchor: 'middle' });
  T(cb, 790, 830, 'helps to tell apart:', { size: 24, font: F.mono, anchor: 'middle', fill: C.ink2 });
  T(cb, 790, 880, '!{Muscle} or !{liver}?', { size: 36, weight: 700, anchor: 'middle', accent: C.rust, accentWeight: 700 });
  A.fade(cb, tC, .35); sfx(tC + .05, 'pop', .5);
  const tCK = W('a5', 'CK') - .15;
  [[700, 612], [790, 600], [880, 616]].forEach(([x, y], i) => { const w = G(g); const e = Enz(w, x, y, 'CK', 1); A.pop(e, tCK + i * .1, .3, x, y); A.add(t => { const u = eOut(P(t, tCK + i * .1, .9)); w.setAttribute('transform', `translate(0,${(-u * 30).toFixed(1)})`); }); });
  sfx(tCK, 'pop', .6);
  // Kamera
  shot(t0 - .1, 0, 1, 540, 300, 1.12, { d: .8 });
  shot(tG - .2, 0, 1, 300, 700, 1.32, { d: .7 });
  shot(tC - .2, 0, 1, 790, 700, 1.32, { d: .7 });
}});

// ---------------- B2: First Pass ----------------
CELLS.push({ c: 1, r: 1, code: 'B2', title: 'FIRST PASS', build(g, A) {
  section(S('b1') - .3, 2, '02 · FIRST PASS');
  const t0 = S('b1') - .2;
  const hd = G(g); T(hd, 540, 144, 'FIRST PASS', { size: 72, weight: 700, anchor: 'middle', ls: 4 }); T(hd, 540, 184, 'the first trip through the liver', { size: 26, font: F.mono, anchor: 'middle', fill: C.ink2 });
  const tF = W('b1', 'first') - .3; A.fade(hd, tF, .3); sfx(tF + .05, 'stamp', .7);
  // Tablette
  const pl = G(g); Pill(pl, 130, 810, 1.1); T(pl, 130, 898, 'swallowed', { size: 26, weight: 600, anchor: 'middle' });
  const tP = W('b1', 'pills') - .25; A.pop(pl, tP, .35, 130, 810); sfx(tP + .05, 'pop', .6);
  // Darm, Pfortader, Leber, Lebervene → Herz/Körper
  const gt = G(g); Gut(gt, 440, 812, .95); T(gt, 690, 830, 'Gut', { size: 32, weight: 700 });
  const pf = G(g); Tubeway(pf, 'M440,718 C440,650 444,580 446,500', '#A898C4', 18); T(pf, 474, 620, 'Portal vein', { size: 30, weight: 700, fill: '#5E4E86' });
  const lv = G(g); Liver(lv, 430, 390, 1.3, {}); T(lv, 236, 520, 'Liver', { size: 32, weight: 700 });
  const hv = G(g); Tubeway(hv, 'M630,372 C700,372 760,376 822,388', C.vein, 16); iconHeart(hv, 890, 392, .7); T(hv, 890, 492, 'Body', { size: 28, weight: 700, anchor: 'middle' });
  const tD = W('b2', 'gut') - .3, tPf = W('b2', 'portal') - .3, tL = W('b2', 'goes') - .3;
  A.fade(gt, Math.min(tD, S('b2') + .1), .35); A.fade(pf, tPf, .35); A.fade(lv, t0 + .1, .4); A.fade(hv, t0 + .2, .4);
  sfx(tD, 'tick', .5); sfx(tPf, 'tick', .5);
  const zu = Tag(g, 700, 300, 'first', { size: 30, fill: C.rust, w: 120 }); A.pop(zu, tL, .3, 700, 300); sfx(tL + .05, 'pop', .6);
  // Enzym in der Leber
  const enz = Enzyme(g, 520, 396, 34, null, C.green);
  const tBa = W('b3', 'breaks') - .3;
  A.fade(enz, tL + .2, .3);
  A.add(t => enz.setMouth(t > tBa && t < tBa + 2.4 ? 6 + 30 * Math.abs(Math.sin((t - tBa) * 9)) : 30));
  // Testosteron-Teilchen: Tablette → Darm → Pfortader → Leber; 7 abgebaut, 1 kommt durch
  const P1 = samplePath('M160,812 C230,812 300,800 380,792 C428,786 440,760 440,718 C440,650 444,580 446,500 C448,450 470,420 506,398');
  const P2 = samplePath('M506,398 C560,380 600,372 640,372 C710,372 770,378 836,392');
  const tS = W('b2', 'swallow') - .2, N = 8;
  for (let i = 0; i < N; i++) {
    const m = G(g); TMol(m, 0, 0, 15, { label: 'T' });
    const tA = tS + i * .2, tArr = tA + 2.3, tK = Math.max(tArr + .05, tBa + .15 + i * .26), surv = i === 3;
    A.add(t => {
      if (t < tA) { m.style.display = 'none'; return; }
      let x, y, sc = 1, op = 1;
      if (t < tArr) { [x, y] = P1.at(eIO((t - tA) / 2.3)); }
      else if (surv) { const v = P(t, W('b3', 'before') - .4, 1.2); [x, y] = v > 0 ? P2.at(eIO(v)) : P1.at(1); x += v > 0 ? 0 : (i % 3 - 1) * 16; }
      else { [x, y] = P1.at(1); x += ((i * 37) % 70) - 30; y += ((i * 53) % 50) - 30; const k = P(t, tK, .3); sc = 1 - k * .8; op = 1 - k; }
      m.style.display = op <= .01 ? 'none' : ''; m.style.opacity = op.toFixed(2);
      m.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${sc.toFixed(3)})`);
    });
    if (!surv) sfx(tK, 'tick', .35);
  }
  const ab = Stamp(g, 800, 640, 'ALMOST ALL\nBROKEN DOWN', C.red, { size: 34, w: 330, h: 110, dy: -16, rot: -5 });
  popStamp(A, ab, W('b3', 'completely') - .15, 800, 640, .9);
  const ka = T(g, 868, 530, 'hardly anything arrives', { size: 23, font: F.mono, anchor: 'middle', fill: C.red }); A.fade(ka, W('b3', 'anything') - .1, .3);
  // Kamera
  shot(t0 - .1, 1, 1, 400, 520, 1.0, { d: .8 });
  shot(tBa - .45, 1, 1, 620, 440, 1.16, { d: .7 });
}});

// ---------------- C1: 17α-Alkylierung ----------------
CELLS.push({ c: 0, r: 2, code: 'C1', title: '17α-ALKYLATION', build(g, A) {
  const t0 = S('b4') - .25;
  const L = 74, ox = 250, oy = 560;
  const mol = G(g); Testosterone(mol, ox, oy, L, { sw: 5 });
  const hd = G(g); T(hd, 100, 150, 'Testosterone skeleton', { size: 40, weight: 700 });
  const h2 = T(hd, 100, 196, '+ methyl group (CH₃) at position 17', { size: 28, weight: 600, fill: C.red });
  A.fade(mol, t0, .4); A.fade(hd, t0, .4);
  const c17 = [ox + 4.415 * L, oy - 2.309 * L], ang = 12 * Math.PI / 180, len = .95 * L;
  const me = G(g);
  for (let i = 1; i <= 7; i++) { const f = i / 7, cx = c17[0] + Math.cos(ang) * len * f, cy = c17[1] + Math.sin(ang) * len * f, hw = 2 + f * 9; el('line', { x1: (cx - Math.sin(ang) * hw).toFixed(1), y1: (cy + Math.cos(ang) * hw).toFixed(1), x2: (cx + Math.sin(ang) * hw).toFixed(1), y2: (cy - Math.cos(ang) * hw).toFixed(1), stroke: C.red, 'stroke-width': 4, 'stroke-linecap': 'round' }, me); }
  T(me, c17[0] + Math.cos(ang) * len + 8, c17[1] + Math.sin(ang) * len + 18, 'CH₃', { size: 46, weight: 700, fill: C.red });
  const tM = W('b4', 'methyl') - .2;
  A.pop(me, tM, .4, c17[0], c17[1]); sfx(tM + .05, 'pop', .8); A.fade(h2, tM, .3);
  const ring = el('circle', { cx: c17[0], cy: c17[1], r: 24, fill: 'none', stroke: C.rust, 'stroke-width': 4, 'stroke-dasharray': '7 5' }, g);
  const b17 = Badge(g, c17[0] - 14, c17[1] - 74, 17, { r: 24, fill: C.rust });
  const tPo = W('b4', 'position') - .1; A.fade(ring, tPo, .3); A.pop(b17, tPo + .1, .3, c17[0] - 14, c17[1] - 74); sfx(tPo + .1, 'tick', .7);
  const tg = Tag(g, 800, 296, '17α-alkylation', { size: 34, fill: C.red });
  const ar = Arrow(g, 'M846,324 C842,360 800,384 744,394', { color: C.red, sw: 4, len: 14, w: 8 });
  const tAl = W('b4', '17α') - .2; A.pop(tg, tAl, .35, 800, 296); A.draw(ar, tAl + .15, .3); sfx(tAl + .05, 'stamp', .7);
  // b5: Abbau-Enzym prallt ab
  const tBl = W('b5', 'blocks') - .55;
  const enz = Enzyme(g, 0, 0, 50, null, C.green);
  const el1 = txt(g, 0, 0, 'Breakdown enzyme', { size: 24, weight: 700, anchor: 'middle', fill: C.green });
  A.add(t => {
    const u = P(t, tBl, .55), v = P(t, tBl + .55, .45);
    const x = 930 - 130 * eOut(u) + 60 * eOut(v), y = 470;
    enz.setAttribute('transform', `translate(${x.toFixed(1)},${y}) rotate(200)`); el1.setAttribute('x', x.toFixed(1)); el1.setAttribute('y', y + 86);
    enz.setMouth(u > 0 && u < 1 ? 8 + 26 * Math.abs(Math.sin(u * 9)) : 30);
    enz.style.display = el1.style.display = u <= 0 ? 'none' : '';
  });
  const bar = G(g); el('line', { x1: 752, y1: 410, x2: 752, y2: 520, stroke: C.red, 'stroke-width': 9, 'stroke-linecap': 'round' }, bar);
  const bl = T(g, 660, 600, 'Breakdown !{blocked}', { size: 36, weight: 700, anchor: 'middle', accent: C.red, accentWeight: 700 });
  A.pop(bar, tBl + .55, .25, 752, 465); A.fade(bl, tBl + .6, .3); sfx(tBl + .55, 'stamp', .8); shake(tBl + .58, 5, .3);
  // überlebt die Leber → wirkt
  const rt = G(g); el('line', { x1: 80, y1: 690, x2: 1000, y2: 690, stroke: C.ink4, 'stroke-width': 1.5 }, rt);
  Pill(rt, 150, 800, 1.0); T(rt, 150, 880, 'Pill', { size: 26, weight: 700, anchor: 'middle' });
  iconLiver(rt, 500, 800, 1.05); T(rt, 500, 880, 'Liver', { size: 26, weight: 700, anchor: 'middle' });
  Arrow(rt, 'M220,800 L380,800', { color: C.ink2, sw: 4, len: 14, w: 8 }); Arrow(rt, 'M620,800 L790,800', { color: C.green, sw: 5, len: 16, w: 9 });
  T(rt, 705, 776, 'survives', { size: 26, weight: 700, anchor: 'middle', fill: C.green });
  Mark(rt, 860, 800, true, 1.1); T(rt, 860, 880, 'works', { size: 30, weight: 700, anchor: 'middle', fill: C.green });
  const tW = W('b5', 'drug') - .3; A.fade(rt, tW, .35);
  const pr = samplePath('M180,800 C300,800 400,800 500,800 C600,800 700,800 820,800');
  const mt = G(g); TMol(mt, 0, 0, 16, { label: 'T', fill: C.red });
  A.add(t => { const u = P(t, tW + .2, 1.6); mt.style.display = u <= 0 || u >= 1 ? 'none' : ''; const [x, y] = pr.at(eIO(u)); mt.setAttribute('transform', `translate(${x.toFixed(1)},${(y - 46).toFixed(1)})`); });
  sfx(W('b5', 'works') - .1, 'chime', .6);
  // Kamera
  shot(t0 - .1, 0, 2, 540, 470, 1.12, { d: .8 });
  shot(tW - .3, 0, 2, 540, 640, 1.12, { d: .7 });
}});

// ---------------- C2: der Preis · der Umweg ----------------
CELLS.push({ c: 1, r: 2, code: 'C2', title: 'THE PRICE · THE DETOUR', build(g, A) {
  const t0 = S('b6') - .3;
  const top = G(g); Box(top, 60, 70, 960, 380, { title: '17α PILL · THE PRICE', th: 40, tsize: 22, tfill: C.red });
  A.fade(top, t0, .3);
  const lv = G(g); Liver(lv, 450, 280, 1.08, {}); A.fade(lv, t0 + .1, .35);
  const glow = el('path', { d: 'M-150,-30 C-140,-82 -40,-104 60,-92 C130,-84 168,-60 150,-30 C132,0 84,14 40,30 C-10,50 -70,80 -110,64 C-150,48 -160,8 -150,-30Z', transform: 'translate(450,280) scale(1.08)', fill: C.red, opacity: 0 }, g);
  const pl = G(g); Pill(pl, 140, 250, 1.0); A.fade(pl, t0 + .1, .3);
  const tV = W('b6', 'full') - .3;
  const pin = samplePath('M190,250 C250,250 300,262 350,270');
  for (let i = 0; i < 12; i++) {
    const m = G(g); TMol(m, 0, 0, 13, { label: 'T', fill: C.red });
    const tA = S('b6') + i * .12, tx = 330 + ((i * 47) % 230), ty = 214 + ((i * 29) % 110);
    A.add(t => {
      const u = P(t, tA, .55); m.style.display = u <= 0 ? 'none' : '';
      let [x, y] = pin.at(eIO(Math.min(1, u * 1.4)));
      const v = P(t, tA + .4, .4); x = lerp(x, tx, eIO(v)); y = lerp(y, ty, eIO(v));
      m.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
    });
  }
  A.add(t => glow.setAttribute('opacity', (.3 * sstep(P(t, tV, .4)) * (0.75 + .25 * Math.sin(t * 9))).toFixed(3)));
  const zz = G(g); [[290, 150, -30], [620, 150, 30], [640, 370, 150], [270, 380, -150]].forEach(([x, y, a]) => el('path', { d: 'M0,0 l14,-10 l8,14 l14,-10', transform: `translate(${x},${y}) rotate(${a})`, fill: 'none', stroke: C.red, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, zz));
  A.fade(zz, tV + .1, .25); shake(tV + .2, 5, .35);
  const st = Stamp(g, 820, 300, 'FULL\nLOAD', C.red, { size: 46, w: 270, h: 140, dy: -22, rot: -6 });
  popStamp(A, st, tV + .15, 820, 300, 1);
  // b7: Testosteron-Undecanoat über die Lymphe
  const t7 = S('b7') - .3;
  const bx = G(g); Box(bx, 60, 480, 960, 450, { title: 'TESTOSTERONE UNDECANOATE · THE DETOUR', th: 40, tsize: 22, tfill: C.blue });
  A.fade(bx, t7, .3);
  const gt = G(g); Gut(gt, 220, 830, .55); T(gt, 220, 908, 'Gut', { size: 26, weight: 700, anchor: 'middle' });
  const pf = G(g); Tubeway(pf, 'M240,770 C270,710 350,672 418,650', C.ink4, 12, { dash: '14 10' });
  const lvr = G(g); iconLiver(lvr, 500, 620, 1.0); T(lvr, 500, 556, 'Liver', { size: 26, weight: 700, anchor: 'middle', fill: C.ink3 });
  lvr.style.filter = 'saturate(.35)';
  const ly = G(g); Tubeway(ly, 'M336,838 C470,850 640,852 760,846 C860,840 900,816 900,760 L900,650', '#E9DCA6', 16);
  T(ly, 640, 890, 'Lymph', { size: 32, weight: 700, anchor: 'middle', fill: '#8A7A2C' });
  const hb = G(g); iconHeart(hb, 900, 588, .52); T(hb, 842, 600, 'Blood', { size: 28, weight: 700, anchor: 'end', fill: C.red });
  const by = G(g); T(by, 640, 716, '!{past the liver}', { size: 30, weight: 600, anchor: 'middle', accent: C.blue, accentWeight: 700 });
  Arrow(by, 'M560,740 C600,790 700,800 760,790', { color: C.blue, sw: 4, len: 14, w: 8 });
  A.fade(gt, t7 + .1, .3); A.fade(pf, t7 + .2, .3); A.fade(lvr, t7 + .2, .3); A.fade(hb, t7 + .3, .3);
  const tLy = W('b7', 'lymph') - .35, tFt = W('b7', 'droplets') - .3, tVb = W('b7', 'past') - .55;
  A.draw(ly, tFt, .9); sfx(tLy, 'whoosh', .5); A.fade(by, tVb, .3);
  const ft = T(g, 380, 790, 'Fat droplets', { size: 26, weight: 700, fill: '#8A7A2C' }); A.fade(ft, tFt, .3);
  const PL = samplePath('M336,838 C470,850 640,852 760,846 C860,840 900,816 900,760 L900,640');
  for (let i = 0; i < 4; i++) {
    const m = G(g); el('circle', { r: 20, fill: C.fat, stroke: C.ochre, 'stroke-width': 3 }, m); TMol(m, 0, 0, 8, { label: '' });
    const tA = tFt + .1 + i * .32;
    A.add(t => { const u = P(t, tA, 2.0); m.style.display = u <= 0 || u >= 1 ? 'none' : ''; const [x, y] = PL.at(eIO(u)); m.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); });
  }
  // Kamera
  shot(t0 - .1, 1, 2, 540, 360, 1.12, { d: .7 });
  shot(t7 - .2, 1, 2, 540, 640, 1.1, { d: .7 });
}});

// ---------------- D1: vier Leberschäden ----------------
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'FOUR KINDS OF DAMAGE', build(g, A) {
  section(S('c1') - .3, 3, '03 · LIVER DAMAGE');
  const t0 = S('c1') - .1;
  const hd = T(g, 540, 118, '17α-alkylated steroids: !{4 kinds of damage}', { size: 40, weight: 700, anchor: 'middle', accent: C.red, accentWeight: 700 });
  const tV = S('c1') - .05; A.fade(hd, tV, .3);
  const PP = [[60, 160], [560, 160], [60, 560], [560, 560]], CW = 460, CH = 370;
  PP.forEach(([x, y], i) => { const ph = G(g); el('rect', { x, y, width: CW, height: CH, fill: 'none', stroke: C.ink3, 'stroke-width': 2, 'stroke-dasharray': '10 8' }, ph); T(ph, x + CW / 2, y + CH / 2 + 40, String(i + 1), { size: 120, weight: 700, anchor: 'middle', fill: C.ink4 }); A.fade(ph, tV + i * .1, .25); sfx(tV + i * .1, 'tick', .45); });
  const TT = ['MILDLY RAISED ENZYMES', 'BLOCKED BILE FLOW', 'BLOOD-FILLED CAVITIES', 'TUMORS'];
  const TW = [W('c2', 'Mildly') - .25, W('c2', 'Blocked') - .25, W('c2', 'Blood-filled') - .25, W('c2', 'tumors') - .25];
  const cards = PP.map(([x, y], i) => { const cg = G(g); Card(cg, x, y, CW, CH, TT[i], { num: i + 1, th: 52, tsize: 25 }); A.pop(cg, TW[i], .35, x + CW / 2, y + CH / 2); sfx(TW[i] + .05, 'pop', .6); return cg; });
  // 1: leicht erhöht
  const c1 = cards[0];
  el('line', { x1: 120, y1: 330, x2: 470, y2: 330, stroke: C.green, 'stroke-width': 2.5, 'stroke-dasharray': '9 6' }, c1);
  T(c1, 412, 322, 'normal limit', { size: 16, font: F.mono, fill: C.green });
  [['ALT', 190, C.ochre], ['AST', 330, C.blueL]].forEach(([n, x, col]) => { el('rect', { x: x - 40, y: 300, width: 80, height: 170, fill: col, stroke: C.ink, 'stroke-width': 2.5 }, c1); T(c1, x, 500, n, { size: 28, weight: 700, anchor: 'middle' }); Trend(c1, x + 62, 312, 1, C.red, .8); });
  el('line', { x1: 120, y1: 470, x2: 470, y2: 470, stroke: C.ink, 'stroke-width': 2.5 }, c1);
  // 2: Gallenstau + Gelbsucht
  const c2 = cards[1];
  BileDuct(c2, 740, 362, 1.0); T(c2, 590, 262, 'bile backs up', { size: 26, weight: 600, fill: C.green });
  Eye(c2, 905, 450, .62); T(c2, 905, 510, 'jaundice', { size: 26, weight: 700, anchor: 'middle', fill: C.ochre });
  // 3: Peliosis
  const c3 = cards[2];
  Liver(c3, 290, 760, 1.12, { gall: false });
  [[200, 730, 20], [260, 700, 14], [330, 726, 24], [380, 700, 12], [240, 784, 16], [300, 790, 11], [170, 760, 10]].forEach(([x, y, r]) => el('circle', { cx: x, cy: y, r, fill: '#7E2A22', stroke: C.ink, 'stroke-width': 2 }, c3));
  T(c3, 290, 906, 'Peliosis hepatis', { size: 24, font: F.mono, anchor: 'middle', fill: C.ink2 });
  // 4: Tumoren
  const c4 = cards[3];
  Liver(c4, 760, 770, 1.0, { gall: false });
  el('circle', { cx: 720, cy: 740, r: 34, fill: C.ochreL, stroke: C.ink, 'stroke-width': 3 }, c4);
  el('path', { d: 'M842,762 l10,-14 l12,8 l6,-12 l10,14 l-4,14 l-14,6 l-14,-4Z', fill: '#4A2F28', stroke: C.ink, 'stroke-width': 2 }, c4);
  T(c4, 600, 652, 'mostly benign (adenoma)', { size: 24, weight: 700, fill: C.ochre });
  T(c4, 1000, 896, 'rarely cancer', { size: 26, weight: 700, anchor: 'end', fill: C.red });
  el('line', { x1: 710, y1: 662, x2: 716, y2: 706, stroke: C.ink2, 'stroke-width': 1.5 }, c4); el('line', { x1: 900, y1: 870, x2: 862, y2: 780, stroke: C.ink2, 'stroke-width': 1.5 }, c4);
  // Kamera
  shot(t0 - .1, 0, 3, 540, 521, 1.0, { d: .7 });
  shot(TW[0] - .2, 0, 3, 290, 371, 1.45, { d: .45 });
  shot(TW[1] - .15, 0, 3, 790, 371, 1.45, { d: .45 });
  shot(TW[2] - .15, 0, 3, 290, 653, 1.45, { d: .45 });
  shot(TW[3] - .15, 0, 3, 790, 653, 1.45, { d: .45 });
}});

// ---------------- D2: Gallenstau tückisch · Spanien · Niere ----------------
CELLS.push({ c: 1, r: 3, code: 'D2', title: 'BLOCKED BILE · REGISTRY', build(g, A) {
  const t0 = S('c3') - .25;
  const bx = G(g); Box(bx, 60, 70, 960, 380, { title: 'BLOCKED BILE FROM 17α STEROIDS', th: 40, tsize: 22, tfill: C.red }); A.fade(bx, t0, .3);
  const ch = G(g);
  el('rect', { x: 120, y: 330, width: 580, height: 80, fill: C.greenL, opacity: .7 }, ch);
  T(ch, 694, 354, 'normal range', { size: 20, font: F.mono, anchor: 'end', fill: C.green });
  el('line', { x1: 120, y1: 410, x2: 700, y2: 410, stroke: C.ink, 'stroke-width': 2.5 }, ch);
  A.fade(ch, t0 + .1, .3);
  const gB = el('rect', { x: 200, y: 410, width: 100, height: 0, fill: C.greenL, stroke: C.ink, 'stroke-width': 2.5 }, g);
  const bB = el('rect', { x: 420, y: 410, width: 100, height: 0, fill: '#E6CF4A', stroke: C.ink, 'stroke-width': 2.5 }, g);
  const tGg = W('c3', 'GGT') - .2, tBi = W('c3', 'Bilirubin') - .2;
  A.add(t => { const h1 = 66 * eOut(P(t, tGg, .6)), h2 = 250 * eOut(P(t, tBi, .8)); gB.setAttribute('y', 410 - h1); gB.setAttribute('height', h1); bB.setAttribute('y', 410 - h2); bB.setAttribute('height', h2); gB.style.display = h1 < .5 ? 'none' : ''; bB.style.display = h2 < .5 ? 'none' : ''; });
  const lg = T(g, 250, 438, 'GGT', { size: 24, weight: 700, anchor: 'middle' }); A.fade(lg, tGg, .3);
  const lb = T(g, 470, 438, 'Bilirubin', { size: 24, weight: 700, anchor: 'middle' }); A.fade(lb, tBi, .3);
  const fn = T(g, 250, 322, 'almost normal', { size: 24, weight: 700, anchor: 'middle', fill: C.green }); A.fade(fn, W('c3', 'normal') - .2, .3);
  const sh = G(g); Trend(sh, 470, 132, 1, C.red, 1.1); T(sh, 540, 146, 'shoots up', { size: 28, weight: 700, fill: C.red });
  A.pop(sh, tBi + .2, .3, 470, 132); sfx(tBi + .1, 'rise', .6); sfx(tGg + .1, 'tick', .5);
  const tk = Tag(g, 840, 160, 'sneaky', { size: 34, fill: C.rust, w: 180 }); const tTk = W('c3', 'sneaky') - .25; A.pop(tk, tTk, .3, 840, 160); sfx(tTk + .05, 'stamp', .6);
  const ey = G(g); Eye(ey, 840, 300, .85); T(ey, 840, 384, 'yellow skin & eyes', { size: 24, weight: 600, anchor: 'middle' }); A.fade(ey, tBi + .5, .35);
  // c4: Spanien
  const t4 = S('c4') - .3;
  const sp = G(g); Box(sp, 60, 480, 960, 300, { title: 'SPANISH REGISTRY · STEROIDS AMONG DRUG-INDUCED LIVER INJURIES', th: 40, tsize: 19 });
  T(sp, 90, 590, '2001–2009', { size: 26, font: F.mono, weight: 600 }); T(sp, 90, 680, '2010–2013', { size: 26, font: F.mono, weight: 600 });
  A.fade(sp, t4, .3);
  const r1 = el('rect', { x: 270, y: 560, width: 0, height: 44, fill: C.ink3 }, g), r2 = el('rect', { x: 270, y: 650, width: 0, height: 44, fill: C.red }, g);
  const v1 = txt(g, 0, 594, '< 1%', { size: 32, weight: 700 }), v2 = txt(g, 0, 690, '8%', { size: 50, weight: 700, fill: C.red });
  const tE = W('c4', 'one') - .3, tAc = W('c4', 'eight') - .35;
  A.add(t => { const w1 = 52 * eOut(P(t, tE, .4)), w2 = 520 * eOut(P(t, tAc, .7)); r1.setAttribute('width', w1); r2.setAttribute('width', w2); v1.setAttribute('x', 270 + w1 + 14); v2.setAttribute('x', 270 + w2 + 14); v1.style.opacity = sstep(P(t, tE, .3)); v2.style.opacity = sstep(P(t, tAc, .3)); r1.style.display = w1 < .5 ? 'none' : ''; r2.style.display = w2 < .5 ? 'none' : ''; });
  sfx(tE, 'tick', .5); sfx(tAc + .1, 'stamp', .8);
  const rs = StudyTag(g, 90, 742, 'Robles-Díaz 2015 · 25 cases', { size: 18 }); A.fade(rs, W('c4', 'Spain') - .2, .3);
  // c5: junge Männer · Nierenversagen
  const t5 = S('c5') - .3;
  const yb = G(g); Box(yb, 60, 810, 960, 130, {}); A.fade(yb, t5, .3);
  const pm = G(g); [110, 160, 210].forEach(x => Person(pm, x, 884, .78)); T(pm, 250, 868, 'mostly young men', { size: 28, weight: 700 }); T(pm, 250, 904, 'mean age 32', { size: 24, font: F.mono, fill: C.ink2 });
  A.fade(pm, W('c5', 'young') - .25, .3);
  const kd = G(g); Kidney(kd, 580, 874, .36); Mark(kd, 620, 902, false, .5); T(kd, 660, 868, '!{Kidney failure}', { size: 28, weight: 700, accent: C.red, accentWeight: 700 }); T(kd, 660, 904, 'with extreme bilirubin', { size: 22, font: F.mono, fill: C.ink2 });
  const tNv = W('c5', 'kidney') - .3; A.fade(kd, tNv, .3); sfx(tNv + .05, 'stamp', .7);
  // Kamera
  shot(t0 - .1, 1, 3, 540, 342, 1.12, { d: .7 });
  shot(t4 + .1, 1, 3, 540, 566, 1.12, { d: .7 });
}});

// ---------------- E1: Spritze/Gel · Warnzeichen ----------------
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'INJECTION · GEL · WARNING SIGNS', build(g, A) {
  section(S('d1') - .3, 4, '04 · BOTTOM LINE');
  const t0 = S('d1') - .25;
  const bx = G(g); Box(bx, 60, 70, 960, 470, { title: 'INJECTIONS & GELS: NO FIRST PASS', th: 40, tsize: 22, tfill: C.green }); A.fade(bx, t0, .3);
  const sy = G(g); Syringe(sy, 205, 190, .8, { rot: 0 }); const ge = G(g); GelTube(ge, 200, 300, .8);
  const tSy = W('d1', 'Injections') - .2, tGe = W('d1', 'gels') - .2; A.pop(sy, tSy, .35, 205, 190); A.pop(ge, tGe, .35, 200, 300); sfx(tSy + .05, 'pop', .6); sfx(tGe + .05, 'pop', .5);
  const lvr = G(g); iconLiver(lvr, 560, 250, 1.1); T(lvr, 560, 180, 'Liver', { size: 28, weight: 700, anchor: 'middle', fill: C.ink3 });
  const by = Arrow(g, 'M318,268 C410,400 710,400 800,268', { color: C.green, sw: 7, len: 20, w: 11 });
  const bt = T(g, 560, 428, '!{bypass} the first pass', { size: 32, weight: 600, anchor: 'middle', accent: C.green, accentWeight: 700 });
  const bl = G(g); Drop(bl, 880, 240, .8); T(bl, 880, 330, 'Blood', { size: 30, weight: 700, anchor: 'middle', fill: C.red });
  A.fade(lvr, t0 + .1, .3); A.fade(bl, t0 + .15, .3);
  const tU = W('d1', 'bypass') - .25; A.draw(by, tU, .6); A.fade(bt, tU + .3, .3); sfx(tU + .1, 'whoosh', .6);
  const ok = G(g); Mark(ok, 130, 492, true, .75); T(ok, 170, 503, 'Liver damage: rare', { size: 30, weight: 700, fill: C.green });
  const tSe = W('d1', 'rare') - .3; A.fade(ok, tSe, .3); sfx(tSe + .05, 'chime', .5);
  const bad = G(g); iconHeart(bad, 580, 492, .34); Mark(bad, 628, 500, false, .5); T(bad, 664, 503, 'Blood & heart: still at risk', { size: 26, weight: 700, fill: C.red });
  const tTr = W('d1', 'blood') - .3; A.fade(bad, tTr, .3); sfx(tTr + .05, 'tick', .6);
  // d2: Warnzeichen
  const t2 = S('d2') - .3;
  const wb = G(g); Box(wb, 60, 570, 960, 362, { title: 'WARNING SIGNS', th: 42, tsize: 24, tfill: C.red }); A.fade(wb, t2, .3);
  const W3 = [[200, 'yellow eyes', W('d2', 'Yellow') - .2, p => Eye(p, 200, 684, .9)], [540, 'dark urine', W('d2', 'urine') - .3, p => Cup(p, 540, 686, .92)], [880, 'severe itching', W('d2', 'itching') - .3, p => { iconSkin(p, 880, 684, 1.0); [[-40, 0], [-10, -8], [20, 0]].forEach(([dx, dy]) => el('path', { d: `M${880 + dx},${652 + dy} l18,26 l-8,6 l20,24`, fill: 'none', stroke: C.red, 'stroke-width': 4, 'stroke-linecap': 'round' }, p)); }]];
  W3.forEach(([x, lab, tt, fn]) => { const w = G(g); fn(w); T(w, x, 790, lab, { size: 32, weight: 700, anchor: 'middle' }); A.pop(w, tt, .35, x, 690); sfx(tt + .05, 'pop', .6); });
  const az = Stamp(g, 540, 870, 'SEE A DOCTOR NOW', C.red, { size: 42, w: 540, h: 80, rot: -3 });
  popStamp(A, az, W('d2', 'doctor') - .25, 540, 870, 1);
  // Kamera
  shot(t0 - .1, 0, 4, 540, 330, 1.12, { d: .7 });
  shot(t2 - .2, 0, 4, 540, 700, 1.12, { d: .7 });
}});

// ---------------- E2: Ausblick Teil 3 + Quellen (Outro) ----------------
CELLS.push({ c: 1, r: 4, code: 'E2', title: 'NEXT UP · SOURCES', build(g, A) {
  const t0 = S('d3') - .5;
  // oben (sichtbar über der CTA-Karte)
  const tz = G(g); Kidney(tz, 190, 220, .62);
  T(tz, 330, 160, 'NEXT EPISODE · KIDNEYS', { size: 24, font: F.mono, weight: 600, fill: C.rust, ls: 2 });
  T(tz, 330, 214, 'Why creatinine can', { size: 42, weight: 700 }); T(tz, 330, 264, '“lie” if you lift', { size: 42, weight: 700 });
  A.fade(tz, t0, .4);
  // unten (sichtbar unter der CTA-Karte)
  const q = G(g); Box(q, 60, 662, 960, 262, { title: 'SOURCES (SELECTION)', th: 36, tsize: 20 });
  ['Pettersson 2008 · Br J Clin Pharmacol (15 men, lifting)', 'LiverTox (NIH) · Androgenic Steroids', 'Robles-Díaz 2015 · Aliment Pharmacol Ther (25 cases)', 'Shackleford 2003 · J Pharmacol Exp Ther (animal model)', 'Case series & registry = a link, not proof'].forEach((s, i) => T(q, 82, 730 + i * 38, s, { size: 21, font: F.mono, fill: i === 4 ? C.rust : C.ink2 }));
  A.fade(q, t0, .4);
  shot(S('d3') - .15, 1, 4, 540, 521, 1.0, { d: .7 });
  sfx(S('d3'), 'whoosh', .8);
}});
