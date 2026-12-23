// Fertige Spiegelszenen (Beziehung, Kindheit, Alltag) ab Folge 39. Zeiten kommen als Zahl (Sekunden seit Beginn), Text mit | getrennt.
const zt = (c, k) => c[k] === undefined ? -1 : c[k];
const KL = (haut, haar, haarfarbe, top, topD, mehr = {}) => ({ haut, haar, haarfarbe, top, topD, kragen: topD, hose: '#33406B', hoseD: '#26305A', schuh: '#F0E8DA', ...mehr });
const LEUTE = {
  anna: KL(TON.hell, 'lang', '#6A3E2A', '#4FA37A', '#377A5A'), lea: KL(TON.blass, 'lang', '#D9A648', '#D8604E', '#A84436'), mira: KL(TON.braun, 'lang', '#2A2024', '#8A7AC0', '#6A5AA0'), jan: KL(TON.hell, 'junge', '#4A3028', '#5E8AB8', '#446A94'),
  tom: KL(TON.blass, 'junge', '#8A4A2A', '#7A6A58', '#5A4C3E'), sam: KL(TON.braun, 'junge', '#1C1820', '#E8B45A', '#C4903C'), mama: KL(TON.hell, 'lang', '#8A5A3A', '#7A6AA8', '#5A4C86', { hose: '#4A4460', hoseD: '#363148', schuh: '#D9D2C6' }),
  papa: KL(TON.hell, 'junge', '#3A2A24', '#5A6480', '#424B64', { hose: '#2E3448', hoseD: '#20263A', schuh: '#2A2430' }), chef: KL(TON.blass, 'kurz', '#8A8690', '#3A4668', '#28324E', { kragen: '#E9EEF8', hose: '#2E3448', hoseD: '#20263A', schuh: '#1C1820' }),
};
const kindVon = (p, top = '#E8B45A', topD = '#C4903C') => ({ ...p, top, topD, kragen: topD, kopfgroesse: 1.35, beine: 260 });
const RAUM = {
  warm: { oben: '#F0DDB8', unten: '#DDB98C', boden: '#9A6E4A' }, blau: { oben: '#C9DAE4', unten: '#E9E6DA', boden: '#8E96A8' }, abend: { oben: '#4A3A5E', unten: '#B87A6A', boden: '#4A3440', lf: '#FFD98A' }, nacht: { oben: '#1E2348', unten: '#4A4470', boden: '#2A2744', lf: '#A9B8F0', la: .4 },
  gruen: { oben: '#BFE3EE', unten: '#F2EBC8', boden: '#9CC47A', lf: '#fff' }, grau: { oben: '#8A8AA0', unten: '#C9B8A8', boden: '#6A5248', la: .5 }, rosa: { oben: '#F2D6D0', unten: '#E8C0A8', boden: '#A87460' }, tafel: { oben: '#D9E4D0', unten: '#EFE6CC', boden: '#A8825E' },
};
const lampe = f => strich('M540,0V390', '#2A2036', 9) + pfad('M425,470 C435,385 645,385 655,470Z', f || '#D8604E');
// Zwei Personen: l und r = Optionen, sl/sr = [Zeit, 'Text|Text', Breite, Größe]; dazu = Bild dahinter, davor = Bild vorn
const zuzweit = (t, { raum = 'warm', l, r, sl, sr, dazu = '', davor = '', by = 1490 }) => {
  kontur(raum === 'nacht' ? '#C9D2EC' : '#2A2036', raum === 'nacht' ? 4 : undefined); const z = zimmer({ ...RAUM[raum], by, l: [540, 560, 600], id: 'zz' + raum }), ur = s => s && s[0] > 0 && s[0] < .4 + s[1].length * .075;
  const P = (p, x, dir, s, i) => p ? person({ x, y: 1640, s: .95, dir, auge: blinzelt(t, i) ? 'zu' : 'offen', mund: 'ernst', armVorn: HALTUNG.haengt, ...p, ...(redet(t, !!ur(s)) ? { mund: 'auf' } : {}) }) : '';
  const B = (s, links, X) => { if (!s || s[0] <= 0) return ''; const zl = s[1].split('|'), gr = s[3] || 64, w = s[2] || Math.min(640, 90 + Math.max(...zl.map(q => q.length)) * gr * .56), x = links ? 50 : 1030 - w; return sprech(s[0], { x, y: 470 - zl.length * 36, w, z: zl, tx: Math.max(x + 60, Math.min(x + w - 60, X)), gr }); };
  return { defs: z.defs, bild: z.bild + dazu + P(l, (l && l.x) || 280, 1, sl, 0) + P(r, (r && r.x) || 810, -1, sr, 1) + davor + B(sl, 1, (l && l.x) || 280) + B(sr, 0, (r && r.x) || 810) };
};
// Chat: msgs = [[Zeit, Text, meine]], Datumszeilen = [Zeit, Text, 'datum']
const chat = (t, { name, unter = 'online', farbe = '#7CC0A0', msgs, y = 480, r = [4, -4] }) => {
  kontur('#0B0D1A'); let Y = y; const innen = msgs.map(([u, z, m]) => { if (m === 'datum') { const s = u > 0 ? datumChip(z, Y) : ''; Y += 84; return s; } const s = u > 0 ? chatBlase(Y, z, m, Math.min(550, 70 + z.length * 20.5), u) : ''; Y += 116; if (Y > 760 && Y < 910) Y = 920; return s; }).join('');
  return { defs: telefonDefs + verlauf('ch', [[0, '#2A2454'], [1, '#141230']]) + schein('cg', '#8A7AFF', .5), bild: `<rect width="1080" height="1920" fill="url(#ch)"/>${licht('cg', 540, 760, 760)}${telefon(innen, { kopfz: chatKopf(name, unter, farbe), r })}` };
};
// Schild mit dem Namen des Musters
const namensschild = (n, zeilen, gr = 96) => { if (!(n > 0)) return ''; const zl = zeilen.split('|'), w = Math.min(960, 150 + Math.max(...zl.map(z => z.length)) * gr * .6), h = 70 + zl.length * gr * 1.08; return ploppen(n, 540, 430, kasten(540 - w / 2, 430 - h / 2, w, h, 46, '#fff') + zl.map((z, i) => text(540, 430 - h / 2 + 35 + gr * .9 + i * gr * 1.08, z, gr, '#C2322E', mitte)).join('')); };
const himmelbild = (id, h, l = [780, 620, 480], lf = '#FFF6D0', la = .7) => [verlauf(id, h) + schein(id + 'l', lf, la), `<rect width="1080" height="1920" fill="url(#${id})"/>${licht(id + 'l', ...l)}`];
const traenen = (t, x, y) => { const v = (t * .8) % 1; return `<path d="M${x},${y + 180 * v} q-13,24 0,30 q13,-6 0,-30Z" fill="#9AD0FF" stroke="${K}" stroke-width="4" opacity="${1 - v}"/>`; };
const herzform = (x, y, s, f = '#FF4A5A') => gruppe(`translate(${x},${y}) scale(${s})`, pfad('M0,76 C-110,0 -100,-86 -36,-86 C-12,-86 0,-66 0,-54 C0,-66 12,-86 36,-86 C100,-86 110,0 0,76Z', f));
