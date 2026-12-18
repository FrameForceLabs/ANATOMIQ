import sys
p = '/home/user/raas-video/redaktion/index.html'
s = open(p, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old)
    if n != 1:
        sys.exit(f'FEHLER: {n}x gefunden: {old[:90]!r}')
    s = s.replace(old, new)

# 1) CSS
rep("@media(max-width:700px){", """.pk.g{background:var(--green);box-shadow:0 0 9px 2px rgba(78,224,138,.5)}
.cnt.q{top:calc(var(--fh) - 44px);left:auto;right:calc(50% + 16px);background:var(--qc,#2ec4b6);color:#061413;border-color:#061413}
.st-sucht .bl{animation-duration:.75s}
.rc{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;background:#11272a;border:2px solid #1f5053;padding:8px 10px;font-size:15px;font-weight:800;color:#d5f3ef}
.rc .rcb{font:700 12px var(--px);background:#2ec4b6;color:#061413;padding:1px 6px}
.rc p{margin:0;flex-basis:100%;font-weight:600;font-size:15px;color:#cfe9e5}
.rc .kx{color:#ffb38f}
.rc .wn{color:var(--gold)}
.rc.run{border-style:dashed}.rc.run .rcb{animation:blk 1s steps(2,jump-none) infinite}
.rc.wait{background:#1b1e25;border:2px dashed #3a404c;color:var(--mute)}.rc.wait .rcb{background:#3a404c;color:var(--ink)}
.rc.err{background:#2a1618;border-color:#6b2a2f;color:#ffd5d5}.rc.err .rcb{background:var(--red);color:#1a0606}
.urt{font:700 12px var(--px);padding:1px 7px;color:#0b0d10;background:var(--u)}
.dots::after{content:"";animation:dots 1.4s steps(1,end) infinite}
@keyframes dots{0%{content:""}25%{content:"."}50%{content:".."}75%{content:"..."}}
.b.dz-b{background:#12302f;border-color:#2ec4b6;color:#c9fbf3}
.pn.wide{width:min(100%,800px);padding:22px clamp(16px,3vw,30px) 26px}
.dz-k{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;margin:0 48px 4px 0}
.dz-k .lb{font:700 13px var(--px);color:#061413;background:#2ec4b6;padding:1px 8px}
.pn .dz h2{font:900 clamp(22px,3.2vw,30px)/1.2 var(--fn);color:var(--ink);margin:8px 48px 4px 0}
.stamp2{display:inline-block;font:700 15px var(--px);color:var(--u);border:3px solid var(--u);padding:1px 10px;transform:rotate(-5deg);animation:stp2 .5s cubic-bezier(.2,1.6,.4,1) .2s both}
@keyframes stp2{from{opacity:0;transform:rotate(-5deg) scale(1.9)}}
.dz .meta2{margin:0;color:var(--mute);font-size:14px}
.dz .lead{margin:14px 0 0;font-size:17px;font-weight:700}
.kern{margin:14px 0 0;border:3px solid var(--gold);background:#2a2614;padding:10px 14px;font-weight:900;color:#fff1b8}
.kern b{display:block;font:700 12px var(--px);color:var(--gold);margin-bottom:2px}
.dz section{animation:cin .4s ease both;animation-delay:calc(var(--i,0) * 70ms + 120ms)}
.dz.still section,.dz.still .stamp2{animation:none}
.dz h3{margin:24px 0 9px;font:700 15px var(--px);color:var(--gold);display:flex;align-items:center;gap:8px}
.dz h3::before{content:"";width:10px;height:10px;background:currentColor;flex:none}
.ck,.bf{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.ck li,.bf li{background:#1f2329;border:2px solid #2c313a;padding:9px 11px;display:grid;gap:4px}
.chip{justify-self:start;font:700 12px var(--px);padding:1px 7px;color:#0b0d10;background:var(--c)}
.ck q{font-weight:800}
.hw{color:#b9c0cc;font-size:15px}
.qn{font:700 11px var(--px);color:#9fd3ff;margin-left:5px;white-space:nowrap}
.zg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,170px),1fr));gap:8px}
.zt{background:#151a1f;border:2px solid #24464a;padding:10px 11px;display:grid;gap:5px;align-content:start}
.zt b{font:700 21px/1.15 var(--px);color:#7cf0c8;overflow-wrap:anywhere}
.zt span{font-size:14px;color:#cfd5df}
.ab{list-style:none;margin:0;padding:0;counter-reset:ab;display:grid;gap:12px}
.ab li{counter-increment:ab;position:relative;padding:4px 0 0 44px;min-height:32px}
.ab li::before{content:counter(ab);position:absolute;left:0;top:0;width:30px;height:30px;display:grid;place-items:center;background:#2ec4b6;color:#061413;font:700 15px var(--px)}
.ab li:not(:last-child)::after{content:"";position:absolute;left:14px;top:32px;bottom:-12px;border-left:2px dashed #2c6b68}
.my{display:grid;gap:8px}
.my>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));border:2px solid #2c313a}
.my p{margin:0;padding:9px 11px}
.my p:first-child{background:#2a1618;color:#ffd0d0}
.my p:last-child{background:#10261b;color:#c8f5d8}
.my p b{display:block;font:700 12px var(--px);margin-bottom:2px}
.dz .pl{margin:0;padding-left:20px}.dz .pl li{margin:4px 0}
.ql{margin:0;padding:0;list-style:none;display:grid;gap:9px;font-size:15px}
.ql li{display:grid;grid-template-columns:28px 1fr;gap:3px 8px}
.ql .nr{font:700 14px var(--px);color:var(--mute)}
.ql .qm{grid-column:2;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center}
.ql a{overflow-wrap:anywhere}
.gl{font-size:13px;font-weight:800;color:var(--c)}
.skel{height:14px;margin:12px 0;background:linear-gradient(90deg,#23272f 0%,#313743 50%,#23272f 100%);background-size:200% 100%;animation:sh 1.2s linear infinite}
.skel.s2{width:72%}.skel.s3{width:86%}
@keyframes sh{to{background-position:-200% 0}}
.dz .acts{margin-top:24px;display:flex;flex-wrap:wrap;gap:8px}
@media(max-width:700px){""")

# 2) Zustand + Helfer
rep("panel: null, live: 'verbinde', last: null };",
    "panel: null, live: 'verbinde', last: null, rec: new Map(), dos: new Map(), pk: '' };")
rep("const SCOUT_DEF = { name: 'Scout', form: 'eule', farbe: '#f5b83d', accessoire: 'lampe' };",
"""const SCOUT_DEF = { name: 'Scout', form: 'eule', farbe: '#f5b83d', accessoire: 'lampe' };
const URT = { solide: ['SOLIDE', '#4ee08a', 'GEPRÜFT', 'solide'], gemischt: ['GEMISCHT', '#f6c744', 'MIT VORSICHT', 'gemischt'], duenn: ['DÜNN', '#ff8a65', 'DÜNNE LAGE', 'dünn'] };
const CHK = { bestaetigt: ['BESTÄTIGT', '#4ee08a'], praezisiert: ['PRÄZISIERT', '#6cb8ff'], korrigiert: ['KORRIGIERT', '#ff8a65'], nicht_belegt: ['NICHT BELEGT', '#ff6b6b'] };
const BEF = { belegt: ['BELEGT', '#4ee08a'], teilweise: ['TEILWEISE', '#f6c744'], unklar: ['UNKLAR', '#aab2c0'], widerlegt: ['WIDERLEGT', '#ff6b6b'] };
const GEL = { volltext: ['Volltext gelesen', '#4ee08a'], abstract: ['Abstract gelesen', '#9fd3ff'], suchergebnis: ['nur Suchergebnis', '#f6c744'], presse: ['nur Pressemeldung', '#ff8a65'] };
const recOf = id => S.rec.get(id) || null;
function needsRec(id, t) { const s = (recOf(id) || {}).stand; if (s === 'wunsch') return (t.status || 'neu') !== 'verborgen'; return t.status === 'freigegeben' && s !== 'fertig' && s !== 'laeuft'; }
const QUEUE = { fakten: () => { let n = 0; for (const [id, t] of themen()) if (needsRec(id, t)) n++; return n; } };
const queueOf = a => a.status === 'aktiv' && a.art !== 'mensch' && QUEUE[a.id] ? QUEUE[a.id]() : 0;
const labOf = (a, st) => st === 'sucht' && a.taetigkeit ? [txt(String(a.taetigkeit).toUpperCase(), 12) + ' …', LAB.sucht[1]] : LAB[st];""")

# 3) Bühne: Warteschlange, Tätigkeit, eigene Klasse für Du-Zähler
rep("""  const list = agents();
  const key = JSON.stringify(list.map(a => [a.id, a.name, a.rolle, a.form, a.farbe, a.accessoire, a.art, a.status, a.zustand, a.nachricht])) + '|' + (neuCount() > 0);""",
"""  const list = agents(), qs = list.map(queueOf);
  const key = JSON.stringify(list.map(a => [a.id, a.name, a.rolle, a.form, a.farbe, a.accessoire, a.art, a.status, a.zustand, a.nachricht, a.taetigkeit])) + '|' + (neuCount() > 0) + '|' + qs.map(n => n > 0 ? 1 : 0).join('');""")
rep("""      const st = stateOf(a), [lab, lc] = LAB[st], b = bubbleOf(a, st);
      const du = a.art === 'mensch' ? `<span class="okc" aria-hidden="true">✓ OK</span>${st === 'wartet' ? `<span class="cnt" title="Neue Themen">""",
"""      const st = stateOf(a), [lab, lc] = labOf(a, st), b = bubbleOf(a, st), qn = qs[i];
      const q = qn > 0 ? `<span class="cnt q" data-q="${esc(a.id)}" style="--qc:${col(a.farbe, '#2ec4b6')}" title="Warteschlange">${qn}</span>${i > 0 ? '<i class="pk g"></i><i class="pk g p2"></i><i class="pk g p3"></i>' : ''}` : '';
      const du = a.art === 'mensch' ? `<span class="okc" aria-hidden="true">✓ OK</span>${st === 'wartet' ? `<span class="cnt du" title="Neue Themen">""")
rep("""aria-label="${esc(a.name)}: ${esc(a.rolle || '')}, ${lab}">${b ? `<span class="bub${nb++ % 2 ? ' hi' : ''}">${esc(b)}</span>` : ''}${du}${fig(a, st)}""",
    """aria-label="${esc(a.name)}: ${esc(a.rolle || '')}, ${lab}${qn > 0 ? `, ${qn} in der Warteschlange` : ''}">${b ? `<span class="bub${nb++ % 2 ? ' hi' : ''}">${esc(b)}</span>` : ''}${du}${q}${fig(a, st)}""")
rep("""  const c = $('#rail .cnt'); if (c) c.textContent = neuCount();""",
"""  const c = $('#rail .cnt.du'); if (c) c.textContent = neuCount();
  list.forEach((a, i) => { const el = $(`#rail .cnt.q[data-q="${CSS.escape(a.id)}"]`); if (el) el.textContent = qs[i]; });""")

# 4) Icons
rep("""  film: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 9v6l5-3-5-3Z" fill="currentColor"/></svg>'""",
"""  film: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 9v6l5-3-5-3Z" fill="currentColor"/></svg>',
  doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6Z" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M9 11h7M9 15h7M9 7h4" stroke="currentColor" stroke-width="2"/></svg>',
  redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.1-5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M18 3v5h-5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>'""")

# 5) Liste und Karte
rep("""  return [...themen().entries()].map(([id, t]) => ({ id, ...t, status: STAT[t.status] && t.status !== 'alle' ? t.status : 'neu' }))
    .filter(t => (S.tab === 'alle' || t.status === S.tab) && (!q || [t.titel, t.hook, t.warum, t.notiz, t.kategorie, t.evidenz, ...(Array.isArray(t.punkte) ? t.punkte : [])].join(' ').toLowerCase().includes(q)))""",
"""  return [...themen().entries()].map(([id, t]) => ({ id, ...t, status: STAT[t.status] && t.status !== 'alle' ? t.status : 'neu', _rec: recOf(id) }))
    .filter(t => (S.tab === 'alle' || t.status === S.tab) && (!q || [t.titel, t.hook, t.warum, t.notiz, t.kategorie, t.evidenz, t._rec && t._rec.fazit, ...(Array.isArray(t.punkte) ? t.punkte : [])].join(' ').toLowerCase().includes(q)))""")
rep("""function card(t, i) {""",
"""function recBox(t) {
  const r = t._rec, fa = S.ag.get('fakten'), aktiv = fa && fa.status === 'aktiv';
  if (!r) return t.status === 'freigegeben' && aktiv ? '<div class="rc wait"><span class="rcb">FAKTEN</span><span>Wartet auf Recherche · kommt nachts</span></div>' : '';
  if (r.stand === 'laeuft') return '<div class="rc run"><span class="rcb">FAKTEN</span><span>recherchiert gerade<span class="dots" aria-hidden="true"></span></span></div>';
  if (r.stand === 'fehler') return `<div class="rc err"><span class="rcb">FAKTEN</span><span>Recherche hat nicht geklappt${r.hinweis ? ': ' + esc(txt(r.hinweis, 90)) : ''} · nächster Versuch nachts</span></div>`;
  const u = URT[r.urteil], k = Math.max(0, Math.round(+r.korrekturen || 0)), n = Math.max(0, Math.round(+r.nq || 0));
  if (!u) return r.stand === 'wunsch' ? '<div class="rc wait"><span class="rcb">FAKTEN</span><span>Recherche angefragt · kommt nachts</span></div>' : '';
  return `<div class="rc"><span class="rcb">DOSSIER</span><span class="urt" style="--u:${u[1]}">${u[0]}</span>${n ? `<span>${n} Quellen</span>` : ''}${k ? `<span class="kx">${k} ${k === 1 ? 'Korrektur' : 'Korrekturen'}</span>` : ''}${r.stand === 'wunsch' ? '<span class="wn">Neue Recherche angefragt</span>' : ''}${r.fazit ? `<p>${esc(txt(r.fazit, 230))}</p>` : ''}</div>`;
}
function card(t, i) {""")
rep("""  }[t.status];
  return `<article class="card" data-id="${esc(t.id)}" style="--i:${Math.min(i, 12)}">""",
"""  }[t.status];
  const dz = t._rec && URT[t._rec.urteil] ? `<button class="b dz-b" data-act="dossier">${ICON.doc}Dossier</button>` : '';
  return `<article class="card" data-id="${esc(t.id)}" style="--i:${Math.min(i, 12)}">""")
rep("""${src ? `<ol class="src">${src}</ol>` : ''}
${t.notiz && !isOpen""",
"""${src ? `<ol class="src">${src}</ol>` : ''}
${recBox(t)}
${t.notiz && !isOpen""")
rep("""<div class="row act">${A}${isOpen""", """<div class="row act">${dz}${A}${isOpen""")

# 6) Klick auf Dossier
rep("""  if (act === 'edit') { S.open[id] = 1;""", """  if (act === 'dossier') { openPanel('dossier', id); return; }
  if (act === 'edit') { S.open[id] = 1;""")

# 7) Panels
rep("""function drawPanel() {
  const P = S.panel, pn = $('#pn'); if (!P) return;""",
"""const loading = new Set();
async function loadDossier(id) {
  if (!S.db || loading.has(id)) return;
  loading.add(id);
  const at = (recOf(id) || {}).aktualisiert || '';
  try {
    const s = await S.db.doc('dossiers/' + id).get();
    const ex = s && (typeof s.exists === 'function' ? s.exists() : s.exists);
    const data = s && ex !== false && typeof s.data === 'function' ? s.data() : null;
    S.dos.set(id, data ? { at, data } : { at, miss: 1 });
  } catch (e) { S.dos.set(id, { at, err: (e && e.code) || 'Fehler' }); }
  loading.delete(id);
  if (S.panel && S.panel.kind === 'dossier' && S.panel.id === id) drawPanel();
}
const qref = q => { const a = (Array.isArray(q) ? q : []).map(n => Math.round(+n)).filter(n => n > 0).slice(0, 6); return a.length ? `<span class="qn">[${a.join(', ')}]</span>` : ''; };
const arr = (x, n) => (Array.isArray(x) ? x : []).filter(v => v != null).slice(0, n);
function dossierHTML(t, r, d, still) {
  const u = URT[d.urteil] || URT[r.urteil];
  let i = 0; const sec = (h, body) => body ? `<section style="--i:${i++}"><h3>${h}</h3>${body}</section>` : '';
  const li = (x, n, m) => arr(x, n).map(s => `<li>${esc(txt(s, m))}</li>`).join('');
  const check = arr(d.check, 10).map(c => { const k = CHK[c.ergebnis] || ['GEPRÜFT', '#aab2c0']; return `<li><span class="chip" style="--c:${k[1]}">${k[0]}</span><q>${esc(txt(c.aussage, 240))}</q>${c.hinweis ? `<span class="hw">${esc(txt(c.hinweis, 340))}${qref(c.q)}</span>` : ''}</li>`; }).join('');
  const bef = arr(d.befunde, 10).map(b => { const k = BEF[b.status] || BEF.unklar; return `<li><span class="chip" style="--c:${k[1]}">${k[0]}</span><b>${esc(txt(b.aussage, 240))}</b>${b.beleg ? `<span class="hw">${esc(txt(b.beleg, 360))}${qref(b.q)}</span>` : qref(b.q)}</li>`; }).join('');
  const zah = arr(d.zahlen, 8).map(z => `<div class="zt"><b>${esc(txt(z.wert, 44))}</b><span>${esc(txt(z.bedeutung, 200))}${qref(z.q)}</span></div>`).join('');
  const myt = arr(d.mythen, 4).map(m => `<div><p><b>MYTHOS</b>${esc(txt(m.mythos, 220))}</p><p><b>FAKT</b>${esc(txt(m.fakt, 300))}${qref(m.q)}</p></div>`).join('');
  const qs = arr(d.quellen, 16).map((s, j) => { const h = https(s.u), g = GEL[s.gelesen], n = Math.round(+s.n) || j + 1; return `<li><span class="nr">${n}</span><span>${h ? `<a href="${esc(h)}" target="_blank" rel="noopener">${esc(txt(s.t || h, 220))}</a>` : esc(txt(s.t, 220))}${s.jahr ? ` <span class="hw">(${esc(txt(s.jahr, 8))})</span>` : ''}</span><span class="qm">${s.art ? `<span class="chip" style="--c:#3a404c;color:var(--ink)">${esc(txt(String(s.art).toUpperCase(), 22))}</span>` : ''}${g ? `<span class="gl" style="--c:${g[1]}">${g[0]}</span>` : ''}</span></li>`; }).join('');
  const nq = arr(d.quellen, 99).length;
  return `<article class="dz${still ? ' still' : ''}">
<div class="dz-k"><span class="lb">DOSSIER</span>${t.kategorie ? `<span class="kat" style="--k:${col(KAT[t.kategorie], '#9aa0aa')}">${esc(txt(t.kategorie, 24))}</span>` : ''}${u ? `<span class="stamp2" style="--u:${u[1]}">${u[2]}</span>` : ''}</div>
<h2 id="pnH">${esc(txt(d.titel || t.titel || 'Dossier', 140))}</h2>
<p class="meta2">Recherchiert von Fakten${d.aktualisiert || r.aktualisiert ? ' · ' + esc(when(d.aktualisiert || r.aktualisiert)) : ''}${nq ? ` · ${nq} Quellen` : ''}${u ? ` · Evidenz ${u[3]}` : ''}</p>
${d.fazit ? `<p class="lead">${esc(txt(d.fazit, 700))}</p>` : ''}
${d.kernbotschaft ? `<p class="kern"><b>MERKE</b>${esc(txt(d.kernbotschaft, 220))}</p>` : ''}
${sec('Faktencheck des Vorschlags', check && `<ul class="ck">${check}</ul>`)}
${sec('Befunde', bef && `<ul class="bf">${bef}</ul>`)}
${sec('Zahlen fürs Video', zah && `<div class="zg">${zah}</div>`)}
${sec('Ablauf Schritt für Schritt', li(d.ablauf, 8, 260) && `<ol class="ab">${li(d.ablauf, 8, 260)}</ol>`)}
${sec('Mythos und Fakt', myt && `<div class="my">${myt}</div>`)}
${sec('Grenzen und Vorsicht', li(d.grenzen, 6, 300) && `<ul class="pl">${li(d.grenzen, 6, 300)}</ul>`)}
${sec('Bildideen', li(d.bildideen, 5, 260) && `<ul class="pl">${li(d.bildideen, 5, 260)}</ul>`)}
${sec('Offene Fragen', li(d.offen, 5, 260) && `<ul class="pl">${li(d.offen, 5, 260)}</ul>`)}
${sec('Quellen', qs && `<ol class="ql">${qs}</ol>`)}
<div class="acts">${r.stand === 'wunsch' ? '<span class="b" aria-disabled="true">Neue Recherche angefragt</span>' : `<button class="b" type="button" data-p="nochmal">${ICON.redo}Neu recherchieren</button>`}<button class="b gold" type="button" data-p="close">Schließen</button></div>
</article>`;
}
function drawPanel() {
  const P = S.panel, pn = $('#pn'); if (!P) return;
  const pk = P.kind + ':' + P.id, again = pn.dataset.k === pk, top = again ? pn.scrollTop : 0;
  pn.dataset.k = pk; pn.classList.toggle('wide', P.kind === 'dossier');""")
rep("""    const st = stateOf(a), [lab, lc] = LAB[st], runs = S.runs.filter(r => r.agent === P.id).slice(0, 5);""",
    """    const st = stateOf(a), [lab, lc] = labOf(a, st), runs = S.runs.filter(r => r.agent === P.id).slice(0, 5), qn = a.status === 'aktiv' && QUEUE[P.id] ? QUEUE[P.id]() : null;""")
rep("""<dt>Art</dt><dd>${a.art === 'mensch' ? 'Du (Freigabe)'""",
    """${qn !== null ? `<dt>Warteschlange</dt><dd>${qn} ${qn === 1 ? 'Thema' : 'Themen'}</dd>` : ''}${P.id === 'fakten' ? `<dt>Dossiers</dt><dd>${[...S.rec.values()].filter(r => URT[r.urteil]).length}</dd>` : ''}<dt>Art</dt><dd>${a.art === 'mensch' ? 'Du (Freigabe)'""")
rep("""<div class="row" style="margin-top:16px"><button class="b gold" type="submit">Thema speichern</button><button class="b" type="button" data-p="close">Abbrechen</button></div></form>`;
  }
}""",
"""<div class="row" style="margin-top:16px"><button class="b gold" type="submit">Thema speichern</button><button class="b" type="button" data-p="close">Abbrechen</button></div></form>`;
  } else if (P.kind === 'dossier') {
    const t = themen().get(P.id) || {}, r = recOf(P.id) || {}, c = S.dos.get(P.id);
    S.pk = JSON.stringify(recOf(P.id));
    if (!c || c.at !== (r.aktualisiert || '')) loadDossier(P.id);
    const d = c && c.data;
    pn.innerHTML = X + (d ? dossierHTML(t, r, d, again)
      : c && c.miss ? `<h2 id="pnH">Noch kein Dossier</h2><p>${r.stand === 'laeuft' ? 'Fakten recherchiert dieses Thema gerade. Das Dossier erscheint hier, sobald es fertig ist.' : 'Für dieses Thema gibt es noch keine Recherche. Fakten nimmt freigegebene Themen nachts dran.'}</p><div class="row" style="margin-top:16px"><button class="b gold" type="button" data-p="close">Schließen</button></div>`
      : c && c.err ? `<h2 id="pnH">Dossier nicht geladen</h2><p>Die Verbindung hat nicht geklappt (${esc(c.err)}).</p><div class="row" style="margin-top:16px"><button class="b gold" type="button" data-p="reload">Erneut laden</button><button class="b" type="button" data-p="close">Schließen</button></div>`
      : `<div class="dz-k"><span class="lb">DOSSIER</span></div><h2 id="pnH" style="font:900 24px/1.2 var(--fn);margin:8px 48px 4px 0">${esc(txt(t.titel || 'Dossier', 140))}</h2><p class="hint" role="status">Dossier wird geladen …</p><div class="skel"></div><div class="skel s2"></div><div class="skel s3"></div><div class="skel s2"></div>`);
  }
  if (top) pn.scrollTop = top;
}""")
rep("""  if (b.dataset.p === 'close') return closePanel();""",
"""  if (b.dataset.p === 'close') return closePanel();
  if (b.dataset.p === 'reload') { S.dos.delete(S.panel && S.panel.id); drawPanel(); return; }
  if (b.dataset.p === 'nochmal') {
    const id = S.panel && S.panel.id; if (!S.db || !id) return;
    b.disabled = true;
    try { await S.db.doc('recherchen/' + id).update({ stand: 'wunsch', gewuenscht: now() }); toast('Fakten recherchiert das Thema in der nächsten Nacht neu.'); }
    catch (err) { b.disabled = false; toast('Konnte nicht speichern (' + (err && err.code || 'Fehler') + ').'); }
    return;
  }""")
rep("""function closePanel() { $('#ov').hidden = true; S.panel = null; $('#pn').innerHTML = '';""",
    """function closePanel() { $('#ov').hidden = true; S.panel = null; $('#pn').innerHTML = ''; $('#pn').dataset.k = '';""")

# 8) renderAll: offenes Dossier nachziehen
rep("""function renderAll() { renderStage(); renderLog(); renderList(); snap(); }""",
    """function renderAll() { renderStage(); renderLog(); renderList(); if (S.panel && S.panel.kind === 'dossier' && JSON.stringify(recOf(S.panel.id)) !== S.pk) drawPanel(); snap(); }""")

# 9) Export
rep("""Notiz: t.notiz || '', Potenzial: t.score ?? '', Erstellt: when(t.erstellt) }))));""",
    """Notiz: t.notiz || '', Potenzial: t.score ?? '', Recherche: (r => !r ? '' : r.stand === 'laeuft' ? 'läuft' : r.stand === 'fehler' ? 'Fehler' : URT[r.urteil] ? 'Dossier, Evidenz ' + URT[r.urteil][3] : 'angefragt')(recOf(id)), Erstellt: when(t.erstellt) }))));""")

# 10) Live-Daten
rep("""  S.db = db;
  const fresh = { a: 0, t1: 0, t2: 0, r: 0 };""", """  S.db = db;
  if (S.panel && S.panel.kind === 'dossier') drawPanel();
  const fresh = { a: 0, t1: 0, t2: 0, r: 0, rc: 0 };""")
rep("""  db.collection('laeufe').orderBy('start', 'desc').limit(15).onSnapshot(""",
    """  db.collection('recherchen').onSnapshot(s => { S.rec = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('rc'); later(); }, fail);
  db.collection('laeufe').orderBy('start', 'desc').limit(15).onSnapshot(""")

# 11) Texte
rep("""Gib frei, was ein Video werden soll, verbirg den Rest oder ergänze eine Notiz. Der Scout liest deine Entscheidungen vor jeder Suche mit.</p>""",
    """Gib frei, was ein Video werden soll, verbirg den Rest oder ergänze eine Notiz. Freigegebene Themen recherchiert Fakten in der Nacht danach und legt ein Dossier an.</p>""")
rep("""<p class="foot">Nur Aufklärung: Der Scout schlägt Erklär-Themen vor, keine Anleitungen, Dosierungen oder Bezugsquellen. Jede Aussage braucht vor dem Video eine eigene Prüfung.</p>""",
    """<p class="foot">Nur Aufklärung: Scout und Fakten liefern Erklär-Themen und Recherchen, keine Anleitungen, Dosierungen oder Bezugsquellen. Vor jedem Video prüft Claude die Aussagen noch einmal mit dir.</p>""")
rep("""<meta name="claude:search" content="Redaktionsseite mit animierten Agenten-Figuren in einer Pipeline und einem Board für Themenvorschläge. Ein nächtlicher Scout-Agent trägt neue Themen ein; man gibt sie frei, verbirgt sie oder ergänzt Notizen und kann weitere Agenten anlegen.""",
    """<meta name="claude:search" content="Redaktionsseite mit animierten Agenten-Figuren in einer Pipeline und einem Board für Themenvorschläge. Ein nächtlicher Scout-Agent trägt neue Themen ein; man gibt sie frei, verbirgt sie oder ergänzt Notizen und kann weitere Agenten anlegen. Ein Fakten-Agent recherchiert freigegebene Themen nachts und legt Dossiers mit Faktencheck und Quellen an.""")

open(p, 'w', encoding='utf-8').write(s)
print('ok', len(s))
