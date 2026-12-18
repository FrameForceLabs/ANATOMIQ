# Erweitert die Redaktionsseite um: Produktion (Stimme → Animation → Mix), Video-Ansicht, Aufgabenlisten je Agent.
import sys
P = sys.argv[1]
s = open(P, encoding="utf-8").read()

def rep(old, new, n=1):
    global s
    c = s.count(old)
    assert c == n, (c, old[:90])
    s = s.replace(old, new)

# ---------- Suche-Text ----------
rep('Direkt danach schreibt ein Skript-Agent daraus sprechfertige Videotexte. ',
    'Direkt danach schreibt ein Skript-Agent daraus sprechfertige Videotexte; die Agenten Stimme, Animation und Mix machen daraus ein Video, das man hier privat ansieht und abnimmt. Ein Klick auf einen Agenten zeigt seine Aufgaben: in Arbeit, als Nächstes, erledigt. ')

# ---------- CSS ----------
CSS = r'''
.rc.vd{background:#1d1530;border-color:#4b3577;color:#eadcff}.rc.vd .rcb{background:#c86bfa;color:#16061f}
.rc.vd.wait{background:#1b1e25;border-color:#3a404c;color:var(--mute)}.rc.vd.wait .rcb{background:#3a404c;color:var(--ink)}
.rc.vd.err{background:#2a1618;border-color:#6b2a2f;color:#ffd5d5}.rc.vd.err .rcb{background:var(--red);color:#1a0606}
.rc.vd.run{border-style:dashed}.rc.vd.run .rcb{animation:blk 1s steps(2,jump-none) infinite}
.ps{display:flex;flex-wrap:wrap;gap:4px;margin:0;padding:0;list-style:none}
.ps li{font:700 11px var(--px);padding:2px 7px;background:#2a2340;color:#a99cc6}
.ps li.ok{background:#3b2a5a;color:#e5d4ff}.ps li.ok::before{content:"✓ "}
.ps li.on{background:#c86bfa;color:#16061f}
.vth{position:relative;width:54px;height:96px;padding:0;border:2px solid #6d4fa3;background:#0d0b12;cursor:pointer;flex:none;display:grid;place-items:center;overflow:hidden}
.vth img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vth i{position:relative;width:30px;height:30px;border-radius:50%;background:rgba(0,0,0,.62);display:grid;place-items:center;color:#fff}
.vth svg{width:14px;height:14px}
.vth:focus-visible,.tk:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.b.vd-b{background:#241736;border-color:#c86bfa;color:#f1e4ff}
a.b{text-decoration:none}
.ab2{font:700 12px var(--px);background:#4ee08a;color:#06150c;padding:1px 7px}
.dz-k.vd-k .lb{background:#c86bfa;color:#16061f}
.pn .vh{font:900 24px/1.2 var(--fn);color:var(--ink);margin:8px 48px 4px 0}
.vp{margin:12px auto 0;width:min(100%,calc(62vh * 9 / 16));aspect-ratio:9/16;background:#000;border:2px solid var(--line)}
.vp video{width:100%;height:100%;display:block;background:#000}
.kv{margin:18px 0 0;border-top:2px solid var(--line);padding-top:4px}
.kv h3{margin:12px 0 8px;font:700 15px var(--px);color:var(--gold)}
.kv p{margin:0 0 8px}
.kv .kap{margin:0 0 10px;padding-left:20px;font-size:15px}
.tlw{margin:4px 0 0}
.tlh{display:flex;align-items:center;gap:8px;margin:18px 0 8px;font:700 14px var(--px);color:var(--gold)}
.tlh span{font:700 12px var(--px);background:var(--pan2);color:var(--ink);padding:1px 7px}
.tl{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.tk{width:100%;text-align:left;display:grid;gap:2px;background:#1f2329;border:2px solid #2c313a;padding:8px 10px;color:var(--ink);font:inherit}
button.tk{cursor:pointer}button.tk:hover{border-color:#5a6372}
.tk b{font-weight:800;font-size:15px;line-height:1.3;overflow-wrap:anywhere}
.tk span{font-size:13.5px;color:var(--mute)}
.tl.a .tk{border-color:var(--ac);box-shadow:inset 5px 0 0 var(--ac)}
.tl.a li:not(.out) .tk span::after{content:"";animation:dots 1.4s steps(1,end) infinite}
.tl .out .tk{animation:tout 1.4s ease forwards}
@keyframes tout{55%{transform:translateX(0);opacity:1}to{transform:translateX(80px);opacity:0}}
.tl .neu .tk{animation:tin 2s ease}
@keyframes tin{from{background:#183323;border-color:var(--green)}}
.tl .more{color:var(--mute);font-size:14px;padding-left:4px}
.tl0{margin:0;color:var(--mute);font-size:14px}
.hand{margin:12px 0 0;display:flex;align-items:center;gap:8px;font-weight:800;color:#c8f5d8;background:#10261b;border:2px solid #2a6b45;padding:6px 10px;animation:hand 4.5s ease forwards}
.hand svg{width:18px;height:18px;flex:none}
@keyframes hand{0%{transform:translateX(-14px);opacity:0}10%{transform:none;opacity:1}85%{opacity:1}to{opacity:0}}
'''
rep('</style>', CSS + '</style>')

# ---------- Zustand ----------
rep("ctl: new Map(), skr: new Map(), txt: new Map(), tk: '', tw: '' };",
    "ctl: new Map(), skr: new Map(), txt: new Map(), tk: '', tw: '', prod: new Map(), vid: new Map(), vk: '', tlK: '', tlA: null, tlOut: new Map(), hand: null };")

# ---------- Produktion: Logik ----------
PROD = r'''
// ---------- Produktion: Stimme → Animation → Mix ----------
const prodOf = id => S.prod.get(id) || null;
const prA = () => S.ag.get('stimme');
const PR_MS = 4 * 3600e3, STEP = ['stimme', 'animation', 'mix'], STEPN = ['Stimme', 'Animation', 'Mix'], STEPV = ['spricht', 'zeichnet', 'mischt'];
const prOn = () => { const a = prA(); return !!(a && a.status === 'aktiv' && /^trig_[A-Za-z0-9]{8,}$/.test(String(a.trigger || ''))); };
const prRun = () => { const c = S.ctl.get('produktion') || {}; if (!c.laeuft) return false; const g = Date.parse(c.gestartet || ''); return !!g && Date.now() - g < PR_MS; };
const prFertig = p => !!(p && p.stand === 'fertig' && (p.vorschau || p.vorschau_id));
const prAlt = (p, k) => !!(prFertig(p) && k && k.aktualisiert && p.text && String(k.aktualisiert) > String(p.text));
const stepOf = p => p && p.stand === 'laeuft' ? (STEP.includes(p.schritt) ? p.schritt : 'stimme') : '';
const prLive = p => !!(p && p.stand === 'laeuft' && prRun());
const blobUrl = (u, id) => (typeof u === 'string' && (/^https:\/\/\S+$/i.test(u) || /^\/_blob\/[A-Za-z0-9._~-]+$/.test(u))) ? u : (typeof id === 'string' && /^[A-Za-z0-9._~-]{6,200}$/.test(id)) ? '/_blob/' + id : '';
function needsProd(id, t) {
  if (t.status !== 'freigegeben') return false;
  const k = skrOf(id); if (!k || k.stand !== 'fertig' || !(+k.dauer > 0)) return false;
  const p = prodOf(id); if (!p) return true;
  if (p.stand === 'wunsch' || p.stand === 'fehler') return true;
  if (p.stand === 'laeuft') return !prRun();
  return prAlt(p, k);
}
const prAt = (stp) => [...S.prod.entries()].filter(([, p]) => prLive(p) && stepOf(p) === stp);
QUEUE.stimme = () => { let n = 0; for (const [id, t] of themen()) if (needsProd(id, t) && !prLive(prodOf(id))) n++; return n; };
QUEUE.animation = () => prAt('stimme').length;
QUEUE.mix = () => prAt('animation').length;

// ---------- Aufgaben je Agent ----------
const NEXT = { scout: 'du', du: 'fakten', fakten: 'skript', skript: 'stimme', stimme: 'animation', animation: 'mix' };
const nextName = aid => aid === 'mix' ? 'dich zur Abnahme' : ((S.ag.get(NEXT[aid]) || {}).name || NEXT[aid] || 'den nächsten Agenten');
const vTitle = (id, x) => { const t = themen().get(id) || {}, k = skrOf(id) || {}; return txt((x && x.titel) || k.videotitel || t.titel || id, 90); };
const desc = (a, b) => String(b.t || '').localeCompare(String(a.t || ''));
function tasksOf(aid) {
  const T = themen(), A = [], N = [], E = [], ag = S.ag.get(aid);
  if (!ag) return null;
  if (aid === 'scout') {
    if (ag.zustand === 'sucht') A.push({ id: 'scout-lauf', ti: 'Sucht neue Themen', m: 'gestartet ' + when(ag.gestartet) });
    for (const [id, t] of T) if (!t.von || t.von === 'scout') E.push({ id, ti: txt(t.titel, 90), m: 'vorgeschlagen ' + when(t.erstellt), t: t.erstellt });
  } else if (ag.art === 'mensch') {
    for (const [id, t] of T) if ((t.status || 'neu') === 'neu') N.push({ id, ti: txt(t.titel, 90), m: 'wartet auf Freigabe', t: t.erstellt });
    for (const [id, t] of T) if (t.entschieden && t.status && t.status !== 'neu') E.push({ id, ti: txt(t.titel, 90), m: (STAT[t.status] || t.status) + ' ' + when(t.entschieden), t: t.entschieden });
  } else if (aid === 'fakten') {
    for (const [id, t] of T) {
      const r = recOf(id);
      if (r && r.stand === 'laeuft' && fkRun()) A.push({ id, ti: txt(t.titel, 90), m: 'recherchiert gerade', t: r.aktualisiert });
      else if (needsRec(id, t)) N.push({ id, ti: txt(t.titel, 90), m: r && r.stand === 'wunsch' ? 'neue Recherche angefragt' : waitTxt(), t: t.entschieden || t.erstellt });
      if (r && URT[r.urteil]) E.push({ id, ti: txt(t.titel, 90), m: 'Dossier ' + URT[r.urteil][3] + ' · ' + when(r.aktualisiert), t: r.aktualisiert, o: 'dossier' });
    }
  } else if (aid === 'skript') {
    for (const [id, t] of T) {
      const k = skrOf(id);
      if (k && k.stand === 'laeuft' && skRun()) A.push({ id, ti: vTitle(id), m: 'schreibt gerade', t: k.aktualisiert });
      else if (needsSkr(id, t)) N.push({ id, ti: vTitle(id), m: k && k.stand === 'wunsch' ? 'neuer Text angefragt' : skWaitTxt(), t: (recOf(id) || {}).aktualisiert });
      if (k && +k.dauer > 0) E.push({ id, ti: vTitle(id), m: 'Text ≈ ' + Math.round(+k.dauer) + ' s · ' + when(k.aktualisiert), t: k.aktualisiert, o: 'text' });
    }
  } else if (STEP.includes(aid)) {
    const i = STEP.indexOf(aid);
    for (const [id, p] of S.prod) {
      const j = STEP.indexOf(stepOf(p)), live = prLive(p);
      if (live && j === i) A.push({ id, ti: vTitle(id, p), m: STEPV[i] + ' gerade', t: p.aktualisiert });
      if (live && i > 0 && j === i - 1) N.push({ id, ti: vTitle(id, p), m: STEPN[i - 1] + ' ist dran, danach ' + ag.name, t: p.aktualisiert });
      const done = prFertig(p) || (live && j > i) || (aid === 'stimme' && p.stimme && +p.stimme.dauer > 0 && !(live && j === 0));
      if (done) {
        const m = aid === 'stimme' && p.stimme && +p.stimme.dauer > 0 ? `vertont, ${Math.round(+p.stimme.dauer)} s` + (+p.stimme.mittel_asr > 0 ? ` · ${Math.round(+p.stimme.mittel_asr * 100)} % verständlich` : '')
          : aid === 'animation' && +p.tafeln > 0 ? `${Math.round(+p.tafeln)} Tafeln gezeichnet` : aid === 'mix' ? `Video fertig${+p.dauer > 0 ? ', ' + Math.round(+p.dauer) + ' s' : ''}` : 'erledigt';
        E.push({ id, ti: vTitle(id, p), m: m + (p.aktualisiert ? ' · ' + when(p.aktualisiert) : ''), t: p.aktualisiert, o: prFertig(p) ? 'video' : 'text' });
      }
    }
    if (i === 0) for (const [id, t] of T) if (needsProd(id, t) && !prLive(prodOf(id))) { const p = prodOf(id); N.push({ id, ti: vTitle(id, p), m: p && p.stand === 'wunsch' ? 'angefragt · ' + prWaitTxt() : p && p.stand === 'fehler' ? 'neuer Versuch · ' + prWaitTxt() : prWaitTxt(), t: p && p.stand === 'wunsch' ? '9' : (skrOf(id) || {}).aktualisiert }); }
  } else return null;
  A.sort(desc); N.sort(desc); E.sort(desc);
  return { A, N, E };
}
const tlKey = aid => { const L = tasksOf(aid); return L ? JSON.stringify([L.A.map(x => [x.id, x.m]), L.N.map(x => [x.id, x.m]), L.E.slice(0, 8).map(x => [x.id, x.m])]) : ''; };
function tlHTML(aid) {
  const L = tasksOf(aid); if (!L) return '';
  const ag = S.ag.get(aid) || {}, ids = new Set(L.A.map(x => x.id)), prev = S.tlA && S.tlA.aid === aid ? S.tlA : null, nowMs = Date.now();
  if (prev) for (const [id, ti] of prev.m) if (!ids.has(id) && id !== 'scout-lauf') { S.tlOut.set(id, { ti, until: nowMs + 1400 }); if (L.E.some(x => x.id === id)) S.hand = { ti, nx: nextName(aid), until: nowMs + 4500, aid }; }
  for (const [id, o] of S.tlOut) if (o.until < nowMs || ids.has(id)) S.tlOut.delete(id);
  const newDone = prev ? new Set(L.E.filter(x => !prev.e.has(x.id)).map(x => x.id)) : new Set();
  S.tlA = { aid, m: new Map(L.A.map(x => [x.id, x.ti])), e: new Set(L.E.map(x => x.id)) };
  if (S.tlOut.size) setTimeout(() => { if (S.panel && S.panel.kind === 'agent') drawPanel(); }, 1450);
  const item = (x, cls) => { const inner = `<b>${esc(x.ti)}</b><span>${esc(x.m || '')}</span>`; return `<li${cls ? ` class="${cls}"` : ''}>${x.o ? `<button type="button" class="tk" data-p="task" data-o="${x.o}" data-id="${esc(x.id)}">${inner}</button>` : `<div class="tk">${inner}</div>`}</li>`; };
  const mensch = ag.art === 'mensch', h1 = mensch ? 'Wartet auf dich' : 'In Arbeit';
  const outs = [...S.tlOut.entries()].map(([id, o]) => item({ id, ti: o.ti, m: 'fertig → ' + nextName(aid) }, 'out')).join('');
  const sec = (h, arr, cls, empty, max, extra) => `<h3 class="tlh">${h}<span>${arr.length}</span></h3>` + (arr.length || extra ? `<ul class="tl ${cls}">${arr.slice(0, max).map(x => item(x, cls === 'e' && newDone.has(x.id) ? 'neu' : '')).join('')}${extra || ''}${arr.length > max ? `<li class="more">… und ${arr.length - max} weitere</li>` : ''}</ul>` : `<p class="tl0">${empty}</p>`);
  const hand = S.hand && S.hand.aid === aid && S.hand.until > nowMs ? `<p class="hand" role="status" style="animation-delay:-${((nowMs - S.hand.until + 4500) / 1000).toFixed(2)}s">${ICON.ok}„${esc(txt(S.hand.ti, 60))}“ ist fertig und geht weiter an ${esc(S.hand.nx)}.</p>` : '';
  return `<div class="tlw" style="--ac:${col(ag.farbe, '#2ec4b6')}">${hand}`
    + (mensch ? '' : sec(h1, L.A, 'a', 'Gerade nichts in Arbeit.', 20, outs))
    + sec(mensch ? h1 : 'Als Nächstes', L.N, 'n', mensch ? 'Nichts wartet auf dich.' : 'Nichts in der Warteschlange.', 8)
    + sec('Erledigt', L.E, 'e', 'Noch nichts erledigt.', 8) + '</div>';
}
'''
rep("QUEUE.skript = () => { let n = 0; for (const [id, t] of themen()) if (needsSkr(id, t)) n++; return n; };",
    "QUEUE.skript = () => { let n = 0; for (const [id, t] of themen()) if (needsSkr(id, t)) n++; return n; };" + PROD)

# ---------- Protokoll: Läufe der Produktion ----------
rep("for (const r of S.runs) { const a = names[r.agent] || {};",
    "for (const r of S.runs) { const a = names[r.agent] || (r.agent === 'produktion' ? { name: 'Produktion', farbe: '#c86bfa' } : {});")

# ---------- Icons ----------
rep("const ICON = {\n",
    "const ICON = {\n  play: '<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 4.5v15l12.5-7.5Z\" fill=\"currentColor\"/></svg>',\n  dl: '<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3v12M6.5 10 12 15.5 17.5 10M4 20h16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/></svg>',\n")

# ---------- Liste: Produktion an der Karte ----------
rep("_rec: recOf(id), _skr: skrOf(id) }))", "_rec: recOf(id), _skr: skrOf(id), _prod: prodOf(id) }))")

PBOX = r'''
function prKick() {
  const a = prA(), c = S.ctl.get('produktion') || {}, t0 = Date.parse(c.angestossen || '');
  return !!(a && t0 && Date.now() - t0 < LOCK_MS && String(c.g0 ?? '') === String(a.gestartet || ''));
}
function prWaitTxt() {
  if (!prOn()) return 'kommt nachts';
  if (prRun()) return 'kommt nach der laufenden Produktion';
  if (prKick()) return 'Produktion startet gleich';
  if (skRun() || fkRun()) return 'kommt direkt nach Skript';
  return 'kommt spätestens nachts';
}
function prodBox(t) {
  const a = prA(); if (!a || a.status !== 'aktiv') return '';
  const k = t._skr, p = t._prod, L = '<span class="rcb">VIDEO</span>';
  if (!k || !(+k.dauer > 0)) return '';
  const go = prOn() && !prRun() && !prKick() && KS.mcp !== null;
  if (prLive(p)) {
    const i = STEP.indexOf(stepOf(p));
    return `<div class="rc vd run">${L}<ol class="ps" aria-label="Produktion">${STEP.map((s, j) => `<li class="${j < i ? 'ok' : j === i ? 'on' : ''}">${STEPN[j]}</li>`).join('')}</ol><span>${STEPN[i]} ${STEPV[i]} gerade<span class="dots" aria-hidden="true"></span></span></div>`;
  }
  if (prFertig(p)) {
    const cov = blobUrl(p.cover, p.cover_id), alt = prAlt(p, k);
    return `<div class="rc vd"><button type="button" class="vth" data-act="video" aria-label="Video ansehen: ${esc(txt(p.titel || t.titel, 60))}">${cov ? `<img src="${esc(cov)}" alt="" loading="lazy" width="54" height="96">` : ''}<i>${ICON.play}</i></button>${L}<span>Video fertig${+p.dauer > 0 ? ' · ' + Math.round(+p.dauer) + ' s' : ''}</span>${p.abgenommen ? '<span class="ab2">ABGENOMMEN</span>' : '<span class="wn">Bitte ansehen</span>'}${p.hinweis ? `<span class="kx">${esc(txt(p.hinweis, 90))}</span>` : ''}${alt ? `<span class="wn">Neuer Text · neues Video ${esc(prWaitTxt())}</span>` : ''}${p.stand === 'wunsch' ? '<span class="wn">Neue Fassung angefragt</span>' : ''}</div>`;
  }
  if (p && p.stand === 'fehler') return `<div class="rc vd err">${L}<span>Produktion hat nicht geklappt${p.hinweis ? ': ' + esc(txt(p.hinweis, 90)) : ''} · neuer Versuch ${esc(prWaitTxt().replace(/^kommt /, ''))}</span>${go ? '<button class="b sm" type="button" data-act="prstart">Jetzt neu versuchen</button>' : ''}</div>`;
  if (!needsProd(t.id, t)) return '';
  return `<div class="rc vd wait">${L}<span>${p && p.stand === 'wunsch' ? 'Produktion angefragt' : 'Wartet auf Produktion'} · ${esc(prWaitTxt())}</span>${go ? '<button class="b sm" type="button" data-act="prstart">Jetzt produzieren</button>' : ''}</div>`;
}
'''
rep("function card(t, i) {", PBOX + "function card(t, i) {")
rep("${skrBox(t)}\n", "${skrBox(t)}\n${prodBox(t)}\n")
rep("const tx = t._skr && +t._skr.dauer > 0 ? `<button class=\"b tx-b\" data-act=\"text\">${ICON.mic}Text</button>` : '';",
    "const tx = t._skr && +t._skr.dauer > 0 ? `<button class=\"b tx-b\" data-act=\"text\">${ICON.mic}Text</button>` : '';\n  const vd = prFertig(t._prod) ? `<button class=\"b vd-b\" data-act=\"video\">${ICON.play}Video</button>` : '';")
rep('<div class="row act">${dz}${tx}${A}', '<div class="row act">${vd}${dz}${tx}${A}')
rep("const wt = waitTxt() + '|' + skWaitTxt() + '|' + (KS.mcp === null ? 0 : 1);",
    "const wt = waitTxt() + '|' + skWaitTxt() + '|' + prWaitTxt() + '|' + prRun() + '|' + (KS.mcp === null ? 0 : 1);")

# ---------- Klicks auf der Karte ----------
rep("  if (act === 'text') { openPanel('text', id); return; }\n",
    "  if (act === 'text') { openPanel('text', id); return; }\n  if (act === 'video') { openPanel('video', id); return; }\n  if (act === 'prstart') { b.disabled = true; prWunsch(id, 'karte').then(ok => { if (!ok) b.disabled = false; }); return; }\n")

# ---------- Panel: Agent mit Aufgaben, Video ----------
rep("const st = stateOf(a), [lab, lc] = labOf(a, st), runs = S.runs.filter(r => r.agent === P.id).slice(0, 5), qn = a.status === 'aktiv' && QUEUE[P.id] ? QUEUE[P.id]() : null;",
    "const st = stateOf(a), [lab, lc] = labOf(a, st), rid = STEP.includes(P.id) ? 'produktion' : P.id, runs = S.runs.filter(r => r.agent === rid).slice(0, 5), qn = a.status === 'aktiv' && QUEUE[P.id] ? QUEUE[P.id]() : null;\n    S.tlK = tlKey(P.id); if (!again) { S.tlA = null; S.tlOut.clear(); S.hand = null; }")
rep("${P.id === 'fakten' ? kickPanel(qn) : P.id === 'skript' ? skPanel(qn) : ''}",
    "${a.status === 'aktiv' ? tlHTML(P.id) : ''}\n${P.id === 'fakten' ? kickPanel(qn) : P.id === 'skript' ? skPanel(qn) : P.id === 'stimme' ? prPanel(qn) : (P.id === 'animation' || P.id === 'mix') && a.status === 'aktiv' ? '<p class=\"hint\" style=\"margin:14px 0 0\">Arbeitet in einer Kette mit Stimme, Animation und Mix. Gestartet wird sie über Stimme oder direkt nach Skript.</p>' : ''}")
rep("${runs.length ? `<h3 style=\"margin:16px 0 0\">Letzte Läufe</h3>",
    "${runs.length ? `<h3 class=\"tlh\">Letzte Läufe</h3>")

VPANEL = r'''  } else if (P.kind === 'video') {
    const t = themen().get(P.id) || {}, p = prodOf(P.id) || {}, c = S.vid.get(P.id);
    S.vk = JSON.stringify(prodOf(P.id));
    if (!c || c.at !== (p.aktualisiert || '')) loadVideo(P.id);
    const old = again ? pn.querySelector('.vp video') : null;
    pn.innerHTML = X + videoHTML(t, p, c);
    if (old) { const nv = pn.querySelector('.vp video'); if (nv && nv.getAttribute('src') === old.getAttribute('src')) nv.replaceWith(old); }
  }
  if (top) pn.scrollTop = top;'''
rep("  }\n  if (top) pn.scrollTop = top;", VPANEL)
rep("pn.dataset.k = pk; pn.classList.toggle('wide', P.kind === 'dossier' || P.kind === 'text');",
    "pn.dataset.k = pk; pn.classList.toggle('wide', P.kind === 'dossier' || P.kind === 'text' || P.kind === 'video');")

VFUN = r'''
async function loadVideo(id) {
  if (!S.db || loading.has('v:' + id)) return;
  loading.add('v:' + id);
  const at = (prodOf(id) || {}).aktualisiert || '';
  try {
    const s = await S.db.doc('videos/' + id).get();
    const ex = s && (typeof s.exists === 'function' ? s.exists() : s.exists);
    const data = s && ex !== false && typeof s.data === 'function' ? s.data() : null;
    S.vid.set(id, data ? { at, data } : { at, miss: 1 });
  } catch (e) { S.vid.set(id, { at, err: (e && e.code) || 'Fehler' }); }
  loading.delete('v:' + id);
  if (S.panel && S.panel.kind === 'video' && S.panel.id === id) drawPanel();
}
function videoHTML(t, p, c) {
  const d = (c && c.data) || {}, v = blobUrl(p.vorschau || d.vorschau, p.vorschau_id || d.vorschau_id), cov = blobUrl(p.cover || d.cover, p.cover_id || d.cover_id), voll = blobUrl(d.voll || p.voll, d.voll_id || p.voll_id);
  const k = d.kanal && typeof d.kanal === 'object' ? d.kanal : {}, st = d.stimme && typeof d.stimme === 'object' ? d.stimme : (p.stimme || {}), an = d.animation && typeof d.animation === 'object' ? d.animation : {}, mx = d.mix && typeof d.mix === 'object' ? d.mix : {};
  const pct = x => +x > 0 ? (Math.round(+x * 1000) / 10).toLocaleString('de-DE') + ' %' : '';
  const taf = Array.isArray(an.tafeln) ? an.tafeln.length : +p.tafeln || 0;
  const rows = [
    ['Dauer', +p.dauer > 0 ? Math.round(+p.dauer) + ' s' : ''],
    ['Stimme', +st.mittel_asr > 0 ? `${pct(st.mittel_asr)} verständlich, schwächste Zeile ${pct(st.min_asr)}` : ''],
    ['Animation', taf ? `${taf} Tafeln${an.grundfassung || p.grundfassung ? ', nur Grundfassung' : ''}` : ''],
    ['Ton', Number.isFinite(+mx.lufs) && mx.lufs !== null && mx.lufs !== '' ? `${String(mx.lufs).replace('.', ',')} LUFS` + (mx.musik ? ` · Musik: ${String(mx.musik).replace(/^bibliothek:/, 'Bibliothek, ')}` : '') : ''],
    ['Fertig', when(p.aktualisiert)],
    ['Größe', +d.groesse_mb > 0 ? String(d.groesse_mb).replace('.', ',') + ' MB' : '']
  ].filter(r => r[1]);
  const hw = arr(an.hinweise, 6).map(h => `<li>${esc(txt(h, 200))}</li>`).join('');
  const tags = arr(k.tags, 10).map(x => `<span>#${esc(String(x).replace(/^#/, ''))}</span>`).join('');
  const kap = arr(k.chapters, 10).map(x => `<li>${esc(String(Math.floor((+x.t || 0) / 60)) + ':' + String(Math.round(+x.t || 0) % 60).padStart(2, '0'))} ${esc(txt(x.l, 60))}</li>`).join('');
  const frei = (themen().get(S.panel.id) || {}).status === 'freigegeben';
  const name = 'datenblatt-' + String(S.panel.id).replace(/[^a-z0-9-]/gi, '') + '.mp4';
  const info = c && c.err ? `<p class="hint">Details nicht geladen (${esc(c.err)}). <button class="b sm" type="button" data-p="reload-v">Erneut laden</button></p>` : !c ? '<p class="hint" role="status">Details werden geladen …</p>' : '';
  return `<div class="dz-k vd-k"><span class="lb">VIDEO</span>${p.abgenommen ? '<span class="ab2">ABGENOMMEN</span>' : ''}${p.stand === 'laeuft' && prRun() ? '<span class="wn">Neue Fassung in Arbeit</span>' : ''}</div>
<h2 id="pnH" class="vh">${esc(txt(p.titel || k.title || t.titel || 'Video', 140))}</h2>
${v ? `<div class="vp"><video controls playsinline preload="metadata"${cov ? ` poster="${esc(cov)}"` : ''} src="${esc(v)}"></video></div>` : '<p class="hint">Für dieses Thema gibt es noch kein Video.</p>'}
<div class="row" style="margin-top:14px">${frei && !p.abgenommen && v ? `<button class="b ok" type="button" data-p="abnehmen">${ICON.ok}Abnehmen</button>` : ''}${voll ? `<a class="b" href="${esc(voll)}" download="${esc(name)}">${ICON.dl}Herunterladen</a>` : ''}${p.stand !== 'laeuft' || !prRun() ? `<button class="b" type="button" data-p="prneu">${ICON.redo}Neu produzieren</button>` : ''}</div>
${p.hinweis ? `<p class="kern"><b>HINWEIS</b>${esc(txt(p.hinweis, 400))}</p>` : ''}
${rows.length ? `<dl>${rows.map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl>` : ''}
${hw ? `<h3 class="tlh">Hinweise von Animation</h3><ul class="pl">${hw}</ul>` : ''}
${info}
${k.title || k.desc ? `<section class="kv"><h3>Für den Kanal</h3>${k.title ? `<p><b>${esc(txt(k.title, 140))}</b></p>` : ''}${k.desc ? `<p>${esc(txt(k.desc, 900))}</p>` : ''}${kap ? `<ol class="kap">${kap}</ol>` : ''}${tags ? `<div class="tg">${tags}</div>` : ''}<div class="row" style="margin-top:12px"><button class="b" type="button" data-p="cp-kanal">${ICON.copy}Beschreibung kopieren</button></div></section>` : ''}
<p class="hint">Privat: Das Video ist nur auf dieser Seite zu sehen. In den öffentlichen Kanal kommt es erst nach deiner Abnahme. Der Agent Kanal ist noch in Planung; bis dahin stellt Claude abgenommene Videos auf deinen Wunsch ein.</p>`;
}
const PRMSG = { ok: 'Die Produktion ist gestartet. Ein Video braucht etwa 1,5 bis 2 Stunden.', laeuft: 'Die Produktion läuft schon. Dein Video kommt danach dran.', gerade: 'Die Produktion wurde gerade schon gestartet.', aus: 'Starten geht hier nicht. Die Produktion läuft nachts um 05:43 Uhr.', erlaubnis: 'claude.ai braucht einmal deine Erlaubnis. Tippe noch einmal auf den Knopf.', offen: 'Die Antwort kam nicht an. Schau in ein paar Minuten, ob Stimme arbeitet.', fehler: 'Die Produktion konnte nicht starten. Sie läuft nachts um 05:43 Uhr.' };
async function fireProd(anlass) {
  const a = prA(); if (!a || !prOn() || !S.db) return 'aus';
  if (prRun()) return 'laeuft';
  const c = S.ctl.get('produktion') || {}, t0 = Date.parse(c.angestossen || '');
  if (t0 && Date.now() - t0 < LOCK_MS && String(c.g0 ?? '') === String(a.gestartet || '')) return 'gerade';
  const m = await mcpReady(); if (!m) return 'aus';
  const g0 = String(a.gestartet || '');
  try { await S.db.doc('steuerung/produktion').set({ ...c, angestossen: now(), anlass, g0 }); } catch (e) { }
  try { await m.callTool(SRV, 'fire_trigger', { trigger_id: a.trigger }); setTimeout(renderList, LOCK_MS + 1000); return 'ok'; }
  catch (e) {
    const code = (e && e.code) || 'upstream_error';
    const offen = ['server_unavailable', 'cancelled'].includes(code) || (code === 'upstream_error' && !e.retryable);
    if (!offen) S.db.doc('steuerung/produktion').set({ ...(S.ctl.get('produktion') || {}), angestossen: null, anlass: 'fehler: ' + code, g0 }).catch(() => { });
    return offen ? 'offen' : ['approval_required', 'consent_required', 'not_in_manifest'].includes(code) ? 'erlaubnis' : 'fehler';
  }
}
async function prWunsch(id, anlass) {
  const t = themen().get(id) || {}, p = prodOf(id); if (!S.db) { toast('Keine Verbindung zur Datenbank.'); return false; }
  try {
    if (p) await S.db.doc('produktion/' + id).update({ stand: 'wunsch', angefragt: now() });
    else await S.db.doc('produktion/' + id).set({ thema: id, titel: (skrOf(id) || {}).videotitel || t.titel || '', stand: 'wunsch', angefragt: now() });
  } catch (err) { toast('Konnte nicht speichern (' + (err && err.code || 'Fehler') + ').'); return false; }
  const r = await fireProd(anlass);
  toast(r === 'ok' ? PRMSG.ok : r === 'laeuft' ? PRMSG.laeuft : r === 'gerade' ? PRMSG.gerade : r === 'erlaubnis' ? PRMSG.erlaubnis : r === 'offen' ? PRMSG.offen : 'Angefragt. Die Produktion holt das Video im nächsten Lauf, spätestens nachts.');
  renderList(); return true;
}
function prPanel(qn) {
  if (!prOn()) return '';
  const can = KS.mcp !== null && qn > 0 && !prRun() && !prKick();
  const st = KS.mcp === null ? ` Starten geht von hier aus nicht (${esc(KS.why || 'unbekannt')}).` : '';
  return `<p class="hint" style="margin:14px 0 0">Stimme, Animation und Mix arbeiten als Kette. Sie starten direkt nach Skript mit einem Video; nachts um 05:43 Uhr holen sie bis zu zwei liegen gebliebene nach. Ein Video braucht etwa 1,5 bis 2 Stunden.${st}</p>${can ? `<div class="row" style="margin-top:12px"><button class="b ok" type="button" data-p="prstart">Jetzt produzieren (${qn})</button></div>` : ''}`;
}
'''
rep("const qref = q =>", VFUN + "const qref = q =>")

# ---------- Panel-Klicks ----------
PCLICK = r'''  if (b.dataset.p === 'task') { const o = b.dataset.o, id = b.dataset.id; if (id && ['dossier', 'text', 'video'].includes(o)) openPanel(o, id); return; }
  if (b.dataset.p === 'reload-v') { S.vid.delete(S.panel && S.panel.id); drawPanel(); return; }
  if (b.dataset.p === 'prstart') { b.disabled = true; const r = await fireProd('knopf'); closePanel(); toast(PRMSG[r] || PRMSG.fehler); return; }
  if (b.dataset.p === 'prneu') { const id = S.panel && S.panel.id; if (!id) return; b.disabled = true; const ok = await prWunsch(id, 'neu'); if (!ok) b.disabled = false; else drawPanel(); return; }
  if (b.dataset.p === 'abnehmen') {
    const id = S.panel && S.panel.id; if (!S.db || !id) return;
    b.disabled = true;
    try {
      await S.db.doc('produktion/' + id).update({ abgenommen: now() });
      await S.db.doc('themen/' + id).update({ status: 'produziert', entschieden: now() });
      toast('Abgenommen. Das Thema steht jetzt unter „Produziert“.', async () => { await S.db.doc('produktion/' + id).update({ abgenommen: null }); await S.db.doc('themen/' + id).update({ status: 'freigegeben' }); });
    } catch (err) { b.disabled = false; toast('Konnte nicht speichern (' + (err && err.code || 'Fehler') + ').'); }
    return;
  }
  if (b.dataset.p === 'cp-kanal') {
    const c = S.vid.get(S.panel && S.panel.id), k = c && c.data && c.data.kanal; if (!k) return;
    const tags = arr(k.tags, 10);
    const ok = await copyText(String(k.desc || '') + (tags.length ? '\n\n' + tags.map(x => '#' + String(x).replace(/^#/, '')).join(' ') : '')); b.focus();
    toast(ok ? 'Kopiert.' : 'Kopieren ging nicht. Markiere den Text von Hand.');
    return;
  }
'''
rep("  if (b.dataset.p === 'reload-t') {", PCLICK + "  if (b.dataset.p === 'reload-t') {")

# ---------- Live-Aktualisierung der Panels ----------
rep("if (S.panel && S.panel.kind === 'text' && JSON.stringify(skrOf(S.panel.id)) !== S.tk) drawPanel(); snap(); }",
    "if (S.panel && S.panel.kind === 'text' && JSON.stringify(skrOf(S.panel.id)) !== S.tk) drawPanel(); if (S.panel && S.panel.kind === 'video' && JSON.stringify(prodOf(S.panel.id)) !== S.vk) drawPanel(); if (S.panel && S.panel.kind === 'agent' && tlKey(S.panel.id) !== S.tlK) drawPanel(); snap(); }")

# ---------- Daten ----------
rep("const fresh = { a: 0, t1: 0, t2: 0, r: 0, rc: 0, st: 0, sk: 0 };", "const fresh = { a: 0, t1: 0, t2: 0, r: 0, rc: 0, st: 0, sk: 0, pr: 0 };")
rep("  db.collection('laeufe').orderBy('start', 'desc').limit(15)",
    "  db.collection('produktion').onSnapshot(s => { S.prod = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('pr'); later(); }, () => done('pr'));\n  db.collection('laeufe').orderBy('start', 'desc').limit(15)")

# ---------- Export ----------
rep("Recherche: (r => !r ? '' : r.stand === 'laeuft' ? 'läuft' : r.stand === 'fehler' ? 'Fehler' : URT[r.urteil] ? 'Dossier, Evidenz ' + URT[r.urteil][3] : 'angefragt')(recOf(id)),",
    "Recherche: (r => !r ? '' : r.stand === 'laeuft' ? 'läuft' : r.stand === 'fehler' ? 'Fehler' : URT[r.urteil] ? 'Dossier, Evidenz ' + URT[r.urteil][3] : 'angefragt')(recOf(id)), Video: (p => !p ? '' : prFertig(p) ? 'fertig' + (p.abgenommen ? ', abgenommen' : '') : p.stand === 'laeuft' ? 'in Produktion' : p.stand === 'fehler' ? 'Fehler' : 'angefragt')(prodOf(id)),")

open(P, "w", encoding="utf-8").write(s)
print("ok", len(s))
