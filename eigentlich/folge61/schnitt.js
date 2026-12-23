// Folge 61 „Der Rattenpark“.
const wo = v => v < .5 ? '' : v < 1.5 ? zahl('allein', 'IM KÄFIG', '#FF8A7A', 150, 310) : zahl('zusammen', 'IM PARK', '#8AE0A0', 140, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.9],
  faden: { stellen: [[null, 0], [['a1', 6], 1, .02], [['b1', 6], 2, .02]], zeige: wo },
  schnitt: [
    { s: 'kaefig', raum: 'praxis', ohne: 1, kam: [[560, 1080, 1.06], [620, 1240, 1.2]], c: { saugt: 1, voll: .4 } },
    { ab: ['h1', 6], s: 'park', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1120, 1.08]], c: { flaschen: 1 } },
    { ab: ['a1', 0], s: 'kaefig', raum: 'praxis', kam: [[540, 960, 1.0], [540, 1100, 1.1]], c: { traurig: 1 } },
    { ab: ['a2', 0], s: 'kaefig', raum: 'praxis', ohne: 1, kam: [[560, 1000, 1.04], [580, 1040, 1.06]], c: { trinkt: ['a2', 0], schuld: ['a2', 6] } },
    { ab: ['b1', 0], s: 'park', raum: 'garten', kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { baut: ['b1', 3] } },
    { ab: ['b2', 0], s: 'park', raum: 'garten', kam: [[700, 1200, 1.14], [780, 1260, 1.34]], c: { flaschen: 1 } },
    { ab: ['b3', 0], s: 'park', raum: 'garten', kam: [[540, 960, 1.0], [540, 1100, 1.06]], c: { flaschen: 1 } },
    { ab: ['b4', 0], s: 'park', raum: 'garten', kam: [[540, 1240, 1.16], [600, 1420, 1.4]], c: {} },
    { ab: ['b5', 0], s: 'park', raum: 'still', ohne: 1, kam: [[540, 1100, 1.08], [540, 960, 1.0]], c: { flaschen: 1 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 0, .2] } },
    { ab: ['c1', 0], s: 'wein', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [500, 1060, 1.1]], c: {} },
    { ab: ['c2', 0], s: 'tv', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [520, 1080, 1.1]], c: {} },
    { ab: ['c3', 0], s: 'bestellt', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [500, 1040, 1.06]], c: { zahl: ['c3', 4] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [440, 1060, 1.08]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[440, 1060, 1.08], [540, 1040, 1.05]], c: { frage: ['k1', 5] } },
  ],
  klang: [
    [['h1', 2], 'tropfen', .6], [['h1', 6], 'vogel', .5], [['a1', 6], 'tuerzu', .7], [['a1', 11], 'klirr', .5], [['a2', 0], 'tropfen', .6], [['a2', 2], 'tropfen', .6], [['a2', 6], 'stempel', .5], [['b1', 3], 'plopp', .5], [['b1', 7], 'plopp', .5], [['b1', 8], 'plopp', .5], [['b2', 2], 'klirr', .4], [['b4', 1], 'rollen', .5], [['b4', 3], 'plopp', .4], [['b4', 'ende', -.2], 'seufzer', .4], [['b5', 'ende', .1], 'stille', .6],
    [['d1', 0], 'stempel', .5], [['c1', 5], 'giessen', .6], [['c1', 'ende', 0], 'stille', .5], [['c2', 5], 'flackern', .5], [['c3', 4], 'plopp', .4], [['e1', 'ende', 0], 'boe', .3], [['k1', 5], 'tuerauf', .5], [['k1', 'ende', .3], 'herz', .7],
  ],
};
