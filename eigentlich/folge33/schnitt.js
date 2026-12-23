// Folge 33 „Der Tausendfüßler“.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  beben: [[['b2', 6], 16], [['c2', 9], 12]],
  schnitt: [
    { s: 'wald', raum: 'garten', kam: [[540, 960, 1.0], [520, 1300, 1.18]], c: { geht: 1, tanz: 1 } },
    { ab: ['h1', 4], s: 'wald', raum: 'garten', kam: [[540, 1200, 1.1], [540, 1150, 1.14]], c: { wirr: 1, gruebelt: 1 } },
    { ab: ['a1', 0], s: 'wald', raum: 'garten', kam: [[540, 960, 1.0], [520, 1200, 1.1]], c: { geht: 1, tanz: 1 } },
    { ab: ['a2', 0], s: 'wald', raum: 'garten', kam: [[600, 1300, 1.1], [620, 1300, 1.16]], c: { geht: 1, tanz: 1, auge: 'zu' } },
    { ab: ['a3', 0], s: 'wald', raum: 'garten', kam: [[540, 960, 1.0], [620, 1200, 1.08]], c: { geht: 1, frosch: ['a3', 0] } },
    { ab: ['a4', 0], s: 'wald', raum: 'still', kam: [[540, 960, 1.0], [560, 1040, 1.06]], c: { frosch: 9, sagt: ['a4', 0] } },
    { ab: ['b1', 0], s: 'wald', raum: 'still', kam: [[560, 1200, 1.02], [540, 1250, 1.1]], c: { frosch: 9, gruebelt: 1 } },
    { ab: ['b2', 0], s: 'wald', raum: 'still', kam: [[560, 1300, 1.08], [590, 1320, 1.14]], c: { geht: 1, zaehlt: ['b2', 0], stolpert: ['b2', 6], x: 500 } },
    { ab: ['b3', 0], s: 'wald', raum: 'wind', kam: [[540, 1100, 1.02], [520, 1250, 1.12]], c: { geht: 1, wirr: .55, zahlen: 1, frosch: 9 } },
    { ab: ['b3', 5], s: 'kopf', raum: 'kopf', kam: [[540, 960, 1.0], [540, 1080, 1.12]], c: { knoten: 1 } },
    { ab: ['b4', 0], s: 'kopf', raum: 'kopf', kam: [[540, 1150, 1.2], [540, 1200, 1.45]], c: {} },
    { ab: ['b4', 4], s: 'wald', raum: 'still', kam: [[540, 960, 1.0], [520, 1300, 1.16]], c: { wirr: 1, abend: 1, frosch: 9 } },
    { ab: ['d1', 0], s: 'name', raum: 'nacht', kam: [[540, 960, 1.0], [540, 940, 1.06]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'tippen', raum: 'nacht', kam: [[540, 960, 1.0], [540, 900, 1.12]], c: { los: ['c1', 0], weg: ['c1', 10] } },
    { ab: ['c2', 0], s: 'rad', raum: 'garten', kam: [[540, 960, 1.0], [520, 1100, 1.08]], c: { ruf: ['c2', 9] } },
    { ab: ['c3', 0], s: 'bett', raum: 'nacht', kam: [[540, 960, 1.0], [470, 1100, 1.16]], c: { los: ['c3', 0] } },
    { ab: ['e1', 0], s: 'schluss', raum: 'still', kam: [[540, 960, 1.0], [540, 1100, 1.08]], c: {} },
    { ab: ['k1', 0], s: 'schluss', raum: 'still', kam: [[540, 1100, 1.08], [560, 1150, 1.12]], c: { geht: ['k1', 1] } },
  ],
  klang: [
    [['h1', 0], 'laufen', .5], [['h1', 4], 'dunkel', .5], [['h1', 'ende', 0], 'knarren', .5], [['a1', 1], 'laufen', .6], [['a2', 0], 'ticken', .5], [['a3', 0], 'sprung', .7], [['a3', 3], 'platsch', .4], [['a4', 0], 'plopp', .5], [['a4', 'ende', .1], 'stille', .6], [['b1', 2], 'plopp', .3], [['b1', 4], 'plopp', .35], [['b2', 1], 'zaehlen', .7], [['b2', 6], 'sturz', .5], [['b3', 1], 'zaehlen', .5], [['b3', 5], 'knack', .6], [['b4', 2], 'ticken', .6], [['b4', 4], 'stille', .8], [['b4', 'ende', .05], 'vogel', .4],
    [['d1', 0], 'wisch', .4], [['d1', 2], 'stempel', .6], [['c1', 1], 'tippen', .7], [['c1', 10], 'loeschen', .8], [['c2', 4], 'rollen', .5], [['c2', 9], 'bremse', .6], [['c3', 2], 'ticken', .6], [['c3', 7], 'herz', .7], [['e1', 0], 'vogel', .3], [['e1', 'ende', .05], 'stille', .4], [['k1', 1], 'laufen', .5], [['k1', 'ende', .3], 'herz', .6],
  ],
};
