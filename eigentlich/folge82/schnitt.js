// Folge 82 „Das Gesicht, das alle hassen“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .1], [['b2', 0], 7, .7], [['c1', 0], 17, 1]], zeige: v => v < .9 ? '' : zahl('Jahr ' + Math.round(v), '', '#fff', 170, 310) },
  schnitt: [
    { s: 'kraehen', raum: 'strasse', ohne: 1, kam: [[600, 1000, 1.05], [660, 1040, 1.16]], c: { zahl: 7, flug: 1, n: 1 } },
    { ab: ['a1', 0], s: 'netz', raum: 'garten', ohne: 1, kam: [[540, 1200, 1.12], [480, 1300, 1.25]], c: {} },
    { ab: ['a2', 0], s: 'netz', raum: 'garten', ohne: 1, kam: [[740, 1000, 1.3], [540, 960, 1.0]], c: { frei: ['a2', 6] } },
    { ab: ['b1', 0], s: 'kraehen', raum: 'strasse', kam: [[540, 960, 1.0], [600, 1000, 1.05]], c: { zahl: 4 } },
    { ab: ['b2', 0], s: 'kraehen', raum: 'strasse', kam: [[540, 960, 1.0], [600, 1020, 1.08]], c: { zahl: 12, flug: 1, n: 2 } },
    { ab: ['b3', 0], s: 'kraehen', raum: 'strasse', kam: [[480, 1200, 1.12], [360, 1400, 1.4]], c: { zahl: 6, jung: 1, n: 2 } },
    { ab: ['b4', 0], s: 'kraehen', raum: 'garten', kam: [[540, 1200, 1.1], [520, 1240, 1.16]], c: { zahl: 0, lehrt: ['b4', 1], nach: ['b4', 5], n: 2 } },
    { ab: ['c1', 0], s: 'kraehen', raum: 'garten', kam: [[600, 1000, 1.05], [540, 960, 1.0]], c: { zahl: 5, still: 1, n: 3, gehtweg: ['c1', 3] } },
    { ab: ['d1', 0], s: 'feier', raum: 'wohnzimmer', ohne: 1, kam: [[540, 1000, 1.03], [760, 1100, 1.25]], c: {} },
    { ab: ['d2', 0], s: 'feier', raum: 'wohnzimmer', ohne: 1, kam: [[480, 960, 1.05], [440, 980, 1.1]], c: {} },
    { ab: ['d3', 0], s: 'feier', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 960, 1.05]], c: { schaut: 1, frag: ['d3', 0], weiss: ['d3', 4] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [420, 960, 1.1]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[480, 960, 1.05], [560, 1000, 1.05]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 1], 'krach', .4], [['h1', 'ende', 0], 'fluegel', .7], [['a1', 5], 'fluegel', .5], [['a2', 3], 'aermel', .4], [['a2', 6], 'fluegel', .8], [['b1', 6], 'fluegel', .6], [['b2', 3], 'fluegel', .7], [['b2', 'ende', 0], 'fluegel', .6], [['b3', 1], 'vogel', .5], [['b4', 1], 'plopp', .4], [['c1', 3], 'schritt', .5], [['c1', 5], 'schritt', .5], [['c1', 'ende', -.4], 'stille', .8],
    [['d1', 'ende', 0], 'klirr', .3], [['d2', 'ende', 0], 'seufzer', .4], [['d3', 1], 'plopp', .4], [['d3', 5], 'plopp', .4], [['d3', 'ende', 0], 'stille', .5], [['k1', 1], 'fluegel', .6], [['k1', 'ende', .4], 'herz', .8],
  ],
};
