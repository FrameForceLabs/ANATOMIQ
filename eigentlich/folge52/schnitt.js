// Folge 52 „Der Bauer und die gefrorene Schlange“.
const uhr = v => v < .5 ? '' : zahl(['', '22 Uhr', '0 Uhr', '3 Uhr', '6 Uhr'][Math.round(v)], 'SIE WIRD WARM', ['', '#BFD4FF', '#FFE27A', '#FFB45A', '#FF7A6A'][Math.round(v)], 150, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b1', 4], 1, .02], [['b2', 0], 2, .02], [['b3', 0], 3, .02], [['b4', 0], 4, .02]], zeige: uhr },
  beben: [[['h1', 8], 20], [['b4', 'ende', -.3], 22]],
  schnitt: [
    { ...FA, s: 'huette', raum: 'nacht', ohne: 1, kam: [[540, 1000, 1.03], [580, 1140, 1.16]], c: { auf: 0, schlaeft: 1, herz: 1 } },
    { ...FA, ab: ['h1', 6], s: 'huette', raum: 'still', ohne: 1, kam: [[580, 1100, 1.12], [620, 1040, 1.26]], c: { auf: 1, morgen: 1, biss: ['h1', 8] } },
    { ...FA, ab: ['a1', 0], s: 'schnee', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [600, 1240, 1.12]], c: {} },
    { ...FA, ab: ['a2', 0], s: 'schnee', raum: 'wind', ohne: 1, kam: [[540, 1040, 1.04], [500, 1060, 1.08]], c: { gift: ['a2', 3], sagt: ['a2', 7] } },
    { ...FA, ab: ['b1', 0], s: 'schnee', raum: 'wind', ohne: 1, kam: [[540, 1100, 1.06], [500, 1260, 1.16]], c: { T: 1, greift: ['b1', 0] } },
    { ...FA, ab: ['b1', 5], s: 'huette', raum: 'nacht', kam: [[540, 1000, 1.03], [580, 1140, 1.14]], c: { auf: 0, herz: 1 } },
    { ...FA, ab: ['b2', 0], s: 'huette', raum: 'nacht', kam: [[560, 1160, 1.12], [540, 1280, 1.26]], c: { auf: .35, herz: 1 } },
    { ...FA, ab: ['b3', 0], s: 'huette', raum: 'nacht', kam: [[540, 960, 1.0], [560, 1000, 1.06]], c: { auf: .7 } },
    { ...FA, ab: ['b3', 5], s: 'huette', raum: 'nacht', ohne: 1, kam: [[560, 1000, 1.06], [560, 1000, 1.1]], c: { auf: .7, sagt: ['b3', 6] } },
    { ...FA, ab: ['b4', 0], s: 'huette', raum: 'still', kam: [[560, 1080, 1.1], [600, 1040, 1.26]], c: { auf: 1, morgen: 1, biss: ['b4', 'ende', -.35] } },
    { ...FA, ab: ['b5', 0], s: 'huette', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: { auf: 1, morgen: 1, biss: 9, wusste: ['b5', 3] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'anders', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: { sagt: ['c1', 8] } },
    { ab: ['c2', 0], s: 'kneipe', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [480, 1060, 1.1]], c: {} },
    { ab: ['c3', 0], s: 'geld', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: { sagt: ['c3', 5] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [480, 1080, 1.08]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'wind', ohne: 1, kam: [[480, 1080, 1.08], [430, 1200, 1.24]], c: { frage: ['k1', 3] } },
  ],
  klang: [
    [['h1', 0], 'flackern', .3], [['h1', 8], 'zisch', .8], [['h1', 'ende', -.2], 'treffer', .7], [['a1', 1], 'schritt', .5], [['a1', 'ende', 0], 'frost', .5], [['a2', 3], 'dunkel', .6], [['a2', 7], 'plopp', .4], [['b1', 1], 'aermel', .7], [['b1', 6], 'herz', .6], [['b2', 0], 'ticken', .5], [['b2', 5], 'aermel', .4], [['b3', 0], 'ticken', .5], [['b3', 6], 'plopp', .4], [['b4', 0], 'ticken', .5], [['b4', 'ende', -.35], 'zisch', .9], [['b4', 'ende', -.2], 'treffer', .8], [['b5', 3], 'plopp', .4], [['b5', 'ende', .1], 'stille', .6],
    [['d1', 2], 'stempel', .6], [['c1', 8], 'plopp', .4], [['c2', 5], 'tuerauf', .5], [['c3', 3], 'papier', .5], [['c3', 5], 'plopp', .4], [['e1', 'ende', 0], 'boe', .4], [['k1', 3], 'zisch', .4], [['k1', 'ende', .3], 'herz', .8],
  ],
};
