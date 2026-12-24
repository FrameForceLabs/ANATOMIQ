// Folge 147 „Kleiner für ihn“. Aus skripte/147.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 27, "satz": "Ich verdiene mehr als du.", "a": "Ich mache mich kleiner", "b": "Ich mag es so"},
  faden: { stellen: [[null, 0], [["h1", 0], 180.0, 0.05], [["a1", 0], 172.0, 0.6], [["b2", 0], 140.0, 0.6], [["b4", 0], 95.0, 0.6]], zeige: v => zaehler9(v, "% cm", "", 170, 310) },
  schnitt: [
    {"s": "b", "raum": "still", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "grau", "wer": "mira 300 ernst s1.02 ;  tom 800 um ernst hueft", "p": "lineal 540 1640 1", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "mira 300 laecheln s.95 ;  tom 800 um ernst", "p": "karton 560 1560 .9 Schuhe", "t5": ["a1", 5], "sagt": "760 Muss_das_sein? @t5", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "blau", "wer": "mira 300 sorge s.74 reicht haelt=geld ;  tom 800 um laecheln hueft", "t9": ["b2", 9], "sagt": "~320 Lieber_nicht. @t9", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "wohnzimmer", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "rosa", "wer": "mira 300 traurig s.5 ;  tom 560 laecheln hueft ;  mama 900 um laecheln", "p": "herz 440 640 .7", "t4": ["b4", 4], "sagt": "860 So_süß! @t4", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "kindben 700 laecheln hoch ;  kindmira 300 ernst", "p": "pokal 500 1560 .9"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "mira 420 ernst s1.05 haengt", "p": "mond 830 540 .9"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "mira 300 traurig s.5 ;  tom 800 um laecheln hueft", "begriff": "ENTWERTUNG", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "mira 420 laecheln hoch s1.1", "p": "fenster 800 640 .9"}},
  ],
  klang: [
    [["h1", 6], "massband", 0.5],
    [["a1", 5], "plopp", 0.35],
    [["b2", 9], "plopp", 0.35],
    [["b4", 4], "plopp", 0.35],
    [["b4", "ende", 0], "stille", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
