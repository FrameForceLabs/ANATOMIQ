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
// Affe, sitzend. arm = [[x,y],...] vorderer Arm, arm2 hinterer; blick -1..1; last = Bild in der Hand (am Armende)
function affe({ x, y, s = 1, dir = 1, t = 0, auge = 'offen', mund = 'zu', arm, arm2, nick = 0, f = '#8A5E3E', d = '#6A4430', g = '#F0CFA8', last = '', last2 = '', braue = 0, lehne = 0, blick = 0 }) {
  arm = arm || [[70, -210], [120, -110], [70, -50]]; arm2 = arm2 || [[-60, -210], [-120, -110], [-60, -40]]; const w = 10 * Math.sin(t * 1.6), e = arm[arm.length - 1], e2 = arm2[arm2.length - 1];
  const au = X => auge === 'zu' ? strich(`M${X - 15},-24 q15,13 30,0`, '#1C1014', 7) : kreis(X, -26, 20, '#FFFDF2') + kreis(X + 5 + 6 * blick, -24, 11, '#1C1014', 0) + kreis(X + 9 + 6 * blick, -29, 4, '#fff', 0);
  return gruppe(`translate(${x},${y}) scale(${s * dir},${s}) rotate(${lehne})`, strich(`M-90,-40 C-200,-20 ${-240 + w},-140 ${-180 + w},-220 q30,-40 50,0`, K, 32) + strich(`M-90,-40 C-200,-20 ${-240 + w},-140 ${-180 + w},-220 q30,-40 50,0`, d, 22) + glied(arm2, 40, d) + kreis(e2[0], e2[1], 25, g) + last2
    + pfad('M-104,0 C-140,-110 -100,-250 0,-254 C100,-250 140,-110 104,0Z', f) + form('M-56,-14 C-80,-100 -54,-196 6,-198 C66,-196 84,-100 60,-14Z', g) + pfad('M-120,0 C-130,-60 -20,-74 -10,0Z', d) + pfad('M120,0 C130,-60 20,-74 10,0Z', d)
    + gruppe(`translate(6,-306) rotate(${nick})`, kreis(-98, -14, 34, f) + kreis(98, -14, 34, f) + kreis(-98, -14, 18, g, 0) + kreis(98, -14, 18, g, 0) + pfad('M-98,-10 C-100,-112 100,-112 98,-10 C96,60 60,84 0,84 C-60,84 -96,60 -98,-10Z', f) + form('M0,-42 C24,-84 84,-62 78,-18 C96,10 74,70 0,72 C-74,70 -96,10 -78,-18 C-84,-62 -24,-84 0,-42Z', g) + au(-34) + au(34)
      + (braue ? strich('M-56,-62 l36,-8 M56,-62 l-36,-8', d, 8) : '') + strich('M-7,14 l5,6 M9,14 l-5,6', '#8A5A3E', 6) + (mund === 'auf' ? oval(0, 46, 19, 15, '#5A1A1E') : mund === 'streng' ? strich('M-22,46 h44', '#5A2A1E', 7) : strich(mund === 'traurig' ? 'M-24,50 q24,-20 48,0' : 'M-24,40 q24,22 48,0', '#5A2A1E', 7)))
    + glied(arm, 42, f) + kreis(e[0], e[1], 26, g) + last);
}
// Hecht im Wasser, Mittelpunkt = Körpermitte; maul 0..1
function hecht({ x, y, s = 1, dir = 1, t = 0, w = 0, maul = 0, auge = 'offen', wund = 0, flosse = 1, f = '#7E9A5A', d = '#5A7440' }) {
  const a = 16 * flosse * Math.sin(t * 5), m = 16 * maul;
  return gruppe(`translate(${x},${y}) scale(${s * dir},${s}) rotate(${w})`, pfad(`M-300,0 L${-430},${-90 + a} L${-396},${a * .6} L${-430},${90 + a}Z`, d) + pfad('M-190,-70 L-250,-150 L-120,-84Z', d) + pfad('M-190,64 L-240,140 L-120,74Z', d)
    + pfad('M-310,0 C-240,-96 -20,-104 130,-74 L200,-50 L200,50 L130,72 C-20,98 -240,92 -310,0Z', f) + form('M-280,20 C-180,86 20,88 130,64 L196,46 L190,16 C40,50 -160,54 -280,20Z', '#DDE3B0') + [...Array(12)].map((_, i) => oval(-230 + i * 32, -34 + 26 * (i % 2), 13, 9, '#C9D08A')).join('')
    + gruppe(`rotate(${m} 170 20)`, pfad('M170,12 L396,14 C412,20 408,40 390,42 L190,62Z', '#C9D08A')) + gruppe(`rotate(${-m * .7} 170 -10)`, pfad('M168,-62 C220,-60 300,-34 400,-22 C420,-14 418,8 398,12 L170,24Z', f) + (maul > .1 ? [0, 1, 2, 3, 4].map(i => pfad(`M${240 + i * 34},14 l8,22 l10,-22Z`, '#fff')).join('') : '')
      + (auge === 'zu' ? strich('M196,-36 q18,12 36,0', '#1C2014', 8) : kreis(214, -38, 23, '#FFF3B0') + kreis(219, -37, 10, '#1C2014', 0) + (auge === 'muede' ? pfad('M188,-42 C192,-70 236,-70 240,-42Z', d) : '')) + (wund ? kreis(398, -6, 13 + 5 * wund, '#D8483E', 0) + (wund > 1 ? strich('M370,-26 l30,14 M376,4 l28,-6', '#D8483E', 8) : '') : ''))
    + pfad(`M60,30 q-30,${60 + a} -80,${70 + a} q10,-50 30,-76Z`, d));
}
