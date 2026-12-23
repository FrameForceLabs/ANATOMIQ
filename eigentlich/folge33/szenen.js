// Folge 33 „Der Tausendfüßler“. Faden = wie viele Beine er zählt.
const ab = (c, k) => c[k] === undefined ? -1 : c[k], SZENEN = {};
const S = '#171B33';
const DU = { haut: TON.hell, haar: 'junge', haarfarbe: '#5A3A28', top: '#4FA37A', topD: '#377A5A', kragen: '#377A5A', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA' };
const pilz = (x, y, s, f = '#D8483E') => gruppe(`translate(${x},${y}) scale(${s})`, kasten(-26, -90, 52, 92, 20, '#F2E8D4') + pfad('M-100,-84 C-92,-190 92,-190 100,-84Z', f) + [[-44, -122], [10, -148], [46, -110]].map(([a, b]) => kreis(a, b, 13, '#FFF6E8', 0)).join(''));
const farn = (x, y, s, f) => gruppe(`translate(${x},${y}) scale(${s})`, [-1, 0, 1].map(i => pfad(`M0,0 C${i * 60 - 20},-140 ${i * 130},-260 ${i * 190},-300 C${i * 110 + 40},-220 ${i * 40 + 30},-100 20,0Z`, f)).join(''));
const herbst = ['#E8A83E', '#D9663E', '#C9A84A'];
// Waldboden. geht, wirr, frosch (Zeit), frage (Zeit), zahlen, zaehlt, abend
SZENEN.wald = (t, c) => {
  const m = c.frage ? S : undefined; kontur(m || '#22261E');
  const H = m ? [[0, '#4A3E78'], [1, '#E89A7A']] : c.abend ? [[0, '#3A4A6E'], [1, '#C9986A']] : [[0, '#BFE0C0'], [1, '#F4EFC0']];
  const fr = ab(c, 'frosch'), f = ab(c, 'sagt'), z = c.zaehlt === undefined ? 0 : Math.max(0, Math.min(10, Math.floor(c.zaehlt * 5) + 1));
  const st = ab(c, 'stolpert'), fall = st > 0 ? Math.max(0, 1 - st * 1.4) : 0, wirr = c.wirr || (st > 0 ? .35 * weich(0, .3, st) : 0), geht = c.geht && !(st > 0 && st < .8);
  const tx = c.tanz ? 500 + 60 * Math.sin(t * 1.3) : c.x || 500;
  return { defs: verlauf('tw', H) + schein('tl', m ? '#FFD98A' : '#FFF6D0', .7), bild: `<rect width="1080" height="1920" fill="url(#tw)"/>${licht('tl', 700, 560, 600)}`
    + [[90, 150], [330, 90], [960, 130]].map(([x, w], i) => kasten(x - w / 2, -40, w, 1400, 30, m || (i === 1 ? '#8AA87A' : '#7A5A40'))).join('')
    + farn(140, 1400, 1.1, m || '#5A8A4A') + farn(960, 1420, 1.3, m || '#4A7A3E') + form('M0,1330 C260,1270 520,1340 760,1300 C900,1280 1010,1300 1080,1290 V1920 H0Z', m || '#8A6A44')
    + (m ? '' : [...Array(16)].map((_, i) => oval(zufall(i) * 1080, 1420 + zufall(i * 5) * 330, 34, 15, herbst[i % 3])).join('')) + pilz(930, 1500, .9, m || '#D8483E') + pilz(100, 1620, .6, m || '#C9863E')
    + (fr >= 0 ? frosch({ x: 850 + 500 * Math.pow(1 - weich(0, .5, fr), 2), y: 1620, s: .72, t, mund: redet(t, f > 0 && f < 2.4) ? 'offen' : 'laecheln', braue: f > 0 ? .7 : 0, bx: -12, ...(m ? { f0: S, d0: S } : {}) }) : '')
    + tausendfuss({ x: c.tanz ? tx : fr >= 0 ? 400 : tx, y: 1480 + 26 * fall, s: fr >= 0 ? .66 : .86, g: t * (c.tanz ? 8 : 5), geht, wirr, zahlen: c.zahlen ? 9 : Math.min(9, z), auge: c.auge || (wirr > .5 ? 'quer' : blinzelt(t) ? 'zu' : 'offen'), mund: c.mund || (wirr > .2 ? 'traurig' : 'laecheln'), braue: c.gruebelt || wirr > .2 ? 1 : 0, mono: m, t })
    + (c.tanz ? [0, 1, 2].map(i => { const v = (t * .5 + i / 3) % 1; return `<g opacity="${1 - v}">${text(260 + 260 * i + 40 * Math.sin(v * 6), 1180 - 320 * v, '♪', 90, '#3A6A3E', mitte)}</g>`; }).join('') : '')
    + (f > 0 ? sprech(f, { x: 420, y: 470, w: 600, z: ['Welches Bein setzt', 'du zuerst?'], tx: 850, gr: 58 }) : '')
    + (c.gruebelt ? [0, 1, 2].map(i => text(560 + i * 130, 1060 - 60 * Math.sin(t * 2 + i), '?', 120 - i * 14, '#3A3050', mitte)).join('') : '')
    + (st > 0 && st < .7 ? [0, 1, 2, 3, 4].map(i => strich(`M${520 + 60 * Math.cos(i * 1.25)},${1500 + 40 * Math.sin(i * 1.25)} l${80 * Math.cos(i * 1.25)},${60 * Math.sin(i * 1.25)}`, '#FFF08A', 13)).join('') : '') };
};
// Sein Kopf ganz groß, darüber kreisen die Zahlen
SZENEN.kopf = (t, c) => {
  kontur('#2A1418'); const k = ab(c, 'knoten') > 0;
  return { defs: verlauf('kp', [[0, '#3A3060'], [1, '#7A5070']]), bild: `<rect width="1080" height="1920" fill="url(#kp)"/>` + [...Array(14)].map((_, i) => { const a = t * .9 + i * .9, R = 330 + 110 * Math.sin(i * 2.1); return text(540 + R * Math.cos(a), 1180 + R * .9 * Math.sin(a), k ? '?' : String(i + 1), 70 + 26 * (i % 3), '#FFE27A', mitte); }).join('')
    + gruppe(`translate(540,${1230 + 8 * Math.sin(t * 3)}) scale(2.5)`, strich('M-20,-60 q-10,-60 -40,-84 M24,-58 q26,-52 66,-60', '#A8452A', 13) + kreis(-60, -144, 13, '#A8452A', 0) + kreis(90, -118, 13, '#A8452A', 0) + kreis(0, 0, 80, '#D9663E') + [-28, 28].map((x, i) => kreis(x, -20, 26, '#FFFDF2') + kreis(x + 11 * Math.sin(t * 5 + i * 3), -20 + 7 * Math.cos(t * 4 + i), 11, '#1C1014', 0)).join('') + strich('M-52,-58 l40,-14 M52,-58 l-40,-14', '#A8452A', 9) + strich('M-24,40 q24,-18 48,0', '#3A140E', 8)) };
};
// Der Name
SZENEN.name = (t, c) => {
  kontur('#2A2036'); const n = ab(c, 'name');
  return { defs: verlauf('nm', [[0, '#26284E'], [1, '#6A4A7A']]) + schein('ng', '#FFB53D', .5), bild: `<rect width="1080" height="1920" fill="url(#nm)"/>${licht('ng', 540, 1300, 620)}`
    + person({ ...DU, x: 540, y: 1720, s: .95, nick: 10, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: 'ernst', armVorn: HALTUNG.haengt })
    + gruppe('translate(540,650) scale(.9)', strich(`M-10,0 ${[...Array(60)].map((_, i) => { const a = i * .55 + t * 2, R = 20 + i * 3.1; return `L${R * Math.cos(a)},${R * .55 * Math.sin(a)}`; }).join(' ')}`, '#FFE27A', 10))
    + (n > 0 ? ploppen(n, 540, 430, kasten(150, 340, 780, 180, 46, '#fff') + text(540, 462, 'Overthinking', 100, '#C2322E', mitte)) : '') };
};
// Beziehung: die Nachricht wird wieder gelöscht
SZENEN.tippen = (t, c) => {
  kontur('#0B0D1A'); const l = ab(c, 'los'), w = ab(c, 'weg'), voll = 'Hast du Lust auf Kino?';
  const n = w > 0 ? Math.max(0, Math.round(voll.length * (1 - w / .8))) : Math.min(voll.length, Math.round(Math.max(0, l - .3) * 14));
  const innen = chatBlase(520, 'Schöner Abend gestern', false, 520) + kasten(258, 900, 564, 92, 40, '#2A3058', 0) + text(292, 958, voll.slice(0, n) + (t % .8 < .45 ? '|' : ''), 40, '#fff') + (w > 0 ? text(540, 1110, 'gelöscht (5×)', 46, '#FF9A8A', mitte) : '');
  return { defs: telefonDefs + verlauf('tp', [[0, '#2A2454'], [1, '#141230']]) + schein('tg', '#8A7AFF', .5), bild: `<rect width="1080" height="1920" fill="url(#tp)"/>${licht('tg', 540, 760, 760)}${telefon(innen, { kopfz: chatKopf('Alex', 'online', '#7CC0A0'), r: [-4, 4] })}` };
};
// Kindheit: Rad fahren, bis jemand ruft
const rad = (x, y, a) => kreis(x, y, 130, 'none') + kreis(x, y, 130, 'none', 0) + [0, 1, 2, 3].map(i => strich(`M${x - 122 * Math.cos(a + i * .79)},${y - 122 * Math.sin(a + i * .79)} L${x + 122 * Math.cos(a + i * .79)},${y + 122 * Math.sin(a + i * .79)}`, '#8A8FA8', 6)).join('') + strich(`M${x - 130},${y} a130,130 0 1 0 260,0 a130,130 0 1 0 -260,0`, '#2A2A3A', 22);
SZENEN.rad = (t, c) => {
  kontur('#22261E'); const r = ab(c, 'ruf'), w = r > 0 ? 7 * Math.sin(r * 17) * Math.min(1, r * 3) : 0, x = 470 + 40 * Math.sin(t * .8), a = t * (r > 0 ? 2 : 6);
  return { defs: verlauf('rd', [[0, '#9CD4F0'], [1, '#FBEBC0']]), bild: `<rect width="1080" height="1920" fill="url(#rd)"/>${kreis(850, 430, 100, '#FFF3B0', 0)}${form('M0,1360 C300,1240 700,1340 1080,1270 V1920 H0Z', '#9CC47A')}<rect y="1520" width="1080" height="150" fill="#C9B08A"/>${[0, 1, 2, 3, 4].map(i => kasten(((i * 260 - t * (r > 0 ? 60 : 330)) % 1300 + 1300) % 1300 - 120, 1588, 110, 14, 6, '#F2E4C8', 0)).join('')}`
    + gruppe(`rotate(${w} ${x} 1580)`, rad(x - 190, 1450, a) + rad(x + 190, 1450, a) + strich(`M${x - 190},1450 L${x - 60},1290 L${x + 130},1290 L${x},1450 Z M${x + 190},1450 L${x + 120},1230 h60 M${x - 60},1290 l-16,-50 h-40`, '#D8483E', 24)
      + person({ ...DU, top: '#E8B45A', topD: '#C4903C', kragen: '#C4903C', x: x - 80, y: 1470, s: .58, bein: SITZ, lehne: r > 0 ? -4 : 10, auge: r > 0 ? 'offen' : blinzelt(t) ? 'zu' : 'offen', braue: r > 0 ? 'sorge' : '', mund: r > 0 ? 'auf' : 'laecheln', armVorn: { p: [[-8, -350], [130, -210], [290, -130]], w: 72 } }))
    + (r > 0 ? sprech(r, { x: 500, y: 450, w: 470, z: ['Pass auf!'], tx: 900, gr: 84 }) : '') };
};
// Alltag: wach im Bett
SZENEN.bett = (t, c) => {
  kontur('#C9D2EC', 4); const z = zimmer({ oben: '#1E2348', unten: '#3E3A62', boden: '#26233E', by: 1500, l: [820, 520, 420], lf: '#A9B8F0', la: .35, id: 'zb' }), u = ab(c, 'los'), std = Math.min(3, Math.floor(Math.max(0, u) * .8));
  return { defs: z.defs, bild: z.bild + kasten(720, 420, 250, 130, 20, '#14162E') + text(845, 512, `0${2 + std}:${10 + std * 9}`, 76, '#FF7A6A', mitte)
    + kasten(90, 1050, 70, 500, 12, '#6A4A3A') + kasten(110, 1320, 900, 220, 16, '#8A5E46') + gruppe('translate(300,1190) rotate(-6)', kasten(-150, -70, 310, 140, 60, '#EDF0FA')) + gruppe('translate(360,1210) rotate(-74) scale(1.0)', kopf({ ...DU, x: 0, y: 0, auge: blinzelt(t * 2.5) ? 'zu' : 'offen', braue: 'sorge', mund: 'ernst', blick: Math.sin(t * 2) }))
    + pfad('M430,1330 C480,1150 700,1110 1000,1180 V1500 H420Z', '#4F6AA8') + strich('M540,1240 q130,-40 270,10', '#3E5590', 8)
    + [0, 1, 2, 3].map(i => text(360 + i * 170, 860 - 90 * Math.sin(t * 1.6 + i * 1.7), ['Schlaf!', 'jetzt', 'schlaf', '…'][i], 62, '#C9D2EC', mitte)).join('') };
};
// Spiegel: du und daneben der Tausendfüßler, der wieder loslaufen könnte
SZENEN.schluss = (t, c) => {
  kontur('#2A2036'); const g = ab(c, 'geht');
  return { defs: verlauf('sl', [[0, '#3A4470'], [1, '#E8A87A']]) + schein('sg', '#FFE2A0', .6), bild: `<rect width="1080" height="1920" fill="url(#sl)"/>${licht('sg', 800, 700, 600)}${form('M0,1420 C300,1360 700,1440 1080,1400 V1920 H0Z', '#5A4A4A')}`
    + person({ ...DU, x: 270, y: 1640, s: .92, nick: g > 0 ? -4 : 10, auge: blinzelt(t) ? 'zu' : 'offen', mund: g > 0 ? 'laecheln' : 'ernst', armVorn: HALTUNG.haengt })
    + tausendfuss({ x: 720 + (g > 0 ? 70 * weich(0, 3, g) : 0), y: 1660, s: .58, g: g > 0 ? g * 8 : 0, geht: g > 0 ? 1 : 0, auge: blinzelt(t, 1) ? 'zu' : 'offen', mund: g > 0 ? 'laecheln' : 'traurig', t }) };
};
