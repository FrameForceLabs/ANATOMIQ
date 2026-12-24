// Folge 78 „Es stellt sich nicht tot“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .1], [['b4', 0], 10, .7], [['b5', 0], 40, 1]], zeige: v => v < .9 ? '' : zahl('Minute ' + Math.round(v), '', '#fff', 160, 310) },
  schnitt: [
    { s: 'wald', raum: 'nacht', ohne: 1, kam: [[660, 1360, 1.5], [580, 1240, 1.15]], c: { fuchs: 1, liegt: 1 } },
    { ab: ['a1', 0], s: 'wald', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 1100, 1.1]], c: { fuchs: 1 } },
    { ab: ['a2', 0], s: 'wald', raum: 'nacht', ohne: 1, kam: [[600, 1200, 1.15], [660, 1340, 1.35]], c: { fuchs: 1, kippt: ['a2', 3] } },
    { ab: ['b1', 0], s: 'wald', raum: 'still', kam: [[560, 1160, 1.05], [560, 1240, 1.1]], c: { liegt: 1, s: 1.5 } },
    { ab: ['b2', 0], s: 'wald', raum: 'still', kam: [[560, 1160, 1.04], [600, 1200, 1.1]], c: { liegt: 1, s: 1.4, herz: 1 } },
    { ab: ['b3', 0], s: 'wald', raum: 'nacht', kam: [[540, 1160, 1.05], [560, 1200, 1.12]], c: { fuchs: 1, liegt: 1, stupst: ['b3', 1], denkt: ['b3', 5] } },
    { ab: ['b4', 0], s: 'wald', raum: 'nacht', kam: [[540, 1160, 1.05], [540, 1000, 1.0]], c: { fuchs: 1, liegt: 1, geht: ['b4', 4] } },
    { ab: ['b5', 0], s: 'wald', raum: 'garten', kam: [[560, 1200, 1.1], [540, 1040, 1.02]], c: { n: 1, liegt: 1, auf: ['b5', 2], s: 1.4 } },
    { ab: ['c1', 0], s: 'wald', raum: 'garten', kam: [[540, 1040, 1.02], [600, 1160, 1.12]], c: { n: 1, s: 1.4 } },
    { ab: ['d1', 0], s: 'nah', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 960, 1.08]], c: { los: ['d1', 0] } },
    { ab: ['d2', 0], s: 'nah', raum: 'still', ohne: 1, kam: [[460, 940, 1.1], [420, 900, 1.2]], c: { los: ['d1', 0], wort: ['d2', 1], kein: ['d2', 4] } },
    { ab: ['d3', 0], s: 'bett', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [460, 1040, 1.06]], c: { frag: ['d3', 5] } },
    { ab: ['e1', 0], s: 'warm', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [520, 1040, 1.1]], c: {} },
    { ab: ['k1', 0], s: 'warm', raum: 'still', ohne: 1, kam: [[540, 1000, 1.05], [560, 980, 1.02]], c: { frage: ['k1', 0] } },
  ],
  klang: [
    [['h1', 4], 'herz', .7], [['a1', 4], 'knack', .4], [['a1', 'ende', -.3], 'zisch', .4], [['a2', 3], 'sturz', .6], [['a2', 'ende', 0], 'stille', .7], [['b1', 'ende', 0], 'herz', .5], [['b2', 1], 'herz', .7], [['b2', 'ende', 0], 'herz', .6], [['b3', 2], 'zisch', .4], [['b3', 5], 'plopp', .3], [['b4', 4], 'laufen', .5], [['b5', 2], 'zettel', .4], [['b5', 6], 'laufen', .5], [['c1', 'ende', 0], 'vogel', .4],
    [['d1', 3], 'schritt', .6], [['d1', 'ende', 0], 'dunkel', .7], [['d2', 4], 'stille', .8], [['d3', 'ende', 0], 'ticken', .5], [['e1', 'ende', 0], 'herz', .5], [['k1', 0], 'schritt', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
