// Folge 109 „Der Schlüssel“. Aus skripte/109.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b1", 0], 10.0, 0.6], [["b3", 0], 30.0, 0.6], [["b5", 0], 50.0, 0.6]], zeige: v => zaehler9(v, "Woche %", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "warm", "wer": "mira 280 laecheln ;  jan 820 um ernst reicht", "t5": ["h1", 5], "p": "schluessel 550 930 1.1 !t5 ;  zahnbuerste 550 960 1.1 @t5"}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "rosa", "wer": "mira 480 laecheln hoch", "p": "schluessel 740 760 1.2 ;  herz 280 640 .7", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "t6": ["b1", 6], "wer": "mira 250 laecheln geht >60@t6", "p": "sofa 680 1560 #7A8AB8 ;  buch 620 1230 1.2", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "still", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "blau", "wer": "mira 280 ernst reicht n14", "p": "tisch 700 1560 ;  tasche 720 1226 1.6 ;  buch 720 1000 1", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "abend", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "abend", "wer": "mira 280 ernst", "p": "schrank 760 1520 1.05 ;  bild 700 860 .7 ;  frage 760 1200 .8", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "mira 280 traurig reicht n16", "p": "schublade 740 1560 1.2 ;  foto 740 1230 .8 mira", "zz": 1}},
    {"s": "b", "ab": ["b5", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "mira 300 ernst ;  jan 850 um handy", "p": "tasche 560 1560 1.4 ;  tuer 1000 1500 1 zu", "zz": 1}},
    {"s": "bett", "ab": ["d1", 0], "raum": "nacht", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "mira ernst", "p": "koffer 900 1290 .7 ;  frage 760 560 .5"}},
    {"s": "b", "ab": ["d2", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "blau", "wer": "jan 300 ernst", "p": "tuer 770 1500 1.05 zu ;  schild 770 780 .55 Praktikant?"}},
    {"s": "b", "ab": ["g1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "mira 280 traurig reicht haelt=schluessel", "p": "tuer 780 1500 1.05 zu", "begriff": "FALSCHE NÄHE", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "stadt", "wer": "mira 330 traurig", "p": "haus 800 1460 .8 ;  tasche 520 1600 1"}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "mira 330 laecheln sitzt ruht ;  mama 840 um laecheln haelt=tasse reicht", "p": "lampe 560 440 ;  teddy 560 1570 .8"}},
  ],
  klang: [
    [["h1", 3], "metall", 0.5],
    [["h1", 6], "treffer", 0.4],
    [["b2", 4], "zettel", 0.5],
    [["b4", "ende", 0], "dunkel", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
