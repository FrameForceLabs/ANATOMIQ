// Folge 137 „Das Nein, das nie kam“. Aus skripte/137.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 34, "satz": "Ich hab Angst, dass du gehst.", "a": "Ich gehe zuerst", "b": "Ich habe die Karten"},
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b2", 0], 2.0, 0.6], [["b3", 0], 3.0, 0.6]], zeige: v => zaehler9(v, "% × „Nein“", "", 150, 310) },
  schnitt: [
    {"s": "b", "raum": "abend", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "sam 280 laecheln reicht ;  nina 760 geht ernst", "p": "zettel 480 1100 .6 2_Karten ;  tuer 960 1500 1 offen"}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "sam 280 ernst sitzt gesicht ;  nina 830 um sorge sitzt", "p": "lampe 550 420 ;  tisch 550 1560", "vorn": "teller 440 1226 .9 voll ;  teller 660 1226 .9 voll", "t8": ["a1", 8], "sagt": "~780 Er_will_weg. @t8", "zz": 1}},
    {"s": "chat", "ab": ["b2", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"name": "Sam", "unter": "online", "t4": ["b2", 4], "m0": "Kannst du am Freitag? 😊 @t4", "t8": ["b2", 8], "m1": ">Da hab ich schon was. @t8", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "nacht", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "nina 540 traurig sitzt", "p": "sofa 540 1590 1 ;  stehlampe 950 1560 .9", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "stadt", "wer": "sam 420 traurig reicht", "p": "zettel 700 1090 .8 Konzert/Freitag ;  laterne 90 1500", "zz": 1}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "nina 420 traurig", "p": "tuer 800 1500 1.05 spalt"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "nina 700 geht traurig ;  sam 260 ernst geist", "p": "koffer 540 1560 .9", "begriff": "ABLEHNUNGSANGST", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "abend", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "nina 420 ernst ohr", "p": "mond 800 540 .9"}},
  ],
  klang: [
    [["h1", "ende", 0], "tuerzu", 0.5],
    [["a1", 8], "plopp", 0.35],
    [["b2", 4], "nachricht", 0.5],
    [["b2", 8], "senden", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0], "piep", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
