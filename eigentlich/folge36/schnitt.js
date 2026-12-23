// Folge 36 „Der Hecht und die Glaswand“.
const st = v => Math.round(v) < 1 ? '' : zahl(Math.round(v) + '×', 'GEGEN DAS GLAS', ['', '#FFE27A', '#FFB45A', '#FF7A6A'][Math.round(v)] || '#fff');
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['a2', 1], 1, .02], [['b1', 5], 2, .02], [['b2', 5], 3, .02]], zeige: st },
  beben: [[['a2', 1], 26], [['b1', 5], 26], [['b2', 5], 34]],
  schnitt: [
    { s: 'becken', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [520, 1180, 1.12]], c: { vorbei: ['h1', 0], starr: 1, wund: 1 } },
    { ab: ['a1', 0], s: 'becken', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [500, 1180, 1.08]], c: { x: 290 } },
    { ab: ['a1', 5], s: 'becken', raum: 'see', kam: [[540, 1000, 1.04], [500, 1200, 1.1]], c: { glas: 1, stoss: ['a2', 1] } },
    { ab: ['b1', 0], s: 'becken', raum: 'see', kam: [[540, 960, 1.0], [500, 1200, 1.1]], c: { glas: 1, stoss: ['b1', 5], wund: 1 } },
    { ab: ['b2', 0], s: 'becken', raum: 'see', kam: [[540, 1000, 1.04], [500, 1220, 1.12]], c: { glas: 1, stoss: ['b2', 5], wund: 2 } },
    { ab: ['b3', 0], s: 'becken', raum: 'still', kam: [[540, 960, 1.0], [460, 1180, 1.14]], c: { glas: 1, zuckt: 1, wund: 2 } },
    { ab: ['b3', 7], s: 'becken', raum: 'still', ohne: 1, kam: [[460, 1180, 1.1], [440, 1240, 1.2]], c: { glas: 1, starr: 1, wund: 2 } },
    { ab: ['b4', 0], s: 'becken', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [560, 900, 1.05]], c: { glas: 1, nacht: 1, starr: 1, wund: 1, ohneFische: 1, raus: ['b4', 3] } },
    { ab: ['b5', 0], s: 'becken', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [480, 1200, 1.14]], c: { vorbei: ['b5', 0], starr: 1, wund: 1 } },
    { ab: ['b5', 9], s: 'becken', raum: 'still', ohne: 1, kam: [[480, 1240, 1.2], [470, 1280, 1.3]], c: { vorbei: ['b5', 1], starr: 1, wund: 1 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.05]], c: { name: ['d1', 2], wand: ['d1', 4] } },
    { ab: ['c1', 0], s: 'neuer', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [480, 1000, 1.06]], c: { los: ['c1', 7] } },
    { ab: ['c2', 0], s: 'schule', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: { lacht: ['c2', 0] } },
    { ab: ['c2', 6], s: 'schule', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [460, 1080, 1.12]], c: { still: ['c2', 0] } },
    { ab: ['c3', 0], s: 'bewerbung', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.06]], c: { los: ['c3', 0], dritte: ['c3', 2] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1080, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'see', ohne: 1, kam: [[540, 1080, 1.06], [520, 1120, 1.12]], c: { geht: ['k1', 2] } },
  ],
  klang: [
    [['h1', 0], 'blubb', .5], [['h1', 4], 'dunkel', .5], [['a1', 1], 'blubb', .4], [['a1', 5], 'wisch', .8], [['a2', 1], 'schlag', 1], [['a2', 1, .05], 'klirr', .5], [['b1', 1], 'wisch', .7], [['b1', 5], 'schlag', 1], [['b1', 5, .05], 'klirr', .5], [['b2', 1], 'wisch', .9], [['b2', 5], 'schlag', 1], [['b2', 5, .05], 'sturz', .4], [['b3', 5], 'plopp', .3], [['b3', 'ende', 0], 'stille', .7],
    [['b4', 3], 'zug', .6], [['b4', 'ende', 0], 'platsch', .5], [['b5', 1], 'blubb', .6], [['b5', 9], 'stille', .8], [['d1', 2], 'stempel', .6], [['d1', 4], 'stein', .5], [['c1', 7], 'plopp', .4], [['c1', 'ende', 0], 'seufzer', .3], [['c2', 5], 'plopp', .3], [['c3', 0], 'nachricht', .5], [['c3', 7], 'klick', 0], [['c3', 'ende', 0], 'schalter', .5], [['e1', 'ende', .05], 'stille', .5], [['k1', 2], 'tropfen', .5], [['k1', 'ende', .3], 'herz', .6],
  ].filter(e => e[1] !== 'klick'),
};
