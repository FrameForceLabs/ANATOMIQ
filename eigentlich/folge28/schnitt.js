// Folge 28 „Zwei Teller“. faden = Teller auf dem Tisch.
const tel = v => Math.round(v) === 9 ? '' : zahl(Math.round(v), Math.round(v) === 1 ? 'TELLER' : 'TELLER', Math.round(v) === 2 ? '#8AF0A0' : Math.round(v) ? '#FFE27A' : '#FF9A7A', 180, 290);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 2], [['b1', 2], 1, .05], [['b2', 0], 0, .05], [['b5', 5], 2, .05]], zeige: tel },
  beben: [],
  schnitt: [
    { s: 'tisch', raum: 'lampe', kam: [[540, 960, 1.0], [560, 980, 1.06]], c: { zwei: 1 } },
    { ab: ['a1', 0], s: 'tisch', raum: 'lampe', kam: [[560, 1040, 1.1], [680, 1050, 1.18]], c: { zwei: 1 } },
    { ab: ['a2', 0], s: 'foto', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 920, 1.08]] },
    { ab: ['a3', 0], s: 'sagt', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 960, 1.05]], c: { sagt: ['a3', 3] } },
    { ab: ['b1', 0], s: 'schrankzu', raum: 'still', kam: [[540, 960, 1.0], [560, 960, 1.05]], c: { zu: ['b1', 6] } },
    { ab: ['b2', 0], s: 'tisch', raum: 'still', kam: [[540, 960, 1.0], [500, 960, 1.05]], c: { kalt: 1, steht: 1, leer: 1 } },
    { ab: ['b3', 0], s: 'tisch', raum: 'still', kam: [[540, 960, 1.0], [540, 960, 1.05]], c: { kalt: 1, leer: 1 } },
    { ab: ['b4', 0], s: 'kuehlschrank', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [560, 960, 1.05]], c: { auf: ['b4', 2], leer: ['b4', 4] } },
    { ab: ['b5', 0], s: 'tisch', raum: 'lampe', kam: [[540, 960, 1.0], [600, 1000, 1.06]], c: { bringt: 1, leer: 1, satt: 1, zurueck: ['b5', 5] } },
    { ab: ['b6', 0], s: 'tisch', raum: 'lampe', ohne: 1, kam: [[540, 960, 1.0], [560, 960, 1.05]], c: { zwei: 1, gast: 1, setzt: ['b6', 4] } },
    { ab: ['b7', 0], s: 'tisch', raum: 'lampe', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.05]], c: { zwei: 1, gast: 1, setzt: 9, fragt: ['b7', 0], weint: 1 } },
    { ab: ['b8', 0], s: 'tisch', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.05]], c: { zwei: 1, gast: 1, setzt: 9, nacht: 1, lacht: 1, satt: 1, uhr: 1, erinnert: 0 } },
    { ab: ['c1', 0], s: 'neben', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 960, 1.04]], c: {} },
    { ab: ['c2', 0], s: 'neben', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [500, 960, 1.05]], c: { still: ['c2', 0] } },
    { ab: ['c3', 0], s: 'neben', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [600, 940, 1.05]], c: { still: 9, denkt: ['c3', 1] } },
    { ab: ['e1', 0], s: 'tisch', raum: 'lampe', ohne: 1, kam: [[640, 1060, 1.14], [540, 960, 1.0]], c: { zwei: 1, gast: 1, setzt: 9, lacht: 1, nacht: 1, satt: 1 } },
    { ab: ['k1', 0], s: 'tisch', raum: 'still', ohne: 1, kam: [[540, 980, 1.08], [540, 960, 1.0]], c: { frage: 1, zwei: 1 } },
  ],
  klang: [
    [['h1', 0], 'klirr', .5], [['h1', 4], 'klirr', .4], [['a1', 0], 'klirr', .4], [['a1', 2], 'klirr', .4], [['a2', 0], 'dunkel', .5], [['a2', 'ende', .1], 'seufzer', .4], [['a3', 3], 'plopp', .4], [['b1', 2], 'klirr', .5], [['b1', 6], 'tuerzu', .6], [['b2', 4], 'klirr', .3], [['b3', 0], 'ticken', .4], [['b3', 'ende', 0], 'seufzer', .6],
    [['b4', 2], 'tuerauf', .6], [['b4', 'ende', .1], 'herz', .7], [['b5', 5], 'klirr', .6], [['b6', 4], 'stein', .3], [['b7', 0], 'plopp', .4], [['b7', 'ende', .1], 'herz', .6], [['b8', 0], 'giessen', .4], [['b8', 'ende', 0], 'klirr', .4], [['c2', 0], 'seufzer', .4], [['c3', 1], 'plopp', .4], [['e1', 0], 'klirr', .3], [['k1', 'ende', .3], 'klirr', .4],
  ],
};
