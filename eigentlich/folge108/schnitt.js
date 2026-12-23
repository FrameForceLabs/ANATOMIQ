// Folge 108 „Zuletzt online“. Aus skripte/108.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 1.6],
  faden: { stellen: [[null, 0], [["a1", 0], 5.0, 0.05], [["b1", 0], 20.0, 0.6], [["b3", 0], 40.0, 0.6]], zeige: v => zaehler9(v, "% ×", "NACHGESEHEN", 170, 270) },
  schnitt: [
    {"s": "bett", "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "nacht", "wer": "nina muede", "p": "uhr 760 540 02:14 ;  handygross 880 1300 .42 online"}},
    {"s": "chat", "ab": ["a1", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"name": "Leo", "unter": "zuletzt online 22:08", "m0": ">Schlaf gut ❤️", "zz": 1}},
    {"s": "chat", "ab": ["b1", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"name": "Leo", "unter": "online", "m0": ">Schlaf gut ❤️", "zz": 1}},
    {"s": "bett", "ab": ["b2", 0], "raum": "nacht", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "nina traurig", "p": "uhr 760 620 .8 02:31", "te": ["b2", "ende", 0], "sagt": "~330 Wer_ist_es? @te", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "wohnzimmer", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "nina 280 muede sitzt tief", "p": "tisch 660 1560 ;  lampe 660 430 ;  zettel 640 1130 .8 02:14/02:31/06:50", "vorn": "tasse 860 1226", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "still", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "blau", "wer": "nina 300 ernst reicht", "p": "zettel 720 640 1.3 02:14/02:31/06:50", "zz": 1}},
    {"s": "b", "ab": ["b5", 0], "raum": "garten", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "park", "wer": "ben 760 um laecheln ;  nina 280 traenen", "p": "baum 960 1480 .8", "t4": ["b5", 4], "sagt": "740 Na,_alles_gut? @t4"}},
    {"s": "b", "ab": ["d1", 0], "raum": "nacht", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "kindnina 300 sorge ernst ;  papa 850 um geht schatten", "p": "tuer 850 1500 1.1 offen"}},
    {"s": "b", "ab": ["d2", 0], "raum": "still", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "blau", "wer": "jan 280 ernst sitzt sorge tief", "p": "tisch 640 1560 ;  laptop 640 1226 1.3 Chef_●"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "nina 330 muede handy", "p": "nachtfenster 760 640", "begriff": "OBSESSION", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "nina 300 traurig handy n16 ;  ben 850 um geist ernst"}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "nina 300 ernst ;  mama 840 um laecheln reicht haelt=tasse", "p": "lampe 560 440"}},
  ],
  klang: [
    [["h1", 5], "vibkurz", 0.5],
    [["b1", "ende", 0], "herz", 0.8],
    [["b3", 5], "stift", 0.5],
    [["b5", 4], "plopp", 0.35],
    [["d1", 6], "schritt", 0.5],
    [["d1", 8], "schritt", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
