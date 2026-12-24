// Folge 149 „Die Zeuginnen“. Aus skripte/149.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 3, "satz": "Du hattest damals recht.", "a": "Ich bin geblieben", "b": "Ich habe gewarnt"},
  faden: { stellen: [[null, 0], [["a1", 0], 5.0, 0.05], [["b2", 0], 2.0, 0.6], [["b3", 0], 1.0, 0.6], [["b4", 7], 0.0, 0.6]], zeige: v => zaehler9(v, "% Freundin~nen", "", 130, 310) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "rosa", "t6": ["h1", 6], "t8": ["h1", 8], "t10": ["h1", 10], "t12": ["h1", 12], "wer": "anna 540 laecheln ;  lea 150 laecheln s.85 !t6 ;  mira 340 laecheln s.85 !t8 ;  nina 740 um laecheln s.85 !t10 ;  mama 920 um laecheln s.85 !t12"}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "tom 820 um ernst ;  anna 280 laecheln", "t8": ["a1", 8], "sagt": "760 Lea_ist/so_laut. @t8", "zz": 1}},
    {"s": "chat", "ab": ["b2", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"name": "Mädels 💛", "unter": "3 Mitglieder", "t1": ["b2", 1], "m0": "Kommst du heute?? @t1", "t9": ["b2", 9], "m1": ">Schaffs leider nicht 😔 @t9", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "wohnzimmer", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "mira 780 um sorge reicht ;  anna 300 ernst", "p": "lampe 550 420", "t3": ["b3", 3], "sagt": "740 Der_tut_dir/nicht_gut. @t3", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "tom 780 um laecheln reicht ;  anna 300 traurig", "t4": ["b4", 4], "sagt": "740 Nur_neidisch. @t4", "zz": 1}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "tom 420 sorge", "p": "foto 700 700 .8 mira ;  foto 900 700 .8 nina ;  foto 800 960 .8 lea"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "anna 540 traurig", "p": "stuhl 200 1560 .8 ;  stuhl 860 1560 .8", "begriff": "ISOLATION", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "nacht", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "stadt", "wer": "anna 260 laecheln ;  mira 780 um laecheln reicht haelt=kuchen", "p": "tuer 540 1500 1 offen"}},
  ],
  klang: [
    [["h1", "ende", 0], "stille", 0.5],
    [["a1", 8], "plopp", 0.35],
    [["b2", 1], "nachricht", 0.5],
    [["b2", 9], "senden", 0.5],
    [["b3", 3], "plopp", 0.35],
    [["b4", 4], "plopp", 0.35],
    [["b4", "ende", 0], "tuerzu", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0], "piep", 0.4],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
