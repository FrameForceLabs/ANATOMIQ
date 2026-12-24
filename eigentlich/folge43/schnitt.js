// Folge 43 „Der Papagei, der verstummte“.
const wo = v => v > 499 ? '' : zahl(String(Math.round(v)), 'WÖRTER AM TAG', v > 200 ? '#FFE27A' : v > 30 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 500], [['b2', 0], 300, .02], [['b2', 7], 180, .6], [['b3', 0], 60, .8], [['b3', 4], 12, .8], [['b4', 2], 0, .9]], zeige: wo },
  beben: [[['b1', 6], 10], [['b2', 7], 12]],
  schnitt: [
    { ...FA, s: 'dunkel', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1060, 1.12]], c: {} },
    { ...FA, ab: ['h1', 4], s: 'kaefig', raum: 'still', ohne: 1, kam: [[600, 1000, 1.05], [640, 1080, 1.22]], c: { T: 1, matt: .9, geduckt: 1 } },
    { ...FA, ab: ['a1', 0], s: 'kaefig', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 960, 1.05]], c: { froh: 1, woerter: 'Hallo!|Banane|Tschüss|Pirat|Kuckuck|Moin' } },
    { ...FA, ab: ['a2', 0], s: 'kaefig', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [600, 980, 1.06]], c: { T: 1, froh: 1, sagt: ['a2', 2], zeile: 'Guten|Morgen!' } },
    { ...FA, ab: ['a2', 4], s: 'kaefig', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [500, 980, 1.05]], c: { T: 1, herr: 1, lacht: 1 } },
    { ...FA, ab: ['b1', 0], s: 'kaefig', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.06]], c: { T: 1, herr: 1, decke: ['b1', 7] } },
    { ...FA, ab: ['b1', 'ende', -.5], s: 'dunkel', raum: 'still', ohne: 1, kam: [[540, 1000, 1.05], [540, 1060, 1.12]], c: {} },
    { ...FA, ab: ['b2', 0], s: 'kaefig', raum: 'wohnzimmer', kam: [[540, 960, 1.0], [560, 980, 1.06]], c: { herr: 1, sagt: ['b2', 4], zeile: 'Gute|Nacht!', dauer: 1, decke: ['b2', 7], matt: .15 } },
    { ...FA, ab: ['b3', 0], s: 'kaefig', raum: 'wohnzimmer', kam: [[560, 1000, 1.05], [620, 1060, 1.18]], c: { matt: .4, geduckt: .4, sagt: ['b3', 5], zeile: 'Hallo.', gr: 50, breit: 280 } },
    { ...FA, ab: ['b4', 0], s: 'kaefig', raum: 'uhr', kam: [[600, 1040, 1.12], [640, 1080, 1.3]], c: { T: 1, matt: .8, geduckt: .8 } },
    { ...FA, ab: ['b5', 0], s: 'kaefig', raum: 'uhr', ohne: 1, kam: [[460, 1040, 1.06], [560, 1000, 1.04]], c: { matt: 1, geduckt: 1, schrank: 1 } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'passt', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [480, 980, 1.05]], c: { sagt: ['c1', 5], denkt: ['c1', 7] } },
    { ab: ['c2', 0], s: 'klasse', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [500, 1040, 1.06]], c: { unten: ['c2', 8] } },
    { ab: ['c3', 0], s: 'meeting', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { idee: ['c3', 4], anderer: ['c3', 6] } },
    { ab: ['e1', 0], s: 'kopf', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: {} },
    { ab: ['k1', 0], s: 'kopf', raum: 'still', ohne: 1, kam: [[540, 980, 1.05], [620, 980, 1.16]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'dunkel', .5], [['h1', 'ende', 0], 'stille', .5], [['a1', 1], 'vogel', .7], [['a1', 5], 'vogel', .7], [['a2', 2], 'plopp', .5], [['a2', 5], 'laufen', .3], [['b1', 7], 'aermel', 1], [['b1', 'ende', -.4], 'tuerzu', .6], [['b2', 4], 'plopp', .4], [['b2', 7], 'aermel', 1], [['b2', 'ende', 0], 'dunkel', .5], [['b3', 5], 'plopp', .25], [['b4', 0], 'ticken', .5], [['b4', 'ende', 0], 'stille', .7], [['b5', 3], 'tuerzu', .4], [['b5', 'ende', 0], 'ticken', .5],
    [['d1', 2], 'stempel', .6], [['d1', 'ende', 0], 'herz', .5], [['c1', 5], 'plopp', .4], [['c1', 7], 'plopp', .3], [['c2', 6], 'treffer', .3], [['c2', 'ende', 0], 'stille', .5], [['c3', 4], 'schalter', .5], [['c3', 7], 'plopp', .4], [['e1', 1], 'vogel', .3], [['k1', 1], 'aermel', .9], [['k1', 'ende', .3], 'herz', .6],
  ],
};
