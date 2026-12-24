// Folge 188 „Sorry fürs Weinen“. Aus skripte/188.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 28, "satz": "Ich darf auch weinen.", "a": "Ich sage es zu oft", "b": "Ich sage es nie"},
  faden: { stellen: [[null, 0], [["h1", 0], 23.0, 0.05], [["a1", 0], 1.0, 0.6], [["b3", 0], 22.0, 0.6], [["b4", 0], 23.0, 0.6]], zeige: v => zaehler9(v, "% × Sorry", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "warm", "wer": "mira 420 sorge n12", "p": "stuhl 760 1560 1.1", "t6": ["h1", 6], "sagt": "440 Sorry! @t6", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "strasse", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "strasse", "wer": "mira 330 sorge ;  tom 720 ernst", "t11": ["a1", 11], "sagt": "340 Sorry! @t11", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "abend", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "abend", "wer": "mira 280 traenen reicht sitzt ;  nina 830 um traurig sitzt", "p": "tisch 550 1560 ;  tasse 640 1226", "t8": ["b3", 8], "sagt": "300 Sorry_… @t8", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "abend", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "mira 280 traenen auf sitzt ;  nina 830 um traurig reicht sitzt", "p": "tisch 550 1560 ;  tasse 640 1226", "t3": ["b4", 3], "sagt": "780 Wofür_denn? @t3", "zz": 1}},
    {"s": "bett", "ab": ["d1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "mira sorge", "p": "mond 800 560 1", "t4": ["d1", 4], "sagt": "440 Sorry_… @t4"}},
    {"s": "b", "ab": ["e1", 0], "raum": "still", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "mira 420 traurig s.8 haengt", "p": "tuer 800 1500 1.05 spalt"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "mira 420 traurig ruht", "p": "herz 780 660 1.1 ;  wort 780 840 .6 Sorry", "begriff": "SELBSTZWEIFEL", "tb": ["g1", 3]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "mira 420 laecheln auf", "p": "fenster 780 620 .9"}},
  ],
  klang: [
    [["h1", 1], "schlag", 0.4],
    [["h1", 6], "plopp", 0.35],
    [["a1", 11], "plopp", 0.35],
    [["b3", 8], "plopp", 0.35],
    [["b4", 3], "plopp", 0.35],
    [["b4", "ende", 0], "stille", 0.5],
    [["d1", 4], "plopp", 0.35],
    [["g1", 3], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
