// Folge 50 „Die Taube und der Knopf“.
const pk = v => Math.round(v) < 1 ? '' : zahl(Math.round(v).toLocaleString('de-DE'), 'MAL GEPICKT', v > 900 ? '#FF7A6A' : v > 60 ? '#FFB45A' : '#FFE27A', 170, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b2', 1], 1, .02], [['b2', 4], 2, .02], [['b3', 1], 3, .02], [['b4', 0], 280, 3], [['b5', 0], 2400, 3]], zeige: pk },
  beben: [[['b3', 2], 14]],
  schnitt: [
    { s: 'kasten', raum: 'praxis', ohne: 1, kam: [[540, 960, 1.0], [560, 1160, 1.08]], c: { koerner: 9, satt: 1 } },
    { ab: ['h1', 8], s: 'kasten', raum: 'nacht', ohne: 1, kam: [[540, 1000, 1.03], [620, 1260, 1.24]], c: { T: 2, regel: 1, dauer: 1, zaust: 1 } },
    { ab: ['a1', 0], s: 'kasten', raum: 'praxis', ohne: 1, kam: [[540, 960, 1.0], [600, 1200, 1.12]], c: { p1: ['a1', 3], korn: ['a1', 5] } },
    { ab: ['a2', 0], s: 'kasten', raum: 'praxis', ohne: 1, kam: [[560, 1160, 1.1], [540, 1040, 1.04]], c: { koerner: 7, satt: 1, weg: ['a2', 8] } },
    { ab: ['b1', 0], s: 'kasten', raum: 'still', ohne: 1, kam: [[760, 1040, 1.2], [600, 1040, 1.05]], c: { T: 1, regel: 1 } },
    { ab: ['b2', 0], s: 'kasten', raum: 'still', kam: [[540, 1040, 1.04], [580, 1200, 1.14]], c: { T: 1, regel: 1, p1: ['b2', 1], p2: ['b2', 4] } },
    { ab: ['b3', 0], s: 'kasten', raum: 'still', kam: [[580, 1200, 1.14], [600, 1260, 1.24]], c: { T: 1, regel: 1, p3: ['b3', 1], korn: ['b3', 2], jubel: 1 } },
    { ab: ['b4', 0], s: 'kasten', raum: 'uhr', kam: [[540, 960, 1.0], [580, 1160, 1.1]], c: { T: 1, regel: 1, dauer: 1 } },
    { ab: ['b5', 0], s: 'kasten', raum: 'nacht', kam: [[540, 1000, 1.03], [600, 1220, 1.18]], c: { T: 2, regel: 1, dauer: 1, tempo: 7, zaust: 1, muede: 1, vielleicht: 1 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'chat', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.08]], c: { lieb: ['c1', 6] } },
    { ab: ['c2', 0], s: 'papa', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1020, 1.05]], c: {} },
    { ab: ['c2', 6], s: 'papa', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [440, 1060, 1.12]], c: { nie: ['c2', 7] } },
    { ab: ['c3', 0], s: 'scroll', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 920, 1.08]], c: {} },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1020, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[560, 1020, 1.06], [600, 1040, 1.14]], c: { frage: ['k1', 3] } },
  ],
  klang: [
    [['h1', 1], 'fenster', .4], [['h1', 8], 'zaehlen', .7], [['h1', 13], 'zaehlen', .7], [['a1', 3], 'schalter', .7], [['a1', 5], 'plopp', .6], [['a2', 2], 'fenster', .5], [['a2', 8], 'fluegel', .5], [['b1', 3], 'schalter', .7], [['b1', 'ende', 0], 'dunkel', .5], [['b2', 1], 'schalter', .8], [['b2', 2], 'stille', .4], [['b2', 4], 'schalter', .8], [['b3', 1], 'schalter', .8], [['b3', 2], 'plopp', .9], [['b4', 0], 'zaehlen', .7], [['b4', 4], 'zaehlen', .7], [['b5', 0], 'zaehlen', .7], [['b5', 4], 'zaehlen', .7], [['b5', 'ende', .1], 'herz', .6],
    [['d1', 2], 'stempel', .6], [['c1', 6], 'nachricht', .7], [['c2', 5], 'laufen', .3], [['c2', 7], 'tuerzu', .4], [['c3', 1], 'wisch', .5], [['c3', 7], 'wisch', .5], [['c3', 'ende', -.4], 'wisch', .5], [['e1', 'ende', 0], 'stille', .4], [['k1', 3], 'schalter', .5], [['k1', 'ende', .3], 'herz', .7],
  ],
};
