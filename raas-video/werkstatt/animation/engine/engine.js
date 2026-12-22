// =============== Engine: one big blueprint sheet + virtual camera + TikTok HUD ===============
const stage = document.getElementById('stage');
const CELLS = window.CELLS || [];
const CAP_Y = 1352;                       // caption block centre (screen)
const SHAKES = [];
const shake = (t, amp = 10, dur = .45) => SHAKES.push({ t, amp, dur });

// caption keyword classes
const KW = window.KW || {};
const K_PHYS0 = /^(Zellkraftwerke|Kraftwerke|Kraftwerken|Mitochondrien|ATP|Energiewährung|Elektronen|Atmungskette|Shuttle|Müllabfuhr|Neubau-Schalter|PGC-1α|Immunzellen|Enzym|CD38|Muskel|Herzen|Herz|Leberzellen|Gehirn|Nervenzellen|Kalzium|Recyclingweg|Engpass|NAMPT|Insulinwirkung|Langlebigkeits-Enzyme|Zelle)$/;
const K_DRUG0 = /^(NMN|NR|NAD\+|NAD-Stoffwechsel|Niacinamid|Niacin|B3|Anabolika|Anabolika-Schäden|Testosteron|Nandrolon|Supplement|Vorstufen|Training)$/;
const K_WARN0 = /^(sinkt|frisst|Radikale|Teufelskreis|Zelltod|schwächer|sterben|steigen|schlechter|Risiko|4PY|4PY-Werte|Herzinfarkten|Schlaganfällen|kaputte|Kaputte|langsamer|leiser|nicht|keinen|Mythos|Echtes)$/;
const K_EVID0 = /^(Studien|Menschen|Labor|Ratten|zuverlässig|Viertel|Drittel|Beleg|Reagenzglas-Befund|Langzeitnutzern|Gesamtdosis|unklar|Fazit|Höchstmenge|Erwachsene|2020|Januar|erlaubt|zugelassen)$/;

const K_PHYS = KW.phys || K_PHYS0, K_DRUG = KW.drug || K_DRUG0, K_WARN = KW.warn || K_WARN0, K_EVID = KW.evid || K_EVID0;

function buildCaptions(hud) {
  const g = G(hud, { id: 'cap' });
  const bx = el('rect', { rx: 18, fill: C.paper, stroke: C.ink, 'stroke-width': 2.5, opacity: 0 }, g);
  const hl = el('rect', { rx: 10, fill: C.ochreL, opacity: 0 }, g);
  const tg = G(g);
  // chunking: <= 2 lines, line <= 21 chars, <= 5 words; break after punctuation
  const chunks = [];
  const FW = window.LANG === 'en' ? /^(and|or|but|nor|so|if|than|that|the|a|an|this|these|those|its|your|their|our|my|of|to|in|on|at|for|with|from|by|as|into|about|is|are|was|were|has|had|have|be|been|will|can|not|no|also|just|more|less|it|you|they|we|which|who|what)$/i
    : /^(und|oder|aber|bei|der|die|das|den|dem|des|ein|eine|einen|einem|in|im|an|am|auf|aus|zu|zum|zur|mit|von|vom|für|als|wie|so|es|sie|er|ist|hat|wird|noch|nach|dass|je|desto|statt|auch|viele|diese|dir|sich|mehr)$/i;
  const wrap = ws => { const lines = [[]]; let ll = 0; for (const w of ws) { const L = w[0].length + (lines[lines.length - 1].length ? 1 : 0); if (ll + L > 21 && lines[lines.length - 1].length) { lines.push([]); ll = 0; } lines[lines.length - 1].push(w); ll += w[0].length + (lines[lines.length - 1].length > 1 ? 1 : 0); } return lines; };
  TM.segments.forEach((s, si) => {
    const ws = s.words.filter(w => w[0] !== '–'), n = ws.length;
    const best = new Array(n + 1).fill(1e9), prev = new Array(n + 1).fill(-1); best[0] = 0;
    for (let i = 0; i < n; i++) { if (best[i] >= 1e9) continue; for (let j = i + 1; j <= Math.min(n, i + 6); j++) {
      const part = ws.slice(i, j), lines = wrap(part); if (lines.length > 2) break;
      const last = clean(part[part.length - 1][0]); let c = 1;
      if (j < n && FW.test(last)) c += 10;
      if (/[,:;.!?]$/.test(part[part.length - 1][0])) c -= 3;
      if (part.length === 1 && n > 1) c += 4;
      if (lines.length === 2 && Math.min(lines[0].length, lines[1].length) === 1 && part.length > 2) c += 1;
      for (let k = i; k < j - 1; k++) if (/[.!?:]$/.test(ws[k][0])) c += 6; // never run across a sentence end
      if (best[i] + c < best[j]) { best[j] = best[i] + c; prev[j] = i; }
    } }
    const cuts = []; for (let j = n; j > 0; j = prev[j]) cuts.unshift([prev[j], j]);
    cuts.forEach(([i, j]) => { const words = ws.slice(i, j); chunks.push({ words, lines: wrap(words), seg: s, si }); });
  });
  chunks.forEach((c, i) => {
    c.start = c.words[0][1] - .06;
    const nx = chunks[i + 1];
    if (nx && nx.si === c.si) c.end = nx.words[0][1] - .06;
    else { c.end = c.seg.end + .25; if (nx && nx.start != null) c.end = Math.min(c.end, nx.words[0][1] - .06); const ns = TM.segments[c.si + 1]; if (ns) c.end = Math.min(c.end, ns.start - .02); }
  });
  let cur = null, items = [];
  const FS = 66, LH = 78;
  function show(k) {
    while (tg.firstChild) tg.firstChild.remove(); items = [];
    if (!k) return;
    const n = k.lines.filter(l => l.length).length;
    k.lines.forEach((line, li) => {
      if (!line.length) return;
      const y = CAP_Y - (n - 1) * LH / 2 + li * LH + FS * .35;
      const te = el('text', { x: 540, y, 'text-anchor': 'middle', 'font-family': F.cond, 'font-weight': 700, 'font-size': FS, fill: C.ink, stroke: C.paper, 'stroke-width': 12, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, tg);
      let ci = 0;
      line.forEach((w, wi) => {
        const word = clean(w[0]);
        const sp = el('tspan', {}, te);
        const s = (wi ? ' ' : '') + w[0]; sp.textContent = s;
        if (K_WARN.test(word)) sp.setAttribute('fill', C.red);
        else if (K_DRUG.test(word)) sp.setAttribute('fill', C.blue);
        else if (K_EVID.test(word)) sp.setAttribute('fill', C.green);
        else if (K_PHYS.test(word)) sp.setAttribute('fill', C.rust);
        items.push({ te, ci: ci + (wi ? 1 : 0), n: w[0].length, t0: w[1], y });
        ci += s.length;
      });
      const wpx = te.getComputedTextLength();
      if (wpx > 900) te.setAttribute('font-size', (FS * 900 / wpx).toFixed(1));
    });
    // backing box (used where the background is busy, e.g. the poster outro)
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    tg.querySelectorAll('text').forEach(te => { const b = te.getBBox(); x0 = Math.min(x0, b.x); x1 = Math.max(x1, b.x + b.width); y0 = Math.min(y0, b.y); y1 = Math.max(y1, b.y + b.height); });
    bx.setAttribute('x', (x0 - 30).toFixed(1)); bx.setAttribute('width', (x1 - x0 + 60).toFixed(1));
    bx.setAttribute('y', (y0 - 14).toFixed(1)); bx.setAttribute('height', (y1 - y0 + 28).toFixed(1));
  }
  return function update(t, alpha, boxK = 0) {
    let k = null; for (const c of chunks) if (t >= c.start && t < c.end) { k = c; break; }
    if (k !== cur) { cur = k; show(k); }
    g.style.opacity = k ? alpha : 0;
    if (!k) return;
    bx.setAttribute('opacity', (.94 * boxK).toFixed(3));
    const age = t - k.start, sc = 1 + .07 * (1 - eOut(clamp(age / .16)));
    g.setAttribute('transform', `translate(540,${CAP_Y}) scale(${sc.toFixed(4)}) translate(-540,${-CAP_Y})`);
    let a = null; for (const it of items) if (t >= it.t0 - .04) a = it;
    if (a) {
      const p0 = a.te.getStartPositionOfChar(a.ci), wl = a.te.getSubStringLength(a.ci, a.n);
      const fs = +a.te.getAttribute('font-size');
      hl.setAttribute('x', (p0.x - 10).toFixed(1)); hl.setAttribute('width', (wl + 20).toFixed(1));
      hl.setAttribute('y', (a.y - fs * .8).toFixed(1)); hl.setAttribute('height', (fs * 1.02).toFixed(1));
      hl.setAttribute('opacity', .95);
    } else hl.setAttribute('opacity', 0);
  };
}

function init() {
  makeDefs(stage);
  const defs = stage.querySelector('defs');
  // world grid pattern (world units)
  const gp = el('pattern', { id: 'grid', width: 100, height: 100, patternUnits: 'userSpaceOnUse' }, defs);
  for (let i = 0; i < 10; i++) {
    const w = i === 0 ? 1.4 : (i === 5 ? 1 : .6), o = i === 0 ? .30 : (i === 5 ? .2 : .12);
    el('line', { x1: i * 10, y1: 0, x2: i * 10, y2: 100, stroke: '#B0704A', 'stroke-width': w, opacity: o }, gp);
    el('line', { x1: 0, y1: i * 10, x2: 100, y2: i * 10, stroke: '#B0704A', 'stroke-width': w, opacity: o }, gp);
  }
  const lg = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c, op]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, g)); };
  lg('gTopBand', [[0, C.paper, .98], [.8, C.paper, .96], [1, C.paper, 0]]);
  lg('gCapBand', [[0, C.paper, 0], [.085, C.paper, .93], [.5, C.paper, .93], [.58, C.paper, .84], [1, C.paper, .84]]);

  el('image', { href: 'paper.png', x: 0, y: 0, width: 1080, height: 1920 }, stage);
  const shakeG = G(stage);
  const world = G(shakeG, { id: 'world' });
  el('rect', { x: -400, y: -400, width: WORLD_W + 800, height: WORLD_H + 800, fill: 'url(#grid)' }, world);
  // sheet frame + zone marks
  const fr = G(world);
  el('rect', { x: 8, y: 8, width: WORLD_W - 16, height: WORLD_H - 16, fill: 'none', stroke: C.ink, 'stroke-width': 6 }, fr);
  el('rect', { x: 22, y: 22, width: WORLD_W - 44, height: WORLD_H - 44, fill: 'none', stroke: C.ink, 'stroke-width': 1.5 }, fr);
  // cells
  CELLS.forEach((cell, i) => {
    const ox = cell.c * CW, oy = cell.r * CH;
    cell.g = G(world, { transform: `translate(${ox},${oy})` });
    cell.box = [ox, oy, ox + CW, oy + CH];
    // cell frame + tag
    el('rect', { x: 36, y: 36, width: CW - 72, height: CH - 72, fill: 'none', stroke: C.ink, 'stroke-width': 2.2 }, cell.g);
    const tag = G(cell.g);
    el('rect', { x: 36, y: 36, width: 76, height: 44, fill: C.ink }, tag);
    T(tag, 74, 67, cell.code, { size: 26, font: F.mono, weight: 600, fill: C.paper, anchor: 'middle' });
    T(tag, 126, 67, cell.title, { size: 25, font: F.mono, weight: 500, fill: C.ink2, ls: 2 });
    cell.tag = tag; cell.tagW = 90 + tag.lastChild.getBBox().width + 20;
    cell.A = new Anim();
    cell.build(cell.g, cell.A, cell);
  });
  // ---------- camera ----------
  SHOTS.sort((a, b) => a.t - b.t);
  const evalShot = (k, t) => {
    const sh = SHOTS[k], p = clamp((t - sh.t) / sh.d), e = sh.ease(p), a = sh.from, b = sh.to;
    let s = Math.exp(lerp(Math.log(a.s), Math.log(b.s), e));
    if (sh.bump) s *= 1 - sh.bump * Math.sin(Math.PI * p);
    const hold = t - (sh.t + sh.d); if (hold > 0 && sh.drift) s *= 1 + sh.drift * Math.min(hold, 7);
    return { cx: lerp(a.cx, b.cx, e), cy: lerp(a.cy, b.cy, e), s };
  };
  SHOTS[0].from = SHOTS[0].to;
  for (let i = 1; i < SHOTS.length; i++) SHOTS[i].from = evalShot(i - 1, SHOTS[i].t);
  SHOTS.forEach((sh, i) => { // whoosh cues for real moves
    if (!i || sh.quiet) return;
    const dist = Math.hypot(sh.to.cx - sh.from.cx, sh.to.cy - sh.from.cy) * Math.min(sh.from.s, sh.to.s);
    const zr = Math.abs(Math.log(sh.to.s / sh.from.s));
    const mag = dist / 600 + zr * 1.6 + sh.bump * 2;
    if (mag > .35) sfx(sh.t, 'whoosh', clamp(.35 + mag * .35, .3, 1), sh.d);
  });
  if (TAKT && TAKT.einsatz) { sfx(TAKT.einsatz, 'boom', .8); SHAKES.push({ t: TAKT.einsatz, amp: 9, dur: .5 }); }
  const camAt = t => { let k = 0; for (let i = 0; i < SHOTS.length; i++) if (SHOTS[i].t <= t) k = i; return evalShot(k, t); };
  window.camAt = camAt; window.KAMERA = SHOTS.map(s => s.t);

  // ---------- HUD ----------
  const hud = G(stage, { id: 'hud' });
  const topBand = el('rect', { x: 0, y: 0, width: 1080, height: 292, fill: 'url(#gTopBand)' }, hud);
  const capBand = el('rect', { x: 0, y: 1150, width: 1080, height: 770, fill: 'url(#gCapBand)' }, hud);
  // section label
  const lab = G(hud);
  const labSq = el('rect', { x: 64, y: 197, width: 22, height: 22, fill: C.rust }, lab);
  const labT = txt(lab, 100, 219, '', { size: 31, font: F.mono, weight: 600, ls: 1 });
  const prog = [];
  const NSEC = window.NSEC || 7;
  for (let i = 0; i < NSEC; i++) prog.push(el('rect', { x: 940 - (NSEC - i) * 34 + 6, y: 201, width: 28, height: 14, fill: 'none', stroke: C.ink, 'stroke-width': 1.6 }, lab));
  // hook headline
  const hook = G(hud);
  el('rect', { x: 64, y: 190, width: 876, height: 172, fill: 'rgba(243,238,227,.98)', stroke: C.ink, 'stroke-width': 3 }, hook);
  el('rect', { x: 64, y: 190, width: 14, height: 172, fill: C.rust }, hook);
  const HK = window.HOOK || { l1: '!{AB 4. JANUAR} IN DER EU ERLAUBT', l2: 'Macht NMN deine Zellen jünger?' };
  // zu lange Zeilen in Kopf- und Schlusskarte werden kleiner gesetzt statt überzulaufen
  const fitT = (p, x, y, str, o, maxW) => { let e = T(p, x, y, str, o); const w = e.getBBox().width; if (w > maxW) { e.remove(); e = T(p, x, y, str, Object.assign({}, o, { size: Math.floor(o.size * maxW / w) })); } return e; };
  fitT(hook, 508, 268, HK.l1, { size: HK.s1 || 52, weight: 700, anchor: 'middle', accent: C.red, accentWeight: 700 }, 830);
  fitT(hook, 508, 334, HK.l2, { size: HK.s2 || 46, weight: 500, anchor: 'middle', fill: C.ink2, accent: C.rust, accentWeight: 700 }, 830);
  // flash cards (chapter punches)
  const FLASH = (window.FLASH || []).map(f => {
    const g = G(hud), col = f.col || C.red, w = f.w || 860;
    el('rect', { x: 540 - w / 2, y: 560, width: w, height: 230, fill: 'rgba(243,238,227,.96)', stroke: col, 'stroke-width': 8 }, g);
    el('rect', { x: 554 - w / 2, y: 574, width: w - 28, height: 202, fill: 'none', stroke: col, 'stroke-width': 2 }, g);
    T(g, 540, 712, f.text, { size: f.size || 110, weight: 700, fill: col, anchor: 'middle', ls: 6 });
    return Object.assign({ g }, f);
  });
  // outro CTA + disclaimer
  const cta = G(hud);
  el('rect', { x: 84, y: 560, width: 856, height: 300, fill: 'rgba(243,238,227,.97)', stroke: C.ink, 'stroke-width': 4 }, cta);
  el('rect', { x: 84, y: 560, width: 856, height: 62, fill: C.ink }, cta);
  const CT = window.CTA || { head: 'NÄCHSTES VIDEO · DU ENTSCHEIDEST', l1: 'Welches Supplement', l2: 'als Nächstes? !{↓ Kommentare}' };
  fitT(cta, 512, 603, CT.head, { size: 32, font: F.mono, weight: 600, fill: C.paper, anchor: 'middle', ls: 3 }, 820);
  // speech bubble icon
  const bub = G(cta, { transform: 'translate(190,742)' });
  if (CT.icon === 'follow') {   // „Folgen“: Rahmen mit Plus
    el('rect', { x: -66, y: -66, width: 132, height: 132, rx: 26, fill: C.ochreL, stroke: C.ink, 'stroke-width': 4 }, bub);
    el('path', { d: 'M0,-34 V34 M-34,0 H34', stroke: C.rust, 'stroke-width': 14, 'stroke-linecap': 'round' }, bub);
  } else {
    el('path', { d: 'M-62,-46 H62 A14,14 0 0 1 76,-32 V26 A14,14 0 0 1 62,40 H-6 L-34,66 L-30,40 H-62 A14,14 0 0 1 -76,26 V-32 A14,14 0 0 1 -62,-46Z', fill: C.ochreL, stroke: C.ink, 'stroke-width': 4 }, bub);
    [-30, 0, 30].forEach(x => el('circle', { cx: x, cy: -4, r: 8, fill: C.ink }, bub));
  }
  fitT(cta, 300, 718, CT.l1, { size: CT.s1 || 58, weight: 700 }, 615);
  fitT(cta, 300, 784, CT.l2, { size: CT.s2 || 50, weight: 600, accent: C.rust, accentWeight: 700 }, 615);
  const disc = G(hud);
  el('rect', { x: 64, y: 1134, width: 876, height: 52, fill: 'rgba(243,238,227,.95)', stroke: C.ink2, 'stroke-width': 1.5 }, disc);
  T(disc, 502, 1168, window.DISC || 'Nur Aufklärung · keine Kauf- oder Dosierungsempfehlung', { size: 25, font: F.mono, fill: C.ink2, anchor: 'middle' });
  const capUpd = buildCaptions(hud);

  const tOut = S(window.OUTRO_ID || 'g2'), tCTA = S(window.CTA_ID || 'g3') + (window.CTA_ID && window.CTA_ID === window.OUTRO_ID ? .05 : -.2);   // eigene Schlusstafel: Karte erst nach der Kamerafahrt
  SECTIONS.sort((a, b) => a.t - b.t);
  const hk0 = t => 1 - sstep(P(t, S('h2') + .25, .35));
  window.renderFrame = function (t) {
    const cam = camAt(t);
    let sx = 0, sy = 0, puls = 0;
    if (TAKT) {                            // kurzer Ruck beim Einsatz des Songs, danach ein kaum sichtbarer Puls auf jedem halben Takt, bis der Song ruhig wird
      if (TAKT.einsatz != null && t >= TAKT.einsatz) cam.s *= 1 + .05 * Math.exp(-(t - TAKT.einsatz) * 6);
      if (TAKT.einsatz != null && t >= TAKT.einsatz && t < (TAKT.ruhe || 1e9)) { puls = Math.exp(-((t % (2 * TAKT.schlag)) * 7)); cam.s *= 1 + .006 * puls; }
    }
    labSq.setAttribute('transform', `translate(75,208) scale(${(1 + .45 * puls).toFixed(3)}) translate(-75,-208)`);
    for (const k of SHAKES) { const d = t - k.t; if (d >= 0 && d < k.dur) { const a = k.amp * Math.exp(-d * 7); sx += a * Math.sin(d * 71); sy += a * Math.cos(d * 59); } }
    shakeG.setAttribute('transform', `translate(${sx.toFixed(2)},${sy.toFixed(2)})`);
    world.setAttribute('transform', `translate(${VX},${VY}) scale(${cam.s.toFixed(5)}) translate(${(-cam.cx).toFixed(2)},${(-cam.cy).toFixed(2)})`);
    // cull cells outside the view
    const vx0 = cam.cx - VX / cam.s, vx1 = cam.cx + (1080 - VX) / cam.s, vy0 = cam.cy - VY / cam.s, vy1 = cam.cy + (1920 - VY) / cam.s;
    for (const cell of CELLS) {
      const [x0, y0, x1, y1] = cell.box, vis = x1 > vx0 && x0 < vx1 && y1 > vy0 && y0 < vy1;
      cell.g.style.display = vis ? '' : 'none';
      // Tafel-Etikett rückt mit, wenn die Kamera hineinzoomt (sonst wäre es links angeschnitten)
      if (vis) cell.tag.setAttribute('transform', `translate(${clamp(vx0 - x0 + 24 - 36, 0, Math.max(0, CW - 72 - cell.tagW)).toFixed(1)},0)`);
      cell.A.run(t);
    }
    // HUD
    let sec = null; for (const s of SECTIONS) if (t >= s.t) sec = s;
    const outroK = sstep(P(t, tOut + .3, 1.4));
    if (sec) {
      if (labT.textContent !== sec.label) labT.textContent = sec.label;
      const age = t - sec.t; lab.style.opacity = sstep(age / .25) * (1 - outroK) * (sec.n ? 1 : 1 - hk0(t));
      labT.setAttribute('x', (100 + 24 * (1 - eOut(clamp(age / .35)))).toFixed(1));
      prog.forEach((r, i) => { r.setAttribute('fill', i + 1 < sec.n ? C.ink : (i + 1 === sec.n ? C.rust : 'none')); });
    } else lab.style.opacity = 0;
    const hk = 1 - sstep(P(t, S('h2') + .25, .35));
    hook.style.opacity = hk; hook.style.display = hk <= 0 ? 'none' : '';
    hook.setAttribute('transform', `translate(540,276) scale(${(1 + .04 * Math.sin(Math.min(t, 3) * 2.1) * (1 - clamp(t / 3))).toFixed(4)}) translate(-540,-276)`);
    for (const f of FLASH) {
      const pk = sstep(P(t, f.t0 - .05, .12)) * (1 - sstep(P(t, f.t1, .3)));
      f.g.style.display = pk <= 0 ? 'none' : ''; f.g.style.opacity = pk;
      f.g.setAttribute('transform', `translate(540,675) scale(${(1.25 - .25 * eOut(P(t, f.t0 - .05, .25))).toFixed(4)}) translate(-540,-675)`);
    }
    const ck = sstep(P(t, tCTA, .45));
    cta.style.display = ck <= 0 ? 'none' : ''; cta.style.opacity = ck;
    cta.setAttribute('transform', `translate(0,${(30 * (1 - eOut(P(t, tCTA, .5)))).toFixed(1)})`);
    disc.style.opacity = ck; disc.style.display = ck <= 0 ? 'none' : '';
    topBand.style.opacity = 1 - .75 * outroK; capBand.style.opacity = 1 - .7 * outroK;
    capUpd(t, 1, outroK);
  };
  window.TOTAL = TM.total;
}

const FL = ["400 20px 'Plex Cond'", "italic 400 20px 'Plex Cond'", "500 20px 'Plex Cond'", "600 20px 'Plex Cond'", "700 20px 'Plex Cond'", "400 20px 'Plex Mono'", "500 20px 'Plex Mono'", "600 20px 'Plex Mono'", "italic 400 20px 'Plex Serif'", "italic 500 20px 'Plex Serif'", "400 20px 'Plex Serif'"];
Promise.all(FL.map(f => document.fonts.load(f))).then(() => { init(); return document.fonts.ready; }).then(() => { window.READY = true; });
