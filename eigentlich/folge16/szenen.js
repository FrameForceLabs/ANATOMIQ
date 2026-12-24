// Folge 16 „Die Stimme am Gleis“. Der Bahnsteig ist das Leitbild; ihr Mann sitzt nur da, solange man ihn hört.
const ab = (c, k) => c[k] === undefined ? -1 : c[k], SZENEN = {};
const SIE = { haut: TON.blass, haar: 'lang', haarfarbe: '#C9C2BE', top: '#A8384A', topD: '#7E2636', kragen: '#E8D9C0', hose: '#33406B', hoseD: '#26305A', schuh: '#3A2A30' };
const ERM = { haut: TON.blass, haar: 'kurz', haarfarbe: '#E4E0DC', top: '#4A6A8A', topD: '#35506C', kragen: '#F0E8DA', hose: '#4A4650', hoseD: '#36333C', schuh: '#2A2028' };
const DU = { haut: TON.hell, haar: 'junge', haarfarbe: '#5A3A28', top: '#4FA37A', topD: '#377A5A', kragen: '#377A5A', hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA' };
const S = '#171B33';
const zugbild = (x, tuer, t) => gruppe(`translate(${x},0)`, kasten(-260, 400, 1700, 850, 70, '#E4E6EC') + kasten(-260, 1010, 1700, 120, 0, '#C8404A') + [-190, 130, 780, 1100].map((q, i) => kasten(q, 520, 260, 330, 34, '#FFE9B8') + form(`M${q + 60},850 C${q + 60},760 ${q + 90},730 ${q + 130},730 C${q + 170},730 ${q + 200},760 ${q + 200},850Z`, '#6A5A70') + kreis(q + 130, 690, 40, '#6A5A70', 0)).join('')
  + kasten(430, 480, 310, 770, 10, '#FFE9B8') + kasten(430 - 140 * tuer, 480, 155, 770, 10, '#D3D6DE') + kasten(585 + 140 * tuer, 480, 155, 770, 10, '#D3D6DE'));
// zug: Einfahrt, weg: Abfahrt, tuer: Türen; sagt: Ansage (von ihm), fremd: Ansage der Fremden; er: Mann erscheint, erweg: verschwindet
SZENEN.gleis = (t, c) => {
  const m = c.frage ? { mono: S, kragen: '' } : {}; kontur(c.frage ? S : '#2A2036');
  const an = ab(c, 'zug') < 0 ? 0 : 1 - Math.pow(1 - Math.min(1, c.zug / 1.2), 3), w = ab(c, 'weg') < 0 ? 0 : Math.pow(Math.min(1, c.weg / 1.6), 2), da = c.zug === undefined && !c.steht ? 0 : 1, zx = (c.steht ? 0 : -1750 * (1 - an)) + 1900 * w, tu = weich(0, .4, ab(c, 'tuer')) * (1 - weich(-.5, 0, ab(c, 'weg')));
  const g = c.er === undefined ? 0 : weich(0, .8, c.er) * (1 - weich(0, 1.2, ab(c, 'erweg'))), froh = g > .4, spricht = ab(c, 'sagt') > 0 || ab(c, 'fremd') > 0, wort = c.fremd !== undefined ? c.fremd : ab(c, 'sagt');
  const wand = `<rect width="1080" height="1920" fill="url(#gw)"/>${[...Array(7)].map((_, i) => `<path d="M0,${470 + i * 110}H1080" stroke="${c.frage ? '#2A2A50' : '#B9C4B4'}" stroke-width="4" opacity=".6"/>`).join('')}${kasten(370, 402, 380, 104, 14, c.frage ? S : '#2F5A8A')}${c.frage ? '' : text(560, 476, 'LONDON', 60, '#fff', mitte)}<rect y="1130" width="1080" height="120" fill="#23202C"/>`;
  const box = gruppe('translate(960,430)', kasten(-90, -60, 180, 120, 22, c.frage ? S : '#4A5260') + [-40, 0, 40].map(q => strich(`M${q},-30V30`, c.frage ? S : '#9AA4B4', 10)).join('')) + (spricht ? wellen(t, 890, 440, 3, 40, c.fremd !== undefined ? '#9FC4E8' : '#FFD27A', 130, 230) : '');
  const steig = `<rect y="1245" width="1080" height="675" fill="${c.frage ? S : '#8E8A94'}"/>${c.frage ? '' : kasten(-10, 1262, 1100, 26, 0, '#F2C94A', 0)}`;
  const bank = kasten(150, 1204, 790, 44, 12, c.frage ? S : '#8A5A38') + [210, 850].map(q => kasten(q, 1240, 34, 280, 6, c.frage ? S : '#5A3A28')).join('');
  const sie = person({ ...SIE, ...m, x: 290, y: 1512, s: .94, bein: SITZ, nick: c.traurig ? 20 : froh ? -4 : 4, lehne: froh ? 3 : 0, auge: blinzelt(t) || (froh && c.sagt !== undefined && t % 2.4 < .9) ? 'zu' : c.traurig ? 'muede' : 'offen', braue: c.traurig || c.fremd !== undefined ? 'sorge' : '', mund: froh ? 'laecheln' : c.traurig ? 'traurig' : 'ernst', traene: c.traurig ? .2 + (t * .5) % 1 : 0, armVorn: c.frage ? { p: [[-8, -350], [90, -250], [200, -330]], w: 72, extra: kasten(196, -760, 50, 100, 10, '#FFE27A', 0) } : HALTUNG.ruht });
  const er = g > .01 ? `<g opacity="${(c.geist || .72) * g}">${person({ ...ERM, x: 800, y: 1512, s: .98, dir: -1, bein: SITZ, nick: 2, auge: blinzelt(t, 1) ? 'zu' : 'offen', mund: redet(t, ab(c, 'sagt') > 0 && c.sagt < 1.4) ? 'auf' : 'laecheln', armVorn: HALTUNG.ruht })}</g>` + licht('gl', 740, 900, 460, 700) : '';
  return { defs: verlauf('gw', c.frage ? [[0, '#4A3E78'], [1, '#E89A7A']] : c.kalt ? [[0, '#A9B8C4'], [1, '#C9D0D2']] : [[0, '#E6E2CC'], [1, '#D3D8C6']]) + schein('gl', '#FFD98A', .5 * g), bild: wand + (da ? zugbild(zx, tu, t) : '') + (c.nurzug ? '' : box) + steig + bank + er + sie
    + (wort > 0 ? sprech(wort, { x: 330, y: 395, w: 460, z: ['Mind the gap.'], tx: 740, gr: 60, f: c.fremd !== undefined ? '#CFE2F4' : '#FFF3DF' }) : '') };
};
// Friedhof: die anderen
SZENEN.grab = (t, c) => {
  kontur('#2A2036'); const stein = (x, y, s, f) => gruppe(`translate(${x},${y}) scale(${s})`, pfad('M-110,0 V-230 C-110,-330 110,-330 110,-230 V0Z', f) + strich('M-50,-220H50 M-60,-170H60 M-40,-120H40', '#8A8F96', 12));
  return { defs: verlauf('gh', [[0, '#B9CFD8'], [1, '#EDE6CC']]) + schein('gs', '#fff', .8), bild: `<rect width="1080" height="1920" fill="url(#gh)"/>${licht('gs', 300, 420, 500)}${form('M0,1050 C300,960 700,1060 1080,980 V1920 H0Z', '#8FB07A')}${form('M0,1480 H1080 V1920 H0Z', '#7A9A68')}${baum({ x: 900, y: 1100, h: 520, r: 150, dick: 40, t })}${stein(640, 1240, .7, '#B9BEC6')}${stein(860, 1320, .8, '#B9BEC6')}${stein(690, 1540, 1.3, '#C9CED4')}${person({ haut: TON.braun, haar: 'kurz', haarfarbe: '#2A2024', top: '#3A3A4A', topD: '#2A2A38', kragen: '#2A2A38', hose: '#33333F', hoseD: '#26262F', schuh: '#1E1C24', x: 270, y: 1540, s: .97, nick: 20, auge: 'muede', mund: 'ernst', armVorn: { p: [[-8, -350], [60, -220], [180, -230]], w: 72, extra: gruppe('translate(210,-590)', strich('M0,40V-60 M-10,30L-40,-50 M10,30L44,-46', '#4F8A4A', 10) + kreis(0, -80, 30, '#E8483E') + kreis(-46, -66, 26, '#FFC94A') + kreis(50, -62, 26, '#F29ABF')) } })}` };
};
// Brief schreiben
SZENEN.brief = (t, c) => {
  kontur('#2A2036'); const n = Math.min(5, ab(c, 'schreibt') * 2.4), Z = [560, 640, 720, 1000, 1080];
  const i = Math.min(4, Math.floor(Math.max(0, n))), u = Math.max(0, Math.min(1, n - i)), hx = 280 + 480 * u + 8 * Math.sin(t * 26), hy = Z[i];
  return { defs: verlauf('bt', [[0, '#8A5A3C'], [1, '#5E3A28']]) + schein('bl', '#FFE2A8', .8), bild: `<rect width="1080" height="1920" fill="url(#bt)"/>${licht('bl', 520, 700, 720)}${gruppe('rotate(-3 540 900)', kasten(180, 340, 720, 1080, 10, '#FFFBEC') + text(250, 460, 'Liebe U-Bahn,', 62, '#3A3050') + Z.map((y, k) => k > n ? '' : strich(`M260,${y} q30,-22 60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0`, '#4A5A9A', 9, `stroke-dasharray="${k < i ? 900 : 560 * u} 900"`)).join('') + glied([[1120, 1700], [hx + 170, hy + 230]], 150, SIE.top) + glied([[hx + 210, hy + 280], [hx + 80, hy + 90]], 84, SIE.haut.f) + strich(`M${hx},${hy} L${hx + 120},${hy - 190}`, K, 32) + strich(`M${hx},${hy} L${hx + 120},${hy - 190}`, '#E8A83E', 22) + pfad(`M${hx + 10},${hy + 60} C${hx - 10},${hy - 20} ${hx + 60},${hy - 70} ${hx + 120},${hy - 10} C${hx + 160},${hy + 60} ${hx + 110},${hy + 130} ${hx + 50},${hy + 120}Z`, SIE.haut.f))}` };
};
// Archiv: Regale voller Bänder, eine Lampe sucht
SZENEN.archiv = (t, c) => {
  kontur('#E8DCC8', 4); const f = weich(.7, 1.3, ab(c, 'los')), x = misch(300 + 260 * Math.sin(t * 2.4), 540, f), y = misch(640 + 200 * Math.cos(t * 1.7), 640, f), zieh = 70 * f;
  const regal = [360, 640, 1120, 1400].map((ry, r) => [...Array(8)].map((_, i) => { const ziel = r === 1 && i === 4; return ziel ? '' : kasten(40 + i * 128, ry - 200, 112, 200, 8, ['#6A4A5A', '#4A5A7A', '#7A6040', '#4A6A5A'][(i * 3 + r) % 4]) + kasten(58 + i * 128, ry - 160, 76, 60, 4, '#CFC4AE', 0); }).join('') + kasten(-10, ry, 1100, 30, 0, '#8A6A4A')).join('');
  return { defs: `<radialGradient id="ta" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="620"><stop offset="0" stop-color="#0B0D1E" stop-opacity="0"/><stop offset=".35" stop-color="#0B0D1E" stop-opacity=".25"/><stop offset=".8" stop-color="#0B0D1E" stop-opacity=".88"/></radialGradient>` + schein('tg', '#FFE29A', .5), bild: `<rect width="1080" height="1920" fill="#2A2438"/>${regal}${gruppe(`translate(${608},${540 + zieh * .2}) scale(${1 + .5 * f})`, kasten(-56, -100, 112, 200, 8, '#D8A03A') + kasten(-44, -70, 88, 90, 4, '#FFF6DC', 0) + text(0, -34, 'MIND', 27, '#2A2036', mitte) + text(0, 0, 'THE GAP', 21, '#2A2036', mitte) + kreis(-22, 60, 20, '#2A2036') + kreis(22, 60, 20, '#2A2036'))}<rect width="1080" height="1920" fill="url(#ta)"/>${licht('tg', x, y, 340)}` };
};
// Handy mit der alten Sprachnachricht; spielt = läuft, alt = Datum erscheint
SZENEN.nachricht = (t, c) => {
  kontur('#0B0D1A'); const u = ab(c, 'spielt'), p = Math.max(0, Math.min(1, u / 2.2)), y = 560;
  const innen = kasten(262, y, 520, 176, 40, '#3D4676', 0) + kreis(330, y + 88, 42, '#fff', 0) + (u > 0 && u < 2.4 ? kasten(314, y + 68, 11, 40, 3, '#3D4676', 0) + kasten(335, y + 68, 11, 40, 3, '#3D4676', 0) : form(`M318,${y + 64} l34,24 l-34,24Z`, '#3D4676')) + [...Array(26)].map((_, i) => { const h = 16 + 84 * zufall(i * 3 + 1) * (u > 0 && Math.abs(i / 26 - p) < .1 ? 1.25 : 1); return kasten(396 + i * 14, y + 82 - h / 2, 8, h, 4, i / 26 < p ? '#FFB53D' : '#A9B2E8', 0); }).join('') + text(396, y + 158, '0:11', 32, '#C9CEF5')
    + datumChip(470, 'März') + (ab(c, 'alt') > 0 ? ploppen(c.alt, 540, 1080, kasten(300, 1010, 480, 120, 34, '#0F1330', 0) + text(540, 1088, 'Nicht zurückgerufen', 42, '#FF8A7A', mitte)) : '');
  return { defs: telefonDefs + verlauf('nh', [[0, '#2A2454'], [1, '#141230']]) + schein('ng', '#8A7AFF', .55), bild: `<rect width="1080" height="1920" fill="url(#nh)"/>${licht('ng', 540, 760, 760)}${telefon(innen, { kopfz: chatKopf('Papa', 'Sprachnachricht', '#7CC0A0'), r: [u > 0 && u < .3 ? -30 : 6, 6] })}` };
};
// Die kleinen Sätze
SZENEN.klein = (t, c) => {
  kontur('#E9DCF4'); const B = [['Zieh dich warm an.', 80, 330, 560, 0], ['Hast du gegessen?', 480, 470, 520, .9], ['Schreib, wenn du da bist.', 200, 1010, 690, 1.9]];
  const z = zimmer({ oben: '#2A2450', unten: '#5A3E68', boden: '#3A2A4A', by: 1700, l: [420, 1300, 620], lf: '#FFB86A', la: .5 });
  return { defs: z.defs, bild: z.bild + person({ ...DU, x: 470, y: 2010, s: .98, nick: 14, auge: 'zu', braue: 'sorge', mund: 'laecheln', armVorn: ohrhandy }).replace('<g ', '<g opacity="1" ') + B.map(([s, x, y, w, d], i) => gruppe(`translate(0,${8 * Math.sin(t * 1.4 + i)})`, sprech(ab(c, 'los') - d, { x, y: i === 2 ? 640 : y, w, z: [s], gr: 50, f: '#FFE9C4', tx: x + w * .5 }))).join('') };
};
