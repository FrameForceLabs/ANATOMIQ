// Folge 124 „Das kleinere Stück“. Aus skripte/124.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b1", 0], 3.0, 0.6], [["b2", 0], 5.0, 0.6], [["b3", 0], 6.0, 0.6]], zeige: v => zaehler9(v, "Jahr %", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "rosa", "wer": "anna 280 laecheln sitzt ruht", "t5": ["h1", 5], "p": "tisch 640 1560 ;  teller 640 1226 1.3 ;  kuchen 640 1220 1.3 !t5 ;  kuchen 640 1220 .5 @t5", "t9": ["h1", 9], "sagt": "300 Danke! @t9"}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "anna 260 laecheln ;  ben 840 um laecheln reicht", "p": "tischlein 550 1560 ;  kuchen 550 1226 1.2", "t8": ["a1", 8], "sagt": "300 Nimm_meins! @t8", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "anna 220 ernst reicht", "p": "tisch 660 1560 ;  kuchen 460 1226 .5 ;  kuchen 640 1226 1.1 ;  kuchen 840 1226 1.1", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "abend", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "anna 300 laecheln n16 ;  ben 860 um laecheln", "p": "teller 560 1600 1.2 ;  kuchen 560 1600 .7", "t8": ["b2", 8], "sagt": "320 Macht_nichts! @t8", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "abend", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "abend", "wer": "anna 280 laecheln sitzt ruht", "p": "tisch 640 1560 ;  teller 640 1226 1.3 ;  muenzen 640 1218 .2 1", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "anna 420 ernst sorge sitzt ruht", "p": "tisch 760 1560", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "abend", "wer": "kindanna 300 laecheln ;  papa 820 um ernst hueft", "p": "tuer 1010 1500 1 zu"}},
    {"s": "bett", "ab": ["d2", 0], "raum": "nacht", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "anna muede", "p": "wort 760 660 .6 Rutsch_ruhig!"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "grau", "wer": "anna 300 laecheln ;  papa 840 um schatten", "begriff": "FAWN RESPONSE", "tb": ["g1", 3]}},
    {"s": "b", "ab": ["e1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "rosa", "wer": "anna 420 ernst haengt", "p": "tischlein 760 1560 ;  kuchen 760 1226 1.6"}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "anna 280 laecheln reicht", "p": "tisch 640 1560 ;  lampe 640 420 ;  teller 640 1226 1.5 ;  kuchen 640 1222 1.7"}},
  ],
  klang: [
    [["h1", 5], "plopp", 0.5],
    [["h1", 9], "plopp", 0.35],
    [["a1", 8], "plopp", 0.35],
    [["b1", 3], "schnitt", 0.5],
    [["b2", 8], "plopp", 0.35],
    [["b2", 9], "platsch", 0.5],
    [["b4", 4], "vibkurz", 0.4],
    [["g1", 3], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
