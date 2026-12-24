// Folge 129 „Gekaufte Ruhe“. Aus skripte/129.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 29, "satz": "Ich wollte aufs Land.", "a": "Ich schlucke es runter", "b": "Ich merke es"},
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b1", 0], 100.0, 0.6], [["b3", 0], 900.0, 0.6]], zeige: v => zaehler9(v, "% geschluckt", "", 130, 310) },
  schnitt: [
    {"s": "b", "raum": "abend", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "jan 280 ernst ;  mira 830 um laecheln", "p": "lampe 550 420 ;  tischlein 550 1560 ;  tasse 510 1226 .8 ;  tasse 600 1226 .8 #F28A5A", "t4": ["h1", 4], "sagt": "~300 … @t4"}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "jan 260 ernst sitzt ;  mira 840 um laecheln", "p": "tisch 560 1560 ;  teller 520 1226 1.2 voll", "t8": ["a1", 8], "sagt": "800 Schmeckt’s? @t8", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "stadt", "wer": "jan 260 ernst haelt=karton reicht ;  mira 830 laecheln hoch", "p": "karton 560 1560 1.1", "t7": ["b1", 7], "sagt": "790 Endlich! @t7", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "nacht", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "stadt", "p": "haus 800 1440 .7 ;  auto 420 1560 1.2 jan", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "abend", "wer": "mama 200 auf streng vor ;  papa 900 um auf streng vor ;  kindjan 550 sorge sitzt s.55 y1640", "vorn": "tisch 550 1560 1.1"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "jan 280 ernst ;  mira 830 um auf vor"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "jan 420 ernst reicht haelt=geld ;  mira 860 um laecheln", "begriff": "KONFLIKTANGST", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "jan 300 ernst vor ;  mira 830 um ernst", "p": "lampe 560 420"}},
  ],
  klang: [
    [["h1", 4], "plopp", 0.35],
    [["h1", "ende", 0], "stille", 0.5],
    [["a1", 8], "plopp", 0.35],
    [["b1", 7], "plopp", 0.35],
    [["b3", "ende", 0], "stille", 0.5],
    [["d1", 4], "donner", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
