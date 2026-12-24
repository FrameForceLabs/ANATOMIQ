// Folge 94 „Die große Schere“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .1], [['b2', 0], 2, .3], [['b4', 0], 3, .1]], zeige: v => v < .9 || v > 2.5 ? '' : zahl('Gegner ' + Math.round(v), '', '#fff', 150, 310) },
  schnitt: [
    { s: 'krabbe', raum: 'see', ohne: 1, kam: [[560, 1400, 1.3], [560, 1240, 1.08]], c: { wink: .8, schwitzt: 1 } },
    { ab: ['a1', 0], s: 'krabbe', raum: 'see', ohne: 1, kam: [[540, 1200, 1.08], [560, 1300, 1.2]], c: { kampf: 1, ab: ['a1', 6] } },
    { ab: ['a2', 0], s: 'krabbe', raum: 'see', ohne: 1, kam: [[540, 1240, 1.1], [560, 1200, 1.05]], c: { nachwuchs: ['a2', 1], hohl: 1, schwach: ['a2', 7] } },
    { ab: ['b1', 0], s: 'krabbe', raum: 'see', kam: [[540, 1160, 1.04], [540, 1200, 1.08]], c: { gegner: 1, kommt: ['b1', 0], wink: .7, weg: ['b1', 7] } },
    { ab: ['b2', 0], s: 'krabbe', raum: 'see', kam: [[540, 1160, 1.04], [500, 1200, 1.1]], c: { n: 1, gegner: 1, kommt: ['b2', 0], wink: 1, schnell: 7, weg: ['b2', 6] } },
    { ab: ['b3', 0], s: 'krabbe', raum: 'still', ohne: 1, kam: [[540, 1240, 1.1], [600, 1300, 1.25]], c: { n: 1, hohl: 1, schwitzt: 1 } },
    { ab: ['b4', 0], s: 'krabbe', raum: 'see', ohne: 1, kam: [[540, 1200, 1.06], [560, 1260, 1.14]], c: { n: 2, gegner: 1, klein: 1, wink: .8, schwitzt: 1 } },
    { ab: ['d1', 0], s: 'job', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { fest: 1, sagt: ['d1', 6] } },
    { ab: ['d2', 0], s: 'job', raum: 'still', ohne: 1, kam: [[480, 960, 1.04], [420, 940, 1.12]], c: { denkt: ['d2', 3] } },
    { ab: ['d3', 0], s: 'nacht', raum: 'buero', ohne: 1, kam: [[540, 1000, 1.03], [440, 1080, 1.12]], c: {} },
    { ab: ['d4', 0], s: 'nacht', raum: 'buero', ohne: 1, kam: [[600, 1040, 1.1], [540, 1000, 1.0]], c: { zwei: 1 } },
    { ab: ['e1', 0], s: 'nacht', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.04]], c: { zwei: 1, scheren: 1 } },
    { ab: ['k1', 0], s: 'nacht', raum: 'still', ohne: 1, kam: [[540, 1000, 1.03], [540, 980, 1.06]], c: { zwei: 1, frage: ['k1', 2] } },
  ],
  klang: [
    [['h1', 2], 'wisch', .5], [['h1', 'ende', 0], 'herz', .5], [['a1', 6], 'knack', .9], [['a2', 1], 'plopp', .4], [['a2', 7], 'stempel', .4], [['b1', 3], 'wisch', .5], [['b1', 7], 'laufen', .4], [['b2', 3], 'wisch', .6], [['b2', 6], 'laufen', .4], [['b3', 'ende', 0], 'stille', .6], [['b4', 'ende', 0], 'wisch', .4],
    [['d1', 6], 'plopp', .5], [['d2', 3], 'herz', .6], [['d3', 1], 'tippen', .5], [['d3', 'ende', 0], 'ticken', .4], [['d4', 'ende', 0], 'tippen', .5], [['e1', 'ende', 0], 'wisch', .5], [['k1', 2], 'aermel', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
