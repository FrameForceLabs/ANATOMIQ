// VORBILD: fünf Tafeln aus Folge 6 (Niere). So dicht, so wortgenau und in diesem Stil sollen neue Tafeln sein.
// Nur zum Lernen. Nicht kopieren, sondern für das neue Thema eigene Bilder finden.
window.CELLS = window.CELLS || [];
window.HOOK = { l1: '!{KREATININ} ZU HOCH?', l2: 'Warum der Wert bei Kraftsportlern lügt' };
window.CTA = { head: 'NÄCHSTES VIDEO · DU ENTSCHEIDEST', l1: 'Welche Werte', l2: 'als Nächstes? !{↓ Kommentare}' };

// ======== A1 HOOK: starkes Bild ab t = 0, dann pro Wort ein Auftritt ========
// h1: „Kreatinin zu hoch. Sind deine Nieren kaputt?“
// h2: „Bei Kraftsportlern lügt dieser Wert oft. Und manchmal versteckt er echte Schäden.“
CELLS.push({ c: 0, r: 0, code: 'A1', title: 'NIERENWERTE · TEIL 3/3', build(g, A) {
  section(0, 0, 'NIERENWERTE · TEIL 3/3');
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  const poster = G(g);
  T(poster, 80, 200, 'NIERENWERTE', { size: 110, weight: 700, ls: 4 });
  T(poster, 84, 250, 'Kreatinin, Cystatin C und Harnstoff · Teil 3/3', { size: 33, font: F.serif, italic: true, fill: C.ink2 });
  T(poster, 1000, 120, 'DATENBLATT 06', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  el('line', { x1: 80, y1: 274, x2: 1000, y2: 274, stroke: C.ink, 'stroke-width': 3 }, poster);
  A.fade(poster, S('h2') + .5, .5);
  // Befund
  const ls = LabSheet(g, 80, 330, 560, [{ name: 'Kreatinin', unit: 'mg/dl' }, { name: 'eGFR', unit: 'ml/min' }, { name: 'Cystatin C', unit: 'mg/l' }], { title: 'BEFUND · NIERE', rh: 84, fs: 40, ux: 270, vx: 80 });
  A.fade(ls, .1, .35);
  const tH = W('h1', 'hoch') - .3;
  [['hoch', C.red, 1], ['niedrig', C.red, -1], ['?', C.rust, 0]].forEach(([v, c, d], i) => {
    const r = ls.rows[i]; r.val.textContent = v; r.val.setAttribute('fill', c);
    A.fade(r.val, tH + i * .16, .2); sfx(tH + i * .16, 'tick', .5);
    if (d) { const tr = Trend(g, 604, r.y, d, C.red, 1.1); A.pop(tr, tH + i * .16, .3, 604, r.y); }
  });
  // Niere „kaputt?“
  const kd = G(g); Kidney(kd, 800, 480, .9);
  const tN = W('h1', 'Nieren') - .25; A.pop(kd, tN, .35, 800, 480); sfx(tN + .05, 'pop', .6);
  const ck = el('path', { d: 'M736,420 L766,452 L748,478 L784,512 L770,540', fill: 'none', stroke: C.red, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  const tK = W('h1', 'kaputt') - .12; A.draw(ck, tK, .25); sfx(tK, 'whip', .5); shake(tK + .05, 4, .3);
  const kq = T(g, 790, 345, 'kaputt?', { size: 46, weight: 700, anchor: 'middle', fill: C.red }); A.fade(kq, tK, .25);
  // h2: Kraftsportler · lügt · versteckt
  const tL = W('h2', 'Kraftsportlern') - .2;
  const lf = G(g); Body(lf, 190, 820, .6, 1);
  T(lf, 290, 818, 'Kraftsportler', { size: 40, weight: 700 });
  T(lf, 292, 856, 'viel Muskelmasse', { size: 24, font: F.mono, fill: C.ink2 });
  A.pop(lf, tL, .35, 190, 820); sfx(tL + .05, 'pop', .7);
  const tLu = W('h2', 'lügt') - .1;
  const st = Stamp(g, 360, 600, 'FEHLALARM?', C.rust, { size: 46, w: 380, rot: -7 });
  popStamp(A, st, tLu, 360, 600, .9);
  const tV = W('h2', 'versteckt') - .25;
  const det = Detail(g, 760, 520, 26, 800, 790, 100, 'VERSTECKT', { labAng: -2.6 });
  const gl = Glomerulus(det.inner, 800, 796, 60, { scar: true, seed: 7 });
  A.fade(det, tV, .35); sfx(tV + .05, 'whoosh', .6);
  A.fade(gl.scar, W('h2', 'Schäden') - .2, .3);
  const es = T(g, 800, 936, 'echte Schäden', { size: 34, weight: 700, anchor: 'middle', fill: C.red });
  A.fade(es, W('h2', 'Schäden') - .2, .3); sfx(W('h2', 'Schäden') - .15, 'stamp', .6);
  // Kamera
  shot(0, 0, 0, 380, 560, 1.22, { d: .01 });
  shot(tN - .35, 0, 0, 545, 520, 1.14, { d: .5 });   // Befund ganz + Niere im Bild
  shot(S('h2') - .15, 0, 0, 540, 521, 1.0, { d: .6 });
  shot(tV - .2, 0, 0, 545, 610, 1.08, { d: .7 });
}});

// ======== C1 STUDIE + LEITLINIE + STÖRFAKTOREN: drei Kästen, die Kamera wandert nach unten ========
// b3: „In einer Studie hing Kreatinin klar mit der Muskelmasse zusammen. Cystatin C nicht.“
// b4: „Die internationale Nieren-Leitlinie nennt Cystatin C deshalb ausdrücklich auch für Bodybuilder.“
// b5: „Aber Achtung: Kortison, Schilddrüse und Entzündungen können es verfälschen.“
CELLS.push({ c: 0, r: 2, code: 'C1', title: 'STUDIE · LEITLINIE', build(g, A) {
  const t0 = S('b3') - .25;
  const sb = G(g); Box(sb, 60, 70, 960, 410, { title: 'STUDIE: MUSKELMASSE GEGEN BLUTWERT', th: 40, tsize: 22 });
  A.fade(sb, t0, .35); sfx(t0 + .05, 'whoosh', .5);
  const plot = (x0, lab, col, rising, tDots, tLine) => {
    const pg = G(g);
    el('path', { d: `M${x0},140 L${x0},390 L${x0 + 380},390`, fill: 'none', stroke: C.ink, 'stroke-width': 2.5 }, pg);
    T(pg, x0 + 380, 418, 'Muskelmasse →', { size: 20, font: F.mono, anchor: 'end', fill: C.ink2 });
    T(pg, x0 + 14, 152, lab, { size: 30, weight: 700, fill: col });
    A.fade(pg, t0 + .1, .3);
    const rr = RNG(rising ? 11 : 23), dots = G(g);
    for (let i = 0; i < 22; i++) { const u = .04 + .92 * rr(); const x = x0 + 22 + u * 340; const base = rising ? 362 - u * 168 : 280; const y = base + (rr() - .5) * (rising ? 62 : 74); el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 7.5, fill: col, opacity: .8, stroke: C.ink, 'stroke-width': 1.2 }, dots); }
    A.fade(dots, tDots, .45); sfx(tDots + .05, 'tick', .5);
    const ln = el('path', { d: rising ? `M${x0 + 20},362 L${x0 + 372},190` : `M${x0 + 20},280 L${x0 + 372},280`, fill: 'none', stroke: col === C.green ? '#2F5A37' : '#8A6420', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
    A.draw(ln, tLine, .5);
  };
  plot(110, 'Kreatinin', C.ochre, true, W('b3', 'Kreatinin') - .2, W('b3', 'zusammen') - .35);
  plot(590, 'Cystatin C', C.green, false, W('b3', 'Cystatin') - .2, W('b3', 'nicht') - .25);
  const l1 = T(g, 130, 205, 'klarer Zusammenhang', { size: 24, weight: 700, fill: '#8A6420' }); A.fade(l1, W('b3', 'zusammen') - .1, .3);
  const l2 = T(g, 960, 215, 'kein Zusammenhang', { size: 24, weight: 700, anchor: 'end', fill: '#2F5A37' }); A.fade(l2, W('b3', 'nicht') - .1, .3);
  sfx(W('b3', 'nicht') - .1, 'chime', .5);
  const sm = T(g, 960, 152, 'schematisch', { size: 18, font: F.mono, anchor: 'end', fill: C.ink3 }); A.fade(sm, t0 + .2, .3);
  const sy = StudyTag(g, 80, 455, 'Baxmann 2008 · 206 Gesunde', { size: 17 }); A.fade(sy, W('b3', 'Studie') - .15, .3);
  // b4: Leitlinie
  const tL = S('b4') - .25;
  const lb = G(g); Box(lb, 60, 500, 960, 210, { title: 'INTERNATIONALE NIEREN-LEITLINIE · KDIGO 2024', th: 40, tsize: 22 });
  DocIcon(lb, 150, 614, .76);
  T(lb, 232, 584, 'Cystatin C nutzen, wenn Kreatinin täuscht:', { size: 27, weight: 600 });
  T(lb, 1004, 698, 'Leitlinie, Tabelle 8', { size: 18, font: F.mono, anchor: 'end', fill: C.ink3 });
  A.fade(lb, tL, .35); sfx(tL + .05, 'whoosh', .5);
  const tA = W('b4', 'ausdrücklich') - .2;
  const hl = el('rect', { x: 226, y: 614, width: 0, height: 48, fill: C.ochreL, opacity: .9 }, g);
  A.add(t => hl.setAttribute('width', (472 * eOut(P(t, tA, .5))).toFixed(1)));
  sfx(tA + .05, 'whip', .4);
  const bb = T(g, 240, 650, 'Bodybuilder · Extremsport', { size: 36, weight: 700 }); A.fade(bb, W('b4', 'Cystatin') - .2, .3);
  const tBo = W('b4', 'Bodybuilder') - .25;
  const bp = G(g); Body(bp, 770, 646, .4, 1); A.pop(bp, tBo, .3, 770, 646);
  const bm = Mark(g, 872, 640, true, .8); A.pop(bm, tBo + .15, .3, 872, 640); sfx(tBo + .1, 'chime', .6);
  // b5: Störfaktoren
  const tW = S('b5') - .25;
  const wb = G(g); Box(wb, 60, 730, 960, 210, { title: 'ACHTUNG · AUCH CYSTATIN C HAT STÖRFAKTOREN', th: 40, tsize: 22, tfill: C.red });
  A.fade(wb, tW, .35); sfx(W('b5', 'Achtung') - .1, 'stamp', .6);
  const it = [[190, 'Kortison', W('b5', 'Kortison') - .2, p => Pill(p, 190, 828, 1.1, { c1: C.ochre })],
              [440, 'Schilddrüse', W('b5', 'Schilddrüse') - .2, p => Thyroid(p, 440, 828, .82)],
              [690, 'Entzündungen', W('b5', 'Entzündungen') - .2, p => Flame(p, 690, 826, .8)]];
  it.forEach(([x, lab, t, draw]) => { const c = G(g); draw(c); T(c, x, 916, lab, { size: 28, weight: 700, anchor: 'middle' }); A.pop(c, t, .3, x, 828); sfx(t + .05, 'pop', .6); });
  const tVf = W('b5', 'verfälschen') - .25;
  const vf = G(g); Trend(vf, 875, 815, 1, C.red, 1.2); Trend(vf, 925, 829, -1, C.blue, 1.2);
  T(vf, 900, 916, 'verfälscht', { size: 28, weight: 700, anchor: 'middle', fill: C.red });
  A.pop(vf, tVf, .3, 900, 822); sfx(tVf + .05, 'whip', .5);
  // Kamera
  shot(t0 - .05, 0, 2, 540, 280, 1.08, { d: .8 });
  shot(tL - .15, 0, 2, 540, 566, 1.05, { d: .7 });
  shot(tW - .1, 0, 2, 540, 720, 1.09, { d: .7 });
}});

// ---------------- C2: Harnstoff ----------------

// ======== D1 FALLSERIE + MECHANISMUS: Menschen zählen, Organ verändert sich, Vermutung als Vermutung ========
// d1: „Jetzt zu Anabolika. Eine Fallserie: zehn Kraftsportler mit Nierenschaden nach jahrelangem Konsum.“
// d2: „Neun hatten Narben in den Nierenfiltern.“
// d3: „Vermutlich überlasten die Muskelmasse und die Hormone selbst die Filter.“
CELLS.push({ c: 0, r: 3, code: 'D1', title: 'FALLSERIE · NARBEN', build(g, A) {
  section(S('d1') - .3, 4, '04 · ANABOLIKA & NIERE');
  const t0 = S('d1') - .2;
  const tFs = W('d1', 'Fallserie') - .25;
  const fb = G(g); Box(fb, 60, 70, 960, 410, { title: 'FALLSERIE · 10 KRAFTSPORTLER', th: 44, tsize: 24, tfill: C.rustD });
  T(fb, 1004, 100, 'Herlitz 2010 · J Am Soc Nephrol', { size: 18, font: F.mono, anchor: 'end', fill: C.paper });
  A.fade(fb, tFs, .35); sfx(tFs + .05, 'whoosh', .6);
  const tZ = W('d1', 'zehn') - .2, tNs = W('d1', 'Nierenschaden') - .2, tNe = W('d2', 'Neun') - .15;
  const ppl = [];
  for (let i = 0; i < 10; i++) { const x = 150 + (i % 5) * 125, y = 195 + Math.floor(i / 5) * 165, w = G(g); const b = Body(w, x, y, .5, 1); A.pop(w, tZ + i * .06, .25, x, y); ppl.push({ w, b, x, y }); }
  sfx(tZ, 'pop', .6); sfx(tZ + .3, 'pop', .5);
  A.add(t => ppl.forEach(({ b }, i) => b.setCol(t < tNs ? C.ink2 : (i === 9 && t > tNe ? C.ink4 : C.rust))));
  sfx(tNs + .05, 'stamp', .5);
  const tg1 = Tag(g, 300, 452, 'alle mit Nierenschaden', { size: 24, fill: C.red }); A.pop(tg1, tNs, .3, 300, 452, tNe - .1);
  const tg2 = Tag(g, 300, 452, '9 × Narben in den Filtern', { size: 24, fill: C.rustD }); A.pop(tg2, tNe, .3, 300, 452);
  const one = T(g, 650, 458, '1 × vergrößerte Filter', { size: 20, font: F.mono, anchor: 'middle', fill: C.ink3 }); A.fade(one, tNe + .2, .3);
  sfx(tNe + .05, 'stamp', .7);
  const tJ = W('d1', 'jahrelangem') - .2;
  const jk = G(g); Syringe(jk, 860, 180, .8); Pill(jk, 880, 250, .9);
  T(jk, 870, 330, 'jahrelanger', { size: 30, weight: 700, anchor: 'middle' }); T(jk, 870, 366, 'Konsum', { size: 30, weight: 700, anchor: 'middle' });
  A.fade(jk, tJ, .35); sfx(tJ + .05, 'tick', .6);
  // Nierenfilter: gesund → vernarbt
  const gw = G(g);
  const gh = Glomerulus(gw, 300, 700, 130, { seed: 5 });
  const gs = Glomerulus(gw, 300, 700, 130, { seed: 5, scar: true });
  A.fade(gw, S('d2') - .25, .35);
  const tNa = W('d2', 'Narben') - .2;
  A.fade(gs, tNa, .5); sfx(tNa + .05, 'whip', .6); shake(tNa + .1, 4, .3);
  const lbl = G(g); T(lbl, 300, 902, 'Narben im Filter (FSGS)', { size: 32, weight: 700, anchor: 'middle', fill: C.rustD });
  T(lbl, 300, 934, 'fokal-segmentale Glomerulosklerose', { size: 18, font: F.mono, anchor: 'middle', fill: C.ink2 });
  A.fade(lbl, tNa + .2, .35);
  // d3: vermuteter Mechanismus
  const tVm = W('d3', 'Vermutlich') - .2;
  const vt = Tag(g, 790, 540, 'VERMUTUNG', { size: 24, fill: '#FBF8F1', stroke: C.rust, color: C.rust }); A.pop(vt, tVm, .3, 790, 540); sfx(tVm + .05, 'tick', .6);
  const tMm = W('d3', 'Muskelmasse') - .25, tHo = W('d3', 'Hormone') - .25;
  const r1 = G(g); Body(r1, 625, 655, .42, 1); T(r1, 686, 648, 'mehr Muskelmasse', { size: 30, weight: 700 }); T(r1, 688, 680, 'Filter arbeiten am Limit', { size: 18, font: F.mono, fill: C.ink2 });
  A.pop(r1, tMm, .3, 625, 655); sfx(tMm + .05, 'pop', .6);
  const r2 = G(g); TMol(r2, 625, 795, 30); T(r2, 686, 790, 'Hormone', { size: 30, weight: 700 }); T(r2, 688, 822, 'wirken direkt auf die Filter?', { size: 18, font: F.mono, fill: C.ink2 });
  A.pop(r2, tHo, .3, 625, 795); sfx(tHo + .05, 'pop', .6);
  const ar1 = Arrow(g, 'M570,650 L448,672', { color: C.red, sw: 5, len: 18, w: 9 }); A.draw(ar1, tMm + .2, .35);
  const ar2 = Arrow(g, 'M570,792 L448,752', { color: C.red, sw: 5, len: 18, w: 9 }); A.draw(ar2, tHo + .2, .35);
  // Überlastung: Filter pulsiert
  const tUe = W('d3', 'überlasten') - .15;
  A.add(t => { const k = P(t, tUe, 2.2); const sc = k > 0 && k < 1 ? 1 + .045 * Math.sin(k * Math.PI * 7) * Math.sin(k * Math.PI) : 1; gw.setAttribute('transform', `translate(300,700) scale(${sc.toFixed(4)}) translate(-300,-700)`); });
  sfx(tUe, 'rise', .5);
  // Kamera
  shot(t0 - .05, 0, 3, 540, 270, 1.08, { d: .8 });
  shot(S('d2') - .35, 0, 3, 540, 521, 1.0, { d: .7 });
  shot(S('d3') - .25, 0, 3, 540, 700, 1.06, { d: .7 });
}});

// ---------------- D2: spät erkannt · Verlauf ----------------

// ======== E1 MERKE ========
// e1: „Merke: Bei viel Muskeln sagen Cystatin C und Eiweiß im Urin mehr als Kreatinin.“
CELLS.push({ c: 0, r: 4, code: 'E1', title: 'MERKE', build(g, A) {
  section(S('e1') - .3, 5, '05 · MERKE');
  const t0 = S('e1') - .2;
  const cd = G(g); Card(cd, 70, 100, 940, 700, 'MERKE · BEI VIEL MUSKELN', { th: 66, tsize: 36 });
  A.fade(cd, t0, .35); sfx(W('e1', 'Merke') - .05, 'stamp', .8);
  [330, 520].forEach(y => { const ln = el('line', { x1: 100, y1: y, x2: 980, y2: y, stroke: C.ink4, 'stroke-width': 2, 'stroke-dasharray': '8 6' }, g); A.fade(ln, t0 + .2, .3); });
  const row = (y, ok, head, hcol, s1, s2, t, extra) => {
    const r = G(g); Mark(r, 150, y - 18, ok, 1.15);
    T(r, 214, y, head, { size: 62, weight: 700, fill: hcol });
    T(r, 216, y + 46, s1, { size: 23, font: F.mono, fill: C.ink2 });
    if (s2) T(r, 216, y + 78, s2, { size: 23, font: F.mono, fill: ok ? C.ink2 : C.rust });
    if (extra) extra(r);
    A.pop(r, t, .35, 540, y - 20); sfx(t + .05, ok ? 'chime' : 'tick', .6);
  };
  row(236, true, 'Cystatin C', C.green, 'hängt kaum von der Muskelmasse ab', 'Leitlinie: oft mit Kreatinin kombiniert', W('e1', 'Cystatin') - .25);
  row(426, true, 'Eiweiß im Urin', C.blue, 'früher Hinweis auf Schäden an den Filtern', '(Albumin im Urin)', W('e1', 'Eiweiß') - .2, r => UrineCup(r, 905, 410, .8));
  row(616, false, 'Kreatinin allein', C.ink3, 'bei viel Muskeln oft falsch hoch', 'nicht direkt nach hartem Training messen', W('e1', 'mehr') - .15);
  shot(S('e1') - .25, 0, 4, 540, 450, 1.08, { d: .8 });
}});

// ======== E2 QUELLEN (letzte Tafel) ========
// e2: „Welche Werte soll ich als Nächstes erklären? Schreib's in die Kommentare.“
CELLS.push({ c: 1, r: 4, code: 'E2', title: 'SERIE · QUELLEN', build(g, A) {
  const t0 = S('e2') - .4;
  // oben: sichtbar über der CTA-Karte (y 100–330). Hier z. B. drei kleine Karten zur Serie oder ein Bild zur Schlussfrage.
  const sr = G(g);
  T(sr, 80, 150, 'SERIE BLUTWERTE · KOMPLETT', { size: 26, font: F.mono, weight: 600, fill: C.rust, ls: 2 });
  [['Blut', 'Blutbild · Fette · ApoB', C.red], ['Leber', 'ALT · AST · GGT', C.ochre], ['Niere', 'Kreatinin · Cystatin C', C.blue]].forEach(([head, sub, col], i) => {
    const x = 80 + i * 310;
    el('rect', { x, y: 176, width: 290, height: 156, fill: '#FBF8F1', stroke: C.ink, 'stroke-width': 3 }, sr);
    Badge(sr, x + 46, 214, i + 1, { r: 20, fill: col });
    T(sr, x + 26, 286, head, { size: 46, weight: 700 });
    T(sr, x + 26, 318, sub, { size: 20, font: F.mono, fill: C.ink2 });
  });
  A.fade(sr, t0, .4);
  // Mitte (y 340–650) frei lassen: dort liegt die CTA-Karte der Engine. Unten: Quellen, kurz (höchstens 58 Zeichen je Zeile).
  const q = G(g); Box(q, 60, 662, 960, 262, { title: 'QUELLEN (AUSWAHL)', th: 36, tsize: 20 });
  ['Baxmann 2008 · Clin J Am Soc Nephrol (206 Gesunde)', 'KDIGO 2024 · CKD-Leitlinie, Tabelle 8 (Cystatin C)', 'Herlitz 2010 · J Am Soc Nephrol (10 Fälle)', 'Fallserie = Zusammenhang, kein Beweis'].forEach((s, i) => T(q, 82, 734 + i * 42, s, { size: 22, font: F.mono, fill: i === 3 ? C.rust : C.ink2 }));
  A.fade(q, t0, .4);
  shot(S('e2') - .45, 1, 4, 540, 521, 1.0, { d: .6 });   // früh genug, damit die CTA-Karte nicht über der Merke-Tafel liegt
  sfx(S('e2') - .45, 'whoosh', .8);
}});
