// Kreatin fürs Gehirn: Was die Studien wirklich zeigen — Einstellungen für Engine/HUD (erzeugt von geruest.py; Agent Animation darf alles anpassen)
window.ROWS = 5;
window.NSEC = 5;
window.OUTRO_ID = "e2"; window.CTA_ID = "e2";
window.HOOK = { l1: "!{KREATIN} FÜRS GEHIRN?", l2: "Was ist wirklich belegt?" };   // l1 ≤ 24 Zeichen, l2 ≤ 34 Zeichen (sonst s1/s2 kleiner setzen)
window.CTA = { head: 'NÄCHSTES VIDEO · DU ENTSCHEIDEST', l1: "Deine Meinung?", l2: "!{↓ Kommentare}" };
window.DISC = 'Nur Aufklärung · keine Anleitung · kein Arztersatz';
window.KW = {   // Farben der Untertitel-Wörter: phys = Körper (rost), drug = Stoff (blau), warn = Warnung (rot), evid = Beleg (grün)
  phys: /^(ATP|Blut-Hirn-Schranke|Gedächtnis|Gehirn|Gesamteffekt|Muskeln)$/,
  drug: /^(Kreatin|Phosphokreatin)$/,
  warn: /^(Mythos|begrenzt|einzeln|gar|kein|keine|kleinen|nicht|offen|unklar|wenige)$/,
  evid: /^(Merke|Meta-Analyse|Placebo|Prozent|Studie|Studien|EFSA)$/,
};
