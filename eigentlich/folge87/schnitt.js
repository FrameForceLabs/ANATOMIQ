// Folge 87 „Der Vogel, der schrie“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a2', 0], 50, .5], [['b1', 0], 80, .6], [['b2', 0], 100, .5], [['b3', 4], 10, .5]], zeige: v => v < 1 ? '' : kasten(220, 170, 640, 200, 40, '#14182C99', 0) + text(540, 250, 'Straßenlärm', 72, '#fff', mitte) + kasten(240, 290, 600, 56, 28, '#00000055', 0) + kasten(246, 296, 588 * v / 100, 44, 22, v > 70 ? '#FF5A4A' : v > 30 ? '#FFC24A' : '#7ADB8A', 0) },
  schnitt: [
    { s: 'strasse', raum: 'strasse', ohne: 1, kam: [[500, 1200, 1.3], [520, 1160, 1.1]], c: { laut: 1, autos: 4 } },
    { ab: ['a1', 0], s: 'strasse', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [480, 1100, 1.15]], c: { laut: .2, autos: 2, stumm: 1 } },
    { ab: ['a2', 0], s: 'strasse', raum: 'strasse', kam: [[540, 1060, 1.04], [500, 1120, 1.12]], c: { laut: .6, autos: 4 } },
    { ab: ['b1', 0], s: 'strasse', raum: 'strasse', kam: [[520, 1100, 1.06], [500, 1140, 1.16]], c: { laut: 1, autos: 7 } },
    { ab: ['b2', 0], s: 'strasse', raum: 'strasse', kam: [[540, 1060, 1.03], [600, 1080, 1.06]], c: { laut: 1, autos: 7, zweiter: 1, s: 1.2 } },
    { ab: ['b3', 0], s: 'strasse', raum: 'still', kam: [[540, 1160, 1.1], [540, 1000, 1.0]], c: { leise: 1, stumm: 1, laut: 0 } },
    { ab: ['b4', 0], s: 'strasse', raum: 'garten', kam: [[500, 1120, 1.1], [500, 1160, 1.2]], c: { leise: 1, laut: 0, noten: 1 } },
    { ab: ['c1', 0], s: 'strasse', raum: 'garten', ohne: 1, kam: [[500, 1120, 1.12], [540, 1020, 1.0]], c: { leise: 1, laut: 0, noten: 1, zweiter: 1, hoert: 1, s: 1.2 } },
    { ab: ['d1', 0], s: 'daheim', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [520, 1000, 1.05]], c: { eltern: 1, schreit: 1 } },
    { ab: ['d2', 0], s: 'daheim', raum: 'wohnzimmer', ohne: 1, kam: [[440, 1000, 1.08], [380, 1020, 1.16]], c: { eltern: 1 } },
    { ab: ['d3', 0], s: 'daheim', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { lehrer: 1, sagt: ['d3', 2] } },
    { ab: ['e1', 0], s: 'ruhe', raum: 'garten', ohne: 1, kam: [[480, 1100, 1.15], [520, 1060, 1.05]], c: {} },
    { ab: ['k1', 0], s: 'ruhe', raum: 'garten', ohne: 1, kam: [[540, 1060, 1.05], [560, 1040, 1.0]], c: { frage: ['k1', 0] } },
  ],
  klang: [
    [['h1', 1], 'vogel', .8], [['h1', 5], 'rollen', .5], [['h1', 'ende', 0], 'stille', .8], [['a1', 5], 'vogel', .4], [['a2', 1], 'rollen', .6], [['a2', 'ende', 0], 'vogel', .7], [['b1', 1], 'rollen', .7], [['b1', 4], 'vogel', .8], [['b2', 4], 'krach', .3], [['b3', 3], 'abbruch', .5], [['b3', 'ende', 0], 'stille', .8], [['b4', 'ende', 0], 'vogel', .3], [['c1', 'ende', 0], 'vogel', .3],
    [['d1', 'ende', -.6], 'krach', .4], [['d2', 'ende', 0], 'tuerzu', .5], [['d3', 2], 'plopp', .4], [['e1', 'ende', 0], 'vogel', .3], [['k1', 0], 'schritt', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
