"""Compile material channels and botanical atlas. CC0 source list in README.
Run with the raw source directory as first argument. Final maps are bundled.
"""
from pathlib import Path
import sys, math, random
from PIL import Image,ImageDraw,ImageOps
import numpy as np
from scipy import ndimage as nd
from math import sin,cos,pi
raw=Path(sys.argv[1])
out=Path('public/mori')
np.random.seed(845)
random.seed(134)
R=random.uniform
def photo(name):
    return np.asarray(ImageOps.exif_transpose(Image.open(raw/(name+'.jpg')))).astype('f')/255
def pack(name,channels):
    Image.fromarray(np.clip(np.stack(channels,-1)*255+.5,0,255).astype('uint8')).save(out/(name+'.webp'),quality=94)
def diff(name):
    return photo(name+'_diff')@np.array([.27,.59,.14])
def high(a,s):
    return a-nd.gaussian_filter(a,s,mode='wrap')
for name,target in [('trident_maple_bark','kaede'),('chinese_cedar_bark','sugi')]:
    c=diff(name)
    n=photo(name+'_nor_gl')
    pack(target,[.5+(c-c.mean())*2.72+high(c,2.4)*1.7,n[:,:,0],n[:,:,1]])
g=photo('forrest_ground_01')
a=photo('mossy_rock')
pack('scree',[diff('bicolour_gravel'),g[:,:,1]*.94+.68*high(g[:,:,1],4),a[:,:,1]*1.18])
v=diff('velour_velvet')
u=photo('velour_velvet_rough')
n=photo('velour_velvet_nor_gl')
def noise(s):return np.random.standard_normal(s)
pack('pile',[.5+(v-v.mean())*2.8+high(v,1.1)*2.99+.054*noise(v.shape),.5+(u-u.mean())*1.74,.5+(n[:,:,1]-.5)*4.45])
s=(1024,1024)
def cloudy(y,x):
    a=nd.gaussian_filter(noise(s),(y,x),mode='wrap')
    return a/a.std()
scratch=Image.new('L',s);d=ImageDraw.Draw(scratch)
for _ in range(700):
    x,y=R(0,1024),R(0,1024)
    f=R(-pi,pi);l=R(2,108)
    d.line((x,y,x+l*cos(f),y+l*sin(f)),int(255*R(.07,.72)),1)
scuff=np.array(scratch)/255
pack('wear',[.49+.085*cloudy(1,26)+.044*cloudy(3,101)+.036*noise(s)+.5*scuff,
             .5+.055*cloudy(59,78)+.049*cloudy(6,13)+.045*noise(s)-scuff,
             np.maximum(0,cloudy(1,1)-2.4)*.47+.049*cloudy(34,12)+.16])
pack('fleck',[.48+.105*cloudy(.93,1.2)+.068*noise(s)+.051*cloudy(52,26)+.3*scuff,
              .5+.042*cloudy(12,21)+.095*cloudy(2,3)+scuff,.5+.12*noise(s)])
# Photometric relief of a five-lobed Acer palmatum, registered by the petiole.
# The autumn pigment is suppressed: R=chlorophyll mask, G=relief, B=vein signal.
P=photo('maple')
K=P[:,:,0]-P[:,:,1]
m=nd.binary_closing((K>.235)&(P[:,:,0]>.32),iterations=4)
L,N=nd.label(m)
mask=L==np.bincount(L.ravel())[1:].argmax()+1
mask=nd.binary_fill_holes(mask)
mask[2960:,1190:1370]=False
L,N=nd.label(mask);mask=L==np.bincount(L.ravel())[1:].argmax()+1
D=.49*P[:,:,1]+P[:,:,0]*.51
h=high(D,8)
photo_leaf=Image.fromarray(np.uint8(255*np.clip(np.stack([.416+K*.17,.56+.28*(D-.62)+.6*h,.38+h*1.7,mask],2),0,1)))
del K,L,h,m,P,D
def registered(im,a):
    # pivot at x1277 y2958, the central lobe points ten degrees to the left
    w=im.rotate(a,resample=Image.Resampling.BICUBIC,center=(1277,2958))
    return w.crop((12,1095,2542,3625)).resize((512,512),Image.Resampling.LANCZOS)
leaves=[registered(photo_leaf,-22),registered(photo_leaf,-36)]
def point(p,a,l):return p[0]+sin(a)*l,p[1]-cos(a)*l
def vec(a):return np.clip(a,0,255).astype('uint8')
# Two deeply cut, seven-lobed variations with individual marginal teeth and veins.
for _ in range(2):
    leaf=Image.new('RGBA',(1024,1024));d=ImageDraw.Draw(leaf)
    pivot=(512,754)
    for j in (-3,3,-2,2,-1,1,0):
        a=j*R(.546,.601)
        length=[688,583,490,293][abs(j)]*R(.92,1.013)
        b=R(108,160)
        def pt(t,r):return point(point(pivot,a,t*length),a+pi/2,r*length*.167)
        def wid(t):return .19*(1-t)+sin(pi*(t**.81))**1.22
        for side in [-1,1]:
            points=[pivot]
            light=b*(1+side*R(.025,.114))
            for i in range(1,26):
                t=i/28
                u=wid(t)
                points+=[pt(t,side*u),pt(t+.032,side*(u+R(.064,.14))),pt(t+.021,side*u*.91)]
            d.polygon(points+[pt(1,0)],(int(light*.81),int(light),100))
            for i in range(1,13):
                t=i/16
                d.line([pt(t,0),pt(t+.116,side*wid(t+.116))],(int(light*.85),int(light*1.08),148),1)
        d.line([pivot,pt(.924,0)],(171,196,205),4)
    c=np.array(leaf);c[:,:,1]=vec(c[:,:,1]+noise((1024,1024))*10)
    leaves.append(Image.fromarray(c).resize((512,512),Image.Resampling.LANCZOS))
atlas=Image.new('RGBA',(2048,2048))
for i in range(4):atlas.paste(leaves[i],(i*512,0))
bank=[]
for i in range(64):
    a=np.asarray(leaves[i%4].resize((142,142)),dtype='f').copy()
    a[:,:,:3]*=np.array([R(.74,1.14),1,R(.84,1.19)])[None,None,:]*R(.61,1.41)
    bank.append(Image.fromarray(vec(a)))
def blade(p,a,l):
    w=int(l*R(1.02,1.57));h=int(l*R(.75,1.49))
    leaf=random.choice(bank).resize((w,h),Image.Resampling.BILINEAR)
    # rotation about the attachment, no cut through the outer lobes
    tmp=Image.new('RGBA',(w*2,h*2));tmp.paste(leaf,(w//2,int(h*.26)))
    tmp=tmp.rotate(-a*180/pi,resample=Image.Resampling.BILINEAR)
    patch.alpha_composite(tmp,(round(p[0]-w),round(p[1]-h)))
def branch(p,a,l,n,b):
    for step in range(6):
        a+=R(-.124,.124)
        q=point(p,a,l/6)
        d.line([p,q],(132,65,37),int(1.35+b*(1-step/7)))
        if step>0:
            if n>0:
                for sg in [-1,1]:
                    if step<5 and random.random()<.21:continue
                    branch(q,a+sg*R(.23,.97)*(1.38-step/6),l*R(.26,.515)*(1.26-step*.11),n-1,b*.5)
            else:
                for sg in [-1,1]:
                    angle=a+sg*R(.55,1.65)*(1.51-step/6)
                    dest=point(q,angle,l*R(.08,.19))
                    d.line([q,dest],(131,94,56),2)
                    blade(dest,angle+R(-.36,.36),l*R(.26,.57))
        p=q
def cedar(p,a,l,b,n):
    for step in range(25):
        a+=R(-.05,.045)
        q=point(p,a,l/25)
        d.line([p,q],(113,94,63),max(1,int(l/98*(1-step/27))))
        for sg in [-1,1]:
            angle=a+sg*R(.47,1.18)
            length=l*R(.115,.48)*(1-step/29)
            if n:cedar(q,angle,length,b*R(.74,1.25),n-1)
            else:d.line([q,point(q,angle,length)],(int(b*56),int(b*113),134),3)
        p=q
for i in range(4,16):
    patch=Image.new('RGBA',(1024,1024));d=ImageDraw.Draw(patch)
    if i<8:branch((512,1017),R(-.13,.13),R(482,554),1,9)
    elif i<10:branch((512,1017),R(-.17,.17),R(545,585),2,12)
    elif i==10:cedar((512,1018),.01,939,1,2)
    elif i==11:
        for j in range(8):
            a=(j-3.5)*.32; p=(512,1012)
            for k in range(20):
                u=point(p,a,R(23,47));a+=R(-.051,.051)
                d.line([p,u],(135,151,75),4)
                if k:
                    for sg in (-1,1):
                        dest=point(u,a+sg*R(.65,1.25),R(36,118)*(1-k/21)**.53)
                        b=R(97,162)
                        d.polygon([p,point(p,a-1,7),dest,point(p,a+1,8)],(int(b*.69),int(b),94))
                p=u
    else:
        # Dense, irregular perimeter with sub-canopies, for the distant ridge only.
        for j in range(91):
            a=R(-pi,pi)
            p=point((512,550),a,R(25,405))
            b=R(.62,1.16)*(1.39-.00082*p[1])
            for k in range(21):
                t=point(p,R(-pi,pi),R(0,102))
                c=b*R(96,166)
                w=R(7,27)
                d.polygon([point(t,j*pi/8,R(.53,1.52)*w) for j in range(16)],(int(c*R(.56,1)),int(c),93))
    atlas.paste(patch.resize((512,512),Image.Resampling.LANCZOS),((i%4)*512,(i//4)*512))
# Bleed RGB to the transparent side of serrations for stable texture filtering.
data=np.array(atlas)
a=data[:,:,3]
near=nd.distance_transform_edt(a<48,return_distances=False,return_indices=True)
data[:,:,:3]=data[near[0],near[1],:3]
Image.fromarray(data).save(out/'aoba.webp',quality=92,exact=True)
