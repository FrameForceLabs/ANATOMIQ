// Folge 55 „Shirley und Jenny“.
const ja = v => v < .5 ? '' : zahl(String(Math.round(v)), Math.round(v) === 1 ? 'JAHR GETRENNT' : 'JAHRE GETRENNT', v > 21 ? '#FFE27A' : '#fff', 200, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.9],
  faden: { stellen: [[null, 0], [['a2', 3], 1, .02], [['b1', 0], 22, 1.7]], zeige: ja },
  beben: [[['b4', 'ende', -.7], 16]],
  schnitt: [
    { s: 'gitter', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1140, 1.12]], c: { tastet: 1 } },
    { ab: ['a1', 0], s: 'zirkus', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: {} },
    { ab: ['a2', 0], s: 'zirkus', raum: 'still', kam: [[540, 1040, 1.05], [540, 960, 1.0]], c: { trennt: ['a2', 1] } },
    { ab: ['b1', 0], s: 'jahre', raum: 'nacht', kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: {} },
    { ab: ['b2', 0], s: 'gitter', raum: 'still', kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: { erkennt: ['b2', 6] } },
    { ab: ['b3', 0], s: 'gitter', raum: 'still', ohne: 1, kam: [[540, 1100, 1.1], [540, 1180, 1.3]], c: { tastet: 1 } },
    { ab: ['b4', 0], s: 'gitter', raum: 'still', ohne: 1, kam: [[540, 1000, 1.03], [540, 1160, 1.18]], c: { tastet: 1, biegt: ['b4', 2], traene: 1 } },
    { ab: ['b5', 0], s: 'weg', raum: 'garten', ohne: 1, kam: [[540, 1100, 1.08], [540, 960, 1.0]], c: {} },
    { ab: ['d1', 0], s: 'name', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'zug', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [460, 1000, 1.08]], c: { riecht: ['c1', 6] } },
    { ab: ['c2', 0], s: 'suppe', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.06]], c: { sechs: ['c2', 6] } },
    { ab: ['c3', 0], s: 'lied', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [480, 1000, 1.06]], c: { greift: ['c3', 6] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'abend', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'abend', ohne: 1, kam: [[540, 1040, 1.05], [520, 1120, 1.18]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'schritt', .4], [['h1', 'ende', 0], 'herz', .6], [['a1', 4], 'kette', .5], [['a2', 1], 'kette', .8], [['a2', 'ende', 0], 'tuerzu', .5], [['b1', 0], 'umblaettern', .7], [['b1', 1], 'umblaettern', .7], [['b2', 0], 'tuerauf', .6], [['b2', 6], 'stille', .5], [['b3', 2], 'metall', .5], [['b3', 5], 'aermel', .4], [['b4', 1], 'knarren', .8], [['b4', 'ende', -.6], 'metall', .8], [['b5', 1], 'tuerauf', .8], [['b5', 7], 'vogel', .5],
    [['d1', 2], 'stempel', .5], [['c1', 6], 'boe', .4], [['c1', 'ende', -.4], 'herz', .6], [['c2', 1], 'klirr', .3], [['c2', 6], 'plopp', .4], [['c3', 6], 'aermel', .5], [['e1', 'ende', 0], 'boe', .3], [['k1', 1], 'herz', .6], [['k1', 'ende', .3], 'herz', .8],
  ],
};
