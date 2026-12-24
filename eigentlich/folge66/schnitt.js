// Folge 66 „Der Vater im Eis“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .2], [['b2', 0], 20, 1], [['b3', 0], 40, 1], [['b4', 0], 60, 1], [['c1', 0], 65, .8]], zeige: v => v < .9 ? '' : zahl('Tag ' + Math.round(v), '', '#fff', 170, 310) },
  schnitt: [
    { s: 'vater', raum: 'sturm', ohne: 1, kam: [[540, 1000, 1.03], [540, 1360, 1.35]], c: { n: 1, sturm: 1, eis: 1 } },
    { ab: ['a1', 0], s: 'vater', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [560, 1100, 1.08]], c: { sie: 1, eiboden: 1, x: 330, s: 1.15 } },
    { ab: ['a2', 0], s: 'vater', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [480, 1040, 1.05]], c: { sie: 1, geht: ['a2', 1], x: 330, s: 1.15 } },
    { ab: ['b1', 0], s: 'vater', raum: 'wind', kam: [[540, 960, 1.0], [540, 1240, 1.12]], c: { schar: 1 , s: 1.2 } },
    { ab: ['b2', 0], s: 'vater', raum: 'wind', kam: [[540, 960, 1.0], [540, 1160, 1.1]], c: { n: 1, schar: 1, duenn: .3, auge: 'muede', kauert: 1 } },
    { ab: ['b3', 0], s: 'vater', raum: 'sturm', kam: [[540, 1100, 1.1], [540, 1240, 1.22]], c: { n: 2, sturm: 1, eis: 1, duenn: .65, auge: 'zu', nick: 12 } },
    { ab: ['b4', 0], s: 'vater', raum: 'sturm', kam: [[540, 1200, 1.2], [540, 960, 1.0]], c: { n: 1, eis: 1, duenn: 1, auge: 'zu', nick: 20, kauert: 1, s: 1.15, y: 1620 } },
    { ab: ['c1', 0], s: 'vater', raum: 'wind', kam: [[540, 1100, 1.04], [560, 1340, 1.16]], c: { n: 3, duenn: 1, s: 1.15, nick: 24, kueken: ['c1', 2] } },
    { ab: ['c2', 0], s: 'vater', raum: 'wind', ohne: 1, kam: [[560, 1360, 1.45], [540, 1060, 1.06]], c: { n: 3, duenn: 1, nick: 24, kueken: ['c1', 2] } },
    { ab: ['d1', 0], s: 'fuenf', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [500, 940, 1.05]], c: {} },
    { ab: ['d2', 0], s: 'essen', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [600, 1040, 1.07]], c: {} },
    { ab: ['d3', 0], s: 'essen', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [440, 1000, 1.06]], c: { denkt: ['d3', 2] } },
    { ab: ['e1', 0], s: 'wind', raum: 'sturm', ohne: 1, kam: [[540, 1100, 1.1], [540, 1000, 1.02]], c: {} },
    { ab: ['k1', 0], s: 'wind', raum: 'wind', ohne: 1, kam: [[540, 1000, 1.02], [560, 1200, 1.2]], c: { frage: ['k1', 2] } },
  ],
  klang: [
    [['h1', 1], 'boe', .7], [['h1', 'ende', 0], 'herz', .6], [['a1', 6], 'frost', .4], [['a2', 1], 'schritt', .5], [['a2', 3], 'schritt', .5], [['b1', 3], 'aermel', .5], [['b2', 'ende', -.4], 'frost', .6], [['b3', 2], 'boe', .9], [['b3', 'ende', 0], 'boe', .7], [['b4', 'ende', 0], 'stille', .8], [['c1', 1], 'knack', .9], [['c1', 5], 'vogel', .6], [['c2', 'ende', 0], 'herz', .5],
    [['d1', 5], 'ticken', .6], [['d1', 'ende', 0], 'tuerzu', .5], [['d2', 5], 'klirr', .3], [['d2', 'ende', 0], 'seufzer', .5], [['d3', 2], 'plopp', .4], [['e1', 2], 'boe', .9], [['k1', 2], 'herz', .6], [['k1', 'ende', .4], 'herz', .8],
  ],
};
