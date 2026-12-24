// Folge 86 „Das Telefon ohne Kabel“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b3', 0], 1, .1], [['b3', 5], 10, .4], [['b3', 7], 100, .6], [['b4', 0], 1000, 1.4], [['c1', 0], 30000, 2]], zeige: v => v < .9 ? '' : zahl((v > 5000 ? Math.round(v / 100) * 100 : Math.round(v)).toLocaleString('de-DE'), 'BESUCHER', '#fff', 180, 310) },
  schnitt: [
    { s: 'zelle', raum: 'garten', ohne: 1, kam: [[640, 1300, 1.2], [540, 1140, 1.0]], c: { kabel: 1, n: 2 } },
    { ab: ['a1', 0], s: 'zelle', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { trauer: 1, zx: 2000 } },
    { ab: ['a2', 0], s: 'zelle', raum: 'garten', ohne: 1, kam: [[540, 1100, 1.05], [540, 1060, 1.0]], c: { kommt: ['a2', 3] } },
    { ab: ['b1', 0], s: 'zelle', raum: 'garten', ohne: 1, kam: [[540, 1060, 1.0], [540, 1160, 1.12]], c: { wer: 'alt', spricht: ['b1', 6], z: 'Hallo.|Ich bin’s.' } },
    { ab: ['b2', 0], s: 'welle', raum: 'sturm', ohne: 1, kam: [[540, 1100, 1.05], [540, 1000, 1.0]], c: { ab: ['b2', 0] } },
    { ab: ['b3', 0], s: 'zelle', raum: 'garten', kam: [[540, 1100, 1.02], [500, 1160, 1.08]], c: { n: 3, zx: 760, s: 1.0, reihe: 8, ab: ['b3', 2] } },
    { ab: ['b4', 0], s: 'zelle', raum: 'garten', kam: [[540, 1100, 1.04], [540, 1200, 1.14]], c: { n: 3, wer: 'mama', spricht: ['b4', 4], z: 'Es tut|mir leid.' } },
    { ab: ['c1', 0], s: 'zelle', raum: 'still', kam: [[600, 1160, 1.08], [540, 1000, 1.0]], c: { n: 2, zx: 760, s: 1.0, reihe: 12, wer: 'jan' } },
    { ab: ['d1', 0], s: 'oma', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [640, 1000, 1.1]], c: {} },
    { ab: ['d2', 0], s: 'oma', raum: 'still', ohne: 1, kam: [[660, 1020, 1.12], [640, 1040, 1.18]], c: { weg: 1 } },
    { ab: ['d3', 0], s: 'oma', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 960, 1.04]], c: { denkt: ['d3', 2] } },
    { ab: ['e1', 0], s: 'zelle', raum: 'garten', ohne: 1, kam: [[540, 1160, 1.12], [540, 1080, 1.0]], c: { n: 3, wer: 'anna' } },
    { ab: ['k1', 0], s: 'oma', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [440, 960, 1.08]], c: { frage: ['k1', 1], stern: 1 } },
  ],
  klang: [
    [['h1', 2], 'plopp', .3], [['h1', 'ende', 0], 'boe', .4], [['a1', 'ende', 0], 'seufzer', .5], [['a2', 3], 'treffer', .5], [['b1', 4], 'zaehlen', .4], [['b1', 6], 'plopp', .3], [['b2', 3], 'boe', .9], [['b2', 5], 'platsch', .9], [['b2', 'ende', 0], 'stille', .7], [['b3', 2], 'schritt', .5], [['b3', 6], 'schritt', .5], [['b3', 'ende', 0], 'schritt', .5], [['b4', 1], 'knack', .5], [['c1', 'ende', 0], 'boe', .4],
    [['d1', 'ende', 0], 'vibkurz', .3], [['d2', 'ende', 0], 'stille', .4], [['d3', 2], 'plopp', .3], [['e1', 'ende', -.6], 'boe', .4], [['k1', 1], 'knack', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
