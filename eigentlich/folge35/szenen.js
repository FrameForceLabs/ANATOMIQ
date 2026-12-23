// Folge 35 „Zwei Mütter“. Links Draht mit Milch, rechts Stoff ohne Milch.
const ab = (c, k) => c[k] === undefined ? -1 : c[k], SZENEN = {};
const DU = { haut: TON.hell, haar: 'lang', haarfarbe: '#5A3A28', top: '#5E8AB8', topD: '#446A94', kragen: '#446A94', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA' };
const KIND = { ...DU, top: '#E8B45A', topD: '#C4903C', kragen: '#C4903C', kopfgroesse: 1.35, beine: 260 };
const VATER = { haut: TON.hell, haar: 'junge', haarfarbe: '#4A3428', top: '#6A6A80', topD: '#4E4E64', kragen: '#E9EEF8', hose: '#2E3448', hoseD: '#20263A', schuh: '#2A2430' };
const FORSCHER = { haut: TON.blass, haar: 'junge', haarfarbe: '#8A8690', top: '#F1F3F7', topD: '#CDD3DF', kragen: '#8FA8C8', hose: '#3A4668', hoseD: '#28324E', schuh: '#2A2430' };
const FREUND = { haut: TON.braun, haar: 'junge', haarfarbe: '#1C1820', top: '#4FA37A', topD: '#377A5A', kragen: '#377A5A', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA' };
const draht = (x, y, s) => gruppe(`translate(${x},${y}) scale(${s})`, kasten(-130, -26, 260, 30, 8, '#6A6E80') + [-80, -40, 0, 40, 80].map(q => strich(`M${q},-26 C${q * 1.5},-240 ${q * 1.5},-420 ${q * .5},-560`, '#9AA0B4', 9)).join('') + [0, 1, 2, 3, 4, 5].map(i => strich(`M${-104 + 6 * i},${-90 - i * 84} q${104 - 6 * i},34 ${208 - 12 * i},0`, '#9AA0B4', 9)).join('') + kreis(0, -630, 78, '#C9CEDA') + kreis(-28, -640, 11, '#2A2E3E', 0) + kreis(28, -640, 11, '#2A2E3E', 0) + strich('M-24,-600 h48', '#2A2E3E', 8)
  + gruppe('translate(112,-330) rotate(24)', kasten(-32, -110, 64, 130, 16, '#EAF4FA') + kasten(-28, -70, 56, 86, 12, '#fff', 0) + pfad('M-20,20 h40 l-10,32 h-20Z', '#E8B08A')));
const stoff = (x, y, s, t = 0) => gruppe(`translate(${x},${y}) scale(${s})`, kasten(-150, -26, 300, 30, 8, '#6A4A3A') + pfad('M-120,-24 C-190,-240 -130,-540 0,-548 C130,-540 190,-240 120,-24Z', '#D99A6A') + [...Array(18)].map((_, i) => strich(`M${-96 + (i % 5) * 46},${-90 - Math.floor(i / 5) * 116 - (i % 2) * 30} q10,-18 22,0`, '#B87A4E', 8)).join('') + kreis(-74, -690, 28, '#D99A6A') + kreis(74, -690, 28, '#D99A6A') + kreis(0, -630, 90, '#D99A6A') + form('M-56,-630 C-56,-690 56,-690 56,-630 C56,-560 -56,-560 -56,-630Z', '#F2DCC0') + kreis(-24, -644, 11, '#2A1E1A', 0) + kreis(24, -644, 11, '#2A1E1A', 0) + strich('M-22,-606 q22,18 44,0', '#2A1E1A', 8));
// trommelndes Blechding
const blech = (x, y, t) => gruppe(`translate(${x},${y}) rotate(${4 * Math.sin(t * 20)})`, kreis(-60, -20, 26, '#2A2E3E') + kreis(60, -20, 26, '#2A2E3E') + kasten(-100, -230, 200, 200, 20, '#D8483E') + kasten(-70, -330, 140, 104, 16, '#8A90A8') + kreis(-30, -282, 17, '#FFE27A') + kreis(30, -282, 17, '#FFE27A') + kasten(-44, -258, 88, 20, 4, '#2A2E3E') + strich(`M-104,-180 L${-170},${-200 - 60 * Math.abs(Math.sin(t * 14))} M104,-180 L170,${-200 - 60 * Math.abs(Math.cos(t * 14))}`, '#8A90A8', 20));
const gitter = '<g opacity=".5">' + [0, 1, 2, 3, 4, 5, 6].map(i => strich(`M${i * 180},300V1500`, '#8A92AC', 12)).join('') + strich('M0,300H1080 M0,1100H1080', '#8A92AC', 12) + '</g>';
// wo: 'draht' | 'stoff' | 'mitte'; laut = Zeit, seit das Blechding da ist; milch, nichts = Schilder
SZENEN.kaefig = (t, c) => {
  kontur('#22202E'); const l = ab(c, 'laut'), g = ab(c, 'geht'), u = g > 0 ? weich(0, .7, g) : 0, nacht = c.nacht;
  const X = { draht: 390, stoff: 770, mitte: 540 }, Y = { draht: 1400, stoff: 1370, mitte: 1590 }, von = c.wo || 'mitte', nach = c.nach || von;
  const x = misch(X[von], X[nach], u), y = misch(Y[von], Y[nach], u) - 170 * Math.sin(Math.PI * u), am = u > .9 ? nach : u < .1 ? von : 'luft', zit = l > 0 ? 4 * Math.sin(t * 34) : 0;
  return { defs: verlauf('kh', nacht ? [[0, '#20264A'], [1, '#4A4468']] : [[0, '#AEBBD0'], [1, '#D9D4CC']]) + schein('kw', '#FFCF8A', .75), bild: `<rect width="1080" height="1920" fill="url(#kh)"/>${gitter}<rect y="1500" width="1080" height="430" fill="${nacht ? '#2A2844' : '#8A8078'}"/>${licht('kw', 800, 1150, 420)}`
    + (c.nurStoff ? '' : draht(270, 1560, .92)) + stoff(800, 1560, .95, t)
    + affe({ x: x + zit, y, s: am === 'stoff' ? .72 : .7, dir: am === 'draht' ? -1 : am === 'stoff' ? 1 : nach === 'draht' ? -1 : 1, t, nick: am === 'stoff' ? 12 : am === 'draht' ? -10 : 0, auge: l > 0 && am !== 'stoff' ? 'offen' : am === 'stoff' && c.ruhig ? 'zu' : blinzelt(t) ? 'zu' : 'offen', mund: l > 0 && am !== 'stoff' ? 'auf' : am === 'stoff' && !(l > 0) ? 'zu' : 'traurig', braue: 1, arm: am === 'stoff' ? [[70, -210], [130, -220], [170, -290]] : am === 'draht' ? [[70, -210], [110, -290], [70, -350]] : undefined, arm2: am === 'stoff' ? [[-60, -210], [-90, -130], [60, -120]] : undefined })
    + (l > 0 ? blech(150 + 90 * weich(0, .8, l) - 60, 1760, t) + [0, 1, 2].map(i => { const v = (t * 1.6 + i / 3) % 1; return `<circle cx="180" cy="1560" r="${140 + 260 * v}" fill="none" stroke="#FFE27A" stroke-width="12" opacity="${.7 * (1 - v)}"/>`; }).join('') : '')
    + (ab(c, 'milch') > 0 ? ploppen(c.milch, 270, 560, kasten(110, 470, 320, 130, 40, '#fff') + text(270, 558, 'Milch', 76, '#3A6A9A', mitte)) : '') + (ab(c, 'nichts') > 0 ? ploppen(c.nichts, 800, 560, kasten(620, 470, 360, 130, 40, '#fff') + text(800, 558, 'nur weich', 66, '#B86A3A', mitte)) : '') };
};
SZENEN.labor = (t, c) => {
  kontur('#2A2A3E'); const g = weich(.4, 2, ab(c, 'los')), z = zimmer({ oben: '#C9D6E4', unten: '#E6E8E8', boden: '#8E96A8', by: 1480, l: [540, 560, 600], id: 'la' });
  return { defs: z.defs, bild: z.bild + kasten(60, 470, 280, 220, 8, '#fff') + strich('M90,520h200 M90,570h150 M90,620h180', '#B4BCCB', 10) + affe({ x: 830, y: 1620, s: 1.05, dir: -1, t, nick: 8, auge: 'offen', mund: 'traurig', braue: 1, f: '#7A5236', d: '#5A3A28', arm: [[70, -210], [160, -230], [240, -250]] })
    + person({ ...FORSCHER, x: 300 - 60 * g, y: 1640, s: .98, dir: 1, nick: 8, auge: blinzelt(t) ? 'zu' : 'offen', mund: 'ernst', armVorn: { p: [[-8, -350], [70, -260], [170, -280]], w: 72, extra: gruppe('translate(210,-640) scale(.62)', affe({ x: 0, y: 120, t, mund: 'auf', braue: 1, auge: 'offen', arm: [[70, -210], [160, -240], [250, -260]] })) } }) };
};
// Der Name: Kind wird gehalten
SZENEN.name = (t, c) => {
  kontur('#2A2036'); const n = ab(c, 'name'), h = ab(c, 'haelt') > 0;
  return { defs: verlauf('nm', [[0, '#4A3A6A'], [1, '#C97A6A']]) + schein('ng', '#FFD98A', .65), bild: `<rect width="1080" height="1920" fill="url(#nm)"/>${licht('ng', 560, 1250, 640)}<rect y="1660" width="1080" height="270" fill="#4A3450"/>` + stoff(760, 1690, 1.0, t) + affe({ x: 640, y: 1500, s: .8, t, nick: 12, auge: 'zu', arm: [[70, -210], [130, -220], [190, -290]], arm2: [[-60, -210], [-90, -130], [60, -120]] }) + (n > 0 ? ploppen(n, 540, 430, kasten(230, 340, 620, 180, 46, '#fff') + text(540, 464, 'Bindung', 112, '#C2322E', mitte)) : '') };
};
SZENEN.tisch = (t, c) => {
  kontur('#2A2036'); const z = zimmer({ oben: '#F0DDB8', unten: '#D9B48C', boden: '#8A5E42', by: 1500, l: [540, 560, 560], id: 'ti' });
  return { defs: z.defs, bild: z.bild + strich('M540,0V420', '#2A2036', 9) + pfad('M420,490 C430,400 650,400 660,490Z', '#D8604E') + person({ ...KIND, x: 230, y: 1640, s: .74, bein: SITZ, nick: 6, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: 'ernst', blick: 1, armVorn: HALTUNG.ruht }) + person({ ...VATER, x: 890, y: 1640, s: .95, dir: -1, bein: SITZ, nick: 22, auge: 'muede', mund: 'ernst', armVorn: { p: [[-8, -350], [70, -240], [170, -330]], w: 72, extra: gruppe('translate(210,-720) rotate(-12)', kasten(-16, -74, 36, 140, 10, '#1C2036') + kasten(-22, -60, 8, 110, 4, '#9AD0FF', 0)) } })
    + kasten(250, 1370, 560, 34, 10, '#B9805A') + kasten(520, 1400, 40, 290, 8, '#8A5A3E') + `<ellipse cx="420" cy="1360" rx="96" ry="20" fill="#F4F1EA" stroke="${K}" stroke-width="5"/>` + pfad('M340,1352 C350,1290 490,1290 500,1352Z', '#E8B45A') + kreis(390, 1322, 18, '#D8483E') + kreis(446, 1326, 20, '#7AA84A') };
};
SZENEN.zimmer = (t, c) => {
  kontur('#C9D2EC', 4); const z = zimmer({ oben: '#232A58', unten: '#5A5078', boden: '#35304E', by: 1490, l: [800, 560, 420], lf: '#A9B8F0', la: .45, id: 'zk' }), v = (t * .7) % 1;
  return { defs: z.defs, bild: z.bild + kasten(650, 410, 300, 340, 8, '#2E3E78') + kreis(850, 510, 40, '#F4F0D0', 0) + fensterkreuz(650, 410, 300, 340, 'none') + kasten(60, 1290, 700, 230, 24, '#6A5A8A') + kasten(40, 1130, 70, 400, 14, '#54467A') + person({ ...KIND, x: 380, y: 1650, s: .82, bein: SITZ, nick: 26, auge: 'zu', braue: 'sorge', mund: 'ernst', armVorn: HALTUNG.gesicht }) + `<path d="M500,${1090 + 200 * v} q-13,24 0,30 q13,-6 0,-30Z" fill="#9AD0FF" opacity="${1 - v}"/>` + kasten(800, 1230, 220, 280, 12, '#54467A') + [0, 1, 2].map(i => kasten(822 + i * 62, 1160, 50, 70, 6, ['#D8604E', '#4FA37A', '#E8B45A'][i])).join('') };
};
SZENEN.heute = (t, c) => {
  kontur('#2A2036'); const s = ab(c, 'sagt'), z = zimmer({ oben: '#8FB8C8', unten: '#E8DCC0', boden: '#A8906A', by: 1480, l: [700, 520, 560], id: 'he' });
  return { defs: z.defs, bild: z.bild + person({ ...FREUND, x: 820, y: 1630, s: .98, dir: -1, nick: 6, auge: blinzelt(t, 1) ? 'zu' : 'offen', braue: 'sorge', mund: 'ernst', armVorn: HALTUNG.haengt }) + person({ ...DU, x: 290, y: 1630, s: .95, nick: c.weg ? 16 : 0, auge: blinzelt(t) ? 'zu' : 'offen', mund: redet(t, s > 0 && s < 2) ? 'auf' : 'laecheln', armVorn: HALTUNG.brust }) + (s > 0 ? sprech(s, { x: 70, y: 400, w: 620, z: ['Mir hat doch', 'nichts gefehlt.'], tx: 320, gr: 64 }) : '') };
};
// Du am vollen Tisch; daneben der weiche Platz ist leer
SZENEN.schluss = (t, c) => {
  kontur('#2A2036'); const k = ab(c, 'nah');
  return { defs: verlauf('sl', [[0, '#3A3A68'], [1, '#D98A7A']]) + schein('sg', '#FFD98A', .6), bild: `<rect width="1080" height="1920" fill="url(#sl)"/>${licht('sg', 760, 1180, 520)}<rect y="1600" width="1080" height="330" fill="#3E3450"/>` + stoff(800, 1660, .95, t) + person({ ...DU, x: 290 + (k > 0 ? 50 * weich(0, 2.5, k) : 0), y: 1690, s: .92, nick: 12, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: 'ernst', armVorn: k > 0 ? HALTUNG.reicht : HALTUNG.haengt }) };
};
