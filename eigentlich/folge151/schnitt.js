// Folge 151 „Zu klein gescrollt“. Aus skripte/151.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["h1", 0], 60.0, 0.05], [["a1", 0], 60.0, 0.6], [["b1", 0], 48.0, 0.6], [["b2", 0], 35.0, 0.6], [["b3", 0], 20.0, 0.6], [["b4", 0], 12.0, 0.6], [["e1", 4], 60.0, 0.6]], zeige: v => zaehler9(v, "% m²", "GEFÜHLT", 170, 270) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "warm", "t6": ["h1", 6], "wer": "lea 420 laecheln !t6 ;  lea 420 traurig handy @t6", "p": "fenster 800 640 1 ;  pflanze 850 1560 .9 0 ;  stehlampe 160 1560 .9", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "lea 540 laecheln sitzt reicht haelt=tasse", "p": "sofa 540 1590 1 ;  fenster 820 620 .9", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "lea 330 ernst handy", "p": "handygross 780 1150 .8 Meine/Küche/✨", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "nacht", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "lea 330 sorge handy n8", "p": "handygross 780 1150 .8 Er_backt/für_mich/🥐", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "nacht", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "lea 330 traurig handy n14", "p": "handygross 780 1150 .8 Ja!/💍", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "lea 540 traurig", "p": "schrank 200 1560 1 ;  schrank 890 1560 1 ;  fenster 540 640 .6", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "abend", "wer": "sam 280 laecheln reicht haelt=tasse ;  lea 830 um ernst sitzt", "p": "lampe 550 420", "t8": ["d1", 8], "sagt": "~780 Keine_Blumen. @t8"}},
    {"s": "b", "ab": ["d2", 0], "raum": "garten", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "gruen", "wer": "kindlea 300 traurig ;  kindanna 780 um laecheln hoch", "p": "tasche 460 1560 .6 ;  tasche 930 1560 1.1 ;  stern 930 1230 .6"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "lea 330 traurig", "p": "nachtfenster 780 680 1.5 ;  herz 780 690 .6", "begriff": "VERGLEICH", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["e1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "lea 420 ernst", "p": "fenster 800 640 1 ;  pflanze 850 1560 .9 0 ;  stehlampe 160 1560 .9", "zz": 1}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "lea 540 laecheln sitzt reicht haelt=tasse", "p": "sofa 540 1590 1 ;  fenster 820 620 .9 ;  tischlein 160 1560 ;  handygross 160 1130 .3 aus"}},
  ],
  klang: [
    [["h1", "ende", 0], "stille", 0.5],
    [["b1", 0], "wisch", 0.5],
    [["b2", 0], "wisch", 0.5],
    [["b3", 0], "wisch", 0.5],
    [["b3", 7], "klirr", 0.3],
    [["b4", 4], "stein", 0.5],
    [["d1", 8], "plopp", 0.35],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
