// Folge 42 „Die Raupe und die Wespen“.
const kraft = v => v > 99.5 ? '' : zahl(Math.round(v) + ' %', 'IHRE KRAFT', v > 60 ? '#8BE08A' : v > 25 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 100], [['b1', 0], 80, .6], [['b2', 2], 40, .8], [['b4', 1], 25, .6], [['b5', 1], 10, .8], [['b5', 'ende', -.5], 0, .4]], zeige: kraft },
  beben: [[['a1', 7], 12], [['b2', 2], 14], [['b4', 9], 14]],
  schnitt: [
    { s: 'ast', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [600, 1300, 1.2]], c: { T: 1, kok: 1, bogen: .8, blass: .3, loecher: 8, feind: ['h1', 0] } },
    { ab: ['a1', 0], s: 'ast', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1240, 1.12]], c: { wespe: ['a1', 1] } },
    { ab: ['a2', 0], s: 'ast', raum: 'garten', ohne: 1, kam: [[560, 1200, 1.1], [660, 1280, 1.22]], c: { frisst: 1, kriecht: 1 } },
    { ab: ['b1', 0], s: 'innen', raum: 'still', kam: [[540, 960, 1.0], [540, 1040, 1.1]], c: { n: ['b1', 0] } },
    { ab: ['b2', 0], s: 'ast', raum: 'still', kam: [[540, 1100, 1.06], [480, 1330, 1.26]], c: { T: 1, beulen: 8, bogen: .2, blass: .2, raus: ['b2', 2] } },
    { ab: ['b3', 0], s: 'ast', raum: 'garten', kam: [[540, 960, 1.0], [600, 1200, 1.12]], c: { T: 1, kok: 1, loecher: 8, bogen: .4, blass: .35 } },
    { ab: ['b4', 0], s: 'ast', raum: 'wind', kam: [[540, 1000, 1.03], [620, 1240, 1.14]], c: { T: 1, kok: 1, loecher: 8, bogen: .9, blass: .45, feind: ['b4', 8] } },
    { ab: ['b5', 0], s: 'ast', raum: 'wind', kam: [[560, 1100, 1.06], [600, 1240, 1.14]], c: { T: 2, kok: 1, loecher: 8, bogen: .6, blass: .8 } },
    { ab: ['b5', 4], s: 'ast', raum: 'wind', kam: [[540, 960, 1.0], [540, 1160, 1.08]], c: { T: 2, kok: 1, loecher: 8, bogen: .02, blass: 1, tot: 1, schluepft: ['b5', 4] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 11] } },
    { ab: ['c1', 0], s: 'stress', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.08]], c: {} },
    { ab: ['c1', 4], s: 'stress', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [500, 1000, 1.05]], c: { erklaert: ['c1', 6] } },
    { ab: ['c2', 0], s: 'kind', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [440, 1080, 1.1]], c: { sagt: ['c2', 5] } },
    { ab: ['c3', 0], s: 'firma', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [500, 1000, 1.06]], c: { sagt: ['c3', 7] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1120, 1.08]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[560, 1120, 1.08], [640, 1260, 1.24]], c: { frage: ['k1', 0] } },
  ],
  klang: [
    [['h1', 1], 'aermel', .6], [['h1', 5], 'treffer', .4], [['a1', 1], 'fluegel', .7], [['a1', 7], 'riss', .8], [['a1', 9], 'fluegel', .4], [['a2', 2], 'knack', .4], [['a2', 3], 'knack', .4], [['a2', 'ende', 0], 'dunkel', .6], [['b1', 0], 'herz', .7], [['b1', 4], 'zaehlen', .5], [['b2', 2], 'riss', .9], [['b2', 5], 'knack', .7], [['b2', 'ende', 0], 'stille', .5], [['b3', 1], 'herz', .5], [['b4', 1], 'aermel', .5], [['b4', 9], 'treffer', .7], [['b4', 11], 'treffer', .6], [['b5', 4], 'fluegel', .7], [['b5', 'ende', 0], 'stille', .8],
    [['d1', 11], 'stempel', .6], [['c1', 1], 'treffer', .4], [['c1', 6], 'plopp', .4], [['c2', 5], 'plopp', .4], [['c3', 3], 'ticken', .5], [['c3', 7], 'plopp', .4], [['e1', 'ende', 0], 'herz', .5], [['k1', 'ende', .3], 'herz', .7],
  ],
};
