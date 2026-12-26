#!/usr/bin/env python3
"""eintrag.py <ordner> <nr> <teil oder 0> <titel> <unterschrift.txt> <asset-id> <video.mp4>
Trägt ein Video in <ordner>/videos.json ein (oder ersetzt es) und schreibt das Vorschaubild <ordner>/bilder/<nr>.jpg (erstes Bild, bei Serienteilen die Titelkarte)."""
import json, os, subprocess, sys

def eintrag(nr, teil, titel, text, asset):
    datei = (f'Teil {teil:02d} {titel}' if teil else f'{nr:03d} {titel}').replace('/', '-') + '.mp4'
    return {'nr': nr, **({'teil': teil} if teil else {}), 'titel': titel, 'datei': datei, 'text': text.strip(), 'url': '/_blob/' + asset, 'bild': f'bilder/{nr:03d}.jpg'}

def bild(video, ordner, nr):
    os.makedirs(ordner + '/bilder', exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-frames:v', '1', '-vf', 'scale=270:480', '-q:v', '4', f'{ordner}/bilder/{nr:03d}.jpg'], check=True)

def schreibe(V, pfad):
    V.sort(key=lambda x: (not x.get('teil'), x.get('teil') or x['nr']))
    open(pfad, 'w', encoding='utf-8').write('[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False) for x in V) + '\n]\n')

if __name__ == '__main__':
    if len(sys.argv) != 8: sys.exit(__doc__)
    o, nr, teil, titel, text, asset, video = sys.argv[1:]; nr = int(nr); p = o + '/videos.json'
    V = [x for x in json.load(open(p, encoding='utf-8')) if x['nr'] != nr] if os.path.exists(p) else []
    bild(video, o, nr); V.append(eintrag(nr, int(teil), titel, open(text, encoding='utf-8').read(), asset)); schreibe(V, p)
    print(nr, titel, '·', len(V), 'Videos')
