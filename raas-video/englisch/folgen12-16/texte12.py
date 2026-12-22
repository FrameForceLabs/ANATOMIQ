# Folgen 12–16 (englisch): Sprechertext, Szenen, Quellen. python3 texte12.py <12..16>  → n5/<nr>/ (Ordner für redakteur.py start) und n5/<nr>_text.json
import json,os,sys
from z import *
END=" For education only: no instructions, no dosing, not medical advice."
M={"titel":"two faced · purc","bpm":148,"start":45.41,"einsatz":4,"ruhe":36}
F={}
F[12]=dict(tid='n20261218-0236-02',titel='Gyno: Why Steroids Can Grow Breast Tissue in Men',ruhe='d1',
Z='''h1|1|A *male* hormone, and a man grows *breast tissue*?
h2|1,5|It's called gynecomastia. And the key is a *ratio*.
a1|1|Men make estrogen too. And most of it is made from *testosterone*.
a2|1,5|An enzyme called *aromatase* does that, mainly in fat, muscle and skin.
a3|1|Normally, the body makes about *100 times* more androgen than estrogen.
a4|1|Add a lot of androgen from *outside*, and aromatase turns part of it into estrogen. So estrogen climbs too.
b1|1,5|In breast tissue, it works like a *scale*: androgens hold growth back, estrogen drives it.
b2|1,5|If the scale tips toward *estrogen*, a firm disc of gland tissue grows under the nipple.
b3|1,5|That's *not* fat. Fat without extra gland tissue is called *pseudogynecomastia*.
c1|3|Researchers surveyed 90 Norwegian men with at least a year of steroid use. *32* reported breast growth.
c2|3|But that's *self-reported*. It doesn't tell us how common it really is.
c3|4|In one Indian clinic, steroid use often stayed *hidden*: four percent in routine records, 39 percent after targeted questions.
d1|1,2|So does it go away when the steroids *stop*? Not always.
d2|1|Fresh tissue can shrink back. But after about a *year*, it often scars, and then it rarely shrinks much.
d3|2|How often it stays after *steroids*? There are no solid numbers.
d4|1,6|And there can be *other* causes. So get it checked by a doctor.
e1|1|Remember: It's the *ratio* that counts. And after about a year, breast tissue *rarely* goes away on its own.
e2||Did you know the difference between *gland* and *fat*?''',
S=[('Male, but breast tissue?','Oberkörper im Schnitt mit Drüsenkörper unter der Brustwarze, Testosteron daneben.','Testosterone → breast?'),('Aromatase','Testosteron geht in die Aromatase, Östradiol kommt heraus; Fett, Muskel, Haut; 100 zu 1.','Aromatase'),('The scale','Waage Androgen gegen Östrogen; Brust im Schnitt: Drüse gegen Fett.','Gland, not fat'),('What surveys show','90 Figuren, 32 hervorgehoben; zwei Säulen 4 und 39 Prozent.','32 of 90'),('Does it go away?','Zeitachse: frisches Gewebe, nach etwa einem Jahr Narbe; offene Akte, andere Ursachen.','After ~1 year: scar'),('Remember','Waage und Zeitachse.','Ratio + time')],
B='Why can a male hormone lead to breast tissue? The enzyme aromatase turns part of testosterone into estrogen. If estrogen outweighs androgen at the breast, gland tissue grows. In a survey, 32 of 90 long-term steroid users reported it (self-reported, not representative). After about a year the tissue often scars and rarely shrinks back.',
T=['gynecomastia','steroids','aromatase','hormones','sciencefacts'],V=['Keine Häufigkeit bei Anabolika-Nutzern als repräsentativ darstellen.','Keine Rückbildungsrate nach Anabolika behaupten.','Keine Behandlungsempfehlungen; Abklärung gehört in ärztliche Hand.'])
F[13]=dict(tid='n20261218-0236-03',titel='High CK After Training: Normal or Dangerous?',ruhe='d1',
Z='''h1|1|Your CK is *ten times* the limit. And all you did was *leg day*?
h2|1,6|That can be *normal*. But not always.
a1|1,2|CK, creatine kinase, is a muscle *enzyme*. It helps recycle energy.
a2|1|When you lower a weight, the muscle works while it *stretches*. That can overstretch its fibers.
a3|1|Their outer layer gets *leaky*, and CK slowly seeps into the blood.
a4|1|That's why CK often peaks *two to six days* later, often together with the soreness.
b1|1|In one review, CK in untrained people rose to as much as *33 times* their starting level.
b2|1,4|In one study, *over half* the people had CK values above 2,000 after four days.
b3|3|And in athletes, even the *upper limit* is about twice as high as in moderately active people.
b4|3|That's from *one* study of 728 Greek athletes. It may not fit everyone.
c1|1|So does a higher CK mean a *better* workout? No.
c2|1|CK varies a *lot*, even in the same person. Some people simply react *more* than others.
c3|1|As your body adapts, the rise gets *smaller*. CK doesn't measure progress.
d1|5,6|When does it get *serious*? There's no single cutoff.
d2|5|One US military guideline uses *50 times* normal as a guide for active people.
d3|5,6|Symptoms and kidney values matter *more*. Cola-colored urine is a *warning sign*, but often missing.
d4|6|Muscle disease can raise CK too. Let a *doctor* judge.
e1|1,3,5|Remember: High CK after training is *often* harmless. *Timing*, workout and symptoms count.
e2||Has a lab result ever *scared* you?''',
S=[('CK alarm','Laborblatt mit rotem CK-Wert, Beinmuskel, Hantel.','CK ×10'),('How CK gets out','Muskelfaser wird gedehnt, Hülle undicht, CK sickert ins Blut; Kurve über Tage.','2 to 6 days'),('What was measured','Säule bis 33-fach; Hälfte der Gruppe; Obergrenzen im Vergleich.','up to 33×'),('Not a score','Zwei sehr verschiedene CK-Kurven, durchgestrichener Pokal.','No progress meter'),('When it gets serious','Skala ohne feste Grenze, Niere, Urinbecher colafarben, Arzt.','No single cutoff'),('Remember','Uhr, Hantel, Beschwerden.','Timing counts')],
B='CK ten times above the limit after leg day? Hard, unfamiliar training can push creatine kinase far up, often peaking two to six days later. Athletes have higher reference limits. But there is no single cutoff for danger, and a high value does not rule out a muscle disease. Symptoms, timing and kidney values matter.',
T=['creatinekinase','bloodwork','legday','training','sciencefacts'],V=['Zahlenschwellen nur als Orientierung, keine allgemeine CK-Grenze für Rhabdomyolyse.','Athleten-Normwerte stammen nur von griechischen Sportlern.','Ein hoher Wert nach Training schließt eine Muskelerkrankung nicht aus.'])
F[14]=dict(tid='n20261218-0236-04',titel='Lp(a): The Cholesterol Number Your Test Doesn’t Show',ruhe='d1',
Z='''h1|2|Your LDL is *perfect*. So your cholesterol is *fine*?
h2|2|Not necessarily. One *inherited* value is missing from the standard test.
a1|2|It's called *lipoprotein little a*, or Lp(a) for short.
a2|2|The liver builds an *LDL* particle and attaches a long protein tail.
a3|2|Like LDL, it slips into the *artery wall* and leaves cholesterol behind.
a4|2|It also carries oxidized fats. They promote *inflammation* and *calcium buildup*, even in the aortic valve.
b1|2|How much you have is over *90 percent* genetic.
b2|2|Can you *train* or *diet* it away? Barely.
b3|2|Diet, exercise and fasting hardly *move* it. But they do help with your *other* risk factors.
c1|2|Genetic studies support that it's a *cause* of heart attacks, strokes and narrowed heart valves.
c2|2|The higher the level, the higher the risk. Very high levels roughly *double* it.
c3|1,3|European guidelines from 2025 flag values above *50* as raising the risk, measured in milligrams per deciliter.
c4|4,5|By estimates, that's about *one in five* people.
c5|1,2,3|Their advice for adults: measure it at least *once* in your life.
d1|6|So what if you *lower* it? In over 8,000 heart patients, the drug pelacarsen cut it by *78 percent*.
d2|6|But heart attacks and other events did *not* become less common.
d3|6|So whether lowering it *protects* you is still open. Other drugs are being tested.
e1|1,2|Remember: Lp(a) is *inherited*, and the standard test doesn't *show* it. Measuring it *once* shows where you stand.
e2||Have you ever *heard* of this value before?''',
S=[('Good LDL, all good?','Zwei Laborblätter mit gutem LDL, auf dem zweiten taucht Lp(a) auf.','LDL perfect?'),('The particle','LDL-Kugel mit langer Apo(a)-Kette; Teilchen in der Gefäßwand; Klappe mit Kalk.','Lipoprotein(a)'),('In your genes','DNA; Hantel und Teller daneben, Pegel bewegt sich kaum.','over 90% genetic'),('The risk','Herz, Hirn, Klappe; Skala mit Marke 50; eine von fünf Personen; Röhrchen einmal.','1 in 5'),('Does lowering help?','Säule fällt um 78 Prozent, zwei gleich hohe Säulen für Ereignisse.','−78% Lp(a), same events'),('Remember','Röhrchen Lp(a), DNA, einmal messen.','Measure once')],
B='Lp(a) is an inherited cholesterol particle that the standard lipid test does not show. Genetic studies support that it causes heart disease; about one in five people is above the level flagged by European guidelines. In Lp(a)HORIZON (2026), pelacarsen lowered it by 78 percent, but events did not drop. A doctor can put your value in context.',
T=['lpa','cholesterol','hearthealth','bloodwork','sciencefacts'],V=['Nicht behaupten, dass Senken von Lp(a) Herzinfarkte verhindert: Lp(a)HORIZON war neutral.','50 mg/dl ist ein Orientierungswert, keine Therapieschwelle.','Keine individuelle Therapieempfehlung aus dem Wert ableiten.','Kostenübernahme der Messung nicht ansprechen.'])
F[15]=dict(tid='n20261218-0236-05',titel='Muscle Soreness: It’s Not Lactic Acid',ruhe='e1',
Z='''h1|1,2|Leg day was *two days* ago. So why does it hurt *now*?
h2|3|One thing it's *not*: lactic acid.
a1|3|The myth: lactic acid gets *stuck* in your muscles and makes them sore.
a2|3|But lactate is long *gone* before the pain even starts.
a3|3,7|In a 1983 experiment, people ran *downhill*. Their lactate didn't rise, and they still got sore.
a4|3,7|Running on the *flat* did raise lactate, but it didn't cause the soreness.
b1|1,7|The real trigger is *braking* work: the muscle works while it's being stretched.
b2|1,2|Its tiniest building blocks, the sarcomeres, get stretched *unevenly*.
b3|1,7|*Unfamiliar* moves do it most, like running downhill.
c1|2|And the pain? In rats, irritated muscle cells release *nerve growth factors*.
c2|2|They make pain fibers *oversensitive*. Pressure and movement hurt, but rest barely does.
c3|2|In humans too, one of these factors rises in the muscle after about a *day*.
d1|1,2|So is it *thousands* of tiny tears? Small damage does happen.
d2|1,2|But in rats, soreness showed up even *without* visible damage.
d3|2|How much is *nerves* and how much is *damage* in humans? Still unclear.
e1|1,2|What we *do* know is the timing: 12 to 24 hours without pain, then the *peak* after one to three days.
e2|2|After about a *week*, it's usually gone.
e3|4,5|And when you repeat the same workout, it hurts *less*. That's the repeated bout effect.
f1|3,4,5|Remember: Soreness is *not* lactic acid. And the second time, the same workout usually hurts *less*.
f2||Which exercise makes you the *sorest*?''',
S=[('Two days later','Oberschenkelmuskel, Kalender mit Trainingstag und Schmerztag.','Day 2: ouch'),('The lactic acid myth','Zeitachse: Laktat fällt früh, Schmerz kommt später; Läufer bergab und flach.','Lactic acid? No.'),('Braking work','Hantel senken, Sarkomer-Kette ungleich gedehnt.','eccentric'),('Oversensitive nerves','Muskelzelle schickt Botenstoffe an Schmerzfaser; Etikett Ratte.','NGF & GDNF'),('Tiny tears?','Faser mit kleinen Schäden gegen intakte Faser mit gereiztem Nerv.','Not just tears'),('The timeline','Kurve über sieben Tage; erstes und zweites Mal.','Peak: 1 to 3 days'),('Remember','Laktat durchgestrichen, zweites Mal weniger.','Not lactic acid')],
B='Sore two days after leg day? Lactic acid is not the reason: in a 1983 experiment, downhill running caused soreness without a rise in lactate. Overstretched muscle fibers and oversensitive nerve endings are the better explanation, though the nerve part rests mostly on animal data. Repeat the workout and it usually hurts less.',
T=['doms','musclesoreness','legday','training','sciencefacts'],V=['Die Nerven-Erklärung stützt sich vor allem auf Ratten- und Mausversuche.','Kein Satz, dass starker Muskelkater ein Zeichen für gutes Training ist.','Keine genaue Laktat-Abbauzeit nennen.'])
F[16]=dict(tid='n20261218-0236-09',titel='Ashwagandha: Why Germany’s Risk Agency Warns',ruhe='e1',
Z='''h1|1|Ashwagandha for stress. It's *natural*, so it must be *safe*?
h2|1|Germany's risk agency urges *caution*, over the liver and hormones.
a1|1|Ashwagandha is a plant. Supplements contain extracts from its *root*, sometimes also its leaves.
a2|1|What's inside, and how much, varies *a lot* from product to product.
a3|2|And your *liver* has to break it down.
b1|2|Doctors in Iceland and the US described *five* people with liver injury after taking it.
b2|2|The typical pattern: bile *backs up*, the skin itches and turns yellow.
b3|2|It started two to twelve *weeks* in. In four of five, liver values were normal again within one to five *months*.
b4|3|In a case series from India, three people whose livers were *already sick* died of liver failure.
c1|1|The agency also sees hints of effects on *hormones*, like those of the thyroid.
c2|6|A few case reports describe an *overactive thyroid* that improved after stopping.
c3|5|In 2023, Denmark even *banned* ashwagandha.
d1|7,8|But does it *work*? In studies of about eight weeks, stress and cortisol dropped *a little*.
d2|7,8|Those studies are short, and the evidence is partly *weak*. Long-term data are *missing*.
e1|1,2,3|One caveat: case reports don't *prove* the cause. And how *often* this happens, nobody knows.
e2|1,4|The agency advises *against* it for children, during pregnancy or breastfeeding, and with liver disease.
f1|1,2,3,7,8|Remember: Natural does *not* mean harmless. Liver injuries have been reported, and long-term safety is *unknown*.
f2||Which natural supplement should we *check* next?''',
S=[('Natural = safe?','Kapsel mit Blatt, amtliches Warnsiegel.','Natural = safe?'),('The plant','Schlafbeere mit Wurzel, Blatt, Beere; drei Kapseln mit verschiedener Füllung; Leber.','Withania somnifera'),('The liver','Fünf Personen, Gallenstau, gelbes Auge, Zeitachse Wochen und Monate; Indien.','Bile backup'),('Hormones','Schilddrüse mit Pfeil; Karte Dänemark mit Verbotszeichen.','Denmark: banned 2023'),('Does it work?','Kurven Stress und Cortisol sinken etwas; Zeitleiste endet nach 8 Wochen.','~8 weeks of data'),('What we don’t know','Karteikarten mit Fragezeichen; vier Gruppen mit Warnzeichen.','How often? Unknown'),('Remember','Blatt und Leber, Fragezeichen auf Zeitachse.','Natural ≠ harmless')],
B='Ashwagandha is sold as a natural stress remedy. Germany’s Federal Institute for Risk Assessment (BfR) urged caution in 2024: case reports describe liver injury with bile backup and thyroid problems. They do not prove the cause, and nobody knows how often it happens. Short studies show a small drop in stress; long-term data are missing.',
T=['ashwagandha','supplements','liverhealth','stress','sciencefacts'],V=['Leberschäden sind nur durch Fallberichte belegt, keine Häufigkeit nennen.','Fallberichte beweisen im Einzelfall keine Ursache.','Keine Einnahmeempfehlung.'])
def baue(n):
    f=F[n]; t=dict(th[f['tid']]); t.update(folge=str(n),sprache='en',musik=M); Z=[]; vor='habcdef'
    for l in f['Z'].split('\n'):
        i,q,x=l.split('|'); z=dict(id=i,scene=vor.index(i[0]),text=x,q=[int(a) for a in q.split(',')] if q else [])
        if x.startswith('Remember'): z['hold']=1.6
        Z.append(z)
    d=dict(sprache='en',videotitel=f['titel'],zeilen=Z,szenen=[dict(scene=i,kapitel=a,bild=b,einblendung=c) for i,(a,b,c) in enumerate(f['S'])],beschreibung=f['B']+END,tags=f['T'],aussprache=f.get('A',[]),vorsicht=f['V'],musik={**M,'anker':{'a1':4,f['ruhe']:36}})
    for s,x in (('themen',t),('dossiers',do[f['tid']])):
        os.makedirs(f'{n}/{s}',exist_ok=True); json.dump(x,open(f"{n}/{s}/{f['tid']}.json",'w'),ensure_ascii=False,indent=1)
    os.makedirs(f'{n}/agenten',exist_ok=True); os.makedirs(f'{n}/produktion',exist_ok=True)
    s=sp[f['tid']]; os.makedirs(f'{n}/sprechertexte',exist_ok=True); json.dump(s,open(f"{n}/sprechertexte/{f['tid']}.json",'w'),ensure_ascii=False)
    json.dump(d,open(f'{n}_text.json','w'),ensure_ascii=False,indent=1)
    w=lambda P:sum(len(z['text'].split()) for z in Z if z['id'][0] in P)
    r=f['ruhe'][0]; k='habcdef'.index(r); print(n,'Hook',w('h'),'Mitte',w('habcdef'[1:k]),'Schluss',w('habcdef'[k:]),'gesamt',w('habcdef'),'Zeilen',len(Z))
if __name__=='__main__':
    for n in ([int(x) for x in sys.argv[1:]] or F): baue(n)
