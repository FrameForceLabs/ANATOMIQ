// Folge 100 „Der Kern“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a2', 0], 1, .1], [['b1', 0], 100, .5], [['b1', 2], 500, .7], [['b2', 0], 1000, .8], [['b3', 0], 1900, 1], [['b4', 0], 2000, .8]], zeige: v => v < .9 ? '' : zahl('Jahr ' + Math.round(v), '', '#fff', 150, 310) },
  schnitt: [
    { s: 'keim', raum: 'still', ohne: 1, kam: [[560, 1220, 1.35], [560, 1080, 1.1]], c: { gruen: ['h1', 6], schild: '2000 J.' } },
    { ab: ['a1', 0], s: 'wueste', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { sand: 1, leer: 1 } },
    { ab: ['a2', 0], s: 'wueste', raum: 'garten', kam: [[540, 1160, 1.08], [560, 1360, 1.3]], c: { faellt: ['a2', 3] } },
    { ab: ['b1', 0], s: 'wueste', raum: 'sturm', kam: [[560, 1300, 1.2], [560, 1240, 1.12]], c: { sand: 1, n: 1, staub: 1 } },
    { ab: ['b2', 0], s: 'wueste', raum: 'still', kam: [[560, 1240, 1.12], [540, 1040, 1.0]], c: { n: 2, sand: 1, staub: 1 } },
    { ab: ['b3', 0], s: 'lade', raum: 'still', kam: [[540, 1060, 1.03], [540, 1140, 1.12]], c: { zu: ['b3', 7] } },
    { ab: ['b4', 0], s: 'keim', raum: 'wohnzimmer', kam: [[600, 1060, 1.03], [580, 1140, 1.12]], c: { frau: 1, steckt: ['b4', 4], schild: '2000 J.' } },
    { ab: ['b5', 0], s: 'keim', raum: 'still', ohne: 1, kam: [[560, 1060, 1.05], [560, 1100, 1.16]], c: { wochen: ['b5', 0], gruen: ['b5', 6], schild: '2000 J.' } },
    { ab: ['c1', 0], s: 'palme', raum: 'garten', ohne: 1, kam: [[540, 1200, 1.12], [540, 1060, 1.0]], c: { waechst: ['c1', 0] } },
    { ab: ['d1', 0], s: 'malen', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [440, 960, 1.05]], c: {} },
    { ab: ['d2', 0], s: 'malen', raum: 'still', ohne: 1, kam: [[640, 940, 1.05], [680, 920, 1.2]], c: { keller: 1 } },
    { ab: ['d3', 0], s: 'malen', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [440, 960, 1.04]], c: { z: 'Dafür ist es|jetzt zu spät.', sagt: ['d3', 2] } },
    { ab: ['e1', 0], s: 'keim', raum: 'still', ohne: 1, kam: [[560, 1180, 1.2], [560, 1100, 1.05]], c: { gruen: ['e1', 0], schild: '2000 J.' } },
    { ab: ['k1', 0], s: 'malen', raum: 'garten', ohne: 1, kam: [[560, 1000, 1.06], [540, 980, 1.0]], c: { frage: ['k1', 1], kasten: 1 } },
  ],
  klang: [
    [['h1', 'ende', -.6], 'plopp', .6], [['a1', 'ende', 0], 'boe', .5], [['a2', 5], 'stein', .4], [['b1', 0], 'boe', .5], [['b1', 2], 'boe', .5], [['b2', 'ende', 0], 'stille', .6], [['b3', 3], 'schrubben', .4], [['b3', 'ende', -.4], 'tuerzu', .5], [['b4', 5], 'plopp', .4], [['b5', 1], 'ticken', .5], [['b5', 'ende', -.6], 'plopp', .7], [['c1', 'ende', 0], 'vogel', .6],
    [['d1', 'ende', 0], 'seufzer', .4], [['d2', 'ende', 0], 'knarren', .4], [['d3', 2], 'plopp', .4], [['e1', 'ende', 0], 'plopp', .4], [['k1', 2], 'stift', .5], [['k1', 'ende', .4], 'herz', .8],
  ],
};
