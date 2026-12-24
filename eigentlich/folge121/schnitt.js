// Folge 121 „Hundertmal Ja“. Aus skripte/121.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 14, "satz": "Heute brauche ich euch.", "a": "Ich sage immer Ja", "b": "Ich rufe nur dann an"},
  faden: { stellen: [[null, 0], [["h1", 0], 99.0, 0.05], [["b2", 0], 80.0, 0.6], [["b3", 0], 99.0, 0.6]], zeige: v => zaehler9(v, "% × Ja", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "still", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "grau", "wer": "tom 300 traurig ;  nina 760 um streng hueft ;  jan 930 um streng hueft s.88", "t10": ["h1", 10], "sagt": "720 Egoist! @t10", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "strasse", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "strasse", "t7": ["b2", 7], "p": "auto 540 1500 1.4 tom ;  schild 540 640 .8 39° @t7 ;  regen", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "tom 420 muede ohr", "p": "nachtfenster 800 620", "t7": ["b3", 7], "sagt": "420 Heute_kann/ich_nicht. @t7", "zz": 1}},
    {"s": "chat", "ab": ["b4", 0], "raum": "still", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"name": "Clique", "unter": "4 Mitglieder", "m0": ">Heute kann ich nicht.", "t3": ["b4", 3], "m1": "Du hast dich echt verändert. 🙄 @t3", "t7": ["b4", 7], "m2": "Hätt ich nicht gedacht … @t7"}},
    {"s": "b", "ab": ["d2", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "rosa", "wer": "tom 300 muede hoch ;  lea 830 um laecheln handy", "p": "eimer 560 1560 1 voll"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "tom 420 traurig haengt", "p": "karton 760 1560 1.2 ;  mond 800 540 1"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "tom 540 ernst vor", "p": "tuer 860 1500 1 spalt", "begriff": "GRENZE", "tb": ["g1", 1]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "tom 320 ernst ;  sam 760 um laecheln", "p": "lampe 540 420 ;  stuhl 980 1560 .9"}},
  ],
  klang: [
    [["h1", 7], "stempel", 0.5],
    [["h1", 10], "plopp", 0.35],
    [["b2", 9], "rollen", 0.4],
    [["b3", 7], "plopp", 0.35],
    [["b3", "ende", 0], "stille", 0.6],
    [["b4", 3], "nachricht", 0.5],
    [["b4", 7], "nachricht", 0.5],
    [["d2", 6], "schrubben", 0.5],
    [["g1", 1], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
