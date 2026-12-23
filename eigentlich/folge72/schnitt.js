// Folge 72 „Der Vogel und die Wunde“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .1], [['b3', 0], 2, .1], [['b4', 0], 3, .1]], zeige: v => v < .9 ? '' : zahl('Tag ' + Math.round(v), '', '#fff', 170, 310) },
  schnitt: [
    { s: 'nashorn', raum: 'garten', ohne: 1, kam: [[480, 1200, 1.2], [340, 1160, 1.5]], c: { n: 1, wunde: 1, pickt: ['h1', 0] } },
    { ab: ['a1', 0], s: 'nashorn', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [480, 1100, 1.08]], c: {} },
    { ab: ['a2', 0], s: 'nashorn', raum: 'garten', ohne: 1, kam: [[480, 1200, 1.2], [560, 1100, 1.05]], c: { zecken: 1, fern: 1, pickt: ['a2', 1], alarm: ['a2', 11] } },
    { ab: ['b1', 0], s: 'nashorn', raum: 'garten', kam: [[540, 1000, 1.04], [380, 1140, 1.35]], c: { wunde: .35 } },
    { ab: ['b2', 0], s: 'nashorn', raum: 'garten', kam: [[360, 1140, 1.4], [340, 1140, 1.6]], c: { wunde0: .35, wunde: .9, ab: ['b2', 0], pickt: ['b2', 0] } },
    { ab: ['b3', 0], s: 'nashorn', raum: 'garten', kam: [[540, 1000, 1.04], [360, 1140, 1.4]], c: { n: 1, wunde0: .4, wunde: 1, ab: ['b3', 5], pickt: ['b3', 6] } },
    { ab: ['b4', 0], s: 'nashorn', raum: 'still', kam: [[480, 1160, 1.2], [700, 1200, 1.35]], c: { n: 1, wunde: 1.1, pickt: ['b4', 1], auge: 'muede', nick: 10, traene: 1 } },
    { ab: ['c1', 0], s: 'nashorn', raum: 'still', kam: [[560, 1160, 1.2], [540, 960, 1.0]], c: { n: 2, wunde: 1.1, auge: 'muede', nick: 10 } },
    { ab: ['d1', 0], s: 'klingelt', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [480, 980, 1.05]], c: {} },
    { ab: ['d2', 0], s: 'fragt', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.02]], c: { f: ['d2', 1] } },
    { ab: ['d3', 0], s: 'nein', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [440, 940, 1.08]], c: { n: ['d3', 1] } },
    { ab: ['d4', 0], s: 'weint', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.02]], c: { g: ['d4', 6] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 1080, 1.1]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[480, 1080, 1.1], [540, 1100, 1.16]], c: { frage: ['k1', 0] } },
  ],
  klang: [
    [['h1', 1], 'vogel', .5], [['h1', 4], 'knack', .5], [['h1', 'ende', 0], 'tropfen', .6], [['a1', 6], 'fluegel', .5], [['a2', 2], 'knack', .4], [['a2', 11], 'vogel', .9], [['b1', 'ende', 0], 'tropfen', .4], [['b2', 2], 'knack', .5], [['b2', 'ende', 0], 'tropfen', .6], [['b3', 7], 'knack', .7], [['b3', 'ende', 0], 'tropfen', .6], [['b4', 'ende', .1], 'stille', .7], [['c1', 'ende', 0], 'herz', .5],
    [['d1', 0], 'vibrieren', .7], [['d2', 1], 'plopp', .4], [['d3', 1], 'plopp', .3], [['d4', 2], 'seufzer', .6], [['d4', 6], 'plopp', .4], [['e1', 'ende', 0], 'herz', .5], [['k1', 0], 'fluegel', .6], [['k1', 4], 'knack', .6], [['k1', 'ende', .4], 'herz', .8],
  ],
};
