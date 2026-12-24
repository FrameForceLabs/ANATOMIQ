// Folge 64 „Der Seeteufel“.
const ue = v => v > 99.5 ? '' : zahl(Math.round(v) + ' %', 'VON IHM ÜBRIG', v > 70 ? '#BFE8FF' : v > 30 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.0],
  faden: { stellen: [[null, 100], [['b1', 1], 90, .5], [['b2', 1], 75, .6], [['b3', 2], 50, .9], [['b4', 2], 25, .9], [['b5', 2], 5, 1]], zeige: ue },
  beben: [[['a2', 7], 20]],
  schnitt: [
    { s: 'paar', raum: 'see', ohne: 1, kam: [[540, 1000, 1.03], [500, 1300, 1.3]], c: { wird: ['h1', 6], rest: .3, augen: .1, flossen: .1, farbe: .5 } },
    { ab: ['a1', 0], s: 'suche', raum: 'see', ohne: 1, kam: [[540, 1100, 1.06], [480, 1300, 1.2]], c: { fragt: 1 } },
    { ab: ['a2', 0], s: 'suche', raum: 'see', ohne: 1, kam: [[540, 1160, 1.08], [540, 1100, 1.05]], c: { findet: ['a2', 3], beisst: ['a2', 7] } },
    { ab: ['b1', 0], s: 'paar', raum: 'see', kam: [[500, 1240, 1.2], [460, 1360, 1.6]], c: { naht: 1 } },
    { ab: ['b2', 0], s: 'paar', raum: 'see', kam: [[500, 1160, 1.12], [480, 1320, 1.4]], c: { wird: ['b2', 0], naht: 1, blut: 1, farbe: .35 } },
    { ab: ['b3', 0], s: 'paar', raum: 'see', kam: [[480, 1300, 1.4], [460, 1380, 1.55]], c: { wird: ['b3', 4], farbe0: .35, farbe: .5, augen: 0, rest0: 1, rest: .8 } },
    { ab: ['b4', 0], s: 'paar', raum: 'see', kam: [[480, 1300, 1.4], [460, 1380, 1.55]], c: { wird: ['b4', 4], farbe0: .5, farbe: .7, augen0: 0, augen: 0, flossen: 0, rest0: .8, rest: .5 } },
    { ab: ['b5', 0], s: 'paar', raum: 'see', kam: [[460, 1340, 1.5], [540, 1000, 1.02]], c: { wird: ['b5', 0], farbe0: .7, farbe: .85, augen0: 0, augen: 0, flossen0: 0, flossen: 0, rest0: .5, rest: .05 } },
    { ab: ['d1', 0], s: 'name', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 4] } },
    { ab: ['c1', 0], s: 'egal', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { egal: ['c1', 6] } },
    { ab: ['c2', 0], s: 'leise', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [460, 1080, 1.1]], c: {} },
    { ab: ['c3', 0], s: 'hobby', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [500, 1000, 1.05]], c: { seins: ['c3', 5] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'see', ohne: 1, kam: [[540, 1040, 1.06], [480, 1080, 1.16]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 1], 'knack', .7], [['h1', 'ende', 0], 'blubb', .5], [['a1', 4], 'blubb', .5], [['a2', 3], 'herz', .5], [['a2', 7], 'knack', .9], [['a2', 'ende', 0], 'dunkel', .5], [['b1', 1], 'aermel', .5], [['b2', 1], 'herz', .6], [['b2', 4], 'herz', .6], [['b3', 'ende', -.4], 'blubb', .6], [['b4', 'ende', -.4], 'blubb', .6], [['b5', 'ende', -.3], 'plopp', .4], [['b5', 'ende', .1], 'stille', .8],
    [['d1', 4], 'stempel', .5], [['c1', 0], 'plopp', .4], [['c1', 6], 'plopp', .4], [['c2', 'ende', 0], 'stille', .6], [['c3', 0], 'plopp', .4], [['c3', 5], 'plopp', .4], [['e1', 'ende', 0], 'blubb', .4], [['k1', 1], 'herz', .6], [['k1', 'ende', .4], 'herz', .8],
  ],
};
