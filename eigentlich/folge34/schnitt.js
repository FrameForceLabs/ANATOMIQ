// Folge 34 „Der Skorpion und der Frosch“. faden = Stiche.
const stiche = v => Math.round(v) < 1 ? '' : zahl(String(Math.round(v)), 'STICHE'.slice(0, Math.round(v) === 1 ? 5 : 6), ['', '#FFE27A', '#FFB45A', '#FF7A6A'][Math.round(v)] || '#fff');
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b1', 5], 1, .02], [['b2', 2], 2, .02], [['b4', 5], 3, .02]], zeige: stiche },
  beben: [[['b1', 5], 9], [['b2', 2], 16], [['b4', 5], 30]],
  schnitt: [
    { ...FA, s: 'fluss', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1250, 1.2]], c: { T: 2 } },
    { ...FA, ab: ['h1', 6], s: 'fluss', raum: 'see', ohne: 1, kam: [[540, 1240, 1.22], [540, 1300, 1.32]], c: { T: 2, froh: 1 } },
    { ...FA, ab: ['a1', 0], s: 'ufer', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [480, 1100, 1.06]], c: { bitte: ['a1', 0] } },
    { ...FA, ab: ['a2', 0], s: 'ufer', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [600, 1100, 1.06]], c: { nein: ['a2', 1] } },
    { ...FA, ab: ['a3', 0], s: 'ufer', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [500, 1060, 1.06]], c: { logik: ['a3', 0] } },
    { ...FA, ab: ['b1', 0], s: 'fluss', raum: 'see', kam: [[540, 960, 1.0], [540, 1120, 1.08]], c: { T: 0, froh: 1, stich: ['b1', 5], tief: .3 } },
    { ...FA, ab: ['b1', 7], s: 'fluss', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { T: 0, sagt: ['b1', 7], zeile: 'Aus|Versehen.' } },
    { ...FA, ab: ['b2', 0], s: 'fluss', raum: 'wind', kam: [[540, 960, 1.0], [540, 1160, 1.1]], c: { T: 1, stich: ['b2', 2], tief: .6, wund: ['b2', 2], schnitte: 1 } },
    { ...FA, ab: ['b2', 8], s: 'fluss', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { T: 1, sagt: ['b2', 8], zeile: 'Kommt nie|wieder vor.', schnitte: 2 } },
    { ...FA, ab: ['b3', 0], s: 'fluss', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.06]], c: { T: 2, froh: 1, schnitte: 2, denkt: ['b3', 4] } },
    { ...FA, ab: ['b4', 0], s: 'fluss', raum: 'see', kam: [[540, 960, 1.0], [540, 1260, 1.24]], c: { T: 3, schnitte: 2, stich: ['b4', 5], tief: 1.1 } },
    { ...FA, ab: ['b5', 0], s: 'fluss', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: { T: 3, wund: 1, schnitte: 3, warum: ['b5', 0] } },
    { ...FA, ab: ['b5', 4], s: 'fluss', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 1060, 1.06]], c: { T: 3, wund: 1, sagt: ['b5', 4], zeile: 'So bin ich|eben.', sinkt: ['b5', 'ende', -.5] } },
    { ab: ['d1', 0], s: 'name', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'luege', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [500, 1000, 1.06]], c: { sagt: ['c1', 7] } },
    { ab: ['c2', 0], s: 'kind', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1100, 1.1]], c: { los: ['c2', 0] } },
    { ab: ['c3', 0], s: 'stuhl', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1080, 1.08]], c: { sagt: ['c3', 1] } },
    { ab: ['e1', 0], s: 'spiegel', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1100, 1.08]], c: {} },
    { ...FA, ab: ['k1', 0], s: 'fluss', raum: 'see', ohne: 1, kam: [[540, 1100, 1.08], [540, 960, 1.0]], c: { frage: 1, T: 2 } },
  ],
  klang: [
    [['h1', 0], 'platsch', .4], [['h1', 4], 'dunkel', .6], [['h1', 'ende', 0], 'blubb', .4], [['a1', 0], 'plopp', .4], [['a2', 0], 'sprung', .6], [['a2', 5], 'plopp', .4], [['a3', 0], 'plopp', .4], [['a3', 'ende', .05], 'platsch', .7], [['b1', 1], 'wisch', .4], [['b1', 5], 'schnitt', .6], [['b1', 7], 'plopp', .4], [['b2', 0], 'platsch', .4], [['b2', 2], 'riss', .9], [['b2', 8], 'plopp', .4],
    [['b3', 0], 'platsch', .5], [['b3', 4], 'glitzer', 0], [['b4', 0], 'zug', .6], [['b4', 5], 'treffer', .9], [['b4', 'ende', .05], 'herz', .8], [['b5', 0], 'seufzer', .3], [['b5', 4], 'dunkel', .7], [['b5', 'ende', 0], 'blubb', .8], [['d1', 2], 'stempel', .6], [['d1', 6], 'herz', .6], [['c1', 7], 'seufzer', .3], [['c2', 1], 'papier', .5], [['c3', 7], 'klirr', .3], [['e1', 0], 'platsch', .3], [['e1', 'ende', .05], 'stille', .5], [['k1', 'ende', .3], 'herz', .6],
  ].filter(e => e[1] !== 'glitzer'),
};
