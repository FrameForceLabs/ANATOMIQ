// Tests: Produktion, Video-Ansicht, Aufgaben je Agent (Redaktionsseite)
const { chromium } = require('playwright');
const fs = require('fs');
const serve = require('/home/user/raas-video/werkstatt/animation/engine/_server.js');
const D = '/tmp/claude-0/s/174053081317/scratchpad/redaktion';
const src = fs.readFileSync(D + '/mock5.js', 'utf8');
const log = [];
const ok = (c, m) => log.push((c ? 'PASS ' : 'FAIL ') + m);
const wait = (p, ms) => p.waitForTimeout(ms);
const PR = 'trig_01STIMMESTIMME';
let URL = '';

async function open(b, name, w, h, mode, extra = {}, phone = false) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
  const p = await ctx.newPage();
  p.on('console', m => { if (m.type() === 'error' && !/_blob\/voll01/.test(m.text())) log.push('CONSOLE ' + name + ': ' + m.text()); });
  p.on('pageerror', e => log.push('PAGEERR ' + name + ': ' + e.message));
  await p.route('**/_blob/**', r => { const u = r.request().url(); const f = /cover/.test(u) ? D + '/blob/cover.jpg' : D + '/blob/vorschau.mp4'; r.fulfill({ path: f, contentType: /cover/.test(u) ? 'image/jpeg' : 'video/mp4' }); });
  await p.clock.install({ time: new Date('2026-12-19T07:30:00Z') });
  await p.addInitScript(([m, x]) => { window.__mcpMode = m; Object.assign(window, x); }, [mode, extra]);
  await p.addInitScript(src);
  await p.goto(URL);
  await wait(p, 1500);
  return p;
}
const shot = (p, n, full) => p.screenshot({ path: `${D}/${n}.png`, fullPage: !!full });
const vrow = (p, id) => p.evaluate(id => { const c = document.querySelector(`.card[data-id="${id}"]`); if (!c) return null; const r = c.querySelector('.rc.vd'); return { t: r ? r.innerText.replace(/\s+/g, ' ').trim() : '', cls: r ? r.className : '', go: !!(r && r.querySelector('[data-act="prstart"]')), thumb: !!(r && r.querySelector('.vth img')), vbtn: !!c.querySelector('.act [data-act="video"]') }; }, id);
const calls = p => p.evaluate(t => window.__calls.filter(c => c[2] && c[2].trigger_id === t).length, PR);
const toastTxt = p => p.evaluate(() => { const t = document.querySelector('#toast'); return t ? t.innerText.replace(/\s+/g, ' ').trim() : ''; });
const tab = async (p, t) => { await p.click(`[data-tab="${t}"]`); await wait(p, 400); };
const panel = p => p.evaluate(() => { const pn = document.querySelector('#pn'); const sec = {}; pn.querySelectorAll('h3.tlh').forEach(h => { const ul = h.nextElementSibling; sec[h.firstChild.textContent.trim()] = ul && ul.tagName === 'UL' ? [...ul.querySelectorAll('li:not(.out)')].map(li => li.innerText.replace(/\s+/g, ' ').trim()) : []; }); return { t: pn.innerText, sec, hand: (pn.querySelector('.hand') || {}).innerText || '', out: pn.querySelectorAll('.tl li.out').length }; });
const agent = async (p, id) => { await p.click(`#rail [data-ag="${id}"]`); await wait(p, 700); };
const close = async p => { await p.keyboard.press('Escape'); await wait(p, 300); };

(async () => {
  const srv = await serve(D); URL = srv.url + '/index.test.html';
  const b = await chromium.launch();

  // P: Karten, Video-Ansicht, Abnahme
  {
    const p = await open(b, 'P', 1280, 900, 'ok');
    await tab(p, 'freigegeben');
    const v1 = await vrow(p, 'n20261218-01'), v5 = await vrow(p, 'n20261218-05'), v2 = await vrow(p, 'n20261218-02');
    ok(v1 && /VIDEO/.test(v1.t) && /Video fertig · 72 s/.test(v1.t) && /Bitte ansehen/.test(v1.t) && v1.thumb && v1.vbtn, 'P1 fertiges Video an der Karte: ' + (v1 && v1.t));
    ok(v5 && /Wartet auf Produktion · kommt spätestens nachts/.test(v5.t) && v5.go && /wait/.test(v5.cls), 'P2 wartet auf Produktion: ' + (v5 && v5.t));
    ok(v2 && v2.t === '', 'P2b ohne Text keine Video-Zeile');
    await p.evaluate(() => document.querySelector('.card[data-id="n20261218-01"]').scrollIntoView({ block: 'start' }));
    await shot(p, 'p_desk_cards');
    await p.click('.card[data-id="n20261218-01"] .vth'); await wait(p, 1500);
    const pv = await p.evaluate(() => { const pn = document.querySelector('#pn'), v = pn.querySelector('.vp video'); return { wide: pn.classList.contains('wide'), t: pn.innerText, src: v && v.getAttribute('src'), poster: v && v.getAttribute('poster'), rs: v ? v.readyState : -1, dl: pn.querySelector('[data-p="dl-video"]') ? pn.querySelector('[data-p="dl-video"]').dataset.u : null, a: !!pn.querySelector('a[download]'), h: (pn.querySelector('#pnH') || {}).textContent }; });
    ok(pv.wide && pv.src === '/_blob/vorschau01' && pv.poster === '/_blob/cover01' && pv.rs >= 1, `P3 Player: src ${pv.src}, poster ${pv.poster}, readyState ${pv.rs}`);
    ok(/Dauer\s*72 s/.test(pv.t) && /99,6 % verständlich, schwächste Zeile 96,6 %/.test(pv.t) && /9 Tafeln/.test(pv.t) && /-14 LUFS · Musik: Bibliothek, ace_01.mp3/.test(pv.t) && /18,2 MB/.test(pv.t), 'P3 Details');
    ok(/Für den Kanal/.test(pv.t) && /#abnehmspritze/.test(pv.t) && /0:08 Was Magermasse ist/.test(pv.t) && /Hinweise von Animation/.test(pv.t), 'P3 Kanal-Steckbrief, Kapitel, Hinweise');
    ok(pv.dl === '/_blob/voll01' && /Abnehmen/.test(pv.t) && /Neu produzieren/.test(pv.t) && /Privat/.test(pv.t), 'P3 Knöpfe: Download ' + pv.dl);
    await p.click('#pn [data-p="dl-video"]'); await wait(p, 1500);
    const sv = await p.evaluate(() => window.__saved || null);
    ok(!pv.a && sv && sv.filename === 'datenblatt-n20261218-01.mp4' && sv.size > 1000 && sv.type === 'video/mp4', 'P3c Download über die Fähigkeit: ' + JSON.stringify(sv));
    await shot(p, 'p_desk_video');
    // Wiedergabe läuft weiter, wenn das Panel neu zeichnet
    await p.evaluate(() => { const v = document.querySelector('.vp video'); v.muted = true; return v.play(); }).catch(() => { });
    await wait(p, 600);
    const v0 = await p.evaluate(() => document.querySelector('.vp video'));
    await p.evaluate(async () => { const db = await window.claude.use('db'); await db.doc('produktion/n20261218-01').update({ hinweis: 'Testhinweis' }); });
    await wait(p, 400);
    const pl = await p.evaluate(() => { const v = document.querySelector('.vp video'); return { paused: v.paused, t: v.currentTime, hw: /Testhinweis/.test(document.querySelector('#pn').innerText) }; });
    ok(pl.hw && !pl.paused && pl.t > 0.3, `P3b Neuzeichnen unterbricht das Video nicht: paused ${pl.paused}, t ${pl.t.toFixed(2)}`);
    await p.click('[data-p="cp-kanal"]'); await wait(p, 400);
    const clip = await p.evaluate(() => navigator.clipboard.readText());
    ok(/^Mit der Abnehmspritze/.test(clip) && /#abnehmspritze #krafttraining/.test(clip), 'P4 Beschreibung kopiert');
    await p.click('[data-p="abnehmen"]'); await wait(p, 600);
    const ab = await p.evaluate(() => ({ pr: window.__store.get('produktion/n20261218-01'), th: window.__store.get('themen/n20261218-01') }));
    ok(ab.pr.abgenommen && ab.th.status === 'produziert', 'P5 Abnahme gespeichert: ' + ab.th.status);
    ok(/Abgenommen/.test(await toastTxt(p)), 'P5 Meldung: ' + await toastTxt(p));
    const pv2 = await p.evaluate(() => document.querySelector('#pn').innerText);
    ok(/ABGENOMMEN/.test(pv2) && !/\bAbnehmen\b/.test(pv2.replace('ABGENOMMEN', '')), 'P5 Panel zeigt Abnahme, kein Knopf mehr');
    await close(p);
    await tab(p, 'produziert');
    const v1b = await vrow(p, 'n20261218-01');
    ok(v1b && /ABGENOMMEN/.test(v1b.t), 'P5 Karte unter Produziert: ' + (v1b && v1b.t));
    await p.context().close();
  }

  // Q: Aufgaben je Agent + Kette läuft (Knopf an der Karte)
  {
    const p = await open(b, 'Q', 1280, 900, 'ok', { __prMs: 5000 });
    await agent(p, 'stimme');
    let a = await panel(p);
    ok(a.sec['In Arbeit'] && a.sec['In Arbeit'].length === 0 && a.sec['Als Nächstes'].length === 1 && /Ferritin: Warum Sportler leere Speicher haben/.test(a.sec['Als Nächstes'][0]) && a.sec['Erledigt'].length === 1 && /vertont, 72 s · 100 % verständlich/.test(a.sec['Erledigt'][0]), 'Q1 Stimme: ' + JSON.stringify(a.sec));
    ok(/Jetzt produzieren \(1\)/.test(a.t), 'Q1 Knopf im Panel');
    await shot(p, 'q_desk_stimme');
    await close(p);
    await tab(p, 'freigegeben');
    await p.click('.card[data-id="n20261218-05"] [data-act="prstart"]'); await wait(p, 800);
    const w = await p.evaluate(() => window.__store.get('produktion/n20261218-05'));
    ok(w && w.stand === 'wunsch' && (await calls(p)) === 1, 'Q2 Wunsch + Start: ' + JSON.stringify(w));
    ok(/Die Produktion ist gestartet/.test(await toastTxt(p)), 'Q2 Meldung: ' + await toastTxt(p));
    await wait(p, 1200);
    let v5 = await vrow(p, 'n20261218-05');
    ok(/Stimme spricht gerade/.test(v5.t) && /run/.test(v5.cls), 'Q3 Karte zeigt Kette: ' + v5.t);
    await p.evaluate(() => document.querySelector('.card[data-id="n20261218-05"]').scrollIntoView({ block: 'center' }));
    await shot(p, 'q_desk_card_run');
    await agent(p, 'stimme');
    a = await panel(p);
    ok(a.sec['In Arbeit'].length === 1 && /spricht gerade/.test(a.sec['In Arbeit'][0]) && a.sec['Als Nächstes'].length === 0, 'Q4 Stimme arbeitet: ' + JSON.stringify(a.sec['In Arbeit']));
    await shot(p, 'q_desk_stimme_run');
    await wait(p, 3500);
    a = await panel(p);
    ok(a.out === 1 || /ist fertig und geht weiter an Animation/.test(a.hand), 'Q5 Übergabe sichtbar: out ' + a.out + ', ' + a.hand);
    ok(/ist fertig und geht weiter an Animation/.test(a.hand), 'Q5 Banner: ' + a.hand);
    await shot(p, 'q_desk_stimme_hand');
    await wait(p, 1600);
    a = await panel(p);
    ok(a.sec['In Arbeit'].length === 0 && a.out === 0 && a.sec['Erledigt'].some(x => /Ferritin/.test(x) && /vertont, 70 s · 99 % verständlich/.test(x)), 'Q6 danach erledigt: ' + JSON.stringify(a.sec['Erledigt']));
    await close(p);
    await agent(p, 'animation');
    a = await panel(p);
    ok(a.sec['In Arbeit'].length === 1 && /Ferritin/.test(a.sec['In Arbeit'][0]) && /zeichnet gerade/.test(a.sec['In Arbeit'][0]), 'Q7 Animation arbeitet: ' + JSON.stringify(a.sec['In Arbeit']));
    await close(p);
    await agent(p, 'mix');
    a = await panel(p);
    ok(a.sec['Als Nächstes'].length === 1 && /Animation ist dran, danach Mix/.test(a.sec['Als Nächstes'][0]), 'Q8 Mix wartet: ' + JSON.stringify(a.sec['Als Nächstes']));
    await wait(p, 6500);
    a = await panel(p);
    ok(a.sec['Erledigt'].some(x => /Ferritin/.test(x) && /Video fertig, 70 s/.test(x)) && a.sec['In Arbeit'].length === 0, 'Q9 Mix fertig: ' + JSON.stringify(a.sec['Erledigt']));
    await shot(p, 'q_desk_mix_done');
    // Sprung in die Video-Ansicht
    await p.click('#pn button.tk[data-id="n20261218-05"]'); await wait(p, 900);
    const hv = await p.evaluate(() => (document.querySelector('#pnH') || {}).textContent);
    ok(/Ferritin/.test(hv), 'Q10 Sprung aus der Liste ins Video: ' + hv);
    await close(p);
    v5 = await vrow(p, 'n20261218-05');
    ok(/Video fertig · 70 s/.test(v5.t), 'Q11 Karte danach: ' + v5.t);
    const log2 = await p.evaluate(() => document.querySelector('#log').innerText);
    ok(/Produktion/.test(log2) && /1 Video fertig/.test(log2), 'Q12 Protokoll zeigt Lauf');
    // Andere Agenten
    await agent(p, 'fakten');
    a = await panel(p);
    ok(a.sec['Erledigt'] && a.sec['Erledigt'].some(x => /Dossier gemischt/.test(x)) && a.sec['In Arbeit'] !== undefined && a.sec['Als Nächstes'] !== undefined, 'Q13 Fakten: ' + JSON.stringify(a.sec));
    await close(p);
    await agent(p, 'skript');
    a = await panel(p);
    ok(a.sec['Erledigt'] && a.sec['Erledigt'].some(x => /Text ≈ 72 s/.test(x)), 'Q14 Skript: ' + JSON.stringify(a.sec['Erledigt']));
    await close(p);
    await agent(p, 'scout');
    a = await panel(p);
    ok(a.sec['Erledigt'] && a.sec['Erledigt'].length >= 8 && /vorgeschlagen/.test(a.sec['Erledigt'][0]), 'Q15 Scout: ' + (a.sec['Erledigt'] || []).length);
    await close(p);
    await agent(p, 'du');
    a = await panel(p);
    ok(a.sec['Wartet auf dich'] && a.sec['Erledigt'] && !a.sec['In Arbeit'], 'Q16 Du: ' + JSON.stringify(Object.keys(a.sec)));
    await shot(p, 'q_desk_du');
    await close(p);
    await agent(p, 'pruefer');
    a = await panel(p);
    ok(Object.keys(a.sec).length === 0, 'Q17 geplanter Agent ohne Listen');
    await close(p);
    await p.context().close();
  }

  // R: Sperre, alte Sperre, Fehler
  {
    const t5h = '2026-12-19T02:20:00.000Z', t1h = '2026-12-19T06:40:00.000Z';
    let p = await open(b, 'R1', 1280, 900, 'ok', { __prPut: { 'steuerung/produktion': { laeuft: true, gestartet: t1h }, 'produktion/n20261218-05': { thema: 'n20261218-05', stand: 'laeuft', schritt: 'animation', aktualisiert: t1h } } });
    await tab(p, 'freigegeben');
    let v5 = await vrow(p, 'n20261218-05');
    ok(/Animation zeichnet gerade/.test(v5.t) && !v5.go, 'R1 läuft: ' + v5.t);
    await p.context().close();
    p = await open(b, 'R2', 1280, 900, 'ok', { __prPut: { 'steuerung/produktion': { laeuft: true, gestartet: t5h }, 'produktion/n20261218-05': { thema: 'n20261218-05', stand: 'laeuft', schritt: 'animation', aktualisiert: t5h } } });
    await tab(p, 'freigegeben');
    v5 = await vrow(p, 'n20261218-05');
    ok(/Wartet auf Produktion/.test(v5.t) && v5.go, 'R2 alte Sperre (5 h) gilt nicht mehr: ' + v5.t);
    await p.context().close();
    p = await open(b, 'R3', 1280, 900, 'ok', { __prPut: { 'produktion/n20261218-05': { thema: 'n20261218-05', stand: 'fehler', hinweis: 'animation: Render brach ab', aktualisiert: t1h } } });
    await tab(p, 'freigegeben');
    v5 = await vrow(p, 'n20261218-05');
    ok(/Produktion hat nicht geklappt: animation: Render brach ab/.test(v5.t) && v5.go && /err/.test(v5.cls), 'R3 Fehler: ' + v5.t);
    await p.context().close();
    p = await open(b, 'R4', 1280, 900, 'none');
    await tab(p, 'freigegeben');
    v5 = await vrow(p, 'n20261218-05');
    ok(/Wartet auf Produktion · kommt spätestens nachts/.test(v5.t) && !v5.go, 'R4 ohne Verbindung kein Knopf: ' + v5.t);
    await p.context().close();
    p = await open(b, 'R5', 1280, 900, 'ok', { __prPut: { 'skripte/n20261218-01': { aktualisiert: '2026-12-19T07:10:00.000Z' } } });
    await tab(p, 'freigegeben');
    const v1 = await vrow(p, 'n20261218-01');
    ok(/Neuer Text · neues Video kommt spätestens nachts/.test(v1.t), 'R5 neuer Text nach Video: ' + v1.t);
    const q = await p.evaluate(() => window.__Q.stimme());
    ok(q === 2, 'R5 Warteschlange Stimme = 2: ' + q);
    await p.context().close();
  }

  // M: Handy
  {
    const p = await open(b, 'M', 400, 860, 'ok', {}, true);
    await tab(p, 'freigegeben');
    await p.evaluate(() => document.querySelector('.card[data-id="n20261218-01"]').scrollIntoView({ block: 'start' }));
    await shot(p, 'm_cards');
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    ok(sw <= 400, 'M1 keine Querscroll: ' + sw);
    await p.click('.card[data-id="n20261218-01"] .act [data-act="video"]'); await wait(p, 1200);
    await shot(p, 'm_video');
    await close(p);
    await agent(p, 'stimme');
    await shot(p, 'm_stimme');
    const sw2 = await p.evaluate(() => [document.documentElement.scrollWidth, document.querySelector('#pn').scrollWidth, document.querySelector('#pn').clientWidth]);
    ok(sw2[0] <= 400 && sw2[1] <= sw2[2] + 1, 'M2 Panel passt: ' + sw2.join('/'));
    await p.context().close();
  }

  await b.close(); srv.close();
  const f = log.filter(l => !l.startsWith('PASS')).length;
  console.log(log.join('\n'));
  console.log(`PASS ${log.filter(l => l.startsWith('PASS')).length} FAIL ${log.filter(l => l.startsWith('FAIL')).length} ERR ${log.filter(l => /^(CONSOLE|PAGEERR)/.test(l)).length}`);
})();
