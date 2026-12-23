// Folge 9 „Der Kuckuck im Nest“. faden = Gewicht des Kükens in Gramm, danach dieselben Zahlen als Stunden am Telefon.
const wert = (v, t, s) => zahl(Math.round(v), s.wer || 'GRAMM', '#FFE27A', 180, 300);
const H = { wer: 'STUNDEN' };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 90], [['a2', 0], 3, .05], [['b1', 0], 8, 1], [['b2', 0], 18, 1.2], [['b3', 0], 30, .5], [['b4', 0], 60, .5], [['b5', 0], 90, .5], [['c1', 0], 3, .05], [['c2', 0], 30, .5], [['c3', 0], 60, .5], [['c4', 0], 90, .5], [['d1', 4], 91, .3]], zeige: wert },
  beben: [[['h1', 6], 16], [['a2', 1], 8], [['a3', 3], 12], [['a3', 7], 14], [['b1', 7], 12], [['b3', 0], 14], [['b4', 0], 18], [['b5', 0], 22], [['b6', 7], 14], [['c4', 0], 12], [['c5', 3], 18], [['e1', 7], 20]],
  schnitt: [
    { s: 'nest', raum: 'garten', ohne: 1, kam: [[540, 908, 1.06], [550, 893, 1.13]], c: { gramm: 90, mutter: 'ruecken' } },
    { ab: ['h1', 6], s: 'nest', raum: 'garten', ohne: 1, kam: [[600, 765, 1.6], [610, 760, 1.75]], c: { gramm: 90, mutter: 'ruecken', ruft: 1 } },
    { ab: ['a1', 0], s: 'nest', raum: 'garten', ohne: 1, kam: [[560, 1240, 1.25], [580, 1290, 1.7]], c: { eier: 3, fremd: 1, mutter: 'rand' } },
    { ab: ['a1', 6], s: 'nest', raum: 'garten', ohne: 1, kam: [[720, 1200, 1.5], [760, 1180, 1.6]], c: { eier: 3, fremd: 1, mutter: 'rand', schaut: 1 } },
    { ab: ['a2', 0], s: 'nest', raum: 'garten', kam: [[560, 1180, 1.6], [560, 1170, 1.75]], c: { eier: 3, fremd: 1, schluepft: ['a2', 1] } },
    { ab: ['a3', 0], s: 'nest', raum: 'still', kam: [[600, 1300, 1.3], [660, 1340, 1.2]], c: { eier: 3, gramm: 3, schiebt: ['a3', 1] } },
    { ab: ['b1', 0], s: 'nest', raum: 'garten', kam: [[560, 1100, 1.5], [560, 1090, 1.6]], c: { kind: 1, ruft: 1 } },
    { ab: ['b2', 0], s: 'nest', raum: 'garten', kam: [[620, 1010, 1.2], [620, 990, 1.12]], c: { kind: 1, ruft: 1, mutter: 'flug', tempo: 1.1 } },
    { ab: ['b3', 0], s: 'nest', raum: 'garten', kam: [[580, 960, 1.15], [580, 940, 1.2]], c: { kind: 1, mutter: 'rand', futter: 1 } },
    { ab: ['b4', 0], s: 'nest', raum: 'garten', kam: [[580, 880, 1.1], [580, 850, 1.13]], c: { kind: 1, mutter: 'flug', tempo: 1.3 } },
    { ab: ['b5', 0], s: 'nest', raum: 'garten', kam: [[540, 908, 1.06], [540, 893, 1.14]], c: { kind: 1, mutter: 'ruecken' } },
    { ab: ['b6', 0], s: 'hoert', raum: 'kopf', ohne: 1, kam: [[540, 1060, 1.0], [600, 1040, 1.12]] },
    { ab: ['b6', 5], s: 'hoert', raum: 'kopf', ohne: 1, kam: [[620, 1090, 1.3], [640, 1090, 1.45]], c: { zu: 1 } },
    { ...H, ab: ['c1', 0], s: 'leitung', raum: 'nacht', kam: [[540, 960, 1.0], [540, 950, 1.05]] },
    { ...H, ab: ['c2', 0], s: 'leitung', raum: 'nacht', kam: [[560, 945, 1.04], [540, 960, 1.0]], c: { du: 'muede' } },
    { ...H, ab: ['c3', 0], s: 'torte', raum: 'uhr', kam: [[540, 960, 1.0], [560, 1010, 1.1]] },
    { ...H, ab: ['c4', 0], s: 'leitung', raum: 'still', kam: [[500, 950, 1.0], [480, 945, 1.05]], c: { du: 'traurig', art: 'hoert' } },
    { ...H, ab: ['c5', 0], s: 'leitung', raum: 'still', kam: [[600, 940, 1.05], [560, 960, 1.0]], c: { du: 'traurig', art: 'eilig' } },
    { ...H, ab: ['d1', 0], s: 'klingelt', raum: 'nacht', kam: [[540, 900, 1.0], [560, 1000, 1.12]], c: { ran: ['d1', 6] } },
    { ab: ['e1', 0], s: 'menschnest', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.04]] },
    { ab: ['e1', 5], s: 'menschnest', raum: 'still', ohne: 1, kam: [[640, 1300, 1.2], [800, 1560, 1.75]] },
    { ab: ['k1', 0], s: 'menschnest', raum: 'garten', ohne: 1, kam: [[540, 930, 1.05], [540, 960, 1.0]], c: { frage: 1 } },
  ],
  klang: [
    [['h1', 0], 'fluegel', .8], [['h1', 6], 'dunkel', .7], [['a1', 0], 'vogel', .7], [['a1', 6], 'wisch', .5], [['a2', 1], 'knack', 1], [['a2', 3], 'vogel', .5], [['a3', 1], 'rollen', .8], [['a3', 1, .6], 'plopp', .7], [['a3', 1, 1.45], 'plopp', .7], [['a3', 1, 2.3], 'abbruch', .6], [['a3', 'ende', 0], 'stille', .9],
    [['b1', 0], 'zisch', .4], [['b2', 0], 'fluegel', 1], [['b3', 0], 'druck', .7], [['b4', 0], 'knarren', .9], [['b4', 2], 'fluegel', .8], [['b5', 0], 'druck', .9], [['b5', 3], 'fluegel', .7], [['b6', 0], 'herz', .9], [['b6', 5], 'stille', .8],
    [['c1', 0], 'vibkurz', .8], [['c2', 0], 'vibkurz', .8], [['c3', 0], 'umblaettern', .8], [['c3', 3], 'ticken', .6], [['c4', 0], 'dunkel', .6], [['c4', 4], 'seufzer', .7], [['c5', 5], 'piep', .8], [['c5', 'ende', .1], 'stille', .8],
    [['d1', 0], 'vibrieren', 1], [['d1', 6], 'plopp', .9], [['e1', 0], 'fluegel', .5], [['e1', 7], 'schlag', .8], [['k1', 0], 'herz', .7], [['k1', 'ende', .3], 'vogel', .6],
  ],
};
