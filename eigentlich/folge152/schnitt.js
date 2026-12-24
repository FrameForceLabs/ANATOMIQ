// Folge 152 „Der Klatscher“. Aus skripte/152.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b1", 0], 3.0, 0.6], [["b2", 0], 5.0, 0.6], [["b3", 0], 7.0, 0.6], [["b4", 0], 9.0, 0.6]], zeige: v => zaehler9(v, "%. Rennen", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "garten", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "park", "wer": "ben 420 laecheln ruht ;  tom 860 geht s.7", "t4": ["h1", 4], "vorn": "schild 390 1130 .8 27 @t4"}},
    {"s": "b", "ab": ["a1", 0], "raum": "garten", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "park", "wer": "ben 330 laecheln ruht ;  anna 700 geht laecheln s.75 ;  jan 900 geht s.75", "vorn": "schild 300 1130 .75 27", "t6": ["a1", 6], "sagt": "~340 Nächstes_Mal. @t6", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "garten", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "park", "wer": "ben 420 ernst tief n14", "p": "karton 760 1600 1 Neu ;  stern 760 1290 .5", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "garten", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "park", "wer": "ben 330 ernst reicht haelt=zettel ;  mira 800 geht laecheln s.75", "p": "wanduhr 800 600 .9 5", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "garten", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "park", "wer": "sam 760 um laecheln hoch s.85 ;  ben 300 traurig ruht", "p": "pokal 760 700 .9", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "ben 540 traurig ruht", "vorn": "schild 510 1130 .8 27", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "nina 800 um laecheln ;  ben 280 ernst reicht haelt=buch", "p": "lampe 550 420 ;  zettel 550 1580 .7 S._1", "t4": ["d1", 4], "sagt": "760 Und_deins? @t4"}},
    {"s": "b", "ab": ["d2", 0], "raum": "garten", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "park", "wer": "kindben 260 ernst hoch ;  kindsam 820 laecheln geht", "p": "ball 940 1610", "t7": ["d2", 7], "sagt": "300 Lauf,_Sam! @t7"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "grau", "wer": "ben 420 traurig ruht", "p": "pokal 780 1100 1.4", "begriff": "NEID", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["e1", 0], "raum": "garten", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "park", "wer": "ben 420 ernst", "p": "karton 760 1600 1 Neu", "vorn": "schild 390 1130 .8 27"}},
    {"s": "b", "ab": ["k1", 0], "raum": "garten", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "park", "wer": "ben 540 laecheln geht", "p": "sonne 860 480 .9", "vorn": "schild 510 1130 .8 27"}},
  ],
  klang: [
    [["a1", 6], "plopp", 0.35],
    [["b2", 4], "ticken", 0.5],
    [["b3", 6], "zaehlen", 0.4],
    [["b4", "ende", 0], "stille", 0.5],
    [["d1", 4], "plopp", 0.35],
    [["d2", 7], "plopp", 0.35],
    [["g1", 2], "stempel", 0.45],
    [["k1", 7], "schritt", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
