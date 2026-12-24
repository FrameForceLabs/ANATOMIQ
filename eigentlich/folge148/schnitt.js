// Folge 148 „Zwei Gesichter“. Aus skripte/148.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 8, "satz": "Zu Hause ist er anders.", "a": "Ich glaube ihr", "b": "Der doch nicht"},
  faden: { stellen: [[null, 0], [["h1", 0], 12.0, 0.05], [["a1", 0], 12.0, 0.6], [["b2", 3], 0.0, 0.6]], zeige: v => zaehler9(v, "% Gäste", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "abend", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "mira 200 laecheln s.88 ;  jan 420 um laecheln reicht ;  anna 660 laecheln ;  ben 900 um laecheln", "p": "lampe 540 420 ;  krone 420 540 .6", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "jan 330 laecheln reicht sitzt ;  anna 800 um laecheln sitzt", "p": "tisch 560 1560 ;  kerze 480 1226 ;  teller 640 1226 1 voll", "t6": ["a1", 6], "sagt": "340 Ohne_sie_wär/ich_nichts! @t6", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "t7": ["b2", 7], "wer": "jan 700 um laecheln !t7 ;  jan 700 um streng @t7 ;  anna 260 sorge", "p": "tuer 960 1500 1 zu", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "nacht", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "jan 760 ernst ;  anna 300 traurig sitzt", "p": "tisch 420 1560 ;  tasse 420 1226"}},
    {"s": "b", "ab": ["b4", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "mama 800 um ernst ;  anna 300 traurig", "p": "tischlein 550 1560 ;  tasse 550 1226", "t6": ["b4", 6], "sagt": "740 Der?_Nie! @t6"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "anna 420 traurig haengt", "p": "spot 420 1640"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "jan 260 um laecheln ;  jan 800 streng ;  anna 540 ernst s.8", "begriff": "ZWEI GESICHTER", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "anna 300 traurig ;  nina 780 um ernst reicht", "p": "lampe 550 420"}},
  ],
  klang: [
    [["h1", "ende", 0], "tuerzu", 0.5],
    [["a1", 6], "plopp", 0.35],
    [["b2", 7], "tuerzu", 0.5],
    [["b2", 8], "dunkel", 0.5],
    [["b3", 6], "stille", 0.5],
    [["b4", 6], "plopp", 0.35],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
