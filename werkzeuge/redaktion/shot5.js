const { chromium } = require('playwright');
const fs = require('fs');
const D = '/tmp/claude-0/s/174053081317/scratchpad/redaktion';
const src = fs.readFileSync(D + '/mock4.js', 'utf8');
const URL = 'file://' + D + '/index.test.html';
const log = [];
const ok = (c, m) => log.push((c ? 'PASS ' : 'FAIL ') + m);
const wait = (p, ms) => p.waitForTimeout(ms);
const SK = 'trig_01SKRIPTSKRIPT';

async function open(b, name, w, h, mode, extra = {}, phone = false) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
  const p = await ctx.newPage();
  p.on('console', m => { if (m.type() === 'error') log.push('CONSOLE ' + name + ': ' + m.text()); });
  p.on('pageerror', e => log.push('PAGEERR ' + name + ': ' + e.message));
  await p.clock.install({ time: new Date('2026-12-19T07:30:00Z') });
  await p.addInitScript(([m, x]) => { window.__mcpMode = m; Object.assign(window, x); }, [mode, extra]);
  await p.addInitScript(src);
  await p.goto(URL);
  await wait(p, 1500);
  return p;
}
const shot = (p, n, full) => p.screenshot({ path: `${D}/${n}.png`, fullPage: !!full });
const card = (p, id) => p.evaluate(id => { const c = document.querySelector(`.card[data-id="${id}"]`); if (!c) return null; const r = c.querySelector('.rc.sk'); return { sk: r ? r.innerText.replace(/\s+/g, ' ').trim() : '', cls: r ? r.className : '', text: !!c.querySelector('[data-act="text"]'), go: !!c.querySelector('[data-act="skstart"]') }; }, id);
const calls = p => p.evaluate(t => window.__calls.filter(c => c[2] && c[2].trigger_id === t).length, SK);
const toastTxt = p => p.evaluate(() => { const t = document.querySelector('#toast'); return t ? t.innerText.replace(/\s+/g, ' ').trim() : ''; });
const tab = async (p, t) => { await p.click(`[data-tab="${t}"]`); await wait(p, 400); };

(async () => {
  const b = await chromium.launch();

  // S: Karten, Text-Ansicht, Kopieren, Neu schreiben, Agent-Panel
  {
    const p = await open(b, 'S', 1280, 900, 'ok', { __skMs: 2500 });
    await tab(p, 'freigegeben');
    let c1 = await card(p, 'n20261218-01'), c5 = await card(p, 'n20261218-05');
    ok(c1 && /SKRIPT/.test(c1.sk) && /Text fertig/.test(c1.sk) && /≈ 72 s/.test(c1.sk) && /Mit der Abnehmspritze/.test(c1.sk) && c1.text, 'S1 Karte mit Text: ' + (c1 && c1.sk));
    ok(c5 && /Wartet auf Sprechertext · kommt spätestens nachts/.test(c5.sk) && c5.go && /wait/.test(c5.cls), 'S2 Karte wartet: ' + (c5 && c5.sk));
    const c2 = await card(p, 'n20261218-02');
    ok(c2 && c2.sk === '', 'S2b Thema ohne Dossier: keine Skript-Zeile');
    await p.evaluate(() => document.querySelector('.card[data-id="n20261218-01"]').scrollIntoView({ block: 'start' }));
    await shot(p, 's_desk_cards');
    // Text-Ansicht
    await p.click('.card[data-id="n20261218-01"] [data-act="text"]'); await wait(p, 900);
    const pv = await p.evaluate(() => { const pn = document.querySelector('#pn'); return { wide: pn.classList.contains('wide'), t: pn.innerText, mk: pn.querySelectorAll('li.mk').length, em: pn.querySelectorAll('.zl em').length, li: pn.querySelectorAll('.zl li').length, sz: pn.querySelectorAll('.sz').length, q: pn.querySelectorAll('.ql li').length, h: (pn.querySelector('#pnH') || {}).textContent }; });
    ok(pv.wide && /SPRECHERTEXT/.test(pv.t) && pv.h === 'Abnehmspritze: Was Krafttraining für deine Muskeln tut', 'S3 Panel breit, Titel: ' + pv.h);
    ok(pv.li === 16 && pv.sz === 7 && pv.mk === 1 && pv.em >= 10 && pv.q === 4, `S3 Inhalt: ${pv.li} Zeilen, ${pv.sz} Szenen, ${pv.mk} Merke, ${pv.em} Betonungen, ${pv.q} Quellen`);
    ok(/AUF DEM BILD: Magermasse ≠ Muskel/.test(pv.t) && /Vorsicht beim Texten/.test(pv.t) && /Aussprache/.test(pv.t) && /#abnehmspritze/.test(pv.t) && /≈ 72 S/.test(pv.t), 'S3 Abschnitte da');
    ok(!/\*/.test(pv.t), 'S3 keine Sternchen sichtbar');
    await shot(p, 's_desk_text1');
    await p.evaluate(() => { document.querySelector('#pn').scrollTop = 900; }); await wait(p, 300);
    await shot(p, 's_desk_text2');
    await p.evaluate(() => { document.querySelector('#pn').scrollTop = 99999; }); await wait(p, 300);
    await shot(p, 's_desk_text3');
    // Kopieren
    await p.click('[data-p="cp-json"]'); await wait(p, 400);
    let clip = await p.evaluate(() => navigator.clipboard.readText());
    let js = null; try { js = JSON.parse(clip); } catch (e) { }
    ok(js && js.length === 16 && Object.keys(js[0]).join(',') === 'id,scene,text' && js.find(z => z.id === 'f1').hold === 1.6 && Object.keys(js.find(z => z.id === 'f1')).join(',') === 'id,scene,hold,text' && /\*nicht nur\*/.test(js[0].text), 'S4 script.json: ' + clip.split('\n').slice(0, 2).join(' '));
    ok(clip.split('\n').length === 18, 'S4 eine Zeile pro Eintrag');
    ok(/Kopiert/.test(await toastTxt(p)), 'S4 Meldung: ' + await toastTxt(p));
    await p.click('[data-p="cp-text"]'); await wait(p, 400);
    clip = await p.evaluate(() => navigator.clipboard.readText());
    ok(!/\*/.test(clip) && clip.split('\n\n').length === 7 && clip.startsWith('Mit der Abnehmspritze verlierst du nicht nur Fett.'), 'S5 Text: ' + clip.slice(0, 60) + ' … Absätze ' + clip.split('\n\n').length);
    await p.click('[data-p="cp-desc"]'); await wait(p, 400);
    clip = await p.evaluate(() => navigator.clipboard.readText());
    ok(/kein Arztersatz\.\n\n#abnehmspritze #krafttraining/.test(clip), 'S6 Beschreibung mit Tags');
    // Neu schreiben
    await p.fill('#tx-wunsch', 'Kürzer und mehr zum Mechanismus');
    await p.click('[data-p="neutext"]'); await wait(p, 700);
    let st = await p.evaluate(() => window.__store.get('skripte/n20261218-01'));
    const ctl = await p.evaluate(() => window.__store.get('steuerung/skript'));
    ok(st.stand === 'wunsch' && st.wunsch === 'Kürzer und mehr zum Mechanismus' && !!st.gewuenscht, 'S7 Wunsch gespeichert: ' + JSON.stringify({ stand: st.stand, wunsch: st.wunsch }));
    ok(await calls(p) === 1 && ctl && ctl.anlass === 'wunsch' && ctl.angestossen, 'S7 Skript gestartet: calls ' + await calls(p) + ', ' + JSON.stringify(ctl));
    ok(/Neuer Text angefragt\. Skript legt gleich los\./.test(await toastTxt(p)), 'S7 Meldung: ' + await toastTxt(p));
    let pt = await p.evaluate(() => document.querySelector('#pn').innerText);
    ok(/ANGEFRAGT/.test(pt) && !/Neu schreiben lassen/.test(pt), 'S8 Panel zeigt Anfrage, kein zweites Formular');
    await shot(p, 's_desk_wunsch');
    await wait(p, 1500);
    pt = await p.evaluate(() => document.querySelector('#pn').innerText);
    await wait(p, 3000);
    pt = await p.evaluate(() => document.querySelector('#pn').innerText);
    st = await p.evaluate(() => window.__store.get('skripte/n20261218-01'));
    ok(st.stand === 'fertig' && /Neu geschrieben: Neu geschrieben nach deinem Wunsch: Kürzer/.test(pt) && /Neu schreiben lassen/.test(pt), 'S9 neue Fassung erscheint im offenen Panel: ' + (pt.match(/Neu geschrieben:[^\n]*/) || [''])[0]);
    await p.evaluate(() => { document.querySelector('#pn').scrollTop = 0; }); await wait(p, 200);
    await shot(p, 's_desk_neu');
    await p.click('[data-p="to-dossier"]'); await wait(p, 900);
    pt = await p.evaluate(() => document.querySelector('#pn').innerText);
    ok(/DOSSIER/i.test(pt) && /Faktencheck|Befunde|Kernbotschaft/i.test(pt), 'S10 Sprung zum Dossier');
    await p.keyboard.press('Escape'); await wait(p, 400);
    // Agent-Panel nach dem Lauf: alles geschrieben, kein Knopf
    await p.click('.st[data-ag="skript"]'); await wait(p, 700);
    pt = await p.evaluate(() => document.querySelector('#pn').innerText);
    ok(/Texte\s*\n?\s*2/.test(pt) && /0 Themen/.test(pt) && !/Jetzt schreiben/.test(pt), 'S11 Agent-Panel nach dem Lauf: 2 Texte, leere Warteschlange, kein Knopf');
    await p.close();
  }

  // R: Start über das Agent-Panel, Sperre, Lauf, fertig
  {
    const p = await open(b, 'R', 1280, 900, 'ok', { __skMs: 2500 });
    await tab(p, 'freigegeben');
    await p.click('.st[data-ag="skript"]'); await wait(p, 700);
    let pt = await p.evaluate(() => document.querySelector('#pn').innerText);
    ok(/Texte\s*\n?\s*1/.test(pt) && /Jetzt schreiben \(1\)/.test(pt) && /direkt nach jedem Lauf von Fakten/.test(pt), 'R1 Agent-Panel: ' + (pt.match(/Jetzt schreiben \(\d+\)/) || ['kein Knopf'])[0]);
    await shot(p, 's_desk_agent');
    await p.click('[data-p="skstart"]'); await wait(p, 800);
    ok(await calls(p) === 1 && /Skript ist gestartet/.test(await toastTxt(p)), 'R2 Knopf startet Skript: calls ' + await calls(p) + ', ' + await toastTxt(p));
    let c5 = await card(p, 'n20261218-05');
    ok(c5 && /Skript startet gleich/.test(c5.sk) && !c5.go, 'R3 Karte nach Start: ' + c5.sk);
    // Sperre gegen Doppelstart
    const r2 = await p.evaluate(() => window.__fireSkript('test'));
    ok(r2 === 'gerade' && await calls(p) === 1, 'R4 Sperre: ' + r2);
    await wait(p, 1400);
    c5 = await card(p, 'n20261218-05');
    ok(c5 && /schreibt gerade|Skript startet gleich|kommt gleich/.test(c5.sk), 'R5 während des Laufs: ' + c5.sk);
    const r3 = await p.evaluate(() => window.__fireSkript('test'));
    ok(r3 === 'laeuft', 'R5 Start während Lauf: ' + r3);
    await shot(p, 's_desk_run');
    await wait(p, 3000);
    c5 = await card(p, 'n20261218-05');
    ok(c5 && /Text fertig/.test(c5.sk) && c5.text, 'R6 nach dem Lauf: ' + c5.sk);
    // Suche findet Hook
    await p.fill('#q', 'Hanteln'); await wait(p, 500);
    const ids = await p.evaluate(() => [...document.querySelectorAll('.card')].map(c => c.dataset.id));
    ok(ids.includes('n20261218-01'), 'R7 Suche nach Hook-Wort: ' + ids.join(','));
    await p.close();
  }

  // T: Fakten hat Skript eine Anfrage hinterlassen → Seite startet Skript einmal
  {
    const p = await open(b, 'T', 1280, 900, 'ok', { __skAnfrage: '2026-12-19T07:20:00.000Z', __skMs: 2000 });
    await wait(p, 800);
    ok(await calls(p) === 1, 'T1 Seite startet Skript nach Fakten-Anfrage: calls ' + await calls(p));
    const tt = await toastTxt(p);
    ok(/Fakten ist fertig\. Skript schreibt jetzt die Texte\./.test(tt), 'T1 Meldung: ' + tt);
    await wait(p, 5000);
    await p.evaluate(() => window.__renderAll()); await wait(p, 500);
    ok(await calls(p) === 1, 'T2 kein zweiter Start: calls ' + await calls(p));
    await p.close();
  }
  {
    const p = await open(b, 'T3', 1280, 900, 'ok', { __skAnfrage: '2026-12-18T12:00:00.000Z' });
    await wait(p, 800);
    ok(await calls(p) === 0, 'T3 alte Anfrage (> 12 h) startet nichts');
    await p.close();
  }
  {
    // Anfrage, aber Skript lief danach schon: nichts tun
    const p = await open(b, 'T4', 1280, 900, 'ok', { __skAnfrage: '2026-12-19T04:00:00.000Z' });
    await wait(p, 800);
    ok(await calls(p) === 0, 'T4 Skript lief nach der Anfrage schon: calls ' + await calls(p));
    await p.close();
  }

  // U: Zustimmung nötig, dann ok
  {
    const p = await open(b, 'U', 1280, 900, 'consent-once');
    await tab(p, 'freigegeben');
    await p.click('.card[data-id="n20261218-05"] [data-act="skstart"]'); await wait(p, 900);
    const tt = await toastTxt(p), st = await p.evaluate(() => window.__store.get('steuerung/skript'));
    const c5 = await card(p, 'n20261218-05');
    ok(/Erlaubnis/.test(tt) && st && st.angestossen === null && c5.go, 'U1 Erlaubnis: ' + tt + ' | ' + JSON.stringify(st));
    const dis = await p.evaluate(() => { const b = document.querySelector('.card[data-id="n20261218-05"] [data-act="skstart"]'); return b && b.disabled; });
    ok(dis === false, 'U1 Knopf wieder frei');
    await p.click('.card[data-id="n20261218-05"] [data-act="skstart"]'); await wait(p, 900);
    ok(await calls(p) === 2 && /Skript ist gestartet/.test(await toastTxt(p)), 'U2 zweiter Versuch klappt');
    await p.close();
  }

  // V: kein mcp (geteilte Ansicht): keine Start-Knöpfe
  {
    const p = await open(b, 'V', 1280, 900, 'none');
    await tab(p, 'freigegeben');
    const c5 = await card(p, 'n20261218-05');
    ok(c5 && !c5.go && /Wartet auf Sprechertext/.test(c5.sk), 'V1 kein Knopf: ' + c5.sk);
    await p.click('.card[data-id="n20261218-01"] [data-act="text"]'); await wait(p, 800);
    const pt = await p.evaluate(() => document.querySelector('#pn').innerText);
    ok(/Neu schreiben lassen/.test(pt), 'V2 Neu schreiben bleibt (läuft dann nachts)');
    await p.close();
  }

  // W: Zustände laeuft und fehler
  {
    const p = await open(b, 'W', 1280, 900, 'ok', { __skPut: { 'agenten/skript': { zustand: 'sucht', gestartet: '2026-12-19T07:25:00.000Z' }, 'skripte/n20261218-05': { thema: 'n20261218-05', titel: 'Ferritin', stand: 'laeuft', aktualisiert: '2026-12-19T07:26:00.000Z' } } });
    await tab(p, 'freigegeben');
    let c5 = await card(p, 'n20261218-05');
    ok(c5 && /schreibt gerade/.test(c5.sk) && /run/.test(c5.cls), 'W1 läuft: ' + c5.sk);
    await shot(p, 's_desk_laeuft');
    await p.close();
  }
  {
    const p = await open(b, 'W2', 1280, 900, 'ok', { __skPut: { 'skripte/n20261218-05': { thema: 'n20261218-05', titel: 'Ferritin', stand: 'fehler', hinweis: 'Prüfung fand zu wenige Wörter', aktualisiert: '2026-12-19T07:26:00.000Z' } } });
    await tab(p, 'freigegeben');
    const c5 = await card(p, 'n20261218-05');
    ok(c5 && /Text hat nicht geklappt: Prüfung fand zu wenige Wörter · nächster Versuch im nächsten Lauf/.test(c5.sk) && c5.go && /err/.test(c5.cls), 'W2 Fehler: ' + c5.sk);
    await p.close();
  }
  {
    // Neues Dossier nach dem Text: Hinweis, dass Skript neu schreibt
    const p = await open(b, 'W3', 1280, 900, 'ok', { __skPut: { 'recherchen/n20261218-01': { aktualisiert: '2026-12-19T07:00:00.000Z' } } });
    await tab(p, 'freigegeben');
    const c1 = await card(p, 'n20261218-01');
    ok(c1 && /Neues Dossier · Skript schreibt neu/.test(c1.sk), 'W3 neues Dossier: ' + c1.sk);
    const q = await p.evaluate(() => window.__Q.skript());
    ok(q === 2, 'W3 Warteschlange Skript = 2: ' + q);
    await p.close();
  }
  {
    // Fakten stempelt die Recherche kurz nach dem Dossier: das ist kein neues Dossier
    const p = await open(b, 'W4', 1280, 900, 'ok', { __skPut: { 'recherchen/n20261218-01': { aktualisiert: '2026-12-19T02:58:41.000Z' } } });
    await tab(p, 'freigegeben');
    const c1 = await card(p, 'n20261218-01');
    ok(c1 && /Text fertig/.test(c1.sk) && !/Neues Dossier/.test(c1.sk), 'W4 Recherche-Stempel nach Dossier, vor Text: ' + c1.sk);
    const q = await p.evaluate(() => window.__Q.skript());
    ok(q === 1, 'W4 Warteschlange Skript = 1: ' + q);
    await p.close();
  }

  // X: Telefon
  {
    const p = await open(b, 'X', 390, 844, 'ok', {}, true);
    await tab(p, 'freigegeben');
    await p.evaluate(() => document.querySelector('.card[data-id="n20261218-01"]').scrollIntoView({ block: 'start' }));
    await wait(p, 300);
    await shot(p, 's_phone_card');
    await p.click('.card[data-id="n20261218-01"] [data-act="text"]'); await wait(p, 900);
    await shot(p, 's_phone_text1');
    await p.evaluate(() => { document.querySelector('#pn').scrollTop = 700; }); await wait(p, 300);
    await shot(p, 's_phone_text2');
    await p.evaluate(() => { document.querySelector('#pn').scrollTop = 99999; }); await wait(p, 300);
    await shot(p, 's_phone_text3');
    const ov = await p.evaluate(() => { const pn = document.querySelector('#pn'); return [...pn.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > window.innerWidth + 1).map(e => e.tagName + '.' + e.className).slice(0, 5); });
    ok(ov.length === 0, 'X1 nichts ragt über den Rand: ' + ov.join(' '));
    await p.close();
  }

  await b.close();
  console.log(log.join('\n'));
  console.log('PASS', log.filter(l => l.startsWith('PASS')).length, 'FAIL', log.filter(l => l.startsWith('FAIL')).length, 'ERR', log.filter(l => /^(PAGEERR|CONSOLE)/.test(l)).length);
})();
