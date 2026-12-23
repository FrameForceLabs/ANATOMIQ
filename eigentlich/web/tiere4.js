// Tiere ab Folge 33. Ursprung = Boden, Blick nach rechts.
// g = Laufphase, wirr = 0..1 Beine verknoten, zahlen = Nummern an den Beinen
function tausendfuss({ x, y, s = 1, dir = 1, g = 0, geht = 1, wirr = 0, auge = 'offen', mund = 'laecheln', t = 0, mono, zahlen = 0, braue = 0 }) {
  const f = mono || '#D9663E', d = mono || '#A8452A', N = 9, seg = [];
  for (let i = 0; i < N; i++) seg.push([-400 + i * 82, -112 - (geht ? 16 * Math.sin(g - i * .7) : 0) - wirr * 34 * Math.sin(i * 1.7)]);
  const bein = (i, k) => { const [X, Y] = seg[i], p = g - i * .7 + k * 3.14, w = wirr * (zufall(i * 7 + k * 3) - .5) * 230;
    const a = geht ? 34 * Math.sin(p) : 0, h = geht ? 26 * Math.max(0, Math.cos(p)) : 0, ex = X + 8 + a + w + (k ? -18 : 18), ey = -Math.max(0, h) - wirr * 40 * zufall(i + k);
    return strich(`M${X},${Y + 20} Q${(X + ex) / 2 + 30 - w * .6},${(Y + ey) / 2 - 8} ${ex},${ey}`, mono || (k ? '#6A2A1C' : '#8A3A24'), 17); };
  const kx = seg[N - 1][0] + 96, ky = seg[N - 1][1] - 52, wk = 7 * Math.sin(t * 2.6);
  const au = X => auge === 'zu' ? strich(`M${X - 18},-26 q18,14 36,0`, '#1C1014', 8) : mono ? kreis(X, -26, 14, '#FFE27A', 0) : kreis(X, -28, 25, '#FFFDF2') + kreis(X + 5 + (auge === 'quer' ? 8 * Math.sin(t * 7) : 0), -26, 11, '#1C1014', 0);
  return gruppe(`translate(${x},${y}) scale(${s * dir},${s})`, seg.map((_, i) => bein(i, 1)).join('') + seg.map(([X, Y], i) => oval(X, Y, 56, 48, i % 2 ? d : f)).join('') + seg.map((_, i) => bein(i, 0)).join('')
    + gruppe(`translate(${kx},${ky})`, strich(`M-6,-60 q-10,-60 ${-30 + wk},-84 M30,-58 q26,-52 ${62 + wk},-60`, d, 13) + kreis(-36 + wk, -144, 13, d, 0) + kreis(92 + wk, -118, 13, d, 0) + kreis(0, 0, 80, f) + au(-6) + au(46)
      + (braue ? strich('M-30,-66 l44,-12 M66,-66 l-40,-14', d, 9) : '') + (mono ? '' : mund === 'auf' ? oval(28, 32, 18, 14, '#5A1A1E') : strich(mund === 'traurig' ? 'M0,42 q28,-20 54,0' : 'M0,26 q28,28 54,-2', '#3A140E', 8)))
    + (zahlen ? seg.map(([X], i) => i < zahlen ? `<text x="${X}" y="52" text-anchor="middle" font-size="44" font-weight="800" fill="#fff" stroke="#120E14" stroke-width="10" paint-order="stroke"${dir < 0 ? ` transform="translate(${2 * X},0) scale(-1,1)"` : ''}>${i + 1}</text>` : '').join('') : ''));
}
