// Folge 88 „Der Käfer und die Sterne“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b2', 0], 1, .1], [['b2', 'ende', 0], 4, 1], [['b3', 'ende', 0], 9, 1.5]], zeige: v => v < .9 ? '' : zahl('Kreis ' + Math.round(v), '', '#fff', 160, 310) },
  schnitt: [
    { s: 'rollt', raum: 'nacht', ohne: 1, kam: [[540, 1300, 1.3], [540, 1040, 1.0]], c: { gerade: 1, ab: ['h1', 0] } },
    { ab: ['a1', 0], s: 'rollt', raum: 'nacht', ohne: 1, kam: [[540, 1100, 1.06], [540, 1240, 1.2]], c: { gerade: 1, ab: ['a1', 2] } },
    { ab: ['a2', 0], s: 'rollt', raum: 'nacht', ohne: 1, kam: [[540, 1140, 1.08], [540, 1200, 1.14]], c: { x: 420, diebe: 1, s: 1.15 } },
    { ab: ['b1', 0], s: 'rollt', raum: 'nacht', ohne: 1, kam: [[540, 1240, 1.2], [540, 1180, 1.12]], c: { dunkel: 1, steht: 1, hand: 1, kappeauf: ['b1', 5] } },
    { ab: ['b2', 0], s: 'rollt', raum: 'nacht', kam: [[540, 1200, 1.12], [540, 1140, 1.06]], c: { dunkel: 1, kappe: 1, kreist: 1, ab: ['b2', 0], s: 1.05 } },
    { ab: ['b3', 0], s: 'rollt', raum: 'nacht', kam: [[540, 1140, 1.06], [540, 1100, 1.02]], c: { dunkel: 1, kappe: 1, kreist: 1, ab: ['b2', 0], s: 1.05, frage: 1 } },
    { ab: ['b4', 0], s: 'rollt', raum: 'still', ohne: 1, kam: [[540, 1160, 1.1], [540, 960, 1.0]], c: { steht: 1, hand: 1, kappe: 1, kappeab: ['b4', 0] } },
    { ab: ['c1', 0], s: 'rollt', raum: 'nacht', ohne: 1, kam: [[540, 1000, 1.02], [560, 1080, 1.08]], c: { gerade: 1, ab: ['c1', 0] } },
    { ab: ['d1', 0], s: 'alltag', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { w0: ['d1', 0], w1: ['d1', 1], w2: ['d1', 2], w3: ['d1', 3], w4: ['d1', 4] } },
    { ab: ['d2', 0], s: 'kueche', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [440, 960, 1.06]], c: { traurig: 1, wozu: ['d2', 3], klebt: ['k1', 'ende', 9] } },
    { ab: ['d3', 0], s: 'kueche', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [660, 860, 1.12]], c: { kind: 1, klebt: ['d3', 5] } },
    { ab: ['e1', 0], s: 'himmel', raum: 'nacht', ohne: 1, kam: [[540, 1160, 1.15], [540, 960, 1.0]], c: {} },
    { ab: ['k1', 0], s: 'himmel', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 900, 1.04]], c: {} },
  ],
  klang: [
    [['h1', 1], 'stein', .4], [['h1', 'ende', 0], 'zisch', .2], [['a1', 6], 'stein', .4], [['a2', 'ende', 0], 'laufen', .4], [['b1', 5], 'plopp', .5], [['b1', 'ende', 0], 'dunkel', .6], [['b2', 2], 'wisch', .4], [['b2', 4], 'wisch', .4], [['b2', 'ende', 0], 'wisch', .4], [['b3', 'ende', 0], 'abbruch', .4], [['b4', 1], 'plopp', .5], [['b4', 'ende', 0], 'schalter', .4], [['c1', 'ende', -.4], 'stein', .4],
    [['d1', 0], 'plopp', .4], [['d1', 1], 'plopp', .4], [['d1', 2], 'plopp', .4], [['d1', 3], 'plopp', .4], [['d1', 4], 'plopp', .4], [['d2', 3], 'seufzer', .4], [['d3', 5], 'papier', .5], [['e1', 'ende', 0], 'herz', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
