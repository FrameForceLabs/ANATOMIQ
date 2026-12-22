import json
T='/root/.claude/projects/-home-user/005ffa94-8c80-5bb3-bd0f-fab3218193ee/tool-results/mcp-claude-artifacts-blob-'
def l(f):
    o={}
    for z in open(T+f,encoding='utf-8'):
        i=z.find('{')
        if i<0: continue
        try: d=json.loads(z[i:].strip())
        except ValueError: continue
        if 'id' in d: o[d['id']]=d.get('data')
    return o
th=l('1797965215981-06uzji.txt');do=l('1797965377392-5rgfkb.txt');sp=l('1797965378306-c9pipn.txt');pr={}
FO={17:'n20261218-0236-10',18:'n20261218-0110-01',19:'n20261218-0110-04',20:'n20261218-0110-07',21:'n20261218-0110-09',22:'n20261218-0236-07',23:'n20261218-0110-05',24:'n20261218-0110-10',25:'n20261218-0110-08'}
