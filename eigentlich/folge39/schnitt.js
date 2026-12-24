// Folge 39 „Der König und das Huhn“.
const fed = v => v > 99 ? '' : zahl(Math.round(v) + ' %', 'FEDERN', v > 60 ? '#FFE27A' : v > 25 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 100], [['a2', 1], 90, .1], [['b1', 0], 50, .8], [['b1', 5], 0, .7]], zeige: fed },
  beben: [[['a2', 1], 12], [['b1', 0], 10], [['b1', 3], 10]],
  schnitt: [
    { s: 'saal', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 1200, 1.14]], c: { fed: 0, zittert: 1 } },
    { ab: ['h1', 4], s: 'saal', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { fed: 0, geht: ['h1', 4] } },
    { ab: ['a1', 0], s: 'saal', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [600, 1000, 1.06]], c: { fed: 1 } },
    { ab: ['a2', 0], s: 'saal', raum: 'still', kam: [[500, 1100, 1.08], [450, 1200, 1.16]], c: { fed: 1.1, rupft: ['a2', 1], stufe: .1, bis: .9 } },
    { ab: ['b1', 0], s: 'saal', raum: 'still', kam: [[540, 1000, 1.03], [450, 1220, 1.2]], c: { fed: .9, rupft: ['b1', 0], stufe: .17, bis: 0 } },
    { ab: ['b2', 0], s: 'saal', raum: 'wind', kam: [[480, 1200, 1.14], [440, 1300, 1.3]], c: { fed: 0, zittert: 1 } },
    { ab: ['b3', 0], s: 'saal', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [520, 1160, 1.1]], c: { fed: 0, koerner: ['b3', 1] } },
    { ab: ['b4', 0], s: 'saal', raum: 'still', ohne: 1, kam: [[560, 1160, 1.1], [620, 1240, 1.22]], c: { fed: 0, nah: ['b4', 1] } },
    { ab: ['b5', 0], s: 'saal', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1060, 1.06]], c: { fed: 0, geht: ['b5', 0] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'blumen', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { los: ['c1', 0], bl: ['c1', 5] } },
    { ab: ['c2', 0], s: 'eis', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [520, 1020, 1.06]], c: { eis: ['c2', 6] } },
    { ab: ['c3', 0], s: 'chef', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.05]], c: { los: ['c3', 2], danke: ['c3', 8] } },
    { ab: ['e1', 0], s: 'kruemel', raum: 'still', ohne: 1, kam: [[540, 1100, 1.05], [540, 1220, 1.16]], c: {} },
    { ab: ['k1', 0], s: 'kruemel', raum: 'still', ohne: 1, kam: [[540, 1220, 1.16], [540, 1160, 1.08]], c: { brot: ['k1', 5] } },
  ],
  klang: [
    [['h1', 0], 'dunkel', .5], [['h1', 4], 'schritt', .8], [['h1', 6], 'schritt', .7], [['a1', 1], 'metall', .5], [['a1', 8], 'fluegel', .5], [['a2', 1], 'riss', 1], [['a2', 'ende', -.6], 'fluegel', .6], [['b1', 0], 'riss', 1], [['b1', 3], 'riss', 1], [['b1', 5], 'riss', .9], [['b1', 'ende', 0], 'riss', .8], [['b2', 3], 'boe', .5], [['b2', 'ende', 0], 'herz', .5], [['b3', 2], 'wisch', .4], [['b3', 5], 'fenster', .5], [['b4', 1], 'laufen', .4], [['b5', 0], 'schritt', .9], [['b5', 3], 'schritt', .9], [['b5', 6], 'laufen', .5], [['b5', 'ende', .1], 'dunkel', .5],
    [['d1', 2], 'stempel', .6], [['c1', 5], 'aermel', .5], [['c2', 2], 'treffer', .5], [['c2', 6], 'plopp', .5], [['c3', 2], 'stift', .7], [['c3', 8], 'plopp', .4], [['e1', 'ende', 0], 'fenster', .3], [['k1', 5], 'zug', .4], [['k1', 'ende', .3], 'herz', .6],
  ],
};
