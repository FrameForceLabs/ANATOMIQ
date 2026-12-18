#!/usr/bin/env python3
"""Sofortstart: Fakten startet nach Freigaben (fire_trigger über Claude Code Remote)."""
P = '/home/user/raas-video/redaktion/index.html'
s = open(P, encoding='utf-8').read()


def rep(a, b):
    global s
    n = s.count(a)
    assert n == 1, (n, a[:90])
    s = s.replace(a, b)


# 1. Suchtext
rep('Ein Fakten-Agent recherchiert freigegebene Themen nachts und legt Dossiers mit Faktencheck und Quellen an.',
    'Ein Fakten-Agent recherchiert freigegebene Themen kurz nach der Freigabe, sonst nachts, und legt Dossiers mit Faktencheck und Quellen an.')

# 2. CSS
rep('.rc.wait{background:#1b1e25;border:2px dashed #3a404c;color:var(--mute)}.rc.wait .rcb{background:#3a404c;color:var(--ink)}',
    '.rc.wait{background:#1b1e25;border:2px dashed #3a404c;color:var(--mute)}.rc.wait .rcb{background:#3a404c;color:var(--ink)}\n'
    '.kick{margin:14px max(4vw,16px) 0;display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;background:#11272a;border:2px solid #2ec4b6;padding:10px 12px 12px 14px;box-shadow:0 7px 0 rgba(0,0,0,.28);animation:cin .25s ease both;position:relative;overflow:hidden}\n'
    '.kick[hidden]{display:none}\n'
    '.kick .kl{font:700 13px var(--px);background:#2ec4b6;color:#061413;padding:2px 7px;flex:none}\n'
    '.kick .kt{flex:1 1 240px;min-width:0;font-weight:800;color:#e3f7f4}\n'
    '.kick .kt small{display:block;font-weight:600;font-size:14px;color:#a9d6d0}\n'
    '.kick .cd{font:700 28px/1 var(--px);color:var(--gold);min-width:2.2ch;text-align:right;flex:none}\n'
    '.kick .row{display:flex;gap:8px;flex-wrap:wrap}\n'
    '.kick .bar{position:absolute;left:0;bottom:0;height:4px;width:100%;background:#2ec4b6;transform-origin:left;animation:kbar var(--t,30s) linear both}\n'
    '@keyframes kbar{from{transform:scaleX(1)}to{transform:scaleX(0)}}\n'
    '.kick.run .kl{animation:blk 1s steps(2,jump-none) infinite}\n'
    '.kick.err{background:#2a1719;border-color:#ff6b6b}.kick.err .kl{background:#ff6b6b;color:#1a0505}.kick.err .kt{color:#ffe1e1}.kick.err .kt small{color:#e7b4b4}\n'
    '.kick.info{background:#1b1e25;border-color:#3a404c}.kick.info .kl{background:#3a404c;color:var(--ink)}.kick.info .kt{color:var(--ink)}\n'
    '@media(prefers-reduced-motion:reduce){.kick .bar{display:none}}\n'
    '@media(max-width:700px){.kick .cd{font-size:24px}.kick .row{flex-basis:100%}.kick .row .b{flex:1}}')

# 3. HTML
rep('<div class="wrap"><div class="rail" id="rail"></div></div>',
    '<div class="wrap"><div class="rail" id="rail"></div></div>\n  <div class="kick" id="kick" role="region" aria-label="Fakten-Start" hidden></div>')

# 4. Board-Text
rep('Freigegebene Themen recherchiert Fakten in der Nacht danach und legt ein Dossier an.',
    'Freigegebene Themen recherchiert Fakten kurz nach der Freigabe und legt ein Dossier an.')

# 5. Zustand
rep("rec: new Map(), dos: new Map(), pk: '' };",
    "rec: new Map(), dos: new Map(), pk: '', ctl: new Map() };\n"
    "const KS = { mcp: undefined, why: '', phase: 'aus', until: 0, iv: 0, reason: '', msg: '', want: '', wantAt: 0, nach: false, auto: 0, lastZ: undefined, g0: '', firedAt: 0, done0: -1, first: true, snooze: false };")

# 6. Warteschlange wie im Auftrag (Regel c: Notiz neuer als Recherche)
rep("function needsRec(id, t) { const s = (recOf(id) || {}).stand; if (s === 'wunsch') return (t.status || 'neu') !== 'verborgen'; return t.status === 'freigegeben' && s !== 'fertig' && s !== 'laeuft'; }",
    "function needsRec(id, t) {\n"
    "  const r = recOf(id) || {}, s = r.stand;\n"
    "  if (s === 'wunsch') return (t.status || 'neu') !== 'verborgen';\n"
    "  if (t.status !== 'freigegeben') return false;\n"
    "  if (s === 'fertig') return !!(t.aktualisiert && r.aktualisiert && String(t.aktualisiert) > String(r.aktualisiert));\n"
    "  return s !== 'laeuft';\n"
    "}")

# 7. Sprechblase
rep("""function bubbleOf(a, st) {
  if (st === 'geplant') return '';
  if (a.art === 'mensch') return '';
  return txt(a.nachricht, 46);
}""",
    """function bubbleOf(a, st) {
  if (st === 'geplant') return '';
  if (a.art === 'mensch') return '';
  if (a.id === 'fakten' && KS.phase === 'count') return `Ich lege in ${kickSecs()} s los!`;
  if (a.id === 'fakten' && (KS.phase === 'start' || KS.phase === 'unterwegs')) return 'Bin unterwegs!';
  return txt(a.nachricht, 46);
}""")

# 8. Bühnen-Schlüssel
rep("+ '|' + (neuCount() > 0) + '|' + qs.map(n => n > 0 ? 1 : 0).join('');",
    "+ '|' + (neuCount() > 0) + '|' + qs.map(n => n > 0 ? 1 : 0).join('') + '|' + KS.phase;")

# 9. Karten: Recherche-Zeile
rep("""  if (!r) return t.status === 'freigegeben' && aktiv ? '<div class="rc wait"><span class="rcb">FAKTEN</span><span>Wartet auf Recherche · kommt nachts</span></div>' : '';""",
    """  if (!r) return t.status === 'freigegeben' && aktiv ? `<div class="rc wait"><span class="rcb">FAKTEN</span><span>Wartet auf Recherche · ${waitTxt()}</span></div>` : '';""")
rep("· nächster Versuch nachts</span></div>`;", "· nächster Versuch im nächsten Lauf</span></div>`;")
rep("""  if (!u) return r.stand === 'wunsch' ? '<div class="rc wait"><span class="rcb">FAKTEN</span><span>Recherche angefragt · kommt nachts</span></div>' : '';""",
    """  if (!u) return r.stand === 'wunsch' ? `<div class="rc wait"><span class="rcb">FAKTEN</span><span>Recherche angefragt · ${waitTxt()}</span></div>` : '';""")
rep("""${r.stand === 'wunsch' ? '<span class="wn">Neue Recherche angefragt</span>' : ''}${r.fazit ?""",
    """${r.stand === 'wunsch' ? '<span class="wn">Neue Recherche angefragt</span>' : ''}${r.stand === 'fertig' && t.status === 'freigegeben' && t.aktualisiert && r.aktualisiert && String(t.aktualisiert) > String(r.aktualisiert) ? '<span class="wn">Notiz geändert · Fakten prüft neu</span>' : ''}${r.fazit ?""")

# 10. Kartenschlüssel
rep("  renderTabs();\n  const L = $('#liste')", "  renderTabs();\n  const wt = waitTxt();\n  const L = $('#liste')")
rep("const k = JSON.stringify([t, S.open[t.id] || 0, S.tab]), old = keep.get(t.id);",
    "const k = JSON.stringify([t, S.open[t.id] || 0, S.tab, wt]), old = keep.get(t.id);")

# 11. renderAll
rep("function renderAll() { renderStage();", "function renderAll() { kickSync(); renderStage();")

# 12. Freigabe
rep("    if (st === 'freigegeben' && prev.status === 'neu') okChip();",
    "    if (st === 'freigegeben' && prev.status === 'neu') okChip();\n    if (st === 'freigegeben') armKick('freigabe');")

# 13. Notiz
rep("toast(v ? 'Notiz gespeichert.' : 'Notiz entfernt.'); }).catch(",
    "toast(v ? 'Notiz gespeichert.' : 'Notiz entfernt.'); armKick('notiz'); }).catch(")

# 14. Neu recherchieren
rep("try { await S.db.doc('recherchen/' + id).update({ stand: 'wunsch', gewuenscht: now() }); toast('Fakten recherchiert das Thema in der nächsten Nacht neu.'); }",
    "try { await S.db.doc('recherchen/' + id).update({ stand: 'wunsch', gewuenscht: now() }); toast(kickOn() && KS.mcp !== null ? 'Neue Recherche angefragt. Fakten legt gleich los.' : 'Fakten recherchiert das Thema in der nächsten Nacht neu.'); armKick('wunsch'); }")

# 15. Eigenes Thema
rep("renderList(); toast('Thema gespeichert.'); okChip();",
    "renderList(); toast('Thema gespeichert.'); okChip(); armKick('freigabe');")

# 16. Dossier fehlt
rep("'Für dieses Thema gibt es noch keine Recherche. Fakten nimmt freigegebene Themen nachts dran.'",
    "'Für dieses Thema gibt es noch keine Recherche. Fakten nimmt freigegebene Themen kurz nach der Freigabe dran, spätestens nachts.'")

# 17. Agent-Panel
rep("<dt>Art</dt><dd>${a.art === 'mensch' ? 'Du (Freigabe)' : a.status === 'aktiv' ? 'Aktiver Agent' : 'Geplant, arbeitet noch nicht selbst'}</dd></dl>",
    "<dt>Art</dt><dd>${a.art === 'mensch' ? 'Du (Freigabe)' : a.status === 'aktiv' ? 'Aktiver Agent' : 'Geplant, arbeitet noch nicht selbst'}</dd></dl>\n${P.id === 'fakten' ? kickPanel(qn) : ''}")

# 18. Panel-Knopf
rep("  if (b.dataset.p === 'reload') {",
    "  if (b.dataset.p === 'fkstart') { closePanel(); fireKick(true); return; }\n  if (b.dataset.p === 'reload') {")

# 19. Sofortstart-Logik
KICK = r"""// ---------- Sofortstart: Fakten startet nach Freigaben ----------
// Die Seite startet die geplante Aufgabe von Fakten über den Connector „Claude Code Remote“ (fire_trigger).
// Fehlt er, recherchiert Fakten wie bisher nachts.
const SRV = 'Claude Code Remote', KICK_S = 30, LOCK_MS = 4 * 60e3, RUN_MS = 40 * 60e3, WAIT_MS = 6 * 60e3;
const fk = () => S.ag.get('fakten');
const kickOn = () => { const a = fk(); return !!(a && a.status === 'aktiv' && a.ausloeser === 'freigabe' && /^trig_[A-Za-z0-9]{8,}$/.test(String(a.trigger || ''))); };
const fkRun = () => { const a = fk(); if (!a || a.zustand !== 'sucht') return false; const g = Date.parse(a.gestartet || ''); return !!g && Date.now() - g < RUN_MS; };
const ctl = () => S.ctl.get('fakten') || {};
const doneN = () => { let n = 0; for (const r of S.rec.values()) if (r.stand === 'fertig') n++; return n; };
const kickSecs = () => Math.max(0, Math.ceil((KS.until - Date.now()) / 1000));
function waitTxt() {
  if (!kickOn() || KS.mcp === null) return 'kommt nachts';
  if (KS.phase === 'count') return 'Fakten startet gleich';
  if (KS.phase === 'start' || KS.phase === 'unterwegs' || fkRun()) return 'kommt bald dran';
  return 'kommt spätestens nachts dran';
}
let mcpP = null;
function mcpReady() {
  if (!mcpP) mcpP = (async () => {
    let m = null;
    try { m = await window.claude?.use?.('mcp'); } catch (e) { m = null; }
    if (!m) { KS.mcp = null; KS.why = 'in dieser Ansicht nicht möglich'; return null; }
    try {
      const l = await m.listTools(SRV), sv = ((l && l.servers) || []).find(x => x.server === SRV);
      if (!sv || !(sv.tools || []).some(t => t.name === 'fire_trigger')) { KS.mcp = null; KS.why = 'Claude Code Remote ist nicht verbunden'; return null; }
    } catch (e) {
      if (e && ['held_export', 'not_granted', 'capability_disabled', 'capability_removed'].includes(e.code)) { KS.mcp = null; KS.why = 'in dieser Ansicht nicht möglich'; return null; }
    }
    KS.mcp = m; return m;
  })().then(m => { drawKick(); renderList(); return m; });
  return mcpP;
}
function armKick(reason) { KS.want = reason; KS.wantAt = Date.now(); KS.snooze = false; setTimeout(kickSync, 900); setTimeout(kickSync, 2500); }
function startCount(reason) {
  KS.phase = 'count'; KS.reason = reason; KS.until = Date.now() + KICK_S * 1000; KS.msg = '';
  clearInterval(KS.iv); KS.iv = setInterval(kickTick, 250);
  drawKick(); renderStage(); renderList();
}
function kickTick() {
  if (KS.phase !== 'count') { clearInterval(KS.iv); KS.iv = 0; return; }
  const sec = kickSecs(), cd = $('#kick .cd'), bub = $('#rail .st[data-ag="fakten"] .bub');
  if (cd && cd.textContent !== String(sec)) cd.textContent = sec;
  if (bub) bub.textContent = `Ich lege in ${sec} s los!`;
  if (sec <= 0) fireKick(false);
}
function stopKick(phase) { clearInterval(KS.iv); KS.iv = 0; KS.phase = phase || 'aus'; drawKick(); renderStage(); renderList(); }
async function fireKick(manual) {
  clearInterval(KS.iv); KS.iv = 0;
  const a = fk();
  if (!a || !kickOn() || !S.db || KS.phase === 'start') return;
  if (!manual && QUEUE.fakten() === 0) return stopKick();
  if (fkRun()) { KS.nach = true; return stopKick(); }
  const c = ctl(), t0 = Date.parse(c.angestossen || '');
  if (t0 && Date.now() - t0 < LOCK_MS) { KS.phase = 'unterwegs'; KS.firedAt = t0; KS.g0 = String(c.g0 ?? ''); KS.msg = 'Fakten wurde gerade schon gestartet.'; drawKick(); renderStage(); renderList(); return; }
  KS.phase = 'start'; KS.msg = ''; drawKick(); renderStage();
  const m = await mcpReady();
  if (!m) { stopKick(); toast('Sofortstart ist hier nicht verfügbar. Fakten recherchiert nachts.'); return; }
  const g0 = String(a.gestartet || '');
  try { await S.db.doc('steuerung/fakten').set({ ...ctl(), angestossen: now(), anlass: manual ? 'knopf' : (KS.reason || 'freigabe'), warteschlange: QUEUE.fakten(), g0 }); } catch (e) { }
  try {
    await m.callTool(SRV, 'fire_trigger', { trigger_id: a.trigger });
    KS.phase = 'unterwegs'; KS.firedAt = Date.now(); KS.g0 = g0; KS.msg = '';
    toast('Fakten ist gestartet. Die ersten Dossiers kommen in ein paar Minuten.');
  } catch (e) { kickError(e, g0); }
  drawKick(); renderStage(); renderList();
}
function kickError(e, g0) {
  const code = (e && e.code) || 'upstream_error';
  const frei = () => { if (S.db) S.db.doc('steuerung/fakten').set({ ...ctl(), angestossen: null, anlass: 'fehler: ' + code, g0 }).catch(() => { }); };
  if (['approval_required', 'consent_required', 'not_in_manifest'].includes(code) || (code === 'upstream_error' && e.retryable)) {
    frei(); KS.phase = 'erlaubnis';
    KS.msg = code === 'not_in_manifest' ? 'Der Start ist für diese Seite gerade nicht erlaubt.' : code === 'upstream_error' ? 'Der Start kam nicht durch.' : 'Fakten braucht einmal deine Erlaubnis, um seine Aufgabe zu starten.';
    return;
  }
  if (['server_not_connected', 'needs_reauth', 'selection_required', 'server_not_found'].includes(code)) {
    frei(); KS.phase = 'fehler';
    KS.msg = code === 'needs_reauth' ? 'Claude Code Remote muss in claude.ai neu verbunden werden (Einstellungen, Connectors).' : code === 'selection_required' ? 'Wähle in claude.ai, welche Verbindung „Claude Code Remote“ diese Seite nutzen soll.' : 'Claude Code Remote ist für dich nicht verbunden. Prüfe in claude.ai die Einstellungen unter Connectors.';
    return;
  }
  if (['blocked_by_policy', 'held_export', 'not_granted', 'capability_disabled', 'capability_removed', 'self_only', 'bad_request', 'transform_error'].includes(code)) {
    frei(); KS.mcp = null; KS.why = 'in dieser Ansicht nicht möglich'; KS.phase = 'fehler';
    KS.msg = code === 'held_export' && e.message ? String(e.message) : 'Fakten kann von dieser Ansicht aus nicht gestartet werden.';
    return;
  }
  if (code === 'tool_error') { frei(); KS.phase = 'fehler'; KS.msg = 'Die Aufgabe hat den Start abgelehnt' + (e.message ? ': ' + txt(String(e.message), 160) : '.'); return; }
  // Antwort offen (Zeitüberschreitung, Abbruch …): Der Start kann trotzdem geklappt haben. Nicht doppelt starten, sondern warten.
  KS.phase = 'unterwegs'; KS.firedAt = Date.now(); KS.g0 = g0; KS.msg = 'Die Antwort kam nicht an. Ich warte, ob Fakten sich meldet.';
}
function kickSync() {
  const a = fk();
  if (!a || !kickOn()) { if (KS.phase === 'count') stopKick(); KS.lastZ = a && a.zustand; drawKick(); return; }
  const z = a.zustand || 'bereit', g = String(a.gestartet || ''), n = QUEUE.fakten(), run = fkRun();
  if (KS.phase === 'unterwegs' && g && g !== KS.g0) { KS.phase = 'aus'; KS.msg = ''; }
  if (KS.phase === 'unterwegs' && Date.now() - KS.firedAt > WAIT_MS) { KS.phase = 'fehler'; KS.msg = 'Fakten hat sich nach dem Start nicht gemeldet.'; }
  if (z === 'sucht' && KS.lastZ !== 'sucht') { KS.done0 = doneN(); if (KS.phase === 'count') stopKick(); }
  if (KS.lastZ === 'sucht' && z !== 'sucht') {
    const vor = KS.done0 < 0 || doneN() > KS.done0;
    if (z !== 'fehler' && n > 0 && !KS.snooze && ((vor && KS.auto < 6) || KS.nach)) { KS.auto++; KS.nach = false; startCount('weiter'); }
    KS.nach = false; KS.done0 = -1;
  }
  KS.lastZ = z;
  if (KS.want) {
    if (n > 0) {
      const r = KS.want; KS.want = '';
      if (run || KS.phase === 'start' || KS.phase === 'unterwegs') KS.nach = true;
      else if (KS.mcp !== null) startCount(r);
    } else if (Date.now() - KS.wantAt > 6000) KS.want = '';
  }
  if (KS.phase === 'count' && (n === 0 || fkRun())) stopKick();
  if (KS.first && S.live === 'live') {
    KS.first = false;
    const sp = Date.parse(ctl().spaeter || '');
    if (n > 0 && !run && KS.phase === 'aus' && KS.mcp !== null && !(sp && Date.now() - sp < 6 * 3600e3)) startCount('wartet');
  }
  drawKick();
}
function drawKick() {
  const el = $('#kick'); if (!el) return;
  const n = QUEUE.fakten(), L = '<span class="kl">FAKTEN</span>';
  let cls = '', h = '';
  if (kickOn()) {
    if (KS.phase === 'count') {
      const sec = kickSecs();
      const head = { freigabe: 'Neue Freigabe! Fakten legt gleich los.', wunsch: 'Neue Recherche angefragt. Fakten legt gleich los.', notiz: 'Notiz geändert. Fakten prüft das Thema gleich neu.', weiter: 'Fakten macht mit den nächsten Themen weiter.', wartet: `${n} ${n === 1 ? 'Freigabe wartet' : 'Freigaben warten'} auf Fakten.` }[KS.reason] || 'Fakten legt gleich los.';
      h = `${L}<span class="kt"><span>${esc(head)}</span><small>${n} ${n === 1 ? 'Thema' : 'Themen'} in der Warteschlange · bis zu 5 pro Lauf, etwa 2 Minuten pro Thema</small></span><span class="cd" aria-hidden="true">${sec}</span><span class="row"><button class="b ok" type="button" data-k="jetzt">Jetzt starten</button><button class="b" type="button" data-k="spaeter">Später</button></span><i class="bar" style="--t:${sec}s"></i>`;
    } else if (KS.phase === 'start') { cls = 'run'; h = `${L}<span class="kt">Starte Fakten<span class="dots" aria-hidden="true"></span></span>`; }
    else if (KS.phase === 'unterwegs') { cls = 'run'; h = `${L}<span class="kt"><span>Fakten ist gestartet und meldet sich gleich.</span>${KS.msg ? `<small>${esc(KS.msg)}</small>` : ''}</span>`; }
    else if (KS.phase === 'erlaubnis') { h = `${L}<span class="kt"><span>${esc(KS.msg)}</span><small>Nach dem Klick fragt claude.ai dich einmal, ob diese Seite die Aufgabe von Fakten starten darf.</small></span><span class="row"><button class="b ok" type="button" data-k="jetzt">Erlauben und starten</button><button class="b" type="button" data-k="zu">Nicht jetzt</button></span>`; }
    else if (KS.phase === 'fehler') { cls = 'err'; h = `${L}<span class="kt"><span>${esc(KS.msg)}</span>${n > 0 ? '<small>Die Freigaben bleiben in der Warteschlange. Spätestens nachts um 03:47 Uhr geht es weiter.</small>' : ''}</span><span class="row">${KS.mcp !== null ? '<button class="b" type="button" data-k="jetzt">Nochmal starten</button>' : ''}<button class="b" type="button" data-k="zu">Schließen</button></span>`; }
    else if (KS.nach && fkRun()) { cls = 'info'; h = `${L}<span class="kt">Fakten arbeitet noch. Deine neue Freigabe kommt direkt danach dran.</span>`; }
  }
  const key = cls + '|' + h.replace(/<span class="cd" aria-hidden="true">\d+<\/span>/, '').replace(/--t:\d+s/, '');
  if (el.dataset.k === key) return;
  el.dataset.k = key; el.className = 'kick' + (cls ? ' ' + cls : ''); el.innerHTML = h; el.hidden = !h;
}
function kickPanel(qn) {
  if (!kickOn()) return '';
  const can = KS.mcp !== null && qn > 0 && !fkRun() && KS.phase !== 'start' && KS.phase !== 'unterwegs';
  const st = KS.mcp === null ? `Sofortstart nicht verfügbar (${esc(KS.why || 'unbekannt')}). Fakten arbeitet dann nur nachts.` : KS.mcp === undefined ? 'Der Sofortstart wird gerade geprüft.' : 'Der Sofortstart ist bereit.';
  return `<p class="hint" style="margin:14px 0 0">Nach jeder Freigabe startet Fakten ${KICK_S} Sekunden später von selbst. Mehrere Freigaben hintereinander landen im selben Lauf. ${st}</p>${can ? `<div class="row" style="margin-top:12px"><button class="b ok" type="button" data-p="fkstart">Jetzt recherchieren (${qn})</button></div>` : ''}`;
}
$('#kick').addEventListener('click', e => {
  const b = e.target.closest('[data-k]'); if (!b) return;
  const k = b.dataset.k;
  if (k === 'jetzt') { b.disabled = true; fireKick(true); }
  else if (k === 'spaeter') {
    KS.snooze = true; stopKick();
    if (S.db) S.db.doc('steuerung/fakten').set({ ...ctl(), spaeter: now() }).catch(() => { });
    toast('Okay, die Freigaben warten. Spätestens nachts recherchiert Fakten sie.');
  } else if (k === 'zu') { KS.msg = ''; stopKick(); }
});

// ---------- Export ----------"""
rep('// ---------- Export ----------', KICK)

# 20. Live-Daten
rep("  S.db = db;\n  if (S.panel && S.panel.kind === 'dossier') drawPanel();",
    "  S.db = db;\n  mcpReady();\n  if (S.panel && S.panel.kind === 'dossier') drawPanel();")
rep("const fresh = { a: 0, t1: 0, t2: 0, r: 0, rc: 0 };", "const fresh = { a: 0, t1: 0, t2: 0, r: 0, rc: 0, st: 0 };")
rep("  db.collection('recherchen').onSnapshot(s => { S.rec = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('rc'); later(); }, fail);",
    "  db.collection('recherchen').onSnapshot(s => { S.rec = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('rc'); later(); }, fail);\n"
    "  db.collection('steuerung').onSnapshot(s => { S.ctl = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('st'); later(); }, () => done('st'));")

open(P, 'w', encoding='utf-8').write(s)
print('ok', len(s))
