"""Procedural cloud deck. RGB stores extinction, sunlight and an independent wispy field.
Write both WebGL maps and a tiny filtered copy of exactly the same coverage for the sun."""
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter
from PIL import Image
import json
r=np.random.default_rng(773)
N=768
y,x=np.mgrid[:N,:N]/N
def layer(n,x=x,y=y):
  return map_coordinates(r.normal(size=(n,n)),[n*y,n*x],order=3,mode='grid-wrap')
a=x+.017*layer(6)+.0041*layer(18)
b=y+.022*layer(6)+.004*layer(19)
q=sum(layer(4*2**i,a,b)*(.69**i) for i in range(8))
q+=.31*abs(layer(49,a,b))+.14*abs(layer(137,a,b))
cover=np.clip((q-.64)*.77,0,1)
c=cover*cover*(3-2*cover)
# Side-lit scallops on a cooler, continuous base.
l=np.clip(.58-.3*c+.43*(c-np.roll(c,(-8,-9),(0,1)))+.18*(c-np.roll(c,(-3,-3),(0,1))),0,1)
w=.1*layer(2)+.03*layer(6)+.003*layer(28)
cirrus=sum(layer(6*2**i,x,y+w)*(.65**i) for i in range(7))
cirrus=np.clip(.48+.145*cirrus,0,1)
Image.fromarray(np.round(255*np.stack([c,l,cirrus],axis=-1)[::-1]).astype('u1')).save('public/mori/strata.webp',lossless=True)
coarse=gaussian_filter(c,9.6,mode='wrap').reshape(96,8,96,8).mean((1,3))
open('src/cloudCover.json','w').write(json.dumps(np.round(255*coarse).astype(int).flatten().tolist(),separators=(',',':'))+'\n')
# Choose the origin that gives the train an early sun break and lets
# a single cloud cross the platform, then uncover the shrine.
def value(x,z,t):
  return map_coordinates(coarse,[(z-3.76*t)*96/2750,(x+7.25*t)*96/2750],order=1,mode='grid-wrap')
X,Z=np.mgrid[:96,:96]*2750./96
score=0
for t in range(16): score+=value(X,Z-8*t,t)
for t,aim in [(45,.18),(55,.03),(62,.12),(70,.71),(74,.82),(84,.20),(90,.07)]:
  score+=2*abs(value(X+139,Z-217,t)-aim)
for t,aim in [(106,.15),(113,.22),(119,.12),(125,.31),(132,.57),(147,.13),(158,.07)]:
  score+=1.28*abs(value(X+72,Z-195,t)-aim)
u,v=np.unravel_index(np.argmin(score),score.shape)
print(u,v)
for x,z in [(0,0),(139,-217),(72,-195)]:
 print(np.round(value(X[u,v]+x,Z[u,v]+z,np.arange(0,180,5)),2))
