(() => {
  const store = new Map(), subs = new Set();
  const put = (p, d) => store.set(p, JSON.parse(JSON.stringify(d)));
  const T0 = '2026-12-18T01:41:00.000Z';
  const ag = [
    ['scout', { name: 'Scout', rolle: 'Themen-Scout', form: 'eule', farbe: '#f5b83d', accessoire: 'lampe', art: 'agent', status: 'aktiv', reihe: 10, zeitplan: 'jede Nacht um 02:36 Uhr', zustand: 'fertig', zuletzt: T0, nachricht: '10 neue Themen aus 18 Kandidaten!', beschreibung: 'Sucht jede Nacht neue Studien und Fragen.' }],
    ['du', { name: 'Du', rolle: 'Freigabe', form: 'rund', farbe: '#eef0f3', accessoire: 'stempel', art: 'mensch', status: 'aktiv', reihe: 20 }],
    ['fakten', { name: 'Fakten', rolle: 'Recherche & Faktencheck', form: 'kapsel', farbe: '#2ec4b6', accessoire: 'kolben', art: 'agent', status: 'aktiv', reihe: 30, zustand: 'fertig', gestartet: '2026-12-19T02:47:10.000Z', zuletzt: '2026-12-19T03:10:00.000Z', trigger: 'trig_01TESTTESTTEST', ausloeser: 'freigabe', taetigkeit: 'PRÜFT', zeitplan: 'sofort nach jeder Freigabe, dazu nachts um 03:47 Uhr', nachricht: '2 Dossiers fertig, 4 warten noch', beschreibung: 'Recherchiert freigegebene Themen und legt Dossiers an.' }],
    ['skript', { name: 'Skript', rolle: 'Sprechertext', form: 'wuerfel', farbe: '#ff8a65', accessoire: 'rolle', art: 'agent', status: 'aktiv', reihe: 40, zustand: 'fertig', gestartet: '2026-12-19T04:13:20.000Z', zuletzt: '2026-12-19T04:16:00.000Z', trigger: 'trig_01SKRIPTSKRIPT', ausloeser: 'fakten', taetigkeit: 'SCHREIBT', zeitplan: 'direkt nach jedem Fakten-Lauf, dazu nachts um 05:13 Uhr', nachricht: '1 Text fertig!', beschreibung: 'Schreibt aus jedem fertigen Dossier einen sprechfertigen Videotext für 65 bis 80 Sekunden.' }],
    ['stimme', { name: 'Stimme', rolle: 'Vertonung', form: 'tropfen', farbe: '#c86bfa', accessoire: 'mikro', art: 'agent', status: 'geplant', reihe: 50 }],
    ['animation', { name: 'Animation', rolle: 'Grafik & Bewegung', form: 'geist', farbe: '#4d9fff', accessoire: 'pinsel', art: 'agent', status: 'geplant', reihe: 60 }],
    ['mix', { name: 'Mix', rolle: 'Schnitt & Ton', form: 'rund', farbe: '#ff5fa2', accessoire: 'kopfhoerer', art: 'agent', status: 'geplant', reihe: 70 }],
    ['pruefer', { name: 'Prüfer', rolle: 'Qualitätskontrolle', form: 'kapsel', farbe: '#8bd450', accessoire: 'lupe', art: 'agent', status: 'geplant', reihe: 80 }],
    ['kanal', { name: 'Kanal', rolle: 'Folge in den Kanal stellen', form: 'wuerfel', farbe: '#5ad1ff', accessoire: 'handy', art: 'agent', status: 'geplant', reihe: 90 }]
  ];
  ag.forEach(([id, d]) => put('agenten/' + id, d));
  const K = ['Medikament', 'Körperfunktion', 'Supplements', 'Hormone & Anabolika', 'Blutwerte', 'Medikament', 'Blutwerte', 'Hormone & Anabolika', 'Körperfunktion', 'Training & Ernährung'];
  const TT = ['Abnehmspritzen: Warum auch Muskeln schwinden', 'Schilddrüse: Wie T3 den Grundumsatz steuert', 'Kreatin im Gehirn: Was Studien zeigen', 'SARMs: Was über Leber und HDL bekannt ist', 'Ferritin: Warum Sportler leere Eisenspeicher haben', 'Kortison: Warum es Muskeln abbaut', 'Insulinresistenz: Was der HOMA-Wert misst', 'Schlafmangel und Testosteron', 'Koffein: Der Trick mit dem Adenosin', 'Muskelkater: Was wirklich dahintersteckt'];
  TT.forEach((t, i) => put('themen/n20261218-' + String(i + 1).padStart(2, '0'), { titel: t, hook: 'Beispiel-Hook für den Test, ein Satz, der neugierig macht?', warum: 'Beispieltext: neue Studie im Dezember, viele Fragen in Foren.', punkte: ['Erster Kernpunkt als Beispiel', 'Zweiter Kernpunkt mit etwas mehr Text, damit die Zeile umbricht', 'Dritter Punkt'], kategorie: K[i], evidenz: i % 3 ? 'RCT + Übersichtsarbeit' : 'Beobachtungsstudie (Zusammenhang)', quellen: [{ t: 'Beispielquelle 2025, Journal', u: 'https://pubmed.ncbi.nlm.nih.gov/' }, { t: 'Leitlinie Beispiel', u: 'https://example.org/' }], score: 9 - (i % 5), status: 'neu', von: 'scout', lauf: '20261218', erstellt: T0, notiz: '' }));
  put('themen/p-niere', { titel: 'Blutwerte 3/3: Warum Kreatinin lügt', kategorie: 'Blutwerte', status: 'produziert', von: 'du', erstellt: '2026-12-17T20:00:00.000Z', entschieden: '2026-12-17T21:02:00.000Z' });

  ['01','02','03','04','05','06'].forEach((n, i) => { const p = 'themen/n20261218-' + n; store.set(p, { ...store.get(p), status: 'freigegeben', entschieden: '2026-12-18T05:0' + i + ':00.000Z' }); });
  put('recherchen/n20261218-01', { thema: 'n20261218-01', titel: 'Abnehmspritzen: Warum auch Muskeln schwinden', stand: 'fertig', urteil: 'gemischt', fazit: 'Unter Inkretin-Mitteln besteht ein Teil des Gewichtsverlusts aus fettfreier Masse. Krafttraining bremst den Verlust in einer RCT deutlich, die Datenlage zu Muskelfunktion ist aber noch dünn.', nq: 7, korrekturen: 1, lauf: '20261219-0347', aktualisiert: '2026-12-19T02:58:00.000Z' });
  put('recherchen/n20261218-02', { thema: 'n20261218-02', titel: 'Schilddrüse', stand: 'laeuft', aktualisiert: '2026-12-19T03:01:00.000Z' });
  put('recherchen/n20261218-03', { thema: 'n20261218-03', titel: 'Kreatin', stand: 'fehler', hinweis: 'Suche lieferte keine Primärquelle', aktualisiert: '2026-12-19T03:02:00.000Z' });
  put('recherchen/n20261218-05', { thema: 'n20261218-05', titel: 'Ferritin', stand: 'fertig', urteil: 'solide', fazit: 'Ferritin zeigt die Eisenspeicher früher als Hämoglobin. Bei Entzündung steigt es als Akute-Phase-Protein und kann einen Mangel verdecken.', nq: 6, korrekturen: 0, lauf: '20261219-0347', aktualisiert: '2026-12-19T03:10:00.000Z' });
  put('dossiers/n20261218-01', { thema: 'n20261218-01', titel: 'Abnehmspritzen: Warum auch Muskeln schwinden', lauf: '20261219-0347', aktualisiert: '2026-12-19T02:58:00.000Z', urteil: 'gemischt',
    fazit: 'Unter Inkretin-Mitteln besteht ein Teil des Gewichtsverlusts aus fettfreier Masse. Krafttraining bremst den Verlust in einer RCT deutlich, die Datenlage zu Muskelfunktion ist aber noch dünn.',
    kernbotschaft: 'Die Spritze nimmt Fett und ein Stück Muskel – Krafttraining holt sich einen Teil davon zurück.',
    check: [ { aussage: 'Ein Teil des Gewichtsverlusts ist Magermasse', ergebnis: 'bestaetigt', hinweis: 'In Zulassungsstudien mit DXA etwa ein Viertel bis ein Drittel des Verlusts fettfreie Masse.', q: [1, 2] }, { aussage: 'Kraft stieg mit Training um etwa 10 %', ergebnis: 'praezisiert', hinweis: 'Wert stammt aus der Pressemitteilung; der Fachartikel nennt den Unterschied zwischen den Gruppen, nicht den absoluten Anstieg.', q: [3] }, { aussage: 'Fettverlust blieb gleich', ergebnis: 'korrigiert', hinweis: 'Fettverlust war in der Trainingsgruppe leicht größer, der Unterschied aber nicht signifikant.', q: [3] } ],
    befunde: [ { aussage: 'Fettfreie Masse sinkt mit, wenn das Gewicht stark fällt', status: 'belegt', beleg: 'DXA-Substudien großer RCTs, Erwachsene mit Adipositas', q: [1, 2] }, { aussage: 'Krafttraining schützt einen Teil der Muskelmasse', status: 'teilweise', beleg: 'Eine RCT mit 120 Teilnehmenden, 50–70 Jahre, ein Zentrum', q: [3] }, { aussage: 'Fettfreie Masse ist nicht gleich Muskel', status: 'belegt', beleg: 'DXA misst auch Wasser, Organe und Glykogen mit', q: [4] }, { aussage: 'Funktionelle Folgen im Alltag', status: 'unklar', beleg: 'Kaum Daten zu Stürzen oder Gebrechlichkeit', q: [] } ],
    zahlen: [ { wert: '≈ 25–40 %', bedeutung: 'Anteil fettfreier Masse am Gewichtsverlust in DXA-Substudien', q: [1, 2] }, { wert: '120', bedeutung: 'Teilnehmende in der T-REx-Studie (50–70 Jahre)', q: [3] }, { wert: '40 Wochen', bedeutung: 'Dauer der Studie', q: [3] } ],
    ablauf: [ 'Das Mittel dämpft Appetit und verlangsamt die Magenentleerung.', 'Weniger Energiezufuhr: Der Körper greift Fett- und Eiweißreserven an.', 'Ohne Trainingsreiz baut der Muskel Eiweiß schneller ab als auf.', 'Krafttraining setzt einen Wachstumsreiz und bremst den Abbau.' ],
    mythen: [ { mythos: 'Die Spritze baut gezielt Muskeln ab.', fakt: 'Muskelverlust kommt bei jeder starken Gewichtsabnahme vor, nicht nur durch das Mittel.', q: [4] } ],
    grenzen: [ 'Nur eine RCT zu Training plus Wirkstoff; Ergebnisse nicht auf jüngere Menschen übertragbar.', 'Zahlen zur Kraft stammen teils aus einer Pressemitteilung.' ],
    bildideen: [ 'Körper-Schnitt mit Fett (gelb) und Muskel (rot), die sich im Zeitraffer verkleinern.', 'Zwei Balken nebeneinander: mit und ohne Training.' ],
    offen: [ 'Bleibt der Schutz nach dem Absetzen erhalten?' ],
    quellen: [ { n: 1, t: 'Wilding et al., Semaglutide in adults with obesity, NEJM 2021', u: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2032183', art: 'RCT', gelesen: 'abstract', jahr: 2021 }, { n: 2, t: 'Neeland et al., Changes in lean body mass with GLP-1 RA, Diabetes Obes Metab 2024', u: 'https://pubmed.ncbi.nlm.nih.gov/', art: 'Review', gelesen: 'abstract', jahr: 2024 }, { n: 3, t: 'T-REx trial, Pressemitteilung UWA 2026', u: 'https://www.uwa.edu.au/', art: 'Presse', gelesen: 'presse', jahr: 2026 }, { n: 4, t: 'Heymsfield et al., Body composition assessment, 2024', u: 'https://pubmed.ncbi.nlm.nih.gov/', art: 'Review', gelesen: 'suchergebnis', jahr: 2024 } ] });

  const TEXT = { thema: 'n20261218-01', titel: 'Abnehmspritzen: Warum auch Muskeln schwinden', lauf: '20261219-0513', aktualisiert: '2026-12-19T04:15:40.000Z', dossier: '2026-12-19T02:58:00.000Z',
    videotitel: 'Abnehmspritze: Was Krafttraining für deine Muskeln tut', hook: 'Mit der Abnehmspritze verlierst du nicht nur Fett. Eine neue Studie zeigt, was Hanteln dagegen ausrichten.',
    zeilen: [
      { id: 'h1', scene: 0, text: 'Mit der Abnehmspritze verlierst du *nicht nur* Fett.', q: [1] },
      { id: 'h2', scene: 0, text: 'Eine neue Studie zeigt, was *Hanteln* dagegen ausrichten.', q: [3] },
      { id: 'a1', scene: 1, text: 'Die Spritzen dämpfen den *Appetit*. Es entsteht ein großes Energiedefizit.', q: [2] },
      { id: 'a2', scene: 1, text: 'Das deckt der Körper vor allem aus Fett, aber auch aus *Magermasse*.', q: [1, 2] },
      { id: 'a3', scene: 1, text: 'Magermasse heißt: alles außer Fett. Also Muskel, aber auch *Wasser* und Organe.', q: [4] },
      { id: 'b1', scene: 2, text: 'In großen Studien war rund *ein Viertel* des Verlusts Magermasse.', q: [1, 2] },
      { id: 'b2', scene: 2, text: 'Die Spritze zerstört also *nicht* gezielt Muskeln.', q: [4] },
      { id: 'c1', scene: 3, text: 'Dann die neue Studie: 120 Menschen zwischen 50 und 70, zufällig in zwei Gruppen.', q: [3] },
      { id: 'c2', scene: 3, text: 'Die Hälfte machte zusätzlich *Krafttraining*.', q: [3] },
      { id: 'c3', scene: 3, text: 'Laut Pressemitteilung verloren die Trainierenden *weniger* Magermasse.', q: [3] },
      { id: 'd1', scene: 4, text: 'Heißt das: Mit genug Training verlierst du *gar keine* Muskeln?', q: [] },
      { id: 'd2', scene: 4, text: '*Nein*. Auch die Trainingsgruppe verlor Magermasse, nur *weniger*.', q: [3] },
      { id: 'e1', scene: 5, text: 'Wichtig: Das ist *eine* Studie, mit Älteren und an einem Zentrum.', q: [3] },
      { id: 'e2', scene: 5, text: 'Ob der Vorteil im Alltag vor *Stürzen* schützt, ist nicht untersucht.', q: [] },
      { id: 'f1', scene: 6, text: 'Merke: Die Spritze nimmt Fett und etwas Magermasse. Krafttraining *bremst* diesen Verlust.', q: [1, 3], hold: 1.6 },
      { id: 'f2', scene: 6, text: 'Trainierst du, während du abnimmst? Erzähl es unten.', q: [] }
    ],
    szenen: [
      { scene: 0, kapitel: 'Nicht nur Fett', bild: 'Körper-Schnitt mit Fett (gelb) und Muskel (rot), beide schrumpfen im Zeitraffer.', einblendung: 'Fett – und mehr?' },
      { scene: 1, kapitel: 'Was Magermasse ist', bild: 'Tortendiagramm: Muskel, Wasser, Organe, Knochen als Teile der Magermasse.', einblendung: 'Magermasse ≠ Muskel' },
      { scene: 2, kapitel: 'Ein Viertel', bild: 'Balken: Gewichtsverlust, davon ein Viertel rot markiert.', einblendung: '≈ 1/4 Magermasse' },
      { scene: 3, kapitel: 'Spritze plus Hanteln', bild: 'Zwei Gruppen nebeneinander, eine mit Hantel-Symbol.', einblendung: '120 Menschen' },
      { scene: 4, kapitel: 'Gar kein Verlust?', bild: 'Zwei Balken, beide sinken, einer weniger.', einblendung: 'Weniger, nicht null' },
      { scene: 5, kapitel: 'Wo das Wissen endet', bild: 'Lupe über einer einzelnen Studie.', einblendung: 'Eine Studie' },
      { scene: 6, kapitel: 'Merke', bild: 'Hantel neben einer Spritze im technischen Stil.', einblendung: '' }
    ],
    beschreibung: 'Mit der Abnehmspritze verlierst du nicht nur Fett. Ein Teil ist Magermasse, also auch Wasser und Organe. Krafttraining bremst den Verlust in einer Studie mit Älteren. Quellen: NEJM 2021, Diabetes Obes Metab 2024. Nur Aufklärung: keine Anleitung, keine Dosierungen, kein Arztersatz.',
    tags: ['abnehmspritze', 'krafttraining', 'muskelverlust', 'magermasse', 'medizinerklaert'],
    quellen: [ { n: 1, t: 'Wilding et al., Semaglutide in adults with obesity, NEJM 2021', u: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2032183' }, { n: 2, t: 'Neeland et al., Changes in lean body mass with GLP-1 RA, Diabetes Obes Metab 2024', u: 'https://pubmed.ncbi.nlm.nih.gov/' }, { n: 3, t: 'T-REx trial, Pressemitteilung UWA 2026', u: 'https://www.uwa.edu.au/' }, { n: 4, t: 'Heymsfield et al., Body composition assessment, 2024', u: 'https://pubmed.ncbi.nlm.nih.gov/' } ],
    aussprache: [ { wort: 'Magermasse', hinweis: 'MA-ger-mas-se' }, { wort: 'DXA', hinweis: 'DEH IX AH' } ],
    vorsicht: [ 'Magermasse nicht mit Muskel gleichsetzen.', 'Nicht auf jüngere Menschen übertragen: eine Studie, 50 bis 70 Jahre.' ],
    woerter: 214, dauer: 72 };
  put('sprechertexte/n20261218-01', TEXT);
  put('skripte/n20261218-01', { thema: 'n20261218-01', titel: TEXT.titel, stand: 'fertig', lauf: TEXT.lauf, aktualisiert: TEXT.aktualisiert, dossier: TEXT.dossier, dauer: 72, woerter: 214, videotitel: TEXT.videotitel, hook: TEXT.hook });
  if (window.__skAnfrage) put('steuerung/skript', { anfrage: window.__skAnfrage, von: 'fakten-20261219-0820' });
  if (window.__skPut) for (const [p, d] of Object.entries(window.__skPut)) put(p, { ...(store.get(p) || {}), ...d });

  // ---- Produktion (Test) ----
  for (const id of ['stimme', 'animation', 'mix']) put('agenten/' + id, { ...store.get('agenten/' + id), status: 'aktiv', zustand: 'bereit' });
  put('agenten/stimme', { ...store.get('agenten/stimme'), trigger: 'trig_01STIMMESTIMME', zeitplan: 'direkt nach Skript, dazu nachts um 05:43 Uhr' });
  const KAN = { title: TEXT.videotitel, hook: TEXT.hook, desc: TEXT.beschreibung, tags: TEXT.tags, chapters: [{ t: 0, l: 'Nicht nur Fett' }, { t: 8.4, l: 'Was Magermasse ist' }, { t: 21.2, l: 'Ein Viertel' }, { t: 64.5, l: 'Merke' }], sources: TEXT.quellen };
  const VID = (id, d) => ({ thema: id, titel: TEXT.videotitel, lauf: '20261219-0543', aktualisiert: d, dauer: 72.4, vorschau: '/_blob/vorschau01', cover: '/_blob/cover01', voll: '/_blob/voll01', groesse_mb: 18.2,
    stimme: { dauer: 72.4, zeilen: 16, min_asr: 0.966, mittel_asr: 0.996 }, animation: { ok: true, tafeln: Array.from({ length: 9 }, (_, i) => ({ code: 'A' + i, titel: 'Tafel ' + i })), hinweise: ['B2: Magermasse als Schema mit Etikett „schematisch“.'] },
    mix: { musik: 'bibliothek:ace_01.mp3', lufs: -14, dauer_s: 72.4 }, kanal: KAN });
  if (!window.__noVideo) {
    put('produktion/n20261218-01', { thema: 'n20261218-01', titel: TEXT.videotitel, stand: 'fertig', schritt: 'fertig', lauf: '20261219-0543', text: TEXT.aktualisiert, aktualisiert: '2026-12-19T06:58:00.000Z', dauer: 72.4, vorschau: '/_blob/vorschau01', cover: '/_blob/cover01', stimme: { dauer: 72.4, min_asr: 0.966, mittel_asr: 0.996 }, tafeln: 9 });
    put('videos/n20261218-01', VID('n20261218-01', '2026-12-19T06:58:00.000Z'));
  }
  put('skripte/n20261218-05', { thema: 'n20261218-05', titel: 'Ferritin', stand: 'fertig', lauf: 't', aktualisiert: '2026-12-19T04:16:00.000Z', dossier: '2026-12-19T03:00:00.000Z', dauer: 68, woerter: 200, videotitel: 'Ferritin: Warum Sportler leere Speicher haben', hook: 'Dein Hb ist top – und trotzdem bist du platt?' });
  if (window.__prPut) for (const [p, d] of Object.entries(window.__prPut)) put(p, { ...(store.get(p) || {}), ...d });
  put('laeufe/20261218-0236', { agent: 'scout', start: '2026-12-18T01:36:00.000Z', ende: T0, kandidaten: 18, gewaehlt: 10, zusammenfassung: '10 Themen aus 18 Kandidaten' });
  put('laeufe/fakten-20261219-0347', { agent: 'fakten', start: '2026-12-19T02:47:00.000Z', ende: '2026-12-19T03:10:00.000Z', kandidaten: 6, gewaehlt: 2, zusammenfassung: '2 Dossiers fertig, 1 Korrektur, 4 folgen morgen' });
  const snapDoc = p => { const d = store.get(p); return { id: p.split('/').pop(), exists: !!d, data: () => d && Object.freeze({ ...d }), metadata: { fromCache: false, hasPendingWrites: false } }; };
  const run = q => {
    let ds = [...store.entries()].filter(([p]) => p.split('/').slice(0, -1).join('/') === q.c).map(([p, d]) => ({ p, d }));
    for (const [f, op, v] of q.w) ds = ds.filter(({ d }) => op === 'in' ? v.includes(d[f]) : d[f] === v);
    if (q.o) ds.sort((a, b) => (String(a.d[q.o[0]] ?? '') < String(b.d[q.o[0]] ?? '') ? -1 : 1) * (q.o[1] === 'desc' ? -1 : 1)); else ds.sort((a, b) => a.p < b.p ? -1 : 1);
    if (q.l) ds = ds.slice(0, q.l);
    const docs = ds.map(({ p }) => snapDoc(p)); return { docs, size: docs.length, empty: !docs.length, docChanges: () => [], metadata: { fromCache: false, hasPendingWrites: false } };
  };
  const notify = () => subs.forEach(s => setTimeout(() => s.n(run(s.q)), 15));
  const ref = p => ({ id: p.split('/').pop(), path: p, get: async () => snapDoc(p), set: async d => { put(p, d); notify(); }, update: async d => { if (!store.has(p)) throw { code: 'invalid_argument' }; put(p, { ...store.get(p), ...d }); notify(); }, delete: async () => { store.delete(p); notify(); }, collection: c => qry(p + '/' + c) });
  const qry = (c, w = [], o = null, l = 0) => ({ path: c, where: (f, op, v) => qry(c, [...w, [f, op, v]], o, l), orderBy: (f, d = 'asc') => qry(c, w, [f, d], l), limit: n => qry(c, w, o, n), get: async () => run({ c, w, o, l }), onSnapshot: (n, e) => { const s = { q: { c, w, o, l }, n }; subs.add(s); setTimeout(() => n(run(s.q)), 60); return () => subs.delete(s); }, doc: id => ref(c + '/' + (id || Math.random().toString(36).slice(2))), add: async d => { const r = ref(c + '/' + Math.random().toString(36).slice(2)); await r.set(d); return r; } });
  const db = { doc: ref, collection: c => qry(c) };
  window.__store = store; window.__notify = () => notify();

  // ---- Mock: Claude Code Remote ----
  class McpError extends Error { constructor(code, message, retryable) { super(message); this.name = 'McpError'; this.code = code; this.retryable = !!retryable; } }
  window.__calls = [];
  const iso = () => new Date().toISOString();
  const routine = () => {
    const per = window.__perRun || 5;
    setTimeout(() => {
      const f = store.get('agenten/fakten');
      put('agenten/fakten', { ...f, zustand: 'sucht', gestartet: iso(), nachricht: 'Ich prüfe gerade deine Freigaben ...' }); notify();
      setTimeout(() => {
        const q = [...store.entries()].filter(([p]) => p.startsWith('themen/')).map(([p, d]) => [p.split('/')[1], d]).filter(([id, t]) => window.__needsRec(id, t)).slice(0, per);
        q.forEach(([id, t]) => put('recherchen/' + id, { thema: id, titel: t.titel, stand: 'fertig', urteil: 'solide', fazit: 'Test-Fazit.', aktualisiert: iso() }));
        const rest = [...store.entries()].filter(([p]) => p.startsWith('themen/')).filter(([p, d]) => window.__needsRec(p.split('/')[1], d)).length;
        put('agenten/fakten', { ...store.get('agenten/fakten'), zustand: 'fertig', zuletzt: iso(), nachricht: q.length + ' Dossiers fertig' + (rest ? ', ' + rest + ' warten noch' : '') }); notify();
      }, window.__runMs || 4000);
    }, 1200);
  };
  let skN = 0;
  const skriptRoutine = () => {
    setTimeout(() => {
      put('agenten/skript', { ...store.get('agenten/skript'), zustand: 'sucht', gestartet: iso(), nachricht: 'Ich schreibe gerade Sprechertexte ...' }); notify();
      setTimeout(() => {
        const q = [...store.entries()].filter(([p]) => p.startsWith('themen/')).map(([p, d]) => [p.split('/')[1], d]).filter(([id, t]) => window.__needsSkr(id, t));
        q.forEach(([id, t]) => {
          const old = store.get('skripte/' + id) || {}, r = store.get('recherchen/' + id) || {};
          const x = JSON.parse(JSON.stringify(TEXT)); x.thema = id; x.titel = t.titel; x.aktualisiert = iso(); x.dossier = r.aktualisiert; x.lauf = 'test-' + (++skN);
          if (id !== 'n20261218-01') { x.videotitel = String(t.titel).slice(0, 60); x.hook = 'Test-Hook für ' + t.titel; x.zeilen[0].text = 'Test-Hook für *' + t.titel + '*'; }
          if (old.stand === 'wunsch') x.aenderung = 'Neu geschrieben' + (old.wunsch ? ' nach deinem Wunsch: ' + old.wunsch : '') + '.';
          put('sprechertexte/' + id, x);
          put('skripte/' + id, { thema: id, titel: t.titel, stand: 'fertig', lauf: x.lauf, aktualisiert: x.aktualisiert, dossier: x.dossier, dauer: 70 + skN, woerter: 212, videotitel: x.videotitel, hook: x.hook });
        });
        put('agenten/skript', { ...store.get('agenten/skript'), zustand: 'fertig', zuletzt: iso(), nachricht: q.length + ' Texte fertig!' }); notify();
      }, window.__skMs || 3000);
    }, 1200);
  };

  const prodRoutine = () => {
    const ms = window.__prMs || 1500;
    setTimeout(() => {
      const q = [...store.entries()].filter(([p]) => p.startsWith('themen/')).map(([p, d]) => [p.split('/')[1], d]).filter(([id, t]) => window.__needsProd(id, t)).sort((a, b) => ((store.get('produktion/' + b[0]) || {}).stand === 'wunsch') - ((store.get('produktion/' + a[0]) || {}).stand === 'wunsch')).slice(0, 1);
      if (!q.length) return;
      const [id, t] = q[0];
      put('steuerung/produktion', { ...(store.get('steuerung/produktion') || {}), laeuft: true, lauf: 'test', gestartet: iso() });
      const set = (schritt, extra) => put('produktion/' + id, { ...(store.get('produktion/' + id) || {}), thema: id, titel: (store.get('skripte/' + id) || {}).videotitel || t.titel, stand: 'laeuft', schritt, aktualisiert: iso(), ...extra });
      put('agenten/stimme', { ...store.get('agenten/stimme'), zustand: 'sucht', gestartet: iso(), taetigkeit: 'SPRICHT', nachricht: 'Ich spreche gerade ...' });
      set('stimme', { text: (store.get('skripte/' + id) || {}).aktualisiert, hinweis: null }); notify();
      setTimeout(() => {
        put('agenten/stimme', { ...store.get('agenten/stimme'), zustand: 'fertig', zuletzt: iso(), nachricht: 'Vertont (70 s).' });
        put('agenten/animation', { ...store.get('agenten/animation'), zustand: 'sucht', gestartet: iso(), taetigkeit: 'ZEICHNET', nachricht: 'Ich zeichne ...' });
        set('animation', { stimme: { dauer: 70.2, min_asr: 0.95, mittel_asr: 0.993 } }); notify();
        setTimeout(() => {
          put('agenten/animation', { ...store.get('agenten/animation'), zustand: 'fertig', zuletzt: iso(), nachricht: '8 Tafeln gezeichnet.' });
          put('agenten/mix', { ...store.get('agenten/mix'), zustand: 'sucht', gestartet: iso(), taetigkeit: 'MISCHT', nachricht: 'Ich mische ...' });
          set('mix', { tafeln: 8 }); notify();
          setTimeout(() => {
            put('agenten/mix', { ...store.get('agenten/mix'), zustand: 'fertig', zuletzt: iso(), nachricht: 'Fertig – bitte ansehen!' });
            put('produktion/' + id, { ...store.get('produktion/' + id), stand: 'fertig', schritt: 'fertig', dauer: 70.2, vorschau: '/_blob/vorschau01', cover: '/_blob/cover01', aktualisiert: iso() });
            put('videos/' + id, { ...VID(id, iso()), titel: (store.get('skripte/' + id) || {}).videotitel || t.titel, dauer: 70.2 });
            put('steuerung/produktion', { ...store.get('steuerung/produktion'), laeuft: false, ende: iso() });
            put('laeufe/produktion-test', { agent: 'produktion', start: iso(), ende: iso(), kandidaten: 1, gewaehlt: [id], zusammenfassung: '1 Video fertig: ' + t.titel });
            notify();
          }, ms);
        }, ms);
      }, ms);
    }, 800);
  };
  const mcp = {
    listTools: async srv => {
      const m = window.__mcpMode || 'ok';
      if (m === 'notool') return { servers: [{ server: srv, authStatus: 'ok', tools: [{ name: 'list_triggers' }] }] };
      return { servers: [{ server: srv, authStatus: 'ok', tools: ['create_trigger', 'delete_trigger', 'fire_trigger', 'list_environments', 'list_triggers', 'update_trigger'].map(name => ({ name })) }] };
    },
    callTool: async (srv, tool, input) => {
      window.__calls.push([srv, tool, input, iso()]);
      await new Promise(r => setTimeout(r, 400));
      const m = window.__mcpMode || 'ok';
      if (m === 'consent-once') { window.__mcpMode = 'ok'; throw new McpError('consent_required', 'Viewer consent needed', false); }
      if (m === 'nc') throw new McpError('server_not_connected', 'not connected', false);
      if (m === 'ambig') throw new McpError('upstream_error', 'timeout', false);
      if (m === 'retry') { window.__mcpMode = 'ok'; throw new McpError('upstream_error', 'gateway', true); }
      if (m === 'toolerr') throw new McpError('tool_error', 'Trigger is disabled', false);
      (input && input.trigger_id === 'trig_01SKRIPTSKRIPT' ? skriptRoutine : input && input.trigger_id === 'trig_01STIMMESTIMME' ? prodRoutine : routine)();
      return { content: [{ type: 'text', text: 'fired' }], payload: { ok: true } };
    }
  };
  window.claude = { use: async n => n === 'db' ? db : n === 'mcp' ? ((window.__mcpMode || 'ok') === 'none' ? null : mcp) : n === 'downloads' ? (window.__dlMode === 'none' ? null : { save: async ({ filename, data }) => { window.__saved = { filename, size: data.size, type: data.type }; } }) : null };
})();
