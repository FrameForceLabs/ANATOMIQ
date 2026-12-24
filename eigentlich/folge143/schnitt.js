// Folge 143 „Zu empfindlich“. Aus skripte/143.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 11, "satz": "Ich weiß, was passiert ist.", "a": "Ich glaube mir", "b": "Ich frage erst"},
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b2", 0], 50.0, 0.6], [["b3", 0], 80.0, 0.6]], zeige: v => zaehler9(v, "% × empfindlich", "", 115, 310) },
  schnitt: [
    {"s": "b", "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "nacht", "wer": "mira 300 traenen ;  tom 830 um ernst", "t4": ["h1", 4], "sagt": "320 Bin_ich_traurig? @t4"}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "mira 280 traurig ;  tom 830 um laecheln", "p": "tischlein 550 1560 ;  kuchen 550 1226 1", "t9": ["a1", 9], "sagt": "760 Bist_du/empfindlich! @t9", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "blau", "wer": "mira 280 ernst ;  tom 830 um laecheln", "t4": ["b2", 4], "t7": ["b2", 7], "t8": ["b2", 8], "sagt": "300 Du_hast/geschrien. @t4 !t7 ;  780 Hab_ich_nie. @t8", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "nacht", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "mira 330 sorge sitzt tief", "p": "tisch 680 1560 ;  zettel 700 1110 .9 Dienstag:/Er_hat/geschrien.", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "garten", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "park", "wer": "kindnina 330 traenen ;  opa 820 um ernst", "p": "ball 560 1600", "t6": ["d1", 6], "sagt": "760 Tut_gar/nicht_weh! @t6"}},
    {"s": "b", "ab": ["e1", 0], "raum": "still", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "mira 420 ernst brust", "p": "herz 780 640 1.1"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "tom 760 um laecheln vor ;  mira 260 sorge", "p": "lampe 520 640 #6A6A7A", "begriff": "GASLIGHTING", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "mira 330 ernst ;  nina 800 um traurig reicht", "p": "lampe 560 420"}},
  ],
  klang: [
    [["h1", 4], "plopp", 0.35],
    [["h1", "ende", 0], "stille", 0.5],
    [["a1", 9], "plopp", 0.35],
    [["b2", 4], "plopp", 0.35],
    [["b2", 8], "plopp", 0.35],
    [["b3", 4], "stift", 0.5],
    [["d1", 6], "plopp", 0.35],
    [["g1", 2], "stempel", 0.45],
    [["g1", 6], "dunkel", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
