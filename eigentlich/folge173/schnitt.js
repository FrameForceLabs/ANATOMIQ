// Folge 173 „Die Kiste Später“. Aus skripte/173.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["h1", 0], 40.0, 0.05], [["a1", 0], 1.0, 0.6], [["b1", 0], 12.0, 0.6], [["b2", 0], 25.0, 0.6], [["b3", 0], 40.0, 0.6]], zeige: v => zaehler9(v, "% Sache~n", "FÜR SPÄTER", 170, 270) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "warm", "wer": "oma 280 ernst reicht n14", "t5": ["h1", 5], "p": "karton 720 1560 2 Später ;  kleid 720 960 1 @t5", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "nina 280 laecheln reicht", "p": "karton 720 1560 1.6 Später ;  kleid 560 1000 .9", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "nina 280 ernst reicht haelt=zettel", "p": "karton 720 1560 1.8 Später ;  schild 720 760 .7 Lissabon", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "abend", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "mama 280 ernst ;  oma 860 um muede sitzt", "p": "karton 540 1560 1.2 Später", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "oma 280 laecheln tief n16", "t7": ["b3", 7], "p": "karton 720 1560 2 Später ;  stern 720 1080 .8 @t7", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "oma 420 traurig", "t9": ["b4", 9], "p": "bild 780 640 1.6 ;  foto 780 640 .9 opa @t9", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "abend", "wer": "jan 780 um ernst handy ;  mira 280 traurig", "p": "koffer 540 1560 1"}},
    {"s": "b", "ab": ["d2", 0], "raum": "garten", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "gruen", "wer": "kindlea 420 laecheln reicht", "p": "stern 760 860 1.6 ;  buch 700 1500 1"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "nina 420 ernst", "p": "kalender 780 700 1.6 ?", "begriff": "AUFSCHIEBEN", "tb": ["g1", 0]}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "nina 280 ernst", "p": "karton 720 1560 2 Später"}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "nina 280 laecheln reicht", "p": "karton 760 1560 1.6 Später ;  kleid 560 1000 .95"}},
  ],
  klang: [
    [["h1", 5], "papier", 0.5],
    [["b3", 6], "knarren", 0.6],
    [["b4", "ende", 0], "stille", 0.5],
    [["g1", 0], "stempel", 0.45],
    [["k1", 6], "papier", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
