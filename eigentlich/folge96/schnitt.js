// Folge 96 „Der Biber und das Rauschen“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .1], [['b2', 0], 10, .7], [['b4', 0], 30, .9]], zeige: v => v < .9 ? '' : zahl('Ast ' + Math.round(v), '', '#fff', 170, 310) },
  schnitt: [
    { s: 'damm', raum: 'garten', ohne: 1, kam: [[600, 1420, 1.2], [560, 1280, 1.05]], c: { ohne: 1, leer: 1, traegt: 0, stolz: 1, bx: 300 } },
    { ab: ['a1', 0], s: 'damm', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [580, 1100, 1.06]], c: { forscher: 1, bx: -900 } },
    { ab: ['a2', 0], s: 'damm', raum: 'see', ohne: 1, kam: [[600, 1200, 1.1], [660, 1280, 1.2]], c: { rausch: 1, bx: -900, gross: 1.3 } },
    { ab: ['b1', 0], s: 'damm', raum: 'see', kam: [[540, 1160, 1.05], [560, 1220, 1.12]], c: { geht: 1, traegt: 1, horcht: 1, ab: ['b1', 0], aeste: 1 } },
    { ab: ['b2', 0], s: 'damm', raum: 'see', kam: [[540, 1160, 1.05], [600, 1240, 1.14]], c: { n: 1, geht: 1, traegt: 1, ab: ['b2', 0], a0: 1, aeste: 10 } },
    { ab: ['b3', 0], s: 'damm', raum: 'see', kam: [[420, 1240, 1.1], [540, 1200, 1.05]], c: { n: 1, rohr: 1, ab: ['b1', 0], aeste: 14, a0: 10, horcht: 1, bx: 420, s: .85 } },
    { ab: ['b4', 0], s: 'damm', raum: 'still', kam: [[540, 1160, 1.05], [580, 1200, 1.1]], c: { n: 2, geht: 1, ab: ['b4', 0], a0: 14, aeste: 30 } },
    { ab: ['d1', 0], s: 'chat', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 800, 1.12]], c: { m1: ['d1', 3] } },
    { ab: ['d2', 0], s: 'kopfkino', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [520, 940, 1.05]], c: { z: 'Ist er|sauer?', sagt: ['d2', 5] } },
    { ab: ['d3', 0], s: 'chat', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 920, 1.04]], c: { m1: ['d1', 3], m2: ['d3', 0], m3: ['d3', 2], m4: ['d3', 4] } },
    { ab: ['d4', 0], s: 'chat', raum: 'still', ohne: 1, kam: [[540, 920, 1.04], [540, 960, 1.0]], c: { m1: ['d1', 3], m2: ['d3', 0], m3: ['d3', 2], m4: ['d3', 4], m5: ['d4', 2] } },
    { ab: ['e1', 0], s: 'kopfkino', raum: 'see', ohne: 1, kam: [[640, 820, 1.15], [540, 960, 1.0]], c: { r: 'abend' } },
    { ab: ['k1', 0], s: 'damm', raum: 'see', ohne: 1, kam: [[560, 1180, 1.06], [580, 1240, 1.12]], c: { n: 2, ab: ['b1', 0], aeste: 30, a0: 29, horcht: 1 } },
  ],
  klang: [
    [['h1', 3], 'treffer', .4], [['h1', 'ende', 0], 'plopp', .3], [['a1', 6], 'treffer', .5], [['a2', 1], 'zisch', .7], [['b1', 1], 'knack', .5], [['b1', 'ende', 0], 'treffer', .4], [['b2', 1], 'treffer', .5], [['b2', 'ende', 0], 'treffer', .5], [['b3', 3], 'tropfen', .6], [['b3', 'ende', 0], 'tropfen', .6], [['b4', 1], 'treffer', .5], [['b4', 'ende', 0], 'zisch', .4],
    [['d1', 3], 'nachricht', .6], [['d2', 2], 'zisch', .5], [['d3', 0], 'senden', .5], [['d3', 2], 'senden', .5], [['d3', 4], 'senden', .5], [['d4', 2], 'nachricht', .6], [['e1', 'ende', 0], 'zisch', .4], [['k1', 'ende', .4], 'herz', .8],
  ],
};
