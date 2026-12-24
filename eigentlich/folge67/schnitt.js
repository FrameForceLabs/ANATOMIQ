// Folge 67 „Der Sprung, den es nie gab“.
const jahr = v => v < 1958 ? '' : zahl(v > 2025.5 ? 'heute' : String(Math.round(v)), '', '#fff', 170, 310);
const FOLGE = {
  anzeige: { 'Neunzehnhundertachtundfünfzig': '1958' }, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 1900], [['a2', 0], 1958, .01], [['b1', 0], 1983, 1.2], [['c1', 6], 2026, 1.4]], zeige: jahr },
  beben: [[['b4', 'ende', -.3], 16]],
  schnitt: [
    { s: 'klippe', raum: 'wind', ohne: 1, kam: [[540, 1100, 1.05], [580, 1240, 1.22]], c: { hand: 1, steht: 1, wirft: ['h1', 8] } },
    { ab: ['a1', 0], s: 'klippe', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [560, 1200, 1.12]], c: { lauf: 1, faellt: 1 } },
    { ab: ['a2', 0], s: 'kino', raum: 'still', kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { preis: ['a2', 7] } },
    { ab: ['b1', 0], s: 'reporter', raum: 'buero', kam: [[540, 960, 1.0], [480, 1000, 1.05]], c: { fragt: ['b1', 5] } },
    { ab: ['b2', 0], s: 'kiste', raum: 'still', kam: [[540, 960, 1.0], [560, 1200, 1.14]], c: { preis: ['b2', 7] } },
    { ab: ['b3', 0], s: 'klippe', raum: 'wind', kam: [[640, 1200, 1.2], [700, 1360, 1.4]], c: { kamera: 1, nein: ['b3', 2] } },
    { ab: ['b4', 0], s: 'klippe', raum: 'still', kam: [[500, 1160, 1.2], [600, 1240, 1.3]], c: { n: 1, hand: 1, steht: 1, wirft: ['b4', 6] } },
    { ab: ['c1', 0], s: 'lachen', raum: 'strasse', kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { sagt: ['c1', 7] } },
    { ab: ['d1', 0], s: 'familie', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.02]], c: { sagt: ['d1', 3], z: 'Sie ist halt|schwierig.' } },
    { ab: ['d2', 0], s: 'familie', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [420, 1000, 1.08]], c: { geht: ['d2', 6] } },
    { ab: ['d3', 0], s: 'familie', raum: 'wohnzimmer', ohne: 1, kam: [[600, 1000, 1.05], [660, 1060, 1.16]], c: { weg: 1, lacht: 1 } },
    { ab: ['d4', 0], s: 'familie', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [600, 900, 1.08]], c: { satz: ['d4', 1] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [440, 1000, 1.08]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'wind', ohne: 1, kam: [[440, 1000, 1.08], [340, 960, 1.18]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'boe', .5], [['h1', 8], 'wisch', .8], [['h1', 'ende', .1], 'platsch', .5], [['a1', 4], 'laufen', .5], [['a1', 'ende', 0], 'platsch', .5], [['a2', 1], 'rollen', .5], [['a2', 7], 'metall', .5], [['b1', 5], 'umblaettern', .6], [['b2', 'ende', -.3], 'stempel', .6], [['b3', 2], 'treffer', .5], [['b4', 6], 'wisch', .9], [['b4', 'ende', .1], 'stille', .8], [['c1', 7], 'plopp', .4],
    [['d1', 3], 'plopp', .4], [['d2', 6], 'knarren', .5], [['d2', 'ende', 0], 'tuerzu', .7], [['d3', 'ende', 0], 'klirr', .4], [['d4', 1], 'dunkel', .7], [['d4', 'ende', 0], 'stille', .6], [['e1', 'ende', 0], 'boe', .5], [['k1', 1], 'dunkel', .5], [['k1', 'ende', .4], 'herz', .8],
  ],
};
