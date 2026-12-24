// Folge 37 „Der Rabe, der schwieg“. faden = Tage ohne ein Wort.
const ab = (c, k) => c[k] === undefined ? -1 : c[k], SZENEN = {};
const DU = { haut: TON.hell, haar: 'lang', haarfarbe: '#6A3E2A', top: '#8A7AC0', topD: '#6A5AA0', kragen: '#6A5AA0', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA' };
const KIND = { ...DU, top: '#E8B45A', topD: '#C4903C', kragen: '#C4903C', kopfgroesse: 1.35, beine: 260 };
const MAMA = { haut: TON.hell, haar: 'lang', haarfarbe: '#4A3028', top: '#5A7A6A', topD: '#42604F', kragen: '#42604F', hose: '#3A3A4E', hoseD: '#2A2A3C', schuh: '#2A2430' };
const PAPA = { haut: TON.hell, haar: 'junge', haarfarbe: '#3A2A24', top: '#5A6480', topD: '#424B64', kragen: '#E9EEF8', hose: '#2E3448', hoseD: '#20263A', schuh: '#2A2430' };
const KOLL = { haut: TON.braun, haar: 'junge', haarfarbe: '#1C1820', top: '#4FA37A', topD: '#377A5A', kragen: '#377A5A', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA' };
const ER = { f: '#2C3248', d: '#1C2136', b: '#3E4664', sf: '#5A6078' }, SIE = { f: '#8A7AC0', d: '#6A5AA0', b: '#C9BEEA', sf: '#E8A84A' };
// T = 0 Abend, 1 Tag, 2 Regen, 3 Nacht. er: dir (1 = weg von ihr); fragt, futter, leid, redet = Zeiten
SZENEN.nest = (t, c) => {
  const T = c.T || 0, H = [[[0, '#5A4A80'], [1, '#F0A87A']], [[0, '#9CC8E0'], [1, '#E8E6D0']], [[0, '#5A6480'], [1, '#A8A8B8']], [[0, '#141A3A'], [1, '#3A3A66']]][T]; kontur(T === 3 ? '#A9B4DC' : '#1E1A2A', T === 3 ? 4 : undefined);
  const f = ab(c, 'fragt'), fu = ab(c, 'futter'), l = ab(c, 'leid'), r = ab(c, 'redet'), dreh = ab(c, 'dreht'), weg = c.weg || dreh > 0, u = dreh > 0 ? weich(0, .5, dreh) : 1, sx = 330 + 70 * (fu > 0 ? weich(0, .8, fu) : 0);
  const zeile = f > 0 ? c.zeile.split('|') : 0, w = c.breit || 520;
  return { defs: verlauf('nh', H) + schein('nl', T === 3 ? '#C9D8FF' : '#FFE2A0', T === 2 ? .2 : .6), bild: `<rect width="1080" height="1920" fill="url(#nh)"/>${T === 3 ? punkteHimmel(50, 1000) + kreis(860, 440, 70, '#F4F0D8', 0) : ''}${licht('nl', 800, T === 0 ? 1000 : 520, 460)}`
    + pfad('M-20,1560 C260,1500 700,1590 1100,1520 V1640 C700,1700 300,1620 -20,1690Z', T === 3 ? '#3A3048' : '#6A4A38') + [[60, 1500, -30], [1010, 1480, 24], [960, 1660, 60]].map(([x, y, q]) => gruppe(`translate(${x},${y}) rotate(${q})`, pfad('M0,0 C-50,-60 -30,-130 0,-160 C30,-130 50,-60 0,0Z', T === 3 ? '#2E4A4E' : '#5E8A4E'))).join('')
    + nestHinten(540, 1420, 1.38)
    + singvogel({ x: sx, y: 1440, s: 1.25, dir: 1, ...SIE, nick: l > 0 ? 26 : c.muede ? 14 : 4 * Math.sin(t * 1.4), offen: redet(t, (f > 0 && f < 1.6 && !c.erSpricht) || (l > 0 && l < 1.5)) ? 1 : 0, auge: l > 0 || c.muede ? 'muede' : blinzelt(t) ? 'zu' : 'offen', last: fu > 0 ? gruppe('translate(112,6)', kreis(0, 0, 20, '#D8483E')) : '' })
    + singvogel({ x: 770, y: 1440, s: 1.42 , dir: weg && u > .5 ? 1 : -1, ...ER, nick: weg ? -10 : 0, offen: redet(t, r > 0 && r < 2) ? 1 : 0, auge: weg ? 'muede' : c.streng ? 'wut' : blinzelt(t, 1) ? 'zu' : 'offen' })
    + nestVorn(540, 1420, 1.38) + (T === 2 ? regen(t) : '')
    + (f > 0 ? sprech(f, { x: c.erSpricht ? 500 : 60, y: 520, w, z: zeile, tx: c.erSpricht ? 720 : 400, gr: 62 }) : '') + (l > 0 ? sprech(l, { x: 60, y: 480, w: 560, z: ['Es tut mir', 'leid.'], tx: 400, gr: 68 }) : '') + (r > 0 ? sprech(r, { x: 480, y: 480, w: 540, z: ['Na also.'], tx: 700, gr: 78 }) : '')
    + (c.gruebelt ? [0, 1, 2].map(i => `<g opacity="${.5 + .5 * Math.sin(t * 1.5 + i * 2)}">${text(250 + i * 150, 620 + (i % 2) * 110, ['War ich', 'zu', 'laut?'][i], 66, '#E9E4FF', mitte)}</g>`).join('') : '') };
};
SZENEN.name = (t, c) => {
  kontur('#1E1A2A'); const n = ab(c, 'name');
  return { defs: verlauf('nm', [[0, '#1E2240'], [1, '#5A4A78']]) + schein('ng', '#A9B8FF', .45), bild: `<rect width="1080" height="1920" fill="url(#nm)"/>${licht('ng', 540, 1220, 600)}<rect y="1660" width="1080" height="270" fill="#1A1C34"/>` + singvogel({ x: 730, y: 1680, s: 2.0, dir: 1, ...ER, auge: 'muede', nick: -8 }) + singvogel({ x: 260, y: 1680, s: 1.2, dir: 1, ...SIE, nick: 22, auge: blinzelt(t) ? 'zu' : 'offen' }) + [0, 1, 2].map(i => `<circle cx="${620 + i * 90}" cy="1010" r="24" fill="#fff" opacity="${.25 + .5 * Math.max(0, Math.sin(t * 2 - i * .8))}"/>`).join('') + (n > 0 ? ploppen(n, 540, 430, kasten(170, 310, 740, 250, 46, '#fff') + text(540, 412, 'Silent', 96, '#C2322E', mitte) + text(540, 514, 'Treatment', 96, '#C2322E', mitte)) : '') };
};
SZENEN.handy = (t, c) => {
  kontur('#0B0D1A'); const g = ab(c, 'gelesen'), z = ab(c, 'tage'), innen = datumChip(z > .9 ? 'Donnerstag' : z > 0 ? 'Mittwoch' : 'Dienstag', 480) + chatBlase(560, 'Alles gut bei uns?', true, 440) + (g > 0 ? text(812, 700, 'Gelesen', 34, '#8FD0FF', 'text-anchor="end"') : '') + (z > 0 ? chatBlase(1010, 'Hab ich was gemacht?', true, 500) : '') + (z > .9 ? chatBlase(1130, 'Bitte sag was', true, 370) : '');
  return { defs: telefonDefs + verlauf('hh', [[0, '#2A2454'], [1, '#141230']]) + schein('hg', '#8A7AFF', .5), bild: `<rect width="1080" height="1920" fill="url(#hh)"/>${licht('hg', 540, 760, 760)}${telefon(innen, { kopfz: chatKopf('Jonas', 'online', '#5A6480'), r: [4, -4] })}` };
};
SZENEN.tisch = (t, c) => {
  kontur('#2A2036'); const s = ab(c, 'still') > 0, z = zimmer({ oben: '#8A8AA0', unten: '#C9B8A8', boden: '#6A5248', by: 1500, l: [540, 560, 520], la: .5, id: 'ti' });
  return { defs: z.defs, bild: z.bild + strich('M540,0V400', '#2A2036', 9) + pfad('M430,470 C440,390 640,390 650,470Z', '#6A7A9A') + person({ ...PAPA, x: 160, y: 1650, s: .92, bein: SITZ, nick: 20, auge: 'muede', mund: 'ernst', armVorn: HALTUNG.ruht }) + person({ ...MAMA, x: 930, y: 1650, s: .9, dir: -1, bein: SITZ, nick: 20, auge: 'muede', mund: 'ernst', armVorn: HALTUNG.ruht }) + person({ ...KIND, x: 540, y: 1640, s: .7, nick: 14, auge: blinzelt(t) ? 'zu' : 'offen', blick: Math.sin(t * 2), braue: 'sorge', mund: 'ernst', armVorn: HALTUNG.haengt })
    + kasten(250, 1400, 580, 36, 10, '#9A6E4E') + kasten(290, 1430, 34, 260, 8, '#7A543A') + kasten(756, 1430, 34, 260, 8, '#7A543A') + [350, 545, 730].map((x, i) => i === 1 ? pfad('M520,1396 l26,-34 l40,20 l-10,16Z', '#F4F1EA') + strich('M480,1390 q30,20 60,4', '#6FB8D8', 12) : `<ellipse cx="${x}" cy="1392" rx="60" ry="14" fill="#F4F1EA" stroke="${K}" stroke-width="5"/>`).join('') };
};
SZENEN.buero = (t, c) => {
  kontur('#2A2036'); const s = ab(c, 'sagt'), z = zimmer({ oben: '#C9DAE4', unten: '#E9E6DA', boden: '#8E96A8', by: 1490, l: [700, 520, 560], id: 'bu' });
  return { defs: z.defs, bild: z.bild + kasten(640, 420, 330, 250, 8, '#A9CCE0') + fensterkreuz(640, 420, 330, 250, 'none') + person({ ...KOLL, x: 820, y: 1640, s: .98, dir: -1, nick: 0, auge: 'offen', braue: s > .8 ? 'sorge' : '', mund: s > .8 ? 'auf' : 'ernst', armVorn: { p: [[-8, -350], [80, -270], [190, -290]], w: 72, extra: gruppe('translate(230,-650)', kasten(-34, -40, 60, 74, 10, '#fff')) } }) + person({ ...DU, x: 280, y: 1640, s: .95, nick: 14, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: redet(t, s > 0 && s < 1.4) ? 'auf' : 'ernst', armVorn: HALTUNG.brust }) + (s > 0 ? sprech(s, { x: 60, y: 420, w: 500, z: ['Sorry!'], tx: 310, gr: 84 }) : '') + (s > 1.1 ? sprech(s - 1.1, { x: 600, y: 420, w: 420, z: ['Wofür?'], tx: 800, gr: 76 }) : '') };
};
SZENEN.schluss = (t, c) => {
  kontur('#1E1A2A'); const g = ab(c, 'dreht');
  return { defs: verlauf('sl', [[0, '#3A3A68'], [1, '#E09A7A']]) + schein('sg', '#FFE2A0', .55), bild: `<rect width="1080" height="1920" fill="url(#sl)"/>${licht('sg', 460, 1000, 520)}${form('M0,1620 C300,1580 800,1600 1080,1570 V1920 H0Z', '#3E3450')}` + person({ ...DU, x: 300, y: 1690, s: .92, dir: 1, nick: g > 0 ? 0 : 14, auge: blinzelt(t) ? 'zu' : 'offen', braue: g > 0 ? '' : 'sorge', mund: 'ernst', armVorn: HALTUNG.haengt }) + singvogel({ x: 810, y: 1650, s: 1.7, dir: 1, ...ER, auge: 'muede', nick: -8 }) };
};
