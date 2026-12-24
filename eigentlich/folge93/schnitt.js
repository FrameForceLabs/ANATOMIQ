// Folge 93 „Die Gans und der Gummistiefel“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a2', 0], 1, .1], [['b2', 0], 13, .9]], zeige: v => v < .9 ? '' : zahl('Stunde ' + Math.round(v), '', '#fff', 160, 310) },
  schnitt: [
    { s: 'wiese', raum: 'garten', ohne: 1, kam: [[480, 1400, 1.35], [540, 1240, 1.1]], c: { stiefel: 1, steht: 1, kueken: 1, herz: 1, guckt: 1 } },
    { ab: ['a1', 0], s: 'wiese', raum: 'garten', ohne: 1, kam: [[500, 1360, 1.3], [520, 1240, 1.12]], c: { ei: 1, schluepft: ['a1', 5] } },
    { ab: ['a2', 0], s: 'wiese', raum: 'garten', kam: [[520, 1240, 1.12], [540, 1160, 1.04]], c: { ei: 1, schluepft: ['a1', 5], frage: 1 } },
    { ab: ['b1', 0], s: 'wiese', raum: 'garten', kam: [[540, 1160, 1.04], [540, 1200, 1.1]], c: { stiefel: 1, vorbei: ['b1', 1], kueken: 1, guckt: 1, kx: 220 } },
    { ab: ['b2', 0], s: 'wiese', raum: 'garten', kam: [[520, 1200, 1.08], [480, 1260, 1.18]], c: { stiefel: 1, steht: 1, kueken: 1, guckt: 1, mama: ['b2', 6] } },
    { ab: ['b3', 0], s: 'wiese', raum: 'sturm', ohne: 1, kam: [[540, 1160, 1.05], [560, 1200, 1.1]], c: { n: 1, stiefel: 1, kueken: 1, laeuft: 1, regen: 1, sx: 760 } },
    { ab: ['b4', 0], s: 'wiese', raum: 'garten', ohne: 1, kam: [[480, 1200, 1.1], [560, 1160, 1.04]], c: { n: 2, stiefel: 1, sx: 860, ss: 1.2, kueken: 1, kx: 560, ks: 1.05, laeuft: 1, gans: 1 } },
    { ab: ['c1', 0], s: 'mann', raum: 'garten', ohne: 1, kam: [[540, 1300, 1.2], [540, 1020, 1.0]], c: {} },
    { ab: ['d1', 0], s: 'chat', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.03]], c: { m1: ['d1', 1], m2: ['d1', 5], m3: ['k1', 'ende', 9] } },
    { ab: ['d2', 0], s: 'chat', raum: 'still', ohne: 1, kam: [[540, 960, 1.03], [540, 980, 1.08]], c: { m1: ['d1', 1], m2: ['d1', 5], m3: ['d2', 1] } },
    { ab: ['d3', 0], s: 'paar', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [480, 960, 1.05]], c: { nett: 1, cafe: 1, z: 'Da fehlt was.', sagt: ['d3', 6] } },
    { ab: ['e1', 0], s: 'paar', raum: 'still', ohne: 1, kam: [[540, 1000, 1.03], [600, 1120, 1.12]], c: { stiefel: 1, r: 'abend' } },
    { ab: ['k1', 0], s: 'paar', raum: 'still', ohne: 1, kam: [[560, 1060, 1.08], [540, 980, 1.0]], c: { stiefel: 1, r: 'abend' } },
  ],
  klang: [
    [['h1', 2], 'herz', .5], [['h1', 'ende', 0], 'plopp', .4], [['a1', 5], 'knack', .7], [['a1', 'ende', 0], 'vogel', .4], [['a2', 'ende', 0], 'boe', .3], [['b1', 1], 'schritt', .7], [['b1', 4], 'schritt', .7], [['b2', 6], 'plopp', .6], [['b3', 4], 'tropfen', .5], [['b3', 6], 'platsch', .5], [['b4', 2], 'laufen', .4], [['b4', 'ende', 0], 'vogel', .4], [['c1', 'ende', -.6], 'schritt', .6],
    [['d1', 1], 'senden', .4], [['d1', 5], 'senden', .4], [['d2', 1], 'nachricht', .6], [['d2', 'ende', 0], 'herz', .7], [['d3', 6], 'plopp', .4], [['e1', 'ende', 0], 'stille', .5], [['k1', 'ende', .4], 'herz', .8],
  ],
};
