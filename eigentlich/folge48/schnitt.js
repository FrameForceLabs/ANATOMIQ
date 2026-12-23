// Folge 48 „Die Gurke und die Traube“.
const zf = v => v < -.5 ? '' : zahl(Math.round(v) + ' %', 'ZUFRIEDEN', v > 60 ? '#8BE08A' : v > 25 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, -1], [['a2', 5], 100, .02], [['b1', 3], 70, .4], [['b3', 0], 40, .6], [['b4', 1], 0, .4]], zeige: zf },
  beben: [[['b4', 1], 16]],
  schnitt: [
    { s: 'kaefig', raum: 'still', ohne: 1, kam: [[480, 1200, 1.12], [420, 1300, 1.3]], c: { l: 'gurke', isst: 1 } },
    { ab: ['h1', 5], s: 'kaefig', raum: 'still', ohne: 1, kam: [[500, 1260, 1.16], [540, 1300, 1.12]], c: { kalt: 1, l: 'gurke', r: 'traube', neid: 1, wurf: ['h1', 6] } },
    { ab: ['a1', 0], s: 'kaefig', raum: 'praxis', ohne: 1, kam: [[540, 960, 1.0], [540, 1160, 1.08]], c: { l: 'stein', r: 'stein', handL: ['a1', 8], handR: ['a1', 8], gibL: 'gurke', gibR: 'gurke' } },
    { ab: ['a2', 0], s: 'kaefig', raum: 'praxis', kam: [[540, 1100, 1.05], [540, 1260, 1.14]], c: { l: 'gurke', r: 'gurke', isst: 1 } },
    { ab: ['b1', 0], s: 'kaefig', raum: 'praxis', kam: [[540, 1040, 1.04], [660, 1260, 1.2]], c: { l: 'gurke', r: 'stein', handR: ['b1', 3], gibR: 'traube' } },
    { ab: ['b2', 0], s: 'kaefig', raum: 'praxis', kam: [[540, 1060, 1.05], [460, 1260, 1.18]], c: { l: 'stein', r: 'traube', isst: 0, neid: 1, handL: ['b2', 9], gibL: 'gurke' } },
    { ab: ['b3', 0], s: 'kaefig', raum: 'still', kam: [[420, 1240, 1.24], [460, 1260, 1.34]], c: { kalt: 1, l: 'gurke', r: 'traube', neid: 1 } },
    { ab: ['b4', 0], s: 'kaefig', raum: 'still', kam: [[540, 1140, 1.08], [560, 1240, 1.12]], c: { kalt: 1, l: 'gurke', r: 'traube', neid: 1, wurf: ['b4', 1] } },
    { ab: ['b5', 0], s: 'kaefig', raum: 'still', ohne: 1, kam: [[580, 1400, 1.3], [620, 1500, 1.5]], c: { kalt: 1, l: 'leer', r: 'traube', isst: 1, neid: 1, gurkeUnten: 1 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'tee', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [500, 1060, 1.08]], c: {} },
    { ab: ['c1', 7], s: 'tee', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 920, 1.08]], c: { paris: ['c1', 6] } },
    { ab: ['c2', 0], s: 'noten', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.07]], c: { bruder: ['c2', 7] } },
    { ab: ['c3', 0], s: 'kueche', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: {} },
    { ab: ['c3', 4], s: 'kueche', raum: 'still', ohne: 1, kam: [[480, 1000, 1.08], [420, 980, 1.22]], c: { handy: ['c3', 3] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1060, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 1060, 1.06], [560, 1100, 1.1]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 1], 'knack', .5], [['h1', 6], 'wisch', .7], [['h1', 'ende', .1], 'treffer', .4], [['a1', 6], 'stein', .5], [['a1', 9], 'plopp', .5], [['a2', 3], 'stein', .5], [['a2', 6], 'knack', .5], [['a2', 7], 'knack', .4], [['b1', 3], 'plopp', .7], [['b2', 6], 'stein', .5], [['b2', 9], 'plopp', .4], [['b3', 1], 'stille', .6], [['b3', 5], 'dunkel', .5], [['b4', 1], 'wisch', .9], [['b4', 4], 'treffer', .5], [['b5', 2], 'herz', .5],
    [['d1', 2], 'stempel', .6], [['c1', 7], 'nachricht', .5], [['c2', 3], 'papier', .4], [['c2', 7], 'papier', .5], [['c3', 4], 'nachricht', .5], [['e1', 'ende', 0], 'stille', .4], [['k1', 1], 'zug', .5], [['k1', 'ende', .3], 'herz', .6],
  ],
};
