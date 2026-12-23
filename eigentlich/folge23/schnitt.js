// Folge 23 „Der Brief in der Schublade“. faden = Jahre, die der Brief schon liegt.
const jahr = v => zahl(Math.round(v), Math.round(v) === 1 ? 'JAHR' : 'JAHRE', Math.round(v) >= 17 ? '#FF9A7A' : '#FFE27A', 180, 290);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .4], [['b2', 0], 5, 2], [['b3', 0], 11, .9], [['b4', 0], 17, 1]], zeige: jahr },
  beben: [[['b4', 'ende', -.5], 14], [['b6', 4], 10], [['b7', 0], 8]],
  schnitt: [
    { s: 'brief', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 860, 1.08]], c: { los: ['h1', 0, -.2] } },
    { ab: ['h1', 2], s: 'schublade', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [600, 1000, 1.08]], c: { zu: ['h1', 5] } },
    { ab: ['a1', 0], s: 'brief', raum: 'still', ohne: 1, kam: [[540, 900, 1.08], [540, 860, 1.14]], c: { los: ['a1', 0] } },
    { ab: ['a2', 0], s: 'brief', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [560, 1080, 1.12]], c: { umschlag: 1 } },
    { ab: ['a3', 0], s: 'schublade', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.04]], c: { sagt: ['a3', 0], zu: ['a3', 4] } },
    { ab: ['b1', 0], s: 'geburtstag', raum: 'wohnzimmer', kam: [[540, 960, 1.0], [540, 980, 1.04]] },
    { ab: ['b2', 0], s: 'schublade', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.04]], c: { sagt: ['b2', 0], lang: 1.7, zu: ['b2', 6], sorge: 1 } },
    { ab: ['b3', 0], s: 'umzug', raum: 'strasse', kam: [[540, 960, 1.0], [540, 970, 1.04]], c: { los: ['b3', 0] } },
    { ab: ['b4', 0], s: 'anruf', raum: 'uhr', kam: [[540, 960, 1.0], [480, 960, 1.08]], c: { klingelt: ['b4', 2], hoert: ['b4', 5] } },
    { ab: ['b5', 0], s: 'seine', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [600, 1000, 1.08]], c: { auf: ['b5', 6] } },
    { ab: ['b6', 0], s: 'fund', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1080, 1.14]], c: { name: ['b6', 4] } },
    { ab: ['b7', 0], s: 'brief', raum: 'still', ohne: 1, kam: [[540, 900, 1.06], [540, 860, 1.14]], c: { los: ['b7', 0], er: 1 } },
    { ab: ['b7', 4], s: 'brief', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1080, 1.1]], c: { umschlag: 1, er: 1 } },
    { ab: ['c1', 0], s: 'beide', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [540, 970, 1.04]] },
    { ab: ['c2', 0], s: 'handy', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { tippt: ['c2', 4] } },
    { ab: ['c3', 0], s: 'handy', raum: 'still', ohne: 1, kam: [[540, 980, 1.05], [540, 1010, 1.12]], c: { tippt: 9, loescht: ['c3', 1], wieder: ['c3', 2] } },
    { ab: ['e1', 0], s: 'beide', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.06]], c: { einig: 1, los: ['e1', 1] } },
    { ab: ['k1', 0], s: 'schublade', raum: 'still', ohne: 1, kam: [[540, 950, 1.08], [540, 960, 1.0]], c: { frage: 1 } },
  ],
  klang: [
    [['h1', 0], 'stift', .7], [['h1', 5], 'rollen', .4], [['h1', 'ende', 0], 'tuerzu', .5], [['a1', 0], 'stift', .7], [['a1', 2], 'stift', .6], [['a2', 5], 'zettel', .6], [['a2', 8], 'stempel', .4], [['a3', 0], 'plopp', .4], [['a3', 4], 'rollen', .4], [['a3', 'ende', 0], 'tuerzu', .5],
    [['b1', 0], 'umblaettern', .7], [['b1', 6], 'papier', .5], [['b2', 0], 'plopp', .3], [['b2', 7], 'tuerzu', .7], [['b3', 2], 'schritt', .7], [['b3', 5], 'sturz', .3], [['b4', 2], 'nachricht', .8], [['b4', 4], 'nachricht', .7], [['b4', 'ende', .1], 'dunkel', .8], [['b5', 1], 'schritt', .5], [['b5', 5], 'knarren', .6],
    [['b6', 2], 'papier', .6], [['b6', 'ende', .1], 'herz', .8], [['b7', 0], 'papier', .7], [['b7', 'ende', .1], 'seufzer', .5], [['c1', 2], 'ticken', .4], [['c2', 4], 'tippenkurz', .7], [['c3', 0], 'tippenkurz', .6], [['c3', 1], 'loeschen', .6], [['c3', 2], 'tippenkurz', .7], [['e1', 3], 'aermel', .5], [['e1', 'ende', 0], 'herz', .6], [['k1', 'ende', .3], 'rollen', .4],
  ],
};
