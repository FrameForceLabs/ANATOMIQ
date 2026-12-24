// Folge 162 „Drei ruhige Tage“. Aus skripte/162.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 23, "satz": "Die Ruhe macht mir Angst.", "a": "Ich halte Ruhe aus", "b": "Ich fange Streit an"},
  faden: { stellen: [[null, 0], [["h1", 0], 3.0, 0.05], [["b2", 0], 3.0, 0.6], [["b4", 1], 0.0, 0.6], [["k1", 4], 4.0, 0.6]], zeige: v => zaehler9(v, "Tag %", "OHNE STREIT", 170, 270) },
  schnitt: [
    {"s": "b", "raum": "abend", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "nina 280 laecheln sitzt ;  tom 820 um sorge sitzt gesicht", "p": "lampe 550 420 ;  tisch 550 1560 ;  kerze 550 1226", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "nacht", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "tom 420 sorge brust sitzt", "p": "wanduhr 780 640 1.1 9", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "tom 300 streng vor ;  nina 800 um ernst", "t2": ["b3", 2], "t8": ["b3", 8], "sagt": "320 Wer_war/der_Typ? @t2 !t8 ;  780 Welcher_Typ? @t8", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "tom 300 muede brust ;  nina 800 um traurig", "p": "blitz 550 640 1", "zz": 1}},
    {"s": "b", "ab": ["d2", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "kindtom 330 sorge ruht ;  papa 860 um schatten s1.1"}},
    {"s": "b", "ab": ["e1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "nina 280 laecheln ;  tom 820 um ernst", "p": "lampe 550 420"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "tom 420 sorge brust", "p": "herz 780 680 1.1 ;  frage 780 940 .8", "begriff": "GEWÖHNUNG", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "abend", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "nina 280 laecheln sitzt ;  tom 820 um laecheln sitzt", "p": "lampe 550 420 ;  tisch 550 1560 ;  kerze 550 1226", "zz": 1}},
  ],
  klang: [
    [["h1", 6], "ticken", 0.5],
    [["b2", 4], "stille", 0.5],
    [["b2", 7], "herz", 0.8],
    [["b3", 2], "plopp", 0.35],
    [["b3", 8], "plopp", 0.35],
    [["b4", 2], "donner", 0.5],
    [["d2", "ende", 0], "krach", 0.7],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
