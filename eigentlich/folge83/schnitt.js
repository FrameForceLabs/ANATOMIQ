// Folge 83 „Die Motte will nicht zum Licht“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b2', 0], 1, .1], [['b3', 0], 10, .7], [['b4', 0], 100, 1]], zeige: v => v < .9 ? '' : zahl('Runde ' + Math.round(v), '', '#fff', 160, 310) },
  schnitt: [
    { s: 'motte', raum: 'nacht', ohne: 1, kam: [[540, 1080, 1.35], [540, 1040, 1.12]], c: { lampe: 1, v: 3.4, spur: 1 } },
    { ab: ['a1', 0], s: 'motte', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.12]], c: { oben: 1, s: 1.2 } },
    { ab: ['a2', 0], s: 'himmel', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.05], [540, 900, 1.0]], c: {} },
    { ab: ['b1', 0], s: 'motte', raum: 'lampe', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.1]], c: { lampe: 1, v: 1.6, r: 260 } },
    { ab: ['b2', 0], s: 'motte', raum: 'lampe', kam: [[540, 1060, 1.06], [540, 1080, 1.12]], c: { lampe: 1, v: 2.2, r: 280, spur: 1 } },
    { ab: ['b3', 0], s: 'motte', raum: 'lampe', kam: [[540, 1080, 1.1], [540, 1100, 1.18]], c: { lampe: 1, v: 2.6, r: 250, spur: 1, muede: 1 } },
    { ab: ['b4', 0], s: 'motte', raum: 'lampe', kam: [[540, 1000, 1.03], [540, 1040, 1.06]], c: { lampe: 1, v: 2.6, r: 220, spur: 1, muede: 1, s: .7, leute: 1, sagt: ['b4', 4] } },
    { ab: ['c1', 0], s: 'motte', raum: 'nacht', ohne: 1, kam: [[540, 1040, 1.08], [580, 940, 1.0]], c: { lampe: 1, v: 2, r: 240, aus: ['c1', 5] } },
    { ab: ['d1', 0], s: 'bett', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1060, 1.06]], c: { uhr: '23:00', ohne: 1 } },
    { ab: ['d2', 0], s: 'bett', raum: 'still', ohne: 1, kam: [[560, 1060, 1.06], [580, 1040, 1.12]], c: { uhr: '00:00', uhr2: '01:00', spaeter: ['d2', 5] } },
    { ab: ['d3', 0], s: 'spiegel', raum: 'bad', ohne: 1, kam: [[540, 960, 1.0], [460, 960, 1.06]], c: { sagt: ['d3', 3] } },
    { ab: ['e1', 0], s: 'bett', raum: 'still', ohne: 1, kam: [[580, 1060, 1.12], [540, 980, 1.02]], c: { uhr: '02:00' } },
    { ab: ['k1', 0], s: 'bett', raum: 'still', ohne: 1, kam: [[540, 980, 1.02], [560, 1000, 1.06]], c: { uhr: '23:00', frage: ['k1', 2], ohne: 1 } },
  ],
  klang: [
    [['h1', 1], 'fluegel', .5], [['h1', 'ende', 0], 'flackern', .5], [['a1', 4], 'plopp', .3], [['a2', 4], 'stempel', .3], [['b1', 4], 'schalter', .7], [['b2', 0], 'fluegel', .5], [['b2', 'ende', 0], 'fluegel', .4], [['b3', 2], 'flackern', .5], [['b4', 4], 'plopp', .4], [['c1', 5], 'schalter', .9], [['c1', 'ende', 0], 'fluegel', .6],
    [['d1', 'ende', 0], 'scrollen', .5], [['d2', 2], 'scrollen', .5], [['d2', 5], 'scrollen', .5], [['d2', 'ende', 0], 'scrollen', .4], [['d3', 3], 'plopp', .4], [['e1', 'ende', 0], 'fluegel', .3], [['k1', 3], 'schalter', .6], [['k1', 'ende', .4], 'herz', .8],
  ],
};
