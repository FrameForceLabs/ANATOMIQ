// Folge 19 „Der Rauchmelder“. faden = Tage ohne Batterie.
const tag = v => zahl(Math.round(v), Math.round(v) === 1 ? 'TAG STILLE' : 'TAGE STILLE', Math.round(v) >= 200 ? '#FF9A7A' : '#FFE27A', 170, 280);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b1', 0], 12, .6], [['b2', 0], 90, 1], [['b3', 0], 200, 1.1]], zeige: tag },
  beben: [[['b5', 0], 18], [['b5', 5], 12], [['c3', 0], 10]],
  schnitt: [
    { s: 'stuhl', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [600, 900, 1.08]], c: { piep: ['h1', 0], aus: ['h1', 5] } },
    { ab: ['a1', 0], s: 'melder', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.12]], c: { piep: ['a1', 0] } },
    { ab: ['a2', 0], s: 'stuhl', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [560, 930, 1.05]], c: { piep: ['a2', 0], aus: ['a2', 6] } },
    { ab: ['a3', 0], s: 'stuhl', raum: 'nacht', ohne: 1, kam: [[520, 900, 1.12], [500, 880, 1.2]], c: { aus: 9 } },
    { ab: ['b1', 0], s: 'schublade', raum: 'still', kam: [[540, 960, 1.0], [580, 1000, 1.08]] },
    { ab: ['b2', 0], s: 'melder', raum: 'still', kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { leer: 1, netz: 1 } },
    { ab: ['b3', 0], s: 'kabel', raum: 'lampe', kam: [[540, 960, 1.0], [540, 1040, 1.15]], c: { los: ['b3', 2] } },
    { ab: ['b4', 0], s: 'schlaf', raum: 'nacht', kam: [[540, 960, 1.0], [500, 1040, 1.1]], c: { rauch: ['b4', 0] } },
    { ab: ['b5', 0], s: 'feuer', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.06]], c: {} },
    { ab: ['b5', 4], s: 'feuer', raum: 'sturm', ohne: 1, kam: [[540, 960, 1.05], [540, 960, 1.0]], c: { raus: 1 } },
    { ab: ['c1', 0], s: 'frage', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.05]], c: { fragt: ['c1', 6] } },
    { ab: ['c2', 0], s: 'handy', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.05]], c: { los: ['c2', 0] } },
    { ab: ['c3', 0], s: 'handy', raum: 'still', ohne: 1, kam: [[540, 1000, 1.05], [540, 1040, 1.12]], c: { los: 9, stumm: ['c3', 0] } },
    { ab: ['c4', 0], s: 'abend', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.06]], c: { laut: ['c4', 6] } },
    { ab: ['d1', 0], s: 'ohr', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [500, 1000, 1.06]], c: { los: ['d1', 0] } },
    { ab: ['e1', 0], s: 'melder', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.1]], c: { leer: 1 } },
    { ab: ['k1', 0], s: 'stuhl', raum: 'still', ohne: 1, kam: [[560, 900, 1.12], [540, 960, 1.0]], c: { frage: 1 } },
  ],
  klang: [
    [['h1', 0], 'piep', 1], [['h1', 2], 'piep', 1], [['h1', 'ende', 0], 'knack', .8], [['a1', 0], 'piep', 1.1], [['a1', 5], 'piep', 1], [['a2', 0], 'piep', .8], [['a2', 1], 'knarren', .6], [['a2', 5], 'knack', 1], [['a3', 0], 'seufzer', .5],
    [['b1', 0], 'rollen', .5], [['b1', 6], 'plopp', .5], [['b2', 0], 'wisch', .4], [['b3', 0], 'flackern', .8], [['b3', 5], 'flackern', 1], [['b3', 'ende', -.2], 'zisch', .4], [['b4', 0], 'zisch', .3], [['b4', 'ende', 0], 'dunkel', .8], [['b5', 0], 'laufen', .8], [['b5', 4], 'krach', .7], [['b5', 'ende', 0], 'klirr', .5],
    [['c1', 0], 'vogel', .7], [['c1', 6], 'plopp', .4], [['c2', 0], 'vibrieren', .7], [['c3', 0], 'schalter', 1], [['c4', 0], 'herz', 1], [['c4', 2], 'herz', .8], [['c4', 6], 'flackern', .6], [['d1', 1], 'piep', .5], [['d1', 'ende', 0], 'herz', .6], [['e1', 5], 'dunkel', .4], [['e1', 'ende', 0], 'knack', .7], [['k1', 'ende', .3], 'piep', .5],
  ],
};
