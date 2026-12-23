// Folge 62 „Die Ratte und die Katze“.
const cm = v => v > 299 ? '' : zahl(Math.round(v) + ' cm', 'BIS ZUR KATZE', v > 150 ? '#8AE0A0' : v > 60 ? '#FFB45A' : '#FF7A6A', 160, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.9],
  faden: { stellen: [[null, 300], [['b2', 0], 200, .02], [['b3', 4], 80, 1.2], [['b4', 0], 30, 1.4]], zeige: cm },
  beben: [[['a1', 6], 12]],
  schnitt: [
    { s: 'katze', raum: 'wohnzimmer', ohne: 1, kam: [[540, 1000, 1.03], [560, 1240, 1.14]], c: { T: 2, x: 320, liebe: 1 } },
    { ab: ['a1', 0], s: 'katze', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1080, 1.06]], c: { x: 380, rennt: ['a1', 5], lauert: 1 } },
    { ab: ['a2', 0], s: 'katze', raum: 'still', ohne: 1, kam: [[480, 1200, 1.14], [400, 1360, 1.5]], c: { T: 1, x: 320, paras: 1, duft: 0 } },
    { ab: ['b1', 0], s: 'gehirn', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.08]], c: { dreht: ['b1', 6] } },
    { ab: ['b2', 0], s: 'katze', raum: 'still', kam: [[540, 960, 1.0], [540, 1080, 1.05]], c: { T: 1, x: 200, stop: 1, lauert: 1 } },
    { ab: ['b3', 0], s: 'katze', raum: 'still', kam: [[540, 1080, 1.05], [540, 1200, 1.12]], c: { T: 1, von: 200, bis: 330, naeher: ['b3', 3], lauert: 1, liebe: 1 } },
    { ab: ['b4', 0], s: 'katze', raum: 'still', kam: [[540, 1200, 1.12], [560, 1300, 1.26]], c: { T: 1, von: 330, bis: 430, naeher: ['b4', 0], lauert: 1, liebe: 1 } },
    { ab: ['b5', 0], s: 'katze', raum: 'still', ohne: 1, kam: [[540, 1200, 1.14], [580, 1280, 1.3]], c: { T: 1, x: 430, paras: 1, lauert: 1 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 7] } },
    { ab: ['c1', 0], s: 'wartet', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [480, 1040, 1.08]], c: { falter: ['c1', 9] } },
    { ab: ['c2', 0], s: 'laut', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1060, 1.08]], c: {} },
    { ab: ['c2', 7], s: 'laut', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [500, 1000, 1.05]], c: { heute: ['c2', 7] } },
    { ab: ['c3', 0], s: 'nett', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.08]], c: { da: ['c3', 3], funke: ['c3', 6] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [440, 1060, 1.08]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[440, 1060, 1.08], [420, 1100, 1.2]], c: { frage: ['k1', 0], alarm: ['k1', 3] } },
  ],
  klang: [
    [['h1', 0], 'herz', .6], [['h1', 'ende', -.2], 'stille', .5], [['a1', 6], 'piep', .5], [['a1', 6, .15], 'laufen', .6], [['a2', 4], 'blubb', .6], [['b1', 3], 'blubb', .5], [['b1', 6], 'schalter', .8], [['b2', 'ende', -.4], 'stille', .5], [['b3', 5], 'schritt', .5], [['b4', 1], 'herz', .6], [['b4', 'ende', 0], 'dunkel', .5], [['b5', 9], 'blubb', .6], [['b5', 'ende', .1], 'stille', .6],
    [['d1', 7], 'stempel', .6], [['c1', 3], 'herz', .7], [['c1', 9], 'fluegel', .5], [['c2', 4], 'krach', .4], [['c2', 7], 'vogel', .4], [['c3', 3], 'nachricht', .6], [['c3', 6], 'senden', .5], [['e1', 2], 'herz', .6], [['k1', 1], 'herz', .7], [['k1', 3], 'vibrieren', .7], [['k1', 'ende', .3], 'herz', .7],
  ],
};
