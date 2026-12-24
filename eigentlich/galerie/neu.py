# neu.py 33=<id> 34=<id> … : Adressen eintragen und videos.json bauen
import json,sys,subprocess
a=json.load(open('assets.json'))
for x in sys.argv[1:]: n,i=x.split('='); a[n]='/_blob/'+i
json.dump(a,open('assets.json','w'),indent=1); subprocess.run(['python3','bauen.py'])
d=json.load(open('seite2/videos.json')); print(len(d),[x['nr'] for x in d if not x['url'] or not x['text']],d[-1]['titel'],len(d[-1]['text']))
