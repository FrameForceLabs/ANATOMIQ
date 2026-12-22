// Folge 1 „Der gebrochene Arm“: Szenen als Funktionen der Zeit t (Sekunden in der Szene).
const HELL = { f: '#E3A67E', d: '#C98863' }, BLASS = { f: '#F0BC98', d: '#D69A78' }, BRAUN = { f: '#A86F4C', d: '#8A5638' };
const MANN = { haut: HELL, haar: 'kurz', haarfarbe: '#3A221B', top: '#2F6DB5', topD: '#234F86', hose: '#26304E', hoseD: '#1B2340', schuh: '#E9E2D6' };
const sterne = (n, h, s = 1) => [...Array(n)].map((_, i) => `<circle cx="${zufall(i + s) * 1080}" cy="${zufall(i * 3 + s) * h}" r="${1.5 + zufall(i * 7) * 2.6}" fill="#fff" opacity="${.25 + zufall(i * 5) * .5}"/>`).join('');
const SZENEN = {};

// 1 · Hook: Straße bei Nacht, Rettungswagen, der Verletzte entschuldigt sich
SZENEN.sanitaeter = { wort: 'entschuldigt', zeichne(t) {
  kontur('#F2E3D0'); const an = .72 + .28 * Math.sin(t * 7), puls = 1 + .08 * Math.sin(t * 5);
  const defs = verlauf('h1', [[0, '#0B1030'], [.45, '#2A2358'], [.8, '#6A3B63'], [1, '#8E4B5C']]) + verlauf('b1', [[0, '#2B2A44'], [1, '#13131F']]) + schein('blau', '#4FA8FF', .95) + schein('rot', '#FF3B2E', .95) + schein('warm', '#FFC979', .8) + verlauf('wagen', [[0, '#F4EFE6'], [1, '#C9C3D0']]);
  const haus = (x, y, w, f, n) => `<rect x="${x}" y="${y}" width="${w}" height="${1400 - y}" fill="${f}"/>` + [...Array(n)].map((_, i) => zufall(i + x) > .5 ? `<rect x="${x + 24 + (i % 3) * (w - 40) / 3}" y="${y + 40 + Math.floor(i / 3) * 86}" width="34" height="46" rx="3" fill="${zufall(i * 3 + x) > .4 ? '#F2B45E' : '#6E7BC4'}" opacity=".62"/>` : '').join('');
  const wagen = pfad('M150,1470 L150,760 Q150,700 210,700 L800,700 Q838,700 860,740 L980,960 L1130,1010 L1130,1470Z', 'url(#wagen)') + kasten(150, 1130, 980, 92, 0, '#E8502F', 0) + strich('M150,1130 H1130 M150,1222 H1130', K, 4)
    + pfad('M790,770 L846,770 L940,962 L790,962Z', '#33456F') + kasten(238, 800, 240, 220, 22, '#33456F') + form('M250,1008 L380,812 L430,812 L300,1008Z', '#fff', 'opacity=".13"')
    + `<g transform="translate(640,900)">${[0, 60, 120].map(a => `<rect x="-17" y="-66" width="34" height="132" rx="6" fill="#2C66B8" transform="rotate(${a})"/>`).join('')}</g>`
    + kasten(420, 652, 190, 50, 18, '#5DB4FF') + kreis(330, 1470, 96, '#1A1A26') + kreis(330, 1470, 44, '#8B8A99');
  const bruch = [[-8, -352], [-26, -190], [78, -156], [134, -208], [206, -190]];
  const mann = person({ ...MANN, x: 292, y: 1600, s: 1.08, nick: 9 + Math.sin(t * 2), lehne: 2, auge: 'offen', blick: 2, braue: 'sorge', mund: 'auf', kragen: '#234F86',
    armHinten: { p: [[20, -350], [66, -210], [150, -118]], w: 70 }, armVorn: { p: bruch, w: 70, extra: `<g transform="translate(108,-534)">${licht('rot', 0, 0, 118 * puls)}${strich('M-34,-52 l-14,-30 M2,-60 l0,-36 M38,-50 l18,-30', '#FF6A4D', 9)}</g>` } });
  const sani = person({ x: 838, y: 1600, s: 1.12, dir: -1, haut: BRAUN, haar: 'kappe', haarfarbe: '#C8371F', top: '#F0662E', topD: '#C24A1D', hose: '#1F3357', hoseD: '#172747', schuh: '#1C1B26', nick: 5, braue: 'sorge', mund: 'ernst', blick: 1, kragen: '#C24A1D',
    muster: kasten(-122, -540, 232, 34, 0, '#FFE9A8', 0) + kasten(-120, -452, 230, 34, 0, '#FFE9A8', 0),
    armHinten: { p: [[20, -340], [80, -220], [196, -238]], w: 70 }, armVorn: { p: [[-10, -346], [-10, -190], [142, -150]], w: 72, extra: gruppe('translate(190,-512) rotate(-8)', kasten(-34, -28, 68, 56, 12, '#FFF6E6') + strich('M-34,-6 H34 M-34,12 H34', '#D9C9B5', 4)) } });
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#h1)"/>${sterne(46, 620)}${haus(-20, 560, 210, '#1D1B40', 24)}${haus(170, 430, 230, '#25204A', 30)}${haus(690, 500, 200, '#1F1C44', 27)}${haus(870, 360, 240, '#2A2350', 33)}
    ${licht('blau', 515, 660, 620 * an, 460 * an)}${wagen}${licht('blau', 515, 676, 250 * an, 170 * an)}<rect y="1480" width="1080" height="440" fill="url(#b1)"/><path d="M0,1480H1080" stroke="#6B5A78" stroke-width="5"/>${[60, 420, 780].map(x => `<rect x="${x}" y="1770" width="220" height="16" rx="8" fill="#fff" opacity=".13"/>`).join('')}
    ${licht('blau', 540, 1560, 640, 90)}${oval(310, 1604, 200, 24, '#05060C', 'opacity=".5"')}${oval(820, 1604, 200, 24, '#05060C', 'opacity=".5"')}${sani}${mann}${blase(150, 268, 440, 118, 'Tut mir leid …', [190, 26, 62, 34])}` };
} };

// 2 · Röntgenbild: der Knochen ist zweimal durch
SZENEN.roentgen = { wort: 'zweimal', zeichne(t) {
  kontur('#CFE6F5'); const p = .75 + .25 * Math.sin(t * 5);
  const defs = verlauf('w2', [[0, '#0A1626'], [1, '#07101C']]) + verlauf('tafel', [[0, '#12385A'], [1, '#0A2440']]) + schein('eis', '#6FC6FF', .55) + schein('rot2', '#FF3B2E', 1) + verlauf('kn', [[0, '#F3FBFF'], [1, '#A9D2EA']], 0, 0, 1, 0) + verlauf('rueck', [[0, '#274E7F'], [1, '#0E1B31']]);
  const kn = (x1, y1, x2, y2, w, e = 1) => strich(`M${x1},${y1}L${x2},${y2}`, 'url(#kn)', w) + (e ? kreis(x1, y1, w * .68, '#E4F4FD', 0) + kreis(x2, y2, w * .68, '#E4F4FD', 0) : '');
  const finger = (x, y, w, l) => { let o = '', a = [x, y]; for (const [i, k] of [1, .62, .44, .32].entries()) { const L = l * k, b = [a[0] + Math.sin(w) * L, a[1] - Math.cos(w) * L]; o += `<g opacity="${.95 - i * .05}">` + kn(a[0], a[1], b[0], b[1], 25 - i * 3) + '</g>'; a = [b[0] + Math.sin(w) * 30, b[1] - Math.cos(w) * 30]; } return o; };
  const hand = finger(440, 610, -.36, 86) + finger(492, 582, -.13, 98) + finger(548, 578, .03, 102) + finger(602, 594, .19, 92) + finger(660, 672, .72, 72);
  const wurzel = [[462, 664, 26], [512, 646, 28], [564, 646, 29], [610, 674, 27], [486, 708, 26], [540, 702, 30], [592, 722, 25]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="#D5ECF9" stroke="#7FB4D3" stroke-width="4"/>`).join('');
  // Speiche: drei gegeneinander verschobene Stücke, Elle: ganz
  const arm = kn(484, 778, 474, 1480, 40) + `<g>${kn(594, 780, 590, 1000, 48, 0)}${kreis(592, 780, 34, '#E4F4FD', 0)}${kn(628, 1044, 566, 1190, 48, 0)}${kn(602, 1238, 588, 1480, 48, 0)}</g>`;
  const ring = (x, y) => licht('rot2', x, y, 170 * p, 130 * p) + `<ellipse cx="${x}" cy="${y}" rx="96" ry="58" fill="none" stroke="#FF5A45" stroke-width="9"/>`;
  const fleisch = form('M392,1490 C404,1120 396,900 414,760 C372,650 356,480 380,360 C420,310 640,300 676,380 C700,470 770,520 770,590 C740,690 680,720 668,790 C690,960 690,1150 680,1490Z', '#5FB0DD', 'opacity=".17"');
  const ruecken = gruppe('translate(540,1960)', pfad('M-420,0 C-420,-190 -330,-268 -170,-300 L170,-300 C330,-268 420,-190 420,0Z', 'url(#rueck)') + pfad('M-74,-290 L-74,-390 L74,-390 L74,-290 C40,-262 -40,-262 -74,-290Z', HELL.d) + pfad('M-130,-500 C-134,-640 -60,-676 0,-676 C60,-676 134,-640 130,-500 C128,-410 70,-352 0,-352 C-70,-352 -128,-410 -130,-500Z', '#3A221B') + pfad('M-128,-520 C-166,-534 -170,-450 -126,-446Z', HELL.f) + pfad('M128,-520 C166,-534 170,-450 126,-446Z', HELL.f)
    + strich('M-150,-296 C-60,-190 120,-120 260,-20', K, 56) + strich('M-150,-296 C-60,-190 120,-120 260,-20', '#E9EDF2', 46));
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#w2)"/>${licht('eis', 540, 860, 860, 1000)}${kasten(196, 232, 688, 1190, 34, '#DCEBF5')}${kasten(222, 258, 636, 1138, 20, 'url(#tafel)', 0)}<g opacity=".5">${[0, 1, 2, 3].map(i => `<path d="M${250 + i * 26},1360v-${i % 2 ? 18 : 30}" stroke="#9FD0EC" stroke-width="4"/>`).join('')}</g>
    <text x="256" y="312" font-size="34" font-weight="600" fill="#9FD0EC" opacity=".8">L</text>${gruppe('translate(75,96) scale(.86)', fleisch + hand + wurzel + arm + ring(608, 1022) + ring(586, 1214))}${ruecken}` };
} };

// 3 · Erinnerung: Kinderhöhe. Der Erwachsene ist so groß, dass sein Gesicht nicht ins Bild passt
SZENEN.kueche = { wort: 'seufzte', zeichne(t) {
  kontur('#5A2A20'); const s = (t * .35) % 1;
  const defs = verlauf('w3', [[0, '#F6B562'], [.6, '#F3CB8B'], [1, '#EBB67A']]) + verlauf('b3', [[0, '#B8683C'], [1, '#7A3C26']]) + schein('sonne', '#FFF1C4', 1) + verlauf('kleid', [[0, '#8E4A5E'], [1, '#6E3350']], 0, 0, 1, 0) + verlauf('strahl', [[0, '#FFF4CF', .62], [1, '#FFF4CF', 0]]) + verlauf('hk', [[0, '#FF9C4A'], [1, '#FFE3A1']]);
  const fliesen = [...Array(6)].map((_, i) => `<path d="M0,${1000 + i * 78}H1080" stroke="#D89A5C" stroke-width="3" opacity=".55"/>`).join('') + [...Array(14)].map((_, i) => `<path d="M${i * 84},1000V1410" stroke="#D89A5C" stroke-width="3" opacity=".55"/>`).join('');
  const fenster = kasten(92, 330, 400, 470, 16, 'url(#hk)') + kreis(320, 610, 84, '#FFF6D8', 0) + form('M95,740 C200,670 330,720 490,680 L490,797 L95,797Z', '#C9713E') + strich('M292,330V800 M92,560H492', K, 14) + strich('M292,330V800 M92,560H492', '#FBEBD0', 7) + kasten(66, 796, 452, 34, 10, '#FBEBD0');
  const theke = kasten(560, 1010, 640, 60, 10, '#FBEBD0') + kasten(586, 1070, 620, 430, 0, '#4F8C86') + kasten(620, 1108, 200, 356, 12, '#5E9F98') + kreis(796, 1290, 12, '#FBEBD0') + strich('M930,1010 V900 Q930,850 980,850 H1010 V884', K, 34) + strich('M930,1010 V900 Q930,850 980,850 H1010 V884', '#D7DDE0', 24)
    + pfad('M610,1010 L598,900 H706 L694,1010Z', '#E8705A') + strich('M598,930 C566,930 566,980 604,982', K, 12);
  // Rückenansicht des Erwachsenen, oben angeschnitten
  const gross = glied([[600, 40], [520, 380], [690, 560]], 108, '#7E3F58') + glied([[960, 40], [1050, 380], [880, 560]], 108, '#5C2A44') + pfad('M640,1640 L640,1500 L742,1500 L742,1640Z M810,1640 L810,1500 L912,1500 L912,1640Z', '#D99873') + pfad('M604,1668 C600,1620 640,1612 760,1622 L760,1668Z M792,1668 C792,1620 850,1612 950,1622 L950,1668Z', '#7A3C26')
    + pfad('M610,-20 C560,220 560,420 596,640 C560,900 540,1200 520,1540 C660,1580 900,1580 1032,1540 C1010,1200 990,900 956,640 C992,420 1000,220 948,-20Z', 'url(#kleid)') + strich('M596,640 C700,672 860,672 956,640', '#FBEBD0', 26) + pfad('M752,652 C690,690 680,760 716,800 C742,760 760,706 776,660 C796,706 812,760 838,800 C872,760 862,690 800,652Z', '#FBEBD0')
    + strich('M640,900 C626,1120 612,1320 604,1500 M900,900 C920,1120 930,1320 940,1500', '#4F2340', 7, 'opacity=".45"') + '';
  const wolke = `<g opacity="${.9 * (1 - s * .5)}" transform="translate(${300 - s * 24},${208 + s * 16})">${pfad('M-180,64 C-256,64 -262,-22 -196,-34 C-196,-104 -96,-122 -58,-74 C-14,-122 78,-112 92,-60 C160,-78 208,-22 172,22 C166,56 130,64 96,64Z', '#FFF9EC')}${kreis(176, -96, 24, '#FFF9EC')}${kreis(216, -142, 14, '#FFF9EC')}<text x="-30" y="22" text-anchor="middle" font-size="66" font-weight="800" fill="#7A3C26">Haaach …</text></g>`;
  const junge = person({ x: 262, y: 1668, s: .66, beine: 250, kopfgroesse: 1.34, breite: .92, haut: BLASS, haar: 'junge', haarfarbe: '#5A3220', top: '#3F86C6', topD: '#2F689E', kurzeHose: 1, hose: '#8A5A34', hoseD: '#6E4526', schuh: '#E8502F', nick: -17, auge: 'offen', blick: 3, braue: 'sorge', mund: 'traurig', traene: .5 + .5 * Math.sin(t * 2),
    bein: [[[26, -256], [42, -140], [30, -44]], [[-26, -256], [0, -140], [-30, -44]]], armHinten: { p: [[20, -344], [70, -220], [60, -110]], w: 64 }, armVorn: { p: [[-14, -344], [-50, -210], [6, -96]], w: 66 },
    vorn: `<g transform="translate(12,-116)">${form('M-34,-24 C-10,-42 34,-34 38,-6 C40,22 4,34 -22,24 C-42,16 -48,-10 -34,-24Z', '#D8281E')}${strich('M-6,20 C-2,50 -10,64 -8,86 M18,16 C22,34 18,44 20,56', '#D8281E', 11)}${strich('M-20,-12 L-4,4 M2,-20 L18,-2', '#8E140F', 6)}</g>` });
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#w3)"/>${licht('sonne', 300, 590, 640)}${fliesen}${fenster}<rect y="1500" width="1080" height="420" fill="url(#b3)"/><path d="M0,1500H1080" stroke="#5A2A20" stroke-width="5"/>${theke}<path d="M100,800 L490,800 L760,1920 L40,1920Z" fill="url(#strahl)"/>
    ${oval(770, 1668, 290, 30, '#3A1712', 'opacity=".4"')}${gross}${oval(270, 1670, 150, 20, '#3A1712', 'opacity=".45"')}${junge}${wolke}` };
} };

// 4 · Stufe 2: Fieber vor dem Laptop, die Suppe bleibt in der Tür
SZENEN.fieber = { wort: 'Fieber', zeichne(t) {
  kontur('#E6E3F2'); const d = (t * .4) % 1;
  const defs = verlauf('w4', [[0, '#141B3C'], [1, '#1F2A55']]) + verlauf('tuer', [[0, '#FFD08A'], [1, '#F29A4C']]) + schein('lap', '#8CC8FF', .85) + schein('tuerl', '#FFB45E', .75) + verlauf('decke', [[0, '#C7566B'], [1, '#8C3354']], 1, 0, 0, 1) + verlauf('keil', [[0, '#FFC27A', .5], [1, '#FFC27A', 0]]) + verlauf('ti', [[0, '#5A3B4F'], [1, '#33233A']]);
  const gesicht = { f: '#EDB59A', d: '#C98A7A' };
  const freund = person({ x: 250, y: 1330, s: .74, haut: BRAUN, haar: 'kurz', haarfarbe: '#1E1420', top: '#3E8E6E', topD: '#2E6D54', hose: '#33406B', hoseD: '#26305A', schuh: '#E9E2D6', auge: 'offen', braue: 'sorge', mund: 'ernst', armHinten: { p: [[20, -340], [60, -200], [160, -196]], w: 70 }, armVorn: { p: [[-10, -344], [0, -186], [138, -168]], w: 72 },
    vorn: gruppe('translate(222,-560)', pfad('M-86,-30 H86 C84,34 44,58 0,58 C-44,58 -84,34 -86,-30Z', '#FBF1DF') + oval(0, -30, 84, 16, '#F0A63C', `stroke="${K}" stroke-width="5"`) + [-38, 4, 44].map((x, i) => strich(`M${x},${-62 - d * 20} c-18,-24 18,-40 0,-66`, '#fff', 8, `opacity="${.65 - .4 * d}"`)).join('')) });
  const tuer = `<g>${kasten(66, 470, 400, 870, 0, 'url(#tuer)')}${licht('tuerl', 266, 900, 520, 640)}</g>`;
  // Frau am Tisch, groß, mit Decke um die Schultern
  const frau = gruppe('translate(640,1700) scale(1.3)', gruppe('translate(30,-560) rotate(12)', kopf({ haut: gesicht, haar: 'lang', haarfarbe: '#4A2236', auge: 'muede', braue: 'sorge', mund: 'ernst', wange: '#F0412E', extra: strich('M106,-46 L176,-66', K, 22) + strich('M106,-46 L176,-66', '#F7FBFF', 14) + strich('M112,-48 L142,-56', '#F0412E', 6) + [0, 1].map(i => form(`M${26 - i * 4},${-150 + i * 48} c-8,14 -9,22 0,24 c9,-2 8,-10 0,-24Z`, '#BFE6FF')).join('') }))
    + pfad('M-60,-562 C-190,-520 -250,-380 -262,-190 L-270,40 L170,40 L150,-240 C146,-380 130,-500 72,-548 C40,-520 -20,-520 -60,-562Z', 'url(#decke)') + strich('M-130,-440 C-170,-320 -180,-150 -176,20 M-30,-470 C-10,-340 -10,-170 -24,20 M70,-450 C100,-320 104,-160 96,20', '#6E2645', 7, 'opacity=".5"') + glied([[88, -300], [150, -190], [236, -190]], 66, gesicht.f) + pfad('M224,-222 C262,-230 296,-214 298,-192 C296,-172 262,-164 224,-164Z', gesicht.f));
  const laptop = gruppe('translate(890,1480)', pfad('M58,0 L130,-300 L152,-296 L86,0Z', '#C9CFDE') + kasten(-190, -8, 300, 26, 10, '#AEB6CB') );
  const uhr = `<g>${kasten(640, 330, 330, 150, 26, '#0D1330')}<text x="805" y="438" text-anchor="middle" font-size="92" font-weight="800" fill="#FF6A4D">39,0°</text></g>`;
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#w4)"/>${tuer}<path d="M66,1340 L466,1340 L900,1920 L-200,1920Z" fill="url(#keil)"/>${oval(262, 1336, 160, 16, '#3A1712', 'opacity=".4"')}${freund}<path d="M0,1340H66M466,1340H1080" stroke="#4A5588" stroke-width="5"/>${uhr}${licht('lap', 1000, 1230, 560, 520)}${frau}${laptop}<rect y="1496" width="1080" height="424" fill="url(#ti)"/><path d="M0,1496H1080" stroke="${K}" stroke-width="5"/>${licht('lap', 900, 1510, 420, 70)}` };
} };

// 5 · Stufe 3: dein Handy
SZENEN.handy = { wort: 'gelöscht', zeichne(t) {
  kontur('#EFE6F5'); 
  const defs = verlauf('w5', [[0, '#1A1230'], [.6, '#3A1F4E'], [1, '#5B2C55']]) + schein('sch', '#B79BFF', .6) + verlauf('disp', [[0, '#1C2140'], [1, '#262C54']]);
  const zeile = (y, r, s) => [...r].map((c, i) => { const x = 540 + (i - (r.length - 1) / 2) * 55; return kasten(x - 23, y, 46, 62, 10, '#3D4676', 0) + `<text x="${x}" y="${y + 43}" text-anchor="middle" font-size="32" font-weight="600" fill="#E9E9FA">${c}</text>`; }).join('');
  const entf = kasten(764, 1376, 62, 62, 12, '#FF5A45', 0) + strich('M786,1398 l18,18 M804,1398 l-18,18', '#fff', 6);
  const schirm = kasten(216, 226, 648, 1330, 74, '#0B0D1A') + kasten(236, 246, 608, 1290, 58, 'url(#disp)', 0) + kasten(466, 268, 148, 34, 17, '#0B0D1A', 0)
    + kreis(312, 366, 38, '#F0A63C', 0) + form('M280,384 C290,362 334,362 344,384 A38,38 0 0 1 280,384Z', '#8A4A1C') + kreis(312, 354, 15, '#8A4A1C', 0) + `<text x="370" y="361" font-size="36" font-weight="800" fill="#fff">Lea</text><text x="370" y="396" font-size="24" font-weight="600" fill="#8FE3A8">online</text><path d="M236,428H844" stroke="#fff" opacity=".12" stroke-width="3"/>`
    + kasten(266, 486, 420, 98, 34, '#3D4676', 0) + `<text x="300" y="549" font-size="38" font-weight="600" fill="#fff">Wie geht es dir?</text><text x="300" y="622" font-size="24" font-weight="600" fill="#A9AEDB">21:46</text>`
    + kasten(260, 1050, 560, 154, 34, '#FBF4EA', 0) + (() => { const s = 'Ehrlich? Gerade ist mir|alles zu viel. Ich …'.split('|'); return `<text x="292" y="1112" font-size="37" font-weight="600" fill="#1B1A22">${s[0]}</text><text x="292" y="1168" font-size="37" font-weight="600" fill="#1B1A22">${s[1].slice(0, 9)}<tspan fill="#FF5A45" opacity="${Math.sin(t * 6) > -.3 ? 1 : 0}" font-weight="800">|</tspan><tspan fill="#B9AFA6" text-decoration="line-through">${s[1].slice(9)}</tspan></text>`; })()
    + zeile(1236, 'QWERTZUIOP') + zeile(1306, 'ASDFGHJKL') + gruppe('translate(-28,0)', zeile(1376, 'YXCVBNM')) + entf + kasten(400, 1452, 290, 56, 14, '#3D4676', 0);
  const haut = '#E3A67E', hd = '#C98863';
  // eine Hand (rechts, wird gespiegelt): Ballen und Daumen als eine Form, der Daumen liegt auf der Tastatur
  const ballen = 'M700,1960 C690,1800 760,1690 850,1620 C880,1540 960,1500 1010,1560 C1080,1660 1090,1820 1080,1960Z', dp = [[960, 1650], [900, 1530], [820, 1470]];
  const hand = pfad(ballen, haut) + glied(dp, 92, haut) + form(ballen, haut) + strich(punkte(dp), haut, 92) + gruppe('translate(806,1458) rotate(38)', kasten(-26, -22, 48, 38, 18, '#F6CDB2', 0)) + strich('M868,1640 C900,1620 930,1624 950,1650', hd, 6);
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#w5)"/>${licht('sch', 540, 840, 900, 1000)}${sterne(26, 1900, 9)}${gruppe('rotate(-3 540 960)', `${schirm}${hand}${gruppe('translate(1080,0) scale(-1,1)', hand)}`)}` };
} };

// 6 · Erkenntnis: der Mann ist gesund, sein Schatten ist noch der Junge
SZENEN.schatten = { wort: 'Eigentlich', zeichne(t) {
  kontur('#F6E2C6'); const a = .5 + .5 * Math.sin(t * 1.6);
  const defs = verlauf('w6', [[0, '#3B2146'], [.5, '#7C3B4E'], [1, '#B65C45']]) + schein('la', '#FFD58A', 1) + verlauf('b6', [[0, '#5E2E35'], [1, '#2C1622']]) + verlauf('kegel', [[0, '#FFE2A6', .55], [1, '#FFE2A6', 0]]);
  const schatten = person({ x: 300, y: 1560, s: 1.16, beine: 250, kopfgroesse: 1.3, breite: .92, mono: '#24122C', haut: {}, haar: 'junge', nick: 15, bein: [[[26, -256], [42, -140], [30, -44]], [[-26, -256], [0, -140], [-30, -44]]], armHinten: { p: [[20, -344], [70, -220], [60, -110]], w: 64 }, armVorn: { p: [[-14, -344], [-46, -210], [16, -100]], w: 66 }, attr: 'opacity=".62"' });
  const knie = `<g opacity="${.75 + .25 * a}">${licht('kr', 316, 1396, 120)}${form('M276,1376 C300,1352 350,1362 354,1396 C356,1428 312,1440 286,1428 C262,1416 258,1392 276,1376Z', '#F0412E')}</g>`;
  const mann = person({ ...MANN, x: 792, y: 1640, s: 1.16, dir: 1, nick: 14, auge: 'zu', braue: 'sorge', mund: 'ernst', kragen: '#234F86', armVorn: { p: [[-8, -350], [-34, -196], [10, -56]], w: 74 } });
  const lampe = strich('M610,0 V200', K, 6) + pfad('M500,300 C510,220 560,196 610,196 C660,196 710,220 720,300Z', '#E8705A') + oval(610, 302, 60, 20, '#FFF4CF');
  return { defs: defs + schein('kr', '#FF3B2E', .9), bild: `<rect width="1080" height="1920" fill="url(#w6)"/>${licht('la', 610, 330, 760, 700)}<path d="M500,300 H720 L1200,1920 H-60Z" fill="url(#kegel)"/><rect y="1560" width="1080" height="360" fill="url(#b6)"/><path d="M0,1560H1080" stroke="#8E4A48" stroke-width="5"/>${schatten}<path d="M250,1560 L420,1560 L880,1650 L700,1650Z" fill="#1A0C1E" opacity=".45"/>${knie}${lampe}${oval(800, 1644, 200, 24, '#1A0C1E', 'opacity=".55"')}${mann}` };
} };
