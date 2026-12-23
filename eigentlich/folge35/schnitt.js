// Folge 35 „Zwei Mütter“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  beben: [[['b3', 2], 16]],
  schnitt: [
    { s: 'kaefig', raum: 'still', kam: [[540, 960, 1.0], [540, 1150, 1.1]], c: { wo: 'mitte' } },
    { ab: ['h1', 8], s: 'kaefig', raum: 'still', kam: [[600, 1160, 1.1], [720, 1220, 1.24]], c: { wo: 'mitte', nach: 'stoff', geht: ['h1', 8], ruhig: 1 } },
    { ab: ['a1', 0], s: 'labor', raum: 'praxis', kam: [[540, 960, 1.0], [540, 1080, 1.08]], c: { los: ['a1', 1] } },
    { ab: ['a2', 0], s: 'kaefig', raum: 'praxis', kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { wo: 'mitte' } },
    { ab: ['a3', 0], s: 'kaefig', raum: 'praxis', kam: [[500, 960, 1.04], [400, 1080, 1.2]], c: { wo: 'mitte', milch: ['a3', 5] } },
    { ab: ['a4', 0], s: 'kaefig', raum: 'praxis', kam: [[580, 960, 1.04], [680, 1080, 1.2]], c: { wo: 'mitte', milch: 9, nichts: ['a4', 4] } },
    { ab: ['b1', 0], s: 'kaefig', raum: 'still', kam: [[480, 1060, 1.08], [430, 1120, 1.16]], c: { wo: 'mitte', nach: 'draht', geht: ['b1', 1] } },
    { ab: ['b1', 6], s: 'kaefig', raum: 'still', kam: [[540, 1040, 1.04], [620, 1120, 1.12]], c: { wo: 'draht', nach: 'stoff', geht: ['b1', 7], ruhig: 1 } },
    { ab: ['b2', 0], s: 'kaefig', raum: 'still', kam: [[660, 1180, 1.22], [720, 1200, 1.32]], c: { wo: 'stoff', ruhig: 1 } },
    { ab: ['b2', 7], s: 'kaefig', raum: 'nacht', kam: [[540, 960, 1.0], [600, 1080, 1.1]], c: { wo: 'stoff', ruhig: 1, nacht: 1 } },
    { ab: ['b3', 0], s: 'kaefig', raum: 'still', kam: [[540, 960, 1.0], [440, 1200, 1.14]], c: { wo: 'mitte', laut: ['b3', 2] } },
    { ab: ['b4', 0], s: 'kaefig', raum: 'still', kam: [[540, 960, 1.0], [640, 1160, 1.18]], c: { wo: 'mitte', nach: 'stoff', geht: ['b4', 3], laut: 9 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', kam: [[540, 960, 1.0], [560, 1000, 1.06]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'tisch', raum: 'wohnzimmer', kam: [[540, 960, 1.0], [500, 1080, 1.08]], c: {} },
    { ab: ['c2', 0], s: 'zimmer', raum: 'nacht', kam: [[540, 960, 1.0], [460, 1080, 1.12]], c: {} },
    { ab: ['c3', 0], s: 'heute', raum: 'garten', kam: [[540, 960, 1.0], [480, 1000, 1.06]], c: { sagt: ['c3', 3] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', kam: [[540, 960, 1.0], [540, 1080, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', kam: [[540, 1080, 1.06], [560, 1120, 1.12]], c: { nah: ['k1', 2] } },
  ],
  klang: [
    [['h1', 0], 'metall', .4], [['h1', 8], 'sprung', .5], [['h1', 'ende', 0], 'herz', .5], [['a1', 2], 'tuerzu', .5], [['a2', 0], 'metall', .5], [['a3', 5], 'plopp', .4], [['a4', 4], 'plopp', .4], [['a4', 4], 'aermel', .5], [['b1', 1], 'sprung', .5], [['b1', 7], 'sprung', .6], [['b2', 0], 'aermel', .6], [['b2', 'ende', 0], 'herz', .6], [['b3', 2], 'rollen', 1], [['b3', 2], 'krach', .5], [['b3', 5], 'metall', .7], [['b4', 3], 'laufen', .6], [['b4', 'ende', .1], 'herz', 1],
    [['d1', 2], 'stempel', .6], [['d1', 9], 'herz', .6], [['c1', 2], 'klirr', .4], [['c2', 0], 'tuerzu', .5], [['c2', 'ende', 0], 'seufzer', .4], [['c3', 3], 'plopp', .4], [['e1', 'ende', .05], 'stille', .6], [['k1', 'ende', .3], 'herz', .7],
  ],
};
