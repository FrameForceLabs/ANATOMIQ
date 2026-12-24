// Folge 65 „Das gefrorene Herz“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b1', 0], -2, .8], [['b2', 0], -3, .8], [['b3', 0], -4, .8], [['c1', 3], 8, 1.6], [['d1', 0], 8, .1], [['d2', 0], -4, 2.2], [['k1', 1], 3, 1.6]], zeige: v => zahl((v < -.5 ? '−' : '') + Math.abs(Math.round(v)) + '°', '', v < -.5 ? '#BFE0FF' : '#FFE2A0', 190, 320) },
  schnitt: [
    { s: 'frosch', raum: 'still', ohne: 1, kam: [[540, 1100, 1.05], [540, 1380, 1.35]], c: { k: 1, zu: 1, herz: 'steht', herzbild: 1, blatt: 1, schnee: 1 } },
    { ab: ['a1', 0], s: 'frosch', raum: 'garten', kam: [[540, 960, 1.0], [540, 1040, 1.05]], c: { k0: 0, k: .35, kalt: ['a1', 5] } },
    { ab: ['a2', 0], s: 'frosch', raum: 'garten', kam: [[540, 1040, 1.05], [540, 1260, 1.18]], c: { k: .35, blatt: 1, herzbild: 1 } },
    { ab: ['b1', 0], s: 'frosch', raum: 'still', kam: [[540, 1100, 1.06], [540, 1240, 1.14]], c: { k0: .35, k: .6, kalt: ['b1', 0], blatt: 1, herzbild: 1, schnee: 1, herz: 'langsam' } },
    { ab: ['b2', 0], s: 'frosch', raum: 'still', kam: [[540, 1240, 1.14], [540, 1380, 1.3]], c: { k0: .6, k: .85, kalt: ['b2', 0], blatt: 1, herzbild: 1, schnee: 1, herz: 'langsam' } },
    { ab: ['b3', 0], s: 'frosch', raum: 'still', kam: [[540, 1380, 1.35], [540, 1440, 1.6]], c: { k0: .85, k: 1, kalt: ['b3', 0], zu: 1, blatt: 1, herzbild: 1, schnee: 1, herz: 'langsam', letzt: ['b3', 7] } },
    { ab: ['b4', 0], s: 'frosch', raum: 'still', kam: [[540, 1240, 1.2], [540, 960, 1.0]], c: { k: 1, zu: 1, blatt: 1, herz: 'steht', herzbild: 1, schnee: 1 } },
    { ab: ['c1', 0], s: 'frosch', raum: 'garten', kam: [[540, 960, 1.0], [540, 1100, 1.06]], c: { k0: 1, k: .1, kalt: ['c1', 3], zu: 1, gruen: 1, blatt: 1, herz: 'steht', herzbild: 1, taut: 1 } },
    { ab: ['c2', 0], s: 'frosch', raum: 'garten', kam: [[540, 1300, 1.3], [540, 1000, 1.04]], c: { k: 0, gruen: 1, herzbild: 1, zuckt: ['c2', 3], taut: 1 } },
    { ab: ['d1', 0], s: 'weint', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [470, 1000, 1.08]], c: {} },
    { ab: ['d2', 0], s: 'weint', raum: 'still', kam: [[540, 960, 1.0], [470, 960, 1.05]], c: { leer: 1 } },
    { ab: ['d3', 0], s: 'frage', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [520, 1000, 1.05]], c: { fragt: ['d3', 3], ja: ['d3', 8] } },
    { ab: ['e1', 0], s: 'eis', raum: 'still', kam: [[540, 960, 1.0], [440, 1040, 1.08]], c: {} },
    { ab: ['k1', 0], s: 'eis', raum: 'garten', kam: [[440, 1040, 1.08], [540, 1000, 1.03]], c: { warm: ['k1', 1] } },
  ],
  klang: [
    [['h1', 2], 'herz', .7], [['h1', 'ende', 0], 'frost', .6], [['a1', 6], 'boe', .5], [['a2', 6], 'papier', .6], [['b1', 1], 'frost', .6], [['b2', 6], 'knack', .5], [['b2', 'ende', 0], 'herz', .5], [['b3', 4], 'herz', .9], [['b3', 'ende', .1], 'stille', .8], [['b4', 'ende', -.3], 'frost', .5], [['c1', 5], 'tropfen', .6], [['c1', 6], 'tropfen', .6], [['c2', 3], 'herz', .7], [['c2', 5], 'herz', .7], [['c2', 'ende', 0], 'herz', .8],
    [['d1', 4], 'seufzer', .5], [['d2', 'ende', 0], 'stille', .6], [['d3', 3], 'plopp', .4], [['d3', 8], 'plopp', .4], [['e1', 3], 'frost', .6], [['k1', 1], 'herz', .6], [['k1', 4], 'herz', .7], [['k1', 'ende', .4], 'herz', .8],
  ],
};
