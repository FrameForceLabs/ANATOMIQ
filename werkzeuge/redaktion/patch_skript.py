#!/usr/bin/env python3
"""Skript-Agent auf der Seite: Warteschlange, Kartenzeile, Text-Ansicht, Start über fire_trigger."""
P = '/home/user/raas-video/redaktion/index.html'
s = open(P, encoding='utf-8').read()


def rep(a, b):
    global s
    n = s.count(a)
    assert n == 1, (n, a[:100])
    s = s.replace(a, b)


# 1. Suchtext und Board-Text
rep('und legt Dossiers mit Faktencheck und Quellen an. Dunkles Raster',
    'und legt Dossiers mit Faktencheck und Quellen an. Direkt danach schreibt ein Skript-Agent daraus sprechfertige Videotexte. Dunkles Raster')
rep('Freigegebene Themen recherchiert Fakten kurz nach der Freigabe und legt ein Dossier an.</p>',
    'Freigegebene Themen recherchiert Fakten kurz nach der Freigabe und legt ein Dossier an. Direkt danach schreibt Skript den Sprechertext.</p>')

# 2. CSS
rep('.rc.wait{background:#1b1e25;border:2px dashed #3a404c;color:var(--mute)}.rc.wait .rcb{background:#3a404c;color:var(--ink)}\n',
    '.rc.wait{background:#1b1e25;border:2px dashed #3a404c;color:var(--mute)}.rc.wait .rcb{background:#3a404c;color:var(--ink)}\n'
    '.rc.sk{background:#2a1c16;border-color:#6b3b2a;color:#ffe2d6}.rc.sk .rcb{background:#ff8a65;color:#1a0a04}.rc.sk p{color:#f3cdbd}\n'
    '.rc.sk.wait{background:#1b1e25;border-color:#3a404c;color:var(--mute)}.rc.sk.wait .rcb{background:#3a404c;color:var(--ink)}\n'
    '.rc .b.sm{min-height:36px;padding:0 10px;font-size:14px;margin-left:auto}\n'
    '.b.tx-b{background:#2d1c15;border-color:#ff8a65;color:#ffe2d6}\n'
    '.dz-k.tx-k .lb{background:#ff8a65;color:#1a0a04}\n'
    '.sz{border-left:4px solid #ff8a65;padding:2px 0 2px 14px}\n'
    '.sz .bi{margin:0 0 8px;color:var(--mute);font-size:14px}\n'
    '.sz .eb{display:inline-block;margin:0 0 8px;font:700 12px var(--px);color:#1a0a04;background:#ffd0bd;padding:2px 7px}\n'
    '.zl{margin:0;padding:0;list-style:none;display:grid;gap:7px}\n'
    '.zl li{display:grid;grid-template-columns:30px 1fr;gap:2px 8px;font-size:17px;font-weight:700;line-height:1.4}\n'
    '.zl .lid{font:700 12px var(--px);color:var(--mute);padding-top:5px}\n'
    '.zl em{font-style:normal;color:#ffb38f;text-decoration:underline 2px;text-underline-offset:3px}\n'
    '.zl li.mk{background:#2a2614;border:2px solid var(--gold);padding:6px 8px}\n'
    '.tg{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}.tg span{font-weight:800;font-size:14px;color:#9fd3ff;background:#15263a;padding:2px 8px}\n'
    '.tx-w{margin:22px 0 0;border-top:2px solid var(--line);padding-top:6px}\n')

# 3. Icons
rep("const ICON = {\n",
    "const ICON = {\n"
    "  mic: '<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/></svg>',\n"
    "  copy: '<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"12\" height=\"13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/><path d=\"M5 16V4h11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/></svg>',\n")

# 4. Zustand
rep("pk: '', ctl: new Map() };", "pk: '', ctl: new Map(), skr: new Map(), txt: new Map(), tk: '', tw: '' };")

# 5. Warteschlange Skript (gleiche Regeln wie im Auftrag)
rep("const queueOf = a =>",
    """const skrOf = id => S.skr.get(id) || null;
const sk = () => S.ag.get('skript');
const skOn = () => { const a = sk(); return !!(a && a.status === 'aktiv' && /^trig_[A-Za-z0-9]{8,}$/.test(String(a.trigger || ''))); };
const skRun = () => { const a = sk(); if (!a || a.zustand !== 'sucht') return false; const g = Date.parse(a.gestartet || ''); return !!g && Date.now() - g < 30 * 60e3; };
function needsSkr(id, t) {
  if (t.status !== 'freigegeben') return false;
  const r = recOf(id); if (!r || r.stand !== 'fertig') return false;
  if (t.aktualisiert && r.aktualisiert && String(t.aktualisiert) > String(r.aktualisiert)) return false;
  const k = skrOf(id); if (!k) return true;
  if (k.stand === 'wunsch' || k.stand === 'fehler') return true;
  if (k.stand === 'laeuft') return !skRun();
  return !!(r.aktualisiert && k.dossier && String(r.aktualisiert) > String(k.dossier));
}
QUEUE.skript = () => { let n = 0; for (const [id, t] of themen()) if (needsSkr(id, t)) n++; return n; };
const queueOf = a =>""")

# 6. Liste: Skript-Stand mitführen und durchsuchbar machen
rep("_rec: recOf(id) }))", "_rec: recOf(id), _skr: skrOf(id) }))")
rep("t._rec && t._rec.fazit,", "t._rec && t._rec.fazit, t._skr && t._skr.hook, t._skr && t._skr.videotitel,")

# 7. Kartenzeile Skript
rep("function card(t, i) {",
    """function skWaitTxt() {
  if (!skOn()) return 'kommt nachts';
  if (skRun()) return 'kommt gleich';
  if (fkRun()) return 'kommt direkt nach Fakten';
  return 'kommt spätestens nachts';
}
function skrBox(t) {
  const a = sk(); if (!a || a.status !== 'aktiv') return '';
  const r = t._rec, k = t._skr, L = '<span class="rcb">SKRIPT</span>';
  if (!r || !URT[r.urteil]) return '';
  const go = skOn() && !skRun() && KS.mcp !== null ? '<button class="b sm" type="button" data-act="skstart">Jetzt schreiben</button>' : '';
  const hat = k && +k.dauer > 0;
  if (k && k.stand === 'laeuft' && skRun()) return `<div class="rc sk run">${L}<span>${hat ? 'schreibt den Text neu' : 'schreibt gerade'}<span class="dots" aria-hidden="true"></span></span></div>`;
  if (k && k.stand === 'fehler' && !hat) return `<div class="rc sk err">${L}<span>Text hat nicht geklappt${k.hinweis ? ': ' + esc(txt(k.hinweis, 90)) : ''} · nächster Versuch im nächsten Lauf</span>${go}</div>`;
  if (hat) {
    const alt = r.aktualisiert && k.dossier && String(r.aktualisiert) > String(k.dossier) && r.stand === 'fertig';
    return `<div class="rc sk">${L}<span>Text fertig</span><span>≈ ${Math.round(+k.dauer)} s</span>${k.stand === 'wunsch' ? '<span class="wn">Neuer Text angefragt</span>' : ''}${alt ? '<span class="wn">Neues Dossier · Skript schreibt neu</span>' : ''}${k.stand === 'fehler' ? '<span class="kx">Neufassung hat nicht geklappt</span>' : ''}${k.hook ? `<p>„${esc(txt(k.hook, 170))}“</p>` : ''}</div>`;
  }
  if (!needsSkr(t.id, t)) return '';
  return `<div class="rc sk wait">${L}<span>${k && k.stand === 'wunsch' ? 'Neuer Text angefragt' : 'Wartet auf Sprechertext'} · ${skWaitTxt()}</span>${go}</div>`;
}
function card(t, i) {""")
rep("""  const dz = t._rec && URT[t._rec.urteil] ? `<button class="b dz-b" data-act="dossier">${ICON.doc}Dossier</button>` : '';""",
    """  const dz = t._rec && URT[t._rec.urteil] ? `<button class="b dz-b" data-act="dossier">${ICON.doc}Dossier</button>` : '';
  const tx = t._skr && +t._skr.dauer > 0 ? `<button class="b tx-b" data-act="text">${ICON.mic}Text</button>` : '';""")
rep("${recBox(t)}\n", "${recBox(t)}\n${skrBox(t)}\n")
rep('<div class="row act">${dz}${A}', '<div class="row act">${dz}${tx}${A}')

# 8. Kartenschlüssel
rep("  const wt = waitTxt();\n", "  const wt = waitTxt() + '|' + skWaitTxt() + '|' + (KS.mcp === null ? 0 : 1);\n")

# 9. renderAll
rep("function renderAll() { kickSync(); renderStage(); renderLog(); renderList(); if (S.panel && S.panel.kind === 'dossier' && JSON.stringify(recOf(S.panel.id)) !== S.pk) drawPanel(); snap(); }",
    "function renderAll() { kickSync(); skSync(); renderStage(); renderLog(); renderList(); if (S.panel && S.panel.kind === 'dossier' && JSON.stringify(recOf(S.panel.id)) !== S.pk) drawPanel(); if (S.panel && S.panel.kind === 'text' && JSON.stringify(skrOf(S.panel.id)) !== S.tk) drawPanel(); snap(); }")

# 10. Karten-Knöpfe
rep("  if (act === 'dossier') { openPanel('dossier', id); return; }",
    "  if (act === 'dossier') { openPanel('dossier', id); return; }\n"
    "  if (act === 'text') { openPanel('text', id); return; }\n"
    "  if (act === 'skstart') { b.disabled = true; fireSkript('karte').then(r => { toast(SKMSG[r] || SKMSG.fehler); renderList(); }); return; }")

# 11. Eingabe „Neu schreiben“ merken
rep("  if (el.id === 'q') { S.q = el.value; renderList(); }\n",
    "  if (el.id === 'q') { S.q = el.value; renderList(); }\n  else if (el.id === 'tx-wunsch') S.tw = el.value;\n")

# 12. Text laden und anzeigen
rep("const qref = q =>",
    """async function loadText(id) {
  if (!S.db || loading.has('t:' + id)) return;
  loading.add('t:' + id);
  const at = (skrOf(id) || {}).aktualisiert || '';
  try {
    const s = await S.db.doc('sprechertexte/' + id).get();
    const ex = s && (typeof s.exists === 'function' ? s.exists() : s.exists);
    const data = s && ex !== false && typeof s.data === 'function' ? s.data() : null;
    S.txt.set(id, data ? { at, data } : { at, miss: 1 });
  } catch (e) { S.txt.set(id, { at, err: (e && e.code) || 'Fehler' }); }
  loading.delete('t:' + id);
  if (S.panel && S.panel.kind === 'text' && S.panel.id === id) drawPanel();
}
const qref = q =>""")
rep("function drawPanel() {",
    """const emph = s => esc(s).replace(/\\*([^*]+)\\*/g, '<em>$1</em>');
const plainTx = s => String(s ?? '').replace(/\\*/g, '');
function textHTML(t, k, d, still) {
  const Z = arr(d.zeilen, 40), SZ = arr(d.szenen, 10);
  const scenes = [...new Set(Z.map(z => Math.round(+z.scene) || 0))].sort((a, b) => a - b);
  let i = 0; const sec = (h, body) => body ? `<section style="--i:${i++}"><h3>${h}</h3>${body}</section>` : '';
  const sz = scenes.map(n => {
    const s = SZ.find(x => Math.round(+x.scene) === n) || {};
    const li = Z.filter(z => (Math.round(+z.scene) || 0) === n).map(z => `<li${z.hold ? ' class="mk"' : ''}><span class="lid">${esc(txt(z.id, 4))}</span><span>${emph(txt(z.text, 240))}${qref(z.q)}</span></li>`).join('');
    return sec(`Szene ${n}${s.kapitel ? ' · ' + esc(txt(s.kapitel, 30)) : ''}`, `<div class="sz">${s.einblendung ? `<span class="eb">AUF DEM BILD: ${esc(txt(s.einblendung, 50))}</span>` : ''}${s.bild ? `<p class="bi">Bild: ${esc(txt(s.bild, 260))}</p>` : ''}<ol class="zl">${li}</ol></div>`);
  }).join('');
  const vs = arr(d.vorsicht, 5).map(v => `<li>${esc(txt(v, 240))}</li>`).join('');
  const au = arr(d.aussprache, 10).map(a => `<li><b>${esc(txt(a.wort, 40))}</b>: ${esc(txt(a.hinweis, 80))}</li>`).join('');
  const tg = arr(d.tags, 8).map(x => `<span>#${esc(txt(String(x).replace(/^#/, ''), 30))}</span>`).join('');
  const qs = arr(d.quellen, 16).map((s, j) => { const h = https(s.u), n = Math.round(+s.n) || j + 1; return `<li><span class="nr">${n}</span><span>${h ? `<a href="${esc(h)}" target="_blank" rel="noopener">${esc(txt(s.t || h, 220))}</a>` : esc(txt(s.t, 220))}</span></li>`; }).join('');
  const dauer = Math.round(+d.dauer || +k.dauer || 0), w = Math.round(+d.woerter || +k.woerter || 0);
  return `<article class="dz tx${still ? ' still' : ''}">
<div class="dz-k tx-k"><span class="lb">SPRECHERTEXT</span>${t.kategorie ? `<span class="kat" style="--k:${col(KAT[t.kategorie], '#9aa0aa')}">${esc(txt(t.kategorie, 24))}</span>` : ''}${dauer ? `<span class="stamp2" style="--u:#ff8a65">≈ ${dauer} S</span>` : ''}</div>
<h2 id="pnH">${esc(txt(d.videotitel || t.titel || 'Sprechertext', 140))}</h2>
<p class="meta2">Geschrieben von Skript${d.aktualisiert ? ' · ' + esc(when(d.aktualisiert)) : ''}${w ? ` · ${w} Wörter` : ''}${d.dossier ? ' · nach dem Dossier vom ' + esc(when(d.dossier)) : ''}</p>
${d.aenderung ? `<p class="lead">Neu geschrieben: ${esc(txt(d.aenderung, 260))}</p>` : ''}
${k.stand === 'wunsch' ? '<p class="kern"><b>ANGEFRAGT</b>Skript schreibt diesen Text neu.</p>' : ''}
${sz}
${sec('Vorsicht beim Texten', vs && `<ul class="pl">${vs}</ul>`)}
${sec('Aussprache', au && `<ul class="pl">${au}</ul>`)}
${sec('Beschreibung und Tags', (d.beschreibung || tg) ? `${d.beschreibung ? `<p style="margin:0">${esc(txt(d.beschreibung, 900))}</p>` : ''}${tg ? `<div class="tg">${tg}</div>` : ''}` : '')}
${sec('Quellen', qs && `<ol class="ql">${qs}</ol>`)}
<div class="acts"><button class="b gold" type="button" data-p="cp-text">${ICON.copy}Text kopieren</button><button class="b" type="button" data-p="cp-json">${ICON.copy}script.json kopieren</button>${d.beschreibung ? `<button class="b" type="button" data-p="cp-desc">${ICON.copy}Beschreibung kopieren</button>` : ''}<button class="b dz-b" type="button" data-p="to-dossier">${ICON.doc}Dossier</button></div>
${k.stand === 'wunsch' || (k.stand === 'laeuft' && skRun()) ? '' : `<div class="tx-w"><label for="tx-wunsch">Neu schreiben lassen <span>optional: Was soll anders werden?</span><textarea id="tx-wunsch" rows="2" maxlength="200" placeholder="z. B. kürzer, mehr zum Mechanismus, anderer Hook">${esc(S.tw)}</textarea></label><div class="row" style="margin-top:10px"><button class="b" type="button" data-p="neutext">${ICON.redo}Neu schreiben</button></div></div>`}
</article>`;
}
async function copyText(s) {
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(s); return true; } } catch (e) { }
  try { const ta = document.createElement('textarea'); ta.value = s; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return !!ok; } catch (e) { return false; }
}
function drawPanel() {""")
rep("pn.classList.toggle('wide', P.kind === 'dossier');", "pn.classList.toggle('wide', P.kind === 'dossier' || P.kind === 'text');")
rep("  }\n  if (top) pn.scrollTop = top;\n}",
    """  } else if (P.kind === 'text') {
    const t = themen().get(P.id) || {}, k = skrOf(P.id) || {}, c = S.txt.get(P.id);
    S.tk = JSON.stringify(skrOf(P.id));
    if (!c || c.at !== (k.aktualisiert || '')) loadText(P.id);
    const d = c && c.data;
    pn.innerHTML = X + (d ? textHTML(t, k, d, again)
      : c && c.miss ? `<h2 id="pnH">Noch kein Text</h2><p>${k.stand === 'laeuft' ? 'Skript schreibt diesen Text gerade. Er erscheint hier, sobald er fertig ist.' : 'Für dieses Thema gibt es noch keinen Sprechertext. Skript schreibt ihn direkt nach der Recherche von Fakten.'}</p><div class="row" style="margin-top:16px"><button class="b gold" type="button" data-p="close">Schließen</button></div>`
      : c && c.err ? `<h2 id="pnH">Text nicht geladen</h2><p>Die Verbindung hat nicht geklappt (${esc(c.err)}).</p><div class="row" style="margin-top:16px"><button class="b gold" type="button" data-p="reload-t">Erneut laden</button><button class="b" type="button" data-p="close">Schließen</button></div>`
      : `<div class="dz-k tx-k"><span class="lb">SPRECHERTEXT</span></div><h2 id="pnH" style="font:900 24px/1.2 var(--fn);margin:8px 48px 4px 0">${esc(txt(t.titel || 'Sprechertext', 140))}</h2><p class="hint" role="status">Text wird geladen …</p><div class="skel"></div><div class="skel s2"></div><div class="skel s3"></div>`);
  }
  if (top) pn.scrollTop = top;
}""")

# 13. Agent-Panel: Zähler und Start-Knopf für Skript
rep("${P.id === 'fakten' ? `<dt>Dossiers</dt><dd>${[...S.rec.values()].filter(r => URT[r.urteil]).length}</dd>` : ''}",
    "${P.id === 'fakten' ? `<dt>Dossiers</dt><dd>${[...S.rec.values()].filter(r => URT[r.urteil]).length}</dd>` : ''}${P.id === 'skript' ? `<dt>Texte</dt><dd>${[...S.skr.values()].filter(k => +k.dauer > 0).length}</dd>` : ''}")
rep("${P.id === 'fakten' ? kickPanel(qn) : ''}", "${P.id === 'fakten' ? kickPanel(qn) : P.id === 'skript' ? skPanel(qn) : ''}")

# 14. Panel-Knöpfe
rep("  if (b.dataset.p === 'fkstart') { closePanel(); fireKick(true); return; }",
    """  if (b.dataset.p === 'fkstart') { closePanel(); fireKick(true); return; }
  if (b.dataset.p === 'skstart') { b.disabled = true; const r = await fireSkript('knopf'); closePanel(); toast(SKMSG[r] || SKMSG.fehler); return; }
  if (b.dataset.p === 'reload-t') { S.txt.delete(S.panel && S.panel.id); drawPanel(); return; }
  if (b.dataset.p === 'to-dossier') { const id = S.panel && S.panel.id; if (id) openPanel('dossier', id); return; }
  if (b.dataset.p === 'cp-text' || b.dataset.p === 'cp-json' || b.dataset.p === 'cp-desc') {
    const c = S.txt.get(S.panel && S.panel.id), d = c && c.data; if (!d) return;
    const Z = arr(d.zeilen, 40), tags = arr(d.tags, 8);
    const out = b.dataset.p === 'cp-text' ? [...new Set(Z.map(z => Math.round(+z.scene) || 0))].sort((x, y) => x - y).map(n => Z.filter(z => (Math.round(+z.scene) || 0) === n).map(z => plainTx(z.text)).join('\\n')).join('\\n\\n')
      : b.dataset.p === 'cp-json' ? '[\\n' + Z.map(z => ' ' + JSON.stringify(Object.assign({ id: String(z.id), scene: Math.round(+z.scene) || 0 }, z.hold ? { hold: +z.hold } : {}, { text: String(z.text || '') }))).join(',\\n') + '\\n]'
      : String(d.beschreibung || '') + (tags.length ? '\\n\\n' + tags.map(x => '#' + String(x).replace(/^#/, '')).join(' ') : '');
    const ok = await copyText(out); b.focus();
    toast(ok ? 'Kopiert.' : 'Kopieren ging nicht. Markiere den Text von Hand.');
    return;
  }
  if (b.dataset.p === 'neutext') {
    const id = S.panel && S.panel.id; if (!S.db || !id) return;
    const w = String(S.tw || '').trim().slice(0, 200);
    b.disabled = true;
    try {
      await S.db.doc('skripte/' + id).update({ stand: 'wunsch', gewuenscht: now(), wunsch: w || null });
      S.tw = '';
      const r = await fireSkript('wunsch');
      toast(r === 'ok' ? 'Neuer Text angefragt. Skript legt gleich los.' : r === 'laeuft' ? 'Neuer Text angefragt. Skript schreibt gerade, danach ist er dran.' : 'Neuer Text angefragt. Skript schreibt ihn im nächsten Lauf, spätestens nachts.');
    } catch (err) { b.disabled = false; toast('Konnte nicht speichern (' + (err && err.code || 'Fehler') + ').'); }
    return;
  }""")

# 15. Start von Skript über die Seite
rep("// ---------- Export ----------",
    r"""// ---------- Skript starten ----------
// Normal startet Fakten den Agenten Skript am Ende seines Laufs selbst (als Unteragent).
// Die Seite startet Skript zusätzlich bei „Neu schreiben“, über „Jetzt schreiben“ und wenn Fakten eine Anfrage hinterlassen hat.
const SKS = { tried: '' };
const SKMSG = { ok: 'Skript ist gestartet. Die Texte kommen in ein paar Minuten.', laeuft: 'Skript schreibt gerade schon.', gerade: 'Skript wurde gerade schon gestartet.', aus: 'Starten geht hier nicht. Skript schreibt nachts um 05:13 Uhr.', erlaubnis: 'claude.ai braucht einmal deine Erlaubnis. Tippe noch einmal auf den Knopf.', offen: 'Die Antwort kam nicht an. Schau in ein paar Minuten, ob Skript schreibt.', fehler: 'Skript konnte nicht starten. Er schreibt nachts um 05:13 Uhr.' };
async function fireSkript(anlass) {
  const a = sk(); if (!a || !skOn() || !S.db) return 'aus';
  if (skRun()) return 'laeuft';
  const c = S.ctl.get('skript') || {}, t0 = Date.parse(c.angestossen || '');
  if (t0 && Date.now() - t0 < LOCK_MS && String(c.g0 ?? '') === String(a.gestartet || '')) return 'gerade';
  const m = await mcpReady(); if (!m) return 'aus';
  const g0 = String(a.gestartet || '');
  try { await S.db.doc('steuerung/skript').set({ ...c, angestossen: now(), anlass, g0 }); } catch (e) { }
  try { await m.callTool(SRV, 'fire_trigger', { trigger_id: a.trigger }); return 'ok'; }
  catch (e) {
    const code = (e && e.code) || 'upstream_error';
    const offen = ['server_unavailable', 'cancelled'].includes(code) || (code === 'upstream_error' && !e.retryable);
    if (!offen) S.db.doc('steuerung/skript').set({ ...(S.ctl.get('skript') || {}), angestossen: null, anlass: 'fehler: ' + code, g0 }).catch(() => { });
    return offen ? 'offen' : ['approval_required', 'consent_required', 'not_in_manifest'].includes(code) ? 'erlaubnis' : 'fehler';
  }
}
function skSync() {
  const a = sk(), c = S.ctl.get('skript') || {};
  if (!a || !skOn() || S.live !== 'live' || KS.mcp === null) return;
  const an = String(c.anfrage || ''); if (!an || an === SKS.tried) return;
  const ta = Date.parse(an); if (!ta || Date.now() - ta > 12 * 3600e3) return;
  if (a.gestartet && String(a.gestartet) > an) return;
  if (skRun() || QUEUE.skript() === 0) return;
  SKS.tried = an;
  fireSkript('fakten').then(r => {
    if (r === 'ok') toast('Fakten ist fertig. Skript schreibt jetzt die Texte.');
    else if (r === 'erlaubnis') toast('Skript wartet auf deine Erlaubnis: Tippe bei Skript auf „Jetzt schreiben“.');
  });
}
function skPanel(qn) {
  if (!skOn()) return '';
  const can = KS.mcp !== null && qn > 0 && !skRun();
  const st = KS.mcp === null ? ` Starten geht von hier aus nicht (${esc(KS.why || 'unbekannt')}).` : '';
  return `<p class="hint" style="margin:14px 0 0">Skript startet direkt nach jedem Lauf von Fakten und schreibt aus den neuen Dossiers die Texte. Nachts um 05:13 Uhr holt er nach, was liegen geblieben ist.${st}</p>${can ? `<div class="row" style="margin-top:12px"><button class="b ok" type="button" data-p="skstart">Jetzt schreiben (${qn})</button></div>` : ''}`;
}

// ---------- Export ----------""")

# 16. Live-Daten
rep("const fresh = { a: 0, t1: 0, t2: 0, r: 0, rc: 0, st: 0 };", "const fresh = { a: 0, t1: 0, t2: 0, r: 0, rc: 0, st: 0, sk: 0 };")
rep("  db.collection('steuerung').onSnapshot(s => { S.ctl = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('st'); later(); }, () => done('st'));",
    "  db.collection('steuerung').onSnapshot(s => { S.ctl = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('st'); later(); }, () => done('st'));\n"
    "  db.collection('skripte').onSnapshot(s => { S.skr = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('sk'); later(); }, () => done('sk'));")

open(P, 'w', encoding='utf-8').write(s)
print('ok', len(s))
