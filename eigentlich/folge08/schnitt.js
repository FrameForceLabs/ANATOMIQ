// Folge 8 „Die Schlange und die Säge“. faden = Kraft: erst der Schlange, dann des Pferds, dann deine (als Akku).
const FK = k => k > 60 ? '#6FD07A' : k > 25 ? '#FFC94A' : '#FF5A45';
const akku = (k, t, s) => { const f = FK(k), n = Math.max(0, Math.round(k)), o = kasten(330, 236, 380, 150, 34, '#120E14CC') + kasten(714, 280, 26, 62, 8, '#120E14') + (n > 1 ? kasten(346, 252, 348 * k / 100, 118, 22, f, 0) : '') + `<text x="520" y="342" ${mitte} font-size="88" font-weight="800" fill="#fff" stroke="#120E14" stroke-width="14" stroke-linejoin="round" paint-order="stroke" ${n < 26 && t % .5 < .2 ? 'opacity=".45"' : ''}>${n} %</text>` + `<text x="520" y="440" ${mitte} font-size="40" font-weight="800" letter-spacing="5" fill="#fff" stroke="#120E14" stroke-width="11" stroke-linejoin="round" paint-order="stroke">${s.wer || 'KRAFT'}</text>`; return s.tief ? gruppe(`translate(0,${s.tief})`, o) : o; };
const FA = { fabel: 1 };
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.7],
  faden: { stellen: [[null, 0], [['a1', 0], 100, .02], [['a2', 0], 97], [['b1', 1], 84], [['b1', 6], 72], [['b3', 1], 58, 1.2], [['b4', 0], 36, 2], [['b5', 0], 8, 2.2], [['b5', 'ende', .1], 0, .5], [['c1', 0], 100, .02], [['c1', 6], 80], [['c2', 0], 6, 2.4], [['c2', 8], 0, .3], [['d1', 0], 100, .02], [['d2', 0], 94], [['d3', 6], 80], [['d4', 0], 38, .8], [['d5', 0], 9, .8], [['d5', 5], 3, .6]], zeige: akku },
  beben: [[['h1', 10], 10], [['a1', 4], 16], [['b1', 1], 22], [['b3', 6], 16], [['b4', 2], 14], [['b4', 6], 16], [['b5', 2], 20], [['b5', 6], 26], [['c1', 5], 18], [['c1', 8], 14], [['c2', 8], 34], [['d2', 0], 14], [['d5', 5], 14], [['e1', 5], 24]],
  schnitt: [
    { ...FA, s: 'bank', raum: 'still', ohne: 1, kam: [[620, 1080, 1.3], [560, 1080, 1.2]], c: { tot: 1 } },
    { ...FA, ab: ['h1', 6], s: 'bank', raum: 'still', ohne: 1, kam: [[380, 1420, 1.55], [360, 1440, 1.75]], c: { tot: 1 } },
    { ...FA, ab: ['a1', 0], s: 'bank', raum: 'nacht', kam: [[560, 1160, 1.0], [560, 1220, 1.12]], c: { kriecht: ['a1', 0], ab: 160, ritzt: ['a1', 4] } },
    { ...FA, ab: ['a2', 0], s: 'bank', raum: 'nacht', kam: [[430, 1380, 1.5], [430, 1400, 1.6]], c: { kriecht: ['a1', 0], ab: 160, ritzt: ['a1', 4] } },
    { ...FA, ab: ['a2', 3], s: 'bank', raum: 'nacht', kam: [[400, 960, 1.05], [330, 760, 1.35]], c: { kriecht: ['a1', 0], ab: 160, ritzt: ['a1', 4], tuer: 1 } },
    { ...FA, ab: ['a3', 0], s: 'bank', raum: 'nacht', kam: [[500, 1160, 1.05], [360, 1340, 1.35]], c: { kriecht: ['a3', 0], ritzt: ['a1', 4], dreht: ['a3', 3] } },
    { ...FA, ab: ['b1', 0], s: 'bank', raum: 'nacht', kam: [[420, 1260, 1.4], [400, 1290, 1.65]], c: { dreht: ['b1', 0, -2], ritzt: ['a1', 4], beisst: ['b1', 1] } },
    { ...FA, ab: ['b2', 0], s: 'bank', raum: 'nacht', kam: [[640, 1180, 1.2], [560, 1190, 1.3]], c: { dreht: ['b1', 0, -2], ritzt: ['a1', 4], beisst: ['b1', 1] } },
    { ...FA, ab: ['b3', 0], s: 'bank', raum: 'nacht', kam: [[540, 1160, 1.05], [500, 1200, 1.2]], c: { wickelt: ['b3', 0, -.6] } },
    { ...FA, ab: ['b4', 0], s: 'bank', raum: 'still', kam: [[500, 1220, 1.4], [500, 1230, 1.6]], c: { wickelt: ['b3', 0], eng: ['b4', 1], dauer: 5 } },
    { ...FA, ab: ['b5', 0], s: 'bank', raum: 'still', kam: [[500, 1240, 1.75], [500, 1250, 2.05]], c: { wickelt: ['b3', 0], eng: ['b4', 1], dauer: 5 } },
    { ...FA, ab: ['b6', 0], s: 'bank', raum: 'still', kam: [[540, 1100, 1.12], [540, 1040, 1.0]], c: { tot: 1 } },
    { ...FA, ab: ['c1', 0], s: 'pferd', raum: 'wind', kam: [[560, 1200, 1.05], [600, 1220, 1.15]], c: { tritt: ['c1', 5] } },
    { ...FA, ab: ['c2', 0], s: 'pferd', raum: 'wind', kam: [[540, 1160, 1.12], [540, 1180, 1.25]], c: { rennt: 1, muede: ['c2', 1] } },
    { ...FA, ab: ['c2', 6], s: 'pferd', raum: 'wind', kam: [[540, 1200, 1.0], [540, 1260, 1.12]], c: { abend: 1, muede: ['c2', 1, -2], tritt: ['c2', 6, 9], bricht: ['c2', 8] } },
    { ...FA, ab: ['c3', 0], s: 'pferd', raum: 'wind', ohne: 1, kam: [[540, 960, 1.0], [540, 1000, 1.06]], c: { abend: 1, liegt: 1, dorn: ['c3', 1] } },
    { ab: ['d1', 0], s: 'handy', tief: 1180, raum: 'nacht', wer: 'DU', kam: [[540, 980, .98], [540, 1000, 1.06]], c: { uhr: '23:00', kommentar: ['d1', 5] } },
    { ab: ['d2', 0], s: 'handy', tief: 1150, raum: 'nacht', wer: 'DU', kam: [[540, 1010, 1.4], [540, 1000, 1.6]], c: { uhr: '23:00', kommentar: ['d1', 5, -2] } },
    { ab: ['d3', 0], s: 'bett', raum: 'nacht', wer: 'DU', kam: [[540, 900, 1.0], [520, 880, 1.06]], c: {} },
    { ab: ['d3', 5], s: 'handy', tief: 1230, raum: 'laptop', wer: 'DU', kam: [[540, 1080, 1.15], [560, 1120, 1.3]], c: { uhr: '23:04', kommentar: ['d1', 5, -2], antwort: ['d3', 6, -.4] } },
    { ab: ['d4', 0], s: 'handy', raum: 'nacht', wer: 'DU', kam: [[540, 960, 1.0], [540, 1000, 1.14]], c: { art: 'chat', uhr: '01:00' } },
    { ab: ['d5', 0], s: 'bett', raum: 'uhr', wer: 'DU', kam: [[540, 960, 1.0], [540, 960, 1.04]], c: { schlaeft: ['d5', 2], muede: 3 } },
    { ab: ['d5', 5], s: 'handy', raum: 'still', wer: 'DU', kam: [[540, 1040, 1.0], [540, 1100, 1.12]], c: { art: 'chat', uhr: '03:00', schlange: ['d5', 5] } },
    { ab: ['e1', 0], s: 'handy', raum: 'still', ohne: 1, kam: [[540, 1010, 1.2], [540, 1000, 1.5]], c: { uhr: '23:00', kommentar: ['d1', 5, -9] } },
    { ab: ['k1', 0], s: 'bank', raum: 'still', ohne: 1, kam: [[540, 1120, 1.02], [480, 1180, 1.25]], c: { griff: ['k1', 2] } },
  ],
  klang: [
    [['h1', 0], 'metall', .6], [['h1', 10], 'dunkel', .8], [['a1', 0], 'aermel', .7], [['a1', 4], 'schnitt', 1], [['a2', 1], 'tropfen', .9], [['a2', 3], 'knarren', .7], [['a3', 3], 'zisch', .8],
    [['b1', 1], 'metall', 1], [['b1', 1, .05], 'zisch', .8], [['b1', 6], 'tropfen', .8], [['b2', 4], 'metall', .5], [['b3', 1], 'aermel', .9], [['b3', 6], 'druck', 1], [['b4', 1], 'druck', 1], [['b4', 6], 'schnitt', .8], [['b5', 1], 'schnitt', .9], [['b5', 5], 'druck', 1.2], [['b5', 'ende', .1], 'stille', .9], [['b6', 5], 'tropfen', .9],
    [['c1', 5], 'schnitt', .9], [['c1', 7], 'galopp', 1], [['c2', 0], 'galopp', 1.1], [['c2', 3], 'galopp', 1.1], [['c2', 8], 'sturz', 1.2], [['c3', 1], 'plopp', .6], [['c3', 8], 'dunkel', .6],
    [['d1', 5], 'nachricht', .8], [['d2', 0], 'schlag', .7], [['d3', 5], 'tippen', .9], [['d3', 6, .3], 'senden', .8], [['d4', 0], 'nachricht', .6], [['d4', 2], 'nachricht', .6], [['d4', 4], 'nachricht', .6], [['d4', 6], 'nachricht', .6], [['d4', 8], 'nachricht', .6],
    [['d5', 0], 'ticken', .8], [['d5', 2], 'wisch', .8], [['d5', 5], 'druck', 1], [['d5', 7], 'zisch', .7], [['e1', 5], 'schnitt', 1.1], [['k1', 2, .3], 'metall', .7], [['k1', 'ende', .3], 'tropfen', 1],
  ],
};
