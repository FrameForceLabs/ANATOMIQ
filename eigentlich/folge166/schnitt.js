// Folge 166 „Der Stein im Schuh“. Aus skripte/166.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 33, "satz": "Es tut immer noch weh.", "a": "Ich ziehe ihn aus", "b": "Ich kaufe Socken"},
  faden: { stellen: [[null, 0], [["h1", 0], 40.0, 0.05], [["b1", 0], 1.0, 0.6], [["b3", 0], 30.0, 0.6], [["b4", 0], 40.0, 0.6]], zeige: v => zaehler9(v, "% Paar Socken", "", 125, 310) },
  schnitt: [
    {"s": "b", "raum": "strasse", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "strasse", "wer": "mira 330 traurig geht", "p": "schuh 780 1500 1.6 ;  stein9 770 1420 .5", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "garten", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "park", "wer": "mira 330 traurig ;  tom 820 um laecheln hueft", "t2": ["b1", 2], "sagt": "760 Da_ist_nichts. @t2", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "stadt", "wer": "mira 330 laecheln geht n8 ;  nina 720 um laecheln ;  ben 920 um laecheln", "t4": ["b3", 4], "sagt": "740 So_stark! @t4", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "wohnzimmer", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "mira 700 um auf ;  kindlea 280 ernst vor", "p": "schuh 520 1590 .8", "t4": ["b4", 4], "sagt": "300 Zieh_ihn/doch_aus! @t4", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "abend", "wer": "anna 280 traurig ohr ;  jan 820 um ernst handy", "p": "lampe 550 420"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "mira 420 ernst haengt", "p": "schuh 780 1560 1.2"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "mira 420 traurig", "p": "wanduhr 780 660 1.3 6", "begriff": "RESIGNATION", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "mira 300 ernst reicht", "p": "schuh 760 1300 1.4 ;  stein9 760 1560 .9"}},
  ],
  klang: [
    [["h1", 5], "stein", 0.5],
    [["b1", 2], "plopp", 0.35],
    [["b3", 4], "plopp", 0.35],
    [["b4", 4], "plopp", 0.35],
    [["b4", "ende", 0], "stille", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", 4], "stein", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
