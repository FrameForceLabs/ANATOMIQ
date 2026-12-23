// Folge 18 „Die Mutter im Dunkeln“. faden = Monate, die sie schon wartet.
const mon = v => zahl(Math.max(1, Math.round(v)), 'MONAT', '#FFE27A', 180, 290);
const FOLGE = {
  anzeige: { 'Tausendvierhundert': '1400', 'dreiundfünfzig.': '53.', 'vierzig.': '40.' }, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 1], [['a4', 0], 24, 2.6], [['b1', 0], 31, 1.2], [['b2', 0], 36, 1], [['b3', 0], 40, .4], [['b4', 0], 53, .7]], zeige: mon },
  beben: [[['b4', 'ende', 0], 8], [['d1', 4], 8]],
  schnitt: [
    { s: 'tief', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.12]], c: { krabbe: ['h1', 6] } },
    { ab: ['a1', 0], s: 'tauchen', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.0]], c: { los: ['a1', 0] } },
    { ab: ['a2', 0], s: 'tief', raum: 'see', ohne: 1, kam: [[540, 1100, 1.25], [540, 1060, 1.15]], c: { legt: -9 } },
    { ab: ['a3', 0], s: 'tief', raum: 'see', kam: [[540, 960, 1.0], [540, 1000, 1.06]], c: { legt: ['a3', 0] } },
    { ab: ['a4', 0], s: 'tief', raum: 'see', kam: [[540, 960, 1.0], [540, 960, 1.04]], c: { rov: ['a4', 0], blass: .1, blass2: .3, los: ['a4', 0] } },
    { ab: ['b1', 0], s: 'tief', raum: 'see', kam: [[540, 960, 1.0], [540, 1000, 1.06]], c: { krabbe: ['b1', 0], blass: .35 } },
    { ab: ['b2', 0], s: 'tief', raum: 'see', kam: [[540, 960, 1.0], [560, 980, 1.05]], c: { rov: 9, rovx: 170, futter: ['b2', 1], blass: .45 } },
    { ab: ['b3', 0], s: 'tief', raum: 'kopf', kam: [[540, 1040, 1.1], [540, 1060, 1.35]], c: { blass: .5, blass2: 1, los: ['b3', 2] } },
    { ab: ['b4', 0], s: 'tief', raum: 'still', kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { blass: 1, weg: ['b4', 5] } },
    { ab: ['b5', 0], s: 'tief', raum: 'still', ohne: 1, kam: [[540, 1060, 1.12], [540, 960, 1.0]], c: { weg: ['b5', 0, -9], fern: ['b5', 0, -.5] } },
    { ab: ['c1', 0], s: 'oben', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.05]], c: { los: ['c1', 3] } },
    { ab: ['c2', 0], s: 'kueche', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [560, 960, 1.05]], c: { sagt: ['c2', 0] } },
    { ab: ['c3', 0], s: 'schuhe', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { alt: ['c3', 4] } },
    { ab: ['c4', 0], s: 'nachts', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.04]], c: { sagt: ['c4', 0] } },
    { ab: ['d1', 0], s: 'glaubt', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.1]] },
    { ab: ['e1', 0], s: 'oben', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [700, 1080, 1.2]], c: { los: 9, hell: ['e1', 5] } },
    { ab: ['k1', 0], s: 'kueche', raum: 'still', ohne: 1, kam: [[540, 940, 1.08], [540, 960, 1.0]], c: { frage: 1 } },
  ],
  klang: [
    [['h1', 0], 'dunkel', .6], [['h1', 6], 'blubb', .6], [['a1', 0], 'platsch', .8], [['a1', 3], 'dunkel', .8], [['a2', 3], 'plopp', .5], [['a3', 2], 'blubb', .7], [['a4', 0], 'rollen', .4], [['a4', 3], 'zaehlen', .5], [['b1', 0], 'ticken', .5], [['b1', 6], 'ticken', .4], [['b2', 1], 'druck', .4], [['b2', 'ende', 0], 'blubb', .4],
    [['b3', 0], 'dunkel', .7], [['b3', 'ende', 0], 'herz', .7], [['b4', 0], 'zaehlen', .5], [['b4', 5], 'blubb', .9], [['b4', 'ende', .1], 'blubb', .5], [['c1', 3], 'plopp', .5], [['c1', 5], 'klirr', .6], [['c2', 0], 'klirr', .4], [['c3', 0], 'schritt', .7], [['c3', 4], 'druck', .4], [['c4', 0], 'ticken', .5], [['c4', 'ende', 0], 'seufzer', .5],
    [['d1', 0], 'plopp', .3], [['d1', 'ende', .1], 'herz', .6], [['e1', 5], 'flackern', .5], [['e1', 'ende', 0], 'klirr', .5], [['k1', 'ende', .3], 'herz', .6],
  ],
};
