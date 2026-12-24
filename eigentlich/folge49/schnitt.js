// Folge 49 „Die Orca-Mutter“.
const tage = v => Math.round(v) < 1 ? '' : zahl(Math.round(v) >= 17.5 ? '17' : String(Math.round(v)), Math.round(v) === 1 ? 'TAG' : 'TAGE', Math.round(v) > 12 ? '#BFD4FF' : '#fff', 190, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.0],
  faden: { stellen: [[null, 0], [['b1', 5], 1, .02], [['b3', 0], 3, .3], [['b3', 2], 7, .5], [['b4', 0], 14, 1.4], [['b5', 1], 17, .5]], zeige: tage },
  schnitt: [
    { s: 'meer', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [600, 1160, 1.16]], c: { T: 1, kind: 'kopf' } },
    { ab: ['a1', 0], s: 'meer', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [560, 1180, 1.12]], c: { T: 0, kind: 'neben', andere: 2 } },
    { ab: ['a2', 0], s: 'meer', raum: 'see', ohne: 1, kam: [[600, 1240, 1.2], [620, 1280, 1.34]], c: { T: 3, kind: 'neben' } },
    { ab: ['b1', 0], s: 'meer', raum: 'see', kam: [[540, 960, 1.0], [620, 1160, 1.14]], c: { T: 3, kind: 'kopf' } },
    { ab: ['b2', 0], s: 'meer', raum: 'see', kam: [[540, 1000, 1.03], [600, 1240, 1.12]], c: { T: 1, kind: 'kopf', rutscht: ['b2', 1] } },
    { ab: ['b3', 0], s: 'meer', raum: 'nacht', kam: [[540, 960, 1.0], [540, 1140, 1.1]], c: { T: 2, kind: 'kopf', andere: 3 } },
    { ab: ['b4', 0], s: 'weg', raum: 'see', kam: [[540, 960, 1.0], [560, 980, 1.05]], c: { km: ['b4', 0] } },
    { ab: ['b5', 0], s: 'meer', raum: 'see', kam: [[600, 1180, 1.16], [540, 960, 1.0]], c: { T: 1, kind: 'weg', andere: 2 } },
    { ab: ['d1', 0], s: 'name', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { name: ['d1', 'ende', -.5] } },
    { ab: ['c1', 0], s: 'tasse', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [600, 960, 1.1]], c: { nimmt: ['c1', 8] } },
    { ab: ['c2', 0], s: 'oma', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { sagt: ['c2', 4] } },
    { ab: ['c3', 0], s: 'besser', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: { sagt: ['c3', 5] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [500, 1040, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'see', ohne: 1, kam: [[500, 1040, 1.06], [480, 1060, 1.14]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'platsch', .5], [['h1', 'ende', 0], 'dunkel', .5], [['a1', 4], 'platsch', .5], [['a2', 'ende', 0], 'stille', .8], [['b1', 5], 'platsch', .6], [['b2', 1], 'platsch', .7], [['b2', 5], 'blubb', .5], [['b2', 'ende', 0], 'platsch', .6], [['b3', 0], 'herz', .5], [['b4', 0], 'boe', .4], [['b5', 5], 'stille', .8], [['b5', 'ende', .2], 'platsch', .4],
    [['d1', 'ende', -.5], 'stempel', .4], [['c1', 8], 'klirr', .3], [['c2', 4], 'plopp', .4], [['c2', 'ende', 0], 'stille', .5], [['c3', 5], 'plopp', .4], [['e1', 2], 'boe', .3], [['k1', 1], 'platsch', .3], [['k1', 'ende', .4], 'herz', .6],
  ],
};
