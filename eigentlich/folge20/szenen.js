// Folge 20 „Entschuldigung“. Dieselbe Sprechblase begleitet sie durch den Tag; am Ende ist sie ein Schild.
const ab = (c, k) => c[k] === undefined ? -1 : c[k], SZENEN = {};
const SIE = { haut: TON.hell, haar: 'lang', haarfarbe: '#3E2A30', top: '#F2B23E', topD: '#C98A20', kragen: '#FFF3DC', hose: '#4F6AA8', hoseD: '#385088', schuh: '#F0E8DA' };
const KLEIN = { ...SIE, top: '#F2B23E', hose: '#C7604E', hoseD: '#9E4638', schuh: '#5A4A42', kopfgroesse: 1.2 };
const MANN = { haut: TON.hell, haar: 'kurz', haarfarbe: '#5A4030', top: '#5A6274', topD: '#424A5A', kragen: '#424A5A', hose: '#3A3440', hoseD: '#28242E', schuh: '#1E1A22' };
const CHEFIN = { haut: TON.braun, haar: 'lang', haarfarbe: '#241C20', top: '#7A5AA0', topD: '#5C4080', kragen: '#EFE6F4', hose: '#33333F', hoseD: '#26262F', schuh: '#1E1C24' };
const KELLNER = { haut: TON.blass, haar: 'kurz', haarfarbe: '#C0713A', top: '#F4F1EA', topD: '#CFCAC0', kragen: '#1E1C24', hose: '#26262F', hoseD: '#1A1A22', schuh: '#1E1C24' };
const FREUND = { haut: TON.braun, haar: 'kurz', haarfarbe: '#241C20', top: '#9CC4E8', topD: '#7AA2C6', kragen: '#7AA2C6', hose: '#9CC4E8', hoseD: '#7AA2C6', schuh: '#9CC4E8' };
const S = '#171B33';
const wort = (u, x, y, w = 560, tx, gr = 60, f = '#FFF3B8') => u > 0 ? sprech(u, { x, y, w, z: ['Entschuldigung.'], tx, gr, f }) : '';
const stuhl = (x, y, s = 1, w = 0, f = '#C7604E', d = '#9E4638') => gruppe(`translate(${x},${y}) rotate(${w}) scale(${s})`, kasten(-20, -560, 40, 560, 10, d) + kasten(170, -240, 34, 240, 8, d) + kasten(-30, -270, 240, 44, 14, f) + kasten(-34, -580, 60, 250, 20, f));
// Der Stuhl. stoss = Moment des Anstoßens, sagt = Blase
SZENEN.stuhl = (t, c) => {
  const m = c.frage ? { mono: S, kragen: '' } : {}; kontur(c.frage ? S : '#2A2036'); const u = ab(c, 'stoss'), w = u < 0 ? 0 : 9 * Math.exp(-u * 2.2) * Math.cos(u * 9), geht = u < 0 && c.stoss !== undefined, x = geht ? 300 + 260 * Math.max(-1.2, u) : 300;
  const z = c.frage ? zimmer({ oben: '#4A3E78', unten: '#E89A7A', boden: S, by: 1430, l: [700, 760, 520], lf: '#FFD98A' }) : zimmer({ oben: '#CFE6E2', unten: '#EADFC2', boden: '#B98A5E', by: 1430, l: [600, 480, 600] }, fensterkreuz(760, 420, 250, 300, '#BFE3F0'));
  return { defs: z.defs, bild: z.bild + stuhl(590, 1580, 1.08, w, c.frage ? S : undefined, c.frage ? S : undefined) + person({ ...SIE, ...m, x, y: 1580, s: 1.01, nick: ab(c, 'sagt') > 0 || c.frage ? 14 : 2, bein: geht ? gehend(t, 7) : undefined, auge: blinzelt(t) ? 'zu' : 'offen', braue: u > 0 ? 'sorge' : '', mund: redet(t, ab(c, 'sagt') > 0 && c.sagt < 1) ? 'auf' : 'ernst', armVorn: u > 0 || c.frage ? { p: [[-8, -350], [90, -270], [240, -330]], w: 72 } : HALTUNG.haengt })
    + (c.frage ? sprech(1, { x: 340, y: 400, w: 330, z: ['…'], tx: 450, f: '#FFE27A', gr: 80 }) : wort(ab(c, 'sagt'), 350, 390, 560, 470)) };
};
// Bus: er tritt, sie entschuldigt sich
SZENEN.bus = (t, c) => {
  kontur('#2A2036'); const r = 4 * Math.sin(t * 9), tr = weich(0, .18, ab(c, 'tritt')), s = ab(c, 'sagt');
  return { defs: verlauf('bh', [[0, '#E9E4DA'], [1, '#CFC8BC']]), bild: `<rect width="1080" height="1920" fill="url(#bh)"/>${gruppe(`translate(0,${r})`, [0, 1].map(i => kasten(50 + i * 510, 420, 470, 400, 30, '#A9D3E4') + `<g clip-path="none">${form(`M${60 + i * 510},810 V690 l60,-50 l80,40 l70,-70 l90,60 l80,-40 l70,50 V810Z`, '#7FA8B8')}</g>`).join('') + kasten(-10, 390, 1100, 26, 0, '#F2A33E') + kasten(530, 416, 26, 1090, 6, '#F2C23E'))}<rect y="1500" width="1080" height="420" fill="#6A6470"/><path d="M0,1500H1080" stroke="${K}" stroke-width="5"/>`
    + person({ ...MANN, x: 800, y: 1590 + r, s: 1.01, dir: -1, nick: 12, auge: 'muede', mund: 'ernst', bein: [[[24, -356], [40 + 60 * tr, -200], [50 + 170 * tr, -70 - 40 * Math.sin(tr * 3)]], [[-26, -356], [-16, -190], [-26, -44]]], armVorn: { p: [[-8, -350], [90, -260], [160, -330]], w: 72, extra: gruppe('translate(180,-600) rotate(16)', kasten(-36, -60, 72, 130, 12, '#14182C')) } })
    + person({ ...SIE, x: 270, y: 1590 + r + 4 * tr, s: .97, nick: s > 0 ? 16 : tr ? -8 : 2, auge: tr && s < 0 ? 'zu' : blinzelt(t) ? 'zu' : 'offen', braue: tr ? 'sorge' : '', mund: tr && s < 0 ? 'auf' : redet(t, s > 0 && s < .9) ? 'auf' : 'ernst', armVorn: HALTUNG.brust }) + (tr && s < 0 ? gruppe('translate(500,1540)', [-60, -30, 0, 30, 60].map(w => strich('M0,-60V-110', '#FF5A4A', 14, `transform="rotate(${w})"`)).join('')) : '') + wort(s, 120, 420, 560, 330) };
};
SZENEN.buero = (t, c) => {
  kontur('#2A2036'); const s = ab(c, 'sagt'), z = zimmer({ oben: '#DCE8EC', unten: '#B4C8D0', boden: '#7E8A98', by: 1430, l: [540, 480, 620], lf: '#fff' }, kasten(420, 430, 250, 180, 8, '#fff') + strich('M450,570 l50,-50 l50,30 l80,-80', '#4FA37A', 12));
  return { defs: z.defs, bild: z.bild + person({ ...CHEFIN, x: 840, y: 1560, s: 1.0, dir: -1, nick: 14, auge: blinzelt(t, 1) ? 'zu' : 'offen', blick: s > .8 ? -.4 : 1, mund: 'ernst', armVorn: { p: [[-8, -350], [70, -250], [170, -250 - 10 * Math.sin(t * 12)]], w: 72 } }) + kasten(520, 1200, 480, 40, 8, '#8A94A4') + kasten(560, 1236, 30, 300, 6, '#6A7484') + kasten(940, 1236, 30, 300, 6, '#6A7484') + pfad('M560,1200 L520,1040 H700 L730,1200Z', '#3A4252')
    + person({ ...SIE, x: 230, y: 1560, s: .94, lehne: 5, nick: 12, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: redet(t, s > 0 && s < 2.2) ? 'auf' : 'ernst', armVorn: HALTUNG.brust }) + (s > 0 ? sprech(s, { x: 90, y: 400, w: 640, z: ['Entschuldigung,', 'darf ich kurz …?'], tx: 300, f: '#FFF3B8' }) : '') };
};
// Restaurant: Fisch statt Nudeln; isst / sagt
SZENEN.essen = (t, c) => {
  kontur('#2A2036'); const s = ab(c, 'sagt'), z = zimmer({ oben: '#5A3448', unten: '#A8604E', boden: '#4A2E38', by: 1430, l: [420, 640, 560], lf: '#FFD98A', la: .8 }), i = .5 + .5 * Math.sin(t * 4);
  return { defs: z.defs, bild: z.bild + person({ ...KELLNER, x: 860, y: 1560, s: 1.02, dir: -1, nick: 8, auge: blinzelt(t, 1) ? 'zu' : 'offen', braue: s > .5 ? 'sorge' : '', mund: 'ernst', armVorn: { p: [[-8, -350], [90, -300], [150, -380]], w: 72, extra: strich('M110,-640h120', '#C9D2DE', 16) } })
    + kasten(90, 1240, 60, 300, 10, '#6A3E30') + person({ ...SIE, x: 240, y: 1600, s: .97, bein: SITZ, nick: s > 0 ? 6 : 14 + 6 * i, auge: s > 0 ? 'offen' : blinzelt(t) ? 'zu' : 'muede', braue: 'sorge', mund: s > 0 ? (redet(t, s < 1) ? 'auf' : 'laecheln') : i > .7 ? 'auf' : 'traurig', armVorn: s > 0 ? HALTUNG.brust : { p: [[-8, -350], [110, -260], [120 + 90 * (1 - i), -330 - 90 * i]], w: 72 } }) + kasten(360, 1200, 330, 40, 12, '#F4EEE0') + kasten(505, 1238, 40, 330, 8, '#C9BCA8') + oval(520, 1192, 120, 24, '#fff') + fisch(520, 1168, 0, .62)
    + wort(s, 130, 385, 560, 320) + (c.karte ? ploppen(c.karte, 520, 560, kasten(430, 430, 280, 210, 10, '#FFF6E0') + text(570, 500, 'bestellt:', 38, '#8A6A48', mitte) + text(570, 580, 'Nudeln', 62, '#3A3050', mitte)) : '') };
};
SZENEN.bett = (t, c) => {
  kontur('#C9D2EC', 4); const s = ab(c, 'sagt'), w = ab(c, 'wach'), a = 6 * Math.sin(t * 5), z = zimmer({ oben: '#1E2348', unten: '#3E3A62', boden: '#26233E', by: 1500, l: [760, 560, 460], lf: '#A9B8F0', la: .4 }, fensterkreuz(420, 420, 240, 250, '#33406B') + kreis(590, 500, 36, '#F4EFC8', 0));
  return { defs: z.defs, bild: z.bild + kasten(120, 1090, 60, 480, 14, '#6A4A3A') + kasten(900, 1090, 60, 480, 14, '#6A4A3A') + person({ ...FREUND, x: 790, y: 1770, s: .98, dir: -1, nick: w > .4 ? 6 : 24, auge: w > .4 ? 'offen' : 'zu', braue: w > .4 ? 'sorge' : '', mund: 'ernst', armVorn: w > .8 ? HALTUNG.reicht : HALTUNG.haengt }) + person({ ...SIE, top: '#C8B8E0', topD: '#A494C0', kragen: '#A494C0', x: 300, y: 1770 + a * .4, s: .96, nick: 22, auge: s > 0 ? 'muede' : 'zu', braue: 'sorge', mund: redet(t, s > 0 && s < .9) ? 'auf' : 'traurig', traene: .2 + (t * .6) % 1, armVorn: s > 0 ? HALTUNG.brust : HALTUNG.gesicht }) + pfad('M90,1420 C300,1360 760,1360 990,1420 V1720 C760,1760 300,1760 90,1720Z', '#4F6AA8') + kasten(70, 1700, 940, 240, 20, '#6A4A3A') + wort(s, 130, 660, 560, 330) };
};
// Küche von früher: fuenf Jahre, Milch
const alteKueche = { oben: '#F0D9A0', unten: '#DDAA70', boden: '#9A6A44', by: 1450, l: [330, 560, 560], lf: '#FFF3C8' };
const milchtisch = (u, x = 540) => { const f = Math.min(1, Math.max(0, u) / .35), l = weich(.3, 1.4, u); return (l > 0 ? pfad(`M${x + 40},1196 q${70 + 90 * l},-14 ${100 + 160 * l},0 q-20,${30 * l} -60,${20 * l} l-10,${190 * l} q-16,20 -26,0 l-8,${-150 * l} q-60,10 -110,${-30 * l}Z`, '#fff') : '') + gruppe(`translate(${x},1194) rotate(${92 * f * f})`, pfad('M-44,-140 H44 L34,0 H-34Z', '#D8ECF4') + (f < .6 ? form('M-39,-90 H39 L33,-4 H-33Z', '#fff') : '')); };
SZENEN.milch = (t, c) => {
  kontur('#4A3020'); const u = ab(c, 'los'), z = zimmer(alteKueche, kasten(620, 420, 340, 330, 10, '#C98A5A') + strich('M790,420V750', K, 6) + kreis(760, 590, 11, '#F2D27A') + kreis(820, 590, 11, '#F2D27A'));
  return { defs: z.defs, bild: z.bild + kasten(440, 1196, 560, 44, 10, '#B9824E') + kasten(480, 1236, 32, 320, 6, '#8A5A34') + kasten(930, 1236, 32, 320, 6, '#8A5A34') + milchtisch(u) + person({ ...KLEIN, x: 270, y: 1590, s: .7, nick: u > 0 ? 6 : -4, auge: u > 0 ? 'offen' : blinzelt(t) ? 'zu' : 'offen', braue: u > .2 ? 'sorge' : '', mund: u > .2 ? 'auf' : 'laecheln', armVorn: { p: [[-8, -350], [110, -330], [u > 0 ? 230 : 290, u > 0 ? -430 : -400]], w: 72 } }) };
};
// Tür: Schatten, geht auf. rein = er steht da, ruft = sie sagt es, atmet, geht
SZENEN.tuer = (t, c) => {
  kontur('#4A3020'); const o = weich(0, .5, ab(c, 'auf')), r = ab(c, 'ruft'), g = ab(c, 'geht'), at = ab(c, 'atmet'), z = zimmer({ ...alteKueche, oben: '#D9B878', unten: '#B9805A' });
  const w = g > 0 ? Math.min(1, g / 1.1) : 0, stufe = c.auf !== undefined && o <= 0;
  return { defs: z.defs + verlauf('fl', [[0, '#3A2A2A'], [1, '#6A4636']]) + schein('tl', '#FFD98A', .5), bild: z.bild + kasten(620, 480, 380, 970, 6, 'url(#fl)') + (stufe ? `<rect x="626" y="1420" width="368" height="26" fill="#FFD98A"/><rect x="${690 + 60 * Math.sin(t * 5)}" y="1420" width="120" height="26" fill="#2A1C1C"/>` : '')
    + (o > 0 || c.rein ? `<g opacity="${c.rein ? 1 - w : o}">${person({ ...MANN, x: 810 + 60 * w, y: 1570 - 20 * w, s: 1.0 - .08 * w, dir: g > 0 ? 1 : -1, nick: at > 0 || g > 0 ? 6 : 14, auge: at > 0 ? (at < .8 ? 'zu' : 'offen') : 'offen', braue: at > .2 || g > 0 ? '' : 'streng', mund: r > 0 || at > 0 || g > 0 ? 'ernst' : 'auf', bein: g > 0 ? gehend(t, 7) : undefined, armVorn: HALTUNG.haengt })}</g>` : '')
    + (o < 1 && !c.rein ? pfad(`M620,480 L${misch(1000, 700, o)},${misch(480, 440, o)} V${misch(1450, 1500, o)} L620,1450Z`, '#A8683E') + kreis(misch(950, 684, o), 990, 15, '#F2D27A') : pfad('M620,480 L560,440 V1500 L620,1450Z', '#A8683E'))
    + person({ ...KLEIN, x: 260, y: 1610, s: .7, nick: -14, lehne: g > 0 ? 0 : -4, auge: blinzelt(t) && g > 0 ? 'zu' : 'offen', braue: 'sorge', mund: redet(t, r > 0 && r < .9) ? 'auf' : g > .4 ? 'ernst' : 'traurig', armVorn: HALTUNG.brust }) + wort(r, 60, 640, 470, 270, 50) };
};
// Das Wort als Schild: klein (c.kind) und groß
SZENEN.schild = (t, c) => {
  kontur('#2A2036'); const u = ab(c, 'los'), k = c.kind, z = zimmer(k ? { ...alteKueche, oben: '#7A5A60', unten: '#C98A62', l: [420, 1180, 520] } : { oben: '#5A5A8A', unten: '#C99A8A', boden: '#6A5468', by: 1480, l: [360, 760, 560], lf: '#FFE9B8' });
  const p = k ? KLEIN : SIE, s = k ? .72 : 1, px = k ? 330 : 300, by = 1600, sy = k ? 1190 : 1010, prall = [...Array(7)].map((_, i) => { const v = (t * .8 + i / 7) % 1, y = sy - 330 + zufall(i) * 620, x = misch(1160, k ? 640 : 720, Math.min(1, v * 1.3)), h = v > .77 ? (v - .77) * 4 : 0; return strich(`M${x + h * 160},${y - h * 60} l90,${h ? -30 : 0}`, '#2A2036', 16, `opacity="${1 - h}"`); }).join('');
  return { defs: z.defs, bild: z.bild + prall + person({ ...p, x: px, y: by, s, nick: 8, lehne: -3, auge: blinzelt(t) ? 'zu' : 'offen', braue: 'sorge', mund: k ? 'laecheln' : 'ernst', armVorn: { p: [[-8, -350], [110, -330], [250, -380]], w: 72 } })
    + ploppen(u < 0 ? 1 : u, k ? 600 : 650, sy, gruppe(`translate(${k ? 590 : 660},${sy}) rotate(${2 * Math.sin(t * 2)})`, pfad(k ? 'M-70,-260 H70 Q100,-260 100,-220 V210 Q100,250 70,250 H-70 L-150,330 L-110,240 V-220 Q-110,-260 -70,-260Z' : 'M-80,-340 H80 Q120,-340 120,-300 V290 Q120,330 80,330 H-80 L-180,420 L-120,310 V-300 Q-120,-340 -80,-340Z', '#FFF3B8') + `<text transform="rotate(90)" x="0" y="20" ${mitte} font-size="${k ? 56 : 72}" font-weight="800" fill="#3A3050">Entschuldigung</text>`)) };
};
