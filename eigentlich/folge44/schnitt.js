// Folge 44 „Der Affe und die Kokosnuss“.
const m = v => v > 399 ? '' : zahl(Math.round(v) + ' m', 'BIS ZUM JÄGER', v > 120 ? '#FFE27A' : v > 25 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 400], [['b2', 3], 200, .02], [['b2', 'ende', -.5], 120, .5], [['b3', 2], 30, 1.2], [['b4', 1], 5, 1.2], [['b4', 10], 0, .15]], zeige: m },
  beben: [[['a3', 'ende', -.3], 10], [['b1', 1], 14], [['b1', 3], 14], [['b1', 5], 16], [['b4', 10], 26]],
  schnitt: [
    { s: 'falle', raum: 'garten', ohne: 1, kam: [[540, 1000, 1.03], [560, 1300, 1.24]], c: { T: 1, drin: 1, zieht: 1, angst: 1 } },
    { ab: ['a1', 0], s: 'falle', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [660, 1180, 1.16]], c: { schaut: 1 } },
    { ab: ['a2', 0], s: 'schnitt', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1060, 1.06]], c: { rein: ['a2', 4] } },
    { ab: ['a3', 0], s: 'schnitt', raum: 'garten', ohne: 1, kam: [[540, 1060, 1.06], [520, 1100, 1.14]], c: { drin: 1, zu: ['a3', 2] } },
    { ab: ['b1', 0], s: 'falle', raum: 'garten', ohne: 1, kam: [[540, 1040, 1.04], [500, 1300, 1.22]], c: { drin: 1, zieht: 1, angst: 1 } },
    { ab: ['b2', 0], s: 'falle', raum: 'garten', kam: [[540, 960, 1.0], [640, 1160, 1.1]], c: { T: 1, drin: 1, angst: 1, kommt: ['b2', 3], von: 1200, bis: 960, gross: .1 } },
    { ab: ['b3', 0], s: 'falle', raum: 'garten', kam: [[540, 960, 1.0], [600, 1180, 1.12]], c: { T: 1, drin: 1, angst: 1, kommt: ['b3', 1], von: 1140, bis: 900, gross: .6 } },
    { ab: ['b4', 0], s: 'schnitt', raum: 'still', kam: [[540, 1060, 1.1], [520, 1140, 1.24]], c: { drin: 1, zu: 9 } },
    { ab: ['b4', 6], s: 'falle', raum: 'garten', kam: [[540, 1000, 1.02], [520, 1160, 1.1]], c: { T: 2, drin: 1, angst: 1, kommt: 9, bis: 900, gross: .95, netz: ['b4', 9] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 3] } },
    { ab: ['c1', 0], s: 'jahre', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: {} },
    { ab: ['c2', 0], s: 'kurs', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [500, 1040, 1.07]], c: { sagt: ['c2', 6] } },
    { ab: ['c3', 0], s: 'job', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [520, 1040, 1.08]], c: {} },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [600, 1060, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[560, 1080, 1.08], [500, 1220, 1.26]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'metall', .7], [['h1', 5], 'herz', .6], [['a1', 1], 'metall', .5], [['a1', 6], 'vogel', .5], [['a2', 4], 'aermel', .5], [['a3', 2], 'knack', .5], [['a3', 'ende', -.3], 'metall', .7], [['b1', 1], 'metall', .8], [['b1', 3], 'metall', .9], [['b1', 5], 'metall', .9], [['b2', 4], 'schritt', .4], [['b2', 6], 'schritt', .4], [['b2', 8], 'schritt', .4], [['b3', 1], 'schritt', .7], [['b3', 3], 'schritt', .8], [['b3', 5], 'schritt', .8], [['b3', 6], 'herz', .7], [['b4', 3], 'druck', .5], [['b4', 9], 'wisch', .8], [['b4', 10], 'treffer', .8], [['b4', 'ende', .2], 'stille', .6],
    [['d1', 3], 'stempel', .6], [['c1', 5], 'papier', .4], [['c2', 6], 'plopp', .4], [['c3', 0], 'ticken', .3], [['c3', 7], 'papier', .4], [['e1', 2], 'tuerauf', .5], [['k1', 1], 'metall', .4], [['k1', 'ende', .3], 'herz', .7],
  ],
};
