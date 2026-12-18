#!/usr/bin/env python3
"""Sofortstart, Feinschliff: Sperre, Fehlerarten, Countdown-Neustart."""
P = '/home/user/raas-video/redaktion/index.html'
s = open(P, encoding='utf-8').read()


def rep(a, b):
    global s
    n = s.count(a)
    assert n == 1, (n, a[:90])
    s = s.replace(a, b)


# Zustand: eigene Sperre und harter Fehler
rep("firedAt: 0, done0: -1, first: true, snooze: false };",
    "firedAt: 0, done0: -1, first: true, snooze: false, stamp: '', freed: '', hard: false };")

# Wartetext: nach hartem Fehler nur noch nachts
rep("  if (!kickOn() || KS.mcp === null) return 'kommt nachts';",
    "  if (!kickOn() || KS.mcp === null || KS.hard) return 'kommt nachts';")

# mcp nicht da: laufenden Countdown beenden
rep("  })().then(m => { drawKick(); renderList(); return m; });",
    "  })().then(m => { if (!m && KS.phase === 'count') stopKick(); drawKick(); renderList(); return m; });")

# fireKick: frühe Ausstiege beenden den Countdown; Sperre gilt nur, solange Fakten seit dem Anstoß nicht losgelegt hat
rep("""  if (!a || !kickOn() || !S.db || KS.phase === 'start') return;
  if (!manual && QUEUE.fakten() === 0) return stopKick();""",
    """  if (KS.phase === 'start') return;
  if (!a || !kickOn() || !S.db) { if (KS.phase === 'count') stopKick(); return; }
  if (!manual && QUEUE.fakten() === 0) return stopKick();""")
rep("""  const c = ctl(), t0 = Date.parse(c.angestossen || '');
  if (t0 && Date.now() - t0 < LOCK_MS) {""",
    """  const c = ctl(), t0 = Date.parse(c.angestossen || '');
  if (t0 && Date.now() - t0 < LOCK_MS && c.angestossen !== KS.freed && String(c.g0 ?? '') === String(a.gestartet || '')) {""")
rep("""  try { await S.db.doc('steuerung/fakten').set({ ...ctl(), angestossen: now(), anlass:""",
    """  KS.stamp = now(); KS.hard = false;
  try { await S.db.doc('steuerung/fakten').set({ ...ctl(), angestossen: KS.stamp, anlass:""")

# Fehlerarten: Erlaubnis nur bei Zustimmung; „kam nicht durch“ ist ein Fehler mit „Nochmal starten“
rep("""  const frei = () => { if (S.db) S.db.doc""",
    """  const frei = () => { KS.freed = KS.stamp; if (S.db) S.db.doc""")
rep("""  if (['approval_required', 'consent_required', 'not_in_manifest'].includes(code) || (code === 'upstream_error' && e.retryable)) {
    frei(); KS.phase = 'erlaubnis';
    KS.msg = code === 'not_in_manifest' ? 'Der Start ist für diese Seite gerade nicht erlaubt.' : code === 'upstream_error' ? 'Der Start kam nicht durch.' : 'Fakten braucht einmal deine Erlaubnis, um seine Aufgabe zu starten.';
    return;
  }""",
    """  if (['approval_required', 'consent_required', 'not_in_manifest'].includes(code)) {
    frei(); KS.phase = 'erlaubnis';
    KS.msg = code === 'not_in_manifest' ? 'Der Start ist für diese Seite gerade nicht erlaubt.' : 'Fakten braucht einmal deine Erlaubnis, um seine Aufgabe zu starten.';
    return;
  }
  if (code === 'upstream_error' && e.retryable) { frei(); KS.phase = 'fehler'; KS.msg = 'Der Start kam nicht durch. Versuch es gleich nochmal.'; return; }""")
rep("""    frei(); KS.phase = 'fehler';
    KS.msg = code === 'needs_reauth'""",
    """    frei(); KS.phase = 'fehler'; KS.hard = true;
    KS.msg = code === 'needs_reauth'""")
rep("""  if (code === 'tool_error') { frei(); KS.phase = 'fehler';""",
    """  if (code === 'tool_error') { frei(); KS.phase = 'fehler'; KS.hard = true;""")

# Neue Freigabe während Erlaubnis-Frage oder nach hartem Fehler: kein Countdown, der ohnehin scheitert
rep("""      if (run || KS.phase === 'start' || KS.phase === 'unterwegs') KS.nach = true;
      else if (KS.mcp !== null) startCount(r);""",
    """      if (run || KS.phase === 'start' || KS.phase === 'unterwegs') KS.nach = true;
      else if (KS.mcp !== null && !KS.hard && KS.phase !== 'erlaubnis') startCount(r);""")
rep("""    if (z !== 'fehler' && n > 0 && !KS.snooze && ((vor && KS.auto < 6) || KS.nach)) {""",
    """    if (z !== 'fehler' && n > 0 && !KS.snooze && !KS.hard && KS.mcp !== null && ((vor && KS.auto < 6) || KS.nach)) {""")

# Countdown-Neustart zeichnet den Balken neu
rep("""  const key = cls + '|' + h.replace(""",
    """  const key = cls + '|' + (KS.phase === 'count' ? KS.until : '') + '|' + h.replace(""")

open(P, 'w', encoding='utf-8').write(s)
print('ok', len(s))
