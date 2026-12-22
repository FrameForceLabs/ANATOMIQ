// Folge 2 „Die zweite Zahnbürste“: Szenen als Funktionen der Zeit.
const ER = { haut: TON.hell, haar: 'kurz', haarfarbe: '#23181C', top: '#D9932F', topD: '#A96A1C', kragen: '#A96A1C', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA' };
const SIE = { haut: TON.blass, haar: 'lang', haarfarbe: '#8A3B22', top: '#D9546B', topD: '#A93850', kragen: '#A93850', hose: '#3A2F55', hoseD: '#2B2342', schuh: '#F0E8DA' };
const JULE = { haut: TON.braun, haar: 'lang', haarfarbe: '#1E1420', top: '#3E8E8A', topD: '#2C6B68', kragen: '#2C6B68', hose: '#2C3358', hoseD: '#212748', schuh: '#F0E8DA' };
const SZENEN = {};
const BLAU = '#3F86D6', ROSA = '#F0587A';
const buerste = (x, y, w, s, f) => gruppe(`translate(${x},${y}) rotate(${w}) scale(${s})`, kasten(10, -398, 28, 74, 6, '#F6FAFF') + kasten(-12, -404, 25, 96, 11, f) + pfad('M-8,-312 L8,-312 L13,-230 L13,-10 Q0,6 -13,-10 L-13,-230Z', f) + kasten(-6, -200, 12, 130, 6, '#FFFFFF66', 0));
const glasH = (x, y, s) => gruppe(`translate(${x},${y}) scale(${s})`, form('M-118,-300 L118,-300 L98,0 L-98,0Z', '#BFE4F2', 'opacity=".22"'));
const glasV = (x, y, s) => gruppe(`translate(${x},${y}) scale(${s})`, `<path d="M-118,-300 L-98,-8 Q-96,0 -84,0 L84,0 Q96,0 98,-8 L118,-300Z" fill="#CFEAF5" fill-opacity=".26" stroke="${K}" stroke-width="${KW / s}" stroke-linejoin="round"/>` + strich('M-92,-270 L-78,-60', '#fff', 12, 'opacity=".55"'));
const fliesen = (y1, f, s = 150) => { let d = ''; for (let x = 0; x <= 1080; x += s) d += `M${x},0V${y1}`; for (let y = y1 % s; y <= y1; y += s) d += `M0,${y}H1080`; return strich(d, f, 5); };
const ab = (c, k) => c[k] === undefined ? -1 : c[k];

// Becher ganz nah. hebt/wischt/stellt: seine Hand mit ihrer Bürste und dem Lappen
SZENEN.becher = (t, c) => {
  kontur('#1F4650'); const u = weich(0, .45, ab(c, 'hebt')) * (1 - (c.stellt === undefined ? 0 : weich(0, .5, c.stellt))), da = c.hebt !== undefined ? weich(-.3, 0, c.hebt) * (c.stellt === undefined ? 1 : 1 - weich(.6, 1.1, c.stellt)) : 0, w = c.wischt === undefined ? -1 : c.wischt, wi = w > 0 ? weich(0, .25, w) * (1 - weich(1.0, 1.35, w)) : 0;
  const nacht = c.nacht ? 1 : 0, glanz = c.glanz === undefined ? 0 : weich(0, 1, c.glanz), defs = verlauf('bw', nacht ? [[0, '#1D3350'], [1, '#2F5468']] : [[0, '#8FD0CE'], [1, '#D3EFE6']]) + schein('bs', nacht ? '#FFC979' : '#FFFFFF', .9) + verlauf('bb', nacht ? [[0, '#5B6F86'], [1, '#33445C']] : [[0, '#FDFBF5'], [1, '#C9DAD8']]) + schein('br', '#FF8FA6', .95);
  const dy = -350 * u, zit = u > .9 ? 3 * Math.sin(t * 23) : 0, lx = 540 + 250 * Math.sin(w * 9) + (1 - wi) * 760;
  const rosa = buerste(592 + zit, 1292 + dy, misch(13, 6, u), 1.62, ROSA), hx = 592 + misch(76, 36, u) + zit, hy = 970 + dy + 40;
  const lappen = wi > 0 ? glied([[lx + 520, 1720], [lx + 90, 1372]], 128, ER.top) + pfad(`M${lx - 150},1392 C${lx - 160},1320 ${lx - 60},1290 ${lx + 40},1306 C${lx + 130},1300 ${lx + 170},1350 ${lx + 150},1396 C${lx + 60},1420 ${lx - 80},1416 ${lx - 150},1392Z`, '#FFD54A') + kasten(lx - 30, 1290, 132, 84, 38, TON.hell.f) + strich(`M${lx},1300v44 M${lx + 32},1296v46 M${lx + 64},1300v44`, TON.hell.d, 6) : '';
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#bw)"/>${fliesen(1330, nacht ? '#FFFFFF1C' : '#FFFFFF99')}${licht('bs', 250, 380, 620, 700)}${glanz ? licht('br', 640, 900, 520 * glanz, 640 * glanz) : ''}<rect y="1330" width="1080" height="600" fill="url(#bb)"/><path d="M0,1330H1080" stroke="${K}" stroke-width="6"/><path d="M0,1470H1080" stroke="${K}" stroke-width="5" opacity=".35"/>${oval(560, 1384, 210, 24, '#1F4650', 'opacity=".28"')}
    ${glasH(540, 1390, 1.12)}${buerste(492, 1300, -13, 1.62, BLAU)}${u < .5 ? rosa : ''}${glasV(540, 1390, 1.12)}${u >= .5 ? rosa : ''}${da > 0 ? gruppe(`translate(${(1 - da) * 700},${(1 - da) * 60})`, faust(hx, hy, 1230, hy + 330, TON.hell, ER.top)) : ''}${lappen}` };
};

// Das ganze Bad mit Spiegel. putzt: er wischt; raffer: Tage ziehen vorbei
SZENEN.bad = (t, c) => {
  kontur('#1F4650'); const tag = c.raffer === undefined ? 0 : .5 - .5 * Math.cos(Math.max(0, c.raffer) * 4.6), wi = c.putzt ? Math.sin(t * 9) : 0, halt = c.raffer !== undefined, u = halt ? 0 : 0;
  const defs = verlauf('dw', [[0, '#8FD0CE'], [1, '#D3EFE6']]) + schein('ds', '#FFFFFF', .9) + verlauf('db', [[0, '#5F8E92'], [1, '#3A6468']]) + verlauf('dsp', [[0, '#E8FAFF'], [1, '#A9D6E0']]) + '<clipPath id="spieg"><rect x="596" y="400" width="400" height="430" rx="40"/></clipPath>';
  const kopfO = { ...ER, auge: blinzelt(t) ? 'zu' : 'offen', blick: 2, braue: halt ? 'sorge' : '', mund: halt ? 'traurig' : 'ernst' }, nick = halt ? 14 : 6 + 2 * wi;
  const mann = person({ ...kopfO, x: 300, y: 1650, s: 1.1, nick, armHinten: { p: [[20, -340], [90, -220], [190, -196]], w: 70 }, armVorn: { p: [[-8, -350], [20, -200], [228 + 34 * wi, -200]], w: 74, extra: c.putzt ? '' : '' } });
  const spiegel = kasten(596, 400, 400, 430, 40, 'url(#dsp)') + `<g clip-path="url(#spieg)">${gruppe('translate(800,1080) scale(-1.05,1.05)', pfad('M-200,140 C-200,-180 -130,-220 -40,-236 L70,-236 C160,-220 220,-170 226,140Z', ER.top) + gruppe(`translate(10,-236) rotate(${nick})`, kopf(kopfO)))}${strich('M640,560 L760,430 M640,640 L830,430', '#fff', 14, 'opacity=".45"')}</g>`;
  const schrank = kasten(600, 1160, 420, 490, 16, '#F4EFE2') + strich('M810,1210V1610', K, 5) + kreis(780, 1400, 12, '#D9932F') + kreis(840, 1400, 12, '#D9932F') + pfad('M560,1080 H1050 V1130 Q1040,1172 1000,1172 H610 Q570,1172 560,1130Z', '#FFFFFF') + strich('M890,1080V1010 H820 V1034', K, 34) + strich('M890,1080V1010 H820 V1034', '#B9CDD2', 24);
  const klein = glasH(690, 1080, .38) + buerste(672, 1062, -13, .5, BLAU) + buerste(708, 1062, 13, .5, ROSA) + glasV(690, 1080, .38);
  const kal = kasten(84, 250, 190, 220, 16, '#FFFFFF') + kasten(84, 250, 190, 62, 16, '#E8502F') + text(179, 416, 'SA', 96, '#1F4650', mitte), uhr = zifferblatt(180, 360, 108, t * 90, t * 700);
  const schaum = c.putzt ? [...Array(7)].map((_, i) => { const q = (t * .5 + zufall(i)) % 1; return kreis(560 + zufall(i * 3) * 300, 1060 - q * 260, 10 + zufall(i) * 16, '#FFFFFFAA', 0); }).join('') + pfad(`M${530 + 34 * wi},1080 q50,-60 110,0Z`, '#FFD54A') : '';
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#dw)"/>${fliesen(1400, '#FFFFFF99')}${licht('ds', 300, 260, 640, 520)}<rect y="1500" width="1080" height="420" fill="url(#db)"/><path d="M0,1500H1080" stroke="${K}" stroke-width="5"/>${halt ? uhr : kal}${spiegel}${oval(320, 1654, 210, 22, '#17323A', 'opacity=".35"')}${schrank}${klein}${mann}${schaum}${halt ? `<rect width="1080" height="1920" fill="#0C1440" opacity="${.66 * tag}"/>` : ''}` };
};

// Falsche Fährte: Er denkt an sie
SZENEN.denkt = (t, c) => {
  kontur('#F2E3D0'); const a = seit(c, 'herz'), p = 1 + .05 * Math.sin(t * 6), defs = verlauf('dk', [[0, '#3A1B4A'], [1, '#8A3F5C']]) + schein('dkl', '#FF9FB6', .65);
  const koerper = pfad('M-300,1140 C-300,620 -210,560 -60,530 L110,530 C250,560 330,640 340,1140Z', ER.top) + pfad('M-96,560 L-96,420 L96,420 L104,556 C60,610 -50,610 -96,560Z', TON.hell.d) + pfad('M-130,560 C-116,500 120,496 140,556 C80,640 -70,640 -130,560Z', ER.topD);
  const herz = pfad('M0,70 C-120,-20 -96,-110 -40,-110 C-16,-110 0,-92 0,-74 C0,-92 16,-110 40,-110 C96,-110 120,-20 0,70Z', '#F0587A');
  const wolke = pfad('M560,560 C450,560 440,410 540,390 C530,270 690,230 750,300 C820,220 980,260 970,380 C1060,400 1050,560 940,560Z', '#FFFDF7') + kreis(560, 620, 24, '#FFFDF7') + kreis(516, 690, 14, '#FFFDF7');
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#dk)"/>${licht('dkl', 740, 440, 620, 520)}${gruppe('translate(330,960)', koerper)}${gruppe(`translate(350,1400) scale(2.35) rotate(${-7 + 2 * Math.sin(t * 1.3)})`, kopf({ ...ER, auge: blinzelt(t) ? 'zu' : 'offen', blick: 3, braue: 'sorge', mund: 'traurig' }))}${ploppen(a, 540, 680, wolke + gruppe('translate(650,500) scale(.72)', kopf({ ...SIE, auge: blinzelt(t, 1) ? 'zu' : 'offen', mund: 'laecheln' })) + gruppe(`translate(880,440) scale(${.8 * p})`, herz))}` };
};

// Frühling: Sie will es noch einmal versuchen, er sagt Nein
SZENEN.fruehling = (t, c) => {
  kontur('#4A3340'); const f = seit(c, 'fragt'), n = ab(c, 'nein'), defs = verlauf('fr', [[0, '#9FD8F0'], [.7, '#FCE3E8'], [1, '#FFF2DC']]) + verlauf('fw', [[0, '#8CCB74'], [1, '#4E9455']]) + schein('fl', '#FFFFFF', .9);
  const blueten = [...Array(34)].map((_, i) => kreis(60 + zufall(i) * 960, 150 + zufall(i * 3) * 330 - 120 * Math.sin(zufall(i) * 3.1), 60 + zufall(i * 5) * 50, ['#F7A8C0', '#FBC4D4', '#F28FAF'][i % 3], 0)).join('');
  const fall = [...Array(22)].map((_, i) => { const q = (t * (.09 + zufall(i) * .07) + zufall(i * 9)) % 1; return `<ellipse cx="${zufall(i * 4) * 1080 + 60 * Math.sin(t * 1.5 + i)}" cy="${420 + q * 1240}" rx="13" ry="8" fill="#F7A8C0" transform="rotate(${t * 60 + i * 40} ${zufall(i * 4) * 1080 + 60 * Math.sin(t * 1.5 + i)} ${420 + q * 1240})"/>`; }).join('');
  const er = person({ ...ER, x: 270, y: 1640, s: 1.08, nick: n > 0 ? 3 + 6 * Math.sin(n * 9) * Math.exp(-n * 1.6) : 4, auge: blinzelt(t) ? 'zu' : 'offen', blick: 2, braue: n > 0 ? 'streng' : 'sorge', mund: n > 0 && n < .6 ? 'auf' : 'ernst', armVorn: { p: [[-8, -350], [-34, -196], [10, -56]], w: 74 } });
  const sie = person({ ...SIE, x: 820, y: 1640, s: 1.02, dir: -1, nick: n > .5 ? misch(0, 16, weich(.5, 1.3, n)) : -2, auge: n > .9 || blinzelt(t, 1) ? 'zu' : 'offen', blick: 2, braue: 'sorge', mund: n > .4 ? 'traurig' : redet(t, f > 0 && f < 1.4) ? 'auf' : 'laecheln', armVorn: { p: [[-8, -350], [0, -200], n > .4 ? [30, -70] : [130, -210]], w: 70 } });
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#fr)"/>${licht('fl', 200, 300, 600)}${pfad('M500,1500 C520,1200 500,900 440,600 L520,560 L560,760 L650,560 L710,600 C620,800 600,1200 630,1500Z', '#8A5A48')}${blueten}<path d="M0,1420 C300,1370 760,1370 1080,1430 V1920 H0Z" fill="url(#fw)"/>${oval(290, 1644, 200, 22, '#1E3A22', 'opacity=".35"')}${oval(810, 1644, 190, 22, '#1E3A22', 'opacity=".35"')}${er}${sie}${fall}${n > 0 ? ploppen(n, 330, 470, blase(150, 300, 300, 130, 'Nein.', [150, 24, 60, 36], '#fff', '#1B1A22', 60)) : ''}${n > 0 ? '' : ploppen(f, 740, 470, blase(560, 300, 440, 130, 'Noch mal wir?', [210, -24, 60, -36], '#fff', '#1B1A22', 48))}` };
};

// Damals: Sie geht mit dem Koffer, er steht in der Tür
SZENEN.flur = (t, c) => {
  kontur('#F2E3D0'); const g = seit(c, 'geht'), z = weich(0, 3.4, g === 9 ? 0 : g), defs = verlauf('kw', [[0, '#5A3350'], [1, '#A8604F']]) + verlauf('kb', [[0, '#4A2A3C'], [1, '#22141F']]) + verlauf('ka', [[0, '#14204A'], [1, '#4A5C9A']]) + schein('kl', '#FFD27A', .85) + schein('kk', '#9FC4FF', .6) + '<clipPath id="tuer2"><rect x="560" y="420" width="440" height="1140"/></clipPath>';
  const sx = misch(640, 860, z), ss = misch(1, .62, z), lauf = Math.sin(t * 9) * (z < 1 ? 1 : 0), koffer = gruppe('translate(-190,0)', strich('M0,-250V-330 M70,-250V-330 M0,-330H70', K, 18) + strich('M0,-250V-330 M70,-250V-330 M0,-330H70', '#3A3F6A', 9) + kasten(-40, -262, 150, 232, 22, '#E8705A') + strich('M-10,-240V-52 M34,-240V-52 M78,-240V-52', '#B94A3C', 6) + kreis(-10, -16, 16, '#1A1A26') + kreis(80, -16, 16, '#1A1A26'));
  const sie = gruppe(`translate(${sx},${misch(1620, 1500, z)}) scale(${ss})`, koffer + person({ ...SIE, x: 0, y: 0, s: 1, top: '#4A6FB5', topD: '#33508A', kragen: '#D9546B', nick: 6, auge: 'zu', braue: 'sorge', mund: 'traurig', bein: [[[24, -356], [40 + 24 * lauf, -180], [26 + 60 * lauf, -44]], [[-26, -356], [0 - 24 * lauf, -180], [-32 - 60 * lauf, -44]]], armVorn: { p: [[-8, -350], [-70, -190], [-152, 10]], w: 70 } }));
  const er = person({ ...ER, x: 250, y: 1660, s: 1.1, nick: 5, auge: blinzelt(t) ? 'zu' : 'offen', blick: 3, braue: 'sorge', mund: 'ernst', armVorn: { p: [[-8, -350], [-34, -196], [4, -50]], w: 74 } });
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#kw)"/>${licht('kl', 300, 380, 520, 560)}${strich('M300,0V210', K, 5)}${pfad('M210,300 C220,220 380,220 390,300Z', '#F0C46A')}<rect x="560" y="420" width="440" height="1140" fill="url(#ka)"/><g clip-path="url(#tuer2)">${gruppe('translate(560,430)', punkteHimmel(14, 460, 6))}${licht('kk', 860, 1180, 340, 400)}</g><rect x="560" y="420" width="440" height="1140" fill="none" stroke="#7A4552" stroke-width="42"/><rect x="560" y="420" width="440" height="1140" fill="none" stroke="${K}" stroke-width="4"/><rect y="1560" width="1080" height="360" fill="url(#kb)"/><path d="M0,1560H1080" stroke="${K}" stroke-width="5"/>${form('M560,1562 L1000,1562 L1080,1800 L420,1800Z', '#9FC4FF', 'opacity=".2"')}${oval(270, 1664, 200, 22, '#05060C', 'opacity=".45"')}${sie}${er}` };
};

// Die Hand über dem Mülleimer
SZENEN.eimer = (t, c) => {
  kontur('#F2E3D0'); const h = seit(c, 'zoegert'), z = 5 * Math.sin(t * 27) * weich(0, 1, h), y = 760 + 60 * Math.sin(Math.min(1.6, h) * 1.2) , defs = verlauf('ew', [[0, '#21364A'], [1, '#4F7480']]) + verlauf('ee', [[0, '#8C97A8'], [.5, '#C9D2DE'], [1, '#5E6879']], 0, 0, 1, 0) + schein('el', '#FFE2A8', .8) + verlauf('eb', [[0, '#2C4250'], [1, '#14222E']]);
  const eimer = pfad('M250,1200 L830,1200 L770,1700 Q764,1730 730,1730 H350 Q316,1730 310,1700Z', 'url(#ee)') + oval(540, 1200, 290, 66, '#131A24', `stroke="${K}" stroke-width="6"`) + strich('M330,1290L370,1680 M750,1290L710,1680', '#5E6879', 8);
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#ew)"/>${fliesen(1560, '#FFFFFF1C')}${licht('el', 700, 480, 640, 620)}<rect y="1560" width="1080" height="360" fill="url(#eb)"/><path d="M0,1560H1080" stroke="${K}" stroke-width="5"/>${oval(540, 1734, 330, 30, '#05060C', 'opacity=".45"')}${eimer}${buerste(660 + z, y + 340, 6, 1.5, ROSA)}${faust(690 + z, y + 90, 1240, y - 160, TON.hell, ER.top)}` };
};

// Chat mit der besten Freundin: letztes Jahr und dieses Jahr gleich
SZENEN.geburtstag = (t, c) => {
  kontur('#EFE6F5'); const s = seit(c, 'schickt'), d = seit(c, 'daumen'), defs = telefonDefs + verlauf('gw', [[0, '#3B1F4E'], [1, '#8A3F5C']]) + schein('gs', '#FFB9A0', .55);
  const torte = (x, y) => gruppe(`translate(${x},${y})`, kasten(-34, -4, 68, 40, 8, '#F7A8C0', 0) + kasten(-34, -4, 68, 14, 6, '#FFFFFF', 0) + strich('M-16,-6V-26 M0,-6V-30 M16,-6V-26', '#4FA8FF', 6) + [-16, 0, 16].map(q => oval(q, q ? -34 : -38, 5, 8, '#FFC94A')).join(''));
  const paar = (y, jahr, u, v) => datumChip(y, jahr) + ploppen(u, 810, y + 160, kasten(300, y + 64, 518, 108, 34, '#4FA8FF', 0) + `<text x="336" y="${y + 131}" font-size="34" font-weight="600" fill="#fff">Alles Gute, du Liebe!</text>` + torte(762, y + 118)) + ploppen(v, 280, y + 290, kasten(262, y + 192, 150, 108, 34, '#3D4676', 0) + daumen(338, y + 246, .8));
  const tippt = s < 0 ? [-60 * zufall(Math.floor(t * 6)), -90 * zufall(Math.floor(t * 6) + 3)] : [6, 6];
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#gw)"/>${licht('gs', 540, 840, 900, 1000)}${telefon(paar(462, '2025', 9, 9) + paar(948, '2026', s, d) + kasten(262, 1420, 556, 80, 40, '#FBF4EA', 0), { kopfz: chatKopf('Jule', 'Beste Freundin', '#F7A8C0'), r: tippt, l: tippt })}` };
};

// Foto von früher, die Jahre zählen hoch
SZENEN.foto = (t, c) => {
  kontur('#3A2A2E'); const z = seit(c, 'zaehlt'), n = Math.min(4, Math.max(0, Math.floor(z / .32))), bleich = n / 4, defs = verlauf('pw', [[0, '#E9C08F'], [1, '#B97B5C']]) + schein('pl', '#FFF4D8', .85) + verlauf('ph', [[0, '#8FD6F0'], [1, '#FFE3AE']]) + '<clipPath id="pk"><rect x="250" y="300" width="580" height="430"/></clipPath>';
  const bildP = kasten(210, 260, 660, 580, 12, '#FFFDF7') + `<rect x="250" y="300" width="580" height="430" fill="url(#ph)"/><g clip-path="url(#pk)">${kreis(740, 370, 52, '#FFF6D8', 0)}${gruppe('translate(400,740)', pfad('M-150,60 C-150,-60 -80,-90 -30,-96 L50,-96 C120,-90 160,-40 160,60Z', '#6A9A4A') + gruppe('translate(0,-90) scale(.98)', kopf({ haut: TON.blass, haar: 'lang', haarfarbe: '#C98A3A', auge: 'zu', mund: 'laecheln' })))}${gruppe('translate(660,730)', pfad('M-150,60 C-150,-60 -80,-90 -30,-96 L50,-96 C120,-90 160,-40 160,60Z', JULE.top) + gruppe('translate(0,-90) scale(.98)', kopf({ ...JULE, auge: 'zu', mund: 'laecheln' })))}<rect x="250" y="300" width="580" height="430" fill="#E8DCC4" opacity="${.62 * bleich}"/></g>` + text(540, 804, 'Wir zwei', 48, '#7A5A4A', mitte);
  const f = (z / .32) % 1, jahr = 2022 + n;
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#pw)"/>${licht('pl', 300, 300, 800)}${oval(560, 870, 330, 24, '#3A1712', 'opacity=".25"')}${gruppe(`rotate(${-4 + Math.sin(t * 1.2)} 540 560)`, bildP + form('M440,232 h200 v56 h-200Z', '#FFE08A', 'opacity=".85"'))}${kasten(290, 1060, 500, 330, 30, '#FFFDF7')}${kasten(290, 1060, 500, 84, 30, '#D9546B')}${gruppe(`translate(540,1318) scale(1,${n < 4 && z > 0 ? Math.max(.1, Math.abs(Math.cos(f * Math.PI))) : 1})`, text(0, 0, jahr, 170, '#3A2A2E', mitte))}` };
};

// Büro: Die Kollegin fragt, sie sagt ab
SZENEN.buero = (t, c) => {
  kontur('#2B3A4A'); const f = seit(c, 'fragt'), a = ab(c, 'absage'), g = c.geht === undefined ? 0 : weich(0, 1.4, c.geht), d = ab(c, 'denkt'), lauf = g > 0 && g < 1 ? Math.sin(t * 12) : 0, defs = verlauf('ow', [[0, '#F3DDB8'], [1, '#E2B98C']]) + verlauf('ob', [[0, '#A9705A'], [1, '#6B4040']]) + schein('ol', '#FFFFFF', .85);
  const fenster = kasten(380, 330, 320, 330, 12, '#BFE4F2') + strich('M540,330V660 M380,495H700', K, 6), automat = kasten(440, 1010, 210, 490, 18, '#4A5C78') + kasten(470, 1050, 150, 90, 10, '#BFE4F2') + kasten(480, 1250, 130, 110, 8, '#22304A') + kasten(520, 1300, 50, 58, 8, '#FFFDF7') + kreis(500, 1190, 12, '#E8502F') + kreis(540, 1190, 12, '#8CCB74');
  const kol = person({ haut: TON.hell, haar: 'junge', haarfarbe: '#C98A3A', top: '#6A6FC2', topD: '#4B4F98', kragen: '#4B4F98', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA', x: misch(250, -260, g), y: 1640, s: 1.05, dir: g > .02 ? -1 : 1, nick: a > 0 && !g ? 10 : -2, auge: blinzelt(t) ? 'zu' : 'offen', blick: 2, braue: a > 0 ? 'sorge' : '', mund: a > 0 ? 'ernst' : redet(t, f > 0 && f < 1.3) ? 'auf' : 'laecheln', bein: [[[24, -356], [36 + 24 * lauf, -180], [26 + 70 * lauf, -44]], [[-26, -356], [-10 - 24 * lauf, -180], [-32 - 70 * lauf, -44]]], armVorn: { p: [[-8, -350], [0, -200], a > 0 ? [30, -70] : [150, -250]], w: 72 } });
  const sie = person({ haut: TON.blass, haar: 'lang', haarfarbe: '#C98A3A', top: '#6A9A4A', topD: '#4C7434', kragen: '#4C7434', hose: '#4A3A5C', hoseD: '#362A45', schuh: '#F0E8DA', x: 830, y: 1640, s: 1.05, dir: -1, nick: a > 0 && a < 1.2 ? 4 + 5 * Math.sin(a * 11) : 5, auge: blinzelt(t, 1) ? 'zu' : 'offen', blick: 2, braue: 'sorge', mund: redet(t, a > 0 && a < 1) ? 'auf' : 'laecheln', armVorn: { p: [[-8, -350], [-20, -200], [130, -230]], w: 70, extra: gruppe('translate(182,-600) rotate(12)', kasten(-30, -62, 60, 112, 12, '#1C2140')) } });
  const mini = ploppen(d, 800, 480, gruppe('rotate(5 780 400)', kasten(640, 270, 290, 270, 8, '#FFFDF7') + kasten(660, 290, 250, 190, 4, '#8FD6F0', 0) + gruppe('translate(778,458) scale(.5)', kopf({ ...JULE, auge: 'zu', mund: 'laecheln' })) + text(785, 524, 'Jule', 34, '#7A5A4A', mitte)));
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#ow)"/>${licht('ol', 540, 480, 700, 500)}${fenster}<rect y="1500" width="1080" height="420" fill="url(#ob)"/><path d="M0,1500H1080" stroke="${K}" stroke-width="5"/>${automat}${oval(misch(270, -240, g), 1644, 190, 22, '#3A1712', 'opacity=".35"')}${oval(810, 1644, 190, 22, '#3A1712', 'opacity=".35"')}${kol}${sie}${!g ? ploppen(f, 330, 470, blase(90, 280, 450, 124, 'Kommst du mit?', [190, 24, 60, 36], '#fff', '#1B1A22', 48)) : ''}${a > 0 && d < 0 ? ploppen(a, 780, 470, blase(590, 280, 400, 124, 'Lieber nicht …', [220, -24, 60, -36], '#fff', '#1B1A22', 46)) : ''}${mini}` };
};

// Waage: Nichts tun wirkt leicht, ein Ende schwer
SZENEN.waage = (t, c) => {
  kontur('#D9C9FF'); const k = weich(0, .9, seit(c, 'kippt')), w = 15 * k + 1.4 * Math.sin(t * 2.4), r = w * Math.PI / 180, defs = verlauf('ww', [[0, '#2A1B4F'], [1, '#6A3566']]) + schein('wl', '#B79BFF', .6) + verlauf('wg', [[0, '#FFE2A0'], [1, '#C98A3A']]);
  const L = [540 - 330 * Math.cos(r), 620 - 330 * Math.sin(r)], R = [540 + 330 * Math.cos(r), 620 + 330 * Math.sin(r)];
  const schale = ([x, y], inhalt, name) => strich(`M${x},${y}L${x - 130},${y + 380} M${x},${y}L${x + 130},${y + 380}`, K, 5) + inhalt(x, y + 380) + pfad(`M${x - 160},${y + 380} H${x + 160} C${x + 130},${y + 460} ${x - 130},${y + 460} ${x - 160},${y + 380}Z`, 'url(#wg)') + text(x, y + 530, name, 48, '#FFF3DF', mitte);
  const feder = (x, y) => gruppe(`translate(${x},${y - 14 + 5 * Math.sin(t * 3)}) rotate(-24)`, pfad('M-90,0 C-60,-70 60,-76 110,-20 C70,20 -40,30 -90,0Z', '#FFFFFF') + strich('M-120,8 C-40,-10 40,-26 96,-22 M-30,-8l-14,-34 M10,-16l-10,-36 M46,-20l-4,-30', '#B9A9D9', 5));
  const stein = (x, y) => pfad(`M${x - 104},${y} C${x - 124},${y - 90} ${x - 60},${y - 170} ${x + 14},${y - 164} C${x + 90},${y - 160} ${x + 124},${y - 70} ${x + 104},${y}Z`, '#77708F') + strich(`M${x - 40},${y - 120}l36,40l-10,44 M${x + 40},${y - 90}l22,34`, '#5A5472', 7);
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#ww)"/>${licht('wl', 540, 760, 800, 800)}${pfad('M524,600 H556 L566,1560 H514Z', 'url(#wg)')}${pfad('M340,1640 C350,1570 460,1550 540,1550 C620,1550 730,1570 740,1640Z', 'url(#wg)')}${gruppe(`translate(540,620) rotate(${w})`, pfad('M-340,-12 H340 V12 H-340Z', 'url(#wg)'))}${kreis(540, 620, 34, '#FFE2A0')}${schale(L, feder, 'Nichts tun')}${schale(R, stein, 'Beenden')}${schild(ab(c, 'name'), 1350, ['UNTERLASSUNGS-', 'EFFEKT'], 78, 800)}` };
};

// Rechnung ohne Datum
SZENEN.rechnung = (t, c) => {
  kontur('#3A2A2E'); const d = ab(c, 'datum'), y0 = misch(-1500, 0, 1 - Math.pow(1 - Math.min(1, Math.max(0, seit(c, 'kommt')) / .5), 3)), defs = verlauf('rw', [[0, '#3A2358'], [1, '#8A4A63']]) + schein('rl', '#FFD9A8', .7);
  const zeile = (y, a, b) => `<text x="250" y="${y}" font-size="44" font-weight="600" fill="#3A2A2E">${a}</text><text x="830" y="${y}" text-anchor="end" font-size="44" font-weight="800" fill="#3A2A2E">${b}</text>`;
  const papier = pfad('M180,280 H900 V1540 L855,1510 L810,1540 L765,1510 L720,1540 L675,1510 L630,1540 L585,1510 L540,1540 L495,1510 L450,1540 L405,1510 L360,1540 L315,1510 L270,1540 L225,1510 L180,1540Z', '#FFFDF4') + text(250, 410, 'RECHNUNG', 82, '#D8402E') + strich('M250,450H830', '#D9CDBA', 5) + zeile(540, 'Glückwünsche', '4 ×') + zeile(630, 'Kommst du mit?', '48 ×') + zeile(720, 'Leere Abende', 'viele') + strich('M250,1020H830', '#D9CDBA', 5) + text(250, 1110, 'Zu zahlen:', 48, '#3A2A2E') + text(830, 1110, 'Jahre', 62, '#D8402E', 'text-anchor="end"') + `<text x="250" y="1330" font-size="48" font-weight="600" fill="#3A2A2E">Datum:</text>` + strich('M440,1336H820', '#3A2A2E', 5, 'stroke-dasharray="4 16"');
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#rw)"/>${licht('rl', 540, 800, 820, 900)}${gruppe(`translate(0,${y0}) rotate(${-2 + .8 * Math.sin(t * 1.4)} 540 900)`, papier + (d > 0 ? gruppe(`translate(630,1316) scale(${2 - plopp(d)})`, `<ellipse rx="230" ry="80" fill="none" stroke="#FF5A45" stroke-width="12" opacity="${weich(0, .12, d)}"/>`) : ''))}` };
};

// Dein Handy: Chatliste, ganz unten liegt er
SZENEN.liste = (t, c) => {
  kontur('#EFE6F5'); const s = ab(c, 'scrollt'), e = 1 - Math.pow(1 - Math.min(1, Math.max(0, s) / 2), 3), N = 17, H = 128, y0 = misch(446, 1230 - (N - 1) * H, e), l = ab(c, 'loesch'), zieh = 210 * weich(0, .35, l) * (1 - weich(.85, 1.25, l)), tipp = ab(c, 'liest'), nah = weich(0, .3, tipp) * (1 - weich(.6, .9, tipp));
  const defs = telefonDefs + verlauf('lw', [[0, '#1A1230'], [.6, '#3A1F4E'], [1, '#5B2C55']]) + schein('ls', '#B79BFF', .6) + schein('lg', '#FFB53D', .8), F = ['#F0A63C', '#5DB4FF', '#F7A8C0', '#8CCB74', '#C7A0FF']; let zeilen = '';
  for (let i = 0; i < N; i++) { const y = y0 + i * H, z = i === N - 1; if (y < 280 || y > 1560) continue; const x = z ? -zieh : 0;
    if (z) zeilen += kasten(236, y, 608, H, 0, '#E8402E', 0) + `<text x="752" y="${y + 76}" ${mitte} font-size="34" font-weight="800" fill="#fff">Löschen</text>`;
    zeilen += gruppe(`translate(${x},0)`, kasten(236, y, 608, H, 0, z ? '#343A66' : '#20264A', 0) + kreis(306, y + 64, 40, z ? '#5A6090' : F[i % 5], 0) + (z ? verwischt(370, y + 30, 250, 32, '#C9CEF5') + verwischt(370, y + 76, 330, 20) + text(818, y + 60, '2021', 26, '#C9CEF5', 'text-anchor="end"') : kasten(370, y + 34, 130 + zufall(i) * 130, 26, 13, '#E9E9FA', 0) + kasten(370, y + 76, 200 + zufall(i * 3) * 190, 18, 9, '#6A72A8', 0) + (i < 3 ? kreis(800, y + 64, 18, '#4FA8FF', 0) : '')) + `<path d="M370,${y + H - 2}H844" stroke="#fff" opacity=".1" stroke-width="3"/>`); }
  const gl = e > .98 ? licht('lg', 540, 1294, 420, 130 + 14 * Math.sin(t * 5)) : '';
  const r = l > 0 ? [-30 - zieh, -110] : nah > 0 ? [-90 * nah, -100 * nah] : s > 0 && s < 1.9 ? [-40, -40 - 170 * ((s * 2.6) % 1)] : [6, 6];
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#lw)"/>${licht('ls', 540, 840, 900, 1000)}${telefon(zeilen + `<g opacity=".35">${gl}</g>`, { r, kopfz: form('M236,428 V304 Q236,246 294,246 H786 Q844,246 844,304 V428Z', '#1C2140') + text(280, 390, 'Chats', 62, '#fff') })}` };
};

// Der Chat zieht von Handy zu Handy mit um
SZENEN.umzug = (t, c) => {
  kontur('#EFE6F5'); const z = seit(c, 'zieht'), p = Math.min(2, Math.max(0, z / .75)), i = Math.min(1, Math.floor(p)), q = p >= 2 ? 1 : p - i, X = [150, 448, 832], H = [480, 600, 740], defs = verlauf('uw', [[0, '#1A1230'], [1, '#5B2C55']]) + schein('ul', '#FFB53D', .85) + verlauf('ud', [[0, '#2C3464'], [1, '#1C2140']]);
  const ph = X.map((x, j) => { const h = H[j], w = h * .5, y = 1560 - h; return gruppe('', oval(x, 1568, w * .7, 18, '#05060C', 'opacity=".5"') + kasten(x - w / 2, y, w, h, j ? 30 : 18, '#0B0D1A') + kasten(x - w / 2 + 12, y + (j ? 14 : 34), w - 24, h - (j ? 28 : 100), j ? 20 : 6, 'url(#ud)', 0) + (j ? '' : kreis(x, 1560 - 34, 18, '#3D4676', 0)) + text(x, y - 32, ['Handy 1', 'Handy 2', 'Handy 3'][j], 40, '#E9E1F5', mitte)); }).join('');
  const zx = misch(X[i], X[i + 1], weich(0, 1, q)), y0 = 1560 - H[i] / 2, y1 = 1560 - H[i + 1] / 2, zy = misch(y0, y1, q) - 420 * Math.sin(Math.PI * q);
  const chat = licht('ul', zx, zy, 170) + kasten(zx - 74, zy - 46, 148, 92, 30, '#FFB53D') + form(`M${zx - 40},${zy + 42} l0,34 l40,-34Z`, '#FFB53D') + [-34, 0, 34].map(d => kreis(zx + d, zy, 10, '#3A1F4E', 0)).join('');
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#uw)"/>${punkteHimmel(24, 900, 4)}${ph}${chat}` };
};

// Erkenntnis: Beide halten ein Seil, an dem niemand mehr ist
SZENEN.seile = (t, c) => {
  kontur('#F2E3D0'); const l = weich(0, .8, ab(c, 'los')), defs = verlauf('sw', [[0, '#1D1B40'], [.6, '#5A2F58'], [1, '#B5604F']]) + verlauf('sb', [[0, '#5A2F48'], [1, '#22141F']]) + schein('sl', '#FFD98F', .75);
  const arm = { p: [[-8, -350], [20, -200], [190, -230]], w: 74 }, hy = 1650 - 580 * 1.05, lx = 250 + 205 * 1.05, rx = 830 - 205 * 1.05;
  const seil = (x, r) => { const s = r ? -1 : 1, ex = misch(540, x + s * 16, l), ey = misch(hy + 10, 1660, l), mx = x + s * misch(40, 14, l), my = misch(hy + 16, 1400, l), d = `M${x - s * 40},${hy} Q${mx},${my} ${ex},${ey}` + (l > .5 ? ` q${-s * 46},30 ${-s * 90},-2` : ''); return strich(d, K, 24) + strich(d, '#E2B98C', 15) + strich(d, '#A97B4F', 15, 'stroke-dasharray="3 22"') + (l > .5 ? strich(`M${ex - s * 90},${ey - 4} l${-s * 34},-20 M${ex - s * 90},${ey - 4} l${-s * 40},2 M${ex - s * 90},${ey - 4} l${-s * 32},22`, '#E2B98C', 7) : ''); };
  const er = person({ ...ER, x: 250, y: 1650, s: 1.05, lehne: -5 * (1 - l), nick: misch(2, 14, l), auge: blinzelt(t) ? 'zu' : 'offen', blick: 2, braue: 'sorge', mund: 'ernst', armVorn: arm });
  const du = person({ haut: TON.braun, haar: 'kappe', haarfarbe: '#5B6BA8', top: '#5B6BA8', topD: '#434F85', kragen: '#434F85', hose: '#26304E', hoseD: '#1B2340', schuh: '#F0E8DA', x: 830, y: 1650, s: 1.05, dir: -1, lehne: -5 * (1 - l), nick: misch(2, 14, l), auge: blinzelt(t, 1) ? 'zu' : 'offen', blick: 2, braue: 'sorge', mund: 'ernst', armVorn: arm });
  return { defs, bild: `<rect width="1080" height="1920" fill="url(#sw)"/>${punkteHimmel(26, 700, 8)}${licht('sl', 540, 700, 620, 720)}<rect y="1560" width="1080" height="360" fill="url(#sb)"/><path d="M0,1560H1080" stroke="${K}" stroke-width="5"/>${oval(260, 1654, 200, 22, '#05060C', 'opacity=".45"')}${oval(820, 1654, 200, 22, '#05060C', 'opacity=".45"')}${seil(lx, 0)}${seil(rx, 1)}${er}${du}` };
};
