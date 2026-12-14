import numpy as np,json
from scipy.ndimage import gaussian_filter,gaussian_filter1d
from PIL import Image
u=np.fromfile('/tmp/canopy.rgb','u1').reshape(1024,8192,3).astype('f')
v=gaussian_filter(u,(1.07,1.4,0),mode='wrap')
def raw(a):return Image.fromarray(np.uint8(a[::-1]))
raw(v).save('public/mori/transmittance.webp',quality=96)
raw(v).resize((1152,144)).save('/tmp/sun.jpg')
# Incident diffuse fill over the window height and a short length of carriage.
q=gaussian_filter1d(u[388:544,:,0].mean(axis=0)/255,206,mode='wrap')
curve=np.roll(q,163).reshape(256,-1).mean(axis=1)
print('Incident light at camera',np.round(curve[::9],2))
open('src/irradiance.json','w').write(json.dumps(np.round(curve.astype(float),4).tolist()))
