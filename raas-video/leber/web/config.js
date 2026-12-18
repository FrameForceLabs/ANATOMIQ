// Video 5 · Leber — Einstellungen für Engine/HUD (vor kit.js laden)
window.ROWS = 5;
window.NSEC = 4;
window.OUTRO_ID = 'd3'; window.CTA_ID = 'd3';
window.HOOK = { l1: '!{LEBERWERTE} ZU HOCH?', l2: 'Training, Tabletten & der First Pass' };
window.CTA = { head: 'SERIE BLUTWERTE · TEIL 3 FOLGT', l1: 'Teil 3: die Niere', l2: '!{Folgen} und nichts verpassen', s2: 44, icon: 'follow' };
window.DISC = 'Nur Aufklärung · keine Anleitung · kein Arztersatz';
window.KW = {
  phys: /^(Leberwerte|Leber|Leberzellen|Blut|Muskeln|Muskel|Herz|Gallenwegen|Galle|Darm|Pfortader|Lymphe|Fetttröpfchen|Bilirubin|Muskelwert|ALT|AST|GGT|CK|Training|Niere|Kreatinin)$/,
  drug: /^(Tabletten|Tablette|Testosteron|Testosteron-Undecanoat|Methylgruppe|17α-Alkylierung|17α-alkylierte|Steroide|Wirkstoff|Anabolika|Spritzen|Gele|First|Pass)$/,
  warn: /^(kaputt|staut|komplett|blockiert|volle|Ladung|vier|Gallenstau|Gelbsucht|Hohlräume|Tumoren|Krebs|tückisch|hoch|acht|Nierenversagen|Arzt|Juckreiz|lügt)$/,
  evid: /^(Studie|Woche|selten|normal|einem|Prozent|Spanien|30|Teil|drei|gutartig)$/,
};
