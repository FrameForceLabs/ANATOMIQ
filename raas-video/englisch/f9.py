ALT="nachanabolika"; DBID="n20261218-0110-02"; FOLGE="09"
TITEL="After Steroids: Does Your Testosterone Come Back?"; THEMA="Nach Anabolika: Kommt das eigene Testosteron zurück? (Englisch)"
MUSIK={"titel":"two faced · purc","bpm":148,"start":47.03,"einsatz":3,"ruhe":35,"anker":{"h2":3,"d2":35}}
AUFBAU={"rows":5,"nsec":6,"outro":"f2","cta":"f2"}
KAPITEL=["After stopping","The control loop","The gap","What studies show","Normal level, all good?","Where knowledge ends","Remember"]
GRENZEN=["Die 48,2 Prozent nicht auf alle Nutzer übertragen: Einzelklinik, behandlungssuchende Männer.","Nicht behaupten, Anabolika hätten niedrige Werte sicher verursacht: Querschnittsdaten.","Keine Medikamente oder Schemata für einen „Neustart“ nennen."]
TAGS=["testosterone","steroids","hormones","menshealth","recovery","healthfacts"]
TEXT="Outside testosterone tells the brain there is enough hormone. The signals LH and FSH are turned down, and your own production goes quiet. After stopping, that leaves a gap. In a British clinic cohort, hormones returned to normal in 48.2 percent. In Copenhagen, 27.2 percent of ex-users still had low levels years later. These are observational data, and sperm and mental health sometimes recover more slowly. Sources: Eur J Endocrinol 2023, Endocr Connect 2023, PLoS One 2016, Addiction 2015."
QUELLEN={7:"Endocrine Society, ENDO 2023 press release (Jayasena)"}
ZEILEN=[("h1","You come off steroids, and your body makes *hardly any* testosterone of its own.",[2,6]),("h2","For some, it stays that way for *years*.",[4]),
("a1","Normally, it's a control loop: the brain sends the messengers *LH* and *FSH* to the testicles.",[5,6]),("a2","Outside androgens tell the brain: there's *enough* hormone. So it turns those signals *down*.",[5,2]),("a3","Without the signal, the testicles go *quiet*. They make less testosterone and sperm, and they *shrink*.",[2,6]),
("b1","After stopping, the outside hormone disappears. But your own system is still *turned down*.",[2,6]),("b2","That leaves a *gap*, with little testosterone.",[2,6]),("b3","For some, the restart takes months. For others, *years*, or it stays incomplete.",[2,4]),
("c1","In a British clinic with 641 men, hormones went back to normal in *48.2 percent*.",[1]),("c2","That does *not* mean the rest never recover. The follow-up was incomplete.",[1,7]),("c3","In Copenhagen, *27.2 percent* of ex-users still had low testosterone years later.",[4]),("c4","That's a *link*. Nobody knows if their levels were already low *before*.",[4]),
("d1","Many believe: once testosterone is *normal*, everything has recovered.",[2]),("d2","But sperm, testicle size and *mental health* sometimes recover more slowly.",[2]),("d3","In one small survey, *29 percent* had a depressive episode during withdrawal.",[3]),
("e1","How long the restart takes has *hardly* been studied systematically. A dedicated guideline is *missing*.",[2]),("e2","If you have symptoms, let a *doctor* interpret your values.",[5]),
("f1","Remember: outside testosterone *switches off* your own production. The restart can take *years*.",[2,4],1.6),("f2","Did you know that mental health can take *longer* than the hormone level? Tell me in the *comments*!",[2])]
ANKER={}; BILD={}; CODE=[]
KOPF=r"""// Folge 9 (English): After steroids. Zeiten auf dem Takt (148 bpm).
window.HOOK = { l1: '!{AFTER} STEROIDS?', l2: 'Does your testosterone come back?' };
window.CTA = { head: 'YOUR OPINION COUNTS', l1: 'Mind slower than', l2: 'the level? !{↓ Comments}' };
window.KW = {
  phys: /^(testosterone|brain|testicles|testicle|sperm|hormone|hormones|androgens|signal|signals|body|system|production|mental|health)$/,
  drug: /^(steroids|outside|Outside|stopping|withdrawal|restart)$/,
  warn: /^(hardly|any|down|shrink|quiet|gap|little|incomplete|low|depressive|missing|not|longer)$/,
  evid: /^(LH|FSH|percent|641|link|survey|doctor|guideline|normal|Remember|clinic|comments)$/ };"""
