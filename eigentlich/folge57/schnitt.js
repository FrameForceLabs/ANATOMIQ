// Folge 57 „Die Schafe mit dem roten Halsband“.
const tp = v => v > 99.5 ? '' : zahl(Math.round(v) + ' %', 'IHR TEMPO', v > 75 ? '#FFE27A' : v > 50 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 100], [['b1', 4], 90, .4], [['b2', 0], 80, .6], [['b3', 1], 60, 1], [['b4', 1], 35, 1]], zeige: tp },
  schnitt: [
    { ...FA, s: 'herde', raum: 'garten', ohne: 1, kam: [[540, 1000, 1.03], [540, 1240, 1.14]], c: { T: 1, haengt: 1 } },
    { ...FA, ab: ['a1', 0], s: 'herde', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [480, 1160, 1.08]], c: { ohne: 1, zwei: 0, hirte: 1, bindet: ['a1', 8] } },
    { ...FA, ab: ['a2', 0], s: 'herde', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.03]], c: { hirte: 1, sagt: ['a2', 2], z: 'Die hier|sind schwach.' } },
    { ...FA, ab: ['a2', 6], s: 'herde', raum: 'garten', ohne: 1, kam: [[540, 1000, 1.03], [560, 900, 1.08]], c: { hirte: 1, los: 1 } },
    { ...FA, ab: ['b1', 0], s: 'herde', raum: 'garten', kam: [[540, 960, 1.0], [520, 1100, 1.07]], c: { verbot: ['b1', 5] } },
    { ...FA, ab: ['b2', 0], s: 'herde', raum: 'garten', kam: [[540, 1100, 1.06], [580, 1240, 1.16]], c: { gras: 1, haengt: .3 } },
    { ...FA, ab: ['b3', 0], s: 'herde', raum: 'garten', kam: [[540, 960, 1.0], [540, 1120, 1.07]], c: { geht: 2, haengt: .5 } },
    { ...FA, ab: ['b4', 0], s: 'herde', raum: 'still', kam: [[540, 1160, 1.1], [600, 1360, 1.3]], c: { T: 2, haengt: 1 } },
    { ...FA, ab: ['b5', 0], s: 'herde', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.03]], c: { T: 2, haengt: 1, hirte: 1, sagt: ['b5', 4], z: 'Ich hab es|gewusst.' } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 3] } },
    { ab: ['c1', 0], s: 'empfindlich', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { sagt: ['c1', 2], still: ['c1', 6] } },
    { ab: ['c2', 0], s: 'mathe', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [500, 1020, 1.07]], c: { sagt: ['c2', 2], nie: ['c2', 6] } },
    { ab: ['c3', 0], s: 'meeting', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [520, 1000, 1.04]], c: { sagt: ['c3', 4] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [500, 1060, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[500, 1060, 1.06], [450, 1120, 1.18]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'schritt', .4], [['h1', 'ende', 0], 'dunkel', .5], [['a1', 8], 'aermel', .6], [['a1', 10], 'schnitt', .5], [['a2', 2], 'plopp', .4], [['a2', 'ende', -.4], 'papier', .6], [['b1', 5], 'stempel', .6], [['b2', 2], 'aermel', .5], [['b3', 3], 'schritt', .5], [['b3', 5], 'schritt', .5], [['b4', 3], 'dunkel', .6], [['b4', 'ende', 0], 'seufzer', .6], [['b5', 4], 'plopp', .4], [['b5', 'ende', .1], 'stille', .6],
    [['d1', 3], 'stempel', .6], [['c1', 2], 'plopp', .4], [['c1', 6], 'stille', .5], [['c2', 2], 'plopp', .4], [['c2', 6], 'dunkel', .4], [['c3', 4], 'plopp', .4], [['e1', 'ende', 0], 'boe', .3], [['k1', 1], 'papier', .6], [['k1', 'ende', .3], 'herz', .7],
  ],
};
