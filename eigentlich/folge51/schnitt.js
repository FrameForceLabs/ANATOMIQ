// Folge 51 „Das Huhn und die Schlange“.
const fd = v => v > 99.5 ? '' : zahl(Math.round(v) + ' %', 'IHRE FEDERN', v > 60 ? '#FFE27A' : v > 30 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 100], [['b1', 0], 90, .4], [['b1', 'ende', -.4], 75, .4], [['b2', 'ende', -.5], 50, .5], [['b3', 1], 25, .8]], zeige: fd },
  beben: [[['h1', 'ende', -.4], 16], [['b2', 3], 12], [['b4', 8], 20]],
  schnitt: [
    { ...FA, s: 'wiese', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1160, 1.08]], c: { fed: .5, stark: .4, futter: 1 } },
    { ...FA, ab: ['h1', 4], s: 'wiese', raum: 'garten', ohne: 1, kam: [[540, 1160, 1.1], [520, 1360, 1.24]], c: { T: 1, fed: .25, stark: 1, boese: 1, biss: ['h1', 10] } },
    { ...FA, ab: ['a1', 0], s: 'wiese', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1240, 1.12]], c: { ort: 'dorn', zieht: ['a1', 8] } },
    { ...FA, ab: ['a2', 0], s: 'wiese', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [500, 1040, 1.05]], c: { denkt: ['a2', 7] } },
    { ...FA, ab: ['b1', 0], s: 'wiese', raum: 'garten', kam: [[540, 1000, 1.03], [540, 1300, 1.18]], c: { fed: .8, futter: 1, stark: .2 } },
    { ...FA, ab: ['b2', 0], s: 'wiese', raum: 'sturm', kam: [[540, 960, 1.0], [600, 1260, 1.12]], c: { T: 2, fed: .7, kroko: ['b2', 1], stark: .3 } },
    { ...FA, ab: ['b3', 0], s: 'wiese', raum: 'garten', kam: [[540, 1080, 1.05], [540, 1300, 1.16]], c: { T: 1, fed: .25, wund: 1, fliegt: 1, stark: 1 } },
    { ...FA, ab: ['b4', 0], s: 'wiese', raum: 'garten', kam: [[540, 1100, 1.06], [500, 1360, 1.24]], c: { fed: .25, wund: 1, stark: 1, biss: ['b4', 8] } },
    { ...FA, ab: ['b5', 0], s: 'wiese', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1100, 1.06]], c: { T: 1, fed: .2, wund: 2, stark: 1, warum: ['b5', 0], sagt: ['b5', 4], zittert: 1 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'sofa', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 1060, 1.07]], c: {} },
    { ab: ['c2', 0], s: 'mama', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [500, 1100, 1.12]], c: {} },
    { ab: ['c3', 0], s: 'arbeit', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [480, 1060, 1.08]], c: { stapel: ['c3', 3] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1100, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 1100, 1.06], [440, 1100, 1.18]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'vogel', .4], [['h1', 10], 'zisch', .8], [['h1', 'ende', -.2], 'treffer', .7], [['a1', 6], 'knack', .5], [['a1', 8], 'aermel', .7], [['a2', 7], 'plopp', .4], [['b1', 2], 'fenster', .4], [['b1', 8], 'fenster', .4], [['b2', 3], 'platsch', .5], [['b2', 6], 'fluegel', .8], [['b2', 'ende', -.2], 'knack', .7], [['b3', 1], 'fluegel', .5], [['b3', 'ende', 0], 'zisch', .4], [['b4', 8], 'zisch', .9], [['b4', 'ende', -.1], 'treffer', .8], [['b5', 0], 'plopp', .4], [['b5', 4], 'plopp', .4], [['b5', 'ende', .1], 'stille', .6],
    [['d1', 2], 'stempel', .6], [['c1', 3], 'tippenkurz', .5], [['c2', 'ende', 0], 'stille', .5], [['c3', 3], 'papier', .6], [['c3', 6], 'papier', .6], [['e1', 'ende', 0], 'zisch', .3], [['k1', 1], 'aermel', .5], [['k1', 'ende', .3], 'herz', .7],
  ],
};
