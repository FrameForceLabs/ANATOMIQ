// Folge 54 „Der Fuchs und die Henne“.
const gl = v => v < .5 ? '' : zahl(Math.round(v) + ' von 8', 'GLAUBEN DEM FUCHS', v > 5 ? '#FF7A6A' : '#FFE27A', 140, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b2', 2], 3, .8], [['b3', 0], 5, .5], [['b3', 5], 8, .9]], zeige: gl },
  beben: [[['h1', 2], 18], [['a1', 3], 18], [['a2', 4], 12]],
  schnitt: [
    { ...FA, s: 'hof', raum: 'garten', ohne: 1, kam: [[540, 1000, 1.03], [560, 1240, 1.12]], c: { schnapp: ['h1', 1] } },
    { ...FA, ab: ['h1', 4], s: 'hof', raum: 'still', ohne: 1, kam: [[540, 1060, 1.05], [600, 1240, 1.14]], c: { T: 1, weint: 1, blut: 1, fed: .4, traurig: 1, liegt: 1 } },
    { ...FA, ab: ['a1', 0], s: 'hof', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [560, 1160, 1.08]], c: { schar: 3, schnapp: ['a1', 3] } },
    { ...FA, ab: ['a2', 0], s: 'hof', raum: 'garten', ohne: 1, kam: [[540, 1160, 1.08], [560, 1320, 1.22]], c: { fed: .5, liegt: 1, pick: ['a2', 3] } },
    { ...FA, ab: ['b1', 0], s: 'hof', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 1040, 1.05]], c: { fed: .5, liegt: 1, weint: 1, blut: 1, schar: 2, sagt: ['b1', 6], z: 'Ich hab doch gar|nichts gemacht!' } },
    { ...FA, ab: ['b2', 0], s: 'hof', raum: 'garten', kam: [[540, 960, 1.0], [480, 1000, 1.03]], c: { T: 2, fed: .5, liegt: 1, weint: 1, blut: 1, schar: 3, by: 520, sagt: ['b2', 6], z: 'So aggressiv|ist sie!' } },
    { ...FA, ab: ['b3', 0], s: 'hof', raum: 'still', kam: [[460, 1100, 1.1], [420, 1160, 1.16]], c: { T: 2, fed: .5, liegt: 1, weint: 1, blut: 1, schar: 5, schaut: 'fuchs' } },
    { ...FA, ab: ['b3', 5], s: 'hof', raum: 'still', kam: [[600, 1160, 1.14], [680, 1240, 1.26]], c: { T: 2, fed: .5, liegt: 1, weint: 1, blut: 1, schar: 5, schaut: 'henne', traurig: 1, zittert: 1 } },
    { ...FA, ab: ['b4', 0], s: 'hof', raum: 'still', kam: [[640, 1200, 1.2], [700, 1360, 1.4]], c: { T: 2, fed: .4, liegt: 1, weint: 1, blut: 1, traurig: 1, zittert: 1 } },
    { ...FA, ab: ['b5', 0], s: 'hof', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [580, 1040, 1.06]], c: { T: 1, fed: .4, liegt: 1, blut: 1, traurig: 1, maul: 0, schar: 5, schaut: 'henne', leid: ['b5', 4] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 3] } },
    { ab: ['c1', 0], s: 'ton', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { dreht: ['c1', 8] } },
    { ab: ['c2', 0], s: 'mama', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [520, 1000, 1.05]], c: {} },
    { ab: ['c3', 0], s: 'idee', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: { schwierig: ['c3', 9] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 1040, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[500, 1040, 1.04], [560, 1040, 1.06]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 1], 'knack', .8], [['h1', 2], 'fluegel', .7], [['h1', 'ende', -.2], 'stille', .5], [['a1', 1], 'vogel', .4], [['a1', 3], 'knack', .8], [['a1', 5], 'fluegel', .7], [['a2', 3], 'treffer', .7], [['b1', 4], 'tropfen', .6], [['b1', 6], 'plopp', .4], [['b2', 2], 'wisch', .4], [['b2', 6], 'plopp', .4], [['b3', 1], 'schritt', .4], [['b3', 5], 'dunkel', .6], [['b4', 'ende', 0], 'boe', .4], [['b5', 4], 'plopp', .4], [['b5', 'ende', .1], 'stille', .7],
    [['d1', 3], 'stempel', .6], [['d1', 4], 'wisch', .4], [['d1', 5], 'treffer', .4], [['c1', 0], 'plopp', .4], [['c1', 8], 'plopp', .5], [['c2', 'ende', 0], 'stille', .4], [['c3', 3], 'papier', .5], [['c3', 9], 'plopp', .4], [['e1', 0], 'plopp', .4], [['k1', 1], 'stift', .5], [['k1', 'ende', .3], 'herz', .7],
  ],
};
