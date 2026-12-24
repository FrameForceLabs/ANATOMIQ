// Folge 56 „Der Wolf am Messer“.
const eis = v => v > 99.5 ? '' : zahl(Math.round(v) + ' %', 'EIS UM DIE KLINGE', v > 50 ? '#CFE4FF' : v > 10 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 100], [['b1', 0], 85, .5], [['b2', 0], 30, 2], [['b3', 0], 0, .8]], zeige: eis },
  beben: [[['b3', 3], 14]],
  schnitt: [
    { ...FA, s: 'wolf', raum: 'wind', ohne: 1, kam: [[560, 1080, 1.06], [620, 1300, 1.3]], c: { leckt: 1, eis: 0, warm: 1, tempo: 7 } },
    { ...FA, ab: ['a1', 0], s: 'messer', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [540, 1240, 1.16]], c: {} },
    { ...FA, ab: ['a2', 0], s: 'wolf', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [560, 1160, 1.08]], c: { kommt: ['a2', 0], leckt: 1 } },
    { ...FA, ab: ['b1', 0], s: 'wolf', raum: 'wind', kam: [[540, 1040, 1.04], [600, 1240, 1.16]], c: { leckt: 1, eis: .85, taub: 1 } },
    { ...FA, ab: ['b2', 0], s: 'wolf', raum: 'wind', kam: [[600, 1200, 1.14], [640, 1300, 1.26]], c: { leckt: 1, eis: .4, taub: 1, tempo: 12, gier: 1 } },
    { ...FA, ab: ['b3', 0], s: 'wolf', raum: 'still', kam: [[640, 1300, 1.26], [700, 1360, 1.44]], c: { leckt: 1, eis: .05, taub: 1, tempo: 12, gier: 1 } },
    { ...FA, ab: ['b4', 0], s: 'wolf', raum: 'still', kam: [[540, 1040, 1.04], [580, 1140, 1.1]], c: { T: 1, leckt: 1, eis: 0, warm: 1, tempo: 14, gier: 1, mehr: ['b4', 7] } },
    { ...FA, ab: ['b5', 0], s: 'wolf', raum: 'still', kam: [[560, 1160, 1.1], [540, 1040, 1.03]], c: { T: 1, leckt: 1, eis: 0, warm: 3, tempo: 4, schwach: 1 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'nacht2', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.08]], c: { uhr: ['c1', 2] } },
    { ab: ['c2', 0], s: 'kekse', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [480, 1040, 1.06]], c: {} },
    { ab: ['c2', 7], s: 'kekse', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [560, 1080, 1.1]], c: { leer: ['c2', 7] } },
    { ab: ['c3', 0], s: 'scroll', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 920, 1.08]], c: {} },
    { ab: ['e1', 0], s: 'schluss', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [540, 1060, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'wind', ohne: 1, kam: [[540, 1060, 1.06], [600, 1120, 1.18]], c: { frage: ['k1', 2] } },
  ],
  klang: [
    [['h1', 1], 'wisch', .5], [['h1', 4], 'tropfen', .7], [['a1', 6], 'metall', .7], [['a1', 'ende', -.2], 'frost', .7], [['a2', 1], 'schritt', .6], [['a2', 'ende', -.3], 'wisch', .5], [['b1', 6], 'frost', .6], [['b2', 1], 'wisch', .6], [['b2', 3], 'wisch', .6], [['b2', 'ende', -.1], 'knack', .5], [['b3', 3], 'metall', .8], [['b3', 'ende', 0], 'stille', .6], [['b4', 4], 'tropfen', .7], [['b4', 7], 'herz', .7], [['b5', 5], 'tropfen', .6], [['b5', 'ende', .1], 'seufzer', .6],
    [['d1', 2], 'stempel', .6], [['c1', 2], 'ticken', .5], [['c1', 5], 'scrollen', .5], [['c2', 3], 'papier', .5], [['c2', 7], 'papier', .6], [['c3', 1], 'wisch', .5], [['c3', 5], 'wisch', .5], [['e1', 'ende', 0], 'boe', .4], [['k1', 2], 'vibkurz', .6], [['k1', 'ende', .3], 'herz', .7],
  ],
};
