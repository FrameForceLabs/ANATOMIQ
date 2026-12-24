// Folge 17 „Der zwölfte Zettel“. Ein Zettel in den Händen ist das Leitbild; am Ende ist es derselbe wie mit neun.
const ab = (c, k) => c[k] === undefined ? -1 : c[k], SZENEN = {};
const SIE = { haut: TON.hell, haar: 'lang', haarfarbe: '#8A3E28', top: '#2F8F8A', topD: '#1F6A66', kragen: '#F2E4C8', hose: '#4A3E5E', hoseD: '#362C48', schuh: '#2A2028' };
const KIND = { ...SIE, top: '#FFC94A', topD: '#D09A26', kragen: '#D09A26', hose: '#4F78B8', hoseD: '#385A90', schuh: '#C7503F', kopfgroesse: 1.18 };
const FREUND = { haut: TON.braun, haar: 'kurz', haarfarbe: '#241C20', top: '#D9774A', topD: '#AE5630', kragen: '#AE5630', hose: '#3A4668', hoseD: '#28324E', schuh: '#EFE6D8' };
const VATER = { haut: TON.hell, haar: 'kurz', haarfarbe: '#4A3028', top: '#5A6274', topD: '#424A5A', kragen: '#E9E4DA', hose: '#3A3440', hoseD: '#28242E', schuh: '#1E1A22' };
const S = '#171B33', ZF = ['#FFF3B8', '#FFD9C4', '#D3EFD0', '#CFE4FA', '#F1D8F2'];
const zet = (x, y, w, s, f = '#FFF3B8', in0 = '') => gruppe(`translate(${x},${y}) rotate(${w}) scale(${s})`, kasten(-90, -70, 180, 140, 6, f) + (in0 || strich('M-60,-30H60 M-60,0H44 M-60,30H20', '#6A6078', 7)));
const saal = zimmer.bind(null, { oben: '#F0DDB8', unten: '#E2C49A', boden: '#A9744A', by: 1420 });
const tafel = kasten(330, 400, 690, 380, 14, '#2F5A4A') + strich('M400,480 q40,-30 80,0 t80,0 t80,0 M400,560 q40,-30 80,0 t80,0', '#DCEBDD', 8);
const tisch = (x, y, w, f = '#B9824E', d = '#8A5A34') => kasten(x + 24, y + 30, 30, 1500 - y, 6, d) + kasten(x + w - 54, y + 30, 30, 1500 - y, 6, d) + kasten(x, y, w, 40, 10, f);
// Seminarraum: n Zettel auf dem Tisch, liest = hält einen, mit Stimmung
SZENEN.raum = (t, c) => {
  kontur(c.dunkel ? '#C9D2EC' : '#2A2036', c.dunkel ? 4 : undefined); const w = weich(0, .5, ab(c, 'weint'));
  const z = c.dunkel ? zimmer({ oben: '#2A2C4A', unten: '#45405E', boden: '#2E2A3E', by: 1420, l: [430, 800, 560], lf: '#FFE2A8', la: .45 }) : saal(tafel);
  const st = (c.stuehle ? [0, 1, 2].map(i => gruppe(`translate(${760 + i * 0},0)`, '')).join('') : '');
  return { defs: z.defs, bild: z.bild + st + person({ ...SIE, x: 330, y: 1560, s: .99, nick: c.liest ? 16 + 6 * w : 4, auge: blinzelt(t) ? 'zu' : w > .3 ? 'muede' : 'offen', braue: w > .1 ? 'sorge' : '', mund: w > .3 ? 'traurig' : c.froh ? 'laecheln' : 'ernst', traene: w > .5 ? .2 + (t * .5) % 1 : 0, armVorn: c.liest ? { p: [[-8, -350], [80, -240], [220, -330]], w: 72, extra: gruppe(`translate(250,-640) rotate(${6 + 2 * Math.sin(t * 2)})`, kasten(-80, -62, 170, 130, 6, c.dunkel ? '#FFF3B8' : c.farbe || '#FFF3B8') + strich('M-50,-24H50 M-50,8H34', '#6A6078', 7)) } : HALTUNG.haengt })
    + tisch(470, 1210, 560, c.dunkel ? '#5A4A5E' : undefined, c.dunkel ? '#3E3448' : undefined) + [...Array(c.n === undefined ? 11 : c.n)].map((_, i) => ploppen(c.fall === undefined ? 1 : c.fall - i * .09, 0, 0, '') + (c.fall !== undefined && c.fall < i * .09 ? '' : zet(560 + (i % 6) * 78, 1176 - Math.floor(i / 6) * 26 - 60 * Math.max(0, 1 - (c.fall === undefined ? 9 : (c.fall - i * .09) / .2)), zufall(i * 3) * 40 - 20, .62, ZF[i % 5]))).join('')
    + (c.klatsch ? [0, 1, 2, 3, 4].map(i => { const u = (t * .9 + i / 5) % 1; return `<g opacity="${1 - u}">${text(620 + i * 90, 1000 - 200 * u, '♥', 60, '#E8587A', mitte)}</g>`; }).join('') : '') };
};
// Ein Zettel groß in beiden Händen; zahl steht oben im Zähler
SZENEN.zettel = (t, c) => {
  kontur('#2A2036'); const f = c.farbe || '#FFF3B8', ein = weich(0, .28, ab(c, 'los') < 0 ? 9 : c.los), zit = c.zitter ? 3 * Math.sin(t * 31) : 0, L = (c.z || '').split('|'), kreuz = c.los === undefined;
  const lupe = ab(c, 'lupe'), lx = 380 + 330 * (.5 - .5 * Math.cos(Math.max(0, lupe) * 1.8)), rot = c.dunkel;
  return { defs: verlauf('zh', rot ? [[0, '#3A3658'], [1, '#1E1C34']] : [[0, '#F4E2C2'], [1, '#D9B98E']]) + schein('zl', '#FFF6D8', rot ? .35 : .9), bild: `<rect width="1080" height="1920" fill="url(#zh)"/>${licht('zl', 540, 700, 700)}`
    + gruppe(`translate(${zit},${-700 * (1 - ein)}) rotate(${-2 + 1.4 * Math.sin(t * 1.1)} 540 800)`, kasten(140, 440, 800, 700, 14, f) + strich('M200,560H880 M200,660H880 M200,760H880 M200,960H880 M200,1060H880', rot ? '#D9CDA0' : '#00000022', 4) + L.map((s, i) => text(540, (L.length > 1 ? 590 : 650) + i * 104, s, c.gr || 76, c.farbeText || '#3A3050', mitte)).join('') + (c.unter ? text(540, 1060, c.unter, 58, '#3A3050', mitte) : '')
      + [0, 1].map(i => pfad(i ? 'M1180,1500 C1080,1360 1000,1180 930,1090 C900,1050 840,1060 850,1110 C860,1170 900,1260 930,1500Z' : 'M-100,1500 C0,1360 80,1180 150,1090 C180,1050 240,1060 230,1110 C220,1170 180,1260 150,1500Z', SIE.haut.f)).join(''))
    + (lupe > 0 ? gruppe(`translate(${lx},700)`, strich('M95,95 L230,240', K, 50) + strich('M95,95 L230,240', '#8A5A34', 38) + kreis(0, 0, 130, '#CFE8F433') + `<circle r="130" fill="none" stroke="#4A4458" stroke-width="22"/>` + strich('M-70,-60 q30,-40 80,-40', '#fff', 10)) : '') };
};
// Mülleimer: elf fliegen hinein
SZENEN.muell = (t, c) => {
  kontur('#2A2036'); const u = ab(c, 'los'), z = zimmer({ oben: '#D9CDB8', unten: '#C0A98A', boden: '#8E6A4C', by: 1380, l: [540, 700, 620] });
  return { defs: z.defs, bild: z.bild + pfad('M330,1000 H750 L700,1560 H380Z', '#6A7486') + strich('M430,1060 L450,1500 M540,1060V1500 M650,1060 L630,1500', '#4E5768', 12) + [...Array(11)].map((_, i) => { const p = Math.max(0, Math.min(1, (u - i * .13) / .5)); if (p <= 0) return ''; const x = misch(1200, 420 + (i * 97) % 240, p), y = misch(500, 990 - (i > 6 ? 40 : 0), p) - 420 * 4 * p * (1 - p) * .6; return zet(x, y, 220 * (1 - p) + zufall(i) * 60 - 30, .8, ZF[i % 5]); }).join('') + pfad('M318,980 H762 V1040 H318Z', '#7E899C') };
};
// Tasche: der zwölfte wandert hinein
SZENEN.tasche = (t, c) => {
  kontur('#2A2036'); const p = weich(0, .9, ab(c, 'los')), z = zimmer({ oben: '#D9CDB8', unten: '#C0A98A', boden: '#8E6A4C', by: 1700, l: [540, 700, 620] });
  return { defs: z.defs, bild: z.bild + kasten(140, 420, 800, 1600, 120, SIE.top) + strich('M540,420V1920', SIE.topD, 10) + zet(540, misch(590, 1140, p), -5, 2.1, '#FFF3B8', text(0, -14, 'langweilig', 32, '#3A3050', mitte) + strich('M-60,24H50', '#6A6078', 6)) + glied([[1160, 1500], [misch(840, 780, p), misch(760, 1300, p)], [700, misch(620, 1160, p)]], 110, SIE.haut.f) + pfad('M290,1080 H790 V1480 C790,1560 720,1600 540,1600 C360,1600 290,1560 290,1480Z', '#3AA59F') + strich('M310,1130H770', '#1F6A66', 8, 'stroke-dasharray="26 18"') };
};
// Zu Hause: zwei am Küchentisch
SZENEN.zuhause = (t, c) => {
  kontur('#2A2036'); const s = ab(c, 'sagt'), f = ab(c, 'fragt'), z = zimmer({ oben: '#3E4A78', unten: '#7A6A86', boden: '#4A3E58', by: 1430, l: [560, 620, 560], lf: '#FFD98A', la: .8 });
  return { defs: z.defs, bild: z.bild + strich('M560,0V330', K, 8) + form('M430,430 C440,340 500,320 560,320 C620,320 680,340 690,430Z', '#E8A83E') + person({ ...FREUND, x: 840, y: 1560, s: 1.0, dir: -1, nick: 4, auge: blinzelt(t, 2) ? 'zu' : 'offen', braue: s > .3 ? 'sorge' : '', mund: redet(t, f > 0 && f < 1.9) ? 'auf' : s > 0 ? 'ernst' : 'laecheln', armVorn: HALTUNG.reicht })
    + person({ ...SIE, x: 250, y: 1560, s: .98, nick: s > 0 ? 18 : 10, auge: s > 0 ? 'muede' : blinzelt(t) ? 'zu' : 'offen', blick: -.5, braue: 'sorge', mund: redet(t, s > 0 && s < .7) ? 'auf' : 'ernst', armVorn: HALTUNG.brust }) + tisch(330, 1200, 420, '#C99A66') + kasten(500, 1130, 80, 72, 12, '#F4EEE0')
    + (f > 0 && s < 0 ? sprech(f, { x: 430, y: 385, w: 540, z: ['Und, wie war', 'dein Kurs?'], tx: 740 }) : '') + (s > 0 ? sprech(s, { x: 120, y: 430, w: 430, z: ['Langweilig.'], tx: 300, f: '#FFF3B8', gr: 62 }) : '') };
};
// Neun Jahre alt: die Zwei
SZENEN.damals = (t, c) => {
  kontur('#4A3020'); const s = ab(c, 'fragt'), z = zimmer({ oben: '#F6D9A4', unten: '#E2A96E', boden: '#A8683E', by: 1440, l: [300, 520, 620], lf: '#FFF3C8' });
  return { defs: z.defs, bild: z.bild + fensterkreuz(90, 400, 290, 330, '#CFE6F2') + person({ ...VATER, x: 800, y: 1580, s: 1.01, dir: -1, nick: s > 0 ? 14 : 8, auge: blinzelt(t, 1) ? 'zu' : 'offen', braue: s > 0 ? 'streng' : '', mund: redet(t, s > 0 && s < 1.6) ? 'auf' : 'ernst', armVorn: HALTUNG.brust })
    + person({ ...KIND, x: 330, y: 1580, s: .66, nick: s > .8 ? 18 : -14, auge: blinzelt(t) ? 'zu' : s > .8 ? 'muede' : 'offen', braue: s > .8 ? 'sorge' : '', mund: s > .8 ? 'traurig' : 'laecheln', traene: s > 1.6 ? .3 : 0, armVorn: { p: [[-8, -350], [90, -330], [230, s > .8 ? -330 : -480]], w: 72, extra: gruppe(`translate(250,${s > .8 ? -650 : -790}) rotate(6)`, kasten(-90, -110, 180, 220, 6, '#FFFBEC') + strich('M-60,-70H60 M-60,-40H40', '#8A8098', 8) + text(6, 70, '2', 110, '#D8483E', mitte)) } })
    + (s > 0 ? sprech(s, { x: 380, y: 330, w: 590, z: ['Und wer hatte', 'die Eins?'], tx: 690, f: '#FFF' }) : '') };
};
// Sie hält ein Lob gegen das Licht und sucht den Haken
SZENEN.haken = (t, c) => {
  const m = c.frage ? { mono: S, kragen: '' } : {}; kontur(c.frage ? S : '#2A2036'); const u = ab(c, 'los'), z = c.frage ? zimmer({ oben: '#4A3E78', unten: '#E89A7A', boden: S, by: 1500, l: [760, 700, 520], lf: '#FFD98A' }) : zimmer({ oben: '#8FB4C4', unten: '#D8D2BC', boden: '#8E7A68', by: 1500, l: [760, 520, 460] });
  return { defs: z.defs, bild: z.bild + (c.frage ? '' : kreis(790, 470, 90, '#FFF6D8', 0)) + person({ ...SIE, ...m, x: 330, y: 1580, s: 1.01, nick: c.frage ? 14 : -8, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: 'ernst', armVorn: c.frage ? { p: [[-8, -350], [70, -230], [150, -300]], w: 72, extra: gruppe('translate(190,-590) rotate(8)', kasten(-74, -58, 148, 116, 6, '#FFE27A', 0)) } : { p: [[-8, -350], [110, -400], [270, -600]], w: 72, extra: gruppe(`translate(330,-960) rotate(${4 * Math.sin(t * 1.6)})`, kasten(-120, -90, 240, 180, 8, '#D3EFD0') + text(0, 4, 'Danke!', 60, '#2F5A4A', mitte) + (u > .6 ? `<path d="M50,30 v34 a24,24 0 0 1 -48,0" fill="none" stroke="#D8483E" stroke-width="14" stroke-linecap="round" stroke-dasharray="120" stroke-dashoffset="${120 * (1 - Math.min(1, (u - .6) / .4))}"/>` : '')) } }) };
};
// Auflösung: beide Zettel nebeneinander, gleicher Satz, andere Schrift
SZENEN.gleich = (t, c) => {
  kontur('#2A2036'); const u = ab(c, 'los'), v = ab(c, 'neu'), p = weich(0, .7, v);
  return { defs: verlauf('gl', [[0, '#2A2450'], [1, '#6A4A70']]) + schein('gg', '#FFD98A', .55), bild: `<rect width="1080" height="1920" fill="url(#gl)"/>${licht('gg', 540, 900, 760)}`
    + gruppe('translate(540,560) rotate(-3)', kasten(-380, -190, 760, 400, 12, '#EAD3A0') + text(0, -90, 'Klasse 4b', 50, '#8A6A48', mitte) + text(0, 30, 'Nicht gut genug.', 84, '#7A3A28', `${mitte} font-style="italic"`) + strich('M-300,110H300', '#C9A870', 6))
    + (v > 0 ? gruppe(`translate(${540 + 900 * (1 - p)},1230) rotate(3)`, kasten(-380, -200, 760, 400, 12, '#FFF3B8') + text(0, -96, 'Zettel 12', 50, '#8A8098', mitte) + text(0, 30, 'Nicht gut genug.', 84, '#3A3050', mitte) + strich('M-300,110H300', '#D9CDA0', 6)) : '') };
};
