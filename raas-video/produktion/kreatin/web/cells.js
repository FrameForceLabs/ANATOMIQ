// =============== Kreatin fürs Gehirn: Was die Studien wirklich zeigen — Tafeln (Grundfassung von geruest.py) ===============
// Jede Tafel: CELLS.push({ c, r, code, title, build(g, A) { … } }). Zeiten nur über S(id), W(id, 'Wort'), WE(…).
// Platzhalter (PLATZHALTER) durch echte Zeichnungen ersetzen – Stil: STIL.md, Bausteine: API.md + katalog_*.png.
window.CELLS = window.CELLS || [];
window.FLASH = [];   // optionale Kapitel-Karten: { t0, t1, text, col, size }

// ---------------- A1: KREATIN IM KOPF ----------------
// BILD-IDEE (Skript): Halbtransparente Kopf-Silhouette neben einem Oberarmmuskel, beide mit demselben Akku-Symbol für Phosphokreatin, technische Linienzeichnung.
CELLS.push({ c: 0, r: 0, code: "A1", title: "KREATIN IM KOPF", build(g, A) {
  // h1 (0.1–1.8 s): „Kreatin kennst du für *Muskeln*.“
  // h2 (1.9–4.4 s): „Aber dein *Gehirn* nutzt denselben Energiepuffer.“
  section(0, 0, "KREATIN IM KOPF");
  sfx(0, 'boom', 1); shake(.03, 7, .45);
  const poster = G(g);
  T(poster, 80, 200, "KREATIN FÜRS GEHIRN", { size: 76, weight: 700, ls: 4 });
  T(poster, 84, 250, "Was ist wirklich belegt?", { size: 33, font: F.serif, italic: true, fill: C.ink2 });
  T(poster, 1000, 120, 'DATENBLATT 07', { size: 26, font: F.mono, weight: 600, anchor: 'end', ls: 3 });
  el('line', { x1: 80, y1: 274, x2: 1000, y2: 274, stroke: C.ink, 'stroke-width': 3 }, poster);
  A.fade(poster, S("h2") + .5, .5);
  // PLATZHALTER: Hook-Bild (groß, sofort ab t = 0 sichtbar, Wörter aus h1/h2 als Auslöser)
  { const t = W("h1", "Muskeln") - .2, k = G(g); Token(k, 300, 460, "Muskeln", { size: 44, fill: C.ochreL }); A.pop(k, t, .35, 300, 460); sfx(t + .05, 'pop', .7); }
  { const t = W("h2", "Gehirn") - .2, k = G(g); Token(k, 780, 460, "Gehirn", { size: 44, fill: C.ochreL }); A.pop(k, t, .35, 780, 460); sfx(t + .05, 'pop', .7); }
  shot(0, 0, 0, 540, 521, 1.0, { d: .01 });
}});

// ---------------- A2: ENERGIEPUFFER ----------------
// BILD-IDEE (Skript): Nervenzelle im Querschnitt mit Mitochondrium: Phosphokreatin als Akku-Symbol gibt ein Phosphat an ADP weiter, ATP entsteht, beschriftete Pfeile.
CELLS.push({ c: 1, r: 0, code: "A2", title: "ENERGIEPUFFER", build(g, A) {
  // a1 (4.7–8.6 s): „Nervenzellen verbrauchen ständig *ATP*, die Energiewährung der Zelle.“
  // a2 (8.7–13.8 s): „Phosphokreatin gibt blitzschnell ein Phosphat ab und baut so ATP *wieder auf*.“
  // a3 (13.9–16.8 s): „Einen Teil seines Kreatins bildet das Gehirn *selbst*.“
  section(S("a1") - .3, 1, "01 · ENERGIEPUFFER");
  const t0 = S("a1") - .25;
  const ti = T(g, 80, 205, "ATP = ENERGIEWÄHRUNG", { size: 72, weight: 700, ls: 3, fill: C.rust });
  A.pop(ti, t0 + .1, .4, 380, 170); sfx(t0 + .15, 'boom', .5);
  // PLATZHALTER: Zeichnung nach BILD-IDEE; Elemente auf Schlüsselwörter einblenden (A.pop/A.fade/A.draw + sfx)
  { const t = W("a1", "ATP") - .2, k = G(g); Token(k, 300, 360, "ATP", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 360); sfx(t + .05, 'pop', .6); }
  { const t = W("a2", "wieder") - .2, k = G(g); Token(k, 300, 550, "wieder", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 550); sfx(t + .05, 'pop', .6); }
  { const t = W("a3", "selbst") - .2, k = G(g); Token(k, 300, 740, "selbst", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 740); sfx(t + .05, 'pop', .6); }
  shot(S("a1") - .25, 1, 0, 540, 300, 1.12, { d: .8 });
  shot(S("a2") - .25, 1, 0, 540, 521, 1.12, { d: .8 });
  shot(S("a3") - .25, 1, 0, 540, 700, 1.12, { d: .8 });
}});

// ---------------- B1: ENGES TOR ----------------
// BILD-IDEE (Skript): Blut-Hirn-Schranke als Gefäßwand mit schmalen Transporter-Toren; davor viele Kreatin-Moleküle, dahinter nur wenige. Daneben zwei Füllstandsanzeigen Muskel und Gehirn.
CELLS.push({ c: 0, r: 1, code: "B1", title: "ENGES TOR", build(g, A) {
  // b1 (17.1–21.4 s): „Der Rest muss durch die *Blut-Hirn-Schranke*, eine Art Grenzkontrolle der Hirngefäße.“
  // b2 (21.5–24.5 s): „Dort lässt ein Transporter nur *begrenzt* Kreatin durch.“
  section(S("b1") - .3, 2, "02 · ENGES TOR");
  const t0 = S("b1") - .25;
  const ti = T(g, 80, 205, "+3 BIS 10 %", { size: 84, weight: 700, ls: 3, fill: C.rust });
  A.pop(ti, t0 + .1, .4, 380, 170); sfx(t0 + .15, 'boom', .5);
  // PLATZHALTER: Zeichnung nach BILD-IDEE; Elemente auf Schlüsselwörter einblenden (A.pop/A.fade/A.draw + sfx)
  { const t = W("b1", "Blut-Hirn-Schranke") - .2, k = G(g); Token(k, 300, 360, "Blut-Hirn-Schranke", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 360); sfx(t + .05, 'pop', .6); }
  { const t = W("b2", "begrenzt") - .2, k = G(g); Token(k, 300, 550, "begrenzt", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 550); sfx(t + .05, 'pop', .6); }
  shot(S("b1") - .25, 0, 1, 540, 300, 1.12, { d: .8 });
  shot(S("b2") - .25, 0, 1, 540, 521, 1.12, { d: .8 });
}});

// ---------------- B2: ENGES TOR · II ----------------
// BILD-IDEE (Skript): Blut-Hirn-Schranke als Gefäßwand mit schmalen Transporter-Toren; davor viele Kreatin-Moleküle, dahinter nur wenige. Daneben zwei Füllstandsanzeigen Muskel und Gehirn.
CELLS.push({ c: 1, r: 1, code: "B2", title: "ENGES TOR · II", build(g, A) {
  // b3 (24.6–30.1 s): „Messungen zeigen: Als Ergänzung steigt Kreatin im Gehirn meist nur um drei bis zehn *Prozent*.“
  // b4 (30.2–34.7 s): „In einzelnen Studien stieg es *gar nicht*. Im Muskel ist der Anstieg deutlich größer.“
  const t0 = S("b3") - .25;
  const ti = T(g, 80, 205, "ENGES TOR", { size: 84, weight: 700, ls: 3, fill: C.rust });
  A.pop(ti, t0 + .1, .4, 380, 170); sfx(t0 + .15, 'boom', .5);
  // PLATZHALTER: Zeichnung nach BILD-IDEE; Elemente auf Schlüsselwörter einblenden (A.pop/A.fade/A.draw + sfx)
  { const t = W("b3", "Prozent") - .2, k = G(g); Token(k, 300, 360, "Prozent", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 360); sfx(t + .05, 'pop', .6); }
  { const t = W("b4", "gar") - .2, k = G(g); Token(k, 300, 550, "gar", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 550); sfx(t + .05, 'pop', .6); }
  shot(S("b3") - .25, 1, 1, 540, 300, 1.12, { d: .8 });
  shot(S("b4") - .25, 1, 1, 540, 521, 1.12, { d: .8 });
}});

// ---------------- C1: WAS STUDIEN ZEIGEN ----------------
// BILD-IDEE (Skript): Forest-Plot im Datenblatt-Stil: Gesamtkognition und Planen auf der Nulllinie, Gedächtnis knapp rechts davon, mit Stempel „doppelt gezählt“: eine Person als mehrere Punkte.
CELLS.push({ c: 0, r: 2, code: "C1", title: "WAS STUDIEN ZEIGEN", build(g, A) {
  // c1 (35.0–42.3 s): „Und das Denken? Das hat eine Meta-Analyse von 2024 untersucht, also eine Auswertung vieler kontrollierter Studien.“
  // c2 (42.4–47.5 s): „Beim Denken insgesamt und beim Planen und Steuern: *kein* nachweisbarer Unterschied zu Placebo.“
  // c3 (47.6–53.1 s): „Beim *Gedächtnis* fand sie einen kleinen Effekt. Aber sie zählte mehrere Tests derselben Leute *einzeln*.“
  section(S("c1") - .3, 3, "03 · WAS STUDIEN ZEIGEN");
  const t0 = S("c1") - .25;
  const ti = T(g, 80, 205, "GEDÄCHTNIS: NICHT GESICHERT", { size: 53, weight: 700, ls: 3, fill: C.rust });
  A.pop(ti, t0 + .1, .4, 380, 170); sfx(t0 + .15, 'boom', .5);
  // PLATZHALTER: Zeichnung nach BILD-IDEE; Elemente auf Schlüsselwörter einblenden (A.pop/A.fade/A.draw + sfx)
  { const t = W("c2", "kein") - .2, k = G(g); Token(k, 300, 550, "kein", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 550); sfx(t + .05, 'pop', .6); }
  { const t = W("c3", "Gedächtnis") - .2, k = G(g); Token(k, 300, 740, "Gedächtnis", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 740); sfx(t + .05, 'pop', .6); }
  { const t = W("c3", "einzeln") - .2, k = G(g); Token(k, 740, 740, "einzeln", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 740, 740); sfx(t + .05, 'pop', .6); }
  shot(S("c1") - .25, 0, 2, 540, 300, 1.12, { d: .8 });
  shot(S("c2") - .25, 0, 2, 540, 521, 1.12, { d: .8 });
  shot(S("c3") - .25, 0, 2, 540, 700, 1.12, { d: .8 });
}});

// ---------------- C2: WAS STUDIEN ZEIGEN · II ----------------
// BILD-IDEE (Skript): Forest-Plot im Datenblatt-Stil: Gesamtkognition und Planen auf der Nulllinie, Gedächtnis knapp rechts davon, mit Stempel „doppelt gezählt“: eine Person als mehrere Punkte.
CELLS.push({ c: 1, r: 2, code: "C2", title: "WAS STUDIEN ZEIGEN · II", build(g, A) {
  // c4 (53.2–59.1 s): „Die europäische Lebensmittelbehörde EFSA zieht daraus *keine* Schlüsse. Einen belegten Effekt aufs Denken sieht sie nicht.“
  // c5 (59.2–64.8 s): „Eine ältere Gedächtnis-Analyse hatte dasselbe Problem. Nach der Korrektur blieb kein *Gesamteffekt*.“
  const t0 = S("c4") - .25;
  const ti = T(g, 80, 205, "WAS STUDIEN ZEIGEN", { size: 80, weight: 700, ls: 3, fill: C.rust });
  A.pop(ti, t0 + .1, .4, 380, 170); sfx(t0 + .15, 'boom', .5);
  // PLATZHALTER: Zeichnung nach BILD-IDEE; Elemente auf Schlüsselwörter einblenden (A.pop/A.fade/A.draw + sfx)
  { const t = W("c4", "keine") - .2, k = G(g); Token(k, 300, 360, "keine", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 360); sfx(t + .05, 'pop', .6); }
  { const t = W("c5", "Gesamteffekt") - .2, k = G(g); Token(k, 300, 550, "Gesamteffekt", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 550); sfx(t + .05, 'pop', .6); }
  shot(S("c4") - .25, 1, 2, 540, 300, 1.12, { d: .8 });
  shot(S("c5") - .25, 1, 2, 540, 521, 1.12, { d: .8 });
}});

// ---------------- D1: WO DAS WISSEN ENDET ----------------
// BILD-IDEE (Skript): Gehirn-Schema mit Fragezeichen an drei Feldern: Alter, Ernährung, Schlafentzug; dünne Studienbalken mit Lupe.
CELLS.push({ c: 0, r: 3, code: "D1", title: "WO DAS WISSEN ENDET", build(g, A) {
  // d1 (65.1–68.9 s): „Der Mythos „Kreatin macht *schlauer*“ hält den Daten also nicht stand.“
  // d2 (69.0–75.0 s): „Ob Ältere oder Vegetarier mehr profitieren, ist *unklar*. Die Studien widersprechen sich oder stehen allein.“
  // d3 (75.1–79.8 s): „Ein Effekt bei Schlafentzug kam aus einer *kleinen* Studie mit sehr hoher Einzeldosis.“
  section(S("d1") - .3, 4, "04 · WO DAS WISSEN ENDET");
  const t0 = S("d1") - .25;
  const ti = T(g, 80, 205, "KEIN HIRN-BOOSTER", { size: 84, weight: 700, ls: 3, fill: C.rust });
  A.pop(ti, t0 + .1, .4, 380, 170); sfx(t0 + .15, 'boom', .5);
  // PLATZHALTER: Zeichnung nach BILD-IDEE; Elemente auf Schlüsselwörter einblenden (A.pop/A.fade/A.draw + sfx)
  { const t = W("d1", "schlauer") - .2, k = G(g); Token(k, 300, 360, "schlauer", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 360); sfx(t + .05, 'pop', .6); }
  { const t = W("d2", "unklar") - .2, k = G(g); Token(k, 300, 550, "unklar", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 550); sfx(t + .05, 'pop', .6); }
  { const t = W("d3", "kleinen") - .2, k = G(g); Token(k, 300, 740, "kleinen", { size: 40, fill: C.ochreL }); A.pop(k, t, .35, 300, 740); sfx(t + .05, 'pop', .6); }
  shot(S("d1") - .25, 0, 3, 540, 300, 1.12, { d: .8 });
  shot(S("d2") - .25, 0, 3, 540, 521, 1.12, { d: .8 });
  shot(S("d3") - .25, 0, 3, 540, 700, 1.12, { d: .8 });
}});

// ---------------- D2: MERKE ----------------
// BILD-IDEE (Skript): Kleines Kreatin-Molekül passiert ein enges Tor ins Gehirn, daneben ein Fragezeichen beim Gedächtnis-Areal.
CELLS.push({ c: 1, r: 3, code: "D2", title: "MERKE", build(g, A) {
  // e1 (80.1–88.1 s): „Merke: Als Ergänzung steigt Kreatin im Gehirn nur um *wenige* Prozent. Ob es dem Gedächtnis hilft, ist *offen*. Ein Hirn-Booster ist es nicht.“
  section(S("e1") - .3, 5, "05 · MERKE");
  const t0 = S("e1") - .2;
  const cd = G(g); Card(cd, 70, 100, 940, 700, 'MERKE', { th: 66, tsize: 36 });
  A.fade(cd, t0, .35); sfx(t0 + .1, 'stamp', .8);
  // PLATZHALTER: 2–3 Merke-Zeilen mit Mark(✓/✗) wie in beispiele/niere (E1). Kurz, groß, Wort-genau einblenden.
  { const t = W("e1", "wenige") - .2, r = G(g); Badge(r, 150, 242, '•'); T(r, 214, 260, "wenige", { size: 62, weight: 700 }); A.pop(r, t, .35, 540, 240); sfx(t + .05, 'chime', .6); }
  { const t = W("e1", "offen") - .2, r = G(g); Badge(r, 150, 422, '•'); T(r, 214, 440, "offen", { size: 62, weight: 700 }); A.pop(r, t, .35, 540, 420); sfx(t + .05, 'chime', .6); }
  shot(S("e1") - .25, 1, 3, 540, 450, 1.08, { d: .8 });
}});

// ---------------- E1: QUELLEN ----------------
// BILD-IDEE (Skript): Kleines Kreatin-Molekül passiert ein enges Tor ins Gehirn, daneben ein Fragezeichen beim Gedächtnis-Areal.
CELLS.push({ c: 0, r: 4, code: "E1", title: "QUELLEN", build(g, A) {
  // e2 (89.8–92.6 s): „Was hast du bisher über Kreatin und Gehirn gehört?“
  const t0 = S("e2") - .4;
  const sr = G(g);
  T(sr, 80, 150, "DATENBLATT KÖRPER · FOLGE 07", { size: 26, font: F.mono, weight: 600, fill: C.rust, ls: 2 });
  T(sr, 80, 250, "Kreatin fürs Gehirn: Was ist wirklich be", { size: 52, weight: 700 });
  A.fade(sr, t0, .4);
  const q = G(g); Box(q, 60, 662, 960, 262, { title: 'QUELLEN (AUSWAHL)', th: 36, tsize: 20 });
  ["Xu et al., The effects of creatine supplementation on cognitive function in adults: a systematic review and meta-analysis, Front Nutr 2024", "Prokopidis et al., Effects of creatine supplementation on memory in healthy individuals: systematic review and meta-analysis of RCTs, Nutr Rev 2023", "McMorris et al., Creatine supplementation research fails to support the theoretical basis for an effect on cognition, Behav Brain Res 2024", "Dolan, Gualano & Rawson, Beyond muscle: effects of creatine supplementation on brain creatine, cognitive processing, and traumatic brain injury, Eur J Sport Sci 2019", "Gordji-Nejad et al., Single dose creatine improves cognitive performance and induces changes in cerebral high energy phosphates during sleep deprivation, Sci Rep 2024"].forEach((s, i) => T(q, 82, 730 + i * 38, s.length > 70 ? s.slice(0, 68) + '…' : s, { size: 21, font: F.mono, fill: C.ink2 }));
  A.fade(q, t0, .4);
  shot(S("e2") + .2, 0, 4, 540, 521, 1.0, { d: .7 });
  sfx(S("e2") + .2, 'whoosh', .8);
}});
