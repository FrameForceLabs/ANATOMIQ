// Folge 80 „Dreißig Männer an Deck“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b4', 0], 100, .3], [['b5', 0], 1000, 1.2], [['b6', 0], 1300, 1.2], [['d1', 0], 0, .1]], zeige: v => v < 10 ? '' : zahl(Math.round(v / 10) * 10 + ' m', 'GEFAHREN', v > 900 ? '#FF8A6A' : '#fff', 170, 310) },
  schnitt: [
    { s: 'meer', raum: 'see', ohne: 1, kam: [[540, 1100, 1.2], [540, 1040, 1.08]], c: { test: ['h1', 0], stark: 24, leute: 1 } },
    { ab: ['a1', 0], s: 'meer', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.06]], c: { segel: 0 } },
    { ab: ['a2', 0], s: 'koenig', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 940, 1.06]], c: { sagt: ['a2', 3] } },
    { ab: ['b1', 0], s: 'meer', raum: 'see', ohne: 1, kam: [[540, 1100, 1.1], [540, 1240, 1.5]], c: { segel: 0, leute: 1, test: ['b1', 7], stark: 5 } },
    { ab: ['b2', 0], s: 'meer', raum: 'see', ohne: 1, kam: [[540, 1060, 1.08], [540, 1140, 1.2]], c: { segel: 0, leute: 1, test: ['b2', 0], stark: 26 } },
    { ab: ['b3', 0], s: 'admiral', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [580, 980, 1.04]], c: { sagt: ['b3', 2], z: 'Aufhören!' } },
    { ab: ['b4', 0], s: 'meer', raum: 'see', kam: [[540, 960, 1.0], [560, 1000, 1.04]], c: { faehrt: 1, ab: ['b4', 0], jubel: 1 } },
    { ab: ['b5', 0], s: 'meer', raum: 'sturm', kam: [[540, 1040, 1.05], [560, 1120, 1.14]], c: { n: 1, ufer: 0, wind: 1, kippt: ['b5', 3] } },
    { ab: ['b6', 0], s: 'meer', raum: 'sturm', kam: [[540, 1120, 1.12], [540, 1000, 1.02]], c: { n: 1, ufer: 0, kippt: ['b5', 3], sinkt: ['b6', 0] } },
    { ab: ['b6', 'ende', -.5], s: 'grund', raum: 'still', kam: [[540, 960, 1.0], [540, 1100, 1.1]], c: {} },
    { ab: ['d1', 0], s: 'meeting', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { sagt: ['d1', 5], z: 'Hat noch jemand|Bedenken?' } },
    { ab: ['d2', 0], s: 'meeting', raum: 'buero', ohne: 1, kam: [[480, 1000, 1.08], [660, 1000, 1.12]], c: { schaut: 1 } },
    { ab: ['d3', 0], s: 'meeting', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { sagt: ['d3', 6], z: 'Super.|Dann los!' } },
    { ab: ['e1', 0], s: 'meeting', raum: 'see', ohne: 1, kam: [[540, 860, 1.1], [540, 660, 1.5]], c: { kipp: 1 } },
    { ab: ['k1', 0], s: 'meeting', raum: 'still', ohne: 1, kam: [[480, 960, 1.05], [420, 980, 1.12]], c: { kipp: 1, schaut: 1, frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 1], 'laufen', .6], [['h1', 5], 'knarren', .8], [['a1', 'ende', 0], 'platsch', .4], [['a2', 3], 'plopp', .5], [['b1', 7], 'laufen', .7], [['b2', 0], 'laufen', .7], [['b2', 1], 'knarren', .7], [['b2', 'ende', 0], 'knarren', .9], [['b3', 2], 'treffer', .5], [['b3', 'ende', 0], 'papier', .4], [['b4', 2], 'vogel', .5], [['b5', 2], 'boe', .9], [['b5', 5], 'platsch', .9], [['b6', 1], 'platsch', .8], [['b6', 'ende', -.5], 'blubb', .7], [['b6', 'ende', .1], 'stille', .8],
    [['d1', 5], 'plopp', .4], [['d2', 'ende', 0], 'ticken', .5], [['d3', 2], 'stille', .5], [['d3', 6], 'plopp', .4], [['e1', 4], 'knarren', .6], [['k1', 'ende', .4], 'herz', .8],
  ],
};
