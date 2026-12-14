"""Band the annular shadow map into four strips, with a wrapped gutter at both ends."""
from PIL import Image
import numpy as np
from scipy.ndimage import gaussian_filter
a=np.fromfile('/tmp/orbit.rgb','u1').reshape(240,24576,3)
a=gaussian_filter(a.astype('f'),(.47,.68,0),mode=('nearest','wrap','nearest'))
print(a.mean(axis=(0,1)))
atlas=np.full((1024,6176,3),255,dtype='u1')
for b in range(4):
    atlas[256*b+8:256*b+248]=a[:,(b*6144+np.arange(-16,6160))%24576]
Image.fromarray(atlas[::-1]).save('public/mori/transmittance.webp',quality=96)
