// Folge 139 „Der Anruf“. Aus skripte/139.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 12, "satz": "Papa, es tut mir leid.", "a": "Ich rufe zuerst an", "b": "Ich warte auf ihn"},
  faden: { stellen: [[null, 0], [["h1", 0], 11.0, 0.05], [["a1", 0], 1.0, 0.6], [["b2", 0], 6.0, 0.6], [["b3", 0], 9.0, 0.6], [["b4", 0], 11.0, 0.6]], zeige: v => zaehler9(v, "Monat %", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "nacht", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "nacht", "wer": "nina 330 sorge handy", "p": "handygross 780 1150 .8 Papa/📞", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "nina 420 ernst haengt", "p": "tischlein 780 1560 ;  handygross 780 1130 .35 Papa", "t6": ["a1", 6], "sagt": "~420 Morgen. @t6", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "nina 330 traurig handy sitzt", "p": "nachtfenster 780 620", "t5": ["b2", 5], "sagt": "~340 Was_sag/ich_denn? @t5", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "abend", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "papa 420 alt ernst sitzt", "p": "tischlein 780 1560 ;  handygross 780 1130 .35 laut ;  lampe 700 420", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "papa 260 alt traurig sitzt ;  nina 830 um traurig sitzt", "p": "mond 540 520 1", "t4": ["b4", 4], "sagt": "~300 Morgen. @t4 ;  ~790 Morgen. @t4", "zz": 1}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "nina 420 traurig handy n14", "p": "wanduhr 780 640 1.3 11"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "nina 300 sorge ernst ;  papa 800 um schatten s1.2", "begriff": "VERMEIDUNG", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "abend", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "nina 270 ernst ohr ;  papa 830 um alt laecheln ohr", "p": "lampe 550 420"}},
  ],
  klang: [
    [["h1", "ende", 0], "stille", 0.5],
    [["a1", 6], "plopp", 0.35],
    [["b2", 5], "plopp", 0.35],
    [["b4", 4], "plopp", 0.35],
    [["b4", 4], "plopp", 0.35],
    [["e1", 8], "ticken", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", 5], "vibrieren", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
