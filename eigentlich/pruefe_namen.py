# pruefe_namen.py NN … : unbekannte Klänge und Räume, Wortnummern außerhalb der Zeile, zu lange Hook-Zeilen
import re,json,sys
t=open('ton.py').read(); B=set(re.findall(r"^  ([a-z]+): \(t, c\)",open('web/buehne.js').read(),re.M)); K=set(re.findall(r'([a-z]+)=-?\d',re.search(r'DB = dict\((.*?)\)\n',t,re.S)[1])); R=set(re.findall(r'"([a-z]+)": ',t))-K
for n in sys.argv[1:]:
    s=re.sub(r'"(\w+)":',r'\1: ',open(f'folge{n}/schnitt.js').read()).replace('"',"'"); z={x['id']:len(x['text'].split()) for x in json.load(open(f'folge{n}/sprechertext.json'))['zeilen']}
    f=[k for k in re.findall(r"\], '([a-z]+)', [\d.]+\]",s) if k not in K]+[r for r in re.findall(r"raum: '([a-z]+)'",s) if r not in R]
    f+=[f'{i}:{w}' for i,w in re.findall(r"\['([a-z]\d)', (\d+)",s) if i not in z or int(w)>=z[i]]
    d=set(re.findall(r"SZENEN\.([a-z]+) =",open(f'folge{n}/szenen.js').read())); d|=B if 'BASIS' in open(f'folge{n}/szenen.js').read() else set(); f+=['Szene '+q for q in re.findall(r" s: '([a-z]+)'",s) if q not in d]
    print(n,f or 'gut', sum(z.values()),'Wörter')
