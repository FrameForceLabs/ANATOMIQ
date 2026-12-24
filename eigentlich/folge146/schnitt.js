// Folge 146 „Du darfst alles“. Aus skripte/146.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 25, "satz": "Ich frage nicht mehr.", "a": "Ich sage Bescheid", "b": "Ich frage um Erlaubnis"},
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b1", 0], 4.0, 0.6], [["b2", 0], 9.0, 0.6]], zeige: v => zaehler9(v, "% Regel~n", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "abend", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "jan 800 um laecheln reicht ;  nina 280 laecheln", "t6": ["h1", 6], "p": "zettel 560 1160 1 1._…/2._…/3._… @t6", "t0": ["h1", 0], "sagt": "740 Du_darfst/alles! @t0"}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "rosa", "wer": "nina 330 laecheln ;  jan 860 um ernst", "p": "kleid 580 1000 1", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "nacht", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "stadt", "wer": "nina 420 sorge geht", "p": "uhr 780 560 21:54 ;  laterne 960 1500", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "wohnzimmer", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "mira 260 ernst ;  jan 540 laecheln ;  nina 840 um traurig", "p": "lampe 700 420", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "abend", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "abend", "wer": "nina 300 laecheln ;  jan 820 um laecheln", "p": "tuer 1000 1500 1 offen", "t3": ["b4", 3], "sagt": "320 Danke! @t3", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "mama 780 um ernst hueft ;  kindnina 280 traurig ;  kindben 460 ernst", "t8": ["d1", 8], "sagt": "740 Der_nicht! @t8"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "nina 420 ernst", "p": "kaefig 540 1700 1.3 offen"}},
    {"s": "b", "ab": ["g1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "rosa", "wer": "nina 540 ernst", "p": "kaefig 540 1700 1.3 ;  lampe 540 560 #F2C23A ;  blume 760 1600 1", "begriff": "FALSCHE FREIHEIT", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "stadt", "wer": "nina 540 laecheln geht hoch", "p": "laterne 90 1500 ;  mond 850 480 .9"}},
  ],
  klang: [
    [["h1", 0], "plopp", 0.35],
    [["h1", 7], "papier", 0.5],
    [["b1", 4], "schritt", 0.5],
    [["b1", 7], "ticken", 0.5],
    [["b4", 3], "plopp", 0.35],
    [["b4", "ende", 0], "stille", 0.5],
    [["d1", 8], "plopp", 0.35],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
