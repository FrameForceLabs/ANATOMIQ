// Folge 141 „Feuer und Wasser“. Aus skripte/141.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 15, "satz": "Du hast es angezündet.", "a": "Die Streichhölzer", "b": "Nur den Eimer"},
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b1", 0], 2.0, 0.6]], zeige: v => zaehler9(v, "%. Brand", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "stadt", "wer": "tom 250 laecheln vor haelt=eimer", "p": "haus 760 1460 1.1 ;  feuer 760 1240 1.3"}},
    {"s": "b", "ab": ["a1", 0], "raum": "nacht", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "stadt", "wer": "tom 420 laecheln vor haelt=eimer ;  lea 160 auf", "p": "haus 840 1460 .9 ;  feuer 840 1280 .9", "t7": ["a1", 7], "sagt": "200 Danke! @t7", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "tom 640 um laecheln reicht ;  lea 380 traenen", "p": "feuer 940 1560 .7", "t7": ["b1", 7], "sagt": "700 Ich_bin_ja_da. @t7", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "still", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "blau", "wer": "lea 330 auf reicht n14", "t5": ["b3", 5], "p": "pulli 640 940 1.1 #5E5240 ;  streichholz 700 1500 1.3 @t5", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "rosa", "t8": ["d1", 8], "wer": "tom 820 um streng vor !t8 ;  tom 700 um laecheln reicht @t8 ;  mira 300 traurig", "t4": ["d1", 4], "t11": ["d1", 11], "sagt": "740 Peinlich,/das_Kleid. @t4 !t8 ;  640 Komm_her. @t11"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "stadt", "wer": "lea 330 ernst haengt", "p": "haus 780 1460 1 ;  streichholz 420 1560 1"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "tom 540 laecheln", "p": "feuer 260 1300 .8 ;  eimer 820 1300 1.2 voll", "begriff": "TRAUMA BONDING", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "nacht", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "lea 420 ernst", "p": "streichholz 780 1150 1.8"}},
  ],
  klang: [
    [["h1", 3], "flackern", 0.5],
    [["h1", "ende", 0], "stille", 0.5],
    [["a1", 7], "plopp", 0.35],
    [["a1", 8], "giessen", 0.5],
    [["b1", 7], "plopp", 0.35],
    [["b3", 7], "stein", 0.5],
    [["b3", "ende", 0], "stille", 0.5],
    [["d1", 4], "plopp", 0.35],
    [["d1", 11], "plopp", 0.35],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
