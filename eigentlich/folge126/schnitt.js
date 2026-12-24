// Folge 126 „Es ist okay“. Aus skripte/126.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 9, "satz": "Das hat mir weh getan.", "a": "Ist okay", "b": "Das tut weh"},
  faden: { stellen: [[null, 0], [["h1", 0], 365.0, 0.05], [["a1", 0], 1.0, 0.6], [["b1", 0], 100.0, 0.6], [["b3", 0], 300.0, 0.6]], zeige: v => zaehler9(v, "% × okay", "", 160, 310) },
  schnitt: [
    {"s": "bett", "raum": "still", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "grau", "wer": "mira muede", "p": "kalender 760 620 1.1 365", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "mira 280 laecheln ;  jan 830 um ernst gesicht", "p": "tischlein 550 1560 ;  kerze 510 1226 ;  blume 590 1226 .8", "t6": ["a1", 6], "sagt": "300 Ist_okay. @t6", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "mira 230 laecheln ;  nina 660 um laecheln vor ;  tom 900 um laecheln", "p": "lampe 540 420", "t8": ["b1", 8], "sagt": "260 Ist_okay. @t8", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "still", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "blau", "wer": "mira 300 muede ruht ;  chef 830 um ernst reicht", "t7": ["b3", 7], "p": "zettel 560 1050 .7 o._B. @t7", "sagt": "780 Alles_normal. @t7", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "still", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "blau", "wer": "mira 300 traurig ruht ;  chef 830 um ernst", "t8": ["b4", 8], "sagt": "330 Keiner. @t8", "zz": 1}},
    {"s": "b", "ab": ["e1", 0], "raum": "still", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "mira 420 traurig", "p": "wort 780 700 .8 okay"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "mira 420 ernst brust", "p": "herzgrau 760 640 1.1 ;  blitz 760 640 .8", "begriff": "UNTERDRÜCKEN", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "mira 300 ernst ;  jan 830 um ernst", "p": "lampe 560 420 ;  tischlein 560 1560 ;  tasse 560 1226"}},
  ],
  klang: [
    [["h1", "ende", 0], "stille", 0.5],
    [["a1", 6], "plopp", 0.35],
    [["b1", 8], "plopp", 0.35],
    [["b3", 7], "plopp", 0.35],
    [["b4", 8], "plopp", 0.35],
    [["b4", "ende", 0], "stille", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
