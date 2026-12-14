"""Small surface maps & original station typography. Run from project root."""
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import gaussian_filter
from pathlib import Path
root=Path('public/mori')
rng=np.random.default_rng(341823)
n=1024
def tex(y,x):
 a=gaussian_filter(rng.normal(size=(n,n)),(y,x),mode='wrap')
 return a/a.std()
def save(s,c,mode="RGB"):
 Image.fromarray(np.uint8(np.clip(c*255,0,255)),mode).save(root/(s+".webp"),quality=94)
def surface(name,g,height,color,rough):
 c=np.stack([g*h for h in color],-1)
 save(name,c)
 dy,dx=np.gradient(height)
 nv=np.stack([-dx,dy,np.ones_like(g)],-1)
 nv/=np.linalg.norm(nv,axis=-1,keepdims=True)
 save(name+'N',nv*.5+.5)
 save(name+'R',np.stack([np.clip(.924+.155*height,.44,1),np.clip(rough,.2,1),g],-1))
y,x=np.mgrid[0:n,0:n]/n
f=tex(1,.8)
b=tex(41,3)
k=tex(19,1.2)
nail=np.sin(355*x+tex(70,35)*4.5+b*.66+1.1*np.cos(y*np.pi*4+x*31))
grain=.49+.058*b+.054*k+.055*nail+.033*tex(3,.54)+.034*f+.049*tex(16,14)
surface("hinoki",grain,k*.21+.11*f+.11*nail,[1.06,.978,.872],.67+f*.092+.08*k)
rock=.32*tex(17,9)+tex(3,2)*.27+tex(1,1)*.29+tex(.38,.5)*.26
surface("andesite",.527+.136*rock+.059*tex(32,43),.61*rock,[1,.983,.932],.696+.12*rock+.089*tex(28,36))
def sign(name,w,h,col,header,line,small,accent):
 im=Image.new('RGB',(w,h),col);d=ImageDraw.Draw(im)
 def text(x,y,s,z,c,typ='Sans',weight='Regular'):
  font=ImageFont.truetype('/usr/share/fonts/opentype/noto/Noto'+typ+'CJK-'+weight+'.ttc',int(z),index=0)
  d.text((x*w,y*h),s,font=font,fill=c,anchor='mm')
 if name=='board':
  d.rectangle((0,0,w,120),fill=accent)
  text(.5,.052,'青楓線　発車時刻表',57,'ivory','Serif')
  text(.5,.145,'青楓口駅　｜　平日・土休日',35,accent)
  for i in range(16):
   y=201+i*56
   d.rectangle((19,y,w-19,y+55),fill='#d9e2d3' if i%2==0 else '#f7f4e4')
   d.rectangle((19,y,126,y+55),fill=accent)
   text(.088,(y+27)/h,str(6+i),32,'ivory')
   text(.58,(y+27)/h,'00    03    06    09    12    15    18    21',27,accent)
  text(.5,.955,'以後３分間隔　　山の散策をお楽しみください',28,accent)
 elif name=='aomap':
  text(.5,.155,header,44,accent)
  d.line((98,172,1502,172),fill=accent,width=17)
  for i,s in enumerate(['青楓口','青もみじの森','山あいの眺め','神社参道','青楓口']):
   xx=100+350*i
   d.ellipse((xx-21,151,xx+21,193),'ivory','#9e381d' if i%4==0 else accent,9)
   text(xx/w,.79,s,35,accent)
 elif name=='drinks':
  for i in range(3):
   for j in range(8):
    p=14+96*j;q=17+176*i
    tones=['#245888','#c54c34','#317256','#d8b644','#faf1dd','#82b796','#b4d4db']
    c=tones[rng.integers(7)]
    d.rounded_rectangle((p+12,q,p+72,q+104),12,c)
    d.rectangle((p+16,q-3,p+68,q+4),fill='#aaaead')
    d.rectangle((p+22,q+7,p+26,q+94),fill='#dedbce')
    text((p+43)/w,(q+58)/h,['茶','水','夏','珈琲'][j%4],18,'#213b31' if c[1] in 'dfb' else 'white','Serif')
    d.rectangle((p-5,q+105,p+91,q+151),fill='#202626')
    text((p+42)/w,(q+128)/h,'¥120',23,'#ccd1b5')
 else:
  d.rectangle((9,9,w-10,h-10),outline=accent,width=5)
  if name=='eki':
   d.rectangle((10,h*.66,w-10,h*.77),fill='#357352')
   text(.5,.14,header,h*.096,accent)
   text(.5,.401,line,h*.325,accent,'Serif','Bold')
   text(.5,.866,small,h*.084,accent)
  else:
   text(.5,.415,line,min(h*.51,w/(len(line)+1)),accent,'Serif','Bold')
   text(.5,.80,small,h*.122,accent)
 a=np.asarray(im).astype(float)+rng.normal(size=(h,w,1))*2.72
 save(name,a/255)
sign('eki',1120,455,'#f6eed6','あ お か え で ぐ ち','青 楓 口','A O K A E D E G U C H I','#1b302a')
sign('station',1000,282,'#39261d','','青 楓 口 駅','AOKAEDEGUCHI  STATION','#f3e7bf')
sign('shrineSign',1030,292,'#463122','','青 楓 神 社','A O K A E D E   J I N J A','#e0cda4')
sign('way',1070,260,'#ede5cd','','←　青楓神社   参道','AOKAEDE SHRINE     90 m','#2b4736')
sign('returnSign',1070,260,'#ede5cd','','青楓口駅　→','AOKAEDEGUCHI  STATION','#2b4736')
sign('board',832,1200,'#f2efde','','','','#234238')
sign('drinks',780,536,'#ede9d3','','','','#242e22')
sign('aomap',1600,300,'#f4efda','青楓線　　環状運転　／　ROUTE MAP','','','#195440')
sign('nextStop',1100,334,'#0b2522','','つぎは　青 楓 口','A O K A E D E G U C H I','#faefba')
