// Folge 53 „Der Adler und der Jäger“.
const kp = v => Math.round(v) < 1 ? '' : zahl(Math.round(v) + '×', 'KAPPE DRAUF', v > 20 ? '#FF7A6A' : '#FFE27A', 180, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['a1', 9], 1, .02], [['b3', 0], 2, .02], [['b3', 2], 40, 2.6]], zeige: kp },
  beben: [[['a2', 7], 18], [['h1', 4], 12]],
  schnitt: [
    { ...FA, s: 'kaefig', raum: 'nacht', ohne: 1, kam: [[540, 1000, 1.03], [440, 1160, 1.16]], c: { kappe: 1 } },
    { ...FA, ab: ['h1', 6], s: 'bringt', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [560, 1040, 1.08]], c: {} },
    { ...FA, ab: ['a1', 0], s: 'kaefig', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [480, 1100, 1.1]], c: { T: 0, jaeger: 1, auf: ['a1', 9] } },
    { ...FA, ab: ['a2', 0], s: 'kaefig', raum: 'nacht', kam: [[540, 1000, 1.04], [420, 1100, 1.12]], c: { kappe: 1 } },
    { ...FA, ab: ['a2', 4], s: 'kaefig', raum: 'nacht', kam: [[540, 1000, 1.04], [460, 1100, 1.1]], c: { kappe: 1, ruettelt: 1, jaeger: 1, boese: 1 } },
    { ...FA, ab: ['b1', 0], s: 'kaefig', raum: 'wind', kam: [[480, 1060, 1.08], [540, 1000, 1.03]], c: { T: 0, runter: ['b1', 3], jaeger: 1, hand: 'fleisch' } },
    { ...FA, ab: ['b2', 0], s: 'kaefig', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 1000, 1.05]], c: { T: 0, frisst: ['b2', 0], jaeger: 1, hand: 'fleisch', denkt: ['b2', 5] } },
    { ...FA, ab: ['b3', 0], s: 'kaefig', raum: 'uhr', kam: [[540, 960, 1.0], [420, 1100, 1.14]], c: { wechsel: 1, mued: 1 } },
    { ...FA, ab: ['b4', 0], s: 'frei', raum: 'wind', kam: [[540, 1040, 1.04], [540, 960, 1.0]], c: {} },
    { ...FA, ab: ['b5', 0], s: 'frei', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [620, 860, 1.06]], c: { los: ['b5', 1] } },
    { ...FA, ab: ['b5', 5], s: 'bringt', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [560, 1060, 1.12]], c: { da: ['b5', 5] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'arm', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { haelt: ['c1', 5], danke: ['c1', 13] } },
    { ab: ['c2', 0], s: 'eis', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [440, 1060, 1.12]], c: {} },
    { ab: ['c3', 0], s: 'chef', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { lob: ['c3', 5] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [520, 1060, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[520, 1060, 1.06], [700, 1120, 1.2]], c: { frage: ['k1', 5] } },
  ],
  klang: [
    [['h1', 4], 'tuerzu', .8], [['h1', 6], 'fluegel', .6], [['a1', 3], 'fluegel', .5], [['a1', 9], 'aermel', .7], [['a2', 0], 'dunkel', .7], [['a2', 7], 'klirr', .7], [['a2', 8], 'knarren', .5], [['b1', 3], 'aermel', .6], [['b1', 6], 'schalter', .6], [['b2', 1], 'knack', .5], [['b2', 5], 'plopp', .4], [['b3', 0], 'dunkel', .6], [['b3', 2], 'schalter', .6], [['b3', 4], 'dunkel', .6], [['b3', 5], 'schalter', .6], [['b4', 3], 'tuerauf', .7], [['b5', 1], 'fluegel', .8], [['b5', 5], 'boe', .5], [['b5', 'ende', .1], 'stille', .6],
    [['d1', 2], 'stempel', .6], [['c1', 0], 'plopp', .5], [['c1', 5], 'aermel', .5], [['c2', 'ende', 0], 'stille', .4], [['c3', 0], 'plopp', .4], [['c3', 5], 'plopp', .4], [['e1', 'ende', 0], 'flackern', .3], [['k1', 5], 'knack', .6], [['k1', 'ende', .3], 'herz', .7],
  ],
};
