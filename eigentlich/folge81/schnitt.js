// Folge 81 „Der Baum in der Schale“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 10, .2], [['b2', 0], 20, .5], [['b3', 0], 30, .5], [['b4', 0], 50, .7]], zeige: v => v < 5 ? '' : zahl(Math.round(v) + ' cm', '', '#fff', 180, 310) },
  schnitt: [
    { s: 'bonsai', raum: 'still', ohne: 1, kam: [[480, 1100, 1.05], [480, 1140, 1.12]], c: { u: .7, gross: 1, schnipp: ['h1', 6] } },
    { ab: ['a1', 0], s: 'bonsai', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 1160, 1.12]], c: { u: 1 } },
    { ab: ['a2', 0], s: 'bonsai', raum: 'still', ohne: 1, kam: [[480, 1160, 1.12], [470, 1380, 1.6]], c: { u: 1 } },
    { ab: ['b1', 0], s: 'bonsai', raum: 'still', kam: [[500, 1100, 1.08], [500, 1180, 1.16]], c: { n: 1, u0: 0, u: .15, w: ['b1', 0], schnipp: ['b1', 5] } },
    { ab: ['b2', 0], s: 'wurzeln', raum: 'still', kam: [[500, 1100, 1.06], [500, 1160, 1.12]], c: { schnipp: ['b2', 6] } },
    { ab: ['b3', 0], s: 'bonsai', raum: 'still', kam: [[500, 1100, 1.06], [500, 1200, 1.3]], c: { u: .6, draht: 1, hand: 1 } },
    { ab: ['b4', 0], s: 'bonsai', raum: 'still', kam: [[500, 1060, 1.05], [560, 980, 1.0]], c: { n: 1, u0: .6, u: 1, w: ['b4', 0], draht: 1, schoen: ['b4', 7] } },
    { ab: ['c1', 0], s: 'erde', raum: 'garten', ohne: 1, kam: [[540, 1300, 1.3], [540, 960, 1.0]], c: { w: ['c1', 3] } },
    { ab: ['d1', 0], s: 'kind', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { leise: 1, sagt: ['d1', 5], z: 'Sei nicht|so laut!' } },
    { ab: ['d2', 0], s: 'kind', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { r: 'tafel', tafel: 1, leise: 1, sagt: ['d2', 4], z: 'Frag nicht|so viel!' } },
    { ab: ['d3', 0], s: 'erwachsen', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [440, 960, 1.08]], c: { sagt: ['d3', 5] } },
    { ab: ['e1', 0], s: 'schale', raum: 'still', ohne: 1, kam: [[540, 1100, 1.1], [540, 1160, 1.22]], c: {} },
    { ab: ['k1', 0], s: 'schale', raum: 'garten', ohne: 1, kam: [[540, 1100, 1.08], [540, 980, 1.02]], c: { frage: ['k1', 3] } },
  ],
  klang: [
    [['h1', 6], 'schnitt', .8], [['h1', 'ende', 0], 'zettel', .4], [['a1', 6], 'vogel', .4], [['b1', 6], 'schnitt', .8], [['b2', 6], 'schnitt', .8], [['b3', 3], 'seilfall', .4], [['b3', 'ende', 0], 'knarren', .5], [['b4', 7], 'plopp', .4], [['c1', 'ende', -1], 'boe', .4], [['c1', 'ende', 0], 'vogel', .6],
    [['d1', 5], 'treffer', .5], [['d2', 4], 'treffer', .5], [['d3', 5], 'plopp', .3], [['d3', 'ende', 0], 'seufzer', .4], [['e1', 'ende', 0], 'stille', .5], [['k1', 3], 'klirr', .5], [['k1', 'ende', .4], 'herz', .8],
  ],
};
