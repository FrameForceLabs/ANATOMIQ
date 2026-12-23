// Folge 99 „Ich halte dich fest“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a2', 0], 1, .1], [['b1', 0], 5, .4], [['b2', 0], 10, .5], [['b3', 0], 20, .7], [['b4', 0], 50, .9]], zeige: v => v < .9 ? '' : zahl(Math.round(v) + ' m', '', '#fff', 180, 310) },
  schnitt: [
    { s: 'rad', raum: 'garten', ohne: 1, kam: [[480, 1300, 1.2], [540, 1200, 1.06]], c: { los: ['h1', 7], rennt: 1 } },
    { ab: ['a1', 0], s: 'rad', raum: 'garten', ohne: 1, kam: [[560, 1200, 1.08], [600, 1160, 1.12]], c: { v: 0 } },
    { ab: ['a2', 0], s: 'rad', raum: 'garten', kam: [[540, 1100, 1.03], [540, 1140, 1.06]], c: { v: 160, wackel: 1 } },
    { ab: ['b1', 0], s: 'rad', raum: 'garten', kam: [[540, 1060, 1.0], [560, 1080, 1.03]], c: { angst: 1, wackel: 1, z: 'Nicht|loslassen!', sagt: ['b1', 4], z2: 'Ich|bin da.', sagt2: ['b1', 8] } },
    { ab: ['b2', 0], s: 'rad', raum: 'still', kam: [[440, 1240, 1.15], [520, 1160, 1.05]], c: { los: ['b2', 2] } },
    { ab: ['b3', 0], s: 'rad', raum: 'garten', kam: [[600, 1140, 1.1], [640, 1120, 1.16]], c: { ohneVater: 1, v: 420, n: 1 } },
    { ab: ['b4', 0], s: 'rad', raum: 'garten', kam: [[600, 1160, 1.06], [440, 1160, 1.08]], c: { fern: 1, winkt: 1, v: 60, dreht: ['b4', 3], n: 1, x: 720 } },
    { ab: ['d1', 0], s: 'umzug', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.03]], c: { ab: ['d1', 3] } },
    { ab: ['d2', 0], s: 'karte', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: { ab: ['d2', 0] } },
    { ab: ['d3', 0], s: 'umzug', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [440, 960, 1.06]], c: { ab: ['d1', 0], denkt: ['d3', 2] } },
    { ab: ['d4', 0], s: 'wetter', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [600, 960, 1.08]], c: {} },
    { ab: ['e1', 0], s: 'haende', raum: 'still', ohne: 1, kam: [[540, 1100, 1.05], [540, 1080, 1.0]], c: {} },
    { ab: ['k1', 0], s: 'haende', raum: 'garten', ohne: 1, kam: [[540, 1160, 1.08], [560, 1080, 1.0]], c: { frage: ['k1', 0] } },
  ],
  klang: [
    [['h1', 1], 'plopp', .3], [['h1', 'ende', -.4], 'stille', .6], [['a1', 3], 'metall', .3], [['a2', 3], 'laufen', .5], [['b1', 4], 'plopp', .4], [['b1', 8], 'plopp', .4], [['b2', 'ende', -.3], 'stille', .8], [['b3', 2], 'rollen', .5], [['b3', 'ende', 0], 'vogel', .5], [['b4', 'ende', 0], 'herz', .5],
    [['d1', 3], 'treffer', .5], [['d1', 'ende', 0], 'fenster', .3], [['d2', 'ende', 0], 'stille', .4], [['d3', 2], 'plopp', .3], [['d4', 'ende', 0], 'tropfen', .5], [['e1', 'ende', 0], 'herz', .5], [['k1', 1], 'rollen', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
