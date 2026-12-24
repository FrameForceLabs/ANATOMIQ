// Folge 60 „Der Hase, der nie satt wurde“.
const po = v => v < .5 ? '' : zahl(String(Math.round(v)), Math.round(v) === 1 ? 'POKAL' : 'POKALE', v > 40 ? '#FF7A6A' : '#FFC83A', 200, 310);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['a1', 6], 1, .02], [['b1', 6], 2, .02], [['b2', 4], 3, .02], [['b3', 0], 47, 1.4]], zeige: po },
  schnitt: [
    { ...FA, s: 'rennen', raum: 'garten', ohne: 1, kam: [[540, 1000, 1.03], [560, 1160, 1.12]], c: { gegner: 'leopard', jubel: 1 } },
    { ...FA, ab: ['h1', 4], s: 'pokale', raum: 'nacht', ohne: 1, kam: [[540, 1000, 1.03], [540, 1240, 1.16]], c: {} },
    { ...FA, ab: ['a1', 0], s: 'rennen', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { gegner: 'kroete' } },
    { ...FA, ab: ['a1', 5], s: 'sieger', raum: 'garten', kam: [[540, 1040, 1.05], [540, 1120, 1.12]], c: {} },
    { ...FA, ab: ['a2', 0], s: 'sieger', raum: 'still', kam: [[540, 1100, 1.1], [540, 1200, 1.18]], c: { T: 2 } },
    { ...FA, ab: ['b1', 0], s: 'rennen', raum: 'garten', kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { gegner: 'reh', sieg: ['b1', 6], hielt: '1 Stunde' } },
    { ...FA, ab: ['b2', 0], s: 'rennen', raum: 'garten', kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { T: 1, gegner: 'leopard', sieg: ['b2', 4], hielt: '1 Minute', leer: 1 } },
    { ...FA, ab: ['b3', 0], s: 'pokale', raum: 'nacht', kam: [[540, 1000, 1.03], [540, 1200, 1.12]], c: {} },
    { ...FA, ab: ['b4', 0], s: 'kroete', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [480, 1080, 1.06]], c: {} },
    { ...FA, ab: ['b5', 0], s: 'kroete', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { fragt: ['b5', 2], sagt: ['b5', 6] } },
    { ab: ['d1', 0], s: 'rad', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'likes', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.1]], c: {} },
    { ab: ['c2', 0], s: 'note', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [480, 1020, 1.05]], c: {} },
    { ab: ['c2', 9], s: 'note', raum: 'uhr', ohne: 1, kam: [[540, 960, 1.0], [460, 1040, 1.1]], c: { zwei: ['c2', 9] } },
    { ab: ['c3', 0], s: 'stelle', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: {} },
    { ab: ['c3', 2], s: 'stelle', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [560, 1100, 1.1]], c: { sucht: ['c3', 2] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [500, 1060, 1.06]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', ohne: 1, kam: [[500, 1060, 1.06], [560, 1080, 1.14]], c: { frage: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'galopp', .7], [['h1', 3], 'klirr', .5], [['h1', 'ende', -.2], 'stille', .5], [['a1', 0], 'galopp', .6], [['a1', 5], 'fluegel', .5], [['a1', 6], 'klirr', .4], [['a2', 'ende', -.2], 'dunkel', .5], [['b1', 1], 'galopp', .6], [['b1', 6], 'klirr', .5], [['b1', 'ende', -.4], 'ticken', .5], [['b2', 0], 'galopp', .6], [['b2', 4], 'klirr', .5], [['b2', 'ende', -.4], 'ticken', .5], [['b3', 0], 'zaehlen', .6], [['b3', 'ende', 0], 'seufzer', .5], [['b4', 5], 'schritt', .4], [['b5', 2], 'plopp', .4], [['b5', 6], 'plopp', .4], [['b5', 'ende', .1], 'stille', .5],
    [['d1', 2], 'stempel', .6], [['d1', 4], 'rollen', .4], [['c1', 0], 'vibkurz', .5], [['c1', 5], 'scrollen', .5], [['c2', 5], 'plopp', .4], [['c2', 9], 'dunkel', .4], [['c3', 0], 'plopp', .4], [['c3', 2], 'tippenkurz', .5], [['e1', 'ende', 0], 'boe', .4], [['k1', 1], 'schalter', .6], [['k1', 'ende', .3], 'herz', .7],
  ],
};
