// Folge 71 „Was die Eidechse zurücklässt“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['c1', 0], 1, .1], [['c2', 0], 8, 1], [['d1', 0], 1, .1]], zeige: v => v < .9 ? '' : zahl('Woche ' + Math.round(v), '', '#fff', 160, 310) },
  beben: [[['b2', 1], 26]],
  schnitt: [
    { s: 'fest', raum: 'garten', ohne: 1, kam: [[540, 1200, 1.15], [480, 1360, 1.35]], c: { reisst: ['h1', 4] } },
    { ab: ['a1', 0], s: 'fest', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [460, 1200, 1.14]], c: {} },
    { ab: ['a2', 0], s: 'fest', raum: 'garten', ohne: 1, kam: [[660, 1300, 1.4], [400, 1300, 1.4]], c: {} },
    { ab: ['b1', 0], s: 'fest', raum: 'still', ohne: 1, kam: [[400, 1360, 1.5], [380, 1400, 1.7]], c: { stellen: 1 } },
    { ab: ['b2', 0], s: 'fest', raum: 'garten', ohne: 1, kam: [[420, 1300, 1.4], [600, 1200, 1.15]], c: { reisst: ['b2', 2] } },
    { ab: ['b3', 0], s: 'pfote', raum: 'garten', ohne: 1, kam: [[380, 1300, 1.25], [600, 1100, 1.05]], c: {} },
    { ab: ['b4', 0], s: 'vorrat', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 1140, 1.1]], c: { v: ['b4', 3] } },
    { ab: ['c1', 0], s: 'neu', raum: 'garten', kam: [[540, 960, 1.0], [540, 1160, 1.08]], c: { ab: ['c1', 0] } },
    { ab: ['c2', 0], s: 'neu', raum: 'garten', kam: [[540, 1160, 1.08], [560, 1240, 1.16]], c: { ab: ['c2', 0], x0: 420, waechst: ['c2', 0] } },
    { ab: ['d1', 0], s: 'auszug', raum: 'strasse', kam: [[540, 960, 1.0], [500, 1040, 1.06]], c: {} },
    { ab: ['d2', 0], s: 'zurueck', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [460, 900, 1.08]], c: {} },
    { ab: ['d3', 0], s: 'leute', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { sagt: ['d3', 3] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[300, 1000, 1.3], [500, 1000, 1.04]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [640, 1040, 1.12]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 1], 'aermel', .6], [['h1', 4], 'riss', .9], [['h1', 'ende', 0], 'laufen', .6], [['a1', 5], 'treffer', .6], [['a2', 1], 'seilfall', .4], [['a2', 'ende', 0], 'aermel', .6], [['b1', 'ende', -.2], 'knack', .5], [['b2', 2], 'riss', 1], [['b2', 'ende', .1], 'laufen', .7], [['b3', 5], 'stille', .6], [['b4', 3], 'plopp', .4], [['c1', 2], 'laufen', .4], [['c2', 3], 'vogel', .5], [['c2', 'ende', 0], 'laufen', .5],
    [['d1', 2], 'rollen', .6], [['d1', 'ende', 0], 'tuerzu', .7], [['d2', 'ende', 0], 'stille', .6], [['d3', 3], 'plopp', .4], [['e1', 5], 'aermel', .5], [['k1', 1], 'vogel', .5], [['k1', 'ende', .4], 'herz', .8],
  ],
};
