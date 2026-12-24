// Folge 176 „Das volle Konto“. Aus skripte/176.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 40, "satz": "Komm, wir fahren einfach.", "a": "Ich rechne erst nach", "b": "Ich fahre ans Meer"},
  faden: { stellen: [[null, 0], [["h1", 0], 90000.0, 0.05], [["a1", 0], 90.0, 0.6], [["b1", 0], 8000.0, 0.6], [["b2", 0], 31000.0, 0.6], [["b3", 0], 90000.0, 0.6]], zeige: v => zaehler9(v, "% €", "GESPART", 150, 270) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "warm", "wer": "opa 330 ernst", "p": "tisch 740 1560 ;  album 740 1226 1.2", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "jan 330 ernst reicht haelt=zettel", "p": "wort 780 700 1.2 90_€", "t8": ["a1", 8], "sagt": "~340 Nächstes_Jahr. @t8", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "garten", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "park", "wer": "jan 280 laecheln vor ;  kindben 760 um ernst ;  kindlea 940 um traurig", "p": "teich 640 1600 .4 1", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "abend", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "nina 760 geht ernst ;  jan 280 ernst reicht haelt=zettel", "p": "koffer 620 1560 .9 ;  tuer 960 1500 1 offen", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "still", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "blau", "wer": "opa 300 traurig sitzt ;  mama 820 um ernst", "t8": ["b3", 8], "p": "wort 550 640 .7 ✈️ @t8", "zz": 1}},
    {"s": "b", "ab": ["e1", 0], "raum": "see", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "see", "wer": "opa 420 geist traurig", "p": "sonne 830 480 1 ;  bank 760 1560 .9"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "opa 420 ernst", "p": "muenzen 780 1560 1.3 8", "begriff": "VERLUSTAVERSION", "tb": ["g1", 0]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "jan 420 ernst reicht haelt=zettel", "p": "wort 780 700 1.4 90_€"}},
  ],
  klang: [
    [["h1", 1], "zaehlen", 0.4],
    [["a1", 8], "plopp", 0.35],
    [["b3", "ende", 0], "stille", 0.5],
    [["g1", 0], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
