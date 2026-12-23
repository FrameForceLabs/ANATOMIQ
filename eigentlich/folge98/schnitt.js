// Folge 98 „Das rote Kleid“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a2', 0], 1, .1], [['b1', 0], 10, .6], [['b2', 0], 20, .6], [['b3', 0], 30, .6], [['b4', 0], 40, .6]], zeige: v => v < .9 ? '' : zahl('Jahr ' + Math.round(v), '', '#fff', 170, 310) },
  schnitt: [
    { s: 'schrank', raum: 'still', ohne: 1, kam: [[780, 960, 1.4], [600, 960, 1.04]], c: { alt: 3, spinn: 1 } },
    { ab: ['a1', 0], s: 'schrank', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [600, 980, 1.06]], c: { froh: 1 } },
    { ab: ['a2', 0], s: 'schrank', raum: 'wohnzimmer', kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { z: 'Dafür ist es|zu schade.', sagt: ['a2', 6] } },
    { ab: ['b1', 0], s: 'schrank', raum: 'wohnzimmer', kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { alt: 1, zw: 640, z: 'Vielleicht|beim nächsten Mal.', sagt: ['b1', 6] } },
    { ab: ['b2', 0], s: 'schrank', raum: 'wohnzimmer', kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { alt: 2, opa: 1, frag: ['b2', 4], z: 'Ach,|morgen.', zw: 330, sagt: ['b2', 9] } },
    { ab: ['b3', 0], s: 'leer', raum: 'still', kam: [[480, 960, 1.03], [400, 940, 1.12]], c: {} },
    { ab: ['b4', 0], s: 'schrank', raum: 'still', kam: [[540, 960, 1.0], [620, 960, 1.06]], c: { alt: 4, wer: 'anna', spinn: 1 } },
    { ab: ['c1', 0], s: 'brot', raum: 'garten', ohne: 1, kam: [[620, 860, 1.15], [540, 1000, 1.0]], c: { schnipp: ['c1', 4] } },
    { ab: ['d1', 0], s: 'daheim', raum: 'kueche', ohne: 1, kam: [[540, 960, 1.0], [660, 860, 1.12]], c: {} },
    { ab: ['d2', 0], s: 'daheim', raum: 'still', ohne: 1, kam: [[640, 900, 1.08], [700, 920, 1.18]], c: { kerze: 1 } },
    { ab: ['d3', 0], s: 'daheim', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [460, 960, 1.04]], c: { z: 'Das hebe|ich mir auf.', sagt: ['d3', 2] } },
    { ab: ['e1', 0], s: 'tage', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { ab: ['e1', 1] } },
    { ab: ['k1', 0], s: 'tage', raum: 'still', ohne: 1, kam: [[480, 1000, 1.05], [480, 960, 1.02]], c: { frage: ['k1', 0] } },
  ],
  klang: [
    [['h1', 'ende', 0], 'knarren', .5], [['a1', 4], 'zaehlen', .4], [['a2', 6], 'plopp', .4], [['b1', 6], 'plopp', .4], [['b2', 4], 'plopp', .4], [['b2', 'ende', -.4], 'plopp', .4], [['b3', 'ende', 0], 'stille', .9], [['b4', 4], 'knarren', .5], [['c1', 4], 'schnitt', .9], [['c1', 'ende', -.5], 'schritt', .5],
    [['d1', 'ende', 0], 'klirr', .4], [['d2', 'ende', 0], 'stille', .4], [['d3', 2], 'plopp', .4], [['e1', 1], 'umblaettern', .4], [['e1', 4], 'umblaettern', .4], [['e1', 'ende', 0], 'plopp', .4], [['k1', 2], 'aermel', .5], [['k1', 'ende', .4], 'herz', .8],
  ],
};
