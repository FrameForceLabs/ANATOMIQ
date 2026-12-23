import glob,os,subprocess,re
exec(open('bauen.py').read().split("out=[]")[0])
for n in range(1,201):
    p=datei(n);o='v/%02d.mp4'%n
    if not p or (os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(p)): continue
    subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-c:v','libx264','-preset','medium','-crf','21','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',o],check=True)
    print(o,os.path.getsize(o),flush=True)
