// Folge 119 „Das brave Kind“. Aus skripte/119.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["h1", 0], 1.0, 0.05], [["b1", 0], 100.0, 0.6], [["b2", 0], 500.0, 0.6], [["b3", 0], 900.0, 0.6]], zeige: v => zaehler9(v, "% × brav", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "warm", "wer": "mama 800 um laecheln ;  oma 960 um laecheln s.88 ;  kindanna 260 geist ernst", "t4": ["h1", 4], "sagt": "760 So_ein/braves_Kind! @t4", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "kindben 780 um auf hoch ;  mama 930 um sorge reicht ;  kindanna 260 ernst tief n14", "p": "ball 380 1600 ;  buch 480 1610 1", "t2": ["a1", 2], "sagt": "740 Aaah! @t2", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "abend", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "abend", "wer": "kindanna 300 laecheln ;  mama 800 um laecheln reicht", "t4": ["b1", 4], "sagt": "760 Du_machst/keine_Arbeit! @t4", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "abend", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "kindanna 260 ernst ruht ;  mama 860 ernst", "p": "tisch 640 1560", "vorn": "teller 560 1226 1 leer", "zz": 1}},
    {"s": "bett", "ab": ["b3", 0], "raum": "nacht", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "anna muede", "p": "teddy 900 1330 .8 ;  mond 820 560 .8", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "anna 280 sorge sitzt ;  jan 830 um ernst vor", "p": "lampe 550 420 ;  tisch 550 1560 ;  zettel 540 1130 .6 Menü", "t5": ["b4", 5], "sagt": "800 Und_Sie? @t5", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "abend", "wer": "tom 830 um laecheln reicht ;  anna 280 laecheln", "p": "koffer 560 1560 1", "t9": ["d1", 9], "sagt": "320 Mir_egal! @t9"}},
    {"s": "b", "ab": ["d2", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "rosa", "wer": "anna 330 laecheln", "p": "geschenk 760 1560 1.3 ;  frage 760 1180 1"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "grau", "wer": "kindanna 540 geist ernst", "begriff": "DAS BRAVE KIND", "tb": ["g1", 4]}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "anna 400 ernst ;  kindanna 740 um geist", "p": "mond 820 520 1"}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "anna 280 laecheln sitzt reicht", "p": "tisch 640 1560 ;  lampe 640 420", "vorn": "kuchen 640 1226 1.2 ;  teller 850 1226 .9 voll"}},
  ],
  klang: [
    [["h1", 4], "plopp", 0.35],
    [["a1", 2], "plopp", 0.35],
    [["b1", 4], "plopp", 0.35],
    [["b4", 5], "plopp", 0.35],
    [["d1", 9], "plopp", 0.35],
    [["g1", 4], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
