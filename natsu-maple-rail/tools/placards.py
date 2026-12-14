from PIL import Image,ImageDraw,ImageFont
from math import sin,cos,pi
import random as r
r.seed(8)
def txt(x,y,t,z,c='#171f23',a='mm',f='Sans',wt='Regular'):
 d.text((x,y),t,font=ImageFont.truetype('/usr/share/fonts/opentype/noto/Noto'+f+'CJK-'+wt+'.ttc',z,index=0),fill=c,anchor=a)
def new(w,h,c):
 global im,d
 im=Image.new('RGB',(w,h),c);d=ImageDraw.Draw(im)
def save(name):im.save('public/mori/'+name+'.webp',quality=96)
for name,t,c,b in [('cab','乗 務 員 室','ivory','#212727'),('fare','運 賃 箱','white','#102b43'),('number','７２３','#231d1b','#edebe1'),('warn','ドアにご注意ください','white','#ad482e'),('emergency','非常用ドアコック','#b72a18','ivory'),('sticker','窓から手を出さないでください','white','#166452'),('notice','ご乗車ありがとうございます','#1f414b','ivory')]:
 new(624,188,b)
 d.rectangle((8,8,615,179),outline=c,width=3)
 txt(312,75,t,min(86,536//len(t)),c,wt='Bold')
 txt(312,140,dict(cab='CREW  ONLY',fare='FARE BOX',number='昭和 六十二年',warn='Please stand clear of the doors',emergency='EMERGENCY DOOR RELEASE',sticker='For your safety',notice='車内での通話はお控えください')[name],24,c)
 save(name)
new(768,768,'#1e2824')
d.ellipse((4,4,763,763),fill='#dedfc9')
for j in range(101):
 a=-2.25+j*.045
 def point(r):return (384+sin(a)*r,384-cos(a)*r)
 d.line((point(283 if j%5==0 else 306),point(344)),fill='#171918',width=6 if j%5==0 else 3)
 if j%10==0:txt(*point(240),str(j),37)
txt(384,562,'km/h',39)
d.line((384,384,174,302),'#bd3825',15);d.ellipse((349,349,419,419),fill='#242427')
save('gauge')
new(1110,334,'#08121c')
d.rectangle((0,0,1110,69),fill='#225280')
txt(42,34,'叡山線　　普通　 Local',33,'white','lm')
txt(1061,34,'15:08',46,'white','rm')
txt(43,150,'つぎは',48,'#c9ebfd','lm')
txt(552,155,'貴 船 口',109,'#f4f9ba',wt='Bold')
txt(541,267,'K I B U N E G U C H I',37,'white')
txt(1046,251,'鞍馬 ゆき',34,'#a4d9f5','rm')
save('timetable')
new(1100,620,'#fffce9')
txt(550,67,'鞍馬線　　運賃のご案内',55)
for k in range(12):
 for j in range(7):
  x,y=34+k*86,123+j*63
  d.rectangle((x,y,x+86,y+63),fill='#dce5d8' if j%2 else '#fdf9ef',outline='#242626',width=2)
  txt(x+43,y+30,str(210+30*max(0,k-j)),28)
save('schedule')
new(1600,300,'#f6f4df')
txt(50,53,'叡山電車　路線図   ｜   Route Map',38,'#16403d','lm')
d.line((68,175,1535,175),'#2f9575',21)
for j,t in enumerate('出町柳 元田中 茶山 一乗寺 修学院 宝ケ池 八幡前 岩倉 木野 京都精華大前 二軒茶屋 市原 二ノ瀬 貴船口 鞍馬'.split()):
 x=68+104*j
 d.ellipse((x-20,155,x+20,195),'white','#103c39',6)
 txt(x,245 if j%2==0 else 115,t,28)
 txt(x,173,str(j+1),18)
save('map')
for i,(name,t) in enumerate([('forestPrint','青もみじ'),('localPrint','京の夏旅'),('bluePrint','水の音')]):
 new(960,544,['#d4e5c9','#ffdb9a','#c4e3de'][i])
 d.ellipse((592,40,819,267),['#fcf4ad','#e85639','#fffadb'][i])
 for j in range(6):
  pts=[(0,544)]
  for x in range(0,980,16):pts.append((x,267+j*50+90*sin(x*.007+j*2)+r.randint(-20,21)))
  pts.append((960,544))
  d.polygon(pts,fill=(110-16*j,169-22*j,140+i*20-13*j))
 for k in range(33):
  x=r.randint(0,1000);y=r.randint(170,502)
  d.polygon([(x-42,543),(x,y),(x+37,543)],fill='#123837')
 txt(36,91,t,105,'#152a2a','lm','Serif','Bold')
 txt(42,198,'夏の京都へ。',40,'#182d2d','lm','Serif')
 txt(47,476,'叡 山 電 車　　｜　　京都・鞍馬線',27,'#f1efd7','lm')
 save(name)
