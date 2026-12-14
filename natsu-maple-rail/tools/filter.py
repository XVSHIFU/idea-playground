import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image
a=np.fromfile('/tmp/hill.rgb',dtype='u1').reshape(4096,2048,3)
b=gaussian_filter(a.astype('f'),(.735,.735,0))
Image.fromarray(np.uint8(b[::-1])).save('public/mori/woodlight.webp',quality=91)
Image.fromarray(a[::-1]).resize((384,768)).save('/tmp/beam.jpg')
