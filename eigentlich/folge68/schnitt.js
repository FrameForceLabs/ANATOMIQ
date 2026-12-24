// Folge 68 „Das falsche Licht“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b3', 0], 10, .6], [['b4', 0], 50, .9], [['b5', 0], 100, 1], [['d3', 0], 100, .1], [['k1', 2], 90, 2.6]], zeige: v => zahl(Math.round(v) + ' m', 'WEG VOM MEER', v > 60 ? '#FF9A6A' : v > 20 ? '#FFD25A' : '#BFE0FF', 170, 310) },
  schnitt: [
    { s: 'strand', raum: 'see', ohne: 1, kam: [[540, 1040, 1.05], [600, 1240, 1.22]], c: { geht: 1, park: .9, x0: 260, x1: 560, los: ['h1', 0] } },
    { ab: ['a1', 0], s: 'strand', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [460, 1200, 1.12]], c: { schluepft: ['a1', 3], park: .3 } },
    { ab: ['a2', 0], s: 'strand', raum: 'see', ohne: 1, kam: [[460, 1300, 1.2], [540, 1000, 1.02]], c: { schluepft: ['a1', 3], park: .3, regel: ['a2', 8] } },
    { ab: ['b1', 0], s: 'mond', raum: 'see', kam: [[540, 960, 1.0], [540, 1040, 1.06]], c: {} },
    { ab: ['b2', 0], s: 'strand', raum: 'strasse', kam: [[540, 960, 1.0], [780, 960, 1.2]], c: { geht: 1, park: 1, x0: 240, x1: 300, los: ['b2', 0] } },
    { ab: ['b3', 0], s: 'strand', raum: 'strasse', kam: [[540, 1000, 1.03], [560, 1160, 1.12]], c: { geht: 1, park: .9, x0: 240, x1: 560, los: ['b3', 0] } },
    { ab: ['b4', 0], s: 'strand', raum: 'strasse', kam: [[560, 1100, 1.08], [660, 1160, 1.16]], c: { geht: 1, park: 1, x0: 420, x1: 760, los: ['b4', 0] } },
    { ab: ['b5', 0], s: 'strand', raum: 'strasse', kam: [[640, 1160, 1.14], [540, 960, 1.0]], c: { geht: 1, park: 1.2, meer: 0, x0: 500, x1: 800, los: ['b5', 0], s: .8 } },
    { ab: ['c1', 0], s: 'strand', raum: 'still', kam: [[700, 1240, 1.3], [640, 1100, 1.1]], c: { park: 1.2, meer: 0, x0: 760, x1: 780, los: ['c1', 0] } },
    { ab: ['d1', 0], s: 'leuchtet', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { chef: ['d1', 3], auto: ['d1', 6], haus: ['d1', 10] } },
    { ab: ['d2', 0], s: 'leuchtet', raum: 'uhr', ohne: 1, kam: [[540, 980, 1.03], [500, 1000, 1.08]], c: { chef: ['d1', 3], auto: ['d1', 6], haus: ['d1', 10], froh: 1 } },
    { ab: ['d3', 0], s: 'auto', raum: 'nacht', kam: [[540, 960, 1.0], [480, 1200, 1.14]], c: {} },
    { ab: ['e1', 0], s: 'auto', raum: 'see', kam: [[480, 1200, 1.14], [540, 1040, 1.03]], c: { meer: ['e1', 1] } },
    { ab: ['k1', 0], s: 'schluss', raum: 'see', kam: [[540, 960, 1.0], [500, 1020, 1.06]], c: { frage: ['k1', 2] } },
  ],
  klang: [
    [['h1', 0], 'laufen', .6], [['h1', 'ende', 0], 'dunkel', .6], [['a1', 'ende', 0], 'platsch', .3], [['a2', 3], 'knack', .7], [['a2', 8], 'plopp', .4], [['b1', 'ende', 0], 'platsch', .4], [['b2', 'ende', 0], 'schalter', .6], [['b3', 2], 'laufen', .6], [['b4', 2], 'laufen', .6], [['b5', 2], 'laufen', .5], [['b5', 'ende', .1], 'stille', .7], [['c1', 'ende', 0], 'flackern', .5],
    [['d1', 3], 'schalter', .6], [['d1', 6], 'schalter', .6], [['d1', 10], 'schalter', .6], [['d2', 'ende', 0], 'seufzer', .4], [['e1', 1], 'platsch', .4], [['k1', 2], 'platsch', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
