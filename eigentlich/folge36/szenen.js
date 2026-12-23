// Folge 36 „Der Hecht und die Glaswand“. faden = Aufprall.
const ab = (c, k) => c[k] === undefined ? -1 : c[k], SZENEN = {};
const DU = { haut: TON.blass, haar: 'lang', haarfarbe: '#2A2024', top: '#4A9A8A', topD: '#347468', kragen: '#347468', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA' };
const NEU = { haut: TON.braun, haar: 'junge', haarfarbe: '#1C1820', top: '#E8B45A', topD: '#C4903C', kragen: '#C4903C', hose: '#3A4668', hoseD: '#28324E', schuh: '#F0E8DA' };
const KIND = { ...DU, kopfgroesse: 1.35, beine: 260 };
const LEHR = { haut: TON.hell, haar: 'junge', haarfarbe: '#8A8690', top: '#8A5A4A', topD: '#684034', kragen: '#E9EEF8', hose: '#3A3A4E', hoseD: '#2A2A3C', schuh: '#2A2430' };
const kleiner = (x, y, s, t, i, dir = -1) => gruppe(`translate(${x},${y + 14 * Math.sin(t * 2 + i * 2)}) scale(${dir * s},${s})`, fisch(0, 0, 4 * Math.sin(t * 6 + i), 1));
const GX = 640;
// stoss = Zeit des Aufpralls; glas; fische: 'hinter' | 'vorbei' (Zeit); wund 0..2; raus = Zeit, in der das Glas hochgeht
SZENEN.becken = (t, c) => {
  kontur('#14283A'); const st = ab(c, 'stoss'), n = c.nacht, r = ab(c, 'raus'), v = ab(c, 'vorbei'), hoch = r > 0 ? 1500 * Math.pow(weich(0, 1.8, r), 1.6) : 0, glas = c.glas && hoch < 1450;
  let x = c.x || 300; if (c.stoss !== undefined) x = st < 0 ? misch(180, 408, Math.pow(Math.min(1, Math.max(0, 1 + st / .55)), 2)) : 408 - 120 * weich(0, .7, st);
  const auf = st > 0 && st < .5, zu = c.zuckt ? 26 * Math.max(0, Math.sin(t * 7)) * Math.exp(-((t * 1.1) % 1) * 2) : 0;
  const pfl = [[90, 300], [190, 220], [900, 340], [1010, 240]].map(([X, h], i) => strich(`M${X},1760 q${24 * Math.sin(t + i)},${-h / 2} ${10 + 30 * Math.sin(t * .8 + i)},${-h}`, n ? '#1E4A4A' : '#3E8A5A', 30)).join('');
  return { defs: verlauf('bw', n ? [[0, '#142450'], [1, '#0C1430']] : [[0, '#6AC0D8'], [1, '#1E6E94']]) + verlauf('gl', [[0, '#FFFFFF', .5], [1, '#CDEFFF', .25]]), bild: `<rect width="1080" height="1920" fill="url(#bw)"/>${n ? '' : [0, 1, 2].map(i => form(`M${160 + i * 330},0 h120 l${-160 + 40 * Math.sin(t * .4 + i)},1760 h-190Z`, '#ffffff', 'opacity=".09"')).join('')}<rect y="1740" width="1080" height="190" fill="${n ? '#2A3050' : '#D9C08A'}"/>${pfl}`
    + (v >= 0 ? [0, 1, 2, 3, 4].map(i => kleiner(1240 - (v * 330 + i * -210), 1150 + (i % 3) * 130 + 40, .62, t, i)).join('') : c.ohneFische ? '' : [[800, 1130], [930, 1270], [790, 1420], [960, 1520]].map(([X, Y], i) => kleiner(X + 24 * Math.sin(t * .8 + i), Y, .62, t, i, i % 2 ? 1 : -1)).join(''))
    + hecht({ x: x + zu, y: 1300 + (c.starr ? 60 : 10 * Math.sin(t * 1.5)), s: .56, t: c.starr ? t * .3 : t, w: auf ? 7 * Math.sin(st * 40) * Math.exp(-st * 6) : c.starr ? 4 : 0, maul: c.stoss !== undefined && st < 0 ? 1 : 0, auge: auf ? 'zu' : c.starr ? 'muede' : 'offen', wund: c.wund || 0, flosse: c.starr ? .4 : 1.2 })
    + (glas ? gruppe(`translate(0,${-hoch})`, kasten(GX - 14, 380, 28, 1390, 6, 'url(#gl)') + strich(`M${GX - 4},440V900 M${GX + 5},1000V1300`, '#ffffff', 6)) : '') + (r > 0 && hoch < 1450 ? gruppe(`translate(${GX},${380 - hoch})`, pfad('M-70,-60 C-80,-140 80,-140 70,-60 L40,30 H-40Z', TON.hell.f) + kasten(-60, -400, 120, 300, 10, '#3A4668')) : '')
    + (auf ? [0, 1, 2, 3, 4, 5, 6].map(i => strich(`M${GX - 20 + 40 * Math.cos(i * .9)},${1296 + 40 * Math.sin(i * .9)} l${95 * Math.cos(i * .9)},${95 * Math.sin(i * .9)}`, '#FFF08A', 15)).join('') + strich(`M${GX},1296 l-26,-110 M${GX},1296 l24,-90 M${GX},1296 l-20,120 M${GX},1296 l22,100`, '#fff', 7) : '')
    + [...Array(7)].map((_, i) => { const u = (t * .22 + zufall(i)) % 1; return `<circle cx="${zufall(i * 3) * 1080}" cy="${1720 - 1300 * u}" r="${8 + 10 * zufall(i + 5)}" fill="none" stroke="#DDF4FF" stroke-width="5" opacity="${.6 * (1 - u)}"/>`; }).join('') };
};
SZENEN.name = (t, c) => {
  kontur('#2A2036'); const n = ab(c, 'name'), w = ab(c, 'wand'), gz = w > 0 ? 1 - .75 * weich(0, 1, w) : 1;
  return { defs: verlauf('nm', [[0, '#1E3A5E'], [1, '#4A5A8A']]) + schein('ng', '#9AD8FF', .5), bild: `<rect width="1080" height="1920" fill="url(#nm)"/>${licht('ng', 540, 1200, 620)}<rect y="1660" width="1080" height="270" fill="#1E2A4A"/>` + `<g opacity="${gz}">${[0, 1, 2, 3, 4].map(r => [0, 1, 2].map(i => kasten(700 + i * 130 - (r % 2) * 50, 1100 + r * 112, 122, 104, 6, '#8A6A6A')).join('')).join('')}</g>`
    + person({ ...DU, x: 340, y: 1700, s: .9, nick: 12, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: 'ernst', armVorn: HALTUNG.haengt }) + (w > .4 ? ploppen(w - .4, 360, 860, gruppe('translate(255,640) scale(.4)', [0, 1, 2].map(r => [0, 1, 2].map(i => kasten(i * 130 - (r % 2) * 50, r * 112, 122, 104, 6, '#C98A7A')).join('')).join(''))) : '')
    + (n > 0 ? ploppen(n, 540, 430, kasten(170, 310, 740, 250, 46, '#fff') + text(540, 412, 'Erlernte', 92, '#C2322E', mitte) + text(540, 512, 'Hilflosigkeit', 92, '#C2322E', mitte)) : '') };
};
SZENEN.neuer = (t, c) => {
  kontur('#2A2036'); const l = ab(c, 'los'), z = zimmer({ oben: '#4A3A5E', unten: '#B87A6A', boden: '#4A3440', by: 1500, l: [540, 560, 560], lf: '#FFD98A', id: 'ne' });
  return { defs: z.defs, bild: z.bild + strich('M540,0V400', '#2A2036', 9) + pfad('M430,470 C440,390 640,390 650,470Z', '#E8B45A') + person({ ...NEU, x: 860, y: 1640, s: .95, dir: -1, bein: SITZ, nick: 6, auge: blinzelt(t, 1) ? 'zu' : 'offen', mund: 'laecheln', armVorn: HALTUNG.reicht }) + person({ ...DU, x: 220, y: 1640, s: .92, bein: SITZ, nick: 18, auge: 'muede', braue: 'sorge', mund: 'ernst', armVorn: HALTUNG.brust }) + kasten(320, 1400, 440, 34, 10, '#B9805A') + kasten(520, 1430, 40, 260, 8, '#8A5A3E') + [440, 640].map(x => kasten(x - 28, 1330, 56, 70, 10, '#F4F1EA')).join('')
    + sprech(l < 0 ? 0 : l, { x: 500, y: 520, w: 500, z: ['Erzähl mal!'], tx: 800, gr: 66 }) + (l > 1 ? sprech(l - 1, { x: 80, y: 520, w: 250, z: ['…'], tx: 230, gr: 90 }) : '') };
};
SZENEN.schule = (t, c) => {
  kontur('#2A2036'); const g = ab(c, 'lacht'), s = ab(c, 'still') > 0, z = zimmer({ oben: '#D9E4D0', unten: '#EFE6CC', boden: '#A8825E', by: 1500, l: [540, 520, 600], id: 'sc' });
  const kopfchen = (x, haar, hf, haut, i) => person({ haut, haar, haarfarbe: hf, top: ['#D8604E', '#7A6AA8', '#5E8AB8'][i], topD: '#4A4A6A', kragen: '#fff', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA', kopfgroesse: 1.3, beine: 260, x, y: 1660, s: .6, dir: -1, nick: s ? 0 : -8 + 8 * Math.sin(t * 13 + i), auge: s ? 'offen' : 'zu', mund: s ? 'laecheln' : 'auf', armVorn: HALTUNG.haengt });
  return { defs: z.defs, bild: z.bild + kasten(120, 430, 840, 330, 10, '#2E5A4A') + text(540, 620, s ? 'Wer weiß es?' : '7 × 8 = 54', 88, '#F4F1EA', mitte) + kopfchen(560, 'junge', '#2A2024', TON.braun, 0) + kopfchen(740, 'lang', '#D9A648', TON.blass, 1) + kopfchen(920, 'junge', '#8A4A2A', TON.hell, 2)
    + person({ ...KIND, x: 250, y: 1660, s: .72, nick: s ? 20 : 6, auge: s ? 'muede' : 'offen', braue: 'sorge', mund: 'ernst', armVorn: s ? HALTUNG.haengt : { p: [[-8, -350], [70, -500], [90, -660]], w: 72 } }) + (s ? '' : [[620, 880, 0], [820, 960, 1]].map(([x, y, i]) => text(x, y + 10 * Math.sin(t * 13 + i), 'Haha', 66, '#C2322E', `${mitte} transform="rotate(${i ? 8 : -8} ${x} ${y})"`)).join('')) };
};
SZENEN.bewerbung = (t, c) => {
  kontur('#1C1E30'); const l = ab(c, 'los'), d = ab(c, 'dritte');
  const zeile = (i, a, b, f) => gruppe(`translate(0,${i * 176})`, kasten(190, 560, 700, 150, 22, '#fff') + text(230, 622, a, 44, '#2A2E44') + text(230, 680, b, 40, f));
  return { defs: verlauf('be', [[0, '#3A4470'], [1, '#1E2240']]), bild: `<rect width="1080" height="1920" fill="url(#be)"/>${kasten(110, 410, 860, 940, 30, '#14172A')}${kasten(146, 446, 788, 868, 14, '#DCE4F2')}${pfad('M60,1350 H1020 L1080,1450 H0Z', '#8A90A8')}` + zeile(0, 'Bewerbung 1', 'Absage', '#C2322E') + (l > .5 || d > -1 ? zeile(1, 'Bewerbung 2', 'Absage', '#C2322E') : '') + (d > 0 ? zeile(2, 'Bewerbung 3', 'Entwurf', '#8A8E9E') + kasten(330, 1130, 420, 110, 26, d > 1.3 ? '#A4AABC' : '#4A9A5A') + text(540, 1204, 'Senden', 60, '#fff', mitte) + pfad(`M${620 + 160 * weich(1, 2, d)},${1190 + 150 * weich(1, 2, d)} l0,110 l26,-24 l20,44 l24,-10 l-20,-44 l36,-4Z`, '#fff') : '') };
};
SZENEN.schluss = (t, c) => {
  kontur('#14283A'); const g = ab(c, 'geht');
  return { defs: verlauf('sl', [[0, '#5AA8C8'], [1, '#1E5E86']]) + schein('sg', '#EAF9FF', .6), bild: `<rect width="1080" height="1920" fill="url(#sl)"/>${licht('sg', 820, 1000, 560)}<rect y="1690" width="1080" height="240" fill="#D9C08A"/>` + `<g opacity="${.32 + .14 * Math.sin(t * 2)}">${`<rect x="626" y="420" width="28" height="1270" rx="6" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="34 26"/>`}</g>` + person({ ...DU, x: 250, y: 1730, s: .9, nick: 6, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: 'ernst', armVorn: g > 0 ? { p: [[-8, -350], [90, -340], [200 + 130 * weich(0, 1.6, g), -370]], w: 72 } : HALTUNG.haengt }) + hecht({ x: 900, y: 1300, s: .3, t, auge: 'offen', dir: -1 }) + kleiner(850, 1080, .5, t, 1) + kleiner(960, 1500, .45, t, 2) };
};
