import numpy as np
from PIL import Image, ImageFilter
W,H=1080,1920; rng=np.random.default_rng(3)
base=np.array([243,238,227],dtype=np.float32)
img=np.ones((H,W,3),np.float32)*base
# paper fibre noise
n=rng.standard_normal((H//2,W//2)).astype(np.float32)
n=np.array(Image.fromarray(((n*20)+128).clip(0,255).astype(np.uint8)).resize((W,H),Image.BICUBIC).filter(ImageFilter.GaussianBlur(0.8)),np.float32)-128
img+=n[...,None]*0.09
# large soft blotches
b=rng.standard_normal((12,7)).astype(np.float32)
b=np.array(Image.fromarray(((b*30)+128).clip(0,255).astype(np.uint8)).resize((W,H),Image.BICUBIC),np.float32)-128
img+=b[...,None]*np.array([0.05,0.045,0.03])
# vignette
yy,xx=np.mgrid[0:H,0:W]; r=np.sqrt(((xx-W/2)/(W*0.75))**2+((yy-H/2)/(H*0.75))**2)
img*= (1-0.06*np.clip(r-0.35,0,1)**1.5)[...,None]
# mm grid
gc=np.array([176,112,74],np.float32)
def line_alpha(coord,step,width,alpha):
    d=np.abs(((coord+step/2)%step)-step/2)
    return np.clip(width/2+0.5-d,0,1)*alpha
ax=np.maximum.reduce([line_alpha(xx,10,0.7,0.10),line_alpha(xx,50,1.0,0.17),line_alpha(xx,100,1.3,0.24)])
ay=np.maximum.reduce([line_alpha(yy,10,0.7,0.10),line_alpha(yy,50,1.0,0.17),line_alpha(yy,100,1.3,0.24)])
a=np.maximum(ax,ay)[...,None]
img=img*(1-a)+gc*a
Image.fromarray(img.clip(0,255).astype(np.uint8)).save("/home/user/raas-video/web/paper.png")
print("ok")
