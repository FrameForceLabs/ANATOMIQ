// Folge 40 „Die Maus und die Kirschblüten“.
const gen = v => ['', zahl('1', 'VATER', '#fff'), zahl('2', 'KINDER', '#FFE27A'), zahl('3', 'ENKEL', '#FFB45A')][Math.round(v)];
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['a1', 0], 1, .02], [['b1', 3], 2, .02], [['b3', 2], 3, .02]], zeige: gen },
  beben: [[['a1', 8], 18], [['a2', 5], 22], [['b2', 6], 9]],
  schnitt: [
    { s: 'maus', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [520, 1240, 1.12]], c: { g: 2 } },
    { ab: ['h1', 7], s: 'maus', raum: 'garten', ohne: 1, kam: [[520, 1280, 1.24], [520, 1330, 1.36]], c: { g: 2, duft: ['h1', 3], zuckt: ['h1', 8] } },
    { ab: ['a1', 0], s: 'maus', raum: 'praxis', kam: [[540, 960, 1.0], [520, 1100, 1.06]], c: { g: 0, duft: ['a1', 2] } },
    { ab: ['a1', 4], s: 'maus', raum: 'praxis', kam: [[540, 1060, 1.05], [500, 1240, 1.16]], c: { g: 0, duft: 9, schlag: ['a1', 8] } },
    { ab: ['a2', 0], s: 'maus', raum: 'praxis', kam: [[540, 960, 1.0], [500, 1160, 1.1]], c: { g: 0, duft: ['a2', 0], schlag: ['a2', 5] } },
    { ab: ['a3', 0], s: 'maus', raum: 'still', kam: [[520, 1200, 1.14], [500, 1300, 1.28]], c: { g: 0, duft: ['a3', 0], zuckt: ['a3', 5], dauer: 1 } },
    { ab: ['b1', 0], s: 'maus', raum: 'garten', kam: [[540, 960, 1.0], [540, 1160, 1.08]], c: { g: 1, n: 3 } },
    { ab: ['b2', 0], s: 'maus', raum: 'garten', kam: [[540, 1000, 1.02], [540, 1240, 1.16]], c: { g: 1, n: 3, duft: ['b2', 0], zuckt: ['b2', 5] } },
    { ab: ['b3', 0], s: 'maus', raum: 'garten', kam: [[540, 1000, 1.02], [540, 1260, 1.2]], c: { g: 2, n: 3, duft: ['b3', 0], zuckt: ['b3', 6] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.04]], c: { name: ['d1', 3], mensch: ['d1', 11] } },
    { ab: ['d2', 0], s: 'kueche', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1100, 1.08]], c: {} },
    { ab: ['c1', 0], s: 'kueche', raum: 'kueche', ohne: 1, kam: [[540, 1100, 1.08], [540, 1240, 1.2]], c: { brot: 1 } },
    { ab: ['c2', 0], s: 'handy', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [460, 1000, 1.1]], c: {} },
    { ab: ['c3', 0], s: 'papa', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [500, 1000, 1.05]], c: { sagt: ['c3', 3] } },
    { ab: ['c3', 5], s: 'papa', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [560, 1060, 1.08]], c: { hilfe: ['c3', 4] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [500, 1080, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'garten', ohne: 1, kam: [[500, 1080, 1.06], [480, 1260, 1.22]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'vogel', .4], [['h1', 8], 'sprung', .6], [['a1', 2], 'boe', .3], [['a1', 8], 'flackern', 1], [['a1', 8], 'treffer', .6], [['a2', 0], 'boe', .3], [['a2', 5], 'flackern', 1], [['a2', 5], 'treffer', .7], [['a3', 0], 'boe', .3], [['a3', 5], 'herz', .9], [['b1', 1], 'vogel', .5], [['b2', 0], 'boe', .3], [['b2', 5], 'sprung', .6], [['b2', 7], 'herz', .5], [['b3', 6], 'sprung', .5], [['b3', 'ende', 0], 'stille', .6],
    [['d1', 3], 'stempel', .6], [['d1', 11], 'plopp', .5], [['d2', 6], 'klirr', .3], [['c1', 4], 'stille', .3], [['c2', 5], 'schalter', .5], [['c2', 'ende', 0], 'herz', .6], [['c3', 3], 'plopp', .4], [['c3', 5], 'stein', .4], [['e1', 0], 'vogel', .3], [['k1', 1], 'schritt', .3], [['k1', 'ende', .3], 'herz', .7],
  ],
};
