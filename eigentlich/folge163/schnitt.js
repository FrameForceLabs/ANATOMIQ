// Folge 163 „Der Kuss an der Tür“. Aus skripte/163.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 35, "satz": "Siehst du mich noch?", "a": "Ich merke alles", "b": "Ich warte darauf"},
  faden: { stellen: [[null, 0], [["h1", 0], 4000.0, 0.05], [["a1", 0], 1.0, 0.6], [["b2", 0], 1000.0, 0.6], [["b3", 0], 3000.0, 0.6], [["b4", 0], 3999.0, 0.6]], zeige: v => zaehler9(v, "%. Kuss", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "warm", "wer": "anna 420 zu reicht laecheln", "p": "tuer 800 1500 1.05 offen", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "anna 440 zu laecheln reicht ;  ben 640 um zu laecheln reicht", "p": "herz 540 600 1", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "anna 400 um ernst tief ;  ben 660 um laecheln", "p": "tuer 960 1500 1 spalt ;  schluessel 200 1500 .7", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "still", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "blau", "wer": "ben 780 um traurig gesicht ;  anna 280 ernst handy", "p": "tischlein 460 1560 ;  tasse 460 1226", "t9": ["b3", 9], "sagt": "~760 Sag_was._Bitte. @t9", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "still", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "grau", "wer": "ben 700 geht traurig", "p": "tuer 960 1500 1.05 offen", "zz": 1}},
    {"s": "b", "ab": ["e1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "anna 280 auf ;  ben 800 um traurig", "p": "lampe 540 420"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "anna 260 ernst handy ;  ben 800 um geist traurig", "begriff": "HABITUATION", "tb": ["g1", 3]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "anna 360 laecheln ;  ben 720 um laecheln", "p": "fenster 540 620 .8"}},
  ],
  klang: [
    [["h1", "ende", 0], "stille", 0.5],
    [["a1", 2], "herz", 0.5],
    [["a1", 9], "zug", 0.4],
    [["b2", 6], "metall", 0.5],
    [["b3", 9], "plopp", 0.35],
    [["b4", 8], "schritt", 0.5],
    [["b4", "ende", 0], "tuerzu", 0.5],
    [["g1", 3], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
