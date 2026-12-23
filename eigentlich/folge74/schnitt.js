// Folge 74 „Der Baum und der Draht“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a2', 0], 1, .1], [['b1', 0], 5, .6], [['b2', 0], 10, .8], [['c1', 0], 20, 1.4], [['c2', 0], 40, 1.6], [['d1', 0], 8, .1]], zeige: v => v < .9 ? '' : zahl('Jahr ' + Math.round(v), '', '#fff', 160, 310) },
  schnitt: [
    { s: 'baum', raum: 'garten', ohne: 1, kam: [[540, 1240, 1.6], [540, 1000, 1.04]], c: { j: 26, n: 1 } },
    { ab: ['a1', 0], s: 'baum', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1100, 1.08]], c: { j: 0 } },
    { ab: ['a2', 0], s: 'baum', raum: 'garten', kam: [[540, 1100, 1.08], [540, 1260, 1.3]], c: { j0: 0, j: 1, ab: ['a2', 0] } },
    { ab: ['b1', 0], s: 'baum', raum: 'garten', kam: [[540, 1200, 1.2], [540, 1280, 1.45]], c: { j0: 1, j: 5, ab: ['b1', 0], n: 1 } },
    { ab: ['b2', 0], s: 'baum', raum: 'sturm', kam: [[540, 1200, 1.2], [540, 1290, 1.6]], c: { j0: 5, j: 10, ab: ['b2', 0], n: 2, harz: 1 } },
    { ab: ['b3', 0], s: 'baum', raum: 'still', kam: [[540, 1200, 1.3], [540, 960, 1.0]], c: { j: 11, n: 2, harz: 1 } },
    { ab: ['b4', 0], s: 'baum', raum: 'garten', kam: [[540, 960, 1.0], [540, 940, 1.03]], c: { j0: 11, j: 17, ab: ['b4', 5], n: 0 } },
    { ab: ['c1', 0], s: 'baum', raum: 'garten', kam: [[540, 1200, 1.25], [540, 1260, 1.4]], c: { j0: 15, j: 22, d: 3, ab: ['c1', 2], n: 1 } },
    { ab: ['c2', 0], s: 'baum', raum: 'garten', kam: [[540, 1160, 1.12], [540, 960, 1.0]], c: { j0: 22, j: 40, d: 2.4, ab: ['c2', 0], n: 0 } },
    { ab: ['d1', 0], s: 'bild', raum: 'still', kam: [[540, 960, 1.0], [600, 920, 1.06]], c: {} },
    { ab: ['d2', 0], s: 'leute', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [520, 980, 1.03]], c: { sagt: ['d2', 3] } },
    { ab: ['d3', 0], s: 'suppe', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [580, 1060, 1.08]], c: {} },
    { ab: ['e1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [440, 1020, 1.08]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[440, 1020, 1.08], [380, 1060, 1.2]], c: { frage: ['k1', 0] } },
  ],
  klang: [
    [['h1', 1], 'metall', .5], [['h1', 'ende', 0], 'knarren', .5], [['a1', 6], 'vogel', .5], [['a2', 3], 'seilfall', .3], [['b1', 3], 'knarren', .5], [['b2', 3], 'schnitt', .6], [['b2', 'ende', 0], 'donner', .5], [['b3', 'ende', .1], 'stille', .8], [['b4', 'ende', -.3], 'boe', .4], [['c1', 4], 'knarren', .5], [['c2', 'ende', 0], 'vogel', .6],
    [['d1', 'ende', 0], 'stille', .5], [['d2', 3], 'plopp', .4], [['d3', 5], 'blubb', .5], [['e1', 'ende', 0], 'boe', .3], [['k1', 0], 'herz', .6], [['k1', 'ende', .4], 'herz', .8],
  ],
};
