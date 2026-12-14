"""Original typesetting plates for the local station, cans and fortunes."""
from PIL import Image, ImageFont, ImageDraw
import random
random.seed(105)
def page(w,h,c):
 global canvas,d
 canvas=Image.new('RGB',(w,h),c)
 d=ImageDraw.Draw(canvas)
def text(x,y,s,h,col,style='Serif',weight='Bold'):
 f='/usr/share/fonts/opentype/noto/Noto'+style+'CJK-'+weight+'.ttc'
 d.text((x,y),s,font=ImageFont.truetype(f,h,index=2 if style=='Sans' and weight=='Regular' else 0),anchor='mm',fill=col)
def save(name):canvas.save('public/mori/'+name+'.webp',quality=93)
drinks=[('六 麦','冷麦茶','MUGICHA','#eee1ba','#58391c'),('青 空','ラムネ','RAMUNE','#bbe0d9','#174983'),('日 向','レモン','SODA','#f6d866','#28573c')]
for i,(a,b,c,bg,fg) in enumerate(drinks):
 page(768,384,bg)
 d.rectangle((0,14,767,28),fill=fg);d.rectangle((0,355,767,371),fill=fg)
 for x in (112,656):
  for j in range(8):d.line((x-72,85+j*7,x+72,85+j*7),fill=fg,width=2)
  text(x,204,'青楓口',34,fg)
  text(x,270,'330 ml',25,fg)
 text(384,79,a,51,fg)
 text(384,184,b,86,fg)
 text(384,289,c,37,fg)
 save('drink'+str(i))
page(1200,716,'#e0e6de')
for i,label in enumerate(['六麦  麦茶','青空  ラムネ','日向  ソーダ']):
 x=202+i*398
 d.rectangle((x-195,1,x+194,696),fill=drinks[i][3])
 text(x,49,label,42,drinks[i][4])
 for y in [330,645]:
  d.rectangle((x-192,y-38,x+192,y+34),fill='#0b4065')
  text(x,y,['つめたい   ¥120','つめたい   ¥150','つめたい   ¥140'][i],32,'#FFFFFF','Sans')
save('shelf')
for i,(jp,cn) in enumerate([('旅の縁は 風にのる','风把新的相逢带来'),('木陰に 心を休めて','树荫下，安心歇一会儿'),('ゆっくりと 花ひらく','花开自有它的时节'),('雲の先に 道は続く','云的那一头，路还很长')]):
 page(480,840,'#fff7df')
 for j in range(20000):
  x=random.randrange(480);y=random.randrange(840)
  d.point((x,y),random.choice(['#f7ebd5','#f8edce','#fbf3de']))
 for t in (16,25):d.rectangle((t,t,479-t,839-t),outline='#993c29',width=3)
 text(240,82,'青 楓 神 社',34,'#7c2818')
 text(240,174,'御 神 籤',59,'#8e3020')
 d.line((48,240,431,240),fill='#852417',width=3)
 for j,c in enumerate(jp.replace(' ','')):text(240,284+j*38,c,35,'#38221a')
 d.line((47,683,431,683),fill='#993c29',width=2)
 text(240,744,cn,30,'#6c392e','Sans','Regular')
 save('poem'+str(i))
page(1024,416,'#e6cc92')
text(512,150,'おみくじ',131,'#5a2b14');text(512,323,'青 楓 神 社',57,'#8c4120')
save('kuji')
page(512,344,'#ddb278')
text(256,114,'旅 の 安 全',57,'#4f301d')
text(256,235,'青楓神社',39,'#813720')
save('ema')
page(660,924,'#efebd5')
d.rectangle((0,0,660,673),fill='#7191a4')
d.ellipse((356,82,544,270),fill='#f9d89a')
d.polygon([(0,536),(200,309),(279,222),(339,224),(470,387),(659,530),(659,680),(0,680)],fill='#475869')
d.polygon([(164,347),(279,222),(339,224),(477,397),(378,325),(366,355),(328,307),(301,335),(241,308)],fill='#faf7da')
for j in range(6):
 d.polygon([(0,445+j*26),(195,422+j*41),(492,501+j*22),(660,442+j*35),(660,685),(0,685)],fill=(54-4*j,109-6*j,96-5*j))
text(65,85,'四',52,'#f7f1df');text(65,151,'季',52,'#f7f1df');text(65,217,'巡',52,'#f7f1df');text(65,283,'り',52,'#f7f1df')
text(330,763,'富士を望む旅',67,'#2c4b4b');text(330,853,'青 楓 線　・　環 状 電 車',31,'#b55c3c')
save('journeyPrint')
