// Folge 37 „Der Rabe, der schwieg“.
const tage = v => Math.round(v) < 1 ? '' : zahl(String(Math.round(v)), Math.round(v) === 1 ? 'TAG STILLE' : 'TAGE STILLE', Math.round(v) > 5 ? '#FF7A6A' : Math.round(v) > 2 ? '#FFB45A' : '#FFE27A');
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .02], [['b2', 0], 3, .4], [['b3', 0], 7, .8]], zeige: tage },
  schnitt: [
    { ...FA, s: 'nest', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1160, 1.12]], c: { T: 3, weg: 1, muede: 1 } },
    { ...FA, ab: ['h1', 5], s: 'nest', raum: 'still', ohne: 1, kam: [[660, 1200, 1.2], [700, 1230, 1.3]], c: { T: 3, weg: 1, muede: 1 } },
    { ...FA, ab: ['a1', 0], s: 'nest', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1160, 1.08]], c: { T: 1 } },
    { ...FA, ab: ['a2', 0], s: 'nest', raum: 'abend', ohne: 1, kam: [[540, 960, 1.0], [480, 1080, 1.05]], c: { T: 0, streng: 1, fragt: ['a2', 4], zeile: 'Das hat mir|wehgetan.', breit: 560 } },
    { ...FA, ab: ['a3', 0], s: 'nest', raum: 'abend', ohne: 1, kam: [[600, 1100, 1.08], [700, 1180, 1.2]], c: { T: 0, streng: 1, dreht: ['a3', 3] } },
    { ...FA, ab: ['b1', 0], s: 'nest', raum: 'garten', kam: [[540, 960, 1.0], [520, 1060, 1.05]], c: { T: 1, weg: 1, fragt: ['b1', 2], zeile: 'Was ist los?', breit: 560 } },
    { ...FA, ab: ['b2', 0], s: 'nest', raum: 'wind', kam: [[540, 960, 1.0], [560, 1140, 1.12]], c: { T: 2, weg: 1, muede: 1, futter: ['b2', 2] } },
    { ...FA, ab: ['b3', 0], s: 'nest', raum: 'nacht', kam: [[540, 960, 1.0], [480, 1000, 1.06]], c: { T: 3, weg: 1, muede: 1 } },
    { ...FA, ab: ['b3', 6], s: 'nest', raum: 'nacht', ohne: 1, kam: [[480, 960, 1.03], [430, 980, 1.08]], c: { T: 3, weg: 1, muede: 1, gruebelt: 1 } },
    { ...FA, ab: ['b4', 0], s: 'nest', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 1060, 1.06]], c: { T: 0, weg: 1, leid: ['b4', 3] } },
    { ...FA, ab: ['b5', 0], s: 'nest', raum: 'abend', ohne: 1, kam: [[540, 960, 1.0], [600, 1040, 1.06]], c: { T: 0, muede: 1, redet: ['b5', 2] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'handy', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 920, 1.08]], c: { gelesen: ['c1', 1], tage: ['c1', 5] } },
    { ab: ['c2', 0], s: 'tisch', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [540, 1120, 1.14]], c: { still: ['c2', 3] } },
    { ab: ['c3', 0], s: 'buero', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [500, 980, 1.05]], c: { sagt: ['c3', 2] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1080, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 1080, 1.06], [480, 1080, 1.12]], c: { dreht: ['k1', 3] } },
  ],
  klang: [
    [['h1', 0], 'boe', .3], [['h1', 5], 'dunkel', .6], [['a1', 1], 'vogel', .7], [['a2', 4], 'plopp', .4], [['a3', 0], 'stille', .5], [['a3', 3], 'fluegel', .6], [['b1', 0], 'ticken', .4], [['b1', 2], 'plopp', .4], [['b1', 'ende', 0], 'stille', .6], [['b2', 0], 'tropfen', .5], [['b2', 2], 'fluegel', .5], [['b3', 0], 'ticken', .5], [['b3', 4], 'herz', .5], [['b4', 3], 'plopp', .4], [['b4', 6], 'dunkel', .5], [['b5', 2], 'plopp', .5], [['b5', 'ende', .05], 'fluegel', .5],
    [['d1', 2], 'stempel', .6], [['d1', 5], 'tuerzu', .4], [['c1', 0], 'senden', .5], [['c1', 5], 'ticken', .5], [['c2', 3], 'klirr', .5], [['c2', 5], 'stille', .6], [['c3', 2], 'plopp', .5], [['e1', 'ende', .05], 'stille', .5], [['k1', 'ende', .3], 'herz', .6],
  ],
};
