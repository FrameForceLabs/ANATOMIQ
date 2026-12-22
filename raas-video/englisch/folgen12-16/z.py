import json,glob,os
T='/root/.claude/projects/-home-user/005ffa94-8c80-5bb3-bd0f-fab3218193ee/tool-results/mcp-claude-artifacts-blob-'
def l(f):
    o={}
    for z in open(T+f,encoding='utf-8'):
        z=z.strip()
        i=z.find('{')
        if i<0: continue
        try: d=json.loads(z[i:])
        except Exception as e:
            continue
        if 'id' in d: o[d['id']]=d.get('data')
    return o
th=l('1797962832212-729qmi.txt');pr=l('1797962833138-5hqo7s.txt');do=l('1797962834109-2z8yy3.txt');re_=l('1797962835017-v8hece.txt');sk=l('1797962835912-j1pfyz.txt')
sp=l('1797962860993-fiqhv4.txt')
