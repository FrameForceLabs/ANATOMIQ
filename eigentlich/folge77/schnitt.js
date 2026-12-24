// Folge 77 „Der letzte Halm“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a2', 0], 20, .4], [['b1', 0], 40, .5], [['b2', 0], 80, .6], [['b3', 0], 100, .6]], zeige: v => v < 1 ? '' : zahl(Math.round(v) + ' kg', '', v > 70 ? '#FF8A6A' : '#fff', 180, 310) },
  beben: [[['h1', 2], 18], [['b5', 1], 26]],
  schnitt: [
    { s: 'hof', raum: 'garten', ohne: 1, fabel: 1, kam: [[460, 1300, 1.25], [460, 1200, 1.08]], c: { last: 20, halmda: 1, druck: 1, bricht: ['h1', 2], n: 1 } },
    { ab: ['a1', 0], s: 'hof', raum: 'garten', ohne: 1, fabel: 1, kam: [[540, 960, 1.0], [480, 1200, 1.15]], c: {} },
    { ab: ['a2', 0], s: 'hof', raum: 'garten', fabel: 1, kam: [[540, 960, 1.0], [500, 1060, 1.05]], c: { last: 5, auf: ['a2', 1], bauer: 1 } },
    { ab: ['b1', 0], s: 'hof', raum: 'garten', fabel: 1, kam: [[540, 960, 1.0], [560, 1000, 1.04]], c: { last: 10, auf: ['b1', 1], bauer: 1, druck: .2, sagt: ['b1', 5], z: 'Du bist|so stark!' } },
    { ab: ['b2', 0], s: 'hof', raum: 'garten', fabel: 1, kam: [[480, 1200, 1.1], [480, 1400, 1.35]], c: { last: 15, auf: ['b2', 1], druck: .6, zitter: 1, auge: 'muede', n: 1 } },
    { ab: ['b3', 0], s: 'hof', raum: 'garten', fabel: 1, kam: [[540, 960, 1.0], [540, 1040, 1.06]], c: { last: 20, auf: ['b3', 4], druck: .9, zitter: 1, auge: 'muede', leute: 1, n: 1 } },
    { ab: ['b4', 0], s: 'hof', raum: 'still', fabel: 1, kam: [[520, 1080, 1.05], [440, 1080, 1.2]], c: { last: 20, druck: 1, zitter: 1, auge: 'muede', kind: 1, halm: ['b4', 4], n: 1 } },
    { ab: ['b5', 0], s: 'hof', raum: 'garten', fabel: 1, kam: [[480, 1200, 1.15], [660, 1200, 1.1]], c: { last: 20, druck: 1, halmda: 1, bricht: ['b5', 1], kind: 1, leute: 1, schaut: 1, n: 2 } },
    { ab: ['c1', 0], s: 'hof', raum: 'garten', fabel: 1, kam: [[540, 960, 1.0], [600, 980, 1.05]], c: { last: 20, druck: 1, halmda: 1, liegt: 1, bauer: 1, n: 2, sagt: ['c1', 3], z: 'So ein Theater|wegen einem Halm!' } },
    { ab: ['d1', 0], s: 'kueche', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.03]], c: { frag: ['d1', 5] } },
    { ab: ['d2', 0], s: 'kueche', raum: 'kueche', ohne: 1, kam: [[500, 960, 1.05], [360, 940, 1.25]], c: { weint: 1 } },
    { ab: ['d3', 0], s: 'kueche', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { weint: 1, th: ['d3', 4] } },
    { ab: ['e1', 0], s: 'last', raum: 'still', ohne: 1, kam: [[540, 1000, 1.05], [540, 960, 1.0]], c: {} },
    { ab: ['k1', 0], s: 'last', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.06]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 2], 'sturz', .9], [['h1', 'ende', 0], 'boe', .4], [['a1', 4], 'vogel', .4], [['a2', 1], 'treffer', .6], [['b1', 1], 'treffer', .7], [['b1', 5], 'plopp', .4], [['b2', 1], 'treffer', .8], [['b2', 4], 'knarren', .5], [['b3', 4], 'treffer', .8], [['b3', 'ende', 0], 'knarren', .5], [['b4', 5], 'zettel', .3], [['b4', 'ende', .1], 'stille', .8], [['b5', 1], 'sturz', 1], [['c1', 3], 'plopp', .4],
    [['d1', 5], 'plopp', .4], [['d2', 'ende', 0], 'seufzer', .6], [['d3', 4], 'plopp', .4], [['e1', 'ende', 0], 'knarren', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
