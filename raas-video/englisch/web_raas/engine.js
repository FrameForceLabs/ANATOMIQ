// ---------- timing access ----------
const TM = window.TIMING; const AK = {"a1": {"Renin": "renin", "steuert": "controls"}, "b3": {"Beta": "beta", "Druck": "pressure", "Kochsalz": "salt", "Macula": "macula", "Sympathikus": "sympathetic", "Sympathetic nerves": "sympathetic"}, "b4": {"Renin": "renin", "juxtaglomerulären": "juxtaglomerular"}, "c1": {"Angiotensin": "angiotensin", "Angiotensinogen": "angiotensinogen", "Renin": "Renin", "kaum": "barely", "zehn": "ten", "zu": "into"}, "c2": {"ACE": "ACE", "Endothel": "endothelium", "Endothelium": "endothelium"}, "c3": {"Angiotensin": "angiotensin", "Wirkhormon": "active", "trennt": "cuts"}, "c4": {"baut": "breaks", "gefäßerweiternde": "bradykinin"}, "d1": {"AT1-Rezeptor": "AT1", "bindet": "binds"}, "d2": {"ADH-Ausschüttung": "ADH", "Aldosteron": "aldosterone", "Arteriolen": "arterioles", "Durst": "thirst", "Nebennierenrinde": "adrenal", "verengen": "narrow", "Aldosterone": "aldosterone", "adrenal cortex": "adrenal"}, "d3": {"Aldosteron": "aldosterone", "Natriumkanäle": "channels", "Sammelrohr": "collecting", "Aldosterone": "aldosterone", "collecting duct": "collecting"}, "d4": {"Kalium": "Potassium", "Wasser": "water"}, "d5": {"Volumen": "volume", "Gefäßwiderstand": "resistance", "Blutdruck": "pressure", "Volume": "volume", "Blood pressure": "pressure"}, "d6": {"Fibrose": "fibrosis"}, "e2": {"Betablocker": "Beta", "drosseln": "reduce", "Beta blockers": "Beta"}, "e3": {"Aliskiren": "Aliskiren", "hemmt": "blocks"}, "e4": {"ACE-Hemmer": "ACE", "weniger": "less", "ACE inhibitors": "ACE"}, "e5": {"Bradykinin": "bradykinin", "Reizhusten": "cough"}, "e6": {"Sartane": "Sartans", "blockieren": "block", "Sartans": "Sartans"}, "e7": {"vorhanden": "there"}, "e8": {"Bradykinin": "Bradykinin"}, "e9": {"Mineralokortikoid-Rezeptor-Antagonisten": "Mineralocorticoid", "blockieren": "block", "mineralocorticoid receptor antagonists": "Mineralocorticoid"}, "f2": {"Schleifendiuretika": "Loop", "hemmen": "block", "Loop diuretics": "Loop"}, "f4": {"Thiazide": "Thiazides", "hemmen": "block", "Thiazides": "Thiazides"}, "f5": {"Kaliumsparende": "Potassium-sparing", "blockieren": "block"}, "f6": {"Kaliumverlust": "loss"}, "f7": {"Volumenverlust": "losing"}, "g1": {"Diuretika": "diuretics", "RAS-Blocker": "RAS", "Diuretics": "diuretics", "RAS blocker": "RAS"}, "g2": {"Diuretikum": "diuretic", "Gegenregulation": "response", "Kaliumverlust": "potassium", "RAAS": "RAAS", "blockiert": "blocks", "Diuretic": "diuretic", "counter-response": "response"}, "g3": {"Leitlinien": "guidelines"}, "g4": {"ONTARGET-Studie": "ONTARGET", "Patienten": "patients"}, "g6": {"Aliskiren": "aliskiren", "empfohlen": "recommended"}, "g5": {"Hyperkaliämie": "high", "Hypotonie": "low", "Nierenfunktionsstörungen": "kidney", "High potassium": "high", "Low blood pressure": "low"}, "h1": {"MRA": "MRA", "Sterblichkeit": "mortality", "MRAs": "MRA"}, "h2": {"Kalium": "potassium"}, "h4": {"Arteriole": "arteriole", "Prostaglandine": "prostaglandins"}, "h5": {"Diuretikum": "diuretic", "RAS-Blocker": "RAS", "Diuretic": "diuretic", "RAS blocker": "RAS"}, "h6": {"Filtrationsdruck": "filtration", "filtration pressure": "filtration"}, "h7": {"Nierenversagen": "failure", "Triple": "triple"}};
const SEG = {}; TM.segments.forEach(s => SEG[s.id] = s);
const S = id => SEG[id].start, E = id => SEG[id].end;
function W(id, word, occ = 0) { word = (AK[id] || {})[word] || word; const s = SEG[id]; let c = 0; for (const w of s.words) { if (w[0].includes(word)) { if (c === occ) return w[1]; c++; } } console.warn('word?', id, word); return s.start; }
function WX(id, word, occ = 0) { word = (AK[id] || {})[word] || word; const s = SEG[id]; let c = 0; for (const w of s.words) { if (w[0].replace(/[.,:;!?–„“]/g, '') === word) { if (c === occ) return w[1]; c++; } } console.warn('wordX?', id, word); return s.start; }
function WE(id, word, occ = 0) { word = (AK[id] || {})[word] || word; const s = SEG[id]; let c = 0; for (const w of s.words) { if (w[0].includes(word)) { if (c === occ) return w[2]; c++; } } return s.end; }

const stage = document.getElementById('stage');
const SCENES = window.SCENES || [];
const WIPE = .7;

// ---------- caption keyword colouring ----------
const DRUG = /^(Beta|blockers?|Aliskiren|aliskiren|ACE|inhibitors?|ramipril|[Ss]artans?|candesartan|MRAs?|Mineralocorticoid|antagonists|spironolactone|[Dd]iuretics?|furosemide|Thiazides|thiazides|hydrochlorothiazide|Potassium-sparing|amiloride|RAS|painkillers|ibuprofen|diclofenac|drugs|Loop)$/;
const PHYS = /^([Rr]enin|renin-angiotensin-aldosterone|[Aa]ngiotensin|angiotensinogen|aldosterone|[Bb]radykinin|RAAS|AT1|receptors?|macula|densa|juxtaglomerular|kidneys?|sodium|potassium|Potassium|channels|cotransporter|prostaglandins|ADH|glomerulus|arterioles?|endothelium|two|one)$/;
const WARN = /^(cough|angioedema|high|low|failure|triple|whammy|not|no|collapses|loss|Neither|careful)$/;

function chunkWords(words) {
  const MAXL = 43, chunks = []; let cur = [], lines = [[]], lineLen = 0;
  const flush = () => { if (cur.length) chunks.push({ words: cur, lines }); cur = []; lines = [[]]; lineLen = 0; };
  words.forEach((w, i) => {
    const L = w[0].length + 1;
    if (lineLen + L > MAXL) {
      if (lines.length === 2) flush(); else { lines.push([]); lineLen = 0; }
    }
    cur.push(w); lines[lines.length - 1].push(w); lineLen += L;
    // prefer break after punctuation when the chunk is reasonably full
    const fill = (lines.length - 1) * MAXL + lineLen;
    if (/[,:;–]$|[.!?]$/.test(w[0]) && fill > 52 && i < words.length - 2) flush();
  });
  flush();
  return chunks;
}

function init() {
  makeDefs(stage);
  el('image', { href: 'paper.png', x: 0, y: 0, width: 1080, height: 1920 }, stage);
  // outer frame
  const fr = G(stage);
  el('rect', { x: 30, y: 30, width: 1020, height: 1860, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, fr);
  el('rect', { x: 40, y: 40, width: 1000, height: 1840, fill: 'none', stroke: C.ink, 'stroke-width': .8 }, fr);
  // zone marks on frame
  for (let i = 0; i < 6; i++) { const y = 40 + (i + .5) * 1840 / 6; T(fr, 35, y + 6, 'ABCDEF'[i], { size: 13, font: F.mono, fill: C.ink2, anchor: 'middle' }); T(fr, 1045, y + 6, 'ABCDEF'[i], { size: 13, font: F.mono, fill: C.ink2, anchor: 'middle' }); }
  for (let i = 0; i < 4; i++) { const x = 40 + (i + .5) * 1000 / 4; T(fr, x, 37, String(i + 1), { size: 13, font: F.mono, fill: C.ink2, anchor: 'middle' }); T(fr, x, 1888, String(i + 1), { size: 13, font: F.mono, fill: C.ink2, anchor: 'middle' }); }
  for (let i = 1; i < 6; i++) { const y = 40 + i * 1840 / 6; el('line', { x1: 30, y1: y, x2: 40, y2: y, stroke: C.ink, 'stroke-width': 1 }, fr); el('line', { x1: 1040, y1: y, x2: 1050, y2: y, stroke: C.ink, 'stroke-width': 1 }, fr); }
  for (let i = 1; i < 4; i++) { const x = 40 + i * 250; el('line', { x1: x, y1: 30, x2: x, y2: 40, stroke: C.ink, 'stroke-width': 1 }, fr); el('line', { x1: x, y1: 1880, x2: x, y2: 1890, stroke: C.ink, 'stroke-width': 1 }, fr); }

  // footer title block (Schriftfeld)
  const ft = G(stage); const fy = 1700;
  el('rect', { x: 64, y: fy, width: 952, height: 150, fill: 'rgba(243,238,227,.85)', stroke: C.ink, 'stroke-width': 1.6 }, ft);
  el('line', { x1: 64, y1: fy + 50, x2: 1016, y2: fy + 50, stroke: C.ink, 'stroke-width': 1 }, ft);
  el('line', { x1: 64, y1: fy + 100, x2: 1016, y2: fy + 100, stroke: C.ink, 'stroke-width': 1 }, ft);
  [430, 640, 820].forEach(x => el('line', { x1: x, y1: fy, x2: x, y2: fy + 150, stroke: C.ink, 'stroke-width': 1 }, ft));
  const cell = (x, y, k, v, o = {}) => { T(ft, x + 10, y + 16, k, { size: 13, font: F.mono, fill: C.ink3 }); return T(ft, x + 10, y + 40, v, Object.assign({ size: 21, weight: 500 }, o)); };
  cell(64, fy, 'TITLE', 'Renin-Angiotensin-Aldosterone System');
  cell(64, fy + 50, 'SUBJECT', 'Drug targets');
  cell(64, fy + 100, 'FORMAT', 'Explainer 9:16 · schematic');
  cell(430, fy, 'DOCUMENT NO.', 'RAAS-PH-001', { font: F.mono, size: 19 });
  cell(430, fy + 50, 'REVISION', 'A · 12/2026', { font: F.mono, size: 19 });
  cell(430, fy + 100, 'STATUS', 'Education', { font: F.mono, size: 19 });
  cell(640, fy, 'SCALE', 'none', { font: F.mono, size: 19 });
  cell(640, fy + 50, 'LANGUAGE', 'en-US', { font: F.mono, size: 19 });
  cell(640, fy + 100, 'NOTE', 'Not advice', { size: 19 });
  T(ft, 830, fy + 16, 'SHEET', { size: 13, font: F.mono, fill: C.ink3 });
  const sheetT = T(ft, 918, fy + 112, '01', { size: 84, font: F.mono, weight: 500, anchor: 'middle' });
  const sheetN = T(ft, 918, fy + 140, 'of 9', { size: 18, font: F.mono, anchor: 'middle', fill: C.ink2 });

  // scenes
  SCENES.forEach((sc, i) => {
    sc.i = i;
    const wrap = G(stage, { id: 'scene' + i });
    const cp = el('clipPath', { id: 'wipe' + i }, wrap);
    sc.clipRect = el('rect', { x: 0, y: 0, width: 1080, height: 1920 }, cp);
    sc.g = G(wrap, { 'clip-path': `url(#wipe${i})` });
    sc.wrap = wrap;
    header(sc.g, i + 1, SCENES.length, sc.title, sc.sub);
    sc.A = new Anim();
    sc.build(sc.g, sc.A, sc);
    sc.scan = el('line', { x1: 30, x2: 1050, y1: 0, y2: 0, stroke: C.orange, 'stroke-width': 3, opacity: 0 }, wrap);
  });
  SCENES.forEach((sc, i) => {
    sc.tIn = i === 0 ? 0 : Math.max(E(SCENES[i - 1].segs[SCENES[i - 1].segs.length - 1]) + .02, S(sc.segs[0]) - .6);
  });
  SCENES.forEach((sc, i) => { sc.tOut = i < SCENES.length - 1 ? SCENES[i + 1].tIn + WIPE : 1e9; });

  // caption box
  const cap = G(G(stage, { id: 'hud' }), { id: 'cap' });
  const cy = 1404;
  el('rect', { x: 64, y: cy, width: 892, height: 140, fill: 'rgba(243,238,227,.95)', stroke: C.ink, 'stroke-width': 2 }, cap);
  el('rect', { x: 64, y: cy, width: 12, height: 140, fill: C.rust }, cap);
  el('path', { d: `M956 ${cy} l0 0 M940 ${cy + 140} l16 -16`, stroke: C.ink, 'stroke-width': 1.5 }, cap);
  el('path', { d: `M950 ${cy + 120} L950 ${cy + 134} L936 ${cy + 134} Z`, fill: C.ink }, cap);
  const capText = el('text', { 'font-family': F.cond, 'font-size': 42, 'font-weight': 500, fill: C.ink }, cap);
  const capChunks = [];
  TM.segments.forEach((s, si) => {
    const ch = chunkWords(s.words);
    ch.forEach((c, ci) => {
      const next = ch[ci + 1];
      const start = c.words[0][1] - .12;
      let end = next ? next.words[0][1] - .12 : s.end + .35;
      if (!next) { const ns = TM.segments[si + 1]; if (ns && ns.scene === s.scene && ns.start - s.end < 1.0) end = ns.start - .12; }
      capChunks.push({ start, end, c, seg: s });
    });
  });
  let curChunk = null, curSpans = [];
  function showChunk(k, t) {
    if (curChunk !== k) {
      curChunk = k; while (capText.firstChild) capText.firstChild.remove(); curSpans = [];
      if (k) {
        const nl = k.c.lines.filter(l => l.length).length;
        const y0 = nl === 1 ? cy + 85 : cy + 60;
        k.c.lines.forEach((line, li) => {
          line.forEach((w, wi) => {
            const word = w[0].replace(/[.,:;!?]$/, '');
            const a = { 'font-weight': 500 };
            if (wi === 0) { a.x = 100; a.y = y0 + li * 52; }
            const sp = el('tspan', a, capText);
            if (DRUG.test(word)) { sp.setAttribute('fill', C.blue); sp.setAttribute('font-weight', 600); }
            else if (WARN.test(word)) { sp.setAttribute('fill', C.red); sp.setAttribute('font-weight', 600); }
            else if (PHYS.test(word)) { sp.setAttribute('fill', C.rust); sp.setAttribute('font-weight', 600); }
            sp.textContent = (wi ? ' ' : '') + w[0];
            curSpans.push([sp, w[1]]);
          });
        });
      }
    }
    if (k) curSpans.forEach(([sp, t0]) => sp.setAttribute('opacity', t >= t0 - .05 ? 1 : .38));
  }

  window.renderFrame = function (t) {
    let cur = 0;
    SCENES.forEach((sc, i) => {
      const vis = t >= sc.tIn && t < sc.tOut;
      sc.wrap.style.display = vis ? '' : 'none';
      if (!vis) return;
      if (t >= sc.tIn) cur = i;
      // wipe in
      const pIn = i === 0 ? 1 : eIO(P(t, sc.tIn, WIPE));
      sc.clipRect.setAttribute('height', (1920 * pIn).toFixed(1));
      const scanY = 30 + 1860 * pIn;
      sc.scan.setAttribute('y1', scanY); sc.scan.setAttribute('y2', scanY);
      sc.scan.setAttribute('opacity', pIn > 0 && pIn < 1 ? .9 : 0);
      // fade out while next wipes in
      const nx = SCENES[i + 1];
      const pOut = nx ? P(t, nx.tIn, WIPE * .8) : 0;
      sc.wrap.style.opacity = (1 - pOut).toFixed(3);
      sc.A.run(t);
    });
    sheetT.textContent = String(cur + 1).padStart(2, '0');
    sheetN.textContent = 'of ' + SCENES.length;
    // caption
    let k = null;
    for (const c of capChunks) if (t >= c.start && t < c.end) { k = c; break; }
    showChunk(k, t);
    cap.style.opacity = k ? 1 : 0;
  };
  window.TOTAL = TM.total; ton();
  // für pruefen.js: jede Szene ist eine Tafel
  window.CELLS = SCENES.map((sc, i) => ({ code: 'P' + (i + 1), title: sc.title, box: [0, i * 4000, 1080, i * 4000 + 1920], g: sc.g, tag: sc.g.firstElementChild, A: sc.A }));
  window.KAMERA = SCENES.map(sc => sc.tIn);
  window.camAt = t => { let k = 0; SCENES.forEach((sc, i) => { if (t >= sc.tIn) k = i; }); return { cx: 540, cy: k * 4000 + 960 + (k && t < SCENES[k].tIn + WIPE ? 900 * (t - SCENES[k].tIn) : 0), s: 1 }; };
}

function header(g, n, N, title, sub) {
  const h = G(g, { class: 'header' });
  el('rect', { x: 64, y: 112, width: 118, height: 118, fill: C.ink }, h);
  T(h, 123, 140, 'PLATE', { size: 16, font: F.mono, fill: C.paper, anchor: 'middle', ls: 3 });
  T(h, 123, 205, String(n).padStart(2, '0'), { size: 62, font: F.mono, weight: 500, fill: C.paper, anchor: 'middle' });
  T(h, 204, 158, title, { size: 46, weight: 600, ls: .5 });
  T(h, 205, 204, sub, { size: 26, font: F.mono, fill: C.ink2 });
  el('line', { x1: 64, y1: 248, x2: 1016, y2: 248, stroke: C.ink, 'stroke-width': 3 }, h);
  el('line', { x1: 64, y1: 255, x2: 1016, y2: 255, stroke: C.ink, 'stroke-width': .8 }, h);
  // sheet progress squares
  for (let i = 0; i < N; i++) el('rect', { x: 1016 - (N - i) * 20 + 6, y: 92, width: 14, height: 14, fill: i < n ? (i === n - 1 ? C.rust : C.ink) : 'none', stroke: C.ink, 'stroke-width': 1.1 }, h);
  T(h, 1016 - N * 20 - 4, 105, 'RAAS · DATA SHEET', { size: 15, font: F.mono, fill: C.ink3, anchor: 'end', ls: 2 });
  return h;
}

const FL = ["400 20px 'Plex Cond'", "italic 400 20px 'Plex Cond'", "500 20px 'Plex Cond'", "600 20px 'Plex Cond'", "700 20px 'Plex Cond'", "400 20px 'Plex Mono'", "500 20px 'Plex Mono'", "600 20px 'Plex Mono'", "italic 400 20px 'Plex Serif'", "italic 500 20px 'Plex Serif'", "400 20px 'Plex Serif'"];
Promise.all(FL.map(f => document.fonts.load(f))).then(() => { init(); return document.fonts.ready; }).then(() => { window.READY = true; });

// Töne: Blende je Szene, dazu Akzente, wenn der Song einsetzt
function ton() {
  const q = window.SFX = []; const add = (t, type, gain, d) => q.push({ t: Math.max(0, t), type, gain, dur: d || null });
  add(.02, 'boom', .8); SCENES.forEach((sc, i) => { if (i) { add(sc.tIn, 'whoosh', .8, WIPE); add(S(sc.segs[0]) - .05, 'tick', .6); } });
  if (TM.takt && TM.takt.einsatz) add(TM.takt.einsatz, 'boom', .8);
  add(W('e5', 'cough') - .05, 'tick', .7); add(W('g6', 'not') - .05, 'stamp', .8); add(W('h7', 'failure') - .05, 'stamp', .9); add(S('i2') - .05, 'chime', .8);
}
