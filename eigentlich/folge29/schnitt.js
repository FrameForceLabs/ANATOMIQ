// Folge 29 „Das Krokodil ohne Zähne“. faden = Monat.
const mon = v => Math.round(v) < 1 ? '' : zahl('MONAT ' + Math.round(v), '', Math.round(v) >= 6 ? '#FF9A7A' : '#FFE27A', 130, 270);
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['b1', 0], 1, .05], [['b2', 0], 4, 2.4], [['b3', 0], 6, .3], [['c1', 0], 1, .05], [['c3', 0], 6, .8]], zeige: mon },
  beben: [[['a2', 0, .5], 26], [['b7', 'ende', .25], 26], [['c3', 7], 12]],
  schnitt: [
    { ...FA, s: 'maul', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [560, 1000, 1.06]], c: { gucker: 1 } },
    { ...FA, ab: ['h1', 5], s: 'hoehle', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [540, 990, 1.05]], c: { fisch: 1, maul: .5 } },
    { ...FA, ab: ['a1', 0], s: 'hoehle', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.03]], c: { faellt: ['a1', 1], zaehne: 1, schreck: 1 } },
    { ...FA, ab: ['a2', 0], s: 'hoehle', raum: 'kopf', ohne: 1, kam: [[560, 1100, 1.14], [640, 1160, 1.2]], c: { zaehne: 1, bricht: ['a2', 0, .5], maul: 1, schreck: 1 } },
    { ...FA, ab: ['a3', 0], s: 'hoehle', raum: 'kopf', ohne: 1, kam: [[540, 960, 1.0], [600, 1000, 1.05]], c: { sagt: ['a3', 0], boese: 1 } },
    { ...FA, ab: ['a3', 5], s: 'hoehle', raum: 'kopf', ohne: 1, kam: [[540, 1000, 1.05], [540, 1020, 1.08]], c: { rennt: 1, boese: 1 } },
    { ...FA, ab: ['b1', 0], s: 'maul', raum: 'kopf', kam: [[540, 960, 1.0], [600, 980, 1.08]], c: { gucker: 1 } },
    { ...FA, ab: ['b2', 0], s: 'hoehle', raum: 'kopf', kam: [[540, 1000, 1.05], [540, 1020, 1.1]], c: { fisch: 1, maul: .4 } },
    { ...FA, ab: ['b3', 0], s: 'hoehle', raum: 'still', kam: [[540, 960, 1.0], [600, 1010, 1.07]], c: { klein: 1 } },
    { ...FA, ab: ['b4', 0], s: 'hoehle', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [600, 980, 1.05]], c: { klein: 1, maul: .5, spricht: ['b4', 0] } },
    { ...FA, ab: ['b5', 0], s: 'hoehle', raum: 'still', ohne: 1, kam: [[540, 1000, 1.05], [540, 1040, 1.12]], c: { klein: 1, nickt: 1 } },
    { ...FA, ab: ['b6', 0], s: 'maul', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [580, 980, 1.08]], c: { auf: ['b6', 3], boese: 1 } },
    { ...FA, ab: ['b7', 0], s: 'maul', raum: 'still', ohne: 1, kam: [[580, 980, 1.08], [640, 1000, 1.2]], c: { waechst: ['b7', 0], boese: 1 } },
    { ...FA, ab: ['b7', 'ende', .35], s: 'leer', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.02]], c: {} },
    { ab: ['c1', 0], s: 'meeting', raum: 'buero', kam: [[540, 960, 1.0], [540, 940, 1.05]], c: {} },
    { ab: ['c2', 0], s: 'meeting', raum: 'buero', kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { nickt: ['c2', 5] } },
    { ab: ['c3', 0], s: 'meeting', raum: 'buero', kam: [[540, 960, 1.0], [540, 930, 1.06]], c: { spaeter: 1, gross: ['c3', 6] } },
    { ab: ['d1', 0], s: 'meeting', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { nickt: ['d1', 0], denkt: ['d1', 4] } },
    { ab: ['e1', 0], s: 'meeting', raum: 'still', ohne: 1, kam: [[540, 1000, 1.08], [540, 960, 1.0]], c: { denkt: 9 } },
    { ab: ['k1', 0], s: 'hoehle', raum: 'still', ohne: 1, kam: [[560, 1060, 1.1], [540, 1000, 1.0]], c: { frage: 1, maul: .8 } },
  ],
  klang: [
    [['h1', 0], 'knarren', .4], [['h1', 5], 'platsch', .6], [['a1', 1], 'sturz', .8], [['a2', 0, .5], 'knack', 1], [['a2', 0, .7], 'klirr', .7], [['a3', 0], 'plopp', .4], [['a3', 6], 'laufen', .7], [['b1', 0], 'tropfen', .6], [['b2', 0], 'platsch', .5], [['b2', 4], 'platsch', .5], [['b3', 5], 'boe', .4],
    [['b4', 0], 'plopp', .4], [['b4', 'ende', .1], 'tropfen', .8], [['b5', 0], 'seufzer', .4], [['b6', 3], 'knarren', .9], [['b7', 0], 'dunkel', .9], [['b7', 'ende', .25], 'schlag', 1], [['c1', 0], 'ticken', .4], [['c1', 5], 'schalter', .4], [['c2', 0], 'seufzer', .4], [['c3', 0], 'umblaettern', .6], [['c3', 6], 'knarren', .8],
    [['d1', 4], 'plopp', .4], [['d1', 4, .35], 'plopp', .4], [['d1', 4, .7], 'plopp', .4], [['e1', 0], 'herz', .5], [['k1', 'ende', .3], 'tropfen', .6],
  ],
};
