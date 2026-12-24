// Folge 30 „Die rote Tür“. faden = Tauben auf der Leine.
const tau = v => Math.round(v) > 90 ? '' : zahl(Math.round(v), Math.round(v) === 1 ? 'TAUBE' : 'TAUBEN', Math.round(v) < 4 ? '#FF9A7A' : '#FFE27A', 170, 270);
const FA = { fabel: 1 };
const N = [11, 10, 8, 6, 4, 2];
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 99], [['a3', 0], 12, .02], [['b1', 5], 11, .1], [['b4', 0], 8, .2], [['b4', 2], 5, .3], [['b4', 5], 2, .3], [['b5', 0], 0, .1]], zeige: tau },
  beben: [[['a1', 6], 20], [['b1', 'ende', .2], 10]],
  schnitt: [
    { ...FA, s: 'schuppen', raum: 'still', ohne: 1, kam: [[420, 1240, 1.3], [440, 1200, 1.2]], c: { schlaeft: 1 } },
    { ...FA, ab: ['h1', 6], s: 'schuppen', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.04]], c: { geht: ['h1', 6, -.4], n: 11 } },
    { ...FA, ab: ['a1', 0], s: 'dach', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: { faellt: ['a1', 5] } },
    { ...FA, ab: ['a2', 0], s: 'schuppen', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [660, 1020, 1.12]], c: {} },
    { ...FA, ab: ['a3', 0], s: 'schuppen', raum: 'garten', kam: [[540, 960, 1.0], [540, 920, 1.04]], c: { fragt: ['a3', 0] } },
    { ...FA, ab: ['a4', 0], s: 'schuppen', raum: 'garten', kam: [[540, 960, 1.0], [460, 1000, 1.07]], c: { sagt: ['a4', 0] } },
    { ...FA, ab: ['b1', 0], s: 'schuppen', raum: 'nacht', kam: [[540, 960, 1.0], [580, 980, 1.04]], c: { nacht: 1, geht: ['b1', 3], n: 11 } },
    { ...FA, ab: ['b2', 0], s: 'schuppen', raum: 'nacht', ohne: 1, kam: [[680, 1140, 1.2], [760, 1160, 1.34]], c: { nacht: 1, n: 11, federn: 2 } },
    { ...FA, ab: ['b3', 0], s: 'schuppen', raum: 'nacht', kam: [[540, 960, 1.0], [540, 900, 1.05]], c: { nacht: 1, n: 11, federn: 2, fragt: ['b3', 0, -9] } },
    { ...FA, ab: ['b4', 0], s: 'schuppen', raum: 'nacht', kam: [[540, 960, 1.0], [540, 970, 1.02]], c: { nacht: 1, n: 7, federn: 8, geht: ['b4', 0, -.6] } },
    { ...FA, ab: ['b4', 4], s: 'schuppen', raum: 'nacht', kam: [[540, 970, 1.02], [540, 980, 1.05]], c: { nacht: 1, n: 2, federn: 16, geht: ['b4', 4, -.6] } },
    { ...FA, ab: ['b5', 0], s: 'schuppen', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [640, 1080, 1.14]], c: { nacht: 1, n: 0, federn: 34, schlaeft: 1 } },
    { ab: ['c1', 0], s: 'versuch', raum: 'praxis', ohne: 1, kam: [[540, 960, 1.0], [540, 970, 1.03]], c: {} },
    { ab: ['c2', 0], s: 'versuch', raum: 'praxis', ohne: 1, kam: [[540, 960, 1.0], [600, 980, 1.06]], c: { drueckt: ['c2', 0] } },
    { ab: ['c3', 0], s: 'fragen', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [600, 960, 1.05]], c: {} },
    { ab: ['d1', 0], s: 'handy', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [580, 980, 1.05]], c: { leuchtet: ['d1', 3] } },
    { ab: ['d2', 0], s: 'handy', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [460, 900, 1.12]], c: { liest: ['d2', 0] } },
    { ab: ['e1', 0], s: 'fragen', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.05]], c: { weg: ['e1', 9] } },
    { ab: ['e2', 0], s: 'schuppen', raum: 'nacht', ohne: 1, kam: [[540, 1000, 1.05], [440, 1140, 1.2]], c: { nacht: 1, n: 0, federn: 34 } },
    { ab: ['k1', 0], s: 'schuppen', raum: 'still', ohne: 1, kam: [[560, 1000, 1.06], [540, 960, 1.0]], c: { frage: 1 } },
  ],
  klang: [
    [['h1', 0], 'boe', .4], [['h1', 6], 'fluegel', .5], [['h1', 8], 'knarren', .5], [['a1', 5], 'wisch', .7], [['a1', 6, .5], 'sturz', .8], [['a2', 0], 'seufzer', .4], [['a2', 5], 'knarren', .6], [['a3', 0], 'vogel', .5], [['a4', 0], 'plopp', .4], [['a4', 'ende', .1], 'dunkel', .5],
    [['b1', 3], 'tippenkurz', .4], [['b1', 5], 'knarren', .7], [['b1', 'ende', .2], 'tuerzu', .8], [['b2', 0], 'stille', .5], [['b2', 'ende', .1], 'wisch', .5], [['b3', 0], 'vogel', .4], [['b4', 1], 'tuerzu', .6], [['b4', 4], 'knarren', .5], [['b4', 'ende', 0], 'tuerzu', .7], [['b5', 0], 'boe', .7], [['b5', 'ende', .1], 'dunkel', .5],
    [['c1', 4], 'plopp', .4], [['c1', 'ende', -.2], 'zisch', .5], [['c2', 1], 'stempel', .4], [['c2', 4], 'zisch', .5], [['c2', 7], 'stempel', .4], [['c2', 10], 'zisch', .5], [['c3', 3], 'plopp', .4], [['d1', 3], 'vibkurz', .7], [['d2', 0], 'aermel', .5], [['d2', 'ende', .1], 'herz', .8], [['e1', 9], 'knarren', .6], [['e2', 0], 'boe', .4], [['k1', 'ende', .3], 'knarren', .5],
  ],
};
