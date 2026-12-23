// Folge 26 „Elf Tage Luft“. faden = Tage in der Luft.
const tag = v => Math.round(v) < 1 ? '' : zahl(Math.round(v), Math.round(v) === 1 ? 'TAG IN DER LUFT' : 'TAGE IN DER LUFT', Math.round(v) >= 11 ? '#8AF0A0' : '#FFE27A', 180, 290);
const FOLGE = {
  anzeige: { 'Dreizehntausendfünfhundert': '13.500' }, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .05], [['b2', 0], 4, .6], [['b3', 0], 8, .8], [['b4', 0], 11, .6]], zeige: tag },
  beben: [[['b3', 'ende', -.2], 12], [['b4', 2], 10]],
  schnitt: [
    { s: 'watt', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [480, 1080, 1.12]], c: { dick: .8, magen2: 0, schrumpft: ['h1', 1] } },
    { ab: ['h1', 5], s: 'flug', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [540, 970, 1.05]], c: { dick: .8 } },
    { ab: ['a1', 0], s: 'watt', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [540, 1010, 1.06]], c: { dick: .15, dick2: 1, frisst: ['a1', 3] } },
    { ab: ['a2', 0], s: 'watt', raum: 'still', ohne: 1, kam: [[540, 1040, 1.08], [500, 1100, 1.22]], c: { dick: 1, magen2: 0, schrumpft: ['a2', 1] } },
    { ab: ['a3', 0], s: 'kueste', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [560, 960, 1.05]] },
    { ab: ['b1', 0], s: 'flug', raum: 'wind', kam: [[540, 960, 1.0], [540, 970, 1.04]], c: { dick: .8 } },
    { ab: ['b2', 0], s: 'karte', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.03]], c: { los: ['b2', 0, -.8], dauer: 9 } },
    { ab: ['b2', 4], s: 'flug', raum: 'nacht', kam: [[540, 960, 1.0], [540, 970, 1.04]], c: { nacht: 1, dick: .5 } },
    { ab: ['b3', 0], s: 'flug', raum: 'sturm', kam: [[540, 960, 1.0], [520, 1010, 1.08]], c: { sturm: 1, dick: .25, muede: 1, tief: ['b3', 2] } },
    { ab: ['b4', 0], s: 'watt', raum: 'see', kam: [[540, 960, 1.0], [540, 990, 1.05]], c: { dick: 0, warm: 1, schaut: 1 } },
    { ab: ['b4', 3], s: 'karte', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.03]], c: { los: ['b4', 2], dauer: 1.6 } },
    { ab: ['b5', 0], s: 'watt', raum: 'still', ohne: 1, kam: [[540, 1040, 1.08], [500, 1080, 1.16]], c: { dick: 0, warm: 1, schaut: 1 } },
    { ab: ['b6', 0], s: 'watt', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { dick: 0, dick2: .6, warm: 1, frisst: ['b6', 1] } },
    { ab: ['c1', 0], s: 'strand', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [520, 960, 1.04]], c: { packt: ['c1', 0, 99], vogel: 1 } },
    { ab: ['c2', 0], s: 'strand', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [560, 980, 1.05]], c: { packt: ['c2', 2] } },
    { ab: ['c3', 0], s: 'strand', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [520, 980, 1.05]], c: { zieht: 1, schweiss: 1 } },
    { ab: ['e1', 0], s: 'strand', raum: 'see', ohne: 1, kam: [[540, 960, 1.0], [480, 940, 1.06]], c: { leicht: ['e1', 6], vogel: 1 } },
    { ab: ['k1', 0], s: 'watt', raum: 'see', ohne: 1, kam: [[540, 980, 1.08], [540, 960, 1.0]], c: { frage: 1, dick: .3, schaut: 1 } },
  ],
  klang: [
    [['h1', 1], 'druck', .5], [['h1', 5], 'fluegel', .8], [['a1', 1], 'vogel', .5], [['a1', 4], 'tippenkurz', .4], [['a1', 7], 'blubb', .5], [['a2', 1], 'druck', .6], [['a2', 5], 'plopp', .5], [['a3', 2], 'platsch', .5], [['b1', 0], 'fluegel', .8], [['b1', 4], 'fluegel', .8], [['b2', 0], 'fluegel', .5], [['b2', 6], 'fluegel', .6],
    [['b3', 0], 'donner', .8], [['b3', 3], 'fluegel', .7], [['b3', 'ende', 0], 'platsch', .6], [['b4', 2], 'plopp', .6], [['b4', 3], 'zaehlen', .5], [['b5', 0], 'seufzer', .5], [['b5', 'ende', .1], 'herz', .7], [['b6', 1], 'tippenkurz', .4], [['b6', 5], 'blubb', .5],
    [['c1', 0], 'vogel', .4], [['c2', 2], 'treffer', .6], [['c2', 4], 'treffer', .6], [['c2', 6], 'treffer', .6], [['c2', 8], 'treffer', .5], [['c3', 0], 'druck', .6], [['c3', 'ende', 0], 'seufzer', .5], [['e1', 6], 'wisch', .7], [['e1', 'ende', 0], 'fluegel', .6], [['k1', 'ende', .3], 'fluegel', .5],
  ],
};
