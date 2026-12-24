// Folge 34 „Der Skorpion und der Frosch“. Drei Stiche, jeder tiefer.
const ab = (c, k) => c[k] === undefined ? -1 : c[k], SZENEN = {};
const S = '#171B33';
const DU = { haut: TON.blass, haar: 'lang', haarfarbe: '#6A3E2A', top: '#4FA37A', topD: '#377A5A', kragen: '#377A5A', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA' };
const ER = { haut: TON.hell, haar: 'junge', haarfarbe: '#2A2024', top: '#8A4A3A', topD: '#64302A', kragen: '#64302A', hose: '#2E3448', hoseD: '#20263A', schuh: '#D9D2C6' };
const MAMA = { haut: TON.blass, haar: 'lang', haarfarbe: '#8A5A3A', top: '#7A6AA8', topD: '#5A4C86', kragen: '#5A4C86', hose: '#4A4460', hoseD: '#363148', schuh: '#D9D2C6' };
const FREUND = { haut: TON.braun, haar: 'junge', haarfarbe: '#1C1820', top: '#E8B45A', topD: '#C4903C', kragen: '#C4903C', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA' };
const zack = (x, y, r = 40, n = 7) => [...Array(n)].map((_, i) => strich(`M${x + r * Math.cos(i * 6.28 / n)},${y + r * Math.sin(i * 6.28 / n)} l${r * 1.7 * Math.cos(i * 6.28 / n)},${r * 1.7 * Math.sin(i * 6.28 / n)}`, '#FFF08A', 14)).join('');
const himmel = (T, m) => m ? [[0, '#4A3E78'], [1, '#E89A7A']] : [[[0, '#9CD4F0'], [1, '#FBEBC0']], [[0, '#E8B878'], [1, '#FBE0A8']], [[0, '#7A5A8A'], [1, '#E8906A']], [[0, '#1E2248'], [1, '#6A4A6E']]][T];
// Ufer: Frosch und Skorpion stehen sich gegenüber
SZENEN.ufer = (t, c) => {
  kontur('#22261E'); const a = ab(c, 'bitte'), b = ab(c, 'nein'), l = ab(c, 'logik'), z = weich(0, .4, b);
  return { defs: verlauf('uh', himmel(0)) + schein('us', '#FFF6D0', .7) + verlauf('uw', [[0, '#5AB0CC'], [1, '#2E7E9E']]), bild: `<rect width="1080" height="1920" fill="url(#uh)"/>${licht('us', 800, 520, 460)}${form('M0,1130 C260,1060 560,1120 1080,1070 V1300 H0Z', '#7AA86A')}<rect y="1220" width="1080" height="330" fill="url(#uw)"/>${[0, 1, 2, 3].map(i => strich(`M${120 + i * 240 + 30 * Math.sin(t + i)},${1290 + (i % 2) * 90} q50,-24 100,0 t100,0`, '#A8DCEC', 8)).join('')}${form('M0,1500 C260,1440 760,1470 1080,1500 V1920 H0Z', '#C9A860')}`
    + frosch({ x: 780 + 60 * z, y: 1690, s: .8, t, bx: -14, mund: redet(t, b > .2 && b < 2.6) ? 'offen' : b >= 0 ? 'gerade' : 'gerade', braue: b >= 0 ? .8 : 0 })
    + skorpion({ x: 280, y: 1690, s: .95, t, mund: redet(t, (a > 0 && a < 2) || (l > 0 && l < 1.8)) ? 'auf' : 'zu' })
    + (a > 0 ? sprech(a, { x: 70, y: 460, w: 600, z: ['Bring mich ans', 'andere Ufer.'], tx: 330, gr: 60 }) : '') + (b > .2 ? sprech(b - .2, { x: 450, y: 480, w: 580, z: ['Du wirst mich', 'stechen.'], tx: 800, gr: 60 }) : '') + (l > 0 ? sprech(l, { x: 70, y: 460, w: 640, z: ['Dann ertrinken', 'wir doch beide.'], tx: 330, gr: 60 }) : '') };
};
// Im Fluss. T 0..3 Tageszeit, stich = Zeit, tief = wie stark, wunden, sinkt
SZENEN.fluss = (t, c) => {
  const m = undefined; kontur('#1E2230'); const T = c.T || 0, st = ab(c, 'stich'), k = st > 0 ? Math.max(0, 1 - Math.abs(st - .16) * 3.2) : 0, si = weich(0, 2.6, ab(c, 'sinkt')), y = 1400 + 12 * Math.sin(t * 2.2) + 330 * si, r = ab(c, 'sagt'), g = ab(c, 'denkt'), w = ab(c, 'warum'), tief = c.tief || 1, x = 540;
  const wa = [['#5AB0CC', '#1E5E7E'], ['#5A9AB0', '#1E4E6E'], ['#5A6A9A', '#1E2E5E'], ['#2A3A6E', '#101638']][T];
  return { defs: verlauf('fh', himmel(T, m)) + schein('fs', m ? '#FFE27A' : '#FFF6D0', .7) + verlauf('fw', [[0, m || wa[0]], [1, m || wa[1]]]), bild: `<rect width="1080" height="1920" fill="url(#fh)"/>${licht('fs', 780, 620 + T * 120, 440)}${T === 3 && !m ? punkteHimmel(50, 900) : kreis(800, 560 + T * 170, 80, '#FFF3B0', 0)}${form(`M0,1230 C260,${1180 + T * 12} 640,${1200 + T * 8} 1080,1190 V1400 H0Z`, m || farbmisch('#7AA86A', '#2A2A48', T / 3))}<rect y="1310" width="1080" height="620" fill="url(#fw)"/>`
    + frosch({ x, y: y + 200, s: .86, t, sprung: 0, lid: c.wund ? .25 + .4 * si : 0, mund: redet(t, w > 0 && w < .9) ? 'offen' : c.wund || k > .1 ? 'schlaff' : c.froh ? 'laecheln' : 'gerade', braue: c.wund ? .8 : 0, bx: 10, ...(m ? { f0: S, d0: S } : {}) })
    + (c.schnitte ? [...Array(c.schnitte)].map((_, i) => strich(`M${430 + i * 46},${y + 20} l34,40`, '#C2322E', 11)).join('') : '')
    + skorpion({ x: x - 10, y: y - 58, s: .6, t, dir: c.dir || 1, stich: k * tief, mund: redet(t, r > 0 && r < 1.4) ? 'auf' : 'zu', mono: m })
    + `<g opacity="${m ? 1 : .78}">${form(`M0,${1500 + 8 * Math.sin(t * 2)} C180,${1470 + 14 * Math.sin(t * 2.2)} 360,${1530 - 14 * Math.sin(t * 2)} 540,1500 C720,${1470 + 12 * Math.sin(t * 1.8)} 900,1530 1080,${1500 - 8 * Math.sin(t * 2)} V1920 H0Z`, 'url(#fw)')}</g>` + (m ? '' : [0, 1, 2, 3, 4].map(i => strich(`M${((i * 260 - t * 90) % 1300 + 1300) % 1300 - 120},${1580 + (i % 3) * 90} q50,-24 100,0 t100,0`, '#A8DCEC', 8)).join(''))
    + (k > .3 ? zack(x + 60, y - 90, 30 + 26 * tief) : '') + (si > .2 ? [...Array(9)].map((_, i) => { const v = (t * .6 + i / 9) % 1; return `<circle cx="${430 + 220 * zufall(i)}" cy="${1700 - 230 * v}" r="${10 + 16 * zufall(i + 3)}" fill="none" stroke="#DDF2FA" stroke-width="6" opacity="${1 - v}"/>`; }).join('') : '')
    + (r > 0 ? sprech(r, { x: 230, y: 470, w: 620, z: c.zeile.split('|'), tx: 540, gr: 66 }) : '') + (w > 0 && !(r > 0) ? sprech(w, { x: 370, y: 480, w: 400, z: ['Warum?'], tx: 560, gr: 84 }) : '')
    + (g > 0 ? ploppen(g, 540, 700, kasten(180, 430, 720, 220, 100, '#EAF6FF') + kreis(470, 700, 24, '#EAF6FF') + kreis(500, 762, 14, '#EAF6FF') + text(540, 526, 'Bei mir wird', 62, '#2A3050', mitte) + text(540, 604, 'er anders.', 62, '#2A3050', mitte)) : '') };
};
// Der Name: sie hält ein Herz über den Skorpion, er hebt den Stachel
SZENEN.name = (t, c) => {
  kontur('#2A2036'); const n = ab(c, 'name'), p = 1 + .08 * Math.sin(t * 5);
  return { defs: verlauf('nm', [[0, '#3A2A54'], [1, '#8A4A5E']]) + schein('ng', '#FF8A8A', .5), bild: `<rect width="1080" height="1920" fill="url(#nm)"/>${licht('ng', 540, 1150, 620)}<rect y="1640" width="1080" height="300" fill="#2E2240"/>`
    + person({ ...DU, x: 290, y: 1690, s: .92, nick: 8, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: 'laecheln', armVorn: { p: [[-8, -350], [110, -300], [270, -330]], w: 72 } })
    + gruppe(`translate(585,1090) scale(${1.1 * p})`, pfad('M0,76 C-110,0 -100,-86 -36,-86 C-12,-86 0,-66 0,-54 C0,-66 12,-86 36,-86 C100,-86 110,0 0,76Z', '#FF4A5A')) + skorpion({ x: 790, y: 1690, s: 1.05, dir: -1, t, stich: .4 + .3 * Math.sin(t * 2) })
    + (n > 0 ? ploppen(n, 540, 430, kasten(120, 340, 840, 180, 46, '#fff') + text(540, 460, 'Retterfantasie', 98, '#C2322E', mitte)) : '') };
};
SZENEN.luege = (t, c) => {
  kontur('#2A2036'); const s = ab(c, 'sagt'), z = zimmer({ oben: '#F0DDB8', unten: '#DDB98C', boden: '#9A6E4A', by: 1480, l: [540, 620, 640], id: 'lz' });
  return { defs: z.defs, bild: z.bild + kasten(700, 420, 260, 300, 8, '#8FC4D8') + fensterkreuz(700, 420, 260, 300, 'none')
    + person({ ...ER, x: 800, y: 1620, s: .98, dir: s > 0 ? 1 : -1, nick: s > 0 ? 14 : 0, auge: blinzelt(t, 1) ? 'zu' : 'offen', blick: -1, mund: redet(t, s < 0) ? 'auf' : 'ernst', armVorn: HALTUNG.haengt }) + person({ ...DU, x: 300, y: 1620, s: .95, nick: s > 0 ? 10 : 0, auge: s > 0 ? 'muede' : blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: redet(t, s > 0 && s < 1.6) ? 'auf' : 'ernst', armVorn: HALTUNG.brust })
    + (s > 0 ? sprech(s, { x: 70, y: 400, w: 600, z: ['Er hatte es', 'schwer.'], tx: 320, gr: 68 }) : sprech(1, { x: 480, y: 400, w: 540, z: ['Ich war bei', 'der Arbeit.'], tx: 780, gr: 62 })) };
};
// Kindheit: Kind bringt der traurigen Mutter ein Bild
SZENEN.kind = (t, c) => {
  kontur('#2A2036'); const g = weich(0, 1.4, ab(c, 'los')), z = zimmer({ oben: '#C9D2E8', unten: '#E8DCC8', boden: '#A88460', by: 1480, l: [260, 560, 560], id: 'kz' });
  const zeichnung = gruppe('translate(330,-650) rotate(6)', kasten(-80, -100, 180, 190, 6, '#FFFDF6') + kreis(40, -50, 24, '#FFD24A') + strich('M-50,60 q50,-50 120,0', '#5AA04A', 10) + pfad('M-10,40 C-50,8 -44,-24 -22,-24 C-14,-24 -10,-16 -10,-12 C-10,-16 -6,-24 4,-24 C24,-24 30,8 -10,40Z', '#FF4A5A'));
  return { defs: z.defs, bild: z.bild + kasten(560, 1200, 470, 330, 50, '#7E94B8') + kasten(520, 1130, 90, 400, 40, '#6A80A4')
    + person({ ...MAMA, x: 790, y: 1620, s: .95, dir: -1, bein: SITZ, nick: 24, auge: 'muede', braue: 'sorge', mund: 'ernst', armVorn: HALTUNG.gesicht })
    + person({ ...DU, haar: 'lang', top: '#E8B45A', topD: '#C4903C', kragen: '#C4903C', kopfgroesse: 1.35, beine: 260, x: 130 + 120 * g, y: 1640, s: .62, nick: -8, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: 'laecheln', armVorn: { p: [[-8, -350], [110, -330], [260, -390]], w: 72, extra: zeichnung } }) };
};
// Alltag: Tisch mit leerem Stuhl
SZENEN.stuhl = (t, c) => {
  kontur('#2A2036'); const s = ab(c, 'sagt'), z = zimmer({ oben: '#4A3A5E', unten: '#A8706A', boden: '#4A3440', by: 1500, l: [540, 560, 560], lf: '#FFD98A', id: 'sz' });
  return { defs: z.defs, bild: z.bild + strich('M540,0V420', '#2A2036', 9) + pfad('M430,480 C440,400 640,400 650,480Z', '#4A9A8A') + kasten(470, 1060, 170, 330, 16, '#8A5A3E') + kasten(490, 1080, 130, 190, 10, '#6A4430')
    + person({ ...DU, x: 200, y: 1640, s: .9, bein: SITZ, nick: 6, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: redet(t, s > 0) ? 'auf' : 'laecheln', armVorn: HALTUNG.reicht }) + person({ ...FREUND, x: 890, y: 1640, s: .92, dir: -1, bein: SITZ, nick: 8, auge: blinzelt(t, 1) ? 'zu' : 'offen', mund: 'ernst', armVorn: HALTUNG.ruht })
    + kasten(300, 1400, 490, 34, 10, '#B9805A') + kasten(520, 1430, 40, 260, 8, '#8A5A3E') + [390, 545, 700].map(x => `<ellipse cx="${x}" cy="1394" rx="62" ry="14" fill="#F4F1EA" stroke="${K}" stroke-width="5"/>`).join('') + (s > 0 ? sprech(s, { x: 80, y: 490, w: 560, z: ['Er schafft es', 'heute nicht.'], tx: 260, gr: 58 }) : '') };
};
// Spiegel im Wasser: du auf dem Stein, im Wasser sitzt der Frosch mit dem Skorpion
SZENEN.spiegel = (t, c) => {
  kontur('#1E2230'); return { defs: verlauf('sp', [[0, '#4A4A80'], [1, '#E8A07A']]) + schein('sg', '#FFE2A0', .6) + verlauf('sw', [[0, '#4A7A9A'], [1, '#1E3A5E']]), bild: `<rect width="1080" height="1920" fill="url(#sp)"/>${licht('sg', 780, 760, 520)}<rect y="1420" width="1080" height="520" fill="url(#sw)"/>${pfad('M-20,1500 C20,1400 380,1390 460,1470 C500,1540 440,1600 -20,1600Z', '#6A6478')}`
    + person({ ...DU, x: 230, y: 1470, s: .86, nick: 16, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: 'ernst', armVorn: HALTUNG.haengt }) + frosch({ x: 770, y: 1640 + 8 * Math.sin(t * 2), s: .56, t, mund: 'gerade', bx: -12 }) + skorpion({ x: 770, y: 1468 + 8 * Math.sin(t * 2), s: .42, dir: -1, t, stich: .3 }) + `<g opacity=".72">${form(`M0,1600 C200,${1580 + 10 * Math.sin(t * 2)} 700,${1620 - 10 * Math.sin(t * 2)} 1080,1590 V1920 H0Z`, '#2E5A7E')}</g>` };
};
