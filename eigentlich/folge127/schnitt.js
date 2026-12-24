// Folge 127 „Sein Platz“. Aus skripte/127.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 32, "satz": "Ist da noch frei?", "a": "Ich stehe immer auf", "b": "Nie aufgefallen"},
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b3", 0], 4.0, 0.6], [["b4", 0], 5.0, 0.6]], zeige: v => zaehler9(v, "% × abgegeben", "", 130, 310) },
  schnitt: [
    {"s": "b", "raum": "still", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "blau", "wer": "oma 340 laecheln sitzt ;  jan 760 um laecheln", "p": "fenster 300 600 .9 ;  fenster 800 600 .9", "t6": ["h1", 6], "sagt": "380 Danke! @t6"}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "kindjan 300 traurig ;  kindsam 820 laecheln", "p": "tuer 900 1500 1 offen ;  teddy 420 1620 .8", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "mama 320 laecheln s.8 ;  papa 520 laecheln s.8 ;  sam 720 um laecheln s.8", "p": "bild 160 600 .8", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "abend", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "abend", "wer": "jan 130 alt laecheln ;  mira 420 laecheln sitzt ;  tom 850 um laecheln sitzt", "p": "tisch 640 1560 ;  lampe 640 420", "vorn": "teller 560 1226 .9 voll ;  teller 730 1226 .9 voll", "t13": ["b4", 13], "sagt": "200 Ich_steh/gern! @t13", "zz": 1}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "jan 420 alt muede", "p": "stuhl 780 1560 1.2"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "grau", "wer": "jan 540 geist alt ernst", "p": "stuhl 800 1560 1.1", "begriff": "SELBSTVERLUST", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "jan 640 alt laecheln sitzt", "p": "fenster 260 620 .9 ;  tischlein 860 1560 ;  tasse 860 1226"}},
  ],
  klang: [
    [["h1", 0], "rollen", 0.5],
    [["h1", 6], "plopp", 0.35],
    [["b3", 6], "klirr", 0.3],
    [["b4", 13], "plopp", 0.35],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
