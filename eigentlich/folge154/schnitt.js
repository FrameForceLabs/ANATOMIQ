// Folge 154 „Das späte Lächeln“. Aus skripte/154.txt gebaut (bau_folge.py), dort ändern.
const FOLGE = {
  anzeige: {}, ende: ['k1', 'ende', 2.4],
  serie: {"name": "Sätze, die du nie gesagt hast", "teil": 16, "satz": "Ich wünsche mir das auch.", "a": "Ich sage es ihr", "b": "Ich schicke Herzen"},
  faden: { stellen: [[null, 0], [["h1", 0], 1.0, 0.05], [["a1", 0], 1.0, 0.6]], zeige: v => zaehler9(v, "% Sekunde~n", "ZU SPÄT", 140, 270) },
  schnitt: [
    {"s": "b", "raum": "wohnzimmer", "kam": [[540, 960, 1.12], [540, 960, 1]], "c": {"r": "warm", "t9": ["h1", 9], "wer": "lea 780 um laecheln brust ;  mira 300 ernst !t9 ;  mira 300 laecheln @t9", "p": "lampe 550 420", "t2": ["h1", 2], "sagt": "760 Ich_bin/schwanger! @t2", "zz": 1}},
    {"s": "b", "ab": ["a1", 0], "raum": "abend", "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "abend", "wer": "mira 440 traurig reicht ;  lea 620 um laecheln reicht", "zz": 1}},
    {"s": "chat", "ab": ["b3", 0], "raum": "still", "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"name": "Lea 💛", "unter": "schwanger 🤰", "t0": ["b3", 0], "m0": "Ich bin so glücklich! @t0", "t3": ["b3", 3], "m1": ">❤️❤️❤️❤️❤️❤️❤️ @t3", "zz": 1}},
    {"s": "bett", "ab": ["b4", 0], "raum": "nacht", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "nacht", "wer": "mira traenen", "t8": ["b4", 8], "p": "wort 760 640 .7 negativ @t8"}},
    {"s": "b", "ab": ["d2", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 960, 1], [540, 980, 1.05]], "c": {"r": "warm", "wer": "kindnina 760 um laecheln ;  papa 540 laecheln hoch ;  kindmira 240 traurig reicht haelt=zettel", "p": "zettel 700 700 .8 1"}},
    {"s": "b", "ab": ["e1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[540, 1000, 1.06], [540, 960, 1]], "c": {"r": "warm", "wer": "mira 420 ernst brust", "p": "fenster 800 640 .9"}},
    {"s": "b", "ab": ["g1", 0], "raum": "nacht", "ohne": 1, "kam": [[540, 960, 1.02], [500, 980, 1.07]], "c": {"r": "nacht", "wer": "mira 420 traurig ruht", "p": "herzgrau 780 680 1.1", "begriff": "NEID", "tb": ["g1", 2]}},
    {"s": "b", "ab": ["k1", 0], "raum": "wohnzimmer", "ohne": 1, "kam": [[560, 980, 1.06], [540, 960, 1.01]], "c": {"r": "warm", "wer": "mira 300 traenen ;  lea 780 um traurig reicht", "p": "lampe 550 420"}},
  ],
  klang: [
    [["h1", 1], "herz", 0.5],
    [["h1", 2], "plopp", 0.35],
    [["h1", 5], "stille", 0.5],
    [["b3", 0], "nachricht", 0.5],
    [["b3", 2], "tippen", 0.5],
    [["b3", 3], "senden", 0.5],
    [["b3", 5], "herz", 0.5],
    [["b4", "ende", 0], "stille", 0.5],
    [["g1", 2], "stempel", 0.45],
    [["k1", "ende", 0.3], "herz", 0.8],
  ],
};
