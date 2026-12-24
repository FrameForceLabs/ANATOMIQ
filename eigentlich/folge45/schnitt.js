// Folge 45 „Die Spinne und die Fliege“.
const bleibt = v => v < .5 ? '' : v < 2 ? zahl('1 s', 'SIE BLEIBT', '#8BE08A', 170, 310) : v < 100 ? zahl('1 min', 'SIE BLEIBT', '#FFE27A', 170, 310) : v < 5000 ? zahl('1 h', 'SIE BLEIBT', '#FFB45A', 170, 310) : zahl('immer', 'SIE BLEIBT', '#FF7A6A', 150, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['a2', 0], 1, .02], [['b2', 2], 60, .02], [['b4', 1], 3600, .02], [['b5', 4], 9999, .02]], zeige: bleibt },
  beben: [[['b5', 'ende', .1], 14]],
  schnitt: [
    { ...FA, s: 'netz', raum: 'garten', ohne: 1, kam: [[540, 1000, 1.03], [600, 1080, 1.14]], c: { T: 1, ort: 'nah', skep: 1 } },
    { ...FA, ab: ['h1', 5], s: 'netz', raum: 'nacht', ohne: 1, kam: [[540, 1040, 1.05], [520, 1180, 1.2]], c: { T: 2, ort: 'sitzt' } },
    { ...FA, ab: ['a1', 0], s: 'netz', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: { ort: 'fern', skep: 1, lob: ['a1', 3], zeile: 'So schöne|Flügel!' } },
    { ...FA, ab: ['a2', 0], s: 'netz', raum: 'garten', kam: [[540, 960, 1.0], [480, 960, 1.05]], c: { ort: 'fern', weg: ['a2', 7] } },
    { ...FA, ab: ['b1', 0], s: 'netz', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1020, 1.06]], c: { T: 1, ort: 'fern', kommt: ['b1', 0], lob: ['b1', 6], zeile: 'Du bist klüger|als alle anderen.' } },
    { ...FA, ab: ['b2', 0], s: 'netz', raum: 'garten', kam: [[520, 1040, 1.06], [480, 1120, 1.16]], c: { T: 1, ort: 'nah', rot: 1 } },
    { ...FA, ab: ['b3', 0], s: 'netz', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [560, 1040, 1.08]], c: { T: 2, ort: 'nah', rot: 1, lob: ['b3', 5], zeile: 'Niemand versteht|dich so wie ich.' } },
    { ...FA, ab: ['b4', 0], s: 'netz', raum: 'nacht', kam: [[540, 1040, 1.05], [500, 1200, 1.2]], c: { T: 2, ort: 'sitzt' } },
    { ...FA, ab: ['b5', 0], s: 'netz', raum: 'nacht', kam: [[480, 1220, 1.24], [450, 1280, 1.4]], c: { T: 2, ort: 'sitzt' } },
    { ...FA, ab: ['b5', 5], s: 'netz', raum: 'nacht', kam: [[540, 1060, 1.06], [540, 1160, 1.18]], c: { T: 2, ort: 'sitzt', kleb: 1, greift: ['b5', 5] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'liebe', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { sagt: ['c1', 5] } },
    { ab: ['c2', 0], s: 'kind', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [500, 1020, 1.06]], c: { sagt: ['c2', 4] } },
    { ab: ['c3', 0], s: 'chefin', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { sagt: ['c3', 3] } },
    { ab: ['c3', 6], s: 'chefin', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [520, 1020, 1.07]], c: { samstag: ['c3', 5] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [500, 960, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.03], [540, 1060, 1.12]], c: { frage: ['k1', 2] } },
  ],
  klang: [
    [['h1', 0], 'fluegel', .5], [['h1', 5], 'dunkel', .5], [['a1', 3], 'plopp', .4], [['a2', 1], 'laufen', .3], [['a2', 7], 'fluegel', .6], [['b1', 0], 'fluegel', .5], [['b1', 6], 'plopp', .4], [['b2', 3], 'ticken', .4], [['b3', 5], 'plopp', .4], [['b4', 1], 'ticken', .4], [['b4', 7], 'knack', .3], [['b5', 0], 'stille', .4], [['b5', 5], 'aermel', .7], [['b5', 'ende', .1], 'treffer', .6], [['b5', 'ende', .3], 'herz', .7],
    [['d1', 2], 'stempel', .6], [['c1', 5], 'plopp', .4], [['c2', 4], 'plopp', .4], [['c3', 3], 'plopp', .4], [['c3', 8], 'stempel', .5], [['e1', 2], 'klirr', .4], [['k1', 2], 'herz', .8], [['k1', 'ende', .3], 'herz', .7],
  ],
};
