// Folge 125 „Die Tankstelle“. Aus skripte/125.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 7, "satz": "Kannst du bitte kommen?", "a": "Ich fahre immer los", "b": "Ich melde mich morgen"},
  faden: { stellen: [[null, 0], [["h1", 0], 11.0, 0.05], [["a1", 0], 1.0, 0.6], [["b2", 0], 11.0, 0.6], [["b3", 0], 11.0, 0.6]], zeige: v => zaehler9(v, "% gerettet", "", 150, 310) },
  schnitt: [
    {"s": "b", "raum": "nacht", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "nacht", "wer": "ben 330 traurig ohr sitzt", "p": "uhr 760 620 03:07 ;  nachtfenster 760 900 .8", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "nacht", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "stadt", "p": "auto 540 1500 1.4 ben ;  mond 850 460 .9", "zz": 1}},
    {"s": "chat", "ab": ["b2", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"name": "Alle", "unter": "11 Kontakte", "t1": ["b2", 1], "m0": "Bist du wach? @t1", "t5": ["b2", 5], "m1": "Kannst du kommen? @t5", "t8": ["b2", 8], "m2": "Du bist der Einzige! ❤️ @t8", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "nacht", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "ben 420 traenen ohr", "t8": ["b3", 8], "p": "handygross 800 1150 .7 Mailbox @t8", "zz": 1}},
    {"s": "chat", "ab": ["b4", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"name": "Paul", "unter": "zuletzt gerade online", "m0": ">Mein Vater ist gestorben. Hast du kurz Zeit?", "t4": ["b4", 4], "m1": "Oje. Melde mich morgen! 🙏 @t4"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "ben 420 traurig handy", "p": "balken 760 620 1 Akku/6"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "stadt", "wer": "ben 300 muede reicht ;  tom 660 geht laecheln ;  nina 860 geht laecheln", "p": "laterne 90 1500", "begriff": "TANKSTELLE", "tb": ["g1", 10]}},
    {"s": "b", "ab": ["k1", 0], "raum": "nacht", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "ben 420 ernst ohr", "p": "uhr 780 640 03:07"}},
  ],
  klang: [
    [["h1", 6], "vibrieren", 0.5],
    [["h1", "ende", 0], "stille", 0.5],
    [["a1", 9], "rollen", 0.5],
    [["b2", 1], "nachricht", 0.5],
    [["b2", 5], "nachricht", 0.5],
    [["b2", 8], "nachricht", 0.5],
    [["b3", 9], "piep", 0.5],
    [["b4", 4], "nachricht", 0.5],
    [["g1", 10], "stempel", 0.45],
    [["k1", "ende", 0], "piep", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
