// Folge 186 „Der leise Teller“. Aus skripte/186.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 6, "satz": "Ich bin nicht okay.", "a": "Ich werde leise", "b": "Ich denke: endlich Ruhe"},
  faden: { stellen: [[null, 0], [["a1", 0], 100.0, 0.05], [["b3", 0], 1.0, 0.6], [["b4", 6], 0.0, 0.6]], zeige: v => zaehler9(v, "% Wort~e", "PRO STREIT", 150, 270) },
  schnitt: [
    {"s": "b", "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "nacht", "wer": "lea 330 traurig reicht haelt=teller", "p": "tisch 760 1560 ;  teller 760 1226 1"}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "lea 280 streng auf vor ;  tom 820 um ernst", "p": "blitz 550 620 .9", "t7": ["a1", 7], "sagt": "780 Beruhig/dich_mal. @t7", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "abend", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "abend", "wer": "lea 280 muede ;  tom 820 um laecheln sitzt", "p": "tisch 550 1560", "t3": ["b3", 3], "t6": ["b3", 6], "sagt": "300 Passt. @t3 ;  ~780 Endlich. @t6", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "tom 820 um laecheln sitzt ;  lea 260 um geht traurig s.95", "p": "tuer 90 1500 1 offen ;  koffer 420 1560 .9", "zz": 1}},
    {"s": "chat", "ab": ["d1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"name": "Ben ❤️", "unter": "online", "t0": ["d1", 0], "m0": "Bist du sauer? @t0", "t2": ["d1", 2], "m1": ">Ok. @t2", "t8": ["d1", 8], "m2": "Super, dann bis morgen 😊 @t8"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "lea 420 traurig ruht", "p": "mond 820 520 .9"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "lea 420 traurig gesicht", "p": "teller 780 1100 1.3", "begriff": "SCHWEIGEN", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "abend", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "nina 280 sorge reicht ;  lea 800 um traurig", "p": "lampe 550 420"}},
  ],
  klang: [
    [["h1", 4], "stille", 0.5],
    [["a1", 7], "plopp", 0.35],
    [["b3", 3], "plopp", 0.35],
    [["b3", 6], "plopp", 0.35],
    [["b3", "ende", 0], "stille", 0.5],
    [["b4", "ende", 0], "tuerzu", 0.15],
    [["d1", 0], "nachricht", 0.5],
    [["d1", 2], "senden", 0.5],
    [["d1", 8], "nachricht", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
