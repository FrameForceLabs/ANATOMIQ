// Folge 20 „Entschuldigung“. faden = wievielte Entschuldigung heute; springt genau beim Wort.
const mal = v => Math.round(v) < 1 ? '' : zahl(Math.round(v), Math.round(v) === 1 ? 'ENTSCHULDIGUNG' : 'ENTSCHULDIGUNGEN', Math.round(v) >= 23 ? '#FF9A7A' : '#FFE27A', 180, 290);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['a1', 4], 1, .05], [['a2', 0], 3, .5], [['a3', 3], 4, .05], [['a4', 0], 8, .3], [['a4', 6], 9, .05], [['b1', 0], 15, .8], [['b2', 5], 16, .05], [['b3', 0], 22, .8], [['b4', 3], 23, .05]], zeige: mal },
  beben: [[['a2', 5], 16], [['c1', 6], 14], [['c2', 0], 10], [['c2', 2], 10], [['c2', 6], 14]],
  schnitt: [
    { s: 'stuhl', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 950, 1.06]], c: { stoss: ['h1', 0, .1], sagt: ['h1', 2] } },
    { ab: ['a1', 0], s: 'stuhl', raum: 'still', kam: [[540, 960, 1.0], [540, 950, 1.04]], c: { stoss: ['a1', 2], sagt: ['a1', 3] } },
    { ab: ['a2', 0], s: 'bus', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.08]], c: { tritt: ['a2', 5] } },
    { ab: ['a3', 0], s: 'bus', raum: 'strasse', kam: [[540, 960, 1.0], [540, 960, 1.04]], c: { tritt: 9, sagt: ['a3', 0] } },
    { ab: ['a4', 0], s: 'buero', raum: 'buero', kam: [[540, 960, 1.0], [520, 960, 1.04]], c: { sagt: ['a4', 0] } },
    { ab: ['b1', 0], s: 'essen', raum: 'abend', ohne: 1, kam: [[540, 960, 1.0], [520, 970, 1.05]], c: { karte: ['b1', 3] } },
    { ab: ['b2', 0], s: 'essen', raum: 'abend', kam: [[540, 960, 1.0], [540, 960, 1.04]], c: { sagt: ['b2', 1] } },
    { ab: ['b3', 0], s: 'bett', raum: 'nacht', ohne: 1, kam: [[540, 1000, 1.05], [540, 1020, 1.1]], c: { wach: ['b3', 5] } },
    { ab: ['b4', 0], s: 'bett', raum: 'nacht', kam: [[540, 960, 1.0], [540, 960, 1.03]], c: { wach: 9, sagt: ['b4', 0] } },
    { ab: ['c1', 0], s: 'milch', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [520, 1000, 1.08]], c: { los: ['c1', 7] } },
    { ab: ['c2', 0], s: 'tuer', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [580, 980, 1.05]], c: { auf: ['c2', 5] } },
    { ab: ['c3', 0], s: 'tuer', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [520, 980, 1.05]], c: { rein: 1, ruft: ['c3', 0] } },
    { ab: ['c4', 0], s: 'tuer', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.02]], c: { rein: 1, atmet: ['c4', 2], geht: ['c4', 5] } },
    { ab: ['d1', 0], s: 'schild', raum: 'still', ohne: 1, kam: [[540, 1000, 1.08], [540, 960, 1.0]], c: { kind: 1, los: ['d1', 3] } },
    { ab: ['e1', 0], s: 'schild', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 970, 1.05]], c: { los: ['e1', 4] } },
    { ab: ['k1', 0], s: 'stuhl', raum: 'still', ohne: 1, kam: [[540, 940, 1.08], [540, 960, 1.0]], c: { frage: 1 } },
  ],
  klang: [
    [['h1', 0, .1], 'treffer', .8], [['h1', 2], 'plopp', .6], [['h1', 'ende', 0], 'knarren', .4], [['a1', 2], 'treffer', .6], [['a1', 4], 'zaehlen', .5], [['a2', 0], 'bremse', .5], [['a2', 5], 'schlag', .8], [['a3', 0], 'plopp', .5], [['a3', 3], 'zaehlen', .5], [['a4', 0], 'plopp', .4], [['a4', 1], 'tippen', .4], [['a4', 6], 'zaehlen', .5],
    [['b1', 0], 'klirr', .7], [['b1', 6], 'klirr', .5], [['b2', 1], 'plopp', .5], [['b2', 5], 'zaehlen', .5], [['b3', 1], 'seufzer', .6], [['b3', 5], 'aermel', .6], [['b4', 0], 'plopp', .4], [['b4', 3], 'zaehlen', .5], [['b4', 'ende', .1], 'herz', .6],
    [['c1', 6], 'klirr', .9], [['c1', 'ende', -.1], 'giessen', .6], [['c2', 0], 'schritt', 1.2], [['c2', 2], 'schritt', 1.4], [['c2', 6], 'tuerauf', .9], [['c3', 0], 'plopp', .7], [['c3', 'ende', 0], 'herz', .7], [['c4', 2], 'seufzer', .8], [['c4', 5], 'schritt', .7], [['c4', 'ende', .1], 'tuerzu', .4],
    [['d1', 3], 'plopp', .6], [['e1', 4], 'wisch', .6], [['e1', 7], 'treffer', .5], [['k1', 'ende', .2], 'knarren', .5],
  ],
};
