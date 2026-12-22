// Musterkatalog: zeichnet jedes Piktogramm in eine Kachel (automatisch eingepasst) mit Aufruf und Größe bei s = 1
const ITEMS = [
  // [Titel, Herkunft, Zeichenfunktion(p) → zeichnet um (0,0)]
  ['Kidney(p,x,y,s)', 'kit_lab', p => Kidney(p, 0, 0, 1)],
  ['Glomerulus(p,x,y,r)', 'kit_lab', p => Glomerulus(p, 0, 0, 120)],
  ['Liver(p,x,y,s)', 'kit_lab', p => Liver(p, 0, 0, 1)],
  ['iconHeart(p,x,y,s)', 'kit_lab', p => iconHeart(p, 0, 0, 1)],
  ['iconBrain(p,x,y,s)', 'kit', p => iconBrain(p, 0, 0, 1)],
  ['Thyroid(p,x,y,s)', 'bib/niere', p => Thyroid(p, 0, 0, 1)],
  ['Gut(p,x,y,s)', 'bib/leber', p => Gut(p, 0, 0, 1)],
  ['BileDuct(p,x,y,s)', 'bib/leber', p => BileDuct(p, 0, 0, 1)],
  ['Eye(p,x,y,s)', 'bib/leber', p => Eye(p, 0, 0, 1)],
  ['Marrow(p,x,y,s)', 'bib/blutwerte', p => Marrow(p, 0, 0, 1)],
  ['iconLiver(p,x,y,s)', 'kit', p => iconLiver(p, 0, 0, 1)],
  ['iconMuscle(p,x,y,s)', 'kit', p => iconMuscle(p, 0, 0, 1)],
  ['iconBone(p,x,y,s)', 'kit', p => iconBone(p, 0, 0, 1)],
  ['iconSkin(p,x,y,s)', 'kit', p => iconSkin(p, 0, 0, 1)],
  ['iconFollicle(p,x,y,s)', 'kit', p => iconFollicle(p, 0, 0, 1)],
  ['iconProstate(p,x,y,s)', 'kit', p => iconProstate(p, 0, 0, 1)],
  ['iconBreast(p,x,y,s)', 'kit', p => iconBreast(p, 0, 0, 1)],
  ['iconLarynx(p,x,y,s)', 'kit', p => iconLarynx(p, 0, 0, 1)],
  ['iconRBC(p,x,y,s)', 'kit', p => iconRBC(p, 0, 0, 1)],
  ['iconLoop(p,x,y,s,col)', 'kit', p => iconLoop(p, 0, 0, 1)],
  ['iconDumbbell(p,x,y,s,strike)', 'kit', p => iconDumbbell(p, 0, 0, 1, false)],
  ['Neuron(p,x,y,s)', 'bib/mitochondrien', p => Neuron(p, 0, 0, 1)],
  ['Mito(p,cx,cy,rx,ry,o)', 'bib/mitochondrien', p => Mito(p, 0, 0, 150, 80)],
  ['Cardiomyocyte(p,x,y,w,h)', 'bib/mitochondrien', p => Cardiomyocyte(p, 0, 0, 360, 130)],
  ['Hepato(p,x,y,r)', 'bib/leber', p => Hepato(p, 0, 0, 80)],
  ['BodyCell(p,x,y,kind,s) blut', 'bib/niere', p => BodyCell(p, 0, 0, 'blut', 1)],
  ['BodyCell … leber', 'bib/niere', p => BodyCell(p, 0, 0, 'leber', 1)],
  ['BodyCell … muskel', 'bib/niere', p => BodyCell(p, 0, 0, 'muskel', 1)],
  ['BodyCell … nerv', 'bib/niere', p => BodyCell(p, 0, 0, 'nerv', 1)],
  ['BodyCell … haut', 'bib/niere', p => BodyCell(p, 0, 0, 'haut', 1)],
  ['BodyCell … fett', 'bib/niere', p => BodyCell(p, 0, 0, 'fett', 1)],
  ['Macrophage(p,x,y,s)', 'bib/mitochondrien', p => Macrophage(p, 0, 0, 1)],
  ['RBC(p,x,y,r,o)', 'kit_lab', p => RBC(p, 0, 0, 30)],
  ['RBCside(p,x,y,w,o)', 'kit_lab', p => RBCside(p, 0, 0, 160)],
  ['Clot(p,x,y,s)', 'kit_lab', p => Clot(p, 0, 0, 1)],
  ['Drop(p,x,y,s,col)', 'kit_lab', p => Drop(p, 0, 0, 1)],
  ['Vessel(p,x,y,w,h,o)', 'kit_lab', p => Vessel(p, 0, 0, 360, 120)],
  ['Tube(p,x,y,w,h,o)', 'kit_lab', p => Tube(p, 0, 0, 60, 200)],
  ['Lipo(p,x,y,r,kind) LDL', 'kit_lab', p => Lipo(p, 0, 0, 50, 'LDL')],
  ['Lipo … HDL', 'kit_lab', p => Lipo(p, 0, 0, 40, 'HDL')],
  ['DNA(p,x,y,h,o)', 'kit_lab', p => DNA(p, 0, 0, 160)],
  ['TGmol(p,x,y,s)', 'kit_lab', p => TGmol(p, 0, 0, 1)],
  ['Testosterone(p,x,y,L,o)', 'kit', p => Testosterone(p, 0, 0, 48)],
  ['TMol(p,x,y,r,o)', 'kit', p => TMol(p, 0, 0, 16)],
  ['Enzyme(p,x,y,r,label,col)', 'kit_lab', p => Enzyme(p, 0, 0, 40, 'CK')],
  ['CD38(p,x,y,s)', 'bib/mitochondrien', p => CD38(p, 0, 0, 1)],
  ['RespChain(p,x,y,w,o)', 'bib/mitochondrien', p => RespChain(p, 0, 0, 420)],
  ['Proton(p,x,y,r) · Electron(p,x,y,r) · Spark(p,x,y,r,col)', 'bib/mitochondrien', p => { Proton(p, -60, 0, 12); Electron(p, 0, 0, 11); Spark(p, 60, 0, 14); }],
  ['Ion(p,x,y,kind) na/k/cl', 'lib', p => { Ion(p, -50, 0, 'na'); Ion(p, 0, 0, 'k'); Ion(p, 50, 0, 'cl'); }],
  ['Token(p,x,y,label,o)', 'kit_lab', p => Token(p, 0, 0, 'ATP', { size: 28 })],
  ['Mark(p,x,y,ok,s) ✓/✗', 'kit_lab', p => { Mark(p, -40, 0, true, 1); Mark(p, 40, 0, false, 1); }],
  ['Trend(p,x,y,dir,col,s) ↑ ↓ ~', 'kit_lab', p => { Trend(p, -60, 0, 1, C.red, 1); Trend(p, 0, 0, -1, C.green, 1); Trend(p, 60, 0, 0, C.ink2, 1); }],
  ['Pill(p,x,y,s,o)', 'kit_lab', p => Pill(p, 0, 0, 1)],
  ['Syringe(p,x,y,s)', 'kit_lab', p => Syringe(p, 0, 0, 1)],
  ['GelTube(p,x,y,s)', 'kit_lab', p => GelTube(p, 0, 0, 1)],
  ['Can(p,x,y,s,label)', 'bib/mitochondrien', p => Can(p, 0, 0, 1, 'NAD⁺')],
  ['TestTube(p,x,y,s)', 'bib/mitochondrien', p => TestTube(p, 0, 0, 1)],
  ['PowderTub(p,x,y,s,label)', 'bib/niere', p => PowderTub(p, 0, 0, 1)],
  ['Shaker(p,x,y,s)', 'bib/niere', p => Shaker(p, 0, 0, 1)],
  ['Steak(p,x,y,s)', 'bib/niere', p => Steak(p, 0, 0, 1)],
  ['Plate(p,x,y,s)', 'bib/niere', p => Plate(p, 0, 0, 1)],
  ['WaterGlass(p,x,y,s,lvl)', 'bib/niere', p => WaterGlass(p, 0, 0, 1, .4)],
  ['CoffeeCup(p,x,y,s)', 'bib/leber', p => CoffeeCup(p, 0, 0, 1)],
  ['UrineCup(p,x,y,s)', 'bib/niere', p => UrineCup(p, 0, 0, 1)],
  ['iconGlass(p,x,y,s)', 'kit_lab', p => iconGlass(p, 0, 0, 1)],
  ['iconSugar(p,x,y,s)', 'kit_lab', p => iconSugar(p, 0, 0, 1)],
  ['Flame(p,x,y,s)', 'bib/niere', p => Flame(p, 0, 0, 1)],
  ['DialysisIcon(p,x,y,s)', 'bib/niere', p => DialysisIcon(p, 0, 0, 1)],
  ['DocIcon(p,x,y,s)', 'bib/niere', p => DocIcon(p, 0, 0, 1)],
  ['Calendar(p,x,y,s,big,small)', 'kit_lab', p => Calendar(p, 0, 0, 1, '7', 'Tage')],
  ['Body(p,x,y,s,m) m=0', 'bib/niere', p => Body(p, 0, 0, 1, 0)],
  ['Body … m=1 (viel Muskeln)', 'bib/niere', p => Body(p, 0, 0, 1, 1)],
  ['Person(p,x,y,s,col)', 'bib/leber', p => Person(p, 0, 0, 1)],
  ['Counter(p,x,y,o)', 'kit_lab', p => Counter(p, 0, 0)],
  ['Gauge(p,x,y0,y1,vmin,vmax,o)', 'kit_lab', p => Gauge(p, 0, -100, 100, 0, 10)],
  ['StudyTag(p,x,y,str,o)', 'kit_lab', p => StudyTag(p, 0, 0, 'Xu 2024 · 16 RCTs')],
  ['Tag(p,x,y,str,o)', 'kit', p => Tag(p, 0, 0, 'Pill-Tag')],
  ['Stamp(p,x,y,str,col,o)', 'kit', p => Stamp(p, 0, 0, 'MYTHOS', C.red, { size: 40, w: 300 })],
  ['Badge(p,x,y,n,o)', 'lib', p => { Badge(p, -40, 0, 1); Badge(p, 40, 0, 2); }],
  ['Box(p,x,y,w,h,{title})', 'lib', p => Box(p, -200, -80, 400, 160, { title: 'BOX · TITEL' })],
  ['Card(p,x,y,w,h,title,o)', 'kit', p => Card(p, -200, -80, 400, 160, 'KARTE')],
  ['LabSheet(p,x,y,w,rows,o)', 'kit_lab', p => LabSheet(p, -220, -90, 440, [{ name: 'Kreatinin', unit: 'mg/dl', ref: '' }, { name: 'eGFR', unit: 'ml/min', ref: '' }])],
  ['Arrow(p,d,o) · Inhib(p,d,o)', 'lib', p => { Arrow(p, 'M-160,-30 L60,-30', { sw: 4 }); Inhib(p, 'M-160,40 L60,40', { sw: 4 }); }],
  ['Dim(p,x1,y1,x2,y2,label,o)', 'lib', p => Dim(p, -160, 0, 160, 0, '2,3 mm')],
  ['Callout(p,ax,ay,lx,ly,str,o)', 'lib', p => { el('circle', { cx: -100, cy: 30, r: 6, fill: C.rust }, p); Callout(p, -100, 30, 40, -40, 'Beschriftung'); }],
];
const FLK = ["400 20px 'Plex Cond'", "700 20px 'Plex Cond'", "400 20px 'Plex Mono'", "600 20px 'Plex Mono'", "italic 400 20px 'Plex Serif'"];
// Aufruf: katalog.html?seite=1 (4 Seiten, 4 × 6 Kacheln) oder ?kompakt=1 (alles auf einem Bild, für die Zeichenanleitung)
Promise.all(FLK.map(f => document.fonts.load(f))).then(function draw() {
  const stage = document.getElementById('stage'), q = new URLSearchParams(location.search), kompakt = q.get('kompakt'); makeDefs(stage);
  const W0 = kompakt ? 1600 : 1080, cols = kompakt ? 10 : 4, tw = kompakt ? 160 : 250, th = kompakt ? 172 : 290, ox = kompakt ? 0 : 40, oy = kompakt ? 0 : 120;
  const per = kompakt ? ITEMS.length : 24, page = kompakt ? 1 : +(q.get('seite') || 1), H0 = kompakt ? Math.ceil(ITEMS.length / cols) * th : 1920;
  stage.setAttribute('width', W0); stage.setAttribute('height', H0); stage.setAttribute('viewBox', `0 0 ${W0} ${H0}`);
  el('rect', { x: 0, y: 0, width: W0, height: H0, fill: C.paper }, stage);
  if (!kompakt) {
    T(stage, 40, 62, `MUSTERKATALOG · SEITE ${page}/${Math.ceil(ITEMS.length / per)}`, { size: 34, font: F.mono, weight: 600, ls: 2 });
    T(stage, 40, 96, 'Kachel = automatisch eingepasst · „s=1: B×H“ = echte Größe bei Maßstab 1', { size: 22, font: F.mono, fill: C.ink2 });
  }
  const A = new Anim(), rand = kompakt ? 3 : 6, fuss = kompakt ? 44 : 96; window.KATALOG = [];
  ITEMS.slice((page - 1) * per, page * per).forEach((it, i) => {
    const cx = ox + (i % cols) * tw, cy = oy + Math.floor(i / cols) * th;
    el('rect', { x: cx + rand, y: cy + rand, width: tw - 2 * rand, height: th - 2 * rand, fill: '#FBF8F1', stroke: C.ink4, 'stroke-width': 1.5 }, stage);
    const holder = G(stage), inner = G(holder);
    let err = null; try { it[2](inner); } catch (e) { err = e.message; }
    A.run(1e4);
    let bb = { x: 0, y: 0, width: 1, height: 1 }; try { bb = inner.getBBox(); } catch (e) {}
    const k = Math.min(1.6, (tw - (kompakt ? 24 : 44)) / Math.max(1, bb.width), (th - fuss) / Math.max(1, bb.height)), g = `${Math.round(bb.width)}×${Math.round(bb.height)}`;
    holder.setAttribute('transform', `translate(${cx + tw / 2},${cy + (kompakt ? 8 : 24) + (th - fuss) / 2}) scale(${k.toFixed(3)}) translate(${-(bb.x + bb.width / 2)},${-(bb.y + bb.height / 2)})`);
    window.KATALOG.push([it[0], g]);
    if (kompakt) {
      const n = it[0].replace(/\([^)]*\)/g, '').trim();
      T(stage, cx + tw / 2, cy + th - 20, n, { size: n.length > 17 ? 11.5 : 14, font: F.mono, weight: 600, anchor: 'middle' });
      T(stage, cx + tw / 2, cy + th - 8, err ? 'FEHLER' : g, { size: 10.5, font: F.mono, fill: err ? C.red : C.ink3, anchor: 'middle' });
    } else {
      T(stage, cx + 14, cy + th - 44, it[0], { size: it[0].length > 26 ? 14 : 16, font: F.mono, weight: 600 });
      T(stage, cx + 16, cy + th - 24, err ? 'FEHLER: ' + err.slice(0, 40) : `${it[1].replace('bib/', '')} · s=1: ${g}`, { size: 14, font: F.mono, fill: err ? C.red : C.ink3 });
    }
    if (err) console.error('KATALOG', it[0], err);
  });
  window.N_PAGES = Math.ceil(ITEMS.length / per); window.READY = true;
});
