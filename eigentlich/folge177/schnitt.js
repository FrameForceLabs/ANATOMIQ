// Folge 177 „Neue Schuhe“. Aus skripte/177.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["h1", 0], 31.0, 0.05], [["a1", 6], 1.0, 0.6], [["b1", 0], 1.0, 0.6], [["b2", 0], 10.0, 0.6], [["b3", 0], 20.0, 0.6], [["b4", 0], 31.0, 0.6]], zeige: v => zaehler9(v, "%. Paar", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "rosa", "wer": "lea 330 laecheln reicht", "p": "schuh 780 1226 1.2 ;  tischlein 780 1560 ;  karton 540 1560 .8", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "blau", "t4": ["a1", 4], "wer": "chef 820 um streng vor !t4 ;  lea 280 sorge !t4 ;  lea 330 laecheln reicht @t4", "p": "karton 720 1560 1.3 @t4", "t2": ["a1", 2], "sagt": "760 WAS_IST_DAS? @t2 !t4", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "abend", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "abend", "wer": "lea 420 sorge ruht n8", "p": "kalender 780 680 1.4 So", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "wohnzimmer", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "lea 280 ernst reicht", "p": "karton 620 1560 .9 ;  karton 620 1410 .9 ;  karton 620 1260 .9 ;  karton 820 1560 .9 ;  karton 820 1410 .9", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "still", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "grau", "wer": "lea 330 muede", "p": "karton 760 1560 1.3 ;  karton 760 1330 1.1", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "lea 330 traurig sitzt", "p": "tisch 720 1560 ;  zettel 720 1110 1 Schuhe/Schuhe/Schuhe ;  schuh 940 1590 .7", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "abend", "wer": "tom 800 um laecheln reicht haelt=geschenk ;  mira 280 traurig", "p": "schublade 540 1560 1"}},
    {"s": "b", "ab": ["d2", 0], "raum": "garten", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "park", "wer": "mama 760 um laecheln reicht ;  kindlea 300 laecheln reicht", "p": "wort 540 900 1 🍦"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "grau", "wer": "lea 420 muede", "p": "karton 760 1560 1.2 ;  karton 760 1350 1 ;  herzgrau 780 660 .9", "begriff": "SCHMERZMITTEL", "tb": ["g1", 4]}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "lea 420 traurig", "p": "kalender 780 680 1.5 Mo"}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "lea 330 ernst n10", "p": "karton 760 1560 1.4"}},
  ],
  klang: [
    [["h1", 2], "papier", 0.5],
    [["a1", 2], "plopp", 0.35],
    [["b1", 2], "ticken", 0.5],
    [["b4", 9], "stein", 0.5],
    [["b4", "ende", 0], "stille", 0.5],
    [["g1", 4], "stempel", 0.45],
    [["k1", 2], "papier", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
