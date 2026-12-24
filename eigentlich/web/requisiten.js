// Gemeinsame Requisiten der Folgen: Handy mit zwei Händen, Schilder, Hände, Uhr. Lädt nach figuren.js.
const TON = { hell: { f: '#E3A67E', d: '#C98863' }, blass: { f: '#F0BC98', d: '#D69A78' }, braun: { f: '#A86F4C', d: '#8A5638' } };
const punkteHimmel = (n, h, s = 1) => [...Array(n)].map((_, i) => `<circle cx="${zufall(i + s) * 1080}" cy="${zufall(i * 3 + s) * h}" r="${1.5 + zufall(i * 7) * 2.6}" fill="#fff" opacity="${.2 + zufall(i * 5) * .4}"/>`).join('');
const text = (x, y, z, gr, f, o = '') => `<text x="${x}" y="${y}" font-size="${gr}" font-weight="800" fill="${f}" ${o}>${z}</text>`;
const mitte = 'text-anchor="middle"';
// Handy in zwei Händen. innen = SVG im Bildschirm (x 236–844, y 246–1536); r, l = Versatz der Daumen; kopfz = Kopfzeile
const telefonDefs = verlauf('tdisp', [[0, '#1C2140'], [1, '#262C54']]) + '<clipPath id="tclip"><rect x="236" y="246" width="608" height="1290" rx="58"/></clipPath><clipPath id="tchat"><rect x="236" y="430" width="608" height="1106"/></clipPath>';
function telefon(innen, { r = [6, 6], l = [6, 6], kopfz = '', haut = '#E3A67E', hd = '#C98863' } = {}) {
  const ballen = 'M700,1960 C690,1800 760,1690 850,1620 C880,1540 960,1500 1010,1560 C1080,1660 1090,1820 1080,1960Z';
  const hand = ([dx, dy]) => { const dp = [[960, 1650], [900 + dx * .4, 1530 + dy * .4], [820 + dx, 1470 + dy]]; return pfad(ballen, haut) + glied(dp, 92, haut) + form(ballen, haut) + strich(punkte(dp), haut, 92) + gruppe(`translate(${806 + dx},${1458 + dy}) rotate(38)`, kasten(-26, -22, 48, 38, 18, '#F6CDB2', 0)) + strich('M868,1640 C900,1620 930,1624 950,1650', hd, 6); };
  const schirm = kasten(216, 226, 648, 1330, 74, '#0B0D1A') + kasten(236, 246, 608, 1290, 58, 'url(#tdisp)', 0) + `<g clip-path="url(#tclip)">${innen}</g>` + kopfz + kasten(466, 268, 148, 34, 17, '#0B0D1A', 0);
  return gruppe('rotate(-3 540 960)', schirm + hand(r) + gruppe('translate(1080,0) scale(-1,1)', hand(l)));
}
const chatKopf = (name, zeile, f = '#F0A63C') => form('M236,428 V304 Q236,246 294,246 H786 Q844,246 844,304 V428Z', '#1C2140') + kreis(312, 366, 38, f, 0) + form('M280,384 C290,362 334,362 344,384 A38,38 0 0 1 280,384Z', '#8A4A1C') + kreis(312, 354, 15, '#8A4A1C', 0) + text(370, 361, name, 36, '#fff') + `<text x="370" y="396" font-size="24" font-weight="600" fill="#A9AEDB">${zeile}</text><path d="M236,428H844" stroke="#fff" opacity=".12" stroke-width="3"/>`;
const chatBlase = (y, z, meine, w, u = 9, gr = 36) => { const x = meine ? 818 - w : 262; return ploppen(u, meine ? 810 : 280, y + 94, kasten(x, y, w, 94, 32, meine ? '#4FA8FF' : '#3D4676', 0) + `<text x="${x + w / 2}" y="${y + 60}" ${mitte} font-size="${gr}" font-weight="600" fill="#fff">${z}</text>`); };
const datumChip = (y, z) => kasten(466, y, 148, 46, 23, '#0F1330', 0) + text(540, y + 33, z, 28, '#C9CEF5', mitte);
const daumen = (x, y, s = 1) => gruppe(`translate(${x},${y}) scale(${s})`, kasten(-40, -6, 22, 54, 5, '#E09A2E', 0) + form('M-12,46 V-6 L12,-50 C30,-50 30,-28 22,-8 H46 C58,-8 58,8 48,12 C56,20 50,30 44,30 C46,42 38,48 30,48Z', '#FFC94A'));
// Schild für den Fachbegriff, eine oder zwei Zeilen
const schild = (u, y, zeilen, gr = 74, w = 900) => ploppen(u, 540, y + 60, kasten(540 - w / 2, y, w, 60 + zeilen.length * gr * 1.15, 22, '#FFF3DF') + zeilen.map((z, i) => text(540, y + gr + 14 + i * gr * 1.15, z, gr, '#3A1F4E', mitte)).join(''));
// Faust, die etwas Senkrechtes hält; Arm kommt von (ax, ay)
const faust = (x, y, ax, ay, haut, aermel, w = 120) => glied([[ax, ay], [misch(ax, x, .62), misch(ay, y, .62)]], w + 26, aermel) + glied([[misch(ax, x, .58), misch(ay, y, .58)], [x + 34, y + 6]], w - 26, haut.f) + kasten(x - 62, y - 66, 128, 132, 46, haut.f) + strich(`M${x - 58},${y - 22}h70 M${x - 60},${y + 14}h70 M${x - 54},${y + 46}h60`, haut.d, 7);
const zifferblatt = (x, y, r, std, min, sek, f = '#FFF9EA', z = '#2A2036') => kreis(x, y, r, f) + [...Array(12)].map((_, i) => gruppe(`translate(${x},${y}) rotate(${i * 30})`, kasten(-r * .022, -r * .9, r * .044, i % 3 ? r * .09 : r * .16, 3, z, 0))).join('')
  + gruppe(`translate(${x},${y})`, gruppe(`rotate(${std})`, strich(`M0,${r * .08}V${-r * .48}`, z, r * .085)) + gruppe(`rotate(${min})`, strich(`M0,${r * .1}V${-r * .74}`, z, r * .055)) + (sek === undefined ? '' : gruppe(`rotate(${sek})`, strich(`M0,${r * .16}V${-r * .8}`, '#E8402E', r * .026))) + `<circle r="${r * .07}" fill="#E8402E"/>`);
// verwischter Name: jeder soll seinen eigenen einsetzen
const verwischt = (x, y, w, h, f = '#8F96C8') => [0, 1, 2].map(i => kasten(x + i * w * .05, y - i * 3, w * (1 - i * .1), h, h / 2, f, 0, `opacity="${.34 - i * .06}"`)).join('');
