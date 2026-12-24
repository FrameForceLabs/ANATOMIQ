// Folge 70 „Die dritte Nacht“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a2', 0], 1, .1], [['a3', 0], 2, .1]], zeige: v => v < .9 ? '' : zahl('Nacht ' + Math.round(v), '', v > 1.5 ? '#FF8A7A' : '#fff', 160, 310) },
  schnitt: [
    { s: 'hoehle', raum: 'still', ohne: 1, kam: [[540, 960, 1.03], [540, 1100, 1.25]], c: { zitter: 1, blass: .9, zu: 1 } },
    { ab: ['a1', 0], s: 'hoehle', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { gruppe: 1, satt1: .5 } },
    { ab: ['a2', 0], s: 'hoehle', raum: 'nacht', kam: [[540, 960, 1.0], [540, 1040, 1.06]], c: { blass: .3, leer: ['a2', 2] } },
    { ab: ['a3', 0], s: 'hoehle', raum: 'still', kam: [[540, 1040, 1.06], [540, 1100, 1.18]], c: { blass: .8, zitter: 1, zu: 1, leer: ['a3', 2] } },
    { ab: ['b1', 0], s: 'hoehle', raum: 'nacht', kam: [[540, 960, 1.0], [620, 960, 1.06]], c: { zwei: 1, blass: .8, zitter: 1, zu: 1 } },
    { ab: ['b2', 0], s: 'hoehle', raum: 'nacht', kam: [[540, 960, 1.0], [540, 1040, 1.12]], c: { zwei: 1, blass: .6, warm: .4, gibt: ['b2', 1] } },
    { ab: ['b3', 0], s: 'hoehle', raum: 'nacht', kam: [[540, 1040, 1.12], [540, 960, 1.0]], c: { zwei: 1, warm: 1, satt1: .6, satt2: .5 } },
    { ab: ['c1', 0], s: 'pfeile', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { zurueck: ['c1', 7] } },
    { ab: ['d1', 0], s: 'umzug', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [500, 1000, 1.05]], c: {} },
    { ab: ['d2', 0], s: 'telefon', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [480, 1160, 1.12]], c: {} },
    { ab: ['d3', 0], s: 'boden', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 1100, 1.12]], c: {} },
    { ab: ['d4', 0], s: 'chat', raum: 'still', ohne: 1, kam: [[540, 900, 1.0], [540, 880, 1.06]], c: { m1: ['d4', 0], m2: ['d4', 2] } },
    { ab: ['e1', 0], s: 'tuer', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [440, 1000, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'tuer', raum: 'wohnzimmer', ohne: 1, kam: [[440, 1000, 1.06], [560, 980, 1.02]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 1], 'herz', .7], [['h1', 'ende', 0], 'herz', .6], [['a1', 3], 'fluegel', .5], [['a2', 2], 'fluegel', .5], [['a3', 2], 'fluegel', .4], [['a3', 'ende', 0], 'herz', .7], [['b1', 6], 'plopp', .3], [['b2', 1], 'blubb', .6], [['b2', 6], 'tropfen', .6], [['b3', 'ende', 0], 'herz', .6], [['c1', 7], 'plopp', .4],
    [['d1', 5], 'schritt', .5], [['d1', 'ende', 0], 'treffer', .4], [['d2', 2], 'vibrieren', .5], [['d3', 'ende', 0], 'stille', .6], [['d4', 0], 'nachricht', .5], [['d4', 2], 'nachricht', .6], [['e1', 'ende', 0], 'stille', .5], [['k1', 1], 'tuerauf', .6], [['k1', 'ende', .4], 'herz', .8],
  ],
};
