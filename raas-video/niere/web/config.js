// Video 6 · Niere — Einstellungen für Engine/HUD (vor kit.js laden)
window.ROWS = 5;
window.NSEC = 5;
window.OUTRO_ID = 'e2'; window.CTA_ID = 'e2';
window.HOOK = { l1: '!{KREATININ} ZU HOCH?', l2: 'Warum der Wert bei Kraftsportlern lügt' };
window.CTA = { head: 'NÄCHSTES VIDEO · DU ENTSCHEIDEST', l1: 'Welche Werte', l2: 'als Nächstes? !{↓ Kommentare}' };
window.DISC = 'Nur Aufklärung · keine Anleitung · kein Arztersatz';
window.KW = {
  phys: /^(Kreatinin|Nieren|Niere|Blut|Muskeln|Muskelmasse|Körperzellen|Cystatin|C|Harnstoff|Eiweiß|Urin|Filter|Nierenfiltern|Hormone|Labor|Kreatin-Pulver|Fleisch|Protein|Schilddrüse)$/,
  drug: /^(Anabolika|Kortison|Konsum|Absetzen)$/,
  warn: /^(kaputt|lügt|versteckt|schlechter|Entzündungen|verfälschen|Narben|überlasten|spät|Dialyse|Nierenschaden|wenig|steigt)$/,
  evid: /^(Studie|Fallserie|Leitlinie|Nieren-Leitlinie|ausdrücklich|auch|Bodybuilder|180|Liter|zehn|Neun|Merke|besserten|nicht|Kommentare)$/,
};
