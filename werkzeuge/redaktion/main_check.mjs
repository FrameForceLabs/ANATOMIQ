
{
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const https = u => (typeof u === 'string' && /^https:\/\/\S+$/i.test(u)) ? u : '';
const col = (c, f) => /^#[0-9a-f]{6}$/i.test(c || '') ? c : f;
const mix = (hex, t) => { const n = parseInt(hex.slice(1), 16), to = t < 0 ? 0 : 255, p = Math.abs(t); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v + (to - v) * p).toString(16).padStart(2, '0')).join(''); };
const fDT = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const when = iso => { const d = new Date(iso); return iso && !isNaN(d) ? fDT.format(d) : ''; };
const now = () => new Date().toISOString();
const txt = (s, n) => { s = String(s ?? '').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

// Pixel-Logo: kleine Eule
const PIX = ['....O......O....', '...OO......OO...', '...OOOOOOOOOO...', '..OOWWOOOOWWOO..', '..OWWKWOOWKWWO..', '..OWWWWOOWWWWO..', '..OOWWOYYOWWOO..', '..OOOOOYYOOOOO..', '..OOBBBBBBBBOO..', '..OBBBBBBBBBBO..', '..OBBBBBBBBBBO..', '...OBBBBBBBBO...', '....OOOOOOOO....', '....Y.Y..Y.Y....'];
const PC = { O: '#f5b83d', W: '#ffffff', K: '#1b1b22', Y: '#ff8a3d', B: '#ffe2a8' };
$('#logo').innerHTML = PIX.map((r, y) => [...r].map((c, x) => PC[c] ? `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PC[c]}"/>` : '').join('')).join('');

// ---------- Figuren ----------
const FORM = {
  rund:    { d: 'M60,44 C84,44 96,62 96,82 C96,104 80,116 60,116 C40,116 24,104 24,82 C24,62 36,44 60,44 Z', e: 77, w: 36, top: 44, gl: [44, 58, 10, 6] },
  eule:    { d: 'M24,86 C24,60 33,47 42,42 L38,24 L53,37 C57.5,36 62.5,36 67,37 L82,24 L78,42 C87,47 96,60 96,86 C96,107 80,116 60,116 C40,116 24,107 24,86 Z', e: 72, w: 36, top: 38, gl: [41, 56, 8, 5] },
  tropfen: { d: 'M60,28 C70,44 94,60 94,86 C94,105 79,116 60,116 C41,116 26,105 26,86 C26,60 50,44 60,28 Z', e: 82, w: 33, top: 44, gl: [46, 64, 7, 4.5] },
  kapsel:  { d: 'M60,32 C75,32 86,43 86,58 L86,96 C86,108 75,116 60,116 C45,116 34,108 34,96 L34,58 C34,43 45,32 60,32 Z', e: 66, w: 26, ex: 10, top: 32, gl: [47, 47, 6, 4.5] },
  wuerfel: { d: 'M44,46 L76,46 C86,46 92,52 92,62 L92,104 C92,111 86,116 78,116 L42,116 C34,116 28,111 28,104 L28,62 C28,52 34,46 44,46 Z', e: 78, w: 32, top: 46, gl: [41, 57, 8, 4.5] },
  geist:   { d: 'M28,82 C28,56 42,40 60,40 C78,40 92,56 92,82 L92,112 C87,107 82,107 77,112 C72,117 66,117 60,112 C54,107 50,107 44,112 C39,117 33,117 28,112 Z', e: 72, w: 32, top: 40, gl: [44, 54, 8, 5] }
};
const HEAD = { lampe: 1, kopfhoerer: 1 };
const ACC = {
  lampe: o => { const y = o.e - 20; return `<g class="beam" style="transform-origin:60px ${y}px"><path d="M60,${y} L130,${y - 54} L130,${y - 14} Z" fill="url(#${o.id}l)"/></g><path d="M${60 - o.w + 6},${y + 6} Q60,${y - 3} ${60 + o.w - 6},${y + 6}" fill="none" stroke="#2b2d35" stroke-width="5" stroke-linecap="round"/><rect x="52" y="${y - 6}" width="16" height="11" rx="3.5" fill="#3a3d46"/><circle cx="60" cy="${y - .5}" r="4.2" fill="#fff4c2"/>`; },
  kopfhoerer: o => `<path d="M${60 - o.w - 3},${o.e + 2} C${60 - o.w - 3},${o.top - 16} ${60 + o.w + 3},${o.top - 16} ${60 + o.w + 3},${o.e + 2}" fill="none" stroke="#2b2d35" stroke-width="5"/><rect x="${60 - o.w - 9}" y="${o.e - 9}" width="11" height="21" rx="5" fill="#2b2d35"/><rect x="${60 + o.w - 2}" y="${o.e - 9}" width="11" height="21" rx="5" fill="#2b2d35"/><rect x="${60 - o.w - 7}" y="${o.e - 5}" width="5" height="13" rx="2.5" fill="#ffd166"/><rect x="${60 + o.w + 2}" y="${o.e - 5}" width="5" height="13" rx="2.5" fill="#ffd166"/>`,
  stempel: o => `<g class="stp" transform="translate(${o.x},${o.y}) rotate(12)"><circle cx="0" cy="-20" r="6.5" fill="#d49b5c"/><rect x="-2.6" y="-15" width="5.2" height="12" rx="2" fill="#b07a40"/><rect x="-11" y="-4" width="22" height="8" rx="2.5" fill="#3a3d46"/><rect x="-12" y="4" width="24" height="5" rx="1.5" fill="#3fd47a"/></g>`,
  kolben: o => `<g transform="translate(${o.x},${o.y})"><rect x="-3.5" y="-22" width="7" height="12" rx="1.5" fill="#e8f6ff" opacity=".9"/><path d="M-4,-11 L-12,7 C-13.5,10.5 -11.5,13 -8,13 L8,13 C11.5,13 13.5,10.5 12,7 L4,-11 Z" fill="#e8f6ff" fill-opacity=".3" stroke="#e8f6ff" stroke-width="1.6"/><path d="M-8.6,0 L8.6,0 L12,7 C13.5,10.5 11.5,13 8,13 L-8,13 C-11.5,13 -13.5,10.5 -12,7 Z" fill="#7cf0c8"/><circle class="bl" cx="-2" cy="6" r="1.8" fill="#fff"/><circle class="bl b2" cx="3" cy="8" r="1.3" fill="#fff"/></g>`,
  rolle: o => `<g transform="translate(${o.x},${o.y}) rotate(8)"><rect x="-11" y="-17" width="22" height="28" rx="3" fill="#fff6e0"/><rect x="-13" y="-20" width="26" height="6" rx="3" fill="#f0dcb0"/><rect x="-13" y="9" width="26" height="6" rx="3" fill="#f0dcb0"/><path d="M-6,-8 h12 M-6,-3 h9 M-6,2 h12" stroke="#c9b48a" stroke-width="1.6" stroke-linecap="round"/><path d="M10,-24 C18,-30 24,-30 26,-28 C22,-22 16,-16 10,-12 Z" fill="#fff"/><path d="M10,-12 L4,-2" stroke="#3a3d46" stroke-width="1.6" stroke-linecap="round"/></g>`,
  mikro: o => `<g transform="translate(${o.x},${o.y}) rotate(-14)"><rect x="-3" y="-4" width="6" height="20" rx="3" fill="#2b2d35"/><rect x="-5.5" y="-6" width="11" height="4" rx="2" fill="#8a8f99"/><circle cx="0" cy="-13" r="8.5" fill="#cfd3da"/><path d="M-6,-16 h12 M-7,-12 h14 M-6,-8 h12 M-3,-20 v14 M3,-20 v14" stroke="#9aa0aa" stroke-width="1"/></g>`,
  pinsel: o => `<g transform="translate(${o.x},${o.y}) rotate(28)"><rect x="-2.6" y="-6" width="5.2" height="22" rx="2.6" fill="#ffd166"/><rect x="-3.4" y="-13" width="6.8" height="8" rx="1" fill="#c9ced6"/><path d="M-3.4,-13 C-4,-19 -1,-24 0,-26 C1,-24 4,-19 3.4,-13 Z" fill="#ff5fa2"/></g>`,
  lupe: o => `<g transform="translate(${o.x},${o.y}) rotate(-20)"><rect x="-2.6" y="2" width="5.2" height="16" rx="2.6" fill="#7a4e2d"/><circle cx="0" cy="-8" r="10" fill="#bfe9ff" fill-opacity=".45"/><circle cx="0" cy="-8" r="10" fill="none" stroke="#3a3d46" stroke-width="3.5"/><path d="M-5,-12 a6,6 0 0 1 6,-3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`,
  handy: o => `<g transform="translate(${o.x},${o.y}) rotate(10)"><rect x="-10" y="-20" width="20" height="34" rx="4.5" fill="#2b2d35"/><rect x="-8" y="-17" width="16" height="27" rx="2.5" fill="#5ad1ff"/><path d="M-3,-8 L5,-3.5 L-3,1 Z" fill="#fff"/></g>`,
  keins: () => ''
};
let U = 0;
function fig(a, st) {
  const f = FORM[a.form] || FORM.rund, c = col(a.farbe, '#f5b83d'), dk = mix(c, -.38), lt = mix(c, .5), id = 'f' + (++U);
  const e = f.e, ex = f.ex || 12, w = f.w, sleep = st === 'geplant', acc = ACC[a.accessoire] ? a.accessoire : 'keins', held = !HEAD[acc] && acc !== 'keins';
  const o = { id, e, w, top: f.top, x: 60 + w + 5, y: e + 12 };
  const eyes = sleep
    ? `<path d="M${53 - ex},${e + 1} q7,6 14,0 M${53 + ex},${e + 1} q7,6 14,0" fill="none" stroke="#1b1b22" stroke-width="3" stroke-linecap="round"/>`
    : `<g class="ey"><ellipse cx="${60 - ex}" cy="${e}" rx="8" ry="9.5" fill="#fff"/><ellipse cx="${60 + ex}" cy="${e}" rx="8" ry="9.5" fill="#fff"/><circle cx="${61 - ex}" cy="${e + 1.5}" r="5" fill="#1b1b22"/><circle cx="${61 + ex}" cy="${e + 1.5}" r="5" fill="#1b1b22"/><circle cx="${63 - ex}" cy="${e - 1.5}" r="1.8" fill="#fff"/><circle cx="${63 + ex}" cy="${e - 1.5}" r="1.8" fill="#fff"/></g>`;
  const owl = a.form === 'eule';
  const extra = owl ? `<ellipse cx="60" cy="100" rx="21" ry="13" fill="${lt}" opacity=".55"/><path d="M52,96 q3,3 6,0 M62,96 q3,3 6,0 M57,103 q3,3 6,0" fill="none" stroke="${dk}" stroke-width="1.5" stroke-linecap="round" opacity=".6"/><circle cx="${60 - ex}" cy="${e}" r="12.5" fill="${lt}" opacity=".75"/><circle cx="${60 + ex}" cy="${e}" r="12.5" fill="${lt}" opacity=".75"/>` : '';
  const mouth = owl ? `<path d="M56,${e + 9} L64,${e + 9} L60,${e + 15} Z" fill="#ff8a3d"/>`
    : st === 'sucht' ? `<ellipse cx="60" cy="${e + 13}" rx="3" ry="3.6" fill="#1b1b22"/>`
    : st === 'fehler' ? `<path d="M55,${e + 14} h10" stroke="#1b1b22" stroke-width="2.6" stroke-linecap="round"/>`
    : `<path d="M54,${e + 11} Q60,${e + 17} 66,${e + 11}" fill="none" stroke="#1b1b22" stroke-width="2.6" stroke-linecap="round"/>`;
  const blush = `<ellipse cx="${50 - ex}" cy="${e + 10}" rx="5.5" ry="3.2" fill="#ff7aa2" opacity=".5"/><ellipse cx="${70 + ex}" cy="${e + 10}" rx="5.5" ry="3.2" fill="#ff7aa2" opacity=".5"/>`;
  const ay = e + 22;
  const armL = `<ellipse cx="${60 - w}" cy="${ay}" rx="6" ry="10" transform="rotate(22 ${60 - w} ${ay})" fill="${dk}"/>`;
  const armR = held ? `<ellipse cx="${60 + w + 1}" cy="${e + 15}" rx="6" ry="10" transform="rotate(-38 ${60 + w + 1} ${e + 15})" fill="${c}"/>`
    : `<ellipse cx="${60 + w}" cy="${ay}" rx="6" ry="10" transform="rotate(-22 ${60 + w} ${ay})" fill="${dk}"/>`;
  const feet = a.form === 'geist' ? '' : `<ellipse cx="47" cy="116" rx="10" ry="5.5" fill="${dk}"/><ellipse cx="73" cy="116" rx="10" ry="5.5" fill="${dk}"/>`;
  const g = f.gl;
  const deco = sleep ? `<g class="zz"><text x="86" y="${f.top + 4}">z</text><text class="z2" x="95" y="${f.top - 7}">z</text><text class="z3" x="104" y="${f.top - 18}">Z</text></g>`
    : st === 'fehler' ? `<g><circle cx="100" cy="${f.top}" r="10" fill="#ff5d5d"/><path d="M100,${f.top - 5} v6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="${f.top + 5}" r="1.7" fill="#fff"/></g>`
    : (st === 'fertig' || st === 'sucht') ? `<g class="sp"><path d="M101,${f.top - 6} l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 Z" fill="#fff6c8"/><path d="M16,${f.top + 10} l1.5,4 4,1.5 -4,1.5 -1.5,4 -1.5,-4 -4,-1.5 4,-1.5 Z" fill="#fff6c8"/><path d="M108,${f.top + 26} l1.2,3 3,1.2 -3,1.2 -1.2,3 -1.2,-3 -3,-1.2 3,-1.2 Z" fill="#fff6c8"/></g>` : '';
  return `<svg class="fig" viewBox="0 0 120 132" aria-hidden="true"><defs><radialGradient id="${id}b" cx=".36" cy=".3" r=".82"><stop offset="0" stop-color="${lt}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${dk}"/></radialGradient><radialGradient id="${id}g"><stop offset="0" stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><linearGradient id="${id}l" x1="0" x2="1"><stop offset="0" stop-color="#fff4c2" stop-opacity=".85"/><stop offset="1" stop-color="#fff4c2" stop-opacity="0"/></linearGradient></defs>${sleep ? '' : `<circle cx="60" cy="80" r="58" fill="url(#${id}g)"/>`}<ellipse cx="60" cy="123" rx="${a.form === 'geist' ? 22 : 31}" ry="5.5" fill="#000" opacity=".38"/><g class="bd">${feet}${armL}<path d="${f.d}" fill="url(#${id}b)"/>${extra}<ellipse cx="${g[0]}" cy="${g[1]}" rx="${g[2]}" ry="${g[3]}" transform="rotate(-28 ${g[0]} ${g[1]})" fill="#fff" opacity=".5"/>${blush}${eyes}${mouth}${ACC[acc](o)}${armR}</g>${deco}</svg>`;
}

// ---------- Zustand ----------
const S = { db: null, ag: new Map(), tA: new Map(), tB: new Map(), runs: [], tab: 'neu', q: '', drafts: {}, open: {}, neu: { titel: '', hook: '', kat: 'Eigenes Thema', notiz: '' }, ag2: { name: '', rolle: '', form: 'rund', farbe: '#2ec4b6', acc: 'lupe', text: '' }, panel: null, live: 'verbinde', last: null, rec: new Map(), dos: new Map(), pk: '', ctl: new Map(), skr: new Map(), txt: new Map(), tk: '', tw: '' };
const KS = { mcp: undefined, why: '', phase: 'aus', until: 0, iv: 0, reason: '', msg: '', want: '', wantAt: 0, nach: false, auto: 0, lastZ: undefined, g0: '', firedAt: 0, done0: -1, first: true, snooze: false, stamp: '', freed: '', hard: false };
const themen = () => { const m = new Map(S.tA); for (const [k, v] of S.tB) m.set(k, v); return m; };
const KAT = { 'Körperfunktion': '#6cb8ff', 'Medikament': '#ff9a6b', 'Hormone & Anabolika': '#ff6fae', 'Blutwerte': '#ff7b7b', 'Supplements': '#3fd0c0', 'Training & Ernährung': '#9be15d', 'Eigenes Thema': '#f6c744' };
const STAT = { neu: 'Neu', freigegeben: 'Freigegeben', verborgen: 'Verborgen', produziert: 'Produziert', alle: 'Alle' };
const SCOL = { neu: '#f6c744', freigegeben: '#4ee08a', verborgen: '#8b93a1', produziert: '#6cb8ff' };
const LAB = { wartet: ['FREIGABE', '#f6c744'], ok: ['ALLES OK', '#4ee08a'], geplant: ['GEPLANT', '#7d8594'], sucht: ['SUCHT ...', '#f6c744'], fertig: ['FERTIG', '#4ee08a'], fehler: ['FEHLER', '#ff6b6b'], bereit: ['BEREIT', '#aab2c0'] };
const SCOUT_DEF = { name: 'Scout', form: 'eule', farbe: '#f5b83d', accessoire: 'lampe' };
const URT = { solide: ['SOLIDE', '#4ee08a', 'GEPRÜFT', 'solide'], gemischt: ['GEMISCHT', '#f6c744', 'MIT VORSICHT', 'gemischt'], duenn: ['DÜNN', '#ff8a65', 'DÜNNE LAGE', 'dünn'] };
const CHK = { bestaetigt: ['BESTÄTIGT', '#4ee08a'], praezisiert: ['PRÄZISIERT', '#6cb8ff'], korrigiert: ['KORRIGIERT', '#ff8a65'], nicht_belegt: ['NICHT BELEGT', '#ff6b6b'] };
const BEF = { belegt: ['BELEGT', '#4ee08a'], teilweise: ['TEILWEISE', '#f6c744'], unklar: ['UNKLAR', '#aab2c0'], widerlegt: ['WIDERLEGT', '#ff6b6b'] };
const GEL = { volltext: ['Volltext gelesen', '#4ee08a'], abstract: ['Abstract gelesen', '#9fd3ff'], suchergebnis: ['nur Suchergebnis', '#f6c744'], presse: ['nur Pressemeldung', '#ff8a65'] };
const recOf = id => S.rec.get(id) || null;
function needsRec(id, t) {
  const r = recOf(id) || {}, s = r.stand;
  if (s === 'wunsch') return (t.status || 'neu') !== 'verborgen';
  if (t.status !== 'freigegeben') return false;
  if (s === 'fertig') return !!(t.aktualisiert && r.aktualisiert && String(t.aktualisiert) > String(r.aktualisiert));
  return s !== 'laeuft';
}
const QUEUE = { fakten: () => { let n = 0; for (const [id, t] of themen()) if (needsRec(id, t)) n++; return n; } };
const skrOf = id => S.skr.get(id) || null;
const sk = () => S.ag.get('skript');
const skOn = () => { const a = sk(); return !!(a && a.status === 'aktiv' && /^trig_[A-Za-z0-9]{8,}$/.test(String(a.trigger || ''))); };
const skRun = () => { const a = sk(); if (!a || a.zustand !== 'sucht') return false; const g = Date.parse(a.gestartet || ''); return !!g && Date.now() - g < 30 * 60e3; };
const skAlt = (r, k) => { const kt = k && (k.aktualisiert || k.dossier); return !!(r && r.stand === 'fertig' && r.aktualisiert && kt && String(r.aktualisiert) > String(kt)); };
function needsSkr(id, t) {
  if (t.status !== 'freigegeben') return false;
  const r = recOf(id); if (!r || r.stand !== 'fertig') return false;
  if (t.aktualisiert && r.aktualisiert && String(t.aktualisiert) > String(r.aktualisiert)) return false;
  const k = skrOf(id); if (!k) return true;
  if (k.stand === 'wunsch' || k.stand === 'fehler') return true;
  if (k.stand === 'laeuft') return !skRun();
  return skAlt(r, k);
}
QUEUE.skript = () => { let n = 0; for (const [id, t] of themen()) if (needsSkr(id, t)) n++; return n; };
const queueOf = a => a.status === 'aktiv' && a.art !== 'mensch' && QUEUE[a.id] ? QUEUE[a.id]() : 0;
const labOf = (a, st) => st === 'sucht' && a.taetigkeit ? [txt(String(a.taetigkeit).toUpperCase(), 12) + ' ...', LAB.sucht[1]] : LAB[st];
const neuCount = () => { let n = 0; for (const t of themen().values()) if ((t.status || 'neu') === 'neu') n++; return n; };
const agents = () => [...S.ag.entries()].map(([id, a]) => ({ id, ...a })).sort((x, y) => (+x.reihe || 0) - (+y.reihe || 0) || x.id.localeCompare(y.id));
function stateOf(a) {
  if (a.art === 'mensch') return neuCount() > 0 ? 'wartet' : 'ok';
  if (a.status !== 'aktiv') return 'geplant';
  return { sucht: 'sucht', fertig: 'fertig', fehler: 'fehler' }[a.zustand] || 'bereit';
}
function bubbleOf(a, st) {
  if (st === 'geplant') return '';
  if (a.art === 'mensch') return '';
  if (a.id === 'fakten' && KS.phase === 'count') return `Ich lege in ${kickSecs()} s los!`;
  if (a.id === 'fakten' && (KS.phase === 'start' || KS.phase === 'unterwegs')) return 'Bin unterwegs!';
  return txt(a.nachricht, 46);
}

// ---------- Bühne ----------
let stageKey = '';
function renderStage() {
  const list = agents(), qs = list.map(queueOf);
  const key = JSON.stringify(list.map(a => [a.id, a.name, a.rolle, a.form, a.farbe, a.accessoire, a.art, a.status, a.zustand, a.nachricht, a.taetigkeit])) + '|' + (neuCount() > 0) + '|' + qs.map(n => n > 0 ? 1 : 0).join('') + '|' + KS.phase;
  if (key !== stageKey) {
    stageKey = key;
    const rail = $('#rail');
    let nb = 0;
    rail.innerHTML = list.map((a, i) => {
      const st = stateOf(a), [lab, lc] = labOf(a, st), b = bubbleOf(a, st), qn = qs[i];
      const q = qn > 0 ? `<span class="cnt q" data-q="${esc(a.id)}" style="--qc:${col(a.farbe, '#2ec4b6')}" title="Warteschlange">${qn}</span>${i > 0 ? '<i class="pk g"></i><i class="pk g p2"></i><i class="pk g p3"></i>' : ''}` : '';
      const du = a.art === 'mensch' ? `<span class="okc" aria-hidden="true">✓ OK</span>${st === 'wartet' ? `<span class="cnt du" title="Neue Themen">${neuCount()}</span>${i > 0 ? '<i class="pk"></i><i class="pk p2"></i><i class="pk p3"></i>' : ''}` : ''}` : '';
      return `<button type="button" class="st st-${st}" data-ag="${esc(a.id)}" style="--d:${(-i * .37).toFixed(2)}s;--s:${lc}" aria-label="${esc(a.name)}: ${esc(a.rolle || '')}, ${lab}${qn > 0 ? `, ${qn} in der Warteschlange` : ''}">${b ? `<span class="bub${nb++ % 2 ? ' hi' : ''}">${esc(b)}</span>` : ''}${du}${q}${fig(a, st)}<b class="nm">${esc(txt(a.name, 14))}</b><i class="ss">${lab}</i></button>`;
    }).join('') + `<button type="button" class="st add" id="addAg" aria-label="Neuen Agenten anlegen"><span class="ph">+</span><b class="nm">Agent</b><i class="ss">HINZUFÜGEN</i></button>`;
  }
  const c = $('#rail .cnt.du'); if (c) c.textContent = neuCount();
  list.forEach((a, i) => { const el = $(`#rail .cnt.q[data-q="${CSS.escape(a.id)}"]`); if (el) el.textContent = qs[i]; });
}
let okT = 0;
function okChip() { const du = $('#rail .st-wartet, #rail .st-ok'); if (!du) return; du.classList.remove('okgo'); void du.offsetWidth; du.classList.add('okgo'); clearTimeout(okT); okT = setTimeout(() => { const d = $('#rail .okgo'); d && d.classList.remove('okgo'); }, 2500); }

// ---------- Protokoll ----------
function renderLog() {
  const names = Object.fromEntries(agents().map(a => [a.id, a])), rows = [];
  for (const r of S.runs) { const a = names[r.agent] || {}; rows.push({ t: r.ende || r.start, tag: (a.name || r.agent || 'Agent'), c: col(a.farbe, '#f5b83d'), x: r.zusammenfassung || `${r.gewaehlt ?? '?'} Themen aus ${r.kandidaten ?? '?'} Kandidaten` }); }
  const du = agents().find(a => a.art === 'mensch');
  for (const [, t] of themen()) if (t.entschieden && t.status && t.status !== 'neu') rows.push({ t: t.entschieden, tag: du ? du.name : 'Du', c: '#eef0f3', x: `${STAT[t.status] || t.status}: ${t.titel || ''}` });
  rows.sort((a, b) => String(b.t).localeCompare(String(a.t)));
  $('#log').innerHTML = rows.length ? rows.slice(0, 7).map(r => `<li><span class="tag" style="--t:${r.c}">${esc(txt(r.tag, 12))}</span><span class="lt">${esc(txt(r.x, 140))}</span><time>${esc(when(r.t))}</time></li>`).join('') : '<li class="none">Noch keine Einträge. Der erste Lauf des Scouts erscheint hier.</li>';
}

// ---------- Board ----------
const ICON = {
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M5 16V4h11" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
  ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" stroke-width="3"/></svg>',
  hide: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M4 20 20 4" stroke="currentColor" stroke-width="2.4"/></svg>',
  edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4Z" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7 4 12l5 5M4 12h10a6 6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
  film: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 9v6l5-3-5-3Z" fill="currentColor"/></svg>',
  doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6Z" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M9 11h7M9 15h7M9 7h4" stroke="currentColor" stroke-width="2"/></svg>',
  redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.1-5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M18 3v5h-5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>'
};
function counts() { const c = { neu: 0, freigegeben: 0, verborgen: 0, produziert: 0, alle: 0 }; for (const t of themen().values()) { const s = c[t.status] !== undefined ? t.status : 'neu'; c[s]++; c.alle++; } return c; }
function renderTabs() {
  const c = counts();
  $('#tabs').innerHTML = Object.keys(STAT).map(k => `<button type="button" role="tab" class="tab" data-tab="${k}" aria-selected="${S.tab === k}">${STAT[k]}<b>${c[k]}</b></button>`).join('');
}
function list() {
  const q = S.q.trim().toLowerCase();
  return [...themen().entries()].map(([id, t]) => ({ id, ...t, status: STAT[t.status] && t.status !== 'alle' ? t.status : 'neu', _rec: recOf(id), _skr: skrOf(id) }))
    .filter(t => (S.tab === 'alle' || t.status === S.tab) && (!q || [t.titel, t.hook, t.warum, t.notiz, t.kategorie, t.evidenz, t._rec && t._rec.fazit, t._skr && t._skr.hook, t._skr && t._skr.videotitel, ...(Array.isArray(t.punkte) ? t.punkte : [])].join(' ').toLowerCase().includes(q)))
    .sort((a, b) => S.tab === 'freigegeben' ? String(b.entschieden || '').localeCompare(String(a.entschieden || '')) : (String(b.erstellt || '').slice(0, 13).localeCompare(String(a.erstellt || '').slice(0, 13)) || (+b.score || 0) - (+a.score || 0) || a.id.localeCompare(b.id)));
}
function recBox(t) {
  const r = t._rec, fa = S.ag.get('fakten'), aktiv = fa && fa.status === 'aktiv';
  if (!r) return t.status === 'freigegeben' && aktiv ? `<div class="rc wait"><span class="rcb">FAKTEN</span><span>Wartet auf Recherche · ${waitTxt()}</span></div>` : '';
  if (r.stand === 'laeuft') return '<div class="rc run"><span class="rcb">FAKTEN</span><span>recherchiert gerade<span class="dots" aria-hidden="true"></span></span></div>';
  if (r.stand === 'fehler') return `<div class="rc err"><span class="rcb">FAKTEN</span><span>Recherche hat nicht geklappt${r.hinweis ? ': ' + esc(txt(r.hinweis, 90)) : ''} · nächster Versuch im nächsten Lauf</span></div>`;
  const u = URT[r.urteil], k = Math.max(0, Math.round(+r.korrekturen || 0)), n = Math.max(0, Math.round(+r.nq || 0));
  if (!u) return r.stand === 'wunsch' ? `<div class="rc wait"><span class="rcb">FAKTEN</span><span>Recherche angefragt · ${waitTxt()}</span></div>` : '';
  return `<div class="rc"><span class="rcb">DOSSIER</span><span class="urt" style="--u:${u[1]}">${u[0]}</span>${n ? `<span>${n} Quellen</span>` : ''}${k ? `<span class="kx">${k} ${k === 1 ? 'Korrektur' : 'Korrekturen'}</span>` : ''}${r.stand === 'wunsch' ? '<span class="wn">Neue Recherche angefragt</span>' : ''}${r.stand === 'fertig' && t.status === 'freigegeben' && t.aktualisiert && r.aktualisiert && String(t.aktualisiert) > String(r.aktualisiert) ? '<span class="wn">Notiz geändert · Fakten prüft neu</span>' : ''}${r.fazit ? `<p>${esc(txt(r.fazit, 230))}</p>` : ''}</div>`;
}
function skKick() {
  const a = sk(), c = S.ctl.get('skript') || {}, t0 = Date.parse(c.angestossen || '');
  return !!(a && t0 && Date.now() - t0 < LOCK_MS && String(c.g0 ?? '') === String(a.gestartet || ''));
}
function skWaitTxt() {
  if (!skOn()) return 'kommt nachts';
  if (skRun()) return 'kommt gleich';
  if (skKick()) return 'Skript startet gleich';
  if (fkRun()) return 'kommt direkt nach Fakten';
  return 'kommt spätestens nachts';
}
function skrBox(t) {
  const a = sk(); if (!a || a.status !== 'aktiv') return '';
  const r = t._rec, k = t._skr, L = '<span class="rcb">SKRIPT</span>';
  if (!r || !URT[r.urteil]) return '';
  const go = skOn() && !skRun() && !skKick() && KS.mcp !== null ? '<button class="b sm" type="button" data-act="skstart">Jetzt schreiben</button>' : '';
  const hat = k && +k.dauer > 0;
  if (k && k.stand === 'laeuft' && skRun()) return `<div class="rc sk run">${L}<span>${hat ? 'schreibt den Text neu' : 'schreibt gerade'}<span class="dots" aria-hidden="true"></span></span></div>`;
  if (k && k.stand === 'fehler' && !hat) return `<div class="rc sk err">${L}<span>Text hat nicht geklappt${k.hinweis ? ': ' + esc(txt(k.hinweis, 90)) : ''} · nächster Versuch im nächsten Lauf</span>${go}</div>`;
  if (hat) {
    const alt = skAlt(r, k);
    return `<div class="rc sk">${L}<span>Text fertig</span><span>≈ ${Math.round(+k.dauer)} s</span>${k.stand === 'wunsch' ? '<span class="wn">Neuer Text angefragt</span>' : ''}${alt ? '<span class="wn">Neues Dossier · Skript schreibt neu</span>' : ''}${k.stand === 'fehler' ? '<span class="kx">Neufassung hat nicht geklappt</span>' : ''}${k.hook ? `<p>„${esc(txt(k.hook, 170))}“</p>` : ''}</div>`;
  }
  if (!needsSkr(t.id, t)) return '';
  return `<div class="rc sk wait">${L}<span>${k && k.stand === 'wunsch' ? 'Neuer Text angefragt' : 'Wartet auf Sprechertext'} · ${skWaitTxt()}</span>${go}</div>`;
}
function card(t, i) {
  const k = col(KAT[t.kategorie], '#9aa0aa'), sc = Math.max(0, Math.min(10, Math.round(+t.score || 0)));
  const src = (Array.isArray(t.quellen) ? t.quellen : []).slice(0, 4).map(s => { const u = https(s && s.u); return `<li>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(txt(s.t || u, 120))}</a>` : esc(txt(s && s.t, 120))}</li>`; }).join('');
  const pts = (Array.isArray(t.punkte) ? t.punkte : []).slice(0, 4).map(p => `<li>${esc(txt(p, 160))}</li>`).join('');
  const von = t.von === 'du' ? 'Eigenes Thema' : t.von === 'folge' ? `Folge ${+t.folge || ''} im Kanal` : ((S.ag.get(t.von) || {}).name || 'Scout');
  const isOpen = !!S.open[t.id], draft = S.drafts[t.id] ?? t.notiz ?? '';
  const A = {
    neu: `<button class="b ok" data-act="freigegeben">${ICON.ok}Freigeben</button><button class="b" data-act="verborgen">${ICON.hide}Verbergen</button>`,
    freigegeben: `<button class="b" data-act="produziert">${ICON.film}Produziert</button><button class="b" data-act="neu">${ICON.back}Zurück zu Neu</button>`,
    verborgen: `<button class="b" data-act="neu">${ICON.back}Wiederherstellen</button>`,
    produziert: `<button class="b" data-act="freigegeben">${ICON.back}Zurück zu Freigegeben</button>`
  }[t.status];
  const dz = t._rec && URT[t._rec.urteil] ? `<button class="b dz-b" data-act="dossier">${ICON.doc}Dossier</button>` : '';
  const tx = t._skr && +t._skr.dauer > 0 ? `<button class="b tx-b" data-act="text">${ICON.mic}Text</button>` : '';
  return `<article class="card" data-id="${esc(t.id)}" style="--i:${Math.min(i, 12)}">
<div class="hd"><span class="kat" style="--k:${k}">${esc(txt(t.kategorie || 'Thema', 24))}</span>${S.tab === 'alle' ? `<span class="stt" style="--c:${SCOL[t.status]}">${esc(STAT[t.status].toUpperCase())}</span>` : ''}${sc ? `<span class="sc" title="Potenzial ${sc} von 10">Potenzial <i>${Array.from({ length: 10 }, (_, j) => `<u class="${j < sc ? 'on' : ''}"></u>`).join('')}</i></span>` : ''}</div>
<h3>${esc(txt(t.titel || 'Ohne Titel', 110))}</h3>
${t.hook ? `<p class="hook">„${esc(txt(t.hook, 180))}“</p>` : ''}
${t.warum ? `<p class="wh"><b>Warum jetzt:</b> ${esc(txt(t.warum, 320))}</p>` : ''}
${pts ? `<ul>${pts}</ul>` : ''}
${t.evidenz ? `<p class="ev"><b>Evidenz:</b> ${esc(txt(t.evidenz, 160))}</p>` : ''}
${src ? `<ol class="src">${src}</ol>` : ''}
${recBox(t)}
${skrBox(t)}
${t.notiz && !isOpen ? `<p class="nt"><b>Deine Notiz</b>${esc(txt(t.notiz, 2000))}</p>` : ''}
${isOpen ? `<div class="ed"><textarea id="notiz-${esc(t.id)}" data-note="${esc(t.id)}" aria-label="Notiz zu ${esc(txt(t.titel, 60))}" placeholder="Was soll rein, welcher Blickwinkel, welche Quelle?">${esc(draft)}</textarea><div class="row"><button class="b gold" data-act="save">Notiz speichern</button><button class="b" data-act="cancel">Abbrechen</button></div></div>` : ''}
<div class="row act">${dz}${tx}${A}${isOpen ? '' : `<button class="b" data-act="edit">${ICON.edit}Ergänzen</button>`}</div>
<div class="meta"><span>${esc(von)}${t.erstellt ? ' · ' + esc(when(t.erstellt)) : ''}</span>${t.status !== 'neu' && t.entschieden ? `<span class="stt" style="--c:${SCOL[t.status]}">${esc(STAT[t.status])} ${esc(when(t.entschieden))}</span>` : ''}</div>
</article>`;
}
function emptyState() {
  const scout = agents().find(a => a.id === 'scout') || SCOUT_DEF, any = themen().size > 0;
  if (S.tab === 'neu') {
    const plan = scout.zeitplan ? ` ${esc(scout.zeitplan)}` : ' jede Nacht';
    return `<div class="empty">${fig(scout, any ? 'fertig' : 'geplant')}<h3>${any ? 'Alles abgearbeitet' : 'Noch keine Vorschläge'}</h3><p>${any ? 'Neue Vorschläge kommen mit der nächsten Suche des Scouts.' : `Der Scout sucht${plan} und legt dann 10 Themen hier ab.`}${S.q ? ' Die Suche filtert gerade.' : ''}</p></div>`;
  }
  return `<div class="empty"><h3>Noch nichts hier</h3><p>${S.q ? 'Keine Treffer für die Suche.' : { freigegeben: 'Freigegebene Themen landen hier und sind die Warteschlange für die nächsten Videos.', verborgen: 'Verborgene Vorschläge bleiben hier, damit der Scout sie nicht erneut vorschlägt.', produziert: 'Themen, aus denen schon ein Video geworden ist.', alle: 'Sobald der Scout gesucht hat, stehen hier alle Themen.' }[S.tab]}</p></div>`;
}
const cardKey = new Map();
function renderList() {
  renderTabs();
  const wt = waitTxt() + '|' + skWaitTxt() + '|' + (KS.mcp === null ? 0 : 1);
  const L = $('#liste'), items = list(), act = document.activeElement, lock = act && L.contains(act) && act.tagName === 'TEXTAREA' ? act.closest('.card') : null;
  if (!items.length) { if (!lock) { L.innerHTML = emptyState(); cardKey.clear(); } return; }
  const keep = new Map([...L.querySelectorAll('.card')].map(el => [el.dataset.id, el]));
  const frag = [];
  items.forEach((t, i) => {
    const k = JSON.stringify([t, S.open[t.id] || 0, S.tab, wt]), old = keep.get(t.id);
    if (old && (cardKey.get(t.id) === k || old === lock)) { frag.push(old); old.style.setProperty('--i', 0); old.style.animation = 'none'; }
    else { const tmp = document.createElement('div'); tmp.innerHTML = card(t, i); const el = tmp.firstElementChild; if (old) el.style.animation = 'none'; cardKey.set(t.id, k); frag.push(el); }
  });
  if (lock && !frag.includes(lock)) frag.unshift(lock);
  [...L.children].forEach(el => { if (!frag.includes(el)) el.remove(); });
  frag.forEach((el, i) => { if (L.children[i] !== el) { if (el === lock) return; L.insertBefore(el, L.children[i] || null); } });
}
function renderAll() { kickSync(); skSync(); renderStage(); renderLog(); renderList(); if (S.panel && S.panel.kind === 'dossier' && JSON.stringify(recOf(S.panel.id)) !== S.pk) drawPanel(); if (S.panel && S.panel.kind === 'text' && JSON.stringify(skrOf(S.panel.id)) !== S.tk) drawPanel(); snap(); }

// ---------- Aktionen ----------
let undoFn = null, toastT = 0;
function toast(msg, undo) {
  $('#toastT').textContent = msg; $('#toastU').hidden = !undo; undoFn = undo || null; $('#toast').hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { $('#toast').hidden = true; undoFn = null; }, undo ? 7000 : 4000);
}
$('#toastU').addEventListener('click', async () => { const f = undoFn; $('#toast').hidden = true; undoFn = null; if (f) { try { await f(); } catch (e) { toast('Rückgängig ging nicht.'); } } });
const VERB = { freigegeben: 'Freigegeben', verborgen: 'Verborgen', produziert: 'Als produziert markiert', neu: 'Zurück zu Neu' };
async function setStatus(id, st) {
  const t = themen().get(id); if (!t || !S.db) { toast('Keine Verbindung zur Datenbank.'); return; }
  const prev = { status: t.status || 'neu', entschieden: t.entschieden ?? null };
  try {
    await S.db.doc('themen/' + id).update({ status: st, entschieden: st === 'neu' ? null : now() });
    toast(`${VERB[st]}: ${txt(t.titel, 48)}`, () => S.db.doc('themen/' + id).update(prev));
    if (st === 'freigegeben' && prev.status === 'neu') okChip();
    if (st === 'freigegeben') armKick('freigabe');
  } catch (e) { toast('Konnte nicht speichern (' + (e && e.code || 'Fehler') + ').'); renderList(); }
}
$('#liste').addEventListener('click', e => {
  const b = e.target.closest('button[data-act]'); if (!b) return;
  const el = b.closest('.card'), id = el && el.dataset.id, act = b.dataset.act; if (!id) return;
  if (act === 'dossier') { openPanel('dossier', id); return; }
  if (act === 'text') { openPanel('text', id); return; }
  if (act === 'skstart') { b.disabled = true; fireSkript('karte').then(r => { toast(SKMSG[r] || SKMSG.fehler); if (!['ok', 'gerade', 'laeuft'].includes(r)) b.disabled = false; renderList(); }); return; }
  if (act === 'edit') { S.open[id] = 1; S.drafts[id] = S.drafts[id] ?? (themen().get(id) || {}).notiz ?? ''; renderList(); const ta = document.getElementById('notiz-' + id); if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); } snap(); return; }
  if (act === 'cancel') { delete S.open[id]; delete S.drafts[id]; renderList(); snap(); return; }
  if (act === 'save') {
    const v = String(S.drafts[id] ?? '').trim().slice(0, 2000); if (!S.db) { toast('Keine Verbindung zur Datenbank.'); return; }
    b.disabled = true;
    S.db.doc('themen/' + id).update({ notiz: v, aktualisiert: now() }).then(() => { delete S.open[id]; delete S.drafts[id]; document.activeElement && document.activeElement.blur(); renderList(); snap(); toast(v ? 'Notiz gespeichert.' : 'Notiz entfernt.'); armKick('notiz'); }).catch(err => { b.disabled = false; toast('Konnte nicht speichern (' + (err && err.code || 'Fehler') + ').'); });
    return;
  }
  if (STAT[act]) {
    if (act === 'freigegeben' && S.tab === 'neu') { el.classList.add('stamp'); setTimeout(() => setStatus(id, act), 520); }
    else { el.classList.add('weg'); setTimeout(() => setStatus(id, act), 300); }
  }
});
$('#tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; S.tab = b.dataset.tab; renderList(); snap(); });
$('#tabs').addEventListener('keydown', e => { if (!/Arrow(Left|Right)/.test(e.key)) return; const ks = Object.keys(STAT), i = ks.indexOf(S.tab) + (e.key === 'ArrowRight' ? 1 : -1); S.tab = ks[(i + ks.length) % ks.length]; renderList(); snap(); const t = $(`#tabs [data-tab="${S.tab}"]`); t && t.focus(); });
document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'q') { S.q = el.value; renderList(); }
  else if (el.id === 'tx-wunsch') S.tw = el.value;
  else if (el.dataset.note) S.drafts[el.dataset.note] = el.value;
  else if (el.id && el.id.startsWith('nt-')) S.neu[el.id.slice(3)] = el.value;
  else if (el.name === 'ag-farbe' || (el.id && el.id.startsWith('ag-'))) { const k = el.name === 'ag-farbe' ? 'farbe' : el.id.slice(3); S.ag2[k] = el.value; const p = $('#agPrev'); if (p) p.innerHTML = fig({ name: S.ag2.name, form: S.ag2.form, farbe: S.ag2.farbe, accessoire: S.ag2.acc }, 'bereit'); }
  snap();
});

// ---------- Panels ----------
let lastFocus = null;
function openPanel(kind, id) { lastFocus = document.activeElement; S.panel = { kind, id }; drawPanel(); $('#ov').hidden = false; const f = $('#pn input, #pn textarea, #pn select, #pn .b'); (f || $('#pn .x')).focus(); snap(); }
function closePanel() { $('#ov').hidden = true; S.panel = null; $('#pn').innerHTML = ''; $('#pn').dataset.k = ''; snap(); lastFocus && lastFocus.focus && lastFocus.focus(); }
const loading = new Set();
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
async function loadText(id) {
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
const emph = s => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
const plainTx = s => String(s ?? '').replace(/\*/g, '');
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
function drawPanel() {
  const P = S.panel, pn = $('#pn'); if (!P) return;
  const pk = P.kind + ':' + P.id, again = pn.dataset.k === pk, top = again ? pn.scrollTop : 0;
  pn.dataset.k = pk; pn.classList.toggle('wide', P.kind === 'dossier' || P.kind === 'text');
  const X = '<button class="x" type="button" data-p="close" aria-label="Schließen"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" stroke="currentColor" stroke-width="3"/></svg></button>';
  if (P.kind === 'agent') {
    const a = S.ag.get(P.id); if (!a) { closePanel(); return; }
    const st = stateOf(a), [lab, lc] = labOf(a, st), runs = S.runs.filter(r => r.agent === P.id).slice(0, 5), qn = a.status === 'aktiv' && QUEUE[P.id] ? QUEUE[P.id]() : null;
    pn.innerHTML = `${X}<div class="hero">${fig(a, st)}<div><h2 id="pnH">${esc(a.name)}</h2><p style="margin:0;font-weight:800">${esc(a.rolle || '')}</p><p class="stt" style="--c:${lc};margin:6px 0 0">${lab}</p></div></div>
${a.beschreibung ? `<p>${esc(a.beschreibung)}</p>` : ''}
<dl>${a.zeitplan ? `<dt>Zeitplan</dt><dd>${esc(a.zeitplan)}</dd>` : ''}${a.zuletzt ? `<dt>Zuletzt</dt><dd>${esc(when(a.zuletzt))}</dd>` : ''}${a.nachricht ? `<dt>Meldung</dt><dd>${esc(a.nachricht)}</dd>` : ''}${qn !== null ? `<dt>Warteschlange</dt><dd>${qn} ${qn === 1 ? 'Thema' : 'Themen'}</dd>` : ''}${P.id === 'fakten' ? `<dt>Dossiers</dt><dd>${[...S.rec.values()].filter(r => URT[r.urteil]).length}</dd>` : ''}${P.id === 'skript' ? `<dt>Texte</dt><dd>${[...S.skr.values()].filter(k => +k.dauer > 0).length}</dd>` : ''}<dt>Art</dt><dd>${a.art === 'mensch' ? 'Du (Freigabe)' : a.status === 'aktiv' ? 'Aktiver Agent' : 'Geplant, arbeitet noch nicht selbst'}</dd></dl>
${P.id === 'fakten' ? kickPanel(qn) : P.id === 'skript' ? skPanel(qn) : ''}
${runs.length ? `<h3 style="margin:16px 0 0">Letzte Läufe</h3><ol class="runs">${runs.map(r => `<li>${esc(when(r.ende || r.start))}: ${esc(r.zusammenfassung || `${r.gewaehlt ?? '?'} Themen aus ${r.kandidaten ?? '?'} Kandidaten`)}</li>`).join('')}</ol>` : ''}
${a.status !== 'aktiv' && a.art !== 'mensch' ? `<p class="hint">Damit ${esc(a.name)} wirklich arbeitet, richtet Claude ihn mit dir ein: Aufgabe, Zeitplan und Zugriff auf diese Seite.</p><div class="row" style="margin-top:12px"><button class="b warn" type="button" data-p="del">Entfernen</button></div>` : ''}`;
  } else if (P.kind === 'neuer-agent') {
    const v = S.ag2, F = { rund: 'Rund', eule: 'Eule', tropfen: 'Tropfen', kapsel: 'Kapsel', wuerfel: 'Würfel', geist: 'Geist' }, AC = { lupe: 'Lupe', kolben: 'Kolben', rolle: 'Schriftrolle', mikro: 'Mikrofon', pinsel: 'Pinsel', kopfhoerer: 'Kopfhörer', stempel: 'Stempel', handy: 'Handy', lampe: 'Stirnlampe', keins: 'Nichts' };
    const SW = ['#2ec4b6', '#ff8a65', '#c86bfa', '#4d9fff', '#ff5fa2', '#8bd450', '#5ad1ff', '#f5b83d', '#ff6b6b', '#eef0f3'];
    pn.innerHTML = `${X}<h2 id="pnH">Neuer Agent</h2><div class="hero"><div id="agPrev">${fig({ form: v.form, farbe: v.farbe, accessoire: v.acc }, 'bereit')}</div><p class="hint" style="flex:1 1 200px;margin:0">Er startet als geplant und schläft, bis Claude ihn mit Aufgabe und Zeitplan einrichtet.</p></div>
<form id="agForm"><label for="ag-name">Name<input id="ag-name" type="text" maxlength="14" required value="${esc(v.name)}" placeholder="z. B. Faktencheck"></label>
<label for="ag-rolle">Aufgabe<input id="ag-rolle" type="text" maxlength="40" value="${esc(v.rolle)}" placeholder="z. B. Prüft Quellen der freigegebenen Themen"></label>
<div class="two"><label for="ag-form">Körper<select id="ag-form">${Object.entries(F).map(([k, l]) => `<option value="${k}"${v.form === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
<label for="ag-acc">Werkzeug<select id="ag-acc">${Object.entries(AC).map(([k, l]) => `<option value="${k}"${v.acc === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label></div>
<fieldset style="border:0;padding:0;margin:12px 0 0"><legend style="font-weight:800">Farbe</legend><div class="sw">${SW.map((c, i) => `<label><input type="radio" name="ag-farbe" id="ag-farbe-${i}" value="${c}"${v.farbe === c ? ' checked' : ''}><span style="--c:${c}" title="${c}"></span></label>`).join('')}</div></fieldset>
<label for="ag-text">Beschreibung<textarea id="ag-text" rows="3" maxlength="400" placeholder="Was soll der Agent tun, wie oft, was legt er hier ab?">${esc(v.text)}</textarea></label>
<div class="row" style="margin-top:16px"><button class="b gold" type="submit">Agent anlegen</button><button class="b" type="button" data-p="close">Abbrechen</button></div></form>`;
  } else if (P.kind === 'neues-thema') {
    const v = S.neu;
    pn.innerHTML = `${X}<h2 id="pnH">Eigenes Thema</h2><p class="hint" style="margin-top:4px">Landet direkt bei den freigegebenen Themen.</p>
<form id="ntForm"><label for="nt-titel">Titel<input id="nt-titel" type="text" maxlength="110" required value="${esc(v.titel)}" placeholder="z. B. Wie Schilddrüsenhormone den Grundumsatz steuern"></label>
<label for="nt-hook">Hook <span>erster Satz im Video, optional</span><input id="nt-hook" type="text" maxlength="180" value="${esc(v.hook)}"></label>
<label for="nt-kat">Bereich<select id="nt-kat">${Object.keys(KAT).map(k => `<option${v.kat === k ? ' selected' : ''}>${esc(k)}</option>`).join('')}</select></label>
<label for="nt-notiz">Notiz <span>optional</span><textarea id="nt-notiz" rows="3" maxlength="2000">${esc(v.notiz)}</textarea></label>
<div class="row" style="margin-top:16px"><button class="b gold" type="submit">Thema speichern</button><button class="b" type="button" data-p="close">Abbrechen</button></div></form>`;
  } else if (P.kind === 'dossier') {
    const t = themen().get(P.id) || {}, r = recOf(P.id) || {}, c = S.dos.get(P.id);
    S.pk = JSON.stringify(recOf(P.id));
    if (!c || c.at !== (r.aktualisiert || '')) loadDossier(P.id);
    const d = c && c.data;
    pn.innerHTML = X + (d ? dossierHTML(t, r, d, again)
      : c && c.miss ? `<h2 id="pnH">Noch kein Dossier</h2><p>${r.stand === 'laeuft' ? 'Fakten recherchiert dieses Thema gerade. Das Dossier erscheint hier, sobald es fertig ist.' : 'Für dieses Thema gibt es noch keine Recherche. Fakten nimmt freigegebene Themen kurz nach der Freigabe dran, spätestens nachts.'}</p><div class="row" style="margin-top:16px"><button class="b gold" type="button" data-p="close">Schließen</button></div>`
      : c && c.err ? `<h2 id="pnH">Dossier nicht geladen</h2><p>Die Verbindung hat nicht geklappt (${esc(c.err)}).</p><div class="row" style="margin-top:16px"><button class="b gold" type="button" data-p="reload">Erneut laden</button><button class="b" type="button" data-p="close">Schließen</button></div>`
      : `<div class="dz-k"><span class="lb">DOSSIER</span></div><h2 id="pnH" style="font:900 24px/1.2 var(--fn);margin:8px 48px 4px 0">${esc(txt(t.titel || 'Dossier', 140))}</h2><p class="hint" role="status">Dossier wird geladen …</p><div class="skel"></div><div class="skel s2"></div><div class="skel s3"></div><div class="skel s2"></div>`);
  } else if (P.kind === 'text') {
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
}
$('#ov').addEventListener('click', e => { if (e.target.id === 'ov') closePanel(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#ov').hidden) closePanel(); });
$('#pn').addEventListener('click', async e => {
  const b = e.target.closest('[data-p]'); if (!b) return;
  if (b.dataset.p === 'close') return closePanel();
  if (b.dataset.p === 'fkstart') { closePanel(); fireKick(true); return; }
  if (b.dataset.p === 'skstart') { b.disabled = true; const r = await fireSkript('knopf'); closePanel(); toast(SKMSG[r] || SKMSG.fehler); return; }
  if (b.dataset.p === 'reload-t') { S.txt.delete(S.panel && S.panel.id); drawPanel(); return; }
  if (b.dataset.p === 'to-dossier') { const id = S.panel && S.panel.id; if (id) openPanel('dossier', id); return; }
  if (b.dataset.p === 'cp-text' || b.dataset.p === 'cp-json' || b.dataset.p === 'cp-desc') {
    const c = S.txt.get(S.panel && S.panel.id), d = c && c.data; if (!d) return;
    const Z = arr(d.zeilen, 40), tags = arr(d.tags, 8);
    const out = b.dataset.p === 'cp-text' ? [...new Set(Z.map(z => Math.round(+z.scene) || 0))].sort((x, y) => x - y).map(n => Z.filter(z => (Math.round(+z.scene) || 0) === n).map(z => plainTx(z.text)).join('\n')).join('\n\n')
      : b.dataset.p === 'cp-json' ? '[\n' + Z.map(z => ' ' + JSON.stringify(Object.assign({ id: String(z.id), scene: Math.round(+z.scene) || 0 }, z.hold ? { hold: +z.hold } : {}, { text: String(z.text || '') }))).join(',\n') + '\n]'
      : String(d.beschreibung || '') + (tags.length ? '\n\n' + tags.map(x => '#' + String(x).replace(/^#/, '')).join(' ') : '');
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
  }
  if (b.dataset.p === 'reload') { S.dos.delete(S.panel && S.panel.id); drawPanel(); return; }
  if (b.dataset.p === 'nochmal') {
    const id = S.panel && S.panel.id; if (!S.db || !id) return;
    b.disabled = true;
    try { await S.db.doc('recherchen/' + id).update({ stand: 'wunsch', gewuenscht: now() }); toast(kickOn() && KS.mcp !== null ? 'Neue Recherche angefragt. Fakten legt gleich los.' : 'Fakten recherchiert das Thema in der nächsten Nacht neu.'); armKick('wunsch'); }
    catch (err) { b.disabled = false; toast('Konnte nicht speichern (' + (err && err.code || 'Fehler') + ').'); }
    return;
  }
  if (b.dataset.p === 'del') {
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Wirklich entfernen?'; return; }
    const id = S.panel && S.panel.id; if (!S.db || !id) return;
    try { await S.db.doc('agenten/' + id).delete(); closePanel(); toast('Agent entfernt.'); } catch (err) { toast('Konnte nicht entfernen (' + (err && err.code || 'Fehler') + ').'); }
  }
});
$('#pn').addEventListener('submit', async e => {
  e.preventDefault(); if (!S.db) { toast('Keine Verbindung zur Datenbank.'); return; }
  const btn = e.target.querySelector('[type=submit]'); btn.disabled = true;
  try {
    if (e.target.id === 'ntForm') {
      const v = S.neu, titel = v.titel.trim(); if (!titel) { btn.disabled = false; return; }
      const t = now();
      await S.db.collection('themen').doc('u' + Date.now().toString(36)).set({ titel: titel.slice(0, 110), hook: v.hook.trim().slice(0, 180), kategorie: v.kat in KAT ? v.kat : 'Eigenes Thema', notiz: v.notiz.trim().slice(0, 2000), status: 'freigegeben', von: 'du', erstellt: t, entschieden: t });
      S.neu = { titel: '', hook: '', kat: 'Eigenes Thema', notiz: '' }; closePanel(); S.tab = 'freigegeben'; renderList(); toast('Thema gespeichert.'); okChip(); armKick('freigabe');
    } else if (e.target.id === 'agForm') {
      const v = S.ag2, name = v.name.trim(); if (!name) { btn.disabled = false; return; }
      const id = (name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'agent') + '-' + Date.now().toString(36);
      const max = Math.max(0, ...agents().map(a => +a.reihe || 0));
      await S.db.collection('agenten').doc(id).set({ name: name.slice(0, 14), rolle: v.rolle.trim().slice(0, 40), form: FORM[v.form] ? v.form : 'rund', farbe: col(v.farbe, '#2ec4b6'), accessoire: ACC[v.acc] ? v.acc : 'keins', beschreibung: v.text.trim().slice(0, 400), art: 'agent', status: 'geplant', reihe: max + 10, zustand: 'bereit', nachricht: '', angelegt: now() });
      S.ag2 = { name: '', rolle: '', form: 'rund', farbe: '#2ec4b6', acc: 'lupe', text: '' }; closePanel(); toast(`${name} steht jetzt in der Pipeline.`);
    }
  } catch (err) { btn.disabled = false; toast('Konnte nicht speichern (' + (err && err.code || 'Fehler') + ').'); }
});
$('#rail').addEventListener('click', e => { const s = e.target.closest('.st'); if (!s) return; if (s.id === 'addAg') openPanel('neuer-agent'); else openPanel('agent', s.dataset.ag); });
$('#neuThema').addEventListener('click', () => openPanel('neues-thema'));

// ---------- Sofortstart: Fakten startet nach Freigaben ----------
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
  if (!kickOn() || KS.mcp === null || KS.hard) return 'kommt nachts';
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
  })().then(m => { if (!m && KS.phase === 'count') stopKick(); drawKick(); renderList(); return m; });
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
  if (KS.phase === 'start') return;
  if (manual) KS.snooze = false;
  if (!a || !kickOn() || !S.db) { if (KS.phase === 'count') stopKick(); return; }
  if (!manual && QUEUE.fakten() === 0) return stopKick();
  if (fkRun()) { KS.nach = true; return stopKick(); }
  const c = ctl(), t0 = Date.parse(c.angestossen || '');
  if (t0 && Date.now() - t0 < LOCK_MS && c.angestossen !== KS.freed && String(c.g0 ?? '') === String(a.gestartet || '')) { KS.phase = 'unterwegs'; KS.firedAt = t0; KS.g0 = String(c.g0 ?? ''); KS.msg = 'Fakten wurde gerade schon gestartet.'; drawKick(); renderStage(); renderList(); return; }
  KS.phase = 'start'; KS.msg = ''; drawKick(); renderStage();
  const m = await mcpReady();
  if (!m) { stopKick(); toast('Sofortstart ist hier nicht verfügbar. Fakten recherchiert nachts.'); return; }
  const g0 = String(a.gestartet || '');
  KS.stamp = now(); KS.hard = false;
  try { await S.db.doc('steuerung/fakten').set({ ...ctl(), angestossen: KS.stamp, anlass: manual ? 'knopf' : (KS.reason || 'freigabe'), warteschlange: QUEUE.fakten(), g0 }); } catch (e) { }
  try {
    await m.callTool(SRV, 'fire_trigger', { trigger_id: a.trigger });
    KS.phase = 'unterwegs'; KS.firedAt = Date.now(); KS.g0 = g0; KS.msg = '';
    toast('Fakten ist gestartet. Die ersten Dossiers kommen in ein paar Minuten.');
  } catch (e) { kickError(e, g0); }
  drawKick(); renderStage(); renderList();
}
function kickError(e, g0) {
  const code = (e && e.code) || 'upstream_error';
  const frei = () => { KS.freed = KS.stamp; if (S.db) S.db.doc('steuerung/fakten').set({ ...ctl(), angestossen: null, anlass: 'fehler: ' + code, g0 }).catch(() => { }); };
  if (['approval_required', 'consent_required', 'not_in_manifest'].includes(code)) {
    frei(); KS.phase = 'erlaubnis';
    KS.msg = code === 'not_in_manifest' ? 'Der Start ist für diese Seite gerade nicht erlaubt.' : 'Fakten braucht einmal deine Erlaubnis, um seine Aufgabe zu starten.';
    return;
  }
  if (code === 'upstream_error' && e.retryable) { frei(); KS.phase = 'fehler'; KS.msg = 'Der Start kam nicht durch. Versuch es gleich nochmal.'; return; }
  if (['server_not_connected', 'needs_reauth', 'selection_required', 'server_not_found'].includes(code)) {
    frei(); KS.phase = 'fehler'; KS.hard = true;
    KS.msg = code === 'needs_reauth' ? 'Claude Code Remote muss in claude.ai neu verbunden werden (Einstellungen, Connectors).' : code === 'selection_required' ? 'Wähle in claude.ai, welche Verbindung „Claude Code Remote“ diese Seite nutzen soll.' : 'Claude Code Remote ist für dich nicht verbunden. Prüfe in claude.ai die Einstellungen unter Connectors.';
    return;
  }
  if (['blocked_by_policy', 'held_export', 'not_granted', 'capability_disabled', 'capability_removed', 'self_only', 'bad_request', 'transform_error'].includes(code)) {
    frei(); KS.mcp = null; KS.why = 'in dieser Ansicht nicht möglich'; KS.phase = 'fehler';
    KS.msg = code === 'held_export' && e.message ? String(e.message) : 'Fakten kann von dieser Ansicht aus nicht gestartet werden.';
    return;
  }
  if (code === 'tool_error') { frei(); KS.phase = 'fehler'; KS.hard = true; KS.msg = 'Die Aufgabe hat den Start abgelehnt' + (e.message ? ': ' + txt(String(e.message), 160) : '.'); return; }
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
    if (z !== 'fehler' && n > 0 && !KS.snooze && !KS.hard && KS.mcp !== null && ((vor && KS.auto < 6) || KS.nach)) { KS.auto++; KS.nach = false; startCount('weiter'); }
    KS.nach = false; KS.done0 = -1;
  }
  KS.lastZ = z;
  if (KS.want) {
    if (n > 0) {
      const r = KS.want; KS.want = '';
      if (run || KS.phase === 'start' || KS.phase === 'unterwegs') KS.nach = true;
      else if (KS.mcp !== null && !KS.hard && KS.phase !== 'erlaubnis') startCount(r);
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
  const key = cls + '|' + (KS.phase === 'count' ? KS.until : '') + '|' + h.replace(/<span class="cd" aria-hidden="true">\d+<\/span>/, '').replace(/--t:\d+s/, '');
  if (el.dataset.k === key) return;
  el.dataset.k = key; el.className = 'kick' + (cls ? ' ' + cls : ''); el.innerHTML = h; el.hidden = !h;
  document.body.classList.toggle('kon', !!h); kickH();
}
function kickH() { const el = $('#kick'); if (el && !el.hidden) document.body.style.setProperty('--kh', el.offsetHeight + 'px'); }
if (window.ResizeObserver) new ResizeObserver(kickH).observe($('#kick'));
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

// ---------- Skript starten ----------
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
  try { await m.callTool(SRV, 'fire_trigger', { trigger_id: a.trigger }); setTimeout(renderList, LOCK_MS + 1000); return 'ok'; }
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
  const can = KS.mcp !== null && qn > 0 && !skRun() && !skKick();
  const st = KS.mcp === null ? ` Starten geht von hier aus nicht (${esc(KS.why || 'unbekannt')}).` : '';
  return `<p class="hint" style="margin:14px 0 0">Skript startet direkt nach jedem Lauf von Fakten und schreibt aus den neuen Dossiers die Texte. Nachts um 05:13 Uhr holt er nach, was liegen geblieben ist.${st}</p>${can ? `<div class="row" style="margin-top:12px"><button class="b ok" type="button" data-p="skstart">Jetzt schreiben (${qn})</button></div>` : ''}`;
}

// ---------- Export ----------
addEventListener('claude:export', e => e.detail.setRows('#liste', [...themen().entries()].map(([id, t]) => ({ Titel: t.titel || '', Status: STAT[t.status] || 'Neu', Bereich: t.kategorie || '', Hook: t.hook || '', 'Warum jetzt': t.warum || '', Kernpunkte: (t.punkte || []).join(' | '), Evidenz: t.evidenz || '', Quellen: (t.quellen || []).map(s => `${s.t || ''} ${https(s.u)}`.trim()).join(' | '), Notiz: t.notiz || '', Potenzial: t.score ?? '', Recherche: (r => !r ? '' : r.stand === 'laeuft' ? 'läuft' : r.stand === 'fehler' ? 'Fehler' : URT[r.urteil] ? 'Dossier, Evidenz ' + URT[r.urteil][3] : 'angefragt')(recOf(id)), Erstellt: when(t.erstellt) }))));

// ---------- Live-Daten ----------
function setLive(s) { S.live = s; $('#live').dataset.s = s; $('#liveT').textContent = { live: 'LIVE', verbinde: 'VERBINDE', langsam: 'VERZÖGERT', offline: 'OFFLINE' }[s]; }
async function connect() {
  let db = null;
  try { db = await window.claude?.use?.('db'); } catch (e) { db = null; }
  if (!db) { setLive('offline'); $('#log').innerHTML = '<li class="none">Die Daten sind in dieser Ansicht nicht erreichbar. Öffne die Seite angemeldet auf claude.ai.</li>'; return; }
  S.db = db;
  mcpReady();
  if (S.panel && S.panel.kind === 'dossier') drawPanel();
  const fresh = { a: 0, t1: 0, t2: 0, r: 0, rc: 0, st: 0, sk: 0 };
  const timer = setTimeout(() => { if (S.live !== 'live') setLive('langsam'); }, 10000);
  const done = k => { fresh[k] = 1; if (Object.values(fresh).every(Boolean)) { clearTimeout(timer); setLive('live'); } };
  const fail = e => { clearTimeout(timer); setLive('offline'); toast('Verbindung verloren (' + (e && e.code || 'Fehler') + ').'); };
  let q = 0; const later = () => { if (!q) q = requestAnimationFrame(() => { q = 0; renderAll(); }); };
  db.collection('agenten').onSnapshot(s => { S.ag = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('a'); later(); }, fail);
  db.collection('themen').where('status', 'in', ['freigegeben', 'produziert']).onSnapshot(s => { S.tA = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('t1'); later(); }, fail);
  db.collection('themen').orderBy('erstellt', 'desc').limit(400).onSnapshot(s => { S.tB = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('t2'); later(); }, fail);
  db.collection('recherchen').onSnapshot(s => { S.rec = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('rc'); later(); }, fail);
  db.collection('steuerung').onSnapshot(s => { S.ctl = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('st'); later(); }, () => done('st'));
  db.collection('skripte').onSnapshot(s => { S.skr = new Map(s.docs.map(d => [d.id, d.data()])); if (!s.metadata.fromCache) done('sk'); later(); }, () => done('sk'));
  db.collection('laeufe').orderBy('start', 'desc').limit(15).onSnapshot(s => { S.runs = s.docs.map(d => ({ id: d.id, ...d.data() })); if (!s.metadata.fromCache) done('r'); later(); }, fail);
}

// ---------- Start + Zwischenstand bei neuer Version ----------
const hot = window.claude?.hot;
const getState = () => ({ tab: S.tab, q: S.q, drafts: S.drafts, open: S.open, neu: S.neu, ag2: S.ag2, panel: S.panel });
function snap() { try { hot?.snapshot?.(getState); } catch (e) { } }
function start(d) {
  d = d || {};
  if (STAT[d.tab]) S.tab = d.tab;
  if (typeof d.q === 'string') { S.q = d.q; $('#q').value = d.q; }
  if (d.drafts && typeof d.drafts === 'object') S.drafts = d.drafts;
  if (d.open && typeof d.open === 'object') S.open = d.open;
  if (d.neu && typeof d.neu === 'object') Object.assign(S.neu, d.neu);
  if (d.ag2 && typeof d.ag2 === 'object') Object.assign(S.ag2, d.ag2);
  renderAll();
  if (d.panel && d.panel.kind && d.panel.kind !== 'agent') openPanel(d.panel.kind, d.panel.id);
  connect();
}
snap();
if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
}
