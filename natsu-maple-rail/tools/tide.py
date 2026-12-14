"""Generate original seaside line plates. Uses Noto CJK as in mizu.py."""
from mizu import new,t,save
import mizu as m
cream='#f5efda';navy='#153c54';copper='#bb5139';teal='#246964'
def plate(name,top,small,bg=navy,fg=cream):
 new(1080,302,bg)
 m.d.rectangle((11,11,1069,291),outline=fg,width=3)
 t(540,111,top,112,fg,'Serif')
 t(540,232,small,52,fg,'Sans','Regular')
 save(name)
plate('shiomi','汐　見','し お み    /    SHIOMI    •    02',cream,navy)
plate('tide','汐 見 ゆ き','潮 風 線　 SHIOMI　→　海')
plate('tideBack','水 鏡 ゆ き','潮 風 線    MIZUKAGAMI')
plate('toTide','潮風線  のりば','②　汐見方面    •    SHIOMI　→')
plate('toMaple','青楓線  のりかえ','①　青楓口方面　←  MOUNTAIN LINE',teal)
plate('seaShop','汐 見 商 店','ラムネ   ◇   みやげ　 6:00 — 20:00','#244354')
plate('toSand','海 岸　・　漁 港','浜通り    →    BEACH   /   HARBOR',copper)
plate('toStation','汐 見 駅　→','STATION   •   坂の上',teal)
plate('shut','準 備 中','明日も朝六時から    •    CLOSED',cream,navy)
plate('lineB','潮  風  線','水 鏡　—　汐 見　 02')
new(832,1200,cream)
t(416,88,'潮 風 線　汐 見 駅',61,navy)
t(416,194,'水鏡 方面   ｜  普通',47,copper)
for j in range(14):
 y=286+j*57;t(94,y,str(6+j),42,navy)
 t(460,y,'05    25    45',36,teal)
 m.d.line((30,y+28,800,y+28),fill='#bab6a2')
t(416,1139,'観光運転中は乗降に合わせて発車します',27,navy);save('tideBoard')
new(1600,300,cream)
t(432,46,'青 楓 線   /   環 状',48,teal)
t(1168,46,'潮 風 線   /   海 岸',48,navy)
for x,u,c in [(189,800,teal),(800,1410,navy)]:m.d.line((x,123,u,123),fill=c,width=16)
for x,top,small,c in [(189,'青楓口','AOKAEDEGUCHI',teal),(800,'水 鏡','MIZUKAGAMI   •   のりかえ',copper),(1410,'汐 見','SHIOMI',navy)]:
 m.d.ellipse((x-28,95,x+28,151),fill=cream,outline=c,width=10)
 t(x,197,top,64,c);t(x,262,small,33,c)
save('aomap')
