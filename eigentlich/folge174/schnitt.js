// Folge 174 „Die goldenen Stäbe“. Aus skripte/174.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["h1", 0], 3.0, 0.05], [["a1", 0], 0.0, 0.6], [["b1", 0], 1.0, 0.6], [["b2", 0], 2.0, 0.6], [["b3", 0], 3.0, 0.6]], zeige: v => zaehler9(v, "%. Aufstieg", "", 150, 310) },
  schnitt: [
    {"s": "b", "raum": "abend", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "tom 480 laecheln hoch", "p": "kaefig 540 1700 1.3 ;  krone 480 590 .5 ;  stern 860 1300 .7", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "tom 480 laecheln s.8 sitzt", "p": "kaefig 540 1660 .85 offen ;  tisch 700 1560 .5", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "blau", "wer": "chef 860 um laecheln reicht ;  tom 420 laecheln reicht haelt=geld", "p": "kaefig 380 1660 .95 offen ;  wanduhr 860 620 .8 7", "zz": 1}},
    {"s": "bett", "ab": ["b2", 0], "raum": "nacht", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "tom ernst", "p": "auto 800 640 .3 ;  handygross 760 860 .3 47/neu", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "still", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "grau", "wer": "tom 420 ernst", "p": "tuer 800 1500 1.1 zu ;  schild 800 760 .7 Chef", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "tom 330 traurig", "p": "fenster 780 700 1.8", "t7": ["b4", 7], "sagt": "780 ♪_♫ @t7", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "garten", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "park", "p": "haus 360 1440 1.3 ;  teich 780 1560 .7 1"}},
    {"s": "b", "ab": ["d2", 0], "raum": "abend", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "papa 800 um ernst reicht ;  kindben 300 traurig", "p": "zettel 540 1140 .9 2"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "tom 480 sorge ernst", "p": "kaefig 540 1700 1.3 ;  muenzen 820 1660 1 7", "begriff": "STATUSFALLE", "tb": ["g1", 3]}},
    {"s": "b", "ab": ["e1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "tom 480 traurig vor", "p": "kaefig 540 1700 1.3"}},
    {"s": "b", "ab": ["k1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "stadt", "wer": "tom 420 ernst haengt", "p": "mond 820 500 .9 ;  laterne 960 1500"}},
  ],
  klang: [
    [["h1", 8], "metall", 0.5],
    [["b2", 7], "vibrieren", 0.5],
    [["b3", 7], "tuerzu", 0.5],
    [["b4", 7], "plopp", 0.35],
    [["b4", 8], "vogel", 0.5],
    [["g1", 3], "stempel", 0.45],
    [["g1", 5], "klirr", 0.4],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
