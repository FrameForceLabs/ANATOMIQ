// Tiere und Naturteile der Geschichten (Folge 4 bis 8). Lädt nach requisiten.js, benutzt dieselbe Kontur.
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const farbmisch = (a, b, u) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(misch(v, q[i], Math.max(0, Math.min(1, u)))).toString(16).padStart(2, '0')).join(''); };

// Frosch von vorn, Ursprung = Boden, etwa 460 breit und 360 hoch. lid 0–1, mund: laecheln, gerade, offen, schlaff; hitze 0–1 färbt
function frosch({ x, y, s = 1, sy = 1, dreh = 0, lid = 0, bx = 0, by = 0, mund = 'laecheln', hitze = 0, schweiss = 0, t = 0, sprung = 0, braue = 0, f0 = '#6CC04A', d0 = '#4A9A38' }) {
  lid = Math.min(.8, lid); const f = farbmisch(f0, '#D9694A', hitze * .8), d = farbmisch(d0, '#A9432F', hitze * .8), b = farbmisch('#D9F0A8', '#F7C39A', hitze * .8), H = 330;
  const m = { laecheln: 'M-104,-196 C-60,-146 60,-146 104,-196', gerade: 'M-96,-178 C-40,-172 40,-172 96,-178', schlaff: 'M-92,-166 C-50,-190 50,-190 92,-166', offen: '' }[mund];
  const auge = k => { const X = 92 * k; return pfad(`M${X - 62},-236 C${X - 66},-330 ${X + 66},-330 ${X + 62},-236Z`, f) + (lid < .79 ? kreis(X, -272, 41, '#FFFDF2') + `<circle cx="${X + bx}" cy="${-270 + by}" r="21" fill="#1C1420"/><circle cx="${X + bx + 7}" cy="${-278 + by}" r="7" fill="#fff"/>` : '')
    + (lid > 0 ? form(`M${X - 45},-272 C${X - 45},-332 ${X + 45},-332 ${X + 45},-272 L${X + 45},${-314 + 84 * lid} C${X + 20},${-304 + 90 * lid} ${X - 20},${-304 + 90 * lid} ${X - 45},${-314 + 84 * lid}Z`, d) + strich(`M${X - 43},${-314 + 84 * lid} C${X - 20},${-304 + 90 * lid} ${X + 20},${-304 + 90 * lid} ${X + 43},${-314 + 84 * lid}`, K, 5) : '')
    + (braue ? strich(`M${X - 42 * k},${-330 - 10 * braue} L${X + 40 * k},${-338 + 26 * braue}`, d, 11) : ''); };
  const bein = k => sprung > 0 ? glied([[130 * k, -80], [(170 + 40 * sprung) * k, -30 + 60 * sprung], [150 * k, 40 + 170 * sprung]], 54, d) + pfad(`M${150 * k - 50},${40 + 170 * sprung} q50,70 100,0Z`, d) : pfad(`M${120 * k},-150 C${260 * k},-150 ${266 * k},-10 ${200 * k},0 L${70 * k},0 C${60 * k},-60 ${80 * k},-130 ${120 * k},-150Z`, d);
  const arm = k => glied([[96 * k, -110], [(104 + 30 * sprung) * k, -40 - 110 * sprung], [(76 + 90 * sprung) * k, -12 - 230 * sprung]], 42, f) + (sprung ? '' : pfad(`M${40 * k},0 q${36 * k},-34 ${76 * k},0Z`, f));
  const tr = schweiss ? [...Array(6)].map((_, i) => { const u = (t * .5 + i * .37) % 1, k = i % 2 ? 1 : -1; return form(`M${(120 + 34 * zufall(i)) * k},${-250 + 170 * u} c-11,18 -12,30 0,32 c12,-2 11,-14 0,-32Z`, '#CFEFFF', `opacity="${schweiss * (1 - u * .7)}"`); }).join('') : '';
  return gruppe(`translate(${x},${y}) rotate(${dreh}) scale(${s * (2 - sy) ** .5},${s * sy})`, bein(-1) + bein(1) + pfad('M-150,-40 C-196,-170 -160,-262 0,-266 C160,-262 196,-170 150,-40 C120,4 -120,4 -150,-40Z', f) + form('M-104,-34 C-130,-120 -80,-146 0,-146 C80,-146 130,-120 104,-34 C80,-8 -80,-8 -104,-34Z', b)
    + auge(-1) + auge(1) + oval(-120, -196, 26, 15, '#F08A7A', `opacity="${.25 + .5 * hitze}"`) + oval(120, -196, 26, 15, '#F08A7A', `opacity="${.25 + .5 * hitze}"`) + (m ? strich(m, '#234018', 8) : pfad('M-76,-196 C-60,-120 60,-120 76,-196 C40,-208 -40,-208 -76,-196Z', '#7A2230')) + oval(-14, -218, 4, 5, '#234018') + oval(14, -218, 4, 5, '#234018') + arm(-1) + arm(1) + tr);
}

// Schlauch mit veränderlicher Dicke entlang einer Kurve f(u) → [x, y], u von 0 (Schwanz) bis 1 (Kopf)
function schlauch(f, w, n = 70) {
  const p = [...Array(n + 1)].map((_, i) => f(i / n)), l = [], r = [];
  p.forEach((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(n, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, k = w(i / n) / 2; l.push([q[0] + nx * k, q[1] + ny * k]); r.push([q[0] - nx * k, q[1] - ny * k]); });
  return punkte([...l, ...r.reverse()].map(q => q.map(v => +v.toFixed(1)))) + 'Z';
}
const winkel = (f, u = 1, e = .02) => { const a = f(u - e), b = f(u); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; };
// Schlangenkopf von oben (oben: 1) oder von der Seite, schaut nach rechts, Ursprung = Halsansatz
function schlangenkopf({ x, y, w = 0, s = 1, f = '#5FA05A', d = '#3F7A48', oben = 0, auge = 'offen', maul = 0, zunge = 0, sp = 1 }) {
  const zg = zunge > 0 ? strich(`M150,${oben ? 0 : 6} l${46 * zunge},0 l${26 * zunge},-14 M${150 + 46 * zunge},${oben ? 0 : 6} l${26 * zunge},14`, '#E8404E', 7) : '';
  if (oben) return gruppe(`translate(${x},${y}) rotate(${w}) scale(${s},${s * sp})`, zg + pfad('M-30,-44 C20,-50 40,-78 84,-70 C140,-58 164,-24 164,0 C164,24 140,58 84,70 C40,78 20,50 -30,44Z', f) + form('M0,-14 C40,-30 80,-36 120,0 C80,36 40,30 0,14Z', d) + [-1, 1].map(k => auge === 'zu' ? strich(`M82,${46 * k} q14,${8 * k} 28,0`, '#1C1420', 7) : oval(98, 44 * k, 15, 12, '#FFE27A') + oval(100, 44 * k, 5, 11, '#1C1420')).join('') + oval(150, -10, 4, 4, '#1C1420') + oval(150, 10, 4, 4, '#1C1420'));
  const o = -26 * maul, u = 30 * maul, au = auge === 'zu' ? strich('M62,-34 q18,12 36,0', '#1C1420', 7) : auge === 'x' ? strich('M64,-46 l28,26 M92,-46 l-28,26', '#1C1420', 7) : kreis(80, -34, 19, '#FFE27A') + oval(84, -34, 6, 15, '#1C1420') + (auge === 'wut' ? form('M54,-60 L108,-42 L104,-60Z', f) + strich('M56,-56 L106,-38', '#1C1420', 8) : '');
  return gruppe(`translate(${x},${y}) rotate(${w}) scale(${s},${s * sp})`, (maul ? gruppe(`rotate(${u})`, pfad('M-20,6 C40,12 100,16 142,12 C150,28 130,46 70,48 C20,48 -20,44 -30,40Z', d)) + form(`M0,6 L132,${-6 + o * .6} L126,${20 + u}Z`, '#8A2036') : zg + pfad('M-30,40 C20,50 100,48 146,24 L150,8 L-20,0Z', d))
    + gruppe(`rotate(${o})`, pfad('M-30,-44 C10,-58 40,-78 90,-68 C136,-58 160,-26 158,6 C110,16 30,16 -20,14Z', f) + au + oval(142, -20, 5, 4, '#1C1420') + (maul ? form('M120,10 l8,34 l10,-36Z', '#FFFDF2') : '')));
}
// Ganze Schlange entlang f(u); w = Dicke in der Mitte
function schlange(f, w, o = {}) {
  const c = o.f || '#5FA05A', d = o.d || '#3F7A48', dicke = u => w * Math.min(1, .16 + u * 2.6) * (u > .93 ? 1 - (u - .93) * 3 : 1), n = o.flecken || 13, p = f(1);
  return pfad(schlauch(f, dicke), c) + [...Array(n)].map((_, i) => { const u = .08 + i * .84 / n, q = f(u); return gruppe(`translate(${q[0].toFixed(1)},${q[1].toFixed(1)}) rotate(${winkel(f, Math.max(.03, u)).toFixed(1)})`, form(`M${-w * .36},0 L0,${-dicke(u) * .34} L${w * .36},0 L0,${dicke(u) * .34}Z`, d)); }).join('')
    + (o.ohneKopf ? '' : schlangenkopf({ x: p[0], y: p[1], w: o.kw === undefined ? winkel(f) : o.kw, s: w / 92, f: c, d, ...(o.kopf || {}) }));
}

// Adler im Profil, Ursprung = Füße, etwa 640 hoch. schnabel 0–1 (alt: überlang und krumm), krallen 0–1, federn 0–1, nick = Kopfdrehung
const feder = (x, y, w, s = 1, f = '#6B4A34') => gruppe(`translate(${x},${y}) rotate(${w}) scale(${s})`, pfad('M0,-60 C26,-40 26,20 0,50 C-26,20 -26,-40 0,-60Z', f) + strich('M0,-50V74', K, 4));
const adlerkopf = o => adlerkopf0(o) + (o.band || '');
function adlerkopf0({ alt = 0, sa = alt, schnabel = 1, federn = 1, auge = 'offen', jung = 0 }) {
  const w = federn > .5 ? (alt ? '#D9D2C4' : '#FFF9EA') : '#E8B49A', g = sa ? '#C99A3A' : '#FFC02E';
  const sb = schnabel <= 0 ? pfad('M96,-104 L120,-96 L112,-78 L122,-64 L98,-52Z', '#B98A3E') : pfad(sa ? 'M92,-112 C160,-126 214,-86 206,14 C204,34 184,30 180,8 C174,-36 150,-48 98,-48Z' : `M92,-112 C${misch(110, 160, schnabel)},-118 ${misch(130, 204, schnabel)},-84 ${misch(128, 196, schnabel)},-22 C${misch(120, 168, schnabel)},-46 ${misch(112, 150, schnabel)},-50 98,-48Z`, g) + strich('M100,-78 C126,-82 146,-76 158,-66', '#7A5A1E', 6);
  const kamm = federn > .5 ? 'M-60,40 C-130,-20 -128,-110 -90,-150 L-124,-176 L-62,-178 L-84,-214 L-22,-198 C40,-206 96,-170 104,-112 C112,-70 100,-40 78,-20 C70,20 60,50 50,70Z' : 'M-46,60 C-76,-10 -96,-60 -84,-120 C-70,-180 20,-196 70,-160 C104,-134 110,-80 86,-36 C74,0 56,40 50,70Z';
  return sb + pfad(kamm, w) + (federn > .5 ? strich('M-70,-60 q20,16 34,-4 M-60,-14 q20,16 36,-4', '#B8AC98', 6) : strich('M-40,-110 l0,8 M-60,-70 l0,8 M-30,-40 l0,8', '#B57F66', 7)) + (auge === 'zu' ? strich('M34,-104 q18,14 38,0', '#2A1A14', 8) : kreis(54, -106, 20, '#FFC94A') + oval(58, -106, 10, 11, '#1C1420') + oval(62, -111, 3.5, 3.5, '#fff') + (auge === 'muede' ? form('M32,-108 C36,-132 74,-132 78,-108Z', w) : '')) + strich(auge === 'muede' ? 'M22,-128 L82,-118' : 'M20,-140 L86,-116', alt ? '#8A7F6E' : '#5A4632', 12);
}
function adler({ x, y, s = 1, dir = 1, alt = 0, sa = alt, schnabel = 1, krallen = 1, federn = 1, auge = 'offen', nick = 0, kx = 0, ky = 0, lehne = 0, t = 0, zitter = 0, band = '' }) {
  const b = alt ? '#7A6656' : '#7A4A2C', d = alt ? '#5E4E44' : '#54301C', nackt = federn < .5, hz = zitter * Math.sin(t * 38) * 4, g = alt ? '#C99A3A' : '#FFC02E';
  const fuss = X => glied([[X, -130], [X + 6, -34]], 34, nackt ? '#E0A07E' : g) + [-34, 6, 46].map(v => glied([[X + 6, -26], [X + v + 6, -10]], 22, g) + (krallen > 0 ? pfad(`M${X + v},-22 q${34 * krallen},0 ${36 * krallen},${30 * krallen} q${-20 * krallen},${-10 * krallen} ${-38 * krallen},${-8 * krallen}Z`, alt ? '#8A8272' : '#2A2028') : '')).join('');
  const rumpf = nackt ? 'M-30,-480 C-120,-420 -150,-260 -96,-160 C-40,-100 60,-100 96,-170 C130,-260 100,-420 56,-490Z' : 'M-40,-500 C-150,-430 -190,-250 -150,-130 L-190,20 L-120,-30 L-96,24 L-50,-90 C20,-80 96,-120 120,-210 C140,-320 110,-430 60,-500Z';
  const fl = nackt ? pfad('M-70,-400 C-130,-340 -120,-240 -60,-210 C-20,-240 -10,-330 -30,-390Z', '#D99A7C') : pfad('M-70,-440 C-170,-360 -210,-180 -170,-20 L-130,-70 L-110,-10 L-76,-80 L-50,-40 C0,-140 10,-330 -10,-430Z', d) + [0, 1, 2].map(i => strich(`M${-130 + i * 34},${-300 + i * 26} C${-140 + i * 34},-220 ${-136 + i * 36},-160 ${-120 + i * 36},-120`, K, 4, 'opacity=".6"')).join('');
  const stoppeln = nackt ? [...Array(14)].map((_, i) => strich(`M${-70 + zufall(i) * 130},${-430 + zufall(i * 3) * 260} l-5,12`, '#B57F66', 6)).join('') : [...Array(6)].map((_, i) => strich(`M${20 + (i % 3) * 30},${-380 + Math.floor(i / 3) * 90 + (i % 3) * 20} q14,18 28,0`, d, 6)).join('');
  return gruppe(`translate(${x + hz},${y}) scale(${s * dir},${s}) rotate(${lehne})`, fuss(-24) + fuss(44) + pfad(rumpf, nackt ? '#E8B49A' : b) + stoppeln + fl + gruppe(`translate(${16 + kx},${-500 + ky}) rotate(${nick})`, adlerkopf({ band, alt, sa, schnabel, federn, auge })));
}
// Adler im Flug, von der Seite; schlag –1 (Flügel unten) bis 1 (oben)
function adlerflug({ x, y, s = 1, dir = 1, schlag = 0, w = 0, alt = 0, last = '', gold = 0 }) {
  const b = alt ? '#7A6656' : '#8A5230', d = alt ? '#5E4E44' : '#5A331D', T = -230 * schlag, sp = gold ? '#FFC94A' : d;
  const fl = (o, f) => pfad(`M${-40 + o},-20 C${-90 + o},${T * .7 - 30} ${-190 + o},${T - 40} ${-330 + o},${T * 1.15 - 10} L${-262 + o},${T * .95 + 26} L${-290 + o},${T * .9 + 66} L${-206 + o},${T * .72 + 62} L${-216 + o},${T * .6 + 106} L${-130 + o},${T * .4 + 84} L${-126 + o},${T * .3 + 122} C${-60 + o},60 ${20 + o},50 ${90 + o},10 C${60 + o},-20 ${10 + o},-30 ${-40 + o},-20Z`, f);
  return gruppe(`translate(${x},${y}) scale(${s * dir},${s}) rotate(${w})`, gruppe('translate(70,0) scale(.86)', fl(20, sp)) + pfad('M-190,-6 L-300,-44 L-282,-6 L-312,26 L-180,40Z', '#F4EEDF') + pfad('M-200,0 C-120,-56 60,-70 150,-30 C176,0 160,40 110,52 C0,74 -120,56 -200,24Z', b) + gruppe('translate(150,56) rotate(24) scale(.62)', adlerkopf({ alt })) + [0, 1].map(i => glied([[20 + i * 46, 46], [26 + i * 46, 92]], 18, '#FFC02E') + strich(`M${8 + i * 46},104 l18,-12 l20,14`, '#FFC02E', 11)).join('') + last + fl(0, b));
}
const fisch = (x, y, w, s = 1) => gruppe(`translate(${x},${y}) rotate(${w}) scale(${s})`, pfad('M-90,0 C-50,-50 50,-46 90,0 C50,46 -50,50 -90,0Z', '#9CC4D8') + pfad('M-84,0 L-140,-40 L-126,0 L-140,40Z', '#7AA6BE') + kreis(52, -10, 8, '#1C1420', 0) + strich('M20,-28 q14,28 0,56', '#6F9AB2', 5));

// Baum: Ursprung = Boden. h = Höhe, b = Biegung in Grad an der Spitze, r = Kronenradius
function baum({ x, y, h, b = 0, r = 100, dick = 30, f = '#4FA35A', d = '#37803F', stamm = '#8A5A38', t = 0, blatt = 1 }) {
  const a = b * Math.PI / 180, X = x + h * Math.sin(a) * .8, Y = y - h * Math.cos(a) * (1 - .1 * Math.abs(Math.sin(a))), mx = x + h * .06 * Math.sin(a), my = y - h * .52;
  const st = [...Array(17)].map((_, i) => { const u = i / 16; return [(1 - u) ** 2 * x + 2 * u * (1 - u) * mx + u * u * X, (1 - u) ** 2 * y + 2 * u * (1 - u) * my + u * u * Y]; }), at = u => { const i = Math.min(15, Math.floor(u * 16)), v = u * 16 - i; return [misch(st[i][0], st[i + 1][0], v), misch(st[i][1], st[i + 1][1], v)]; };
  const kr = [[0, -.5, 1], [-.75, 0, .8], [.75, .05, .8], [-.35, .35, .75], [.4, .4, .72], [0, 0, .95]].map(([p, q, k], i) => { const w = 5 * Math.sin(t * 1.6 + i); return [X + (p * Math.cos(a) - q * Math.sin(a)) * r + w, Y + (p * Math.sin(a) + q * Math.cos(a)) * r, k * r * .62]; });
  return pfad(schlauch(at, u => dick * (1 - .55 * u), 16), stamm) + (blatt ? kr.map(q => kreis(...q, f)).join('') + kr.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2] - KW / 2}" fill="${f}"/>`).join('') + kr.slice(0, 4).map(q => strich(`M${q[0] - q[2] * .4},${q[1] + q[2] * .2} q${q[2] * .4},${q[2] * .4} ${q[2] * .8},0`, d, 7)).join('') : '');
}
const regen = (t, n = 60, w = -260, o = .5) => [...Array(n)].map((_, i) => { const u = (t * (1.7 + zufall(i)) + zufall(i * 7)) % 1, x = zufall(i * 3) * 1500 - 60 - Math.max(0, w) + w * u, y = -80 + 2080 * u; return `<path d="M${x.toFixed(0)},${y.toFixed(0)}l${w * .05},76" stroke="#CFE2FF" stroke-width="5" stroke-linecap="round" opacity="${o}"/>`; }).join('');
const wind = (t, n = 9, o = .5, r = -1) => [...Array(n)].map((_, i) => { const u = (t * (.7 + zufall(i) * .5) + zufall(i * 5)) % 1; return `<path d="M${r < 0 ? 1200 - 1700 * u : 1700 * u - 300},${200 + zufall(i * 3) * 1300} q-80,-26 -160,0 t-160,0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${o * Math.sin(u * Math.PI)}"/>`; }).join('');
const flamme = (x, y, s, t, i = 0) => { const h = 1 + .16 * Math.sin(t * 11 + i * 2) + .1 * Math.sin(t * 19 + i); return gruppe(`translate(${x},${y}) scale(${s},${s * h})`, form('M0,-130 C50,-70 62,-20 44,0 H-44 C-62,-20 -40,-60 0,-130Z', '#FF7A2E') + form('M0,-76 C26,-42 32,-14 22,0 H-22 C-32,-14 -22,-34 0,-76Z', '#FFD75A')); };
// Pferd im Galopp, Ursprung = Boden unter dem Bauch; g = Phase, muede 0–1
function pferd({ x, y, s = 1, g = 0, muede = 0, f = '#A8683E', d = '#6E3F24', auge = 'offen', liegt = 0 }) {
  const bein = (X, p, v, c) => { const a = liegt ? 1.25 : .62 * Math.sin(g + p) * (1 - .3 * muede), k = liegt ? .2 : .75 * Math.max(0, Math.cos(g + p)) + .1, L = 150, kx = X + Math.sin(a) * L, ky = -330 + Math.cos(a) * L, b = a - k * (v ? 1 : 1.1); return glied([[X, -330], [kx, ky], [kx + Math.sin(b) * L, ky + Math.cos(b) * L]], 40, c) + pfad(`M${kx + Math.sin(b) * L - 20},${ky + Math.cos(b) * L + 6} h46 l8,30 h-60Z`, '#2A2028'); };
  const nk = liegt ? 60 : 16 * muede + 5 * Math.sin(g);
  return gruppe(`translate(${x},${y}) scale(${s}) rotate(${liegt ? 6 : 3 * Math.sin(g)})`, bein(-150, 2.4, 0, d) + bein(150, 5, 1, d) + strich(`M-210,-420 C-300,-440 ${-340 + 20 * Math.sin(g)},-380 ${-360 + 30 * Math.sin(g * 1.1)},-300`, K, 62) + strich(`M-210,-420 C-300,-440 ${-340 + 20 * Math.sin(g)},-380 ${-360 + 30 * Math.sin(g * 1.1)},-300`, '#3A2420', 52)
    + gruppe(`translate(170,-430) rotate(${nk})`, pfad('M-70,60 C-20,-60 60,-170 120,-220 L128,-272 L160,-226 C190,-214 262,-140 276,-104 C280,-76 250,-62 226,-76 C200,-96 176,-104 160,-110 C140,-50 110,10 64,96Z', f) + pfad(`M-60,30 C-30,-70 50,-190 116,-232 C80,-240 20,-190 -20,-130 C-60,-80 -90,-20 -100,40Z`, '#3A2420') + (auge === 'zu' ? strich('M160,-176 q14,10 28,2', '#1C1420', 7) : kreis(174, -176, 13, '#fff', 0) + kreis(177, -174, 8, '#1C1420', 0)) + kreis(254, -100, 5, '#1C1420', 0))
    + pfad('M-230,-400 C-220,-480 -110,-490 0,-466 C100,-450 180,-500 240,-440 C270,-370 230,-300 160,-286 C40,-264 -80,-270 -160,-290 C-220,-306 -240,-350 -230,-400Z', f) + bein(-170, 0, 0, f) + bein(172, 3.1, 1, f));
}
// Große Zahl oben im Bild: das, was über die ganze Geschichte mitläuft
const zahl = (z, unter, f = '#fff', gr = 200, y = 330) => `<text x="540" y="${y}" ${mitte} font-size="${gr}" font-weight="800" letter-spacing="-6" fill="${f}" stroke="#120E14" stroke-width="22" stroke-linejoin="round" paint-order="stroke">${z}</text>` + (unter ? `<text x="540" y="${y + 66}" ${mitte} font-size="46" font-weight="800" letter-spacing="6" fill="#fff" stroke="#120E14" stroke-width="12" stroke-linejoin="round" paint-order="stroke">${unter}</text>` : '');
