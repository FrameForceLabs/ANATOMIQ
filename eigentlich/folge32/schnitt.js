// Folge 32 „Der Leopard und der Skorpion“. faden = Tag.
const tg = v => Math.round(v) < 1 ? '' : zahl('TAG ' + Math.round(v), '', ['', '#FFE27A', '#FFB45A', '#FF7A6A'][Math.round(v)] || '#fff', 150, 280);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .02], [['b2', 0], 2, .02], [['b4', 0], 3, .02]], zeige: tg },
  beben: [[['a1', 2], 16], [['c3', 0], 10]],
  schnitt: [
    { ...FA, s: 'stachel', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [600, 1080, 1.1]], c: {} },
    { ...FA, ab: ['h1', 6], s: 'wasser', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 1060, 1.08]], c: { tag: 3, unter: ['h1', 6, -1], liegt: 1 } },
    { ...FA, ab: ['a1', 0], s: 'wasser', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [560, 1120, 1.16]], c: { stich: ['a1', 2], sx: 660 } },
    { ...FA, ab: ['a2', 0], s: 'wasser', raum: 'garten', ohne: 1, kam: [[560, 1120, 1.12], [640, 1160, 1.2]], c: { sagt: ['a2', 0] } },
    { ...FA, ab: ['a3', 0], s: 'wasser', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [500, 980, 1.05]], c: { lacht: 1 } },
    { ...FA, ab: ['b1', 0], s: 'wasser', raum: 'garten', kam: [[540, 960, 1.0], [500, 1060, 1.1]], c: { taub: ['b1', 2], traurig: 1, nick: 14, ohneS: 1 } },
    { ...FA, ab: ['b2', 0], s: 'wasser', raum: 'wind', kam: [[540, 960, 1.0], [480, 1060, 1.1]], c: { tag: 2, taub: 9, zittert: 1, herz: 1, muede: 1, nick: 18, ohneS: 1 } },
    { ...FA, ab: ['b3', 0], s: 'wasser', raum: 'wind', kam: [[540, 960, 1.0], [600, 1040, 1.08]], c: { tag: 2, taub: 9, zittert: 1, muede: 1, nick: 18, zebras: ['b3', 0], ohneS: 1, lx: 270 } },
    { ...FA, ab: ['b4', 0], s: 'wasser', raum: 'still', kam: [[540, 960, 1.0], [500, 1020, 1.05]], c: { tag: 3, liegt: 1, muede: 1, nick: 10, ohneS: 1 } },
    { ...FA, ab: ['b5', 0], s: 'wasser', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { tag: 3, liegt: 1, unter: ['b5', 0], muede: 1, nick: 14, ohneS: 1 } },
    { ...FA, ab: ['b6', 0], s: 'stachel', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.04]], c: { satz: ['b6', 4] } },
    { ab: ['c1', 0], s: 'zettel', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1020, 1.1]], c: { eins: ['c1', 4], zwei: ['c1', 5] } },
    { ab: ['c2', 0], s: 'innen', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [480, 980, 1.06]], c: { lauscht: 1 } },
    { ab: ['c3', 0], s: 'innen', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [460, 1000, 1.14]], c: { herz: ['c3', 0] } },
    { ab: ['d1', 0], s: 'zettel', raum: 'still', ohne: 1, kam: [[540, 1020, 1.1], [540, 960, 1.0]], c: { eins: 9, zwei: 9 } },
    { ab: ['d1', 4], s: 'innen', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [500, 980, 1.05]], c: { herz: 9 } },
    { ab: ['e1', 0], s: 'innen', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 920, 1.05]], c: { satz: ['e1', 5] } },
    { ab: ['k1', 0], s: 'wasser', raum: 'still', ohne: 1, kam: [[540, 1000, 1.06], [540, 960, 1.0]], c: { frage: 1, sx: 760, ss: .5, tag: 3 } },
  ],
  klang: [
    [['h1', 0], 'kette', .3], [['h1', 4], 'dunkel', .5], [['h1', 'ende', 0], 'seufzer', .4], [['a1', 1], 'schnitt', .6], [['a1', 2], 'treffer', .5], [['a2', 0], 'plopp', .4], [['a2', 'ende', .1], 'dunkel', .5], [['a3', 2], 'plopp', .3], [['b1', 2], 'stein', .5], [['b1', 'ende', 0], 'herz', .5], [['b2', 2], 'herz', 1], [['b2', 5], 'herz', .9], [['b3', 1], 'galopp', .5], [['b3', 'ende', 0], 'seufzer', .5],
    [['b4', 3], 'sturz', .4], [['b4', 'ende', 0], 'platsch', .3], [['b5', 0], 'boe', .4], [['b5', 'ende', .1], 'stille', .6], [['b6', 0], 'kette', .3], [['b6', 4], 'dunkel', .8], [['c1', 0], 'papier', .6], [['c1', 4], 'stift', .5], [['c1', 5], 'stift', .5], [['c2', 1], 'ticken', .5], [['c3', 0], 'herz', 1], [['c3', 3], 'herz', 1], [['d1', 0], 'papier', .4], [['d1', 6], 'herz', .8], [['e1', 5], 'plopp', .5], [['e1', 'ende', .05], 'dunkel', .5], [['k1', 'ende', .3], 'herz', .6],
  ],
};
