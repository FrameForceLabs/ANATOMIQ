// Folge 46 „Das Küken, das allein blieb“.
const tg = v => Math.round(v) < 1 ? '' : zahl('Tag ' + Math.round(v), 'ALLEIN AM NEST', v > 2 ? '#FF7A6A' : v > 1 ? '#FFB45A' : '#FFE27A', 150, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['a2', 4], 1, .02], [['b3', 1], 2, .02], [['b3', 5], 3, .02]], zeige: tg },
  beben: [[['b2', 5], 12], [['b3', 2], 10], [['b3', 5], 12]],
  schnitt: [
    { s: 'nest', raum: 'wind', ohne: 1, kam: [[540, 1100, 1.08], [500, 1360, 1.24]], c: { T: 2, hackt: ['h1', 2], da: 1, wund: 1 } },
    { ab: ['h1', 5], s: 'spaeter', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [600, 1200, 1.14]], c: { hackt: ['h1', 7] } },
    { ab: ['a1', 0], s: 'nest', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1240, 1.12]], c: { eltern: 1, fern: 1 } },
    { ab: ['a2', 0], s: 'nest', raum: 'garten', kam: [[540, 960, 1.0], [480, 1200, 1.12]], c: { fern: 1, weg: ['a2', 1] } },
    { ab: ['b1', 0], s: 'nest', raum: 'wind', kam: [[540, 960, 1.0], [600, 1160, 1.08]], c: { kommt: ['b1', 1] } },
    { ab: ['b2', 0], s: 'nest', raum: 'wind', kam: [[560, 1100, 1.05], [520, 1340, 1.22]], c: { da: 1, hackt: ['b2', 5] } },
    { ab: ['b3', 0], s: 'nest', raum: 'wind', kam: [[540, 1000, 1.03], [500, 1260, 1.16]], c: { T: 2, hackt: ['b3', 1], wund: 1 } },
    { ab: ['b3', 4], s: 'nest', raum: 'wind', kam: [[540, 1100, 1.08], [470, 1360, 1.3]], c: { T: 1, hackt: ['b3', 4], wund: 1 } },
    { ab: ['b4', 0], s: 'nest', raum: 'wind', ohne: 1, kam: [[480, 1320, 1.28], [540, 1100, 1.06]], c: { T: 1, wund: 1, duck: .5 } },
    { ab: ['b5', 0], s: 'spaeter', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { pfeil: ['b5', 2], hackt: ['b5', 7] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 4] } },
    { ab: ['c1', 0], s: 'streit', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [440, 1000, 1.08]], c: { vater: ['c1', 7] } },
    { ab: ['c2', 0], s: 'schwur', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [460, 1040, 1.1]], c: { sagt: ['c2', 5] } },
    { ab: ['c3', 0], s: 'glas', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [620, 1000, 1.08]], c: { kippt: ['c3', 4], zuckt: ['c3', 9] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1060, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 1060, 1.06], [560, 1160, 1.16]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 3], 'knack', .8], [['h1', 8], 'knack', .7], [['a1', 1], 'vogel', .5], [['a2', 1], 'fluegel', .8], [['a2', 'ende', 0], 'boe', .5], [['b1', 1], 'schritt', .6], [['b1', 4], 'schritt', .7], [['b1', 'ende', 0], 'dunkel', .6], [['b2', 5], 'knack', .9], [['b2', 7], 'knack', .9], [['b3', 1], 'knack', .8], [['b3', 5], 'knack', .9], [['b3', 'ende', .1], 'stille', .6], [['b4', 1], 'stift', .5], [['b5', 7], 'knack', .8], [['b5', 'ende', .2], 'dunkel', .6],
    [['d1', 4], 'stempel', .6], [['c1', 2], 'treffer', .3], [['c1', 7], 'dunkel', .7], [['c2', 5], 'plopp', .4], [['c3', 4], 'klirr', .7], [['c3', 9], 'herz', .8], [['e1', 'ende', 0], 'stille', .5], [['k1', 1], 'aermel', .4], [['k1', 'ende', .3], 'herz', .7],
  ],
};
