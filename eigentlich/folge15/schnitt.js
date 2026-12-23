// Folge 15 „Das letzte Mal“. faden = Kilo auf den Armen.
const kilo = (v, t, s) => zahl(Math.round(v), 'KILO', '#FFE27A', 180, 300);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2],
  faden: { stellen: [[null, 3], [['a2', 0], 9, .5], [['a3', 0], 14, .5], [['a4', 0], 20, .5], [['b1', 0], 26, .6], [['b3', 0], 0, .8], [['c4', 0], 52, .9]], zeige: kilo },
  beben: [[['a2', 0], 6], [['a3', 0], 8], [['a4', 0], 8], [['b1', 0], 8], [['b2', 'ende', -.35], 14], [['b3', 0], 10], [['c4', 0], 12]],
  schnitt: [
    { s: 'treppe', raum: 'nacht', ohne: 1, kam: [[480, 1010, 1.02], [540, 960, 1.1]], c: { los: ['h1', 0], g: .62, dauer: 5 } },
    { ab: ['a1', 0], s: 'baby', raum: 'still', kam: [[540, 960, 1.0], [580, 1010, 1.08]] },
    { ab: ['a2', 0], s: 'arm', raum: 'nacht', kam: [[540, 960, 1.0], [540, 980, 1.06]], c: { nacht: 1, g: .4 } },
    { ab: ['a3', 0], s: 'huckepack', raum: 'see', kam: [[520, 980, 1.0], [540, 990, 1.05]], c: { ruft: ['a3', 1], los: ['a3', 0] } },
    { ab: ['a4', 0], s: 'arm', raum: 'garten', kam: [[540, 1040, 1.08], [540, 1050, 1.1]], c: { wach: 1, g: .54, geht: 1, x: 390, s: 1, sagt: ['a4', 1] } },
    { ab: ['b1', 0], s: 'treppe', raum: 'nacht', kam: [[500, 1000, 1.0], [560, 950, 1.08]], c: { los: ['b1', 0], g: .68, dauer: 5.6 } },
    { ab: ['b2', 0], s: 'bett', raum: 'still', ohne: 1, kam: [[540, 1100, 1.05], [480, 1140, 1.12]], c: { aus: ['b2', 'ende', -.35] } },
    { ab: ['b3', 0], s: 'bett', raum: 'nacht', kam: [[540, 1080, 1.0], [560, 1080, 1.05]], c: { dunkel: 1, tuer: ['b3', 0] } },
    { ab: ['b4', 0], s: 'morgen', raum: 'garten', ohne: 1, kam: [[540, 980, 1.0], [520, 990, 1.06]], c: { los: ['b4', 6] } },
    { ab: ['c1', 0], s: 'anruf', raum: 'laptop', ohne: 1, kam: [[540, 960, 1.0], [520, 970, 1.05]], c: { wer: 'zug' } },
    { ab: ['c2', 0], s: 'anruf', raum: 'abend', ohne: 1, kam: [[540, 960, 1.0], [460, 1010, 1.12]], c: { sagt: ['c2', 0] } },
    { ab: ['c3', 0], s: 'klinik', raum: 'praxis', ohne: 1, kam: [[620, 1090, 1.18], [660, 1130, 1.25]], c: { art: 'sitzt' } },
    { ab: ['c4', 0], s: 'klinik', raum: 'praxis', kam: [[520, 1040, 1.08], [520, 1050, 1.1]], c: { art: 'hebt', hebt: ['c4', 2] } },
    { ab: ['c5', 0], s: 'klinik', raum: 'still', kam: [[520, 1040, 1.08], [530, 1050, 1.1]], c: { art: 'hebt', hebt: 9, sagt: ['c5', 0], lacht: ['c5', 6] } },
    { ab: ['d1', 0], s: 'treppe', raum: 'nacht', ohne: 1, kam: [[560, 960, 1.1], [600, 900, 1.2]], c: { los: ['d1', 0], g: .62, dauer: 4.6 } },
    { ab: ['d2', 0], s: 'tuer', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.06]] },
    { ab: ['e1', 0], s: 'treppe', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [580, 1040, 1.15]], c: { leer: 1, hell: 1 } },
    { ab: ['k1', 0], s: 'treppe', raum: 'nacht', ohne: 1, kam: [[500, 1010, 1.05], [560, 960, 1.0]], c: { los: ['k1', 0], mono: 1, g: .62, dauer: 5.5 } },
  ],
  klang: [
    [['h1', 0], 'schritt', .8], [['h1', 2], 'schritt', .8], [['h1', 4], 'schritt', .8], [['h1', 6], 'knarren', .5], [['a1', 0], 'herz', .7], [['a2', 0], 'stempel', .5], [['a2', 3], 'seufzer', .5], [['a3', 0], 'stempel', .5], [['a3', 1], 'plopp', .7], [['a3', 5], 'vogel', .5], [['a4', 0], 'stempel', .5], [['a4', 1], 'plopp', .6], [['a4', 8], 'schritt', .7],
    [['b1', 0], 'stempel', .5], [['b1', 4], 'tuerzu', .6], [['b1', 6], 'schritt', .8], [['b1', 8], 'schritt', .8], [['b2', 1], 'aermel', .6], [['b2', 'ende', -.35], 'schalter', 1.2], [['b3', 0], 'tuerzu', .5], [['b3', 'ende', .2], 'stille', .8], [['b4', 0], 'vogel', .7], [['b4', 5], 'laufen', .6],
    [['c1', 1], 'vibrieren', .5], [['c2', 0], 'plopp', .6], [['c2', 4], 'knack', .6], [['c3', 0], 'piep', .5], [['c4', 0], 'stempel', .6], [['c4', 2], 'aermel', .8], [['c5', 0], 'plopp', .6], [['c5', 6], 'herz', .6], [['d1', 0], 'schritt', .8], [['d1', 4], 'schritt', .8], [['d1', 7], 'knarren', .5],
    [['d2', 0], 'vogel', .6], [['e1', 0], 'stille', .6], [['e1', 'ende', -.2], 'knarren', .5], [['k1', 0], 'schritt', .7], [['k1', 3], 'schritt', .7], [['k1', 'ende', .5], 'schalter', .9],
  ],
};
