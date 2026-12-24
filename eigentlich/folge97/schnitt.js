// Folge 97 „Alle wussten es“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b3', 3], 1, .1], [['b3', 8], 3, .6], [['b4', 0], 5, .8]], zeige: v => v < .9 || v > 4.5 ? '' : zahl('Stunde ' + Math.round(v), '', '#fff', 160, 310) },
  schnitt: [
    { s: 'rakete', raum: 'nacht', ohne: 1, kam: [[420, 1340, 1.25], [540, 1040, 1.0]], c: { n: 1, hund: 1 } },
    { ab: ['a1', 0], s: 'strasse', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [560, 1040, 1.05]], c: { maenner: 1 } },
    { ab: ['a2', 0], s: 'rakete', raum: 'still', ohne: 1, kam: [[540, 1060, 1.03], [500, 1080, 1.1]], c: { pfeil: ['a2', 1] } },
    { ab: ['b1', 0], s: 'heim', raum: 'wohnzimmer', ohne: 1, kam: [[540, 1000, 1.02], [500, 1080, 1.08]], c: { arzt: 1 } },
    { ab: ['b2', 0], s: 'heim', raum: 'wohnzimmer', ohne: 1, kam: [[540, 1100, 1.06], [540, 1160, 1.12]], c: {} },
    { ab: ['b3', 0], s: 'rakete', raum: 'sturm', ohne: 1, kam: [[560, 1100, 1.05], [560, 1000, 1.0]], c: { n: 1, start: ['b3', 0] } },
    { ab: ['b3', 3], s: 'kapsel', raum: 'uhr', kam: [[540, 1040, 1.03], [540, 1080, 1.12]], c: { warm: 1, heisser: ['b3', 8] } },
    { ab: ['b4', 0], s: 'kapsel', raum: 'still', ohne: 1, kam: [[540, 1080, 1.1], [540, 1000, 1.0]], c: { aus: 1 } },
    { ab: ['b5', 0], s: 'zeitung', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 900, 1.05]], c: {} },
    { ab: ['c1', 0], s: 'zeitung', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 900, 1.05]], c: { spaet: 1 } },
    { ab: ['d1', 0], s: 'firma', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.03]], c: { weiss: ['d1', 4] } },
    { ab: ['d2', 0], s: 'firma', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [480, 980, 1.05]], c: { nett: 1 } },
    { ab: ['d3', 0], s: 'firma', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 960, 1.04]], c: { frag: ['d3', 2], nein: ['d3', 6] } },
    { ab: ['e1', 0], s: 'allein', raum: 'still', ohne: 1, kam: [[460, 980, 1.06], [400, 960, 1.14]], c: {} },
    { ab: ['k1', 0], s: 'allein', raum: 'still', ohne: 1, kam: [[480, 960, 1.04], [540, 960, 1.0]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 'ende', 0], 'stille', .6], [['a1', 4], 'laufen', .4], [['a2', 'ende', -.4], 'abbruch', .5], [['b1', 'ende', 0], 'tuerauf', .4], [['b2', 3], 'laufen', .5], [['b2', 'ende', 0], 'herz', .4], [['b3', 1], 'donner', .8], [['b3', 5], 'herz', .6], [['b3', 8], 'herz', .7], [['b4', 0], 'stille', .9], [['b5', 1], 'papier', .5], [['c1', 'ende', -.4], 'umblaettern', .5],
    [['d1', 4], 'plopp', .3], [['d2', 6], 'klirr', .3], [['d3', 2], 'plopp', .4], [['d3', 6], 'plopp', .4], [['d3', 'ende', 0], 'ticken', .5], [['e1', 'ende', 0], 'seufzer', .5], [['k1', 1], 'schritt', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
