(() => {
  const store = new Map(), subs = new Set();
  const put = (p, d) => store.set(p, JSON.parse(JSON.stringify(d)));
  const T0 = '2026-12-18T01:41:00.000Z';
  const ag = [
    ['scout', { name: 'Scout', rolle: 'Themen-Scout', form: 'eule', farbe: '#f5b83d', accessoire: 'lampe', art: 'agent', status: 'aktiv', reihe: 10, zeitplan: 'jede Nacht um 02:36 Uhr', zustand: 'fertig', zuletzt: T0, nachricht: '10 neue Themen aus 18 Kandidaten!', beschreibung: 'Sucht jede Nacht neue Studien und Fragen.' }],
    ['du', { name: 'Du', rolle: 'Freigabe', form: 'rund', farbe: '#eef0f3', accessoire: 'stempel', art: 'mensch', status: 'aktiv', reihe: 20 }],
    ['fakten', { name: 'Fakten', rolle: 'Recherche & Faktencheck', form: 'kapsel', farbe: '#2ec4b6', accessoire: 'kolben', art: 'agent', status: 'geplant', reihe: 30 }],
    ['skript', { name: 'Skript', rolle: 'Sprechertext', form: 'wuerfel', farbe: '#ff8a65', accessoire: 'rolle', art: 'agent', status: 'geplant', reihe: 40 }],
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
  put('laeufe/20261218-0236', { agent: 'scout', start: '2026-12-18T01:36:00.000Z', ende: T0, kandidaten: 18, gewaehlt: 10, zusammenfassung: '10 Themen aus 18 Kandidaten' });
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
  window.__store = store;
  window.claude = { use: async n => n === 'db' ? db : null };
})();
