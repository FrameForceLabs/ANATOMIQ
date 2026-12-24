// Folge 31 „Der Bär und das Reh“. faden = Runde.
const ru = v => Math.round(v) < 1 ? '' : zahl('RUNDE ' + Math.round(v), '', ['', '#8AF0A0', '#FFE27A', '#FF9A7A'][Math.round(v)] || '#fff', 130, 270);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['a1', 0], 1, .02], [['b4', 0], 2, .1], [['b5', 0], 3, 1.4]], zeige: ru },
  beben: [[['h1', 2], 28], [['b4', 1], 24]],
  schnitt: [
    { ...FA, s: 'schatten', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [500, 1080, 1.1]], c: { knack: ['h1', 2] } },
    { ...FA, ab: ['h1', 5], s: 'hoehle', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [520, 1040, 1.07]], c: { beeren: 1, nah: 1 } },
    { ...FA, ab: ['a1', 0], s: 'hoehle', raum: 'kopf', kam: [[540, 960, 1.0], [540, 990, 1.04]], c: {} },
    { ...FA, ab: ['a2', 0], s: 'hoehle', raum: 'kopf', kam: [[540, 1100, 1.14], [540, 1080, 1.1]], c: { beeren: 1 } },
    { ...FA, ab: ['a2', 3], s: 'hoehle', raum: 'nacht', kam: [[540, 960, 1.0], [600, 1040, 1.08]], c: { nacht: 1, nah: 1, schlaf: 1, lieb: 1, arm: 'haelt', beeren: 1 } },
    { ...FA, ab: ['a3', 0], s: 'hoehle', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [600, 980, 1.05]], c: { nacht: 1, nah: 1, sagt: ['a3', 0], beeren: 1 } },
    { ...FA, ab: ['b1', 0], s: 'wald', raum: 'garten', kam: [[540, 960, 1.0], [540, 970, 1.04]], c: { lauf: 1 } },
    { ...FA, ab: ['b1', 5], s: 'wald', raum: 'garten', kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: { familie: 1, x: 100, x2: 330, los: ['b1', 5], lauf: 0 } },
    { ...FA, ab: ['b2', 0], s: 'wald', raum: 'nacht', kam: [[540, 960, 1.0], [480, 1060, 1.1]], c: { nacht: 1, familie: 1, schlaf: 1 } },
    { ...FA, ab: ['b3', 0], s: 'wald', raum: 'nacht', kam: [[540, 960, 1.0], [540, 980, 1.04]], c: { nacht: 1, lauf: 1, dir: -1 } },
    { ...FA, ab: ['b3', 4], s: 'hoehle', raum: 'nacht', kam: [[540, 960, 1.0], [600, 1000, 1.06]], c: { nacht: 1, steht: 1, arm: 'offen', nick: 8 } },
    { ...FA, ab: ['b4', 0], s: 'schatten', raum: 'wind', kam: [[540, 960, 1.04], [500, 1080, 1.12]], c: { knack: ['b4', 1] } },
    { ...FA, ab: ['b4', 4], s: 'hoehle', raum: 'kopf', kam: [[540, 1100, 1.14], [540, 1080, 1.1]], c: { beeren: 1 } },
    { ...FA, ab: ['b5', 0], s: 'wald', raum: 'garten', kam: [[540, 960, 1.0], [540, 970, 1.03]], c: { pendel: ['b5', 0] } },
    { ...FA, ab: ['b6', 0], s: 'hoehle', raum: 'sturm', kam: [[540, 960, 1.0], [600, 1000, 1.06]], c: { winter: 1, muede: 1 } },
    { ...FA, ab: ['b7', 0], s: 'hoehle', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [660, 1000, 1.14]], c: { winter: 1, dunkel: ['b7', 0] } },
    { ab: ['c1', 0], s: 'paar', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 960, 1.05]], c: {} },
    { ab: ['c1', 4], s: 'paar', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [600, 960, 1.05]], c: { weint: ['c1', 4, -1], blumen: ['c1', 7] } },
    { ab: ['c2', 0], s: 'paar', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 930, 1.08]], c: { weint: 9, troest: 1 } },
    { ab: ['d1', 0], s: 'hoehle', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [600, 1080, 1.12]], c: { nacht: 1, nah: 1, arm: 'haelt', beeren: 1 } },
    { ab: ['e1', 0], s: 'tuer', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 960, 1.04]], c: {} },
    { ab: ['e2', 0], s: 'tuer', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 950, 1.06]], c: { dreht: ['e2', 2], blume: 1 } },
    { ab: ['k1', 0], s: 'hoehle', raum: 'still', ohne: 1, kam: [[560, 1000, 1.06], [540, 960, 1.0]], c: { frage: 1, steht: 1, nick: 6 } },
  ],
  klang: [
    [['h1', 0], 'dunkel', .7], [['h1', 2], 'knack', 1], [['h1', 5], 'plopp', .3], [['a1', 1], 'schritt', .5], [['a2', 1], 'plopp', .4], [['a2', 5], 'herz', .5], [['a3', 0], 'plopp', .3], [['b1', 4], 'galopp', .5], [['b1', 6], 'vogel', .4], [['b2', 3], 'seufzer', .5], [['b3', 0], 'laufen', .5], [['b3', 'ende', .1], 'herz', .7],
    [['b4', 1], 'knack', 1], [['b4', 5], 'plopp', .4], [['b5', 1], 'galopp', .5], [['b5', 5], 'galopp', .5], [['b6', 1], 'boe', .8], [['b7', 0], 'abbruch', .5], [['b7', 3], 'dunkel', .9], [['b7', 'ende', .2], 'herz', .9], [['c1', 1], 'schlag', .8], [['c1', 4], 'seufzer', .7], [['c1', 7], 'papier', .5], [['c2', 'ende', .1], 'herz', .6],
    [['d1', 0], 'dunkel', .4], [['e1', 0], 'tuerauf', .6], [['e2', 2], 'aermel', .5], [['e2', 'ende', 0], 'tuerzu', .7], [['k1', 'ende', .3], 'herz', .6],
  ],
};
