// Folge 58 „Zwei Schlangen, eine Säge“.
const kr = v => v > 99.5 ? '' : zahl(Math.round(v) + ' %', 'IHRE KRAFT', v > 60 ? '#FFE27A' : v > 25 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 100], [['b3', 1], 80, .4], [['b4', 0], 55, .8], [['b4', 4], 20, 1.4], [['b5', 0], 0, .4]], zeige: kr },
  beben: [[['a1', 6], 10], [['b1', 7], 12], [['b3', 1], 18], [['b4', 5], 14]],
  schnitt: [
    { ...FA, s: 'zwei', raum: 'still', ohne: 1, kam: [[540, 1000, 1.03], [540, 1200, 1.14]], c: { nur: ['h1', 4] } },
    { ...FA, ab: ['a1', 0], s: 'saege', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1080, 1.1]], c: { art: 'g', kriecht: ['a1', 0], bis: 640, zuckt: ['a1', 8] } },
    { ...FA, ab: ['a2', 0], s: 'saege', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: { art: 'g', weg: .72, schramme: 1, denkt: ['a2', 2], z: 'Autsch.' } },
    { ...FA, ab: ['a2', 3], s: 'saege', raum: 'still', ohne: 1, kam: [[560, 1000, 1.05], [600, 1080, 1.05]], c: { art: 'g', kriecht: ['a2', 1], bis: 1600, dauer: 4.5, schramme: 0 } },
    { ...FA, ab: ['b1', 0], s: 'saege', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1080, 1.1]], c: { art: 'r', kriecht: ['b1', 0], bis: 640, zuckt: ['b1', 7] } },
    { ...FA, ab: ['b2', 0], s: 'saege', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.06]], c: { T: 1, art: 'r', weg: .72, wut: 1, schramme: 1, denkt: ['b2', 3], z: 'Absicht!', dw: 440 } },
    { ...FA, ab: ['b3', 0], s: 'saege', raum: 'still', kam: [[540, 1080, 1.08], [560, 1080, 1.24]], c: { T: 1, art: 'r', beisst: ['b3', 1] } },
    { ...FA, ab: ['b4', 0], s: 'saege', raum: 'still', kam: [[540, 1000, 1.03], [540, 1160, 1.18]], c: { T: 1, art: 'r', wickel: ['b4', 0] } },
    { ...FA, ab: ['b5', 0], s: 'saege', raum: 'garten', kam: [[540, 1160, 1.14], [540, 1000, 1.02]], c: { T: 2, art: 'r', eng: 1, tot: 1 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 3] } },
    { ab: ['c1', 0], s: 'ok', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.08]], c: { ok: ['c1', 3], plan: ['c1', 5] } },
    { ab: ['c2', 0], s: 'mama', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [500, 1020, 1.05]], c: { denkt: ['c2', 8] } },
    { ab: ['c3', 0], s: 'kopfhoerer', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: { gruess: ['c3', 1] } },
    { ab: ['c3', 9], s: 'kopfhoerer', raum: 'buero', ohne: 1, kam: [[600, 960, 1.08], [660, 940, 1.14]], c: { drin: ['c3', 9] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [480, 1060, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[480, 1060, 1.06], [470, 1080, 1.18]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'zisch', .5], [['h1', 2], 'metall', .7], [['h1', 'ende', -.2], 'stille', .5], [['a1', 6], 'schnitt', .7], [['a1', 8], 'zisch', .6], [['a2', 2], 'plopp', .4], [['a2', 4], 'wisch', .5], [['b1', 1], 'wisch', .4], [['b1', 7], 'schnitt', .7], [['b2', 3], 'plopp', .5], [['b2', 'ende', 0], 'dunkel', .6], [['b3', 1], 'metall', .8], [['b3', 2], 'zisch', .6], [['b4', 1], 'aermel', .6], [['b4', 5], 'knarren', .7], [['b4', 'ende', -.2], 'druck', .7], [['b5', 0], 'vogel', .4], [['b5', 'ende', .1], 'stille', .6],
    [['d1', 3], 'stempel', .6], [['c1', 3], 'nachricht', .6], [['c1', 5], 'tippenkurz', .5], [['c1', 7], 'senden', .5], [['c2', 4], 'seufzer', .7], [['c2', 8], 'plopp', .4], [['c3', 1], 'plopp', .4], [['c3', 9], 'plopp', .5], [['e1', 'ende', 0], 'boe', .3], [['k1', 4], 'metall', .5], [['k1', 'ende', .3], 'herz', .7],
  ],
};
