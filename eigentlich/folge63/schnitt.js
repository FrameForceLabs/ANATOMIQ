// Folge 63 „Die Schlange im Mäusebrunnen“.
const ma = v => v < .5 || v > 100.5 ? '' : zahl(String(Math.round(v)), Math.round(v) === 1 ? 'MAUS' : 'MÄUSE', v > 70 ? '#8AE0A0' : v > 20 ? '#FFB45A' : '#FF7A6A', 200, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['a1', 4], 100, .02], [['b1', 0], 80, .8], [['b2', 3], 45, .8], [['b3', 1], 20, .8], [['b5', 0], 1, .6]], zeige: ma },
  beben: [[['b5', 'ende', -.1], 16]],
  schnitt: [
    { ...FA, s: 'brunnen', raum: 'kopf', ohne: 1, kam: [[540, 1000, 1.03], [540, 1160, 1.12]], c: { T: 2, n: 12, art: 'lahm', frisst: ['h1', 1], boese: 1 } },
    { ...FA, ab: ['h1', 6], s: 'brunnen', raum: 'kopf', ohne: 1, kam: [[540, 1160, 1.12], [560, 1260, 1.22]], c: { T: 2, n: 8, schaut: 'weg' } },
    { ...FA, ab: ['a1', 0], s: 'brunnen', raum: 'kopf', kam: [[540, 1040, 1.04], [540, 960, 1.0]], c: { n: 14, kommt: ['a1', 6] } },
    { ...FA, ab: ['a2', 0], s: 'brunnen', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.03]], c: { n: 14, suess: 1, sagt: ['a2', 2], z: 'Ich nehme nur|die Kranken.' } },
    { ...FA, ab: ['b1', 0], s: 'brunnen', raum: 'kopf', kam: [[540, 1040, 1.04], [540, 1240, 1.14]], c: { n: 13, art: 'krank', frisst: ['b1', 0], froh: 1 } },
    { ...FA, ab: ['b2', 0], s: 'brunnen', raum: 'kopf', kam: [[540, 1040, 1.04], [540, 1200, 1.12]], c: { n: 10, art: 'lahm', frisst: ['b2', 2], nickt: 1 } },
    { ...FA, ab: ['b3', 0], s: 'brunnen', raum: 'kopf', kam: [[540, 1040, 1.04], [540, 1200, 1.12]], c: { T: 1, n: 8, art: 'laut', frisst: ['b3', 2], schaut: 'weg' } },
    { ...FA, ab: ['b4', 0], s: 'brunnen', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1040, 1.06]], c: { T: 1, n: 1, suess: 1, krone: 1, hy: 1230, hx: 760, sagt: ['b4', 4], z: 'Du bist mein|Liebling.', tx: 700, sx: 260 } },
    { ...FA, ab: ['b5', 0], s: 'brunnen', raum: 'still', kam: [[540, 1040, 1.05], [580, 1360, 1.36]], c: { T: 2, n: 1, krone: 1, boese: 1, zittert: 1, hy: 1300, hx: 800 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'laester', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: {} },
    { ab: ['c1', 9], s: 'laester', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { dich: ['c1', 9] } },
    { ab: ['c2', 0], s: 'bruder', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [520, 1040, 1.04]], c: {} },
    { ab: ['c3', 0], s: 'buero', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [530, 1020, 1.03]], c: {} },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 1040, 1.05], [500, 1100, 1.12]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[500, 1100, 1.12], [540, 980, 1.02]], c: { frage: ['k1', 0] } },
  ],
  klang: [
    [['h1', 1], 'zisch', .7], [['h1', 3], 'schlag', .5], [['a1', 6], 'zisch', .6], [['a1', 1], 'tropfen', .5], [['a2', 2], 'plopp', .4], [['b1', 0], 'schlag', .5], [['b1', 3], 'seufzer', .6], [['b2', 2], 'zisch', .6], [['b2', 5], 'schlag', .5], [['b3', 2], 'zisch', .6], [['b3', 5], 'stille', .5], [['b4', 4], 'plopp', .4], [['b5', 1], 'tropfen', .6], [['b5', 'ende', -.2], 'zisch', .8], [['b5', 'ende', .1], 'stille', .6],
    [['d1', 2], 'stempel', .6], [['c1', 1], 'plopp', .4], [['c1', 9], 'plopp', .4], [['c2', 1], 'krach', .4], [['c3', 5], 'tippen', .5], [['e1', 'ende', 0], 'tropfen', .6], [['k1', 1], 'zisch', .5], [['k1', 'ende', .3], 'herz', .8],
  ],
};
