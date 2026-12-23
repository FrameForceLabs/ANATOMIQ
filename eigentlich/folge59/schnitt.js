// Folge 59 „Der Fisch und der goldene Köder“.
const tg = v => v < .5 ? '' : zahl(String(Math.round(v)), Math.round(v) === 1 ? 'TAG OHNE HAKEN' : 'TAGE OHNE HAKEN', v > 8 ? '#FFE27A' : '#fff', 200, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .02], [['b2', 0], 6, .6], [['b3', 0], 9, .5]], zeige: tg },
  beben: [[['a1', 5], 14], [['a1', 8], 20], [['b5', 'ende', -.3], 24]],
  schnitt: [
    { ...FA, s: 'haken', raum: 'see', ohne: 1, kam: [[540, 1000, 1.03], [540, 1120, 1.14]], c: { neu: ['h1', 5] } },
    { ...FA, ab: ['a1', 0], s: 'fisch', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [560, 1080, 1.1]], c: { haengt: 1, los: ['a1', 8] } },
    { ...FA, ab: ['a2', 0], s: 'fisch', raum: 'see', ohne: 1, kam: [[520, 1240, 1.24], [540, 1100, 1.05]], c: { x: 400, y: 1220, wunde: 1, mued: 1, taucht: ['a2', 7] } },
    { ...FA, ab: ['b1', 0], s: 'fisch', raum: 'see', kam: [[540, 960, 1.0], [540, 1060, 1.05]], c: { T: 1, x: 460, y: 1420, wunde: 1, mued: 1, schwoert: ['b1', 5] } },
    { ...FA, ab: ['b2', 0], s: 'fisch', raum: 'see', kam: [[540, 1160, 1.08], [560, 1300, 1.22]], c: { T: 0, x: 460, y: 1420, pflaster: 1 } },
    { ...FA, ab: ['b3', 0], s: 'fisch', raum: 'see', kam: [[540, 1100, 1.06], [560, 1000, 1.03]], c: { T: 0, x: 380, y: 1440, schaut: 1, art: 'gold', kx: 780, ky: 640 } },
    { ...FA, ab: ['b4', 0], s: 'fisch', raum: 'see', kam: [[640, 1000, 1.14], [640, 1080, 1.24]], c: { T: 0, x: 380, y: 1260, schaut: 1, art: 'gold', kx: 780, ky: 860 } },
    { ...FA, ab: ['b5', 0], s: 'fisch', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [560, 1080, 1.12]], c: { T: 0, x: 380, y: 1260, schaut: 1, art: 'gold', kx: 740, ky: 860, denkt: ['b5', 2], beisst: ['b5', 'ende', -.7] } },
    { ab: ['d1', 0], s: 'name', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 3] } },
    { ab: ['c1', 0], s: 'chat', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.08]], c: { da: ['c1', 3], neu: ['c1', 6] } },
    { ab: ['c2', 0], s: 'fenster', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: { sagt: ['c2', 6] } },
    { ab: ['c2', 10], s: 'fenster', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [480, 1060, 1.12]], c: { wartet: ['c2', 10] } },
    { ab: ['c3', 0], s: 'blumen', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: { blumen: ['c3', 6] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'see', ohne: 1, kam: [[540, 1040, 1.06], [540, 1100, 1.16]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'metall', .6], [['h1', 5], 'zettel', .6], [['a1', 3], 'kette', .6], [['a1', 5], 'platsch', .6], [['a1', 8], 'riss', .8], [['a2', 7], 'blubb', .6], [['b1', 2], 'zisch', .4], [['b1', 5], 'plopp', .5], [['b2', 2], 'blubb', .4], [['b3', 4], 'zettel', .6], [['b4', 'ende', -.3], 'zettel', .6], [['b5', 2], 'plopp', .4], [['b5', 'ende', -.35], 'knack', .9], [['b5', 'ende', 0], 'zug', .7],
    [['d1', 3], 'stempel', .6], [['c1', 3], 'nachricht', .6], [['c1', 6], 'nachricht', .6], [['c2', 6], 'plopp', .4], [['c2', 10], 'tropfen', .6], [['c3', 0], 'papier', .5], [['c3', 6], 'plopp', .5], [['e1', 'ende', 0], 'blubb', .4], [['k1', 1], 'zettel', .4], [['k1', 'ende', .3], 'herz', .7],
  ],
};
