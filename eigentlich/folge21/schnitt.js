// Folge 21 „Im All“. faden = Tage im All, danach dieselbe Art Zahl für die eigene Rückkehr nicht mehr nötig.
const tag = v => zahl(Math.max(1, Math.round(v)), 'TAG', Math.round(v) >= 222 ? '#FF9A7A' : '#FFE27A', 180, 290);
const FOLGE = {
  anzeige: { 'Neunzehnhunderteinundneunzig.': '1991.', 'Neunzehnhunderteinundneunzig': '1991', 'zweihundertzweiundzwanzig.': '222.', 'dreihundertelf.': '311.' }, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 1], [['a3', 0], 70, 1], [['a4', 0], 150, 1.8], [['b1', 0], 180, 1.2], [['b2', 0], 200, 1.2], [['b3', 0], 215, .8], [['b4', 0], 222, .4], [['b6', 0], 311, .7]], zeige: tag },
  beben: [[['a1', 1], 10], [['b4', 5], 18], [['b6', 2], 14]],
  schnitt: [
    { s: 'fenster', raum: 'laptop', ohne: 1, kam: [[540, 960, 1.0], [560, 930, 1.06]], c: { froh: 1 } },
    { ab: ['h1', 7], s: 'karte', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.04]], c: { los: ['h1', 8], name: 1 } },
    { ab: ['a1', 0], s: 'start', raum: 'strasse', ohne: 1, kam: [[540, 960, 1.0], [540, 960, 1.03]], c: { los: ['a1', 1] } },
    { ab: ['a2', 0], s: 'station', raum: 'kopf', kam: [[540, 960, 1.0], [540, 940, 1.08]], c: { er: 1 } },
    { ab: ['a3', 0], s: 'fenster', raum: 'laptop', kam: [[540, 960, 1.0], [520, 960, 1.04]], c: { funk: ['a3', 4] } },
    { ab: ['a4', 0], s: 'fenster', raum: 'laptop', kam: [[540, 960, 1.0], [540, 940, 1.03]], c: {} },
    { ab: ['a4', 6], s: 'station', raum: 'kopf', kam: [[540, 960, 1.0], [540, 960, 1.05]], c: { er: 1 } },
    { ab: ['b1', 0], s: 'unten', raum: 'buero', kam: [[540, 960, 1.0], [540, 970, 1.04]], c: { streit: ['b1', 4] } },
    { ab: ['b2', 0], s: 'fenster', raum: 'laptop', kam: [[540, 960, 1.0], [620, 920, 1.1]], c: {} },
    { ab: ['b3', 0], s: 'stadt', raum: 'wind', kam: [[540, 960, 1.0], [540, 940, 1.04]], c: { neu: ['b3', 4] } },
    { ab: ['b4', 0], s: 'karte', raum: 'still', kam: [[540, 960, 1.0], [540, 960, 1.06]], c: { los: ['b4', 4], name: 1 } },
    { ab: ['b5', 0], s: 'aermel', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1060, 1.12]] },
    { ab: ['b6', 0], s: 'landung', raum: 'wind', kam: [[540, 960, 1.0], [540, 970, 1.04]] },
    { ab: ['c1', 0], s: 'haustuer', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [520, 960, 1.03]] },
    { ab: ['c2', 0], s: 'haustuer', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [530, 960, 1.04]], c: { sagt: ['c2', 0] } },
    { ab: ['c3', 0], s: 'klingel', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.06]], c: { los: ['c3', 2] } },
    { ab: ['c3', 5], s: 'klingel', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.06]], c: { korb: 9 } },
    { ab: ['c4', 0], s: 'haustuer', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [580, 970, 1.06]], c: { heute: 1 } },
    { ab: ['e1', 0], s: 'haus', raum: 'garten', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { los: ['e1', 0] } },
    { ab: ['k1', 0], s: 'fenster', raum: 'still', ohne: 1, kam: [[580, 930, 1.08], [540, 960, 1.0]], c: { frage: 1 } },
  ],
  klang: [
    [['h1', 0], 'dunkel', .4], [['h1', 8], 'abbruch', .8], [['a1', 1], 'krach', .6], [['a1', 2], 'zisch', .8], [['a2', 0], 'dunkel', .4], [['a3', 4], 'flackern', .8], [['a4', 1], 'seufzer', .4], [['a4', 3], 'ticken', .5], [['b1', 1], 'zettel', .5], [['b1', 5], 'schlag', .5], [['b2', 3], 'dunkel', .3],
    [['b3', 0], 'metall', .4], [['b3', 5], 'sturz', .5], [['b4', 0], 'ticken', .4], [['b4', 4], 'krach', .7], [['b4', 'ende', .1], 'herz', .5], [['b5', 0], 'aermel', .7], [['b6', 2], 'sturz', .7], [['b6', 5], 'schritt', .7], [['b6', 'ende', 0], 'seufzer', .4],
    [['c1', 0], 'vogel', .6], [['c1', 5], 'rollen', .4], [['c2', 0], 'plopp', .4], [['c3', 2, .3], 'nachricht', .8], [['c3', 7], 'dunkel', .4], [['c4', 0], 'tuerauf', .6], [['c4', 'ende', 0], 'knarren', .4], [['c4', 'ende', .2], 'herz', .5], [['e1', 0], 'vogel', .5], [['e1', 5], 'wisch', .4], [['k1', 'ende', .3], 'nachricht', .3],
  ],
};
