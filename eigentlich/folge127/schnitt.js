// Folge 127 „Sein Platz“. Aus skripte/127.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["a1", 0], 1.0, 0.05], [["b1", 0], 2.0, 0.6], [["b2", 0], 3.0, 0.6], [["b3", 0], 4.0, 0.6], [["b4", 0], 5.0, 0.6]], zeige: v => zaehler9(v, "% × abgegeben", "", 130, 310) },
  schnitt: [
    {"s": "b", "raum": "still", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "blau", "wer": "oma 340 laecheln sitzt ;  jan 760 um laecheln", "p": "fenster 300 600 .9 ;  fenster 800 600 .9", "t6": ["h1", 6], "sagt": "380 Danke! @t6"}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "kindjan 300 traurig ;  kindsam 820 laecheln", "p": "tuer 900 1500 1 offen ;  teddy 420 1620 .8", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "garten", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "park", "wer": "jan 200 ernst ;  tom 560 laecheln ;  lea 860 um ernst", "t13": ["b1", 13], "sagt": "240 Geh_du! @t13", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "still", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "blau", "wer": "jan 260 laecheln vor ;  ben 800 laecheln sitzt", "p": "laptop 560 1226 1 ;  tischlein 560 1560", "t7": ["b2", 7], "sagt": "280 Er_kann/das_gut! @t7", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "mama 320 laecheln s.8 ;  papa 520 laecheln s.8 ;  sam 720 um laecheln s.8", "p": "bild 160 600 .8", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "jan 130 alt laecheln ;  mira 420 laecheln sitzt ;  tom 850 um laecheln sitzt", "p": "tisch 640 1560 ;  lampe 640 420", "vorn": "teller 560 1226 .9 voll ;  teller 730 1226 .9 voll", "t13": ["b4", 13], "sagt": "200 Ich_steh/gern! @t13", "zz": 1}},
    {"s": "b", "ab": ["d1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "blau", "wer": "lea 300 laecheln ;  opa 640 ernst ;  nina 780 ernst ;  ben 930 ernst", "t5": ["d1", 5], "sagt": "320 Bitte! @t5"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "grau", "wer": "jan 540 geist alt ernst", "p": "stuhl 800 1560 1.1", "begriff": "SELBSTVERLUST", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "jan 420 alt muede", "p": "stuhl 780 1560 1.2"}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "jan 640 alt laecheln sitzt", "p": "fenster 260 620 .9 ;  tischlein 860 1560 ;  tasse 860 1226"}},
  ],
  klang: [
    [["h1", 0], "rollen", 0.5],
    [["h1", 6], "plopp", 0.35],
    [["b1", 13], "plopp", 0.35],
    [["b2", 7], "plopp", 0.35],
    [["b3", 6], "klirr", 0.3],
    [["b4", 13], "plopp", 0.35],
    [["d1", 5], "plopp", 0.35],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
