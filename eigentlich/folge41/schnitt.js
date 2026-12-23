// Folge 41 „Das Huhn mit dem roten Punkt“.
const hk = v => Math.round(v) < 1 ? '' : zahl(String(Math.round(v)), Math.round(v) === 1 ? 'HACKT' : 'HACKEN', v > 9 ? '#FF7A6A' : v > 1.5 ? '#FFB45A' : '#FFE27A');
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b1', 2], 1, .02], [['b2', 3], 2, .02], [['b2', 'ende', -.4], 5, .2], [['b3', 2], 19, .7]], zeige: hk },
  beben: [[['b1', 2], 8], [['b2', 3], 10], [['b3', 2], 16], [['b5', 6], 16]],
  schnitt: [
    { s: 'hof', raum: 'garten', ohne: 1, kam: [[540, 1300, 1.3], [560, 1340, 1.44]], c: { punkt: ['h1', 1] } },
    { ab: ['h1', 4], s: 'hof', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [540, 1300, 1.16]], c: { T: 1, punkt: 9, fest: 1, n: 8, hackt: ['h1', 4], wund: 1 } },
    { ab: ['a1', 0], s: 'hof', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1160, 1.08]], c: {} },
    { ab: ['a2', 0], s: 'hof', raum: 'garten', ohne: 1, kam: [[540, 1200, 1.12], [560, 1320, 1.34]], c: { punkt: ['a2', 4], schaut: 1 } },
    { ab: ['b1', 0], s: 'hof', raum: 'garten', kam: [[540, 1000, 1.03], [500, 1280, 1.18]], c: { punkt: 9, fest: 1, n: 1, hackt: ['b1', 1], schaut: 1 } },
    { ab: ['b2', 0], s: 'hof', raum: 'garten', kam: [[540, 1000, 1.03], [540, 1280, 1.18]], c: { punkt: 9, fest: 1, n: 5, hackt: ['b2', 0], schaut: 1, wund: 1 } },
    { ab: ['b3', 0], s: 'hof', raum: 'wind', kam: [[540, 960, 1.0], [540, 1300, 1.2]], c: { T: 1, punkt: 9, fest: 1, n: 8, hackt: ['b3', 0], wund: 3 } },
    { ab: ['b4', 0], s: 'hof', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1200, 1.12]], c: { T: 2, wund: 3 } },
    { ab: ['b4', 7], s: 'hof', raum: 'garten', ohne: 1, kam: [[540, 1200, 1.12], [560, 1320, 1.32]], c: { T: 2, tausch: 1, schaut: 1, punkt: ['b4', 7] } },
    { ab: ['b5', 0], s: 'hof', raum: 'garten', ohne: 1, kam: [[540, 1100, 1.06], [480, 1300, 1.26]], c: { T: 2, tausch: 1, punkt: 9, fest: 1, n: 5, hackt: ['b5', 1], schaut: 1, wund: 1 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'freundin', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: { sagt: ['c1', 3], du: ['c1', 6] } },
    { ab: ['c2', 0], s: 'schule', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [640, 1060, 1.12]], c: {} },
    { ab: ['c3', 0], s: 'buero', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [480, 1000, 1.06]], c: { naechste: ['c3', 5] } },
    { ab: ['e1', 0], s: 'bank', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [580, 1040, 1.07]], c: {} },
    { ab: ['k1', 0], s: 'bank', raum: 'still', ohne: 1, kam: [[560, 1040, 1.07], [500, 1040, 1.1]], c: { frage: ['k1', 2] } },
  ],
  klang: [
    [['h1', 1], 'plopp', .6], [['h1', 4], 'laufen', .7], [['h1', 6], 'fluegel', .8], [['a1', 0], 'vogel', .5], [['a1', 4], 'laufen', .3], [['a2', 4], 'platsch', .4], [['a2', 4], 'plopp', .5], [['b1', 2], 'knack', .8], [['b2', 2], 'knack', .8], [['b2', 3], 'knack', .9], [['b2', 6], 'fluegel', .6], [['b3', 1], 'fluegel', .8], [['b3', 2], 'zaehlen', .8], [['b3', 5], 'zaehlen', .8], [['b3', 'ende', 0], 'stille', .6], [['b4', 0], 'vogel', .5], [['b4', 7], 'plopp', .6], [['b5', 2], 'zaehlen', .7], [['b5', 6], 'treffer', .6],
    [['d1', 2], 'stempel', .7], [['c1', 3], 'plopp', .4], [['c2', 3], 'stille', .5], [['c3', 0], 'laufen', .2], [['c3', 5], 'herz', .6], [['e1', 'ende', 0], 'seufzer', .3], [['k1', 3], 'plopp', .4], [['k1', 'ende', .3], 'herz', .6],
  ],
};
