"""Original typesetting for the two-stop mountain line."""
from PIL import Image,ImageDraw,ImageFont
def new(w,h,b):
 global d,im
 im=Image.new('RGB',(w,h),b)
 d=ImageDraw.Draw(im)
def t(x,y,text,size,col,style='Sans',weight='Bold'):
 f=ImageFont.truetype('/usr/share/fonts/opentype/noto/Noto'+style+'CJK-'+weight+'.ttc',size,index=0)
 d.text((x,y),text,fill=col,font=f,anchor='mm')
def save(name):im.save('public/mori/'+name+'.webp',quality=93)
cream='#f3edd9';green='#19504b';blue='#1e4659';ink='#122927'
for n,c,e,k,x in [('水 鏡',blue,'Mizukagami','み ず か が み','青楓口'),('青楓口',green,'Aokaedeguchi','あ お か え で ぐ ち','水鏡')]:
 b=c==blue
 new(1120,455,cream)
 d.rectangle((0,304,1120,406),fill=c)
 t(560,107,n,151,ink,'Serif')
 t(560,247,k,45,ink)
 t(560,353,e,56,cream)
 t(888,353,'→  '+x,37,cream)
 save('mizu' if b else 'eki')
 new(1100,334,'#141d19')
 t(151,147,'次 は',72,'#fdc272')
 t(658,114,n,157,'#b0e9b3')
 t(658,262,e,63,'#f6ddac')
 save('mizuNext' if b else 'nextStop')
 new(832,1200,cream)
 d.rectangle((0,0,831,138),fill=c)
 t(416,65,n+'駅   発車時刻表',58,cream)
 t(416,192,'環状線   '+x+'   方面     ｜    普 通',41,c)
 for i in range(16):
  y=271+i*53
  d.rectangle((15,y-25,140,y+25),fill=c)
  d.line((141,y+25,814,y+25),fill='#abaaa0')
  t(77,y,str(6+i),31,cream)
  t(473,y,'   '.join('%02d'%(v+(2 if b else 0)) for v in range(0,58,10 if i<14 else 15)),29,ink)
 t(416,1153,'観光運転中は乗降に合わせて発車します',28,c)
 save('mizuBoard' if b else 'board')
new(1600,300,cream)
t(800,42,'山 水 電 鉄      ｜      環 状 線       MOUNTAIN  &  LAKE',34,green)
d.line((0,146,1600,146),fill=blue,width=17)
for x,n,k,c in [(305,'青楓口','Aokaedeguchi',green),(1285,'水鏡','Mizukagami',blue)]:
 d.ellipse((x-30,116,x+30,176),outline=c,width=11,fill=cream)
 t(x,215,n,55,ink)
 t(x,273,k,25,ink)
t(800,102,'富士見峠     ·     渓谷鉄橋',34,blue)
t(800,225,'➜   山 を ぬ け て 湖 へ',38,green,'Serif')
save('aomap')
new(980,236,'#5e452f')
t(490,114,'湖 畔   ・   桟 橋    →',98,cream,'Serif')
save('lakeWay')
new(980,236,'#5e452f')
t(490,114,'水 鏡 駅    →',112,cream,'Serif')
save('lakeHome')
