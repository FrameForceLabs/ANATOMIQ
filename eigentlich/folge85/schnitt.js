// Folge 85 „Die vergessene Nuss“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b3', 0], 10, .8], [['b4', 0], 50, 1]], zeige: v => v < 1 ? '' : zahl('+' + Math.round(v) + ' Jahre', '', '#fff', 160, 310) },
  schnitt: [
    { s: 'baum', raum: 'garten', ohne: 1, kam: [[540, 1300, 1.15], [560, 1080, 1.0]], c: { horn: 1, h: 900, r: 300, dick: 90, ab: ['h1', 4] } },
    { ab: ['a1', 0], s: 'horn', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [500, 1240, 1.15]], c: { graebt: 1, nuss: 1, loch: 1 } },
    { ab: ['a2', 0], s: 'horn', raum: 'garten', ohne: 1, kam: [[540, 1100, 1.05], [560, 1200, 1.12]], c: { nuesse: 1, n0: ['a2', 0], n1: ['a2', 2], n2: ['a2', 4], x: 560, s: .95 } },
    { ab: ['b1', 0], s: 'horn', raum: 'still', ohne: 1, kam: [[540, 1100, 1.05], [560, 1160, 1.12]], c: { n: 1, sucht: 1, graebt: 1, frage: 1 } },
    { ab: ['b2', 0], s: 'keim', raum: 'garten', ohne: 1, kam: [[540, 1400, 1.35], [540, 1240, 1.12]], c: { ab: ['b2', 2] } },
    { ab: ['b3', 0], s: 'baum', raum: 'garten', kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { du: 1, h: 760, r: 200, dick: 46, ab: ['b3', 0], bx: 660 } },
    { ab: ['b4', 0], s: 'baum', raum: 'garten', kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { kinder: 1, h: 900, r: 330, dick: 100, ab: ['b4', 0], bx: 600 } },
    { ab: ['c1', 0], s: 'horn', raum: 'garten', ohne: 1, kam: [[540, 1200, 1.12], [540, 1060, 1.02]], c: { nuss: 1, weg: ['c1', 4] } },
    { ab: ['d1', 0], s: 'schule', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: { sagt: ['d1', 7] } },
    { ab: ['d2', 0], s: 'heute', raum: 'still', ohne: 1, kam: [[480, 960, 1.0], [440, 960, 1.06]], c: { er: 1 } },
    { ab: ['d3', 0], s: 'heute', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 940, 1.06]], c: {} },
    { ab: ['e1', 0], s: 'heute', raum: 'still', ohne: 1, kam: [[720, 760, 1.35], [540, 940, 1.02]], c: {} },
    { ab: ['k1', 0], s: 'heute', raum: 'still', ohne: 1, kam: [[540, 940, 1.02], [520, 960, 1.06]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 1], 'plopp', .4], [['h1', 'ende', 0], 'vogel', .5], [['a1', 7], 'schrubben', .4], [['a2', 1], 'plopp', .5], [['a2', 3], 'plopp', .5], [['a2', 5], 'plopp', .5], [['b1', 3], 'schrubben', .4], [['b1', 'ende', 0], 'stille', .5], [['b2', 4], 'knack', .5], [['b3', 0], 'wisch', .4], [['b4', 0], 'wisch', .4], [['b4', 'ende', 0], 'vogel', .5], [['c1', 4], 'laufen', .4],
    [['d1', 7], 'plopp', .5], [['d2', 'ende', 0], 'ticken', .4], [['d3', 'ende', 0], 'herz', .5], [['e1', 'ende', 0], 'herz', .5], [['k1', 1], 'plopp', .3], [['k1', 'ende', .4], 'herz', .8],
  ],
};
