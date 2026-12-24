// Folge 191 „Ab Montag“. Aus skripte/191.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["h1", 0], 2000.0, 0.05], [["a1", 0], 1.0, 0.6], [["b1", 0], 2.0, 0.6], [["b2", 0], 100.0, 0.6], [["b3", 0], 1000.0, 0.6], [["b4", 0], 2000.0, 0.6]], zeige: v => zaehler9(v, "%. Montag", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "abend", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "opa 330 ernst sitzt", "p": "kalender 780 700 1.7 So", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "tom 330 laecheln hoch", "p": "schuh 780 1560 1.4 ;  kalender 780 700 1.4 Mo ;  stern 940 1340 .5", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "tom 330 ernst", "p": "fenster 780 660 1.2 ;  schuh 780 1560 1.2 ;  regen", "t7": ["b1", 7], "sagt": "~340 Nächsten/Montag. @t7", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "wohnzimmer", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "tom 330 muede", "p": "schuh 780 1560 1.2 ;  kalender 620 700 .62 Mo ;  kalender 780 700 .62 Mo ;  kalender 940 700 .62 Mo", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "abend", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "abend", "wer": "tom 280 laecheln ;  ben 820 um ernst", "p": "lampe 550 420", "t2": ["b3", 2], "sagt": "300 Ab_Montag! @t2", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "opa 330 traurig tief n16", "t8": ["b4", 8], "p": "schuh 740 1560 1.5 ;  krumen9 760 1600 1 @t8", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "stadt", "wer": "sam 280 traurig haelt=blume reicht ;  anna 700 geht laecheln ;  jan 880 geht laecheln", "p": "mond 840 480 .8"}},
    {"s": "b", "ab": ["d2", 0], "raum": "garten", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "herbst", "wer": "nina 280 ernst", "p": "baum 760 1500 1.5 ;  karton 540 1580 .8 Holz"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "tom 420 muede", "p": "kalender 780 720 1.6 Mo", "begriff": "AUFSCHIEBEN", "tb": ["g1", 3]}},
    {"s": "b", "ab": ["e1", 0], "raum": "still", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "tom 420 ernst haengt", "p": "schuh 780 1560 1.3"}},
    {"s": "b", "ab": ["k1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "stadt", "wer": "opa 420 laecheln geht", "p": "mond 830 480 .9 ;  laterne 960 1500"}},
  ],
  klang: [
    [["h1", 9], "ticken", 0.5],
    [["b1", 7], "plopp", 0.35],
    [["b3", 2], "plopp", 0.35],
    [["b4", 8], "riss", 0.4],
    [["b4", "ende", 0], "stille", 0.5],
    [["g1", 3], "stempel", 0.45],
    [["k1", 2], "schritt", 0.5],
    [["k1", 5], "schritt", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
