// Folge 183 „Der Witz am Grab“. Aus skripte/183.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 24, "satz": "Papa fehlt mir.", "a": "Ich mache den Witz", "b": "Ich frage nach"},
  faden: { stellen: [[null, 0], [["h1", 0], 3.0, 0.05], [["a1", 0], 1.0, 0.6], [["b2", 0], 3.0, 0.6], [["b3", 0], 4.0, 0.6], [["b4", 8], 0.0, 0.6]], zeige: v => zaehler9(v, "%. Witz", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "garten", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "herbst", "wer": "tom 330 laecheln vor ;  mama 640 um laecheln s.92 ;  jan 800 um laecheln s.92 ;  anna 940 um laecheln s.92", "p": "kreuz9 150 1500 1", "t4": ["h1", 4], "sagt": "340 …_und_dann/sagt_er:_Prost! @t4", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "garten", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "herbst", "wer": "tom 330 laecheln vor ;  opa 780 um laecheln", "p": "muetze9 560 1040 1 ;  kreuz9 1000 1500 .8", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "tom 420 laecheln reicht haelt=tasse ;  ben 860 um laecheln", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "wohnzimmer", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "tom 330 auf ;  mama 700 um laecheln ;  ben 880 um laecheln", "t2": ["b3", 2], "sagt": "340 Und_dann_… @t2", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "kindlea 280 ernst ;  tom 760 um traenen", "t7": ["b4", 7], "sagt": "300 Weinst_du? @t7", "zz": 1}},
    {"s": "b", "ab": ["e1", 0], "raum": "still", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "tom 760 um traurig sitzt", "p": "tuer 400 1500 1.05 zu"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "tom 420 traurig vor", "p": "schild9 640 1120 1.5", "begriff": "HUMOR ALS SCHILD", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "abend", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "tom 280 traurig ;  ben 800 um traurig reicht", "p": "lampe 550 420"}},
  ],
  klang: [
    [["h1", 4], "plopp", 0.35],
    [["h1", "ende", 0], "stille", 0.5],
    [["b2", 6], "klirr", 0.4],
    [["b3", 2], "plopp", 0.35],
    [["b3", "ende", 0], "stille", 0.5],
    [["b4", 7], "plopp", 0.35],
    [["e1", 9], "schlag", 0.3],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
