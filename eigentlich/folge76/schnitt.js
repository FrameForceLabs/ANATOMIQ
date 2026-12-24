// Folge 76 „Die auf dem Hügel“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .1], [['b2', 0], 3, .3], [['b3', 0], 5, .3], [['b4', 0], 8, .5]], zeige: v => v < .9 ? '' : zahl('Stunde ' + Math.round(v), '', v > 6 ? '#FF9A7A' : '#fff', 150, 310) },
  beben: [[['b5', 2], 10]],
  schnitt: [
    { s: 'wache', raum: 'garten', ohne: 1, kam: [[540, 1100, 1.05], [540, 1120, 1.3]], c: { n: 1, bauch: 1 } },
    { ab: ['a1', 0], s: 'wache', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { n: 0 } },
    { ab: ['a2', 0], s: 'wache', raum: 'garten', ohne: 1, kam: [[540, 1040, 1.05], [540, 1140, 1.2]], c: { n: 0, nick: 6 } },
    { ab: ['b1', 0], s: 'wache', raum: 'garten', kam: [[540, 960, 1.0], [540, 1060, 1.07]], c: { n: 0, arm: 'hoch' } },
    { ab: ['b2', 0], s: 'wache', raum: 'garten', kam: [[540, 1060, 1.07], [540, 1100, 1.14]], c: { n: 1, bauch: 1, z: 'Geht schon.', sagt: ['b2', 7], zx: 540, zw: 440 } },
    { ab: ['b3', 0], s: 'wache', raum: 'garten', kam: [[540, 960, 1.0], [440, 1100, 1.06]], c: { n: 1, z: 'Sie macht das|so toll!', sagt: ['b3', 3], zx: 60, zw: 480, ztx: 160 } },
    { ab: ['b4', 0], s: 'wache', raum: 'still', kam: [[540, 1100, 1.12], [530, 1180, 1.4]], c: { n: 2, zitter: 1, auge: 'muede', nick: 8 } },
    { ab: ['b5', 0], s: 'wache', raum: 'wind', kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { n: 2, schatten: ['b5', 0], ruft: 1, rennt: ['b5', 4], arm: 'hoch', loch: 1 } },
    { ab: ['c1', 0], s: 'leer', raum: 'still', kam: [[540, 960, 1.0], [640, 1240, 1.2]], c: {} },
    { ab: ['d1', 0], s: 'schritte', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.06]], c: { poch: ['d1', 6] } },
    { ab: ['d2', 0], s: 'zimmer', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1100, 1.08]], c: { psst: ['d2', 7] } },
    { ab: ['d3', 0], s: 'vernuenftig', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [480, 1000, 1.06]], c: { sagt: ['d3', 2] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [520, 1060, 1.14]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[520, 1060, 1.14], [600, 1000, 1.04]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'schritt', .3], [['h1', 'ende', 0], 'boe', .5], [['a1', 6], 'laufen', .3], [['a2', 'ende', 0], 'stille', .4], [['b1', 3], 'vogel', .4], [['b2', 7], 'plopp', .4], [['b3', 3], 'plopp', .4], [['b4', 'ende', 0], 'herz', .6], [['b5', 1], 'dunkel', .8], [['b5', 2], 'vogel', .9], [['b5', 4], 'laufen', .7], [['c1', 'ende', 0], 'stille', .8],
    [['d1', 5], 'schritt', .8], [['d1', 7], 'schritt', .9], [['d2', 5], 'tuerzu', .4], [['d2', 7], 'plopp', .3], [['d3', 2], 'plopp', .4], [['e1', 'ende', 0], 'boe', .4], [['k1', 1], 'schritt', .5], [['k1', 3], 'schritt', .5], [['k1', 'ende', .4], 'herz', .8],
  ],
};
