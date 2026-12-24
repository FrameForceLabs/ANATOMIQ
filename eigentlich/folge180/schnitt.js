// Folge 180 „Zweiundvierzig Häuser“. Aus skripte/180.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["h1", 0], 42.0, 0.05], [["a1", 0], 1.0, 0.6], [["b1", 0], 10.0, 0.6], [["b2", 0], 20.0, 0.6], [["b3", 0], 42.0, 0.6], [["b5", 0], 42.0, 0.6]], zeige: v => zaehler9(v, "%. Haus", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "nacht", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "nacht", "p": "haus 760 1460 1.1 ;  haus 180 1460 .7 ;  auto 420 1560 .8 ben", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "garten", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "park", "wer": "ben 330 laecheln hoch", "p": "haus 780 1460 1 ;  leiter 960 1480 .7", "t6": ["a1", 6], "sagt": "~340 Das_nächste/ist_meins. @t6", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "blau", "wer": "ben 330 laecheln hoch", "p": "bett 760 1560 .8 ;  stern 780 640 .8 ;  wolke 640 700 .7", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "garten", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "park", "wer": "nina 780 um laecheln ;  ben 280 ernst", "p": "haus 960 1460 .7", "t8": ["b2", 8], "sagt": "300 In_der_Nähe. @t8", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "ben 280 alt laecheln reicht haelt=schluessel ;  lea 820 um laecheln reicht", "p": "lampe 550 420", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "ben 260 alt ernst", "p": "haus 760 1460 1.3 ;  laterne 90 1500", "zz": 1}},
    {"s": "b", "ab": ["b5", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "kindnina 860 um laecheln reicht haelt=teller", "p": "auto 380 1500 1.1 ben", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "nacht", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "anna 420 traurig sitzt", "p": "mond 820 520 1 ;  handygross 780 1050 .5 03:00"}},
    {"s": "b", "ab": ["d2", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "mama 860 um laecheln reicht ;  papa 200 sitzt laecheln s.9 ;  kindlea 420 laecheln", "p": "tisch 560 1560 ;  teller 560 1226 1.1 voll"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "stadt", "wer": "tom 200 geht s.9 ;  mira 420 geht s.9", "p": "auto 780 1560 .8 ben", "begriff": "UNGERECHTIGKEIT", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["e1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "kindnina 330 auf n16", "p": "schild 720 1540 1 Ben,_1998"}},
    {"s": "b", "ab": ["k1", 0], "raum": "abend", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "lea 280 laecheln reicht ;  ben 820 um alt laecheln sitzt", "p": "tisch 550 1560 ;  teller 550 1226 1.1 voll ;  lampe 550 420"}},
  ],
  klang: [
    [["h1", "ende", 0], "stille", 0.5],
    [["a1", 6], "plopp", 0.35],
    [["b2", 8], "plopp", 0.35],
    [["b3", "ende", 0], "metall", 0.5],
    [["b4", 5], "schalter", 0.5],
    [["b5", 3], "schlag", 0.3],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
