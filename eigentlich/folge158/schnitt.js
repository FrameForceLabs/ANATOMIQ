// Folge 158 „Neunzehn Versuche“. Aus skripte/158.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 38, "satz": "Wir reden seit gestern nicht.", "a": "Ich poste es", "b": "Wir reden erst"},
  faden: { stellen: [[null, 0], [["h1", 0], 19.0, 0.05], [["b1", 0], 8.0, 0.6], [["b2", 0], 19.0, 0.6]], zeige: v => zaehler9(v, "%. Versuch", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "see", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "see", "t6": ["h1", 6], "wer": "nina 420 laecheln handy hoch !t6 ;", "p": "auto 540 1500 1.4 nina @t6 ;  sonne 850 480 .9", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "see", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "see", "wer": "nina 440 ernst handy hoch ;  sam 640 um ernst reicht", "p": "sonne 850 480 .8", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "see", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "see", "wer": "nina 440 laecheln handy hoch ;  sam 640 um laecheln reicht", "p": "sonne 850 480 .8 ;  herz 540 600 .8", "zz": 1}},
    {"s": "chat", "ab": ["b3", 0], "raum": "still", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"name": "Nina", "unter": "Beitrag", "t2": ["b3", 2], "m0": ">Mein Zuhause ❤️ @t2", "t5": ["b3", 5], "m1": "❤️ 214 mal gefällt das @t5", "t7": ["b3", 7], "m2": "Ihr seid so süß!! 😍 @t7"}},
    {"s": "b", "ab": ["d1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "kindanna 420 ernst", "p": "bild 780 640 1.6 ;  foto 720 640 .6 papa ;  foto 850 640 .6 mama"}},
    {"s": "b", "ab": ["e1", 0], "raum": "still", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "mira 330 ernst", "p": "foto 640 640 .7 nina ;  foto 780 640 .7 nina ;  foto 920 640 .7 nina ;  foto 640 860 .7 nina ;  foto 780 860 .7 nina ;  foto 920 860 .7 nina"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "nina 420 laecheln hoch", "p": "spot 420 1640", "begriff": "VERGLEICH", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "abend", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "nina 420 traurig handy", "p": "lampe 750 420"}},
  ],
  klang: [
    [["h1", 2], "klirr", 0.5],
    [["h1", 8], "stille", 0.5],
    [["b1", 2], "klirr", 0.4],
    [["b2", 2], "klirr", 0.6],
    [["b3", 1], "tippen", 0.5],
    [["b3", 2], "senden", 0.5],
    [["b3", 5], "nachricht", 0.5],
    [["b3", 7], "nachricht", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0], "klirr", 0.3],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
