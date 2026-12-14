"""Station dot matrix, rendered from Noto Sans CJK JP (SIL OFL 1.1)."""
from PIL import Image,ImageFont,ImageDraw
import json
font=ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",17,index=0)
words="当まで終電接続なし乗換記念印旅時計発車ご案内待合室青楓口水鏡潮風線汐見行山海旅宿泊入口営業中準備本日明朝次回各駅停車番のりば①②：0123456789:-. /最終予定時刻表随心旅行お帰りなさい受付"
res={}
for c in sorted(set(words)):
 a=Image.new('L',(18,20));d=ImageDraw.Draw(a);d.text((0,-5),c,font=font,fill=255,stroke_width=0)
 res[c]=[sum((a.getpixel((x,y))>78)<<x for x in range(18)) for y in range(20)]
open("src/dots.ts","w").write("// Noto Sans CJK JP · OFL, tools/letters.py\nexport const dots:Record<string,number[]>="+json.dumps(res,ensure_ascii=False,separators=(',',':'))+"\n")
