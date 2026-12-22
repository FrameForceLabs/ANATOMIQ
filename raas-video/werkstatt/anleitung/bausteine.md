# Alle Bausteine (automatisch aus dem Code erzeugt, vollständig)
`Name(Parameter) [x0,y0,x1,y1] o: Option=Vorgabe → Rückgabe`. Die eckige Klammer ist der belegte Platz bei x = y = 0 und s = 1 (bei Bausteinen mit w/h/r mit den Beispielmaßen aus dem Katalogbild). Body mit m = 1 ist 188 breit. Fehlt sie, ergibt sich die Größe aus den Parametern.

**Schrift, Linien, Kästen**
T(p, x, y, str, o) o: size=28, lh=fs, font=F.cond, weight=400, fill=C.ink, anchor=start, ls, italic, opacity, halo, haloColor=C.paper, accentWeight=600, accent=C.rust
Arrow(p, d, o) o: color=C.ink, sw=2, dash, both → .path .head .head2 .len
Inhib(p, d, o) o: color=C.blue, sw=4, dash, bar=20 → .path .bar .len
Callout(p, ax, ay, lx, ly, str, o) [-106,-58,177,36] o: anchor, shoulder=24, color=C.ink, sw=1.3, dot=3.6, size=26 → .line .text
Dim(p, x1, y1, x2, y2, label, o) [-166,-31,166,6] o: opacity=.85, off=-10, size=20
Box(p, x, y, w, h, o) [-200,-80,200,80] o: fill=rgba(243,238,227,.92), stroke=C.ink, sw=1.6, title, th=40, tfill=C.ink, tsize=22, tcolor=C.paper, corner
Detail(p, sx, sy, sr, cx, cy, r, label, o) o: fill=C.paper, labAng=-2.3 → .inner .lines .src .ring .lab .bgc
samplePath(path, n=240)
Card(p, x, y, w, h, title, o) [-200,-80,200,80] o: fill=rgba(243,238,227,.94), th=54, tfill=C.ink, num, ncol=C.rust, tsize=30
LabSheet(p, x, y, w, rows, o) [-220,-90,220,104] o: rh=62, tfill=C.ink, title=BEFUND · BLUT, sub, fs=30, ux=w, vx=100 → .rows .h
Vessel(p, x, y, w, h, o) [0,-94,360,94] o: wall=34, lumen=#F2D3C8 → .y0 .y1 .wt
riseBar(A, p, x, w, y0, yTop, col, t, d=.7)
Tubeway(p, d, col, w=18, o) o: dash

**Marken, Messgeräte, Texte**
Badge(p, x, y, n, o) [-19,-19,19,19] o: r=19, fill=C.ink, stroke=none, color=C.paper
Stamp(p, x, y, str, col, o) [-153,-50,153,50] o: rot=-6, size=40, w=360, h=size, fill=rgba(243,238,227,.9), dy=0
popStamp(A, g, t, x, y, gain=1)
Tag(p, x, y, str, o) [-69,-19,69,19] o: size=26, w, anchor, fill=C.ink, stroke=none, weight=600, color=C.paper, font=F.cond, ls → .w
Trend(p, x, y, dir, col, s=1) [-16,-20,16,20]
StudyTag(p, x, y, str, o) [0,-20,241,21] o: size=20, w, anchor, fill=#FBF8F1, col=C.ink2, dash=null, tcol=C.ink2, weight=500 → .w .h
Gauge(p, x, y0, y1, vmin, vmax, o) [-18,-116,73,116] o: zone, step=2, major=10, unit= → .zone .yOf
Calendar(p, x, y, s=1, big='7', small='Tage') [-56,-68,56,60]
Counter(p, x, y, o) [-86,-46,86,46] o: label → .num
Token(p, x, y, label, o) [-34,-21,34,21] o: size=24, w, fill=C.ochreL, stroke=C.ink, color=C.ink, font=F.cond → .w
Mark(p, x, y, ok, s=1) [-30,-30,30,30]

**Organe, Zellen, Moleküle, Dinge**
Ion(p, x, y, kind, o) [-13,-13,13,13] o: r=13, label=true
TMol(p, x, y, r=16, o) [-14,-16,14,16] o: fill=C.rust, label=T
Testosterone(p, x, y, L=48, o) [-105,-170,286,69] o: sw=4, col=C.ink, fill=rgba(232,207,149,.35) → .L
iconMuscle(p, x, y, s=1, col=C.rosa) [-92,-25,92,26]
iconBone(p, x, y, s=1) [-104,-59,104,59]
iconRBC(p, x, y, s=1) [-69,-41,76,53]
iconSkin(p, x, y, s=1) [-80,-62,80,52]
iconFollicle(p, x, y, s=1) [-70,-66,70,50]
iconProstate(p, x, y, s=1) [-59,-92,59,72]
iconBreast(p, x, y, s=1) [-70,-50,71,50]
iconBrain(p, x, y, s=1) [-74,-68,76,53]
iconLiver(p, x, y, s=1) [-92,-52,88,46]
iconLarynx(p, x, y, s=1) [-62,-70,62,70]
iconLoop(p, x, y, s=1, col=C.red) [-57,-47,51,57]
iconDumbbell(p, x, y, s=1, strike=false) [-51,-19,51,19]
RBC(p, x, y, r=30, o) [-30,-30,30,30] o: rot=0, tilt=1, fill=C.red, sw, inner=#D06A58
RBCside(p, x, y, w=160, o) [-80,-36,80,36] o: fill=C.red
Tube(p, x, y, w, h, o) [-38,-134,38,100] o: fillTop=.08, plasma=#EBD49A, cap=true, frac=0 → .set .yOf .top .bot .x0 .w
Lipo(p, x, y, r, kind='LDL', o) [-53,-53,54,54] o: dots=true, apoAng=160, kn=6, label, ly=30, ls=24, lcol=C.ink → .apoB .kringle
Liver(p, x, y, s=1, o) [-154,-96,154,69] o: portal, fill=#A9573F, gall=true → .portal
Kidney(p, x, y, s=1, o) [-118,-121,150,150] o: flip, vessels=true, fill=#B86452
Glomerulus(p, x, y, r=120, o) [-120,-150,192,132] o: seed=5, scar → .caps .tuft .scar
Pill(p, x, y, s=1, o) [-52,-41,52,41] o: rot=-30, c2=#F4EFE6, c1=C.blue
Syringe(p, x, y, s=1, o) [-101,-80,117,71] o: rot=-30, fill=C.ochreL
GelTube(p, x, y, s=1) [-80,-56,85,54]
DNA(p, x, y, h=160, o) [-34,-80,34,80] o: rot=0, w=34
Clot(p, x, y, s=1) [-70,-54,126,60]
iconHeart(p, x, y, s=1, col='#B85A48') [-80,-86,75,70]
Drop(p, x, y, s=1, col=C.red) [-48,-70,48,70]
TGmol(p, x, y, s=1) [-30,-78,264,78]
iconSugar(p, x, y, s=1) [-34,-32,34,44]
iconGlass(p, x, y, s=1) [-30,-44,30,42]
Enzyme(p, x, y, r, label, col=C.green) [-40,-40,35,81] → .setMouth
Body(p, x, y, s=1, m=0, col=C.ink2) [-46,-104,46,112] → .setCol
PowderTub(p, x, y, s=1, label='Kreatin') [-58,-78,58,60]
Steak(p, x, y, s=1) [-70,-54,71,49]
Shaker(p, x, y, s=1) [-38,-78,38,60]
WaterGlass(p, x, y, s=1, lvl=.15) [-34,-50,34,50]
Plate(p, x, y, s=1) [-104,-34,70,32]
Thyroid(p, x, y, s=1) [-68,-60,68,52]
Flame(p, x, y, s=1) [-40,-62,40,58]
DialysisIcon(p, x, y, s=1) [-50,-72,83,72]
DocIcon(p, x, y, s=1) [-50,-66,50,66]
BodyCell(p, x, y, kind, s=1) [-46,-46,46,46]
UrineCup(p, x, y, s=1, col=C.urine) [-46,-64,46,56]
Hepato(p, x, y, r) [-69,-80,69,80] → .body .dmg
Gut(p, x, y, s=1) [-203,-89,200,70]
Eye(p, x, y, s=1, scl='#E6CF4A') [-80,-36,80,36]
CoffeeCup(p, x, y, s=1, col='#8A5A1E') [-46,-64,46,56]
Person(p, x, y, s=1, col=C.ink2) [-34,-60,34,32]
BileDuct(p, x, y, s=1) [-130,-60,130,40] → .plug
Marrow(p, x, y, s=1) [-139,-63,139,63]
Mito(p, cx, cy, rx, ry, o) [-150,-80,150,80] o: rot=0, sick, sw=3, fill, inner, cristae, dna, ribo → .outer .inner
Spark(p, x, y, r=14, col=C.red) [-14,-14,14,14]
Proton(p, x, y, r=12) [-12,-12,12,12]
RespChain(p, x, y, w, o) [0,-77,426,148] o: top=Intermembranraum, bottom=Matrix
Electron(p, x, y, r=11) [-11,-11,11,11]
Macrophage(p, x, y, s=1) [-97,-89,97,92]
CD38(p, x, y, s=1) [-36,-82,36,6] → .head
Cardiomyocyte(p, x, y, w=360, h=130) [-192,-65,192,65]
Neuron(p, x, y, s=1) [-166,-150,360,140] → .soma .den
Can(p, x, y, s=1, label='NAD⁺') [-60,-112,60,96]
TestTube(p, x, y, s=1) [-44,-122,44,104]
