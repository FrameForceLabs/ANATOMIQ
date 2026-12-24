// Folge 89 „Der Igel, der nur schlief“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a1', 0], 5, .1], [['b2', 3], 20, .5], [['b2', 5], 50, .5], [['b3', 4], 100, .4], [['b3', 5], 200, .6], [['c1', 5], 5, 1]], zeige: v => v < 1 ? '' : zahl(Math.round(v), 'HERZSCHLÄGE PRO MINUTE', v > 90 ? '#FF6A5A' : '#fff', 180, 310) },
  schnitt: [
    { s: 'garten', raum: 'garten', ohne: 1, kam: [[600, 1300, 1.2], [600, 1200, 1.08]], c: { kind: 1, hebt: ['h1', 1] } },
    { ab: ['a1', 0], s: 'garten', raum: 'still', kam: [[460, 1260, 1.12], [440, 1320, 1.25]], c: { herz: 1 } },
    { ab: ['a2', 0], s: 'garten', raum: 'still', ohne: 1, kam: [[480, 1200, 1.1], [540, 1000, 1.0]], c: { n: 1, viel: 1 } },
    { ab: ['b1', 0], s: 'garten', raum: 'garten', kam: [[540, 960, 1.0], [600, 1040, 1.06]], c: { kind: 1, z: 'Er ist ja|ganz kalt!', sagt: ['b1', 4] } },
    { ab: ['b2', 0], s: 'garten', raum: 'garten', kam: [[580, 1060, 1.05], [640, 1080, 1.12]], c: { kind: 1, hebt: ['b2', 0] } },
    { ab: ['b3', 0], s: 'warm', raum: 'wohnzimmer', kam: [[540, 1060, 1.04], [580, 1140, 1.12]], c: { wach: ['b3', 6] } },
    { ab: ['b4', 0], s: 'warm', raum: 'wohnzimmer', ohne: 1, kam: [[540, 1000, 1.0], [540, 1040, 1.05]], c: { wach: ['b3', 0], fett: ['b4', 1] } },
    { ab: ['c1', 0], s: 'garten', raum: 'garten', kam: [[560, 1100, 1.06], [500, 1160, 1.1]], c: { oma: 1, viel: 1, deckt: ['c1', 5] } },
    { ab: ['d1', 0], s: 'chat', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.03]], c: { m1: ['d1', 0], m2: ['d1', 5] } },
    { ab: ['d2', 0], s: 'tuer', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [520, 980, 1.04]], c: { zu: 1 } },
    { ab: ['d3', 0], s: 'tuer', raum: 'still', ohne: 1, kam: [[560, 960, 1.03], [680, 960, 1.14]], c: { muede: 1 } },
    { ab: ['e1', 0], s: 'decke', raum: 'still', ohne: 1, kam: [[540, 1060, 1.05], [520, 1100, 1.1]], c: {} },
    { ab: ['k1', 0], s: 'decke', raum: 'still', ohne: 1, kam: [[540, 1000, 1.02], [560, 980, 1.0]], c: { frage: ['k1', 4] } },
  ],
  klang: [
    [['h1', 1], 'schritt', .5], [['h1', 'ende', 0], 'herz', .7], [['a1', 4], 'herz', .5], [['a1', 'ende', 0], 'herz', .5], [['a2', 'ende', 0], 'boe', .3], [['b1', 1], 'schritt', .4], [['b1', 4], 'plopp', .4], [['b2', 1], 'zettel', .4], [['b2', 4], 'herz', .6], [['b2', 'ende', 0], 'herz', .7], [['b3', 5], 'herz', .8], [['b3', 'ende', 0], 'laufen', .4], [['b4', 'ende', 0], 'abbruch', .4], [['c1', 5], 'zettel', .5],
    [['d1', 0], 'senden', .4], [['d1', 5], 'nachricht', .5], [['d2', 1], 'klirr', .3], [['d3', 1], 'tuerauf', .5], [['d3', 'ende', 0], 'seufzer', .5], [['e1', 'ende', 0], 'aermel', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
