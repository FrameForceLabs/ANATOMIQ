// Folge 171 „Der Zeitladen“. Aus skripte/171.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 10, "satz": "Ich will nur dich, Papa.", "a": "Ich arbeite noch", "b": "Ich habe gewartet"},
  faden: { stellen: [[null, 0], [["b1", 0], 200.0, 0.05], [["b2", 0], 1500.0, 0.6], [["b3", 0], 4000.0, 0.6]], zeige: v => zaehler9(v, "% Tag~e", "VERKAUFT", 170, 270) },
  schnitt: [
    {"s": "b", "raum": "abend", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "kindben 280 ernst reicht haelt=geld ;  jan 800 um auf", "p": "tuer 1000 1500 1 spalt", "t8": ["h1", 8], "sagt": "300 Eine_Stunde? @t8"}},
    {"s": "b", "ab": ["b1", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "blau", "wer": "jan 280 laecheln reicht haelt=geld", "p": "kalender 640 700 1 Di ;  kalender 860 700 1 Di ;  kalender 640 960 1 Di ;  kalender 860 960 1 Di", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "jan 330 muede handy sitzt", "p": "handygross 780 1100 .7 Auftritt/▶/0:12", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "wohnzimmer", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "jan 330 sorge reicht haelt=geld", "p": "karton 760 1560 1.2 Pizza ;  eimer 540 1560 .9", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "abend", "wer": "sam 280 laecheln reicht haelt=blume ;  anna 820 um traurig sitzt", "p": "tisch 660 1560 ;  teller 640 1226 .9 leer"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "anna 280 laecheln sitzt ;  kindben 540 laecheln ;  jan 860 um geist traurig sitzt", "p": "tisch 560 1560"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "jan 420 traurig", "p": "wanduhr 780 680 1.4 11", "begriff": "ZEIT GEGEN GELD", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "jan 330 ernst reicht haelt=geld", "p": "kalender 780 700 1.5 ?"}},
  ],
  klang: [
    [["h1", 8], "plopp", 0.35],
    [["h1", "ende", 0], "stille", 0.5],
    [["b1", 2], "papier", 0.5],
    [["b1", 4], "papier", 0.5],
    [["b3", 4], "klirr", 0.4],
    [["g1", 2], "stempel", 0.45],
    [["g1", 4], "ticken", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
