// Folge 73 „Der Hund und der Postbote“.
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .1], [['b2', 6], 2, .1], [['b3', 0], 300, 1.8], [['d1', 0], 299, .1], [['d3', 5], 300, .3]], zeige: v => v < .9 ? '' : zahl(Math.round(v) + ' : 0', '', '#FFE27A', 180, 310) },
  schnitt: [
    { s: 'hund', raum: 'wohnzimmer', ohne: 1, ...FA, kam: [[540, 1060, 1.05], [460, 1200, 1.2]], c: { da: ['h1', 0], bellt: ['h1', 2] } },
    { ab: ['a1', 0], s: 'hund', raum: 'wohnzimmer', ohne: 1, ...FA, kam: [[540, 960, 1.0], [640, 1000, 1.08]], c: { da: ['a1', 2], kopf: -8 } },
    { ab: ['a2', 0], s: 'hund', raum: 'wohnzimmer', ohne: 1, ...FA, kam: [[500, 1100, 1.12], [540, 960, 1.0]], c: { steht: 1, da: ['a1', 2], bellt: ['a2', 0], geht: ['a2', 7] } },
    { ab: ['b1', 0], s: 'hund', raum: 'wohnzimmer', fabel: 1, kam: [[540, 960, 1.0], [440, 1100, 1.1]], c: { froh: 1, pokal: ['b1', 3] } },
    { ab: ['b2', 0], s: 'hund', raum: 'wohnzimmer', fabel: 1, kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: { da: ['b2', 0], bellt: ['b2', 4], lang: 1.4 } },
    { ab: ['b3', 0], s: 'hund', raum: 'wohnzimmer', fabel: 1, kam: [[540, 960, 1.0], [440, 960, 1.06]], c: { regal: 1, auge: 'muede' } },
    { ab: ['b4', 0], s: 'hund', raum: 'nacht', fabel: 1, kam: [[540, 1060, 1.06], [560, 1300, 1.25]], c: { nacht: 1, auge: 'offen', ky: 130, kx: 40 } },
    { ab: ['b5', 0], s: 'hund', raum: 'still', fabel: 1, kam: [[500, 1100, 1.1], [440, 960, 1.06]], c: { nacht: 1, denkt: ['b5', 2] } },
    { ab: ['c1', 0], s: 'hund', raum: 'wohnzimmer', fabel: 1, kam: [[540, 960, 1.0], [680, 1160, 1.14]], c: { da: ['c1', 0], geht: ['c1', 6], brief: ['c1', 4] } },
    { ab: ['d1', 0], s: 'bett', raum: 'nacht', kam: [[540, 960, 1.0], [480, 1140, 1.1]], c: {} },
    { ab: ['d2', 0], s: 'bett', raum: 'nacht', kam: [[540, 960, 1.0], [440, 1060, 1.06]], c: { uhr: '01:48', unfall: ['d2', 4] } },
    { ab: ['d3', 0], s: 'heim', raum: 'wohnzimmer', kam: [[540, 960, 1.0], [560, 1000, 1.04]], c: { sagt: ['d3', 3] } },
    { ab: ['e1', 0], s: 'bett', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [480, 1160, 1.12]], c: { schlaeft: 1, uhr: '02:03' } },
    { ab: ['k1', 0], s: 'bett', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [600, 1000, 1.06]], c: { uhr: '03:20', schatten: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'schritt', .5], [['h1', 2], 'treffer', .7], [['h1', 4], 'treffer', .7], [['a1', 2], 'schritt', .6], [['a1', 4], 'schritt', .7], [['a2', 1], 'treffer', .8], [['a2', 3], 'treffer', .8], [['a2', 'ende', 0], 'schritt', .4], [['b1', 3], 'metall', .6], [['b2', 4], 'treffer', .7], [['b2', 6], 'zaehlen', .5], [['b3', 3], 'zaehlen', .6], [['b4', 'ende', 0], 'seufzer', .6], [['b5', 2], 'boe', .5], [['b5', 'ende', .1], 'stille', .7], [['c1', 4], 'papier', .7], [['c1', 'ende', 0], 'schritt', .4],
    [['d1', 'ende', 0], 'ticken', .6], [['d2', 4], 'bremse', .5], [['d3', 2], 'tuerauf', .7], [['d3', 5], 'zaehlen', .5], [['e1', 'ende', 0], 'seufzer', .4], [['k1', 1], 'schritt', .5], [['k1', 3], 'schritt', .5], [['k1', 'ende', .4], 'herz', .8],
  ],
};
