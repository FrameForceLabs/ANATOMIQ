// Folge 75 „Dreizehntausend Kilometer“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .1], [['b4', 0], 2, .1], [['b4', 2], 10, .8], [['b4', 4], 19, .8], [['c1', 0], 20, .3]], zeige: v => v < .9 ? '' : zahl('Jahr ' + Math.round(v), '', '#fff', 160, 310) },
  schnitt: [
    { s: 'flug', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [540, 970, 1.03]], c: { km: ['h1', 1] } },
    { ab: ['a1', 0], s: 'dorf', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [640, 1080, 1.1]], c: {} },
    { ab: ['a2', 0], s: 'dorf', raum: 'garten', ohne: 1, kam: [[700, 1000, 1.4], [780, 980, 1.9]], c: {} },
    { ab: ['a3', 0], s: 'hausmeister', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [500, 1040, 1.06]], c: {} },
    { ab: ['b1', 0], s: 'dach', raum: 'wind', kam: [[540, 960, 1.0], [560, 1060, 1.1]], c: { landet: ['b1', 2], hoch: 1 } },
    { ab: ['b2', 0], s: 'dach', raum: 'wind', kam: [[540, 1060, 1.08], [540, 960, 1.0]], c: { n: 3, geht: ['b2', 3], er: 1, traurig: 1 } },
    { ab: ['b3', 0], s: 'dach', raum: 'garten', kam: [[540, 960, 1.0], [560, 1080, 1.12]], c: { landet: ['b3', 0], klappert: 1, herz: 1 } },
    { ab: ['b4', 0], s: 'dach', raum: 'garten', kam: [[560, 1080, 1.12], [540, 960, 1.0]], c: { er: 1, klappert: 1 } },
    { ab: ['b5', 0], s: 'dach', raum: 'still', kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: { n: 1, traurig: 1, leute: ['b5', 2] } },
    { ab: ['b5', 6], s: 'dach', raum: 'garten', kam: [[600, 960, 1.0], [560, 1060, 1.1]], c: { landet: ['b5', 6], hoch: 1, herz: 1 } },
    { ab: ['c1', 0], s: 'abschied', raum: 'still', kam: [[540, 960, 1.0], [560, 1140, 1.16]], c: { weg: ['c1', 5] } },
    { ab: ['d1', 0], s: 'weg', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [560, 1040, 1.06]], c: { min: ['d1', 2] } },
    { ab: ['d2', 0], s: 'chat', raum: 'still', ohne: 1, kam: [[540, 900, 1.0], [540, 860, 1.06]], c: { m1: ['d2', 2], m2: ['d2', 8] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [460, 1000, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'wind', ohne: 1, kam: [[460, 1000, 1.06], [540, 960, 1.0]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'boe', .7], [['h1', 2], 'fluegel', .6], [['h1', 'ende', 0], 'fluegel', .5], [['a1', 5], 'vogel', .5], [['a2', 2], 'treffer', .5], [['a2', 'ende', 0], 'seufzer', .3], [['a3', 3], 'schritt', .5], [['b1', 2], 'fluegel', .8], [['b2', 3], 'fluegel', .7], [['b2', 'ende', 0], 'boe', .5], [['b3', 1], 'fluegel', .7], [['b4', 2], 'zaehlen', .4], [['b4', 4], 'zaehlen', .4], [['b5', 2], 'plopp', .3], [['b5', 5], 'stille', .5], [['b5', 6], 'fluegel', .9], [['c1', 5], 'herz', .6], [['c1', 'ende', 0], 'stille', .8],
    [['d1', 2], 'plopp', .4], [['d2', 2], 'nachricht', .6], [['d2', 8], 'nachricht', .5], [['e1', 'ende', 0], 'boe', .4], [['k1', 1], 'fluegel', .7], [['k1', 'ende', .4], 'herz', .8],
  ],
};
