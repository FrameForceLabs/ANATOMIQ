// Folge 47 „Der falsche Putzerfisch“.
const vt = v => v < 0 ? '' : zahl(Math.round(v) + ' %', 'VERTRAUEN', v > 60 ? '#8BE08A' : v > 25 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, -1], [['a2', 0], 100, .02], [['b4', 2], 20, .4], [['b5', 1], 0, .6]], zeige: vt },
  beben: [[['b4', 3], 22], [['b5', 1], 10]],
  schnitt: [
    { s: 'riff', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 900, 1.05]], c: { hai: 1, dunkel: 1, wund: 1 } },
    { ab: ['h1', 9], s: 'riff', raum: 'see', ohne: 1, kam: [[540, 1000, 1.03], [560, 1100, 1.2]], c: { gross: 1, zahn: ['h1', 12] } },
    { ab: ['a1', 0], s: 'riff', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [500, 1100, 1.1]], c: { echt: 3, parasiten: 5 } },
    { ab: ['a2', 0], s: 'riff', raum: 'see', kam: [[540, 1000, 1.03], [600, 1120, 1.14]], c: { echt: 3, parasiten: 2, maul: 1, ruhig: 1 } },
    { ab: ['b1', 0], s: 'vergleich', raum: 'see', kam: [[540, 960, 1.0], [540, 960, 1.05]], c: { zwei: ['b1', 1] } },
    { ab: ['b2', 0], s: 'riff', raum: 'see', kam: [[540, 960, 1.0], [600, 1040, 1.08]], c: { falsch: ['b2', 0], tanz: 1 } },
    { ab: ['b3', 0], s: 'riff', raum: 'see', kam: [[540, 1040, 1.05], [500, 1180, 1.2]], c: { falsch: ['b3', 0], nah: 1, ruhig: 1 } },
    { ab: ['b4', 0], s: 'riff', raum: 'see', kam: [[500, 1160, 1.16], [540, 1140, 1.1]], c: { falsch: 9, nah: 1, biss: ['b4', 3] } },
    { ab: ['b5', 0], s: 'riff', raum: 'see', kam: [[540, 1000, 1.03], [500, 1120, 1.14]], c: { dunkel: 1, echt: 3, wund: 1, zuckt: ['b5', 1] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'streit', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.07]], c: {} },
    { ab: ['c1', 8], s: 'streit', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.05]], c: { streit: ['c1', 8] } },
    { ab: ['c2', 0], s: 'familie', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [500, 1060, 1.08]], c: {} },
    { ab: ['c2', 7], s: 'familie', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [540, 1080, 1.1]], c: { lacht: ['c2', 6] } },
    { ab: ['c3', 0], s: 'gut', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.06]], c: { fragt: ['c3', 3], gut: ['c3', 'ende', -.35] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1020, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 1020, 1.06], [480, 1080, 1.14]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'dunkel', .6], [['h1', 12], 'riss', .5], [['a1', 1], 'blubb', .6], [['a1', 6], 'fenster', .4], [['a2', 7], 'blubb', .5], [['b1', 1], 'plopp', .5], [['b1', 4], 'plopp', .4], [['b2', 1], 'platsch', .6], [['b3', 1], 'stille', .5], [['b4', 3], 'riss', 1], [['b4', 3], 'treffer', .8], [['b4', 'ende', 0], 'platsch', .6], [['b5', 1], 'platsch', .8], [['b5', 'ende', .1], 'herz', .7],
    [['d1', 2], 'stempel', .6], [['c1', 8], 'treffer', .5], [['c2', 7], 'laufen', .3], [['c2', 'ende', 0], 'stille', .5], [['c3', 3], 'plopp', .4], [['c3', 'ende', -.35], 'plopp', .4], [['e1', 0], 'blubb', .3], [['k1', 1], 'aermel', .5], [['k1', 'ende', .3], 'herz', .7],
  ],
};
