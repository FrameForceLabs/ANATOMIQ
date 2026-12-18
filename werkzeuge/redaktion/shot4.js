const { chromium } = require('playwright');
const fs = require('fs');
const D = '/tmp/claude-0/s/174053081317/scratchpad/redaktion';
const src = fs.readFileSync(D + '/mock3.js', 'utf8');
const log = [];
const ok = (c, m) => { log.push((c ? 'PASS ' : 'FAIL ') + m); };
const ks = p => p.evaluate(() => { const KS = window.__KS; return { phase: KS.phase, reason: KS.reason, msg: KS.msg, nach: KS.nach, hard: KS.hard, mcp: KS.mcp === null ? null : KS.mcp === undefined ? 'undef' : 'ok', until: KS.until, hidden: document.querySelector('#kick').hidden, text: document.querySelector('#kick').innerText.replace(/\s+/g, ' ').trim(), calls: window.__calls.length, q: window.__Q.fakten(), bub: (document.querySelector('#rail .st[data-ag="fakten"] .bub') || {}).textContent || '' }; });
const wait = (p, ms) => p.waitForTimeout(ms);

async function open(b, name, w, h, mode, extra = {}) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  p.on('console', m => { if (m.type() === 'error') log.push('CONSOLE ' + name + ': ' + m.text()); });
  p.on('pageerror', e => log.push('PAGEERR ' + name + ': ' + e.message));
  await p.clock.install({ time: new Date('2026-12-19T07:30:00Z') });
  await p.addInitScript(([m, x]) => { window.__mcpMode = m; Object.assign(window, x); }, [mode, extra]);
  await p.addInitScript(src);
  await p.goto('file:///tmp/claude-0/s/174053081317/scratchpad/redaktion/index.test.html');
  await wait(p, 1500);
  return p;
}
const shot = (p, n) => p.screenshot({ path: `${D}/${n}.png` });
const approveOne = async p => {
  await p.click('[data-tab="neu"]'); await wait(p, 300);
  const id = await p.evaluate(() => { const c = document.querySelector('.card [data-act="freigegeben"]'); return c && c.closest('.card').dataset.id; });
  await p.click(`.card[data-id="${id}"] [data-act="freigegeben"]`);
  return id;
};

(async () => {
  const b = await chromium.launch();

  // A: Ablauf mit Freigaben, Start, Lauf, Weiter
  {
    const p = await open(b, 'A', 1280, 900, 'ok', { __perRun: 2, __runMs: 4000 });
    let s = await ks(p);
    ok(s.phase === 'count' && s.reason === 'wartet' && !s.hidden, 'A1 Countdown beim Laden: ' + s.text + ' | q=' + s.q);
    ok(/Ich lege in \d+ s los!/.test(s.bub), 'A1 Sprechblase: ' + s.bub);
    await shot(p, 'k_desk_count');
    await p.click('#kick [data-k="spaeter"]'); await wait(p, 300);
    s = await ks(p);
    const sp = await p.evaluate(() => (window.__store.get('steuerung/fakten') || {}).spaeter);
    ok(s.phase === 'aus' && s.hidden && !!sp, 'A2 Später: phase ' + s.phase + ', spaeter=' + sp);
    await shot(p, 'k_desk_spaeter');
    const id1 = await approveOne(p); await wait(p, 1500);
    s = await ks(p);
    ok(s.phase === 'count' && s.reason === 'freigabe', 'A3 Freigabe ' + id1 + ' startet Countdown: ' + s.text);
    const u1 = s.until;
    await shot(p, 'k_desk_freigabe');
    await wait(p, 1200);
    const id2 = await approveOne(p); await wait(p, 1500);
    s = await ks(p);
    ok(s.phase === 'count' && s.until > u1, 'A4 zweite Freigabe ' + id2 + ' setzt Countdown neu');
    await p.clock.fastForward(31000); await wait(p, 700);
    s = await ks(p);
    const st = await p.evaluate(() => window.__store.get('steuerung/fakten'));
    const call = await p.evaluate(() => window.__calls[0]);
    ok(s.calls === 1 && s.phase === 'unterwegs', 'A5 automatisch gestartet: phase ' + s.phase + ', calls ' + s.calls);
    ok(call && call[0] === 'Claude Code Remote' && call[1] === 'fire_trigger' && call[2].trigger_id === 'trig_01TESTTESTTEST', 'A5 Aufruf ' + JSON.stringify(call && call.slice(0, 3)));
    ok(st && st.angestossen && st.anlass === 'freigabe' && st.warteschlange >= 1 && st.g0 === '2026-12-19T02:47:10.000Z', 'A5 steuerung ' + JSON.stringify(st));
    await shot(p, 'k_desk_unterwegs');
    await wait(p, 1500);
    s = await ks(p);
    ok(s.phase === 'aus' && s.hidden, 'A6 Fakten meldet sich (sucht): phase ' + s.phase);
    await shot(p, 'k_desk_run');
    const id3 = await approveOne(p); await wait(p, 1500);
    s = await ks(p);
    ok(s.phase === 'aus' && s.nach && !s.hidden && /arbeitet noch/.test(s.text), 'A7 Freigabe während Lauf: ' + s.text);
    await shot(p, 'k_desk_info');
    await p.clock.fastForward(4500); await wait(p, 600);
    s = await ks(p);
    ok(s.phase === 'count' && s.reason === 'weiter', 'A8 nach dem Lauf geht es weiter: ' + s.text + ' | q=' + s.q);
    await shot(p, 'k_desk_weiter');
    await p.click('#kick [data-k="spaeter"]'); await wait(p, 300);
    await p.click('.st[data-ag="fakten"]'); await wait(p, 600);
    const pt = await p.evaluate(() => document.querySelector('#pn').innerText);
    ok(/Jetzt recherchieren \(\d+\)/.test(pt) && /Sofortstart ist bereit/.test(pt), 'A9 Agent-Panel mit Knopf');
    await shot(p, 'k_desk_panel');
    await p.click('[data-p="fkstart"]'); await wait(p, 800);
    s = await ks(p);
    ok(s.calls === 2 && s.phase === 'unterwegs', 'A10 Knopf im Panel startet: calls ' + s.calls);
    // Sperre: sofort ein zweiter Start (zweites Gerät) wird nicht ausgelöst
    await p.evaluate(() => { window.__KS.phase = 'aus'; }); await p.evaluate(() => window.__fire(true)); await wait(p, 600);
    s = await ks(p);
    ok(s.calls === 2 && s.phase === 'unterwegs' && /gerade schon gestartet/.test(s.msg), 'A11 Sperre gegen Doppelstart: calls ' + s.calls + ', ' + s.msg);
    await wait(p, 1500);
    s = await ks(p);
    ok(s.phase === 'aus', 'A12 Lauf beginnt, Sperre verbraucht: phase ' + s.phase);
    await p.clock.fastForward(4500); await wait(p, 600);
    // Nach dem Lauf: wieder Countdown (Fortschritt), Start innerhalb von 4 min darf nicht an der alten Sperre hängen
    s = await ks(p);
    if (s.phase === 'count') {
      await p.click('#kick [data-k="jetzt"]'); await wait(p, 800);
      s = await ks(p);
      ok(s.calls === 3 && s.phase === 'unterwegs', 'A13 Start kurz nach dem letzten Lauf klappt: calls ' + s.calls + ' ' + s.msg);
    } else ok(s.q === 0, 'A13 nach manuellem Start geht es weiter (q=' + s.q + ', phase ' + s.phase + ')');
    await p.close();
  }

  // B: Zustimmung nötig (Telefon)
  {
    const p = await open(b, 'B', 400, 860, 'consent-once');
    let s = await ks(p);
    await shot(p, 'k_phone_count');
    await p.click('#kick [data-k="jetzt"]'); await wait(p, 800);
    s = await ks(p);
    ok(s.phase === 'erlaubnis' && /Erlauben und starten/.test(s.text), 'B1 Erlaubnis-Box: ' + s.text);
    const st = await p.evaluate(() => window.__store.get('steuerung/fakten'));
    ok(st && st.angestossen === null, 'B1 Sperre freigegeben: ' + JSON.stringify(st));
    await shot(p, 'k_phone_erlaubnis');
    // Neue Freigabe während der Frage: kein Countdown
    await approveOne(p); await wait(p, 1500);
    s = await ks(p);
    ok(s.phase === 'erlaubnis', 'B2 Frage bleibt bei neuer Freigabe: ' + s.phase);
    await p.click('#kick [data-k="jetzt"]'); await wait(p, 800);
    s = await ks(p);
    ok(s.phase === 'unterwegs' && s.calls === 2, 'B3 nach Erlaubnis gestartet: ' + s.phase + ', calls ' + s.calls);
    await shot(p, 'k_phone_unterwegs');
    await p.close();
  }

  // C: Connector nicht verbunden
  {
    const p = await open(b, 'C', 1280, 900, 'nc');
    await p.click('#kick [data-k="jetzt"]'); await wait(p, 800);
    let s = await ks(p);
    ok(s.phase === 'fehler' && s.hard && /nicht verbunden/.test(s.text), 'C1 Fehlerbox: ' + s.text);
    await shot(p, 'k_desk_nc');
    await approveOne(p); await wait(p, 1500);
    s = await ks(p);
    ok(s.phase === 'fehler', 'C2 kein neuer Countdown nach hartem Fehler');
    await p.click('[data-tab="freigegeben"]'); await wait(p, 400);
    const wt = await p.evaluate(() => [...document.querySelectorAll('.rc.wait')].map(e => e.innerText).join(' | '));
    ok(/kommt nachts/.test(wt), 'C3 Karten: ' + wt);
    await p.close();
  }

  // D: kein mcp (z. B. geteilte Ansicht)
  {
    const p = await open(b, 'D', 1280, 900, 'none');
    let s = await ks(p);
    ok(s.mcp === null && s.hidden && s.phase === 'aus', 'D1 kein Sofortstart, keine Box: ' + s.phase);
    await p.click('[data-tab="freigegeben"]'); await wait(p, 400);
    const wt = await p.evaluate(() => [...document.querySelectorAll('.rc.wait')].map(e => e.innerText).join(' | '));
    ok(/kommt nachts/.test(wt), 'D2 Karten: ' + wt);
    await p.click('.st[data-ag="fakten"]'); await wait(p, 600);
    const pt = await p.evaluate(() => document.querySelector('#pn').innerText);
    ok(/nicht verfügbar/.test(pt) && !/Jetzt recherchieren/.test(pt), 'D3 Panel erklärt');
    await shot(p, 'k_desk_none_panel');
    await p.close();
  }

  // E: Antwort offen, dann keine Meldung
  {
    const p = await open(b, 'E', 1280, 900, 'ambig');
    await p.click('#kick [data-k="jetzt"]'); await wait(p, 800);
    let s = await ks(p);
    ok(s.phase === 'unterwegs' && /Antwort kam nicht an/.test(s.text), 'E1 offen: ' + s.text);
    const st = await p.evaluate(() => window.__store.get('steuerung/fakten'));
    ok(st && st.angestossen, 'E1 Sperre bleibt: ' + (st && st.angestossen));
    await shot(p, 'k_desk_ambig');
    await p.clock.fastForward(6.5 * 60e3); await wait(p, 300);
    await p.evaluate(() => window.__renderAll()); await wait(p, 300);
    s = await ks(p);
    ok(s.phase === 'fehler' && /nicht gemeldet/.test(s.text), 'E2 nach 6 min: ' + s.text);
    await shot(p, 'k_desk_stumm');
    await p.close();
  }

  // F: kam nicht durch, nochmal
  {
    const p = await open(b, 'F', 1280, 900, 'retry');
    await p.click('#kick [data-k="jetzt"]'); await wait(p, 800);
    let s = await ks(p);
    ok(s.phase === 'fehler' && /Nochmal starten/.test(s.text) && !s.hard, 'F1 ' + s.text);
    await p.click('#kick [data-k="jetzt"]'); await wait(p, 800);
    s = await ks(p);
    ok(s.phase === 'unterwegs' && s.calls === 2, 'F2 zweiter Versuch: ' + s.phase);
    await p.close();
  }

  // G: Aufgabe lehnt ab; H: Laden mit „Später“ vor 2 h; I: Werkzeug fehlt
  {
    const p = await open(b, 'G', 1280, 900, 'toolerr');
    await p.click('#kick [data-k="jetzt"]'); await wait(p, 800);
    const s = await ks(p);
    ok(s.phase === 'fehler' && /abgelehnt: Trigger is disabled/.test(s.text), 'G1 ' + s.text);
    await shot(p, 'k_desk_toolerr');
    await p.close();
  }
  {
    const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
    p.on('pageerror', e => log.push('PAGEERR H: ' + e.message));
    await p.clock.install({ time: new Date('2026-12-19T07:30:00Z') });
    await p.addInitScript(src);
    await p.addInitScript(() => { const t = setInterval(() => { if (window.__store) { window.__store.set('steuerung/fakten', { spaeter: '2026-12-19T05:30:00.000Z' }); clearInterval(t); } }, 1); });
    await p.goto('file:///tmp/claude-0/s/174053081317/scratchpad/redaktion/index.test.html'); await wait(p, 1500);
    const s = await ks(p);
    ok(s.phase === 'aus' && s.hidden, 'H1 „Später“ vor 2 h: kein Countdown beim Laden');
    await p.close();
  }
  {
    const p = await open(b, 'I', 1280, 900, 'notool');
    const s = await ks(p);
    ok(s.mcp === null && s.phase === 'aus' && s.hidden, 'I1 fire_trigger fehlt: ' + s.phase + ' mcp ' + s.mcp);
    await p.close();
  }

  await b.close();
  console.log(log.join('\n'));
  console.log('PASS', log.filter(l => l.startsWith('PASS')).length, 'FAIL', log.filter(l => l.startsWith('FAIL')).length, 'ERR', log.filter(l => /^(PAGEERR|CONSOLE)/.test(l)).length);
})();
