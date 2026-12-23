// Folge 24 „Der längste Lauf“. faden = Jahre, die sein Rennen schon dauert.
const jahr = v => zahl(Math.round(v), 'JAHRE UNTERWEGS', Math.round(v) >= 54 ? '#8AF0A0' : '#FFE27A', 180, 290);
const FOLGE = {
  anzeige: { 'neunzehnhundertzwölf.': '1912.' }, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b3', 0], 50, 3.4], [['b4', 0], 8, .05], [['b4', 1], 24, 1.2], [['b4', 6], 50, 1], [['b5', 0], 54, .4]], zeige: jahr },
  beben: [[['a3', 'ende', -.1], 22], [['b7', 6], 16]],
  schnitt: [
    { s: 'lauf', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [500, 960, 1.05]], c: {} },
    { ab: ['h1', 4], s: 'lauf', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [560, 960, 1.05]], c: { alt: 1, ziel: ['h1', 4] } },
    { ab: ['a1', 0], s: 'lauf', raum: 'strasse', ohne: 1, kam: [[540, 1000, 1.06], [540, 960, 1.0]], c: { x: 460 } },
    { ab: ['a2', 0], s: 'reise', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [560, 970, 1.05]] },
    { ab: ['a3', 0], s: 'lauf', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [480, 940, 1.14]], c: { schwindel: ['a3', 5] } },
    { ab: ['a4', 0], s: 'garten', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 970, 1.05]], c: { schlaeft: ['a4', 6] } },
    { ab: ['b1', 0], s: 'garten', raum: 'abend', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.06]], c: { schlaeft: 9, abend: 1, wach: 1 } },
    { ab: ['b2', 0], s: 'heim', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [560, 970, 1.05]], c: { los: ['b2', 0] } },
    { ab: ['b3', 0], s: 'vermisst', raum: 'wind', kam: [[540, 960, 1.0], [540, 940, 1.05]], c: { los: ['b3', 2] } },
    { ab: ['b4', 0], s: 'leben', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 970, 1.05]], c: { vater: ['b4', 3], opa: ['b4', 6] } },
    { ab: ['b5', 0], s: 'einladung', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 990, 1.06]], c: { steht: ['b5', 4] } },
    { ab: ['b6', 0], s: 'lauf', raum: 'strasse', kam: [[540, 960, 1.0], [500, 960, 1.05]], c: { alt: 1, x: 420 } },
    { ab: ['b7', 0], s: 'lauf', raum: 'strasse', kam: [[540, 960, 1.0], [560, 960, 1.05]], c: { alt: 1, ziel: ['b7', 6, -1.35], x: 460 } },
    { ab: ['c1', 0], s: 'schrank', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [600, 970, 1.06]] },
    { ab: ['c2', 0], s: 'schrank', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [520, 960, 1.04]], c: { sagt: ['c2', 0] } },
    { ab: ['e1', 0], s: 'heim', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [500, 960, 1.05]], c: { los: ['e1', 0] } },
    { ab: ['k1', 0], s: 'lauf', raum: 'still', ohne: 1, kam: [[540, 950, 1.08], [540, 960, 1.0]], c: { frage: 1, band: 1, ziel: 1.2 } },
  ],
  klang: [
    [['h1', 0], 'laufen', .7], [['h1', 4], 'schritt', .7], [['h1', 'ende', 0], 'plopp', .4], [['a1', 0], 'laufen', .7], [['a2', 0], 'zug', .6], [['a2', 4], 'vogel', .4], [['a3', 0], 'laufen', .7], [['a3', 5], 'herz', 1], [['a3', 'ende', -.1], 'sturz', .7], [['a4', 4], 'giessen', .7], [['a4', 6], 'seufzer', .5],
    [['b1', 2], 'dunkel', .6], [['b2', 0], 'seufzer', .5], [['b2', 6], 'schritt', .7], [['b2', 'ende', 0], 'zug', .6], [['b3', 1], 'papier', .6], [['b3', 5], 'zaehlen', .5], [['b4', 0], 'stift', .5], [['b4', 3], 'plopp', .5], [['b4', 6], 'plopp', .5], [['b5', 0], 'zettel', .7], [['b5', 4], 'plopp', .4], [['b6', 0], 'aermel', .5], [['b6', 7], 'schritt', .8],
    [['b7', 0], 'schritt', .8], [['b7', 3], 'schritt', .8], [['b7', 6], 'riss', .9], [['b7', 'ende', .1], 'nachricht', .5], [['c1', 5], 'knarren', .5], [['c2', 0], 'plopp', .4], [['c2', 'ende', 0], 'seufzer', .5], [['e1', 0], 'schritt', .5], [['e1', 'ende', 0], 'herz', .5], [['k1', 'ende', .3], 'schritt', .5],
  ],
};
