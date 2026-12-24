// Folge 130 „Nett zu allen“. Aus skripte/130.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 17, "satz": "Ich war heute gut genug.", "a": "Nur zu anderen", "b": "Auch zu mir"},
  faden: { stellen: [[null, 0], [["b1", 0], 5.0, 0.05], [["b2", 0], 8.0, 0.6]], zeige: v => zaehler9(v, "% × nett", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "still", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "grau", "wer": "nina 330 streng auf vor", "p": "spiegel 780 1560 1.1 ;  gesicht 780 1080 1 nina traurig", "t8": ["h1", 8], "sagt": "340 Du_bist/erbärmlich. @t8"}},
    {"s": "b", "ab": ["b1", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "blau", "wer": "nina 280 laecheln ;  lea 830 um sorge", "p": "tasse 560 1590 1.2", "t6": ["b1", 6], "sagt": "320 Passiert_doch/jedem! @t6", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "nina 420 streng n14", "p": "tasse 700 1600 1.2", "t7": ["b2", 7], "sagt": "420 Du_Trampel. @t7", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "nina 700 traurig ;  kindnina 330 ernst s.58", "p": "tuer 160 1500 1 offen ;  spiegel 960 1560 .9"}},
    {"s": "b", "ab": ["d1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "mama 700 streng ;  kindnina 330 ernst s.62", "p": "spiegel 960 1560 .9 ;  tuer 160 1500 1 offen"}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "nina 300 geist streng ;  nina 760 um traurig", "p": "tuer 1000 1500 1 zu"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "nina 300 streng vor ;  nina 800 um traurig", "begriff": "SELBSTABWERTUNG", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "nina 330 laecheln reicht", "t8": ["k1", 8], "p": "spiegel 780 1560 1.1 ;  gesicht 780 1080 1 nina laecheln ;  herz 780 760 .6 @t8"}},
  ],
  klang: [
    [["h1", 8], "plopp", 0.35],
    [["h1", 10], "dunkel", 0.5],
    [["b1", 2], "klirr", 0.5],
    [["b1", 6], "plopp", 0.35],
    [["b2", 1], "klirr", 0.5],
    [["b2", 5], "zisch", 0.4],
    [["b2", 7], "plopp", 0.35],
    [["b4", "ende", 0], "stille", 0.7],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
