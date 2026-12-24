// Folge 145 „Beweise“. Aus skripte/145.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 31, "satz": "Dann zeig mir deins.", "a": "Er kriegt meins", "b": "Ich frage nach seinem"},
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b1", 0], 5.0, 0.6], [["b2", 0], 12.0, 0.6]], zeige: v => zaehler9(v, "% Beweis~e", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "nacht", "wer": "tom 420 ernst handy", "t5": ["h1", 5], "p": "handygross 790 1150 .8 0/Chats @t5"}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "rosa", "wer": "tom 820 um laecheln reicht ;  lea 280 laecheln handy", "t8": ["a1", 8], "sagt": "760 Aus_Sorge. @t8", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "blau", "wer": "lea 330 sorge handy hoch", "p": "tasche 700 1560 1 ;  uhr 760 640 .8 17:42", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "abend", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "tom 820 um streng vor ;  lea 280 traurig handy", "t7": ["b2", 7], "sagt": "760 Zeig_her! @t7", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "abend", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "abend", "wer": "tom 780 um sorge tief ;  lea 260 ernst", "p": "tisch 560 1560 ;  handygross 480 1210 .12", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "papa 700 um streng tief n14 ;  kindlea 260 traurig", "p": "tasche 480 1560 1.1"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "tom 330 ernst", "p": "spiegel 780 1560 1.1 ;  gesicht 780 1080 1 tom laecheln"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "grau", "wer": "tom 760 um ernst ;  lea 300 ernst handy", "begriff": "DOPPELMORAL", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "lea 420 ernst haengt", "p": "tischlein 780 1560 ;  handygross 780 1130 .35 aus"}},
  ],
  klang: [
    [["h1", 7], "loeschen", 0.5],
    [["a1", 8], "plopp", 0.35],
    [["b1", 2], "klirr", 0.5],
    [["b2", 7], "plopp", 0.35],
    [["b4", 1], "vibrieren", 0.5],
    [["b4", "ende", 0], "stille", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
