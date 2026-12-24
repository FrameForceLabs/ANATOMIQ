// Alltagsbausteine ab Folge 16: Haltungen, Zimmer, Sprechblasen. Lädt nach tiere2.js.
// Untertitel liegen bei y 800–900: Hals also bei y ≤ 780 (Boden = 780 + 788·s) oder Gesicht ganz darunter.
const SITZ = [[[24, -346], [200, -330], [206, -44]], [[-10, -340], [176, -316], [170, -44]]];
const HALTUNG = {
  ruht: { p: [[-8, -350], [30, -210], [130, -250]], w: 72 }, haengt: { p: [[-8, -350], [-10, -190], [30, -50]], w: 72 }, reicht: { p: [[-8, -350], [80, -290], [230, -340]], w: 72 },
  gesicht: { p: [[-8, -350], [100, -300], [110, -440]], w: 72 }, brust: { p: [[-8, -350], [70, -230], [40, -310]], w: 72 },
};
const ohrhandy = { p: [[-8, -350], [90, -330], [4, -400]], w: 72, extra: gruppe('translate(-4,-790) rotate(8)', kasten(-22, -70, 44, 130, 12, '#14182C')) };
const gehend = (t, k = 4.2) => { const a = Math.sin(t * k); return [[[24, -356], [44 + 60 * a, -190], [24 + 80 * a, -44]], [[-26, -356], [-6 - 60 * a, -190], [-26 - 80 * a, -44]]]; };
// Zimmer: Wandverlauf, Lichtfleck, Boden ab by
const zimmer = ({ oben, unten, boden, by = 1500, l = [700, 420, 560], lf = '#FFF6D8', la = .8, id = 'zi' }, inhalt = '') => ({
  defs: verlauf(id, [[0, oben], [1, unten]]) + schein(id + 'l', lf, la),
  bild: `<rect width="1080" height="1920" fill="url(#${id})"/>${licht(id + 'l', ...l)}<rect y="${by}" width="1080" height="${1920 - by}" fill="${boden}"/><path d="M0,${by}H1080" stroke="${K}" stroke-width="5"/>${inhalt}` });
// Sprechblase mit einer oder mehreren Zeilen; tx = x der Spitze (unten), auf = Spitze nach oben
const sprech = (u, { x, y, w, z, tx, f = '#fff', c = '#1B1A22', gr = 54, auf = 0 }) => { const h = z.length * gr * 1.16 + 44; tx = tx || x + w / 2;
  return ploppen(u, tx, auf ? y : y + h, `<path d="${auf ? `M${tx - 24},${y + 6} l14,-44 l42,44Z` : `M${tx - 24},${y + h - 6} l14,46 l42,-46Z`}" fill="${f}"/>` + kasten(x, y, w, h, Math.min(56, h / 2.3), f, 0) + z.map((s, i) => text(x + w / 2, y + 22 + gr * .92 + i * gr * 1.16, s, gr, c, mitte)).join('')); };
// Fenster mit Kreuz; Bild an der Wand
const fensterkreuz = (x, y, w, h, f = '#33406B') => kasten(x, y, w, h, 8, f) + strich(`M${x + w / 2},${y}V${y + h} M${x},${y + h / 2}H${x + w}`, K, 6);
const wellen = (t, x, y, n = 3, r = 60, f = '#fff', w0 = -50, w1 = 50) => [...Array(n)].map((_, i) => { const u = (t * 1.1 + i / n) % 1, R = r + 170 * u, p = w => [x + R * Math.cos(w * Math.PI / 180), y + R * Math.sin(w * Math.PI / 180)]; return `<path d="M${p(w0)} A${R},${R} 0 0 1 ${p(w1)}" fill="none" stroke="${f}" stroke-width="12" stroke-linecap="round" opacity="${1 - u}"/>`; }).join('');
