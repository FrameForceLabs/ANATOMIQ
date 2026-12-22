# Folgen 17–25 (englisch): Sprechertext, Szenen, Quellen. python3 texte17.py <17..25>  → n5/<nr>/ (Ordner für redakteur.py start) und n5/<nr>_text.json
import json,os,sys
from z17 import *
import texte12
texte12.th,texte12.do,texte12.sp=th,do,sp
F=texte12.F; F.clear()
F[17]=dict(tid=FO[17],titel='Ice Bath After Lifting: Does It Cost You Muscle?',ruhe='d1',
Z='''h1|1|An ice bath right after *lifting*. Good for recovery, bad for *muscle*?
h2|1,3|It can cost you some *growth*. The question is how *much*.
a1|3|Lifting puts *tension* on your muscle. That switches on a growth signal called *mTOR*.
a2|3|Muscle *stem cells* wake up too. They help the fibers repair and *grow*.
a3|1,3|Cold water cools the muscle and *narrows* its vessels. So less *blood* gets through.
a4|3|In muscle samples, the growth signals stayed *weaker*, and the stem cells barely *multiplied*.
b1|3|Now the test: *twelve weeks* of leg training, with 21 young men in two groups.
b2|3|One group cooled down on a *bike* after each session. Their thighs gained about *309 grams* of muscle.
b3|3|The other group sat in *cold water* instead. Their thighs gained only *103*.
b4|5|In another study, a *cooled* leg built less new muscle protein than the *warm* one.
c1|1|But when you pool *eight* studies, the disadvantage is *small* and uncertain.
c2|2|Strength gains were slightly *lower* too, mainly when only the *trained* muscles were cooled.
c3|6|And the popular reason, less *inflammation*? One small study found *no* difference there.
d1|1|So are ice baths *bad*? It's not that simple. Muscles still *grow* with cold water.
d2|1|Almost every study cooled *right after* training. Waiting *longer* has hardly been tested.
d3|1,2|And most participants were *young men*, for four to twelve weeks.
e1|1,2|Remember: Cold water right after lifting may *slightly* slow muscle growth. The effect is *small*, and other timing is *open*.
e2||Ice bath after training: *yes* or *no*?''',
S=[('Ice bath after lifting?','Person in der Eistonne, Hantel, Oberschenkel mit Fragezeichen.','Ice bath = less muscle?'),('What cold does','Spannung, mTOR, Stammzellen; kaltes Wasser verengt Gefäße; Signale gedimmt.','mTOR signal'),('The 12-week test','Zwei Gruppen: Rad und Kaltwasser; Säulen 309 und 103 Gramm; zwei Beine.','309 g vs. 103 g'),('All studies together','Waage mit kleinem Effekt und breitem Unsicherheitsbalken; Kraft; Entzündung gleich.','Small and uncertain'),('What we don’t know','Zeitachse nach dem Training: direkt danach getestet, später offen; junge Männer.','Later? Hardly tested'),('Remember','Eistonne, kleiner Effekt, Uhr mit Fragezeichen.','Small effect')],
B='Cold water right after lifting can dampen growth signals in the muscle. In a 12-week study, thighs gained 309 g with active recovery and 103 g with cold water. A pooled analysis of eight studies finds only a small, uncertain disadvantage. Almost all studies cooled right after training; later timing has hardly been tested.',
T=['icebath','coldplunge','musclegrowth','recovery','sciencefacts'],V=['Nicht behaupten, Kälte verhindere Muskelwachstum oder sei generell schädlich.','Dass späteres Kühlen unschädlich ist, ist nicht belegt.','Entzündung als Ursache ist beim Menschen nicht gezeigt.'])
F[18]=dict(tid=FO[18],titel='Steroids and Your Heart: Does It Recover After Stopping?',ruhe='d1',
Z='''h1|1,4|Steroids can make your heart muscle *thicker*. Does it shrink back when you *stop*?
h2|1|There's *hope*. But there are *no* guarantees.
a1|5|Androgens dock *directly* onto heart muscle cells and start growth programs.
a2|5|Many users also get *high blood pressure*. So the heart has to pump against more *resistance*.
a3|5|The wall of the left chamber gets *thicker*. And part of that is *scar-like* tissue, not muscle.
a4|5|And what we know about that scarring comes partly from studies in *rats*.
b1|4|Researchers compared *140* experienced lifters, aged 34 to 54. Users had about *44 grams* more heart muscle.
b2|4|With each beat, their left chamber pumped out *52 percent* of its blood. In non-users, it was *63*.
b3|4|It also *relaxed* and filled less well between beats.
b4|4|Is that just an *athlete's heart*? No. The non-users were trained lifters *too*, and their hearts pumped better.
c1|1|Now the good news. In Oslo, users were followed for *16 years*.
c2|1|In the *15* who quit, heart mass ended up *similar* to non-users.
c3|1|In those who *kept using*, it stayed *higher*, and the heart still pumped weaker than in non-users.
d1|1,5|But these groups are *small*. And some former users still had a slightly *thick* heart.
d2|5|Can the *scar tissue* go away? In humans, nobody *knows*.
d3|2|Where high blood pressure was *treated*, hearts pumped better. That's a *link*, not proof.
e1|1,5|Remember: After stopping, a thickened heart can *partly* recover. But that's *not* guaranteed.
e2||Did you know that part of this growth *isn't* muscle?''',
S=[('Thick heart, forever?','Großes Herz im Schnitt mit dicker Wand, Pfeile nach innen, Fragezeichen.','Does it shrink back?'),('Why it gets thick','Androgen dockt an Herzzelle; Blutdruck; Wand mit Bindegewebe; Ratte.','Muscle + scar tissue'),('140 lifters compared','44 Gramm mehr; Auswurf 52 gegen 63 Prozent; Füllung; Sportlerherz-Mythos.','52% vs. 63%'),('16 years in Oslo','Zeitachse; Aussteiger auf Niveau der Nichtnutzer; weiter Nutzende höher.','15 who quit'),('What stays open','Kleine Gruppen, Narbengewebe mit Fragezeichen, Blutdruckmanschette.','Scar tissue: unknown'),('Remember','Herz vorher und nachher.','Partly, not guaranteed')],
B='Long-term steroid users had thicker, weaker-pumping hearts than trained non-users in a study of 140 lifters. In a small Oslo cohort followed for 16 years, heart mass in the 15 people who quit was similar to non-users. These are observational data from small groups; whether scar tissue disappears in humans is unknown.',
T=['steroids','hearthealth','bodybuilding','cardiology','sciencefacts'],V=['Rückbildung nicht als gesichert für jeden darstellen: kleine Beobachtungsstudien.','Kein Beweis, dass Blutdruckmedikamente die Erholung verursachen.','Nicht behaupten, Narbengewebe bilde sich beim Menschen zurück.','Keine Aussagen zu Mengen oder „sicheren“ Kuren.'])
F[19]=dict(tid=FO[19],titel='Weight Loss Shots and Sudden Vision Loss: What’s Behind It?',ruhe='d1',
Z='''h1|1,2|A weight loss shot, and suddenly *one* eye sees *worse*?
h2|1,2|It's *very rare*. But health agencies now *warn* about it.
a1|3|It's called *NAION*. Think of it as a *stroke* of the optic nerve.
a2|3|Where the nerve leaves the eye, its fibers squeeze through a *narrow* opening.
a3|3|If blood flow *drops*, the fibers swell and press on the tiny vessels. Nerve cells *die*.
a4|3|The result: *sudden*, usually *painless* vision loss in one eye.
b1|1|Europe's drug agency reviewed several large studies on *semaglutide*, the ingredient in well-known weight loss shots.
b2|1|In people with type 2 diabetes who took it, the risk was about *twice* as high.
b3|1|That's roughly *one extra case* for every 10,000 people treated for a year.
b4|2|And in November 2026, the US agency required a warning for *all* GLP-1 drugs.
c1|1,5|So do these shots make you *blind*? That's the *wrong* conclusion.
c2|1|The *relative* risk goes up. But the absolute risk, for each single person, stays *very small*.
c3|4,5|And studies *disagree* on how much: from about *1.3 times* the risk up to *four times*.
d1|3|Diabetes, high blood pressure and sleep apnea raise the risk *too*. That blurs the *picture*.
d2|2,3|*How* could the drugs do it? Nobody *knows* yet. And there's no proven treatment.
d3|1,2|So don't stop on your *own*. But sudden vision loss means: see a doctor *right away*.
e1|1,2|Remember: This eye condition is *very rare*. But *sudden* vision loss is always an *emergency*.
e2||Had you ever *heard* of this before?''',
S=[('One eye, suddenly worse?','Spritze und zwei Augen, eines verdunkelt.','Suddenly worse?'),('Optic nerve stroke','Auge im Schnitt, Sehnerv durch enge Öffnung, Schwellung drückt Gefäße.','NAION'),('What agencies found','Zwei Säulen, etwa doppelt; Raster mit 10.000 Punkten, einer mehr; Warnhinweis.','+1 in 10,000 per year'),('Relative vs. absolute','Lupe auf kleine Säulen; Spanne 1,3 bis 4.','×1.3 to ×4'),('What’s unclear','Andere Risikofaktoren, Fragezeichen am Mechanismus, Arzt.','See a doctor right away'),('Remember','Auge, Uhr.','Very rare, but urgent')],
B='NAION is a kind of stroke of the optic nerve. Europe’s drug agency lists it as a very rare side effect of semaglutide, and in November 2026 the FDA required a warning for all GLP-1 drugs. The absolute risk stays very small and the mechanism is unknown. Sudden vision loss needs a doctor right away. Never stop a medicine on your own.',
T=['glp1','semaglutide','eyehealth','naion','sciencefacts'],V=['Zusammenhang aus Beobachtungsstudien nicht als bewiesene Ursache darstellen.','Keine einzelne Risikozahl als gesichert ausgeben, die Schätzungen reichen von etwa 1,3- bis 4-fach.','Keinen Mechanismus als Tatsache erklären.','Nicht zum eigenständigen Absetzen raten.'])
F[20]=dict(tid=FO[20],titel='Alcohol After Training: What Happens to Your Muscle?',ruhe='d1',
Z='''h1|1|Train *hard*, then party *hard*?
h2|1|One study shows what that does to your *muscle*. And protein only *partly* saves you.
a1|3|After training, a *switch* flips in your muscle cells. It's called *mTOR*.
a2|3|It gives the go: build *new* muscle protein. That peaks in the first few *hours*.
a3|3|In lab studies on cells, alcohol *dampens* that switch.
b1|1|Now the test in people. *Eight* young men did strength and cardio, then drank as much as on a *binge*.
b2|1|With protein *and* alcohol, the muscle built *24 percent* less new protein than with protein alone.
b3|1|With alcohol and carbs instead of protein, it was even *37 percent* less.
b4|1|So protein makes up for it? Only partly. It *softens* the effect, but it doesn't *cancel* it.
c1|2|A second study looked at the growth *signals* in both men and women, after squats.
c2|2|In men, they were *weaker* three hours after training. After five hours, the difference was *gone*.
c3|2|In women, there was *no* clear effect. But that doesn't prove it's *harmless* for them.
c4|1,2|And both studies are *tiny*: eight people in one, nineteen in the other.
d1|1,3|Now the catch: they measured *hours*. Not muscle growth over *weeks*.
d2|3|According to one review, there was *no* long-term study in people who lift.
d3|1,3|And a *single beer*? These studies can't tell you. They tested *large* amounts.
e1|1,3|Remember: A lot of alcohol after training slowed muscle building for *hours*. What that means *long term* is open.
e2||Which training *question* should we check next?''',
S=[('Train hard, party hard?','Hantel und Gläser, dazwischen Muskel mit Fragezeichen.','Party after training?'),('The switch','Schalter mTOR, Ribosom baut Eiweißkette; Alkohol dämpft (Labor).','mTOR = build'),('The test','Acht Männer; Säulen 100, minus 24, minus 37 Prozent.','−24% and −37%'),('Men and women','Signalkurven nach 3 und 5 Stunden für Männer; Frauen kein klarer Effekt.','3 hours vs. 5 hours'),('What wasn’t measured','Stoppuhr gegen Kalender; leere Akte; ein Bier mit Fragezeichen.','Hours, not weeks'),('Remember','Glas, Uhr, offener Kalender.','Hours, not weeks')],
B='In a small crossover study with eight young men, binge-level drinking after training cut the building of new muscle protein by 24 percent, even with protein, and by 37 percent with carbs instead. This was measured over hours, not weeks. Long-term studies in people who lift were missing, and a single beer was not tested.',
T=['alcohol','musclegrowth','protein','training','sciencefacts'],V=['Nicht behaupten, Alkohol bremse nachweislich den Muskelzuwachs über Wochen.','Keine Aussage über mäßige Mengen, auch nicht, dass ein Bier unbedenklich oder schädlich sei.','Fehlenden Effekt bei Frauen nicht als Unbedenklichkeit darstellen.'])
F[21]=dict(tid=FO[21],titel='Ferritin: Normal Blood Count, Empty Iron Stores?',ruhe='d1',
Z='''h1|3|Your blood count looks *normal*. But your iron stores could be almost *empty*.
h2|2,3|One value shows it: *ferritin*. But it can *fool* you.
a1|3|*Hemoglobin* carries the oxygen in your blood. To build it, your body needs *iron*.
a2|3|The *reserves* are stored in ferritin, mostly in your liver and bone marrow.
a3|3|When iron runs short, the body empties these *stores* first. So ferritin *drops*.
a4|3|Hemoglobin falls *last*. Only then is it called iron deficiency *anemia*.
b1|3|That means: the first *two* of three stages happen with a completely *normal* hemoglobin.
b2|2,3|In studies, about *15 to 35 percent* of female athletes were iron deficient. In male athletes, about *3 to 11*.
b3|1,2|After hard training, a hormone called *hepcidin* also slows iron uptake in the gut for a few *hours*.
c1|2,4|But ferritin can *mislead*. With *inflammation* in the body, it goes up, and the stores look fuller than they are.
c2|2|Hard training can do that too. So one review suggests resting *12 to 24 hours* before the blood test.
c3|1,2,3|And there's no single *cutoff*. Different reviews use *different* limits for athletes.
d1|5|In one trial, iron eased *fatigue* a little in women with low ferritin. But the manufacturer *paid* for it.
d2|1,2|So take iron just in *case*? No. Without a deficiency, it can even do *harm*.
d3|1,2|Let a *doctor* look at both values together.
e1|2,3|Remember: Normal hemoglobin does *not* mean full iron stores. *Ferritin* shows them, but inflammation can hide a *shortage*.
e2||Was ferritin on your *last* blood test?''',
S=[('Normal, but empty?','Laborblatt mit gutem Hämoglobin, daneben fast leerer Eisentank.','Normal, but empty?'),('Stores empty first','Rotes Blutkörperchen, Leber und Knochenmark mit Ferritin; Tank leert sich, Hämoglobin fällt zuletzt.','Stores go first'),('Three stages','Drei Stufen, zwei mit normalem Hämoglobin; Sportlerinnen und Sportler; Hepcidin am Darm.','Stage 1 + 2: normal Hb'),('When ferritin misleads','Entzündung hebt den Pegel; Uhr 12 bis 24 Stunden; verschiedene Grenzlinien.','Looks fuller than it is'),('Just take iron?','Studie mit Müdigkeit, Hersteller bezahlt; Verbot ohne Mangel; Arzt.','No iron without a deficiency'),('Remember','Hämoglobin und Ferritin nebeneinander.','Check both')],
B='Iron deficiency starts in the stores: ferritin falls long before hemoglobin does. In studies, about 15 to 35 percent of female athletes were affected. But inflammation and hard training can push ferritin up and hide a shortage. Iron without a proven deficiency does not help and can do harm. A doctor should look at both values together.',
T=['ferritin','irondeficiency','bloodwork','athletes','sciencefacts'],V=['Keine Schwelle als feste Diagnose darstellen, Grenzwerte sind uneinheitlich.','Normales oder hohes Ferritin schließt einen Mangel bei Entzündung nicht sicher aus.','Keine Empfehlung zur Selbstbehandlung mit Eisen oder zu Eisenmengen.','Nutzen gegen Müdigkeit ohne Blutarmut nur bei Frauen, kleiner Effekt, herstellerfinanziert.'])
F[22]=dict(tid=FO[22],titel='Ibuprofen After Training: Does It Kill Your Gains?',ruhe='d1',
Z='''h1|1,2|*Ibuprofen* after training. Does it *kill* your gains?
h2|1,2,3|That seems to depend on *how much*, how long, and even on your *age*.
a1|6|After hard training, your muscle makes small messengers called *prostaglandins*. They trigger *pain* and inflammation.
a2|5,6|And they *probably* help wake up muscle *stem cells*.
a3|5|Ibuprofen *blocks* the enzymes that make them. That means less pain, but maybe less of a growth *signal* too.
a4|5|That idea comes mostly from *animal* studies, plus one small study with eight men.
b1|1|Now the training test. *Young* adults, eight weeks of leg work, and *a lot* of ibuprofen every day.
b2|1|After that, their thigh muscle had grown by *3.7 percent*. In the comparison group, it was *7.5*.
b3|1|But the comparison group took a little *aspirin*, not a *placebo*. So the effect versus nothing is *unclear*.
c1|2|In a second study with young adults, a *moderate* amount made *no* difference compared with placebo.
c2|3|And in *older* adults, the muscle even grew a bit *more* with ibuprofen.
c3|3|Why? Nobody *knows*. It's one single study, and *not* a recommendation.
d1|2,4|Does it at least help with *soreness*? In training studies, *hardly*.
d2|4|Strength and recovery didn't get any *better* either.
d3|1,2,3|And all these studies are *small*, with 15 to 40 people.
d4|4|Painkillers also have *risks* for your stomach, kidneys and heart. So ask a *doctor*.
e1|1,2|Remember: A moderate amount *didn't* slow growth in one study. A lot, every day, did in *young* adults, compared with aspirin.
e2||Do you take painkillers for *sore* muscles?''',
S=[('Does it kill gains?','Tablette, Hantel, Muskel mit Fragezeichen.','Kills your gains?'),('What it blocks','Enzym bildet Prostaglandine; Ibuprofen hemmt; Schmerz und Stammzelle; Tierdaten.','Less pain, less signal?'),('Young adults, a lot','Säulen 3,7 gegen 7,5 Prozent; Vergleich war Aspirin.','3.7% vs. 7.5%'),('Two other studies','Moderate Menge gleich hoch; Ältere sogar mehr, Fragezeichen.','Not the same everywhere'),('Soreness and risks','Muskelkater kaum besser; kleine Studien; Magen, Niere, Herz.','Hardly helps soreness'),('Remember','Zwei Karten: moderat und viel.','Amount matters')],
B='Does ibuprofen block muscle growth? In one study, young adults taking a lot every day gained about half as much thigh muscle as a comparison group on a little aspirin. With a moderate amount, another study found no difference from placebo. All studies are small. Painkillers carry their own risks, so ask a doctor.',
T=['ibuprofen','musclegrowth','soreness','painkillers','sciencefacts'],V=['Keinen absoluten Effekt gegenüber „nichts“ behaupten: Vergleich war niedrig dosiertes ASS.','Ergebnis bei Älteren nicht als Empfehlung darstellen.','Satellitenzell- und COX-2-Daten als Tier- bzw. Kleinstudien kennzeichnen.','Keine individuelle Schmerzbehandlung empfehlen.'])
F[23]=dict(tid=FO[23],titel='Finasteride: Why There’s Now a Warning Card in the Box',ruhe='d1',
Z='''h1|1|A pill for *hair loss*. And in Europe, a *warning card* now comes with it.
h2|1|The reason is serious: *suicidal thoughts*.
a1|6|The drug is called *finasteride*. It blocks an *enzyme* in your body.
a2|6|That enzyme turns testosterone into a much stronger hormone: *DHT*.
a3|6|In sensitive hair roots on the scalp, DHT makes the hair *shrink*. So less DHT means *slower* hair loss.
b1|1,2|In 2025, Europe's drug agency reviewed the data. Its conclusion: suicidal thoughts are a *side effect* of the tablets.
b2|1|The basis was mainly *reports* sent in by patients and doctors. Most of them involved the *hair loss* tablet.
b3|1,3|The card lists what to *watch* for: low mood, depression, suicidal thoughts, and sexual problems.
b4|2,3|And it says: don't wait. Get *medical advice* right away.
c1|1|How *often* does it happen? Unknown, says the agency. And unknown does *not* mean never.
c2|1|Reports alone can't tell you how *common* something is. They only show that there's a *signal*.
c3|1|For finasteride *sprays* against hair loss, the agency found *no* evidence of this.
d1|5|A large Swedish study looked at men over *50*. With finasteride, depression was *more* common.
d2|5|For suicide itself, the difference was *not* clear. And a link isn't *proof*.
d3|6|One idea: the enzyme also makes *calming* substances in the brain. But that's mostly *animal* data.
e1|1|Remember: It's a *recognized* side effect of the tablets. How often it happens is *unknown*.
e2||Not doing well? You're *not alone*. There's help, day and night. It's in the *description*.''',
S=[('A card in the box','Tablettenschachtel mit Karte, Kopf mit lichtem Haar.','Why a warning card?'),('How it works','Testosteron, Enzym, DHT; Haarwurzel schrumpft; Hemmung.','Less DHT'),('What the agency found','Behördenakte, Meldungen, Karte mit drei Punkten, Arzt.','Side effect, 2025'),('How often?','Stapel Meldungen, durchgestrichene Prozentzahl; Spray ohne Belege.','Unknown ≠ never'),('What studies show','Zwei Säulen Depression; Suizid unklar; Gehirn mit Fragezeichen, Maus.','A link, not proof'),('Remember','Karte, Fragezeichen.','Recognized, frequency unknown')],
B='Europe’s drug agency confirmed suicidal thoughts as a side effect of finasteride tablets in 2025. How often it happens is unknown. The hair loss tablets now come with a patient card. If you take them and notice low mood, get medical advice right away. You are not alone. US: call or text 988. UK and Ireland: Samaritans 116 123. Germany: 0800 1110111. Other countries: findahelpline.com.',
T=['finasteride','hairloss','mentalhealth','drugsafety','sciencefacts'],V=['Keine Häufigkeit nennen oder andeuten: Meldedaten erlauben keine Berechnung.','Die schwedische Kohorte betraf Männer ab 50, nicht junge Männer mit Haarausfall; kein Kausalbeweis.','Der Neurosteroid-Mechanismus ist eine Hypothese, überwiegend aus Tierdaten.','Hilfsangebote in der Beschreibung nennen; keine Methoden, nichts Reißerisches.'])
F[24]=dict(tid=FO[24],titel='Hard Training: Does It Weaken Your Immune System?',ruhe='d1',
Z='''h1|1|After a hard workout, immune cells in your blood *crash*. Are you *unprotected* now?
h2|2|Scientists still *argue* about that.
a1|1|When you exercise hard, your body releases the stress hormone *adrenaline*.
a2|1|It pulls immune cells off the vessel *walls* and into your *blood*.
a3|1|In long, hard sessions, natural *killer cells* can go up as much as *ten times*.
a4|1|Then comes the *drop*: one to two hours later, *lymphocytes* are 30 to 60 percent below where they started.
a5|1|After about a *day*, the numbers are back to normal.
b1|1|The old idea: this is an *open window* for germs.
b2|1,6|The new idea: the cells aren't gone. They *move* into the lungs, gut and bone marrow, to stand *guard*.
b3|1,6|But that was shown in *mice*. In humans, it's never been directly *proven*.
c1|3,9|In the week after a marathon, almost *13 percent* of runners reported an infection. In the comparison group, it was *2.2*.
c2|1|But that's *self-reported*. In another study, lab tests confirmed only *11 of 37* reported infections.
c3|1,2|And travel, crowds, stress and too little *sleep* play a role *too*.
d1|4|Regular exercise looks *good*: in six studies, active people had a *31 percent* lower risk of infection.
d2|4|That's a *link*. It doesn't *prove* that exercise protects you.
d3|7|And the *cold*? One review found no evidence that cold *alone* weakens immune function.
e1|1,2|Remember: Fewer immune cells in your *blood* doesn't automatically mean less *protection*.
e2||Do *you* get sick after a race?''',
S=[('Unprotected now?','Gefäß mit Abwehrzellen, danach fast leer, Schild mit Fragezeichen.','Unprotected?'),('Up, then down','Adrenalin löst Zellen von der Gefäßwand; Kurve steigt, fällt, normal nach einem Tag.','30–60% below start'),('Two explanations','Offenes Fenster mit Keimen gegen Wanderung in Lunge, Darm, Knochenmark; Maus.','Window or patrol?'),('Marathon data','Läufer 13 gegen 2,2 Prozent; Labor 11 von 37; Reise, Menge, Schlaf, Stress.','11 of 37 confirmed'),('The bigger picture','Risiko 31 Prozent niedriger, Zusammenhang; Thermometer und Schneeflocke.','31% lower risk'),('Remember','Blutgefäß und Schild.','Blood ≠ whole body')],
B='After long, hard exercise, lymphocytes in the blood drop 30 to 60 percent and recover within about a day. Whether that weakens you is debated: in mice, the cells move into tissue such as the lungs and gut. In observational studies, regularly active people had a 31 percent lower risk of infection. That is a link, not proof.',
T=['immunesystem','marathon','training','openwindow','sciencefacts'],V=['Die Wanderung der Zellen in Lunge und Darm ist nur bei Mäusen gezeigt, nicht als Tatsache für Menschen darstellen.','Marathon-Infekte beruhen auf Selbstauskunft und sind oft nicht laborbestätigt.','31 Prozent weniger Infektrisiko sind Beobachtungsdaten.','Der Kälte-Review misst Immunwerte, nicht Erkrankungen.'])
F[25]=dict(tid=FO[25],titel='Creatine for Your Brain: Does It Make You Smarter?',ruhe='d1',
Z='''h1|4|Creatine for your *muscles*? Sure. But for your *brain*?
h2|4,8|Your brain uses the *same* energy buffer. But does that make you *smarter*?
a1|4|Nerve cells constantly burn *ATP*, the energy currency of your cells.
a2|4|Phosphocreatine hands over a *phosphate*, and rebuilds ATP in a *flash*.
a3|4,8|Your brain makes some creatine *itself*. The rest has to cross the *blood-brain barrier*, a kind of border control.
a4|8|There, a transporter lets only a *limited* amount through.
b1|4|So with supplements, creatine in the brain usually rises by just *3 to 10 percent*.
b2|4|In some studies, it didn't rise at *all*. In muscle, the increase is clearly *bigger*.
c1|1|And what about *thinking*? A 2024 analysis pooled *16* controlled studies with almost 500 people.
c2|1|For overall thinking and planning, there was *no* detectable difference from placebo.
c3|1,10|For *memory*, it found a small plus. But it counted several tests from the *same* people separately. That makes the data look bigger than they are.
c4|9|Europe's food safety agency reviewed the evidence. Its conclusion: an effect on thinking is *not* proven.
d1|1,2|Do *older* people benefit more? The analyses *contradict* each other.
d2|6|And the famous *sleep loss* study? Just *15* people, and one very large serving.
d3|7|*Vegetarians*? That's one study with young women, and we know of *no* repeat.
e1|4,9|Remember: Supplements raise creatine in the brain by only a *few percent*. Whether that helps your memory is *open*.
e2||What have *you* heard about creatine and the brain?''',
S=[('Creatine for the brain?','Pulverdose, Muskel mit Haken, Gehirn mit Fragezeichen.','Smarter with creatine?'),('The energy buffer','Nervenzelle; ATP und Phosphokreatin; Blut-Hirn-Schranke mit Transporter.','PCr → ATP'),('What gets in','Pegel Gehirn plus 3 bis 10 Prozent; Muskel deutlich mehr.','+3 to 10%'),('Does it help thinking?','16 Studien; gleiche Säulen; Gedächtnis mit doppelt gezählten Tests; EFSA.','Not proven'),('Who might benefit?','Karten Ältere, Schlafmangel, Vegetarier mit Fragezeichen.','15 people'),('Remember','Gehirn mit kleinem Pegel, Fragezeichen.','Open question')],
B='Your brain uses creatine as an energy buffer, just like muscle. But supplements usually raise brain creatine by only 3 to 10 percent. A 2024 meta-analysis found no difference for overall thinking; its small memory effect counts tests from the same people more than once. The EFSA sees no proven effect on thinking.',
T=['creatine','brainhealth','supplements','memory','sciencefacts'],V=['Kein Hirn-Booster und kein gesicherter Gedächtnis-Effekt.','Schlafentzug-Befund nur aus kleiner Studie mit sehr hoher Einzeldosis, nicht auf normale Einnahme übertragen.','Vegetarier-Befund ist eine Einzelstudie mit jungen Frauen.','Keine Aussage zu Demenz oder Hirnerkrankungen.'])
if __name__=='__main__':
    for n in ([int(x) for x in sys.argv[1:]] or F): texte12.baue(n)
