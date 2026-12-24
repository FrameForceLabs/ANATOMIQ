// Folge 69 „Der Kreis der Ameisen“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.8],
  faden: { stellen: [[null, 0], [['b3', 0], 1, .2], [['b4', 0], 2, .2], [['b5', 0], 40, 3.4]], zeige: v => v < .9 ? '' : zahl(v < 3 ? 'Runde ' + Math.round(v) : v < 20 ? 'Runde ' + Math.round(v) : 'Runde ?', '', v < 3 ? '#fff' : '#FFB45A', 150, 310) },
  schnitt: [
    { s: 'kreis', raum: 'garten', ohne: 1, kam: [[540, 1300, 1.35], [540, 1200, 1.05]], c: { ringe: 6 } },
    { ab: ['a1', 0], s: 'reihe', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 1160, 1.1]], c: {} },
    { ab: ['a2', 0], s: 'reihe', raum: 'garten', ohne: 1, kam: [[540, 1200, 1.12], [560, 1300, 1.25]], c: { duft: 1 } },
    { ab: ['b1', 0], s: 'reihe', raum: 'garten', ohne: 1, kam: [[540, 1100, 1.08], [560, 1240, 1.16]], c: { allein: 1, bogen: ['b1', 5] } },
    { ab: ['b2', 0], s: 'kreis', raum: 'garten', ohne: 1, kam: [[540, 1330, 1.5], [540, 1240, 1.1]], c: { ringe: 4, waechst: ['b2', 0] } },
    { ab: ['b3', 0], s: 'kreis', raum: 'garten', kam: [[540, 1240, 1.1], [540, 1240, 1.16]], c: { ringe: 5, duft: .2 } },
    { ab: ['b4', 0], s: 'kreis', raum: 'garten', kam: [[540, 1240, 1.16], [540, 1200, 1.06]], c: { ringe: 6, duft: 1 } },
    { ab: ['b5', 0], s: 'kreis', raum: 'still', kam: [[540, 1240, 1.1], [540, 1330, 1.4]], c: { ringe: 6, duft: 1, tot: .35, seit: ['b5', 4], tempo: .4 } },
    { ab: ['c1', 0], s: 'reihe', raum: 'still', kam: [[540, 1240, 1.14], [540, 1100, 1.05]], c: { n: 1, duft: 1 } },
    { ab: ['d1', 0], s: 'buero', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: {} },
    { ab: ['d2', 0], s: 'chat', raum: 'nacht', ohne: 1, kam: [[540, 900, 1.0], [540, 860, 1.05]], c: { m1: ['d2', 2], m2: ['d2', 8] } },
    { ab: ['d3', 0], s: 'warum', raum: 'buero', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.05]], c: { fragt: ['d3', 1], weil: ['d3', 6] } },
    { ab: ['e1', 0], s: 'menschen', raum: 'strasse', ohne: 1, kam: [[540, 1200, 1.12], [540, 1100, 1.04]], c: {} },
    { ab: ['k1', 0], s: 'menschen', raum: 'strasse', ohne: 1, kam: [[540, 1100, 1.04], [540, 1240, 1.16]], c: { frage: ['k1', 2] } },
  ],
  klang: [
    [['h1', 0], 'laufen', .6], [['h1', 'ende', 0], 'dunkel', .6], [['a1', 4], 'laufen', .4], [['a2', 5], 'zisch', .3], [['b1', 1], 'flackern', .4], [['b1', 6], 'wisch', .4], [['b2', 0], 'laufen', .5], [['b2', 3], 'laufen', .6], [['b3', 1], 'zaehlen', .5], [['b4', 1], 'zaehlen', .5], [['b5', 0], 'zaehlen', .4], [['b5', 'ende', -.3], 'dunkel', .7], [['b5', 'ende', .1], 'stille', .6], [['c1', 1], 'laufen', .4],
    [['d1', 0], 'ticken', .6], [['d1', 'ende', 0], 'tippenkurz', .5], [['d2', 2], 'nachricht', .6], [['d2', 8], 'senden', .6], [['d3', 1], 'plopp', .4], [['d3', 6], 'plopp', .4], [['e1', 2], 'schritt', .5], [['e1', 4], 'schritt', .5], [['k1', 2], 'stille', .5], [['k1', 'ende', .4], 'herz', .8],
  ],
};
