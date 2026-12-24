// Allgemeiner Ablauf: Wortzeiten (TIMING) + Schnittliste der Folge (FOLGE) → renderFrame(t), TOTAL, KLANG.
const SEG = Object.fromEntries(TIMING.segments.map(s => [s.id, s]));
const zeit = ([id, n = 0, plus = 0]) => (n === 'ende' ? SEG[id].end : SEG[id].words[n][1]) + plus;
const WORTE = TIMING.segments.flatMap(s => s.words.map(([w, a, b], i) => ({ id: s.id, w: FOLGE.anzeige[w] || w.replace(/[„“,:]/g, ''), a, b })));
WORTE.forEach((w, i) => { w.ende = Math.min(w.b + .35, WORTE[i + 1] ? WORTE[i + 1].a : 1e9); });
const SCHNITT = FOLGE.schnitt.map(s => ({ ...s, von: s.ab ? Math.max(0, zeit(s.ab) - .06) : 0 }));
SCHNITT.forEach((s, i) => { s.bis = SCHNITT[i + 1] ? SCHNITT[i + 1].von : zeit(FOLGE.ende); });
window.TOTAL = zeit(FOLGE.ende);
window.KLANG = { total: TOTAL, schnitte: SCHNITT.map(s => ({ von: s.von, bis: s.bis, raum: s.raum || '' })), effekte: FOLGE.klang.map(([wo, art, laut = 1]) => ({ t: Math.max(0, zeit(wo)), art, laut })) };

// Roter Faden: eine Größe, die über den ganzen Film mitläuft. FOLGE.faden = { stellen: [[wo, Wert, Dauer]], zeige: (wert, t, c) => SVG }
const FADEN = FOLGE.faden ? FOLGE.faden.stellen.map(([wo, v, d = .8]) => ({ t: wo ? zeit(wo) : -9, v, d })) : [];
const fadenwert = t => FADEN.reduce((a, p) => t < p.t ? a : misch(a, p.v, weich(0, p.d, t - p.t)), FADEN.length ? FADEN[0].v : 0);
// Erschütterungen: FOLGE.beben = [[wo, Stärke]]
const BEBEN = (FOLGE.beben || []).map(([wo, k]) => ({ t: zeit(wo), k }));
const beben = t => BEBEN.reduce((m, b) => t > b.t ? Math.max(m, b.k * Math.exp(-7 * (t - b.t))) : m, 0);

function fallend(t) {                                            // „Stell dich nicht so an.“ fällt von oben auf den Jungen
  const pos = [[80, 470], [80, 610], [80, 750], [520, 750], [80, 890]];
  return SEG[FOLGE.fallend].words.map(([w, a], i) => { const u = t - a + .05; if (u <= 0) return ''; const y = pos[i][1] - 900 * Math.pow(1 - Math.min(1, u / .13), 2) + (u > .13 ? 14 * Math.exp(-16 * (u - .13)) : 0);
    return `<text x="${pos[i][0]}" y="${y}" font-size="152" font-weight="800" letter-spacing="-3" fill="#FFF3DF" stroke="#3A1218" stroke-width="26" stroke-linejoin="round" paint-order="stroke">${w.replace(/[„“]/g, '')}</text>`; }).join('');
}
// Serie: FOLGE.serie = { name, teil, satz, a, b } → Titelkarte über dem Einstiegssatz (zugleich das Titelbild), kleine Zeile oben, am Ende Wahl A oder B
const SERIE = FOLGE.serie, KARTE = SERIE ? zeit(['h1', 0, -.06]) : 0, WAHL = SERIE ? (w => [zeit(['k1', 0]), w[1]])(SEG.k1.words.find(w => /^Oder/.test(w[0]))) : [];
const umbruch = (s, n) => s.split(' ').reduce((z, w) => ((z[z.length - 1] + ' ' + w).trim().length > n ? z.push(w) : z[z.length - 1] = (z[z.length - 1] + ' ' + w).trim(), z), ['']);
const schrift = (x, y, z, gr, f, w = 800, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${gr}" font-weight="${w}" fill="${f}" ${o}>${z}</text>`;
function serienkarte(t) {
  const z = umbruch('„' + SERIE.satz + '“', 13), gr = Math.min(132, 1560 / Math.max(...z.map(q => q.length))), h = gr * 1.14, y = 940 - (z.length - 1) * h / 2, o = 1 - weich(KARTE - .16, KARTE, t);
  return `<g opacity="${o}"><rect width="1080" height="1920" fill="#07080F" opacity=".74"/>` + schrift(540, 520, SERIE.name, 52, '#fff', 600, 'opacity=".92"') + `<rect x="390" y="572" width="300" height="92" rx="46" fill="#F2B84B"/>` + schrift(540, 636, 'Teil ' + SERIE.teil, 54, '#1A1420') +
    z.map((q, i) => schrift(540, y + gr * .36 + i * h, q, gr, '#fff')).join('') + '</g>';
}
function serienwahl(t) {
  const feld = (u, y, b, s, f) => ploppen(u, 500, y + 62, `<rect x="90" y="${y}" width="820" height="124" rx="34" fill="#FFFDF8" stroke="#1A1420" stroke-width="6"/><circle cx="162" cy="${y + 62}" r="42" fill="${f}"/>` + schrift(162, y + 81, b, 54, '#1A1420') + schrift(555, y + 80, s, Math.min(52, 1150 / s.length), '#1A1420'));
  return feld(t - WAHL[0], 1080, 'A', SERIE.a, '#F2B84B') + feld(t - WAHL[1], 1226, 'B', SERIE.b, '#8FB8E8') + ploppen(t - SEG.k1.end - .15, 500, 1440, `<rect x="180" y="1388" width="640" height="84" rx="42" fill="#07080F" opacity=".82"/>` + schrift(500, 1443, `Folge für Teil ${SERIE.teil + 1}`, 44, '#fff', 600));
}
window.renderFrame = t => {
  const s = SCHNITT.find(s => t < s.bis) || SCHNITT[SCHNITT.length - 1], u = t - s.von, d = s.bis - s.von, c = {};
  for (const [k, v] of Object.entries(s.c || {})) c[k] = Array.isArray(v) ? t - zeit(v) : v;
  const [a, b = a] = s.kam || [[540, 960, 1], [540, 960, 1.05]], e = weich(-.15 * d, 1.1 * d, u), stoss = 1 + .035 * Math.exp(-u * 13), rk = s.fall ? 10 * SEG[FOLGE.fallend].words.reduce((m, w) => t > w[1] + .06 ? Math.max(m, Math.exp(-14 * (t - w[1] - .06))) : m, 0) : 0;
  const bb = beben(t), kam = [misch(a[0], b[0], e) + (rk + bb) * Math.sin(t * 90), misch(a[1], b[1], e) + (rk + bb) * Math.cos(t * 77), misch(a[2], b[2], e) * stoss + bb * .0016];
  const w = s.fall || t < KARTE ? null : WORTE.find(w => t >= w.a - .03 && t < w.ende - .03), frisch = w ? .84 + .16 * plopp(.05 + (t - w.a + .03) * 2.4) : 1;
  let svg = bild(s.s, t, c, kam, w && w.w, frisch); if (FOLGE.faden && !s.ohne) svg += FOLGE.faden.zeige(fadenwert(t), t, s);
  if (s.fabel) svg += `<text x="540" y="1716" text-anchor="middle" font-size="28" font-weight="600" fill="#fff" opacity=".5">Eine Fabel, keine Biologie</text>`; if (s.fall) svg += fallend(t);
  if (SERIE) svg += t < KARTE ? serienkarte(t) : schrift(540, 90, `${SERIE.name} · Teil ${SERIE.teil}`, 32, '#fff', 600, 'opacity=".78" stroke="#120E14" stroke-width="7" stroke-linejoin="round" paint-order="stroke"') + (t > WAHL[0] ? serienwahl(t) : '');
  const aus = weich(TOTAL - .45, TOTAL - .05, t); if (aus > 0) svg += `<rect width="1080" height="1920" fill="#05060C" opacity="${aus}"/>`;
  document.getElementById('stage').innerHTML = svg;
};
