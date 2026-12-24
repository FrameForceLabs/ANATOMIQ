// Folge 142 „Der Schlüssel fehlt“. Aus skripte/142.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 18, "satz": "Ich komme hier nicht raus.", "a": "Ich würde es merken", "b": "Ich würde suchen helfen"},
  faden: { stellen: [[null, 0], [["b2", 0], 2.0, 0.05], [["b3", 0], 3.0, 0.6], [["b4", 0], 4.0, 0.6]], zeige: v => zaehler9(v, "% × los", "", 160, 310) },
  schnitt: [
    {"s": "b", "raum": "abend", "ohne": 1, "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "abend", "wer": "jan 800 um laecheln ;  lea 300 sorge", "t10": ["h1", 10], "p": "tuer 560 1500 1 offen ;  schluessel 900 1220 .5 @t10", "t2": ["h1", 2], "sagt": "740 Geh_doch. @t2"}},
    {"s": "b", "ab": ["b1", 0], "raum": "wohnzimmer", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "lea 280 traurig ;  jan 780 um laecheln tief n14", "p": "sofa 720 1580 .9", "t2": ["b1", 2], "sagt": "740 Komisch_… @t2", "zz": 1}},
    {"s": "b", "ab": ["b2", 0], "raum": "strasse", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "strasse", "t8": ["b2", 8], "p": "auto 540 1500 1.4 lea ;  schild 540 640 .9 TANK_LEER @t8", "zz": 1}},
    {"s": "b", "ab": ["b3", 0], "raum": "still", "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "blau", "wer": "lea 280 sorge handy ;  jan 820 um laecheln", "p": "wort 550 640 .6 0,00_€", "t8": ["b3", 8], "sagt": "760 Nur_zur/Sicherheit. @t8", "zz": 1}},
    {"s": "b", "ab": ["b4", 0], "raum": "nacht", "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "nacht", "wer": "lea 420 muede haengt", "p": "tuer 800 1500 1.05 offen ;  pulli 160 1100 .9", "zz": 1}},
    {"s": "b", "ab": ["e1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "nacht", "wer": "lea 200 ernst", "p": "tuer 860 1500 1.05 offen ;  karton 560 1560 1.2 ;  karton 560 1356 1.1 ;  koffer 700 1560 .8"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "lea 540 traurig", "p": "kaefig 540 1700 1.3 offen", "begriff": "KONTROLLE", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "lea 300 ernst ;  mira 800 um traurig reicht haelt=schluessel", "p": "lampe 550 420"}},
  ],
  klang: [
    [["h1", 2], "plopp", 0.35],
    [["h1", 10], "metall", 0.5],
    [["b1", 2], "plopp", 0.35],
    [["b2", 9], "bremse", 0.5],
    [["b3", 5], "stein", 0.5],
    [["b3", 8], "plopp", 0.35],
    [["b4", "ende", 0], "stille", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["g1", 4], "metall", 0.5],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
