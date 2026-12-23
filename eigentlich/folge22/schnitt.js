// Folge 22 „Der Kompass“. faden = Grad, um die er danebenfährt; fällt erst auf 0, als das Messer weg ist.
const grad = v => zahl(Math.round(v) + '°', 'DANEBEN', Math.round(v) < 5 ? '#8AF0A0' : '#FFE27A', 180, 290);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 40], [['b6', 5], 0, .9], [['c1', 0], 38, .1], [['e1', 5], 0, .9]], zeige: grad },
  beben: [[['a3', 1], 12], [['b2', 2], 16], [['b6', 6], 14]],
  schnitt: [
    { s: 'boot', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.05]], c: { rudert: 1, insel: 1 } },
    { ab: ['h1', 5], s: 'boot', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [580, 980, 1.06]], c: { steht: 1, fels: 9 } },
    { ab: ['a1', 0], s: 'boot', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [560, 970, 1.06]], c: { insel: 1, schaut: 1 } },
    { ab: ['a2', 0], s: 'kompass', raum: 'see', ohne: 1, kam: [[540, 900, 1.12], [540, 860, 1.2]], c: { gerade: 1 } },
    { ab: ['a2', 6], s: 'kurs', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [560, 960, 1.05]], c: { los: ['a2', 6] } },
    { ab: ['a3', 0], s: 'boot', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [600, 960, 1.08]], c: { fels: ['a3', 0] } },
    { ab: ['a4', 0], s: 'boot', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [520, 950, 1.04]], c: { steht: 1, fels: 9, sagt: ['a4', 0] } },
    { ab: ['b1', 0], s: 'boot', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.05]], c: { rudert: 1, schnell: 1, schweiss: 1 } },
    { ab: ['b1', 3], s: 'boot', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [480, 960, 1.08]], c: { rudert: 1, schnell: 1, nacht: 1, muede: 1 } },
    { ab: ['b2', 0], s: 'boot', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [620, 950, 1.12]], c: { fels: ['b2', 0], muede: 1, nacht: 1 } },
    { ab: ['b3', 0], s: 'kompass', raum: 'still', ohne: 1, kam: [[540, 900, 1.12], [540, 860, 1.18]], c: { gerade: 1 } },
    { ab: ['b4', 0], s: 'kompass', raum: 'still', kam: [[540, 960, 1.0], [540, 1060, 1.1]], c: { zeig: ['b4', 4] } },
    { ab: ['b5', 0], s: 'erbe', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [540, 970, 1.05]], c: { sagt: ['b5', 5] } },
    { ab: ['b6', 0], s: 'kompass', raum: 'still', kam: [[540, 960, 1.0], [540, 940, 1.04]], c: { zieht: 0, hand: 1, schieb: ['b6', 3] } },
    { ab: ['c1', 0], s: 'beruf', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 970, 1.05]] },
    { ab: ['c2', 0], s: 'sonntag', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [600, 950, 1.06]] },
    { ab: ['c3', 0], s: 'sonntag', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [500, 950, 1.04]], c: { sagt: ['c3', 0] } },
    { ab: ['c4', 0], s: 'satz', raum: 'still', kam: [[540, 960, 1.0], [540, 990, 1.05]], c: { los: ['c4', 6] } },
    { ab: ['e1', 0], s: 'satz', raum: 'still', kam: [[540, 960, 1.0], [540, 940, 1.04]], c: { los: 9, weg: ['e1', 4] } },
    { ab: ['k1', 0], s: 'kompass', raum: 'see', ohne: 1, kam: [[540, 960, 1.08], [540, 960, 1.0]], c: { frage: 1 } },
  ],
  klang: [
    [['h1', 0], 'platsch', .5], [['h1', 2], 'knarren', .4], [['h1', 5], 'treffer', .5], [['a1', 1], 'vogel', .4], [['a1', 3], 'platsch', .4], [['a2', 0], 'ticken', .5], [['a2', 6], 'platsch', .5], [['a3', 1], 'schlag', .8], [['a4', 0], 'plopp', .4], [['b1', 0], 'platsch', .7], [['b1', 2], 'platsch', .7], [['b1', 5], 'seufzer', .5],
    [['b2', 2], 'schlag', 1], [['b3', 0], 'ticken', .5], [['b4', 4], 'metall', .5], [['b5', 0], 'metall', .4], [['b5', 5], 'plopp', .4], [['b6', 2], 'wisch', .7], [['b6', 6], 'metall', .6], [['b6', 'ende', .1], 'ticken', .5],
    [['c1', 0], 'tippen', .6], [['c2', 0], 'dunkel', .5], [['c2', 'ende', -.1], 'seufzer', .5], [['c3', 0], 'plopp', .4], [['c4', 6], 'metall', .6], [['c4', 'ende', .1], 'herz', .5], [['e1', 4], 'wisch', .6], [['e1', 6], 'metall', .4], [['k1', 'ende', .3], 'ticken', .4],
  ],
};
