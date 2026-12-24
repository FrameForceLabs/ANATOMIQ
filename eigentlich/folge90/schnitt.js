// Folge 90 „Neun Tage im Wasser“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a2', 6], 1, .1], [['b1', 0], 100, .5], [['b2', 0], 300, .8], [['b3', 0], 300, .1], [['b4', 0], 687, 1.4]], zeige: v => v < 1 ? '' : zahl(Math.round(v) + ' km', '', v > 600 ? '#FF8A6A' : '#fff', 180, 310) },
  schnitt: [
    { s: 'meer', raum: 'see', ohne: 1, kam: [[560, 1220, 1.25], [540, 1140, 1.08]], c: {} },
    { ab: ['a1', 0], s: 'land', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [560, 1080, 1.06]], c: { jung: 1 } },
    { ab: ['a2', 0], s: 'meer', raum: 'see', ohne: 1, kam: [[620, 1120, 1.08], [560, 1060, 1.0]], c: { jung: 1, x: 600 } },
    { ab: ['b1', 0], s: 'meer', raum: 'see', kam: [[540, 1080, 1.03], [540, 1120, 1.08]], c: { pfeil: 1, x: 600 } },
    { ab: ['b2', 0], s: 'meer', raum: 'sturm', kam: [[540, 1080, 1.03], [560, 1140, 1.12]], c: { n: 2, regen: 1, muede: 1 } },
    { ab: ['b3', 0], s: 'meer', raum: 'still', kam: [[500, 1140, 1.05], [440, 1200, 1.12]], c: { n: 1, jung: 1, x: 600 } },
    { ab: ['b4', 0], s: 'meer', raum: 'see', kam: [[540, 1080, 1.03], [640, 1100, 1.1]], c: { n: 3, scholle: 1, sx: 900, x: 420, muede: 1 } },
    { ab: ['b5', 0], s: 'land', raum: 'still', ohne: 1, kam: [[600, 1200, 1.12], [540, 1040, 1.0]], c: { n: 3, duenn: 1, muede: 1, fehlt: 1 } },
    { ab: ['c1', 0], s: 'buch', raum: 'still', ohne: 1, kam: [[540, 1040, 1.03], [600, 1040, 1.12]], c: { wort: ['c1', 4] } },
    { ab: ['d1', 0], s: 'jobs', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { j: ['d1', 1], miete: ['d1', 4] } },
    { ab: ['d2', 0], s: 'lob', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [480, 960, 1.05]], c: { sagt: ['d2', 2] } },
    { ab: ['d3', 0], s: 'heim', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [600, 1060, 1.08]], c: {} },
    { ab: ['e1', 0], s: 'heim', raum: 'still', ohne: 1, kam: [[500, 980, 1.03], [480, 960, 1.07]], c: { f: 1 } },
    { ab: ['k1', 0], s: 'heim', raum: 'still', ohne: 1, kam: [[440, 980, 1.08], [500, 980, 1.0]], c: { frage: ['k1', 0], w: 1 } },
  ],
  klang: [
    [['h1', 1], 'platsch', .6], [['h1', 'ende', 0], 'blubb', .4], [['a1', 'ende', -.4], 'boe', .4], [['a2', 'ende', 0], 'platsch', .6], [['b1', 3], 'platsch', .4], [['b2', 0], 'boe', .6], [['b2', 'ende', 0], 'platsch', .5], [['b3', 'ende', 0], 'stille', .8], [['b4', 'ende', 0], 'platsch', .5], [['b5', 'ende', -.5], 'stille', .9], [['c1', 4], 'stempel', .7],
    [['d1', 3], 'plopp', .4], [['d1', 5], 'treffer', .5], [['d2', 2], 'plopp', .4], [['d3', 2], 'tuerzu', .4], [['d3', 'ende', 0], 'seufzer', .5], [['e1', 'ende', 0], 'ticken', .4], [['k1', 0], 'schritt', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
