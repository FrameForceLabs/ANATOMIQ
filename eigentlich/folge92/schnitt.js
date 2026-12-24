// Folge 92 „Zehn Jahre rudern“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['a2', 5], .5, .1], [['b1', 4], 1, .1], [['b2', 6], 5, .8], [['b4', 0], 10, .8]], zeige: v => v < .4 ? '' : zahl('0 Meter', v < .9 ? 'TAG 1' : Math.round(v) === 1 ? 'NACH 1 JAHR' : 'NACH ' + Math.round(v) + ' JAHREN', v > 7 ? '#FF8A6A' : '#fff', 160, 310) },
  schnitt: [
    { s: 'boot', raum: 'see', ohne: 1, kam: [[540, 1220, 1.2], [540, 1120, 1.04]], c: { tempo: 6 } },
    { ab: ['a1', 0], s: 'boot', raum: 'see', ohne: 1, kam: [[700, 1100, 1.15], [540, 1020, 1.0]], c: {} },
    { ab: ['a2', 0], s: 'boot', raum: 'see', kam: [[540, 1080, 1.03], [540, 1120, 1.08]], c: { n: 1 } },
    { ab: ['b1', 0], s: 'boot', raum: 'see', kam: [[540, 1040, 1.0], [540, 1080, 1.04]], c: { ruder: ['b1', 1], tempo: 5 } },
    { ab: ['b2', 0], s: 'boot', raum: 'see', kam: [[540, 1080, 1.03], [540, 1120, 1.1]], c: { n: 1, tempo: 8 } },
    { ab: ['b3', 0], s: 'boot', raum: 'see', kam: [[540, 1000, 1.0], [600, 1000, 1.05]], c: { leute: 1, sagt: ['b3', 5], tempo: 8 } },
    { ab: ['b4', 0], s: 'boot', raum: 'still', kam: [[540, 1100, 1.05], [540, 1140, 1.12]], c: { n: 2, sitzt: 1, alt: 1 } },
    { ab: ['c1', 0], s: 'boot', raum: 'still', ohne: 1, kam: [[480, 1160, 1.1], [400, 1240, 1.25]], c: { n: 3, sitzt: 1, alt: 1, dreht: 1, seil: 1 } },
    { ab: ['c2', 0], s: 'anker', raum: 'still', ohne: 1, kam: [[540, 900, 1.0], [540, 1060, 1.06]], c: { vater: ['c2', 3] } },
    { ab: ['d1', 0], s: 'lernen', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [520, 1000, 1.05]], c: {} },
    { ab: ['d2', 0], s: 'lernen', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 980, 1.05]], c: { ziel: 1, r: 'blau' } },
    { ab: ['d3', 0], s: 'lernen', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [480, 940, 1.05]], c: { stimme: ['d3', 5] } },
    { ab: ['e1', 0], s: 'seil', raum: 'still', ohne: 1, kam: [[480, 1080, 1.08], [380, 1120, 1.15]], c: {} },
    { ab: ['k1', 0], s: 'seil', raum: 'see', ohne: 1, kam: [[440, 1080, 1.08], [560, 1020, 1.0]], c: { frage: ['k1', 4] } },
  ],
  klang: [
    [['h1', 1], 'platsch', .5], [['h1', 'ende', 0], 'knarren', .5], [['a1', 'ende', 0], 'platsch', .4], [['a2', 3], 'platsch', .4], [['b1', 3], 'plopp', .5], [['b1', 5], 'platsch', .4], [['b2', 1], 'platsch', .5], [['b2', 5], 'platsch', .5], [['b3', 5], 'plopp', .5], [['b4', 'ende', 0], 'seufzer', .5], [['c1', 'ende', 0], 'seilfall', .5], [['c2', 0], 'kette', .6], [['c2', 'ende', 0], 'platsch', .6],
    [['d1', 0], 'umblaettern', .4], [['d2', 'ende', 0], 'abbruch', .5], [['d3', 5], 'dunkel', .6], [['e1', 'ende', 0], 'seilfall', .4], [['k1', 'ende', -.4], 'schnitt', .6], [['k1', 'ende', .4], 'herz', .8],
  ],
};
