// Folge 84 „Das Chamäleon versteckt sich nicht“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 100, .1], [['b2', 5], 80, .5], [['b2', 7], 50, .5], [['b3', 0], 20, .6]], zeige: v => v < 5 ? '' : zahl(Math.round(v) + ' %', 'FARBE', v < 45 ? '#C8A890' : '#FFF27A', 180, 310) },
  schnitt: [
    { s: 'ast', raum: 'garten', ohne: 1, kam: [[540, 1180, 1.3], [540, 1140, 1.12]], c: { allein: 1, f0: .9, f: 0, ab: ['h1', 3] } },
    { ab: ['a1', 0], s: 'ast', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: {} },
    { ab: ['a2', 0], s: 'ast', raum: 'garten', ohne: 1, kam: [[540, 1100, 1.1], [540, 1160, 1.2]], c: { hell: 1 } },
    { ab: ['b1', 0], s: 'ast', raum: 'garten', kam: [[540, 1040, 1.04], [500, 1100, 1.12]], c: { hell: 1, naeher: 1, ab: ['b1', 5] } },
    { ab: ['b2', 0], s: 'ast', raum: 'garten', kam: [[600, 1080, 1.08], [660, 1120, 1.16]], c: { hell: 1, f0: 1, f: .5, ab: ['b2', 2] } },
    { ab: ['b3', 0], s: 'ast', raum: 'garten', kam: [[620, 1100, 1.12], [700, 1140, 1.25]], c: { hell: 1, f0: .5, f: 0, ab: ['b3', 0] } },
    { ab: ['b4', 0], s: 'ast', raum: 'garten', kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { allein: 1, f: 0, mann: 1, sagt: ['b4', 4] } },
    { ab: ['c1', 0], s: 'mann', raum: 'still', ohne: 1, kam: [[540, 1000, 1.03], [540, 1080, 1.1]], c: {} },
    { ab: ['d1', 0], s: 'freund', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [680, 980, 1.1]], c: {} },
    { ab: ['d2', 0], s: 'freund', raum: 'wohnzimmer', ohne: 1, kam: [[600, 980, 1.05], [660, 980, 1.1]], c: { z: 'Bin nur|müde.', sagt: ['d2', 5] } },
    { ab: ['d3', 0], s: 'freund', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 960, 1.04]], c: { zl: 'Er ist halt ein|ruhiger Typ.', sagt: ['d3', 2] } },
    { ab: ['e1', 0], s: 'zeigt', raum: 'still', ohne: 1, kam: [[300, 1100, 1.2], [660, 1100, 1.15]], c: {} },
    { ab: ['k1', 0], s: 'zeigt', raum: 'still', ohne: 1, kam: [[640, 1060, 1.12], [640, 1040, 1.08]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 6], 'boe', .4], [['h1', 'ende', 0], 'herz', .5], [['a1', 6], 'knarren', .5], [['a2', 3], 'plopp', .5], [['a2', 4], 'plopp', .5], [['b1', 4], 'plopp', .4], [['b1', 6], 'knarren', .5], [['b2', 5], 'herz', .5], [['b2', 7], 'herz', .5], [['b3', 0], 'herz', .6], [['b3', 5], 'seufzer', .4], [['b4', 4], 'plopp', .4], [['c1', 'ende', 0], 'stille', .8],
    [['d1', 'ende', 0], 'ticken', .4], [['d2', 5], 'plopp', .3], [['d3', 2], 'plopp', .4], [['d3', 'ende', 0], 'seufzer', .4], [['e1', 'ende', 0], 'herz', .5], [['k1', 1], 'schritt', .5], [['k1', 'ende', .4], 'herz', .8],
  ],
};
