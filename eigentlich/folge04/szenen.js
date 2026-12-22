// Folge 4 „Der Frosch im Topf“. Die Temperatur kommt aus dem roten Faden (fadenwert) und färbt Wasser, Raum und Figur.
const ab = (c, k) => c[k] === undefined ? -1 : c[k], SZENEN = {};
const FRAU = { haut: TON.hell, haar: 'lang', haarfarbe: '#2E1C22', top: '#3F9A86', topD: '#2B6E60', kragen: '#2B6E60', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA' };
const HEISS = g => Math.max(0, Math.min(1, (g - 20) / 25)), GF = g => farbmisch(farbmisch('#7FD8FF', '#FFC94A', HEISS(g) * 2), '#FF4B2E', HEISS(g) * 2 - 1);
const topfDefs = q => verlauf('kw', [[0, farbmisch('#1F4E66', '#4A1020', q)], [1, farbmisch('#3F8A96', '#B8432A', q)]]) + verlauf('wa', [[0, farbmisch('#8FE0F0', '#FFB070', q), .55], [1, farbmisch('#3FA0C8', '#E8502F', q), .72]]) + schein('hz', farbmisch('#FFB53D', '#FF5A2A', q), .5 + .4 * q) + schein('dl', '#FFFFFF', .3);
const dampf = (t, q) => q < .15 ? '' : [...Array(9)].map((_, i) => { const u = (t * (.25 + q * .3) + zufall(i)) % 1; return `<ellipse cx="${220 + zufall(i * 3) * 640 + 30 * Math.sin(t + i)}" cy="${1040 - 620 * u}" rx="${60 + 70 * u}" ry="${46 + 50 * u}" fill="url(#dl)" opacity="${q * Math.sin(u * Math.PI)}"/>`; }).join('');
const perlen = (t, q) => [...Array(Math.round(4 + 34 * q))].map((_, i) => { const u = (t * (.5 + zufall(i) * .8 + q) + zufall(i * 7)) % 1; return `<circle cx="${190 + zufall(i * 3) * 700}" cy="${1390 - 250 * u}" r="${5 + zufall(i * 5) * 11 * (.5 + q)}" fill="#fff" opacity="${.5 * Math.sin(u * Math.PI)}"/>`; }).join('');
// Topf aus Glas: hinten, Inhalt, Wasser, vorn. inhalt steht auf y = 1400
function topf(t, g, inhalt, oben = '', wasser = 1140) {
  const q = HEISS(g), w = [...Array(9)].map((_, i) => `${i ? 'S' : 'C'}${i ? '' : `${175},${wasser - 8} `}${215 + i * 85},${wasser + (3 + 9 * q) * Math.sin(t * (3 + 5 * q) + i)} ${238 + i * 82},${wasser}`).join(' ');
  const fliesen = [...Array(11)].map((_, i) => `<path d="M0,${90 + i * 150}H1080" stroke="#fff" stroke-width="4" opacity=".07"/>`).join('') + [...Array(8)].map((_, i) => `<path d="M${70 + i * 150},0V1560" stroke="#fff" stroke-width="4" opacity=".07"/>`).join('');
  return `<rect width="1080" height="1920" fill="url(#kw)"/>${fliesen}${licht('hz', 540, 1480, 760, 620)}`
    + kasten(-20, 1560, 1120, 380, 10, '#241C2A') + kasten(170, 1540, 740, 34, 14, '#3A3040') + [0, 1, 2, 3, 4, 5, 6].map(i => flamme(240 + i * 100, 1546, .32 + .72 * q + .08 * Math.sin(i * 2), t, i)).join('')
    + pfad('M130,960 V1330 C130,1410 170,1440 250,1440 H830 C910,1440 950,1410 950,1330 V960', '#FFFFFF14') + inhalt
    + form(`M136,${wasser} ${w} L944,${wasser} V1330 C944,1404 906,1434 830,1434 H250 C174,1434 136,1404 136,1330Z`, 'url(#wa)') + strich(`M136,${wasser} ${w}`, '#FFFFFF', 7, 'opacity=".7"') + perlen(t, q) + oben
    + strich('M186,1010 V1290', '#fff', 16, 'opacity=".35"') + strich('M226,1010 V1110', '#fff', 10, 'opacity=".3"') + pfad('M110,944 H970 Q986,944 986,962 Q986,980 970,980 H110 Q94,980 94,962 Q94,944 110,944Z', '#C9D6DE') + pfad('M94,1050 h-52 q-18,0 -18,24 v60 q0,24 18,24 h78', 'none') + pfad('M986,1050 h52 q18,0 18,24 v60 q0,24 -18,24 h-78', 'none') + dampf(t, q);
}
const spritz = (u, x, y) => u <= 0 || u > .8 ? '' : [...Array(12)].map((_, i) => { const a = Math.PI * (1.15 + .7 * i / 11), v = 420 + 340 * zufall(i), X = x + Math.cos(a) * v * u * 1.3, Y = y + Math.sin(a) * v * u * 1.9 + 900 * u * u; return `<circle cx="${X}" cy="${Y}" r="${18 * (1 - u)}" fill="#DFF6FF"/>`; }).join('');

// Der erste Frosch. denkt, rand (Sprunglinie), will (Versuch), tot
SZENEN.topf = (t, c) => {
  kontur('#1C1A2A'); const g = fadenwert(t), q = HEISS(g), w = ab(c, 'will'), tot = ab(c, 'tot'), r = ab(c, 'rand'), hop = w > 0 ? Math.sin(Math.min(1, w / .5) * Math.PI) * (w < .5 ? 1 : 0) + (w > .62 && w < 1 ? .45 * Math.sin((w - .62) / .38 * Math.PI) : 0) : 0;
  const blink = blinzelt(t) ? .8 : 0, lid = tot > 0 ? .8 : w > 0 && w < 1.1 ? .05 : Math.max(blink, q < .15 ? 0 : q < .35 ? .15 : q < .55 ? .42 : .55);
  const f = frosch({ x: 540 + 6 * Math.sin(t * 2) * q, y: 1410 - 170 * hop + (tot > 0 ? 26 * weich(0, 1.4, tot) : w > 1 ? 14 : 0), s: 1.3, sy: 1 + .02 * Math.sin(t * (2 + 3 * q)) + .12 * hop, dreh: tot > 0 ? 7 * weich(0, 1.2, tot) : 0, lid, bx: r > 0 ? 6 : 8 * Math.sin(t * .9), by: r > 0 ? -13 : 0, mund: tot > 0 ? 'gerade' : w > 0 && w < 1 ? 'offen' : q < .3 ? 'laecheln' : q < .5 ? 'gerade' : 'schlaff', hitze: q, schweiss: tot > 0 ? 0 : Math.max(0, q * 1.6 - .35), t, sprung: 0 });
  const bogen = r > 0 ? `<path d="M540,1010 C560,700 900,640 1010,900" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-dasharray="4 34" stroke-dashoffset="${-t * 60}" opacity="${weich(0, .3, r) * .9}"/><path d="M1010,900 l-44,-26 M1010,900 l10,-50" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity="${weich(.2, .5, r) * .9}"/>` : '';
  return { defs: topfDefs(q), bild: topf(t, g, f, [330, 750].map(X => spritz(w - .02, X, 1150) + spritz(w - .62, X, 1150)).join('') + bogen), vorn: ploppen(ab(c, 'denkt'), 640, 640, blase(330, 560, 620, 140, 'Das hört gleich auf.', [190, 24, 80, 44], '#fff', '#1B1A22', 56)) };
};
const GELB = { f0: '#F0C93A', d0: '#C9962A' };
// Der zweite Frosch: faellt hinein und springt sofort (raus)
SZENEN.zweiter = (t, c) => {
  kontur('#1C1A2A'); const g = fadenwert(t), f = ab(c, 'faellt'), r = ab(c, 'raus'), u = Math.min(1, Math.max(0, f / .42)), v = Math.max(0, r / .75); let x = 540, y = misch(-260, 1410, u * u), sp = .7, m = 'offen', d = 0;
  if (f > .42) { sp = 0; m = 'gerade'; } if (r > 0) { const V = Math.min(1, v); x = 540 + 330 * V; y = 1410 - 4030 * V + 4230 * V * V; sp = V < 1 ? 1 : 0; m = V < 1 ? 'offen' : 'laecheln'; d = 30 * Math.sin(V * Math.PI); }
  return { defs: topfDefs(HEISS(g)), bild: topf(t, g, r > 0 ? '' : frosch({ x, y, s: 1.2, sprung: sp, mund: m, t, lid: 0, by: f > .42 ? -8 : 0, ...GELB }), spritz(f - .36, 540, 1130) + spritz(r - .02, 600, 1130)) + (r > 0 ? frosch({ x, y, s: misch(1.2, .95, Math.min(1, v)), sprung: sp, mund: m, dreh: d, lid: v > 1.4 && blinzelt(t) ? .8 : 0, bx: v > 1 ? -12 : 0, schweiss: v > 1 ? 1 : 0, t, ...GELB }) : '') };
};
// Nebeneinander: Stufe für Stufe gegen auf einmal
SZENEN.vergleich = (t, c) => {
  kontur('#1C1A2A'); const s = ab(c, 'sofort'), k = (x, f, z, u, inhalt) => `<g>${f}${inhalt}${ploppen(u, x, 1500, text(x, 1480, z[0], 66, '#fff', mitte) + text(x, 1550, z[1], 66, '#fff', mitte))}</g>`;
  const stufen = [20, 25, 30, 35, 40, 45].map((g, i) => kasten(48 + i * 74, 560 - i * 56, 66, 90 + i * 56, 8, GF(g), 0) + text(81 + i * 74, 545 - i * 56, g, 34, '#fff', mitte)).join(''), eins = kasten(690, 280, 240, 370, 12, '#FF4B2E', 0) + text(810, 260, '45', 70, '#fff', mitte);
  return { defs: verlauf('vl', [[0, '#4A1020'], [1, '#A83A2A']]) + verlauf('vr', [[0, '#14506A'], [1, '#3F9AA0']]), bild: k(270, '<rect width="540" height="1920" fill="url(#vl)"/>', ['Stufe', 'für Stufe'], 9, stufen + frosch({ x: 270, y: 1350, s: .96, lid: .8, hitze: 1, mund: 'gerade', dreh: 5 })) + k(810, '<rect x="540" width="540" height="1920" fill="url(#vr)"/>', ['auf', 'einmal'], s, ploppen(s, 810, 650, eins) + frosch({ x: 810, y: 1350 - 40 * Math.abs(Math.sin(t * 5)), s: .96, lid: blinzelt(t) ? .8 : 0, mund: 'laecheln', ...GELB })) + '<path d="M540,0V1920" stroke="#fff" stroke-width="12"/>' };
};
// Der Zuschauer im selben Topf. ding = was gerade teurer wird
const DING = {
  miete: gruppe('rotate(-4 540 640)', kasten(300, 500, 480, 270, 18, '#FFFDF5') + text(340, 580, 'Mietvertrag', 52, '#3A2A2E') + strich('M340,622H700 M340,656H640', '#C9BFAE', 10) + text(740, 742, '+ 30 €', 78, '#E8402E', 'text-anchor="end"')),
  einkauf: gruppe('rotate(3 540 640)', kasten(330, 490, 420, 290, 10, '#FFFDF5') + text(370, 565, 'Einkauf', 52, '#3A2A2E') + `<text x="370" y="650" font-size="62" font-weight="800" fill="#A79C86">50 €</text>` + strich('M362,630H520', '#E8402E', 9) + text(710, 744, '80 €', 92, '#E8402E', 'text-anchor="end"')),
  gehalt: gruppe('rotate(-2 540 640)', kasten(290, 500, 500, 270, 18, '#FFFDF5') + text(330, 580, 'Gehalt', 52, '#3A2A2E') + strich('M330,690 H740', '#7A8AA0', 13) + text(740, 650, '+ 0 €', 78, '#7A8AA0', 'text-anchor="end"')),
  urlaub: gruppe('rotate(4 540 640)', kasten(350, 540, 380, 240, 34, '#4F9AC8') + pfad('M470,540 V500 Q470,480 490,480 H590 Q610,480 610,500 V540', 'none') + strich('M430,540V780 M650,540V780', K, 6) + strich('M330,500 L750,800 M750,500 L330,800', '#E8402E', 22)),
  kasse: kasten(250, 700, 580, 70, 18, '#3A3548') + strich('M280,735H800', '#5A546C', 10, 'stroke-dasharray="26 18"') + kasten(300, 610, 100, 90, 10, '#E8C26A') + kasten(430, 580, 80, 120, 14, '#F4F0E4') };
SZENEN.mensch = (t, c) => {
  kontur('#1C1A2A'); const g = fadenwert(t), q = HEISS(g), u = ab(c, 'da'), kasse = c.ding === 'kasse', w = weich(.9, 1.7, u), sw = Math.max(0, q * 1.5 - .3);
  const p = person({ ...FRAU, haut: { f: farbmisch('#E3A67E', '#E0785A', q * .7), d: '#C98863' }, x: 474, y: 1402, s: .425, nick: 6 * q + 2, auge: blinzelt(t) ? 'zu' : q > .5 ? 'muede' : 'offen', blick: 2, braue: q > .3 ? 'sorge' : '', mund: q < .15 ? 'laecheln' : q < .5 ? 'ernst' : 'traurig', bein: [[[24, -346], [210, -330], [216, -44]], [[-10, -340], [180, -316], [176, -44]]], armHinten: { p: [[20, -340], [90, -190], [230, -170]], w: 66 }, armVorn: { p: [[-8, -350], [-10, -190], [190, -160]], w: 72 } });
  const moebel = kasten(390, 1250, 150, 18, 6, '#8A5A38') + kasten(384, 1080, 20, 330, 6, '#8A5A38') + kasten(524, 1262, 14, 148, 4, '#8A5A38'), tisch = kasten(566, 1206, 240, 22, 8, '#B5794E') + kasten(590, 1226, 16, 184, 4, '#8A5A38') + kasten(766, 1226, 16, 184, 4, '#8A5A38') + kasten(690, 1164, 50, 42, 8, '#fff');
  const tr = sw ? [0, 1, 2].map(i => { const v = (t * .6 + i / 3) % 1; return form(`M${540 + i * 10},${1000 + 60 * v} c-7,12 -8,20 0,22 c8,-2 7,-10 0,-22Z`, '#CFEFFF', `opacity="${sw * (1 - v)}"`); }).join('') : '';
  const ding = c.ding ? ploppen(u, 540, 640, DING[c.ding] + (kasse ? gruppe(`translate(${560 + 420 * w},${-160 * Math.sin(w * Math.PI)})`, gruppe('translate(0,0)', kasten(20, 590, 150, 110, 12, '#7A3E2A') + kasten(20, 590, 70, 110, 12, '#C7403A') + text(130, 660, '…', 40, '#FFE9C9', mitte))) : '')) : '';
  return { defs: topfDefs(q), bild: topf(t, g, moebel + p + tisch + tr, '', 1250), vorn: ding + ploppen(ab(c, 'denkt'), 640, 640, blase(330, 560, 620, 140, 'Das hört gleich auf.', [190, 24, 80, 44], '#fff', '#1B1A22', 56)) };
};
// Riesiges Thermometer mit allen Stufen
SZENEN.skala = (t, c) => {
  kontur('#F2E3D0'); const u = seit(c, 'steigt'), v = weich(0, 1.5, u) * 5, L = [['20°', 'Miete'], ['25°', 'Einkauf'], ['30°', 'Gehalt'], ['35°', 'Urlaub'], ['40°', 'Kasse']], YY = [1440, 1230, 1020, 690, 480, 330], Y = i => misch(YY[Math.floor(Math.min(4.99, i))], YY[Math.floor(Math.min(4.99, i)) + 1], Math.min(4.99, i) % 1);
  return { defs: verlauf('sk', [[0, '#5A1420'], [1, '#1F4E66']]) + schein('sg', '#FF7A2E', .8), bild: `<rect width="1080" height="1920" fill="url(#sk)"/>${licht('sg', 250, 1560, 420)}${kasten(180, 180, 140, 1400, 70, '#FFFFFF22')}${kasten(206, Y(v) + 40, 88, 1560 - Y(v), 44, GF(20 + v * 5), 0)}${kreis(250, 1560, 116, GF(20 + v * 5))}` + L.map(([a, b], i) => strich(`M330,${Y(i)}h56`, '#fff', 9) + ploppen(v - i, 420, Y(i), text(420, Y(i) + 22, a, 66, GF(20 + i * 5)) + text(600, Y(i) + 22, b, 72, '#fff'))).join('') };
};
// Der leere Platz im Topf: Wie heiß ist es bei dir?
SZENEN.leer = (t, c) => {
  kontur('#1C1A2A'); const g = 31 + 9 * Math.sin(t * 1.7), moebel = kasten(390, 1250, 150, 18, 6, '#8A5A38') + kasten(384, 1080, 20, 330, 6, '#8A5A38') + kasten(524, 1262, 14, 148, 4, '#8A5A38') + kasten(566, 1206, 240, 22, 8, '#B5794E') + kasten(590, 1226, 16, 184, 4, '#8A5A38') + kasten(766, 1226, 16, 184, 4, '#8A5A38');
  return { defs: topfDefs(HEISS(g)) + schein('lp', '#FFF3DF', .8), bild: topf(t, g, licht('lp', 470, 1130, 240) + moebel, '', 1290) };
};
