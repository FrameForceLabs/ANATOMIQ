// Folge 38 „Die Python im Bett“.
const platz = v => v > 99.5 ? '' : zahl(Math.round(v) + ' %', 'DEIN PLATZ', v > 60 ? '#8BE08A' : v > 30 ? '#FFB45A' : '#FF7A6A', 170, 310);
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 100], [['b3', 0], 80, .5], [['b4', 1], 50, .6], [['b5', 1], 20, .6]], zeige: platz },
  beben: [[['b1', 7], 20]],
  schnitt: [
    { s: 'bett', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [560, 900, 1.12]], c: { streckt: ['h1', 1] } },
    { ab: ['h1', 6], s: 'bett', raum: 'nacht', ohne: 1, kam: [[600, 760, 1.3], [620, 740, 1.42]], c: { streckt: ['h1', 0], schaut: 1, rot: 1 } },
    { ab: ['a1', 0], s: 'bett', raum: 'nacht', ohne: 1, kam: [[540, 1000, 1.0], [540, 940, 1.08]], c: { laechelt: 1 } },
    { ab: ['a2', 0], s: 'bett', raum: 'nacht', ohne: 1, kam: [[560, 960, 1.05], [580, 960, 1.12]], c: { streckt: ['a2', 6], laechelt: 1 } },
    { ab: ['a3', 0], s: 'arzt', raum: 'praxis', ohne: 1, kam: [[540, 960, 1.0], [580, 1000, 1.06]], c: { sagt: ['a3', 4] } },
    { ab: ['b1', 0], s: 'erfunden', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 980, 1.05]], c: { stempel: ['b1', 7] } },
    { ab: ['b2', 0], s: 'erfunden', raum: 'still', ohne: 1, kam: [[540, 980, 1.05], [540, 1000, 1.1]], c: { stempel: 9 } },
    { ab: ['b2', 3], s: 'eng', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.04]], c: { n: 0, eng: 0 } },
    { ab: ['b3', 0], s: 'eng', raum: 'abend', kam: [[540, 960, 1.0], [540, 1000, 1.04]], c: { n: 0, eng: 0, mehr: ['b3', 2], sagt: ['b3', 5], zeile: 'Gut|angekommen?' } },
    { ab: ['b4', 0], s: 'eng', raum: 'abend', kam: [[540, 960, 1.0], [540, 1000, 1.05]], c: { n: 1, eng: .1, engB: .45, mehr: ['b4', 1], sagt: ['b4', 3], zeile: 'Wer ist|noch da?' } },
    { ab: ['b5', 0], s: 'eng', raum: 'nacht', kam: [[540, 960, 1.0], [540, 1000, 1.06]], c: { n: 2, eng: .45, engB: .85, mehr: ['b5', 1], sagt: ['b5', 3], zeile: 'Bleib lieber|bei mir.', dunkel: 1 } },
    { ab: ['d1', 0], s: 'name', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.05]], c: { name: ['d1', 2] } },
    { ab: ['c1', 0], s: 'gruppe', raum: 'nacht', ohne: 1, kam: [[540, 960, 1.0], [540, 940, 1.06]], c: { los: ['c1', 0] } },
    { ab: ['c2', 0], s: 'kind', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [560, 1020, 1.06]], c: { sagt: ['c2', 4] } },
    { ab: ['c3', 0], s: 'erlaubnis', raum: 'wohnzimmer', ohne: 1, kam: [[540, 960, 1.0], [480, 1020, 1.06]], c: { fragt: ['c3', 1] } },
    { ab: ['e1', 0], s: 'eng', raum: 'still', ohne: 1, kam: [[540, 960, 1.0], [540, 1040, 1.08]], c: { n: 3, eng: .8, dunkel: 1 } },
    { ab: ['k1', 0], s: 'eng', raum: 'still', ohne: 1, kam: [[540, 1040, 1.08], [540, 1160, 1.14]], c: { n: 3, eng: .92, dunkel: 1, klein: ['k1', 1] } },
  ],
  klang: [
    [['h1', 1], 'aermel', .7], [['h1', 6], 'zisch', .7], [['a1', 1], 'aermel', .5], [['a2', 6], 'aermel', .7], [['a3', 0], 'tuerauf', .4], [['a3', 4], 'plopp', .4], [['a3', 'ende', .05], 'dunkel', .7], [['b1', 0], 'papier', .6], [['b1', 7], 'stempel', 1], [['b2', 3], 'dunkel', .5], [['b3', 2], 'aermel', .6], [['b3', 5], 'nachricht', .4], [['b4', 1], 'aermel', .7], [['b4', 3], 'nachricht', .4], [['b5', 1], 'aermel', .9], [['b5', 1], 'druck', .5], [['b5', 'ende', 0], 'herz', .7],
    [['d1', 2], 'stempel', .6], [['d1', 10], 'druck', .5], [['c1', 0], 'nachricht', .4], [['c1', 'ende', 0], 'stille', .5], [['c2', 4], 'plopp', .4], [['c3', 1], 'plopp', .4], [['e1', 4], 'herz', .6], [['k1', 1], 'druck', .6], [['k1', 'ende', .3], 'herz', .7],
  ],
};
