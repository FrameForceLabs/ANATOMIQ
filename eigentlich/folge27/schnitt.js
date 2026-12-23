// Folge 27 „Der Wal, der anders klingt“. faden = 52 Hertz.
const hz = v => Math.round(v) < 1 ? '' : zahl(Math.round(v), 'HERTZ', '#FFD95A', 180, 290);
const FOLGE = {
  anzeige: { 'Neunzehnhundertneunundachtzig': '1989' }, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .02], [['b1', 0, .05], 52, 1.2], [['b3', 0], 0, .02]], zeige: hz },
  beben: [[['a3', 5], 8]],
  schnitt: [
    { s: 'ruf', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [500, 980, 1.06]], c: {} },
    { ab: ['h1', 4], s: 'ruf', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.05]], c: { andere: 1 } },
    { ab: ['a1', 0], s: 'mikro', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1010, 1.05]], c: {} },
    { ab: ['a2', 1], s: 'mikro', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [500, 930, 1.05]], c: { lied: ['a2', 1] } },
    { ab: ['a3', 0], s: 'papier', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.04]], c: { los: ['a3', 0], hoch: ['a3', 3], zahl: ['a3', 6] } },
    { ab: ['b1', 0], s: 'forscher', raum: 'nacht', kam: [[540, 960, 1.0], [580, 960, 1.05]], c: {} },
    { ab: ['b2', 0], s: 'karte', raum: 'see', kam: [[540, 960, 1.0], [540, 960, 1.03]], c: { weit: ['b2', 0] } },
    { ab: ['b3', 0], s: 'welt', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 930, 1.05]], c: {} },
    { ab: ['b4', 0], s: 'welt', raum: 'still', ohne: 1, kam: [[540, 980, 1.05], [540, 1000, 1.1]], c: { weint: ['b4', 0, -1] } },
    { ab: ['b5', 0], s: 'forscher', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [480, 940, 1.06]], c: { allein: 1, alt: 1, sagt: ['b5', 4] } },
    { ab: ['b6', 0], s: 'ruf', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 990, 1.05]], c: { hoeren: ['b6', 1] } },
    { ab: ['c1', 0], s: 'tisch', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [520, 960, 1.04]], c: { sagt: ['c1', 6] } },
    { ab: ['c2', 0], s: 'tisch', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [500, 960, 1.05]], c: { sagt: 9, weiter: ['c2', 4] } },
    { ab: ['c3', 0], s: 'tisch', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [440, 940, 1.1]], c: { stumm: 1, denkt: ['c3', 0] } },
    { ab: ['e1', 0], s: 'innen', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [500, 960, 1.05]], c: { klingt: ['e1', 7] } },
    { ab: ['k1', 0], s: 'ruf', raum: 'see', ohne: 1, kam: [[540, 980, 1.06], [540, 960, 1.0]], c: { frage: 1 } },
  ],
  klang: [
    [['h1', 0], 'blubb', .6], [['h1', 1], 'dunkel', .4], [['a1', 0], 'metall', .4], [['a1', 4], 'piep', .5], [['a2', 2], 'piep', .5], [['a2', 'ende', 0], 'blubb', .5], [['a3', 0], 'stift', .5], [['a3', 3], 'stift', .7], [['b1', 3], 'zaehlen', .5], [['b2', 0], 'platsch', .4], [['b2', 'ende', .1], 'herz', .6],
    [['b3', 0], 'nachricht', .5], [['b4', 1], 'seufzer', .5], [['b5', 0], 'schalter', .4], [['b5', 4], 'plopp', .5], [['b6', 1], 'blubb', .6], [['b6', 'ende', .1], 'blubb', .5],
    [['c1', 4], 'klirr', .4], [['c1', 6], 'plopp', .4], [['c2', 0], 'stille', .5], [['c2', 4], 'klirr', .5], [['c3', 0], 'plopp', .4], [['c3', 'ende', 0], 'seufzer', .5], [['e1', 7], 'herz', .6], [['k1', 'ende', .3], 'blubb', .5],
  ],
};
