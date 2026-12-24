// Folge 144 „Er weint zuerst“. Aus skripte/144.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 1, "satz": "Mir tut es auch weh.", "a": "Ich tröste immer", "b": "Ich weine zuerst"},
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b3", 0], 5.0, 0.6]], zeige: v => zaehler9(v, "%. Gespräch", "", 140, 310) },
  schnitt: [
    {"s": "b", "raum": "abend", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "anna 340 traurig reicht ;  jan 680 um traenen gesicht n14", "p": "lampe 860 420 ;  wanduhr 160 620 .8 8"}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "anna 280 ernst ;  jan 830 um traenen gesicht", "t4": ["a1", 4], "sagt": "300 Das_hat/weh_getan. @t4", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "anna 420 sorge reicht ;  jan 780 um traenen", "t10": ["b1", 10], "sagt": "440 Nein,_nein! @t10", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "nacht", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "anna 280 muede ;  jan 830 um ernst", "p": "zettel 560 1600 .7 1/2/3", "t6": ["b3", 6], "sagt": "300 Ist_schon_gut. @t6", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "abend", "wer": "mama 780 um muede gesicht sitzt ;  kindanna 330 traurig", "t3": ["d1", 3], "sagt": "760 Mein_Kopf_… @t3"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "anna 420 traurig haengt", "p": "mond 800 540 .9"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "jan 540 traenen gesicht n14", "p": "schirm 540 1330 1.2", "begriff": "OPFERROLLE", "tb": ["g1", 3]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "anna 330 ernst vor haelt=zettel ;  jan 830 um ernst", "p": "lampe 560 420"}},
  ],
  klang: [
    [["h1", 6], "seufzer", 0.5],
    [["a1", 4], "plopp", 0.35],
    [["b1", 10], "plopp", 0.35],
    [["b3", 6], "plopp", 0.35],
    [["d1", 3], "plopp", 0.35],
    [["g1", 3], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
