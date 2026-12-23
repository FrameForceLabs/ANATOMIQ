// Folge 193 „Das gute Geschirr“. Aus skripte/193.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["h1", 0], 40.0, 0.05], [["a1", 0], 1.0, 0.6], [["b1", 0], 3.0, 0.6], [["b2", 0], 20.0, 0.6], [["b3", 0], 39.0, 0.6], [["b4", 0], 40.0, 0.6]], zeige: v => zaehler9(v, "Jahr %", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "abend", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "opa 330 ernst sitzt", "p": "tisch 720 1560 ;  teller 720 1226 1.2 kaputt ;  lampe 700 420", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "jan 280 laecheln ;  anna 480 um laecheln", "p": "regal9 800 1560 1", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "anna 280 ernst vor ;  ben 860 um laecheln", "p": "regal9 560 1560 .9", "t7": ["b1", 7], "sagt": "300 Nicht_die/guten! @t7", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "abend", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "papa 280 laecheln sitzt ;  mama 830 um laecheln sitzt", "p": "tisch 550 1560 ;  kuchen 550 1226 1", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "nacht", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "opa 280 traurig sitzt", "p": "tisch 580 1560 ;  teller 440 1226 .8 kaputt ;  teller 720 1226 .8 leer ;  stuhl 900 1560 .9", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "tom 260 ernst reicht haelt=karton ;  mira 860 um ernst", "p": "regal9 560 1560 .9", "t8": ["b4", 8], "sagt": "280 5_Euro. @t8", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "rosa", "wer": "lea 280 laecheln ;  sam 820 um ernst", "p": "tischlein 550 1560 ;  flasche9 550 1226 1"}},
    {"s": "b", "ab": ["d2", 0], "raum": "garten", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "park", "wer": "kindlea 330 traurig", "p": "kleid 760 900 1"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "opa 420 ernst", "p": "teller 780 760 1.6", "begriff": "AUFSCHIEBEN", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["e1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "opa 330 auf sitzt", "p": "tisch 740 1560 ;  teller 740 1226 1.2 voll ;  kerze 900 1226 1"}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "nina 280 laecheln reicht", "p": "regal9 760 1560 1.1"}},
  ],
  klang: [
    [["h1", 5], "klirr", 0.4],
    [["b1", 7], "plopp", 0.35],
    [["b3", "ende", 0], "stille", 0.5],
    [["b4", 5], "papier", 0.5],
    [["b4", 8], "plopp", 0.35],
    [["g1", 2], "stempel", 0.45],
    [["k1", 4], "klirr", 0.4],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
