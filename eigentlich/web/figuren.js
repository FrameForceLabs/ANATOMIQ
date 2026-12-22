// Zeichenbausteine für den Account „Eigentlich“: flache Figuren mit dünner Kontur, Licht und Untertitel.
// Alles sind reine Funktionen, die SVG-Text liefern. Blickrichtung ist immer rechts; dir: -1 spiegelt.
let K = '#F2E3D0', KW = 5;                                   // Konturfarbe und -breite der laufenden Szene
const kontur = (farbe, breite = 5) => { K = farbe; KW = breite; };
const pfad = (d, f, x = '') => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${KW}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const form = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const strich = (d, f, w, x = '') => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const kreis = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o ? `stroke="${K}" stroke-width="${KW}"` : ''}/>`;
const oval = (x, y, a, b, f, x2 = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${x2}/>`;
const kasten = (x, y, w, h, r, f, o = 1, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o ? `stroke="${K}" stroke-width="${KW}"` : ''} ${x2}/>`;
const gruppe = (tr, inhalt, x = '') => `<g transform="${tr}" ${x}>${inhalt}</g>`;
const punkte = p => 'M' + p.map(q => q.join(',')).join('L');
// Arm oder Bein: dicke Linie mit Kontur, an den Gelenken rund
const glied = (p, w, f) => strich(punkte(p), K, w + 2 * KW) + strich(punkte(p), f, w);
const verlauf = (id, stufen, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stufen.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" ${a === undefined ? '' : `stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
const schein = (id, c, a = 1) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset=".35" stop-color="${c}" stop-opacity="${a * .42}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const licht = (id, x, y, a, b = a) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#${id})"/>`;
const zufall = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

// Bewegung: weicher Übergang, Aufploppen, Blinzeln, Sprechen
const weich = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const misch = (a, b, u) => a + (b - a) * u;
const plopp = x => x <= 0 ? 0 : x > .6 ? 1 : 1 - Math.exp(-9 * x) * Math.cos(15 * x);
const blinzelt = (t, n = 0) => (t + 1 + n * 1.7) % 3.1 < .12;
const redet = (t, an) => an && Math.sin(t * 21) + Math.sin(t * 13.3) > -.2;
const ploppen = (x, cx, cy, inhalt) => x <= 0 ? '' : gruppe(`translate(${cx},${cy}) scale(${plopp(x)}) translate(${-cx},${-cy})`, inhalt);
// seit(c, 'name') = Sekunden seit einem Ereignis im Text (negativ: kommt noch); ohne Angabe schon lange vorbei
const seit = (c, k) => c && c[k] !== undefined ? c[k] : 9;

const HAAR = {
  kurz: 'M-108,-128 C-122,-215 -60,-262 14,-258 C62,-257 100,-236 106,-196 C84,-186 66,-190 50,-198 C34,-176 20,-172 4,-172 L-4,-128 C-10,-112 -26,-112 -34,-126 C-46,-138 -56,-120 -50,-96 C-60,-70 -72,-52 -84,-44 C-100,-68 -106,-98 -108,-128Z',
  junge: 'M-106,-120 C-128,-214 -66,-262 -10,-256 L2,-284 L22,-256 C70,-256 104,-232 108,-190 C92,-176 78,-186 62,-196 C50,-172 24,-166 2,-170 C-2,-146 -12,-130 -30,-130 C-46,-130 -54,-116 -52,-92 C-62,-74 -72,-60 -82,-54 C-98,-74 -104,-98 -106,-120Z',
  lang: 'M96,-196 C100,-246 48,-270 -6,-266 C-90,-262 -136,-206 -136,-122 C-136,-40 -150,30 -128,84 C-96,104 -40,98 -18,78 C-34,30 -44,-20 -36,-72 C-30,-118 -8,-160 30,-184 C54,-198 78,-200 96,-196Z',
  kappe: 'M-110,-140 C-116,-222 -60,-264 6,-262 C66,-262 104,-230 108,-184 L172,-176 C182,-172 180,-158 168,-158 L-104,-140Z',
};
// Kopf im Profil, Ursprung = Halsansatz
function kopf(o) {
  const h = o.haut, m = o.mono, H = 'M-52,14 C-92,-24 -112,-86 -106,-134 C-98,-208 -44,-242 10,-240 C66,-238 100,-206 102,-160 C102,-142 104,-128 112,-114 L134,-82 C137,-74 130,-69 114,-69 L112,-58 C119,-54 119,-47 109,-43 C117,-38 116,-30 107,-25 C108,2 88,18 58,18 C40,18 28,16 18,26 Z';
  if (m) return form(H, m) + (o.haar ? form(HAAR[o.haar], m) : '');
  const mund = { ernst: strich('M108,-42 C98,-44 88,-42 80,-38', '#4A1F1A', 5), auf: oval(98, -42, 13, 11, '#4A1512'), traurig: strich('M108,-38 C98,-48 88,-46 82,-36', '#4A1F1A', 5), laecheln: strich('M108,-46 C100,-34 86,-34 76,-42', '#4A1F1A', 5) }[o.mund || 'ernst'];
  const zu = o.auge === 'zu', auge = zu ? strich('M54,-118 C64,-108 78,-108 88,-116', '#2A1512', 6)
    : oval(72, -118, 17, o.auge === 'muede' ? 13 : 19, '#FFF9F0') + oval(79 + (o.blick || 0), -116, 9.5, 11, '#2A1512') + oval(82 + (o.blick || 0), -121, 3, 3, '#fff') + (o.auge === 'muede' ? form('M50,-120 C56,-142 90,-142 94,-120 Z', h.d) : '') + strich('M53,-124 C62,-140 84,-140 92,-124', '#2A1512', 5);
  const braue = strich(o.braue === 'sorge' ? 'M44,-152 C60,-168 80,-172 94,-162' : o.braue === 'streng' ? 'M46,-164 C62,-164 80,-156 96,-146' : 'M46,-158 C60,-168 80,-168 96,-156', o.haarfarbe, 9);
  return pfad(H, h.g || h.f) + (o.wange ? oval(62, -72, 26, 17, o.wange, 'opacity=".55"') : oval(62, -74, 22, 14, '#E8705A', 'opacity=".2"'))
    + (o.haar === 'lang' ? '' : pfad('M-34,-124 C-50,-124 -54,-84 -36,-76 C-20,-74 -12,-94 -14,-108 C-16,-120 -24,-124 -34,-124Z', h.f) + strich('M-34,-108 C-40,-100 -36,-90 -28,-90', h.d, 5))
    + auge + braue + mund + (o.traene ? form(`M74,${-92 + o.traene * 30} c-9,14 -10,24 0,26 c10,-2 9,-12 0,-26Z`, '#BFE6FF') + strich(`M74,-98 L74,${-92 + o.traene * 30}`, '#BFE6FF', 4, 'opacity=".6"') : '')
    + (o.haar ? pfad(HAAR[o.haar], o.haarfarbe) : '') + (o.extra || '');
}
// Ganze Figur im Profil. Ursprung = Boden zwischen den Füßen, Höhe bei s=1 rund 1010.
function person(o) {
  const L = o.beine || 350, T = 420, my = -(L + T), m = o.mono, k = o.kopfgroesse || 1, h = o.haut || {}, W = o.breite || 1;
  const fuss = (x, f) => (m ? form : pfad)(`M${x - 50},0 C${x - 56},-46 ${x - 40},-58 ${x - 6},-56 L${x + 30},-52 C${x + 70},-44 ${x + 94},-28 ${x + 94},0Z`, f);
  const g = (p, w, f) => m ? strich(punkte(p), m, w + 2 * KW) : glied(p, w, f);
  const oben = ([x, y]) => [x, y - L];                        // Armpunkte sind relativ zur Hüfte
  const arm = (a, f) => { if (!a) return ''; const p = a.p.map(oben), e = p[p.length - 1], v = p[p.length - 2], w = Math.atan2(e[1] - v[1], e[0] - v[0]) * 180 / Math.PI;
    const hand = a.keineHand ? '' : m ? form(`M-34,-34 h40 a34,34 0 0 1 0,68 h-40Z`, m) : pfad('M-26,-30 C4,-40 44,-34 50,-6 C54,22 24,38 -26,30Z', h.f) + pfad('M-4,-24 C10,-52 36,-46 34,-28 C32,-14 18,-8 8,-6', h.f);
    return gruppe(`translate(${e}) rotate(${w}) ${a.kehr ? 'scale(1,-1)' : ''}`, hand) + g(p, a.w || 74, f) + (a.extra || ''); };
  const bein = o.bein || [[[24, -L - 6], [36, -L / 2], [26, -44]], [[-26, -L - 6], [-14, -L / 2], [-32, -44]]];
  // kurze Hose: Unterschenkel in Hautfarbe
  const beinT = (p, f) => o.kurzeHose && !m ? g(p, 78, h.f) + g([p[0], [p[1][0] - 2, p[1][1] - 26]], 96, f) : g(p, 92, f);
  const rumpf = `M-56,${my + 6} C-112,${my + 24} ${-126 * W},${my + 90} ${-128 * W},${my + 170} L${-116 * W},${-L - 4} Q${-114 * W},${-L + 34} -84,${-L + 34} L${86 * W},${-L + 34} Q${112 * W},${-L + 34} ${112 * W},${-L - 4} L${110 * W},${my + 180} C${110 * W},${my + 80} 92,${my + 16} 44,${my + 6}Z`;
  const inhalt = arm(o.armHinten, o.topD || o.top) + beinT(bein[0], o.hoseD || o.hose) + fuss(bein[0][2][0] + 6, m || o.schuh) + beinT(bein[1], o.hose) + fuss(bein[1][2][0] + 6, m || o.schuh)
    + (m ? form(rumpf, m) : pfad(rumpf, o.top) + (o.muster || '')) + g([[-6, my + 24], [2, my - 34]], 74, h.d)
    + (o.kragen ? pfad(`M-66,${my + 26} C-60,${my - 14} 40,${my - 16} 58,${my + 24} C30,${my + 48} -40,${my + 50} -66,${my + 26}Z`, o.kragen) : '')
    + gruppe(`translate(4,${my - 18}) rotate(${o.nick || 0}) scale(${k})`, kopf(o)) + arm(o.armVorn, o.aermel || o.top) + (o.vorn || '');
  return gruppe(`translate(${o.x},${o.y}) scale(${(o.dir || 1) * (o.s || 1)},${o.s || 1}) rotate(${o.lehne || 0})`, inhalt, o.attr || '');
}
const blase = (x, y, w, h, txt, sp, f = '#FBF4EA', c = '#1B1A22', gr = 40) => `<g><path d="M${x + sp[0]},${y + h - 4} l${sp[1]},${sp[2]} l${sp[3]},${-sp[2]}Z" fill="${f}"/>${kasten(x, y, w, h, h / 2.3, f, 0)}<text x="${x + w / 2}" y="${y + h / 2 + gr * .36}" font-size="${gr}" font-weight="600" text-anchor="middle" fill="${c}">${txt}</text></g>`;

const AKZENT = '#FFB53D';
// Untertitel Wort für Wort; das Signaturwort „Eigentlich“ leuchtet in der Akzentfarbe
function untertitel(w) {
  if (!w) return ''; const sig = /^eigentlich/i.test(w);
  return (sig ? licht('uGlow', 540, 868, 420, 150) : '') + `<text x="540" y="894" text-anchor="middle" font-size="${sig ? 108 : w.length > 15 ? Math.round(1260 / w.length) : 84}" font-weight="800" letter-spacing="-1" fill="${sig ? AKZENT : '#fff'}" stroke="#120E14" stroke-width="18" stroke-linejoin="round" paint-order="stroke">${w}</text>`;
}
const marke = () => `<text x="547" y="1668" text-anchor="middle" font-size="34" font-weight="600" letter-spacing="14" fill="#fff" opacity=".34">EIGENTLICH</text>`;
const rahmen = `<rect width="1080" height="1920" fill="url(#vig)"/>`;
const DEFS = `<radialGradient id="vig" cx=".5" cy=".46" r=".78"><stop offset=".55" stop-color="#05060C" stop-opacity="0"/><stop offset="1" stop-color="#05060C" stop-opacity=".58"/></radialGradient>` + schein('uGlow', AKZENT, .55);
// Ein fertiges Bild: Szene mit Kamera [x, y, zoom], darüber Rand, Schriftzug und Untertitel
function bild(id, t, c, kam, wort, frisch = 1) {
  const r = SZENEN[id](t, c || {}); let [x, y, z] = kam || [540, 960, 1]; z = Math.max(1, z);
  x = Math.max(540 / z, Math.min(1080 - 540 / z, x)); y = Math.max(960 / z, Math.min(1920 - 960 / z, y));
  return `<defs>${DEFS}${r.defs}</defs><g transform="translate(540,960) scale(${z}) translate(${-x},${-y})">${r.bild}</g>${rahmen}${r.vorn || ''}${marke()}${wort ? gruppe(`translate(540,868) scale(${frisch}) translate(-540,-868)`, untertitel(wort)) : ''}`;
}
