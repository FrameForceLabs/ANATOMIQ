// Folge 194 „Mama ruft an“. Aus skripte/194.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 4, "satz": "Ich vermisse dich.", "a": "Ich rufe heute an", "b": "Ich schreibe: später"},
  faden: { stellen: [[null, 0], [["h1", 0], 11.0, 0.05], [["b1", 0], 2.0, 0.6], [["b2", 0], 6.0, 0.6], [["b4", 0], 11.0, 0.6]], zeige: v => zaehler9(v, "%. Anruf", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "nacht", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "nacht", "wer": "anna 330 traurig handy", "p": "handygross 780 1120 .75 Mama/11/verpasst", "zz": 1}},
    {"s": "chat", "ab": ["b1", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"name": "Mama 🌷", "unter": "online", "t4": ["b1", 4], "m0": ">Ich ruf dich später an 😘 @t4", "t8": ["b1", 8], "m1": "Ist gut mein Schatz ❤️ @t8", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "mama 330 alt laecheln", "p": "tisch 740 1560 ;  marmelade9 740 1226 1.2", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "t8": ["b4", 8], "wer": "mama 420 alt laecheln ohr sitzt !t8", "p": "stuhl 420 1560 1 @t8", "zz": 1}},
    {"s": "b", "ab": ["d2", 0], "raum": "abend", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "abend", "wer": "kindanna 330 ernst", "p": "nachtfenster 760 860 1.6"}},
    {"s": "b", "ab": ["e1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "anna 280 traurig sitzt", "p": "tisch 700 1560 ;  marmelade9 640 1226 1.1 ;  stuhl 900 1560 1"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "anna 420 traenen ohr", "p": "marmelade9 780 1120 1.3", "begriff": "REUE", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "abend", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "lea 420 laecheln ohr", "p": "lampe 760 420"}},
  ],
  klang: [
    [["h1", "ende", 0], "stille", 0.5],
    [["b1", 3], "tippen", 0.5],
    [["b1", 4], "senden", 0.5],
    [["b1", 5], "senden", 0.5],
    [["b1", 8], "nachricht", 0.5],
    [["b4", "ende", 0], "stille", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", 0], "vibrieren", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
