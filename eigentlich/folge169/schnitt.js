// Folge 169 „Tausend Tage Frieden“. Aus skripte/169.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 13, "satz": "Ich wollte Pilze.", "a": "Ich schweige zur Strafe", "b": "Ich schweige aus Angst"},
  faden: { stellen: [[null, 0], [["h1", 0], 1000.0, 0.05], [["a1", 0], 1.0, 0.6], [["b1", 0], 2.0, 0.6], [["b3", 0], 500.0, 0.6], [["b4", 0], 1000.0, 0.6]], zeige: v => zaehler9(v, "% Tag~e", "OHNE STREIT", 170, 270) },
  schnitt: [
    {"s": "b", "raum": "abend", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "jan 280 laecheln sitzt ;  mira 820 um ernst sitzt", "p": "lampe 550 420 ;  tisch 550 1560 ;  teller 550 1226 1.1 voll", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "jan 280 streng ;  mira 820 um streng vor", "p": "blitz 550 620 .8", "t8": ["a1", 8], "sagt": "780 PILZE! @t8", "zz": 1}},
    {"s": "b", "ab": ["b1", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "warm", "wer": "jan 280 ernst ;  mira 820 um laecheln reicht haelt=karton", "t7": ["b1", 7], "sagt": "780 Salami_ist/auch_gut. @t7", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "wohnzimmer", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "rosa", "wer": "jan 420 laecheln ;  mira 600 um laecheln ;  lea 900 um laecheln", "p": "herz 510 620 .7", "t4": ["b3", 4], "sagt": "860 Ihr_streitet/ja_nie! @t4", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "p": "auto 540 1500 1.4 mira ;  wort 700 800 1 🍕", "zz": 1}},
    {"s": "b", "ab": ["e1", 0], "raum": "abend", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "jan 280 laecheln sitzt ;  mira 820 um geist ernst sitzt", "p": "lampe 550 420 ;  tisch 550 1560"}},
    {"s": "b", "ab": ["g1", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "grau", "wer": "mira 420 traurig gesicht", "p": "pflanze 780 1560 1.2 1", "begriff": "SILENT TREATMENT", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "mira 330 ernst vor ;  jan 820 um auf"}},
  ],
  klang: [
    [["h1", "ende", 0], "stille", 0.5],
    [["a1", 8], "plopp", 0.35],
    [["b1", 7], "plopp", 0.35],
    [["b3", 4], "plopp", 0.35],
    [["b4", "ende", 0], "stille", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", 9], "plopp", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
