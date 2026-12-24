// Folge 122 „Fremde Taschen“. Aus skripte/122.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 22, "satz": "Das ist mir zu schwer.", "a": "Ich trage alles", "b": "Ich frage: Wo bleibst du?"},
  faden: { stellen: [[null, 0], [["b2", 0], 7.0, 0.05], [["b3", 0], 12.0, 0.6]], zeige: v => zaehler9(v, "% Tasche~n", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "garten", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "park", "wer": "lea 420 muede geht n14 tief", "vorn": "tasche 330 1330 1 ;  tasche 420 1380 1.1 #D8604E ;  tasche 540 1340 1 #4FA8A0 ;  tasche 480 1230 1 #F2C23A ;  tasche 380 1210 .9 #5A8AB8"}},
    {"s": "b", "ab": ["b2", 0], "raum": "garten", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "herbst", "wer": "tom 720 laecheln geht s.7 y1560 ;  mira 840 laecheln geht s.7 y1560 ;  sam 960 laecheln geht s.7 y1560 ;  lea 250 muede geht n14 tief", "vorn": "tasche 200 1330 1 ;  tasche 290 1370 1.1 #D8604E ;  tasche 390 1330 1 #4FA8A0", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "garten", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "herbst", "wer": "lea 300 traurig n18 tief ;  tom 860 um ernst s.75 y1580", "vorn": "tasche 220 1330 1 ;  tasche 310 1370 1.1 #D8604E ;  tasche 420 1330 1 #4FA8A0 ;  tasche 350 1220 1 #F2C23A", "t8": ["b3", 8], "sagt": "820 Wo_bleibst/du_denn? @t8", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "wind", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "winter", "p": "tasche 540 1580 2 #D8604E ;  baum 220 1440 .8", "zz": 1}},
    {"s": "b", "ab": ["d2", 0], "raum": "abend", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "abend", "wer": "nina 760 laecheln geht ;  anna 280 traurig reicht haelt=tasche", "p": "tuer 960 1500 1 offen"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "lea 420 muede n16 reicht haelt=tasche", "p": "mond 820 520 1"}},
    {"s": "b", "ab": ["g1", 0], "raum": "garten", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "herbst", "wer": "lea 420 traurig haengt", "vorn": "tasche 640 1600 1.1 ;  tasche 760 1600 1.1 #4FA8A0 ;  tasche 880 1600 1.1 #F2C23A", "begriff": "AUSNUTZEN", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "garten", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "park", "wer": "lea 330 laecheln reicht", "p": "tasche 640 1600 1.3 ;  tasche 860 1600 1.1 #4FA8A0 ;  sonne 850 480 .7"}},
  ],
  klang: [
    [["h1", 5], "schritt", 0.5],
    [["h1", 7], "schritt", 0.5],
    [["b3", 8], "plopp", 0.35],
    [["b4", 3], "boe", 0.5],
    [["d2", "ende", 0], "tuerzu", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", 4], "stein", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
