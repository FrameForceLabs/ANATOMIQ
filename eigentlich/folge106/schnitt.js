// Folge 106 „Sein Name mit Herz“. Aus skripte/106.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b1", 0], 100.0, 0.6], [["b2", 0], 200.0, 0.6], [["b3", 0], 300.0, 0.6]], zeige: v => zaehler9(v, "Tag %", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "rosa", "wer": "anna 160 laecheln s.8 ;  tom 950 um ernst s.8", "t8": ["h1", 8], "vorn": "handygross 340 1200 .72 Tom_❤️ ;  handygross 740 1200 .72 Anna/Fitness @t8"}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "anna 280 laecheln ;  tom 820 um laecheln haelt=tasse reicht", "p": "tischlein 550 1560 ;  tasse 550 1226 1 #F28A5A", "t4": ["a1", 4], "sagt": "~300 schwarz,/zwei_Zucker @t4", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "abend", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "abend", "wer": "anna 280 laecheln vor ;  tom 840 um laecheln", "p": "tischlein 550 1560 ;  kuchen 550 1226 1.3 ;  kerze 550 1090 .6", "t8": ["b1", 8], "sagt": "800 Oh._Nett. @t8", "zz": 1}},
    {"s": "chat", "ab": ["b2", 0], "raum": "still", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"name": "Tom ❤️", "unter": "online", "m0": "#Heute", "t5": ["b2", 5], "m1": "Wann war dein Geburtstag noch mal? 😅 @t5", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "still", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "blau", "wer": "tom 300 ernst reicht n12", "p": "tisch 700 1560 ;  karton 700 1226 1.4", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "blau", "wer": "tom 820 um ernst ;  anna 270 traurig", "p": "karton 550 1560 1.2", "t2": ["b4", 2], "sagt": "780 Wie_heißt_du/weiter? @t2", "zz": 1}},
    {"s": "bett", "ab": ["d1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "jan ernst", "p": "foto 760 560 1.2 ben"}},
    {"s": "b", "ab": ["d2", 0], "raum": "still", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "blau", "wer": "jan 300 ernst sitzt haelt=kuchen reicht", "p": "kalender 780 620 1.3 24. ;  tischlein 720 1560"}},
    {"s": "b", "ab": ["g1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "rosa", "wer": "anna 270 traurig reicht haelt=herz ;  tom 860 um ernst handy", "begriff": "EINSEITIG", "tb": ["g1", 3]}},
    {"s": "b", "ab": ["e1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "anna 300 traurig handy n14", "p": "schrank 800 1520 .9 ;  karton 800 1480 1 Anna"}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "anna 280 laecheln ;  nina 820 um laecheln reicht", "p": "lampe 550 440 ;  tischlein 550 1560 ;  kuchen 550 1226 1"}},
  ],
  klang: [
    [["h1", 8], "treffer", 0.5],
    [["a1", 4], "plopp", 0.35],
    [["b1", 8], "plopp", 0.35],
    [["b2", 5], "nachricht", 0.5],
    [["b3", 6], "stift", 0.5],
    [["b4", 2], "plopp", 0.35],
    [["b4", "ende", 0], "stille", 0.6],
    [["g1", 3], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
