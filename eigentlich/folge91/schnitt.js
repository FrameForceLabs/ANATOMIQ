// Folge 91 „Der Hund ohne Aufgabe“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a2', 0], 1, .1], [['b1', 0], 5, .6], [['b2', 0], 9, .6]], zeige: v => v < .9 ? '' : zahl('Jahr ' + Math.round(v), '', '#fff', 170, 310) },
  schnitt: [
    { s: 'tuer', raum: 'still', ohne: 1, kam: [[600, 1240, 1.25], [580, 1120, 1.05]], c: { uhr: 1 } },
    { ab: ['a1', 0], s: 'weg', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [500, 1060, 1.06]], c: { geht: 1 } },
    { ab: ['a2', 0], s: 'weg', raum: 'strasse', kam: [[540, 960, 1.0], [560, 1040, 1.04]], c: { ampel: 1, laster: ['a2', 5] } },
    { ab: ['b1', 0], s: 'weg', raum: 'strasse', kam: [[540, 960, 1.0], [540, 1020, 1.04]], c: { geht: 1, n: 1, schilder: 1, s0: ['b1', 2], s1: ['b1', 3], s2: ['b1', 4] } },
    { ab: ['b2', 0], s: 'weg', raum: 'strasse', kam: [[540, 1040, 1.04], [660, 1120, 1.12]], c: { n: 2, alt: 1, neu: 1 } },
    { ab: ['b3', 0], s: 'tuer', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [480, 1000, 1.05]], c: { frau: 1, z: 'Du darfst dich|jetzt ausruhen.', sagt: ['b3', 3] } },
    { ab: ['b4', 0], s: 'tuer', raum: 'still', ohne: 1, kam: [[540, 1000, 1.03], [600, 1160, 1.16]], c: { uhr: 1 } },
    { ab: ['c1', 0], s: 'tuer', raum: 'still', ohne: 1, kam: [[480, 1160, 1.1], [440, 1200, 1.18]], c: { n: 1, frau: 1, sitzt: 1 } },
    { ab: ['c2', 0], s: 'tuer', raum: 'still', ohne: 1, kam: [[480, 1200, 1.15], [500, 1140, 1.06]], c: { n: 1, frau: 1, sitzt: 1, legt: ['c2', 5] } },
    { ab: ['d1', 0], s: 'vater', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [460, 960, 1.06]], c: {} },
    { ab: ['d2', 0], s: 'vater', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [600, 1040, 1.08]], c: { werk: 1, uhr: 1, r: 'grau' } },
    { ab: ['d3', 0], s: 'vater', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [480, 960, 1.04]], c: { familie: 1, z: 'Braucht ihr mich|bei irgendwas?', sagt: ['d3', 2] } },
    { ab: ['e1', 0], s: 'vater', raum: 'still', ohne: 1, kam: [[440, 960, 1.08], [380, 940, 1.18]], c: { familie: 1 } },
    { ab: ['k1', 0], s: 'vater', raum: 'still', ohne: 1, kam: [[460, 960, 1.06], [480, 960, 1.02]], c: { familie: 1, frage: ['k1', 2] } },
  ],
  klang: [
    [['h1', 'ende', 0], 'ticken', .5], [['a1', 6], 'laufen', .4], [['a2', 3], 'schalter', .4], [['a2', 5], 'bremse', .5], [['a2', 'ende', -.5], 'rollen', .7], [['b1', 2], 'plopp', .4], [['b1', 3], 'plopp', .4], [['b1', 4], 'plopp', .4], [['b2', 'ende', -.6], 'laufen', .4], [['b3', 3], 'plopp', .3], [['b4', 4], 'zaehlen', .4], [['b4', 'ende', 0], 'ticken', .5], [['c1', 4], 'aermel', .4], [['c2', 'ende', 0], 'seufzer', .6],
    [['d1', 'ende', 0], 'ticken', .5], [['d2', 'ende', 0], 'metall', .4], [['d3', 2], 'plopp', .4], [['e1', 'ende', 0], 'stille', .5], [['k1', 2], 'schritt', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
