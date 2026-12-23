// Folge 79 „Das Licht im Gesicht“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 100, .1], [['b2', 0], 70, .5], [['b3', 0], 50, .5], [['b4', 0], 30, .5], [['b5', 0], 10, .7], [['c1', 0], 0, .1]], zeige: v => v < 5 ? '' : zahl(Math.round(v) + ' m', '', v < 40 ? '#FF8A6A' : '#fff', 180, 310) },
  schnitt: [
    { s: 'strasse', raum: 'strasse', ohne: 1, kam: [[540, 1200, 1.05], [640, 1340, 1.3]], c: { auto: -200, rollt: 500, ab: ['h1', 0], starr: 1 } },
    { ab: ['a1', 0], s: 'strasse', raum: 'nacht', ohne: 1, kam: [[700, 1300, 1.3], [640, 1300, 1.8]], c: { licht: 0, rx: 620 } },
    { ab: ['a2', 0], s: 'strasse', raum: 'nacht', ohne: 1, kam: [[640, 1200, 1.2], [540, 1000, 1.02]], c: { licht: 0, rx: 620 } },
    { ab: ['b1', 0], s: 'strasse', raum: 'strasse', kam: [[540, 960, 1.0], [540, 1060, 1.05]], c: { punkt: 420, rx: 760 } },
    { ab: ['b2', 0], s: 'weiss', raum: 'still', kam: [[540, 960, 1.0], [540, 960, 1.06]], c: { ab: ['b2', 0] } },
    { ab: ['b3', 0], s: 'strasse', raum: 'strasse', kam: [[640, 1100, 1.1], [560, 1060, 1.04]], c: { auto: -330, starr: 1, frage: 1 } },
    { ab: ['b4', 0], s: 'strasse', raum: 'strasse', kam: [[480, 1200, 1.1], [540, 1240, 1.12]], c: { auto: -120, rollt: 200, ab: ['b4', 0], starr: 1, rx: 830, z: 'Lauf doch!', sagt: ['b4', 6] } },
    { ab: ['b5', 0], s: 'strasse', raum: 'nacht', kam: [[540, 1200, 1.08], [600, 1240, 1.14]], c: { auto: 150, starr: 1, rx: 850, aus: ['b5', 3] } },
    { ab: ['c1', 0], s: 'strasse', raum: 'nacht', ohne: 1, kam: [[600, 1200, 1.1], [540, 1000, 1.02]], c: { auto: 150, licht: 0, rx: 700, springt: ['c1', 5] } },
    { ab: ['d1', 0], s: 'mathe', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.03]], c: { z: 'Das ist doch|einfach.', sagt: ['d1', 7], zettel: ['d1', 4] } },
    { ab: ['d2', 0], s: 'mathe', raum: 'wohnzimmer', ohne: 1, kam: [[540, 980, 1.03], [420, 1040, 1.16]], c: { laut: 1, z: 'SIEBEN MAL|ACHT!', sagt: ['d2', 5], gr: 74 } },
    { ab: ['d3', 0], s: 'mathe', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.03]], c: { laut: 1, z: 'Er will|einfach nicht.', sagt: ['d3', 2] } },
    { ab: ['e1', 0], s: 'blende', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 900, 1.12]], c: {} },
    { ab: ['k1', 0], s: 'blende', raum: 'wohnzimmer', ohne: 1, kam: [[560, 900, 1.08], [560, 1100, 1.1]], c: { frage: ['k1', 5] } },
  ],
  klang: [
    [['h1', 1], 'rollen', .7], [['h1', 5], 'bremse', .5], [['a1', 6], 'boe', .3], [['a2', 'ende', 0], 'zettel', .3], [['b1', 3], 'rollen', .5], [['b2', 2], 'schalter', .6], [['b3', 4], 'herz', .7], [['b4', 3], 'krach', .4], [['b4', 5], 'plopp', .5], [['b5', 'ende', -.8], 'schalter', .8], [['b5', 'ende', .1], 'stille', .8], [['c1', 5], 'sprung', .7], [['c1', 'ende', 0], 'laufen', .5],
    [['d1', 7], 'plopp', .4], [['d2', 5], 'treffer', .6], [['d3', 2], 'plopp', .4], [['e1', 'ende', 0], 'stille', .6], [['k1', 5], 'schalter', .7], [['k1', 'ende', .4], 'herz', .8],
  ],
};
