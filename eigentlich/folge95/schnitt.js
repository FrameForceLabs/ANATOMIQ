// Folge 95 „Der Kopf im Sand“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .1], [['b1', 6], 2, .3], [['b1', 8], 3, .3]], zeige: v => v < .9 ? '' : zahl('Ei ' + Math.round(v), '', '#fff', 170, 310) },
  schnitt: [
    { s: 'strauss', raum: 'garten', ohne: 1, kam: [[660, 1360, 1.35], [560, 1200, 1.08]], c: {} },
    { ab: ['a1', 0], s: 'strauss', raum: 'garten', ohne: 1, kam: [[540, 1060, 1.02], [600, 1160, 1.08]], c: { tief: 0 } },
    { ab: ['a2', 0], s: 'strauss', raum: 'garten', ohne: 1, kam: [[600, 1200, 1.1], [660, 1360, 1.3]], c: { schnittbild: 1 } },
    { ab: ['b1', 0], s: 'strauss', raum: 'garten', kam: [[600, 1160, 1.06], [640, 1240, 1.14]], c: { schnittbild: 1, e0: ['b1', 0], e1: ['b1', 6], e2: ['b1', 8] } },
    { ab: ['b2', 0], s: 'strauss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.03]], c: { n: 1, s: .5, x: 440, klein: 1 } },
    { ab: ['b3', 0], s: 'rolle', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.06]], c: { wort: ['b3', 0] } },
    { ab: ['b4', 0], s: 'rolle', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.03]], c: { viele: 1, ab: ['b4', 0] } },
    { ab: ['c1', 0], s: 'strauss', raum: 'garten', ohne: 1, kam: [[660, 1300, 1.2], [560, 1100, 1.0]], c: { n: 1, tief: 0, kueken: 1 } },
    { ab: ['d1', 0], s: 'abend', raum: 'wohnzimmer', ohne: 1, kam: [[480, 960, 1.03], [600, 1000, 1.08]], c: { leer: 1 } },
    { ab: ['d2', 0], s: 'abend', raum: 'still', ohne: 1, kam: [[480, 960, 1.03], [460, 960, 1.07]], c: { fluester: 1, sagt: ['d2', 3] } },
    { ab: ['d3', 0], s: 'putzt', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { zettel: ['d3', 5] } },
    { ab: ['e1', 0], s: 'putzt', raum: 'still', ohne: 1, kam: [[480, 1000, 1.1], [440, 980, 1.18]], c: {} },
    { ab: ['k1', 0], s: 'strauss', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [600, 1200, 1.15]], c: { n: 1, s: .5, x: 440, klein: 1 } },
  ],
  klang: [
    [['h1', 1], 'plopp', .4], [['h1', 'ende', 0], 'zisch', .3], [['a1', 5], 'schrubben', .4], [['a2', 3], 'plopp', .4], [['b1', 0], 'plopp', .5], [['b1', 6], 'plopp', .5], [['b1', 8], 'plopp', .5], [['b2', 'ende', 0], 'boe', .4], [['b3', 5], 'stift', .6], [['b3', 'ende', -.4], 'stempel', .5], [['b4', 1], 'papier', .5], [['b4', 'ende', 0], 'papier', .4], [['c1', 'ende', 0], 'vogel', .5],
    [['d1', 'ende', 0], 'stille', .4], [['d2', 3], 'plopp', .3], [['d3', 2], 'schrubben', .5], [['d3', 'ende', 0], 'zaehlen', .3], [['e1', 'ende', 0], 'schrubben', .3], [['k1', 'ende', .4], 'herz', .8],
  ],
};
